import json

import pytest
import requests

from services import gemini_client as gc

PROV = ("cf", "http://llm.test/v1", "CF_KEY", "m")


class Resp:
    def __init__(self, status=200, content=None, headers=None, text=None):
        self.status_code, self.headers = status, headers or {}
        self._body = {"choices": [{"message": {"content": content}}], "usage": {"prompt_tokens": 1, "completion_tokens": 2}}
        self.text = text if text is not None else json.dumps(self._body)

    def json(self):
        return self._body


@pytest.fixture
def api(monkeypatch):
    calls = []
    queue = []

    def post(url, headers, json, timeout):
        calls.append(json)
        item = queue.pop(0)
        if isinstance(item, Exception):
            raise item
        return item
    monkeypatch.setattr(requests, "post", post)
    monkeypatch.setattr(gc, "_provider_key", lambda attr: "k")
    monkeypatch.setattr(gc.time, "sleep", lambda s: None)
    return calls, queue


def run(validate=None, attempts=3):
    return gc._compatible_one_model(PROV, "m", "prompt", "system", None, 0.5, validate, 500, attempts=attempts)


def test_rejected_draft_is_repaired_in_a_multi_turn_conversation(api):
    calls, queue = api
    queue += [Resp(content='{"n": 1}'), Resp(content='{"n": 2}')]
    obj, _, who = run(validate=lambda o: [] if o["n"] == 2 else ["n must be 2"])
    assert obj == {"n": 2} and who == "cf:m"
    second = calls[1]["messages"]
    assert second[-2] == {"role": "assistant", "content": '{"n": 1}'} and "n must be 2" in second[-1]["content"]


def test_gives_up_after_the_attempts_with_the_last_reason(api):
    _, queue = api
    queue += [Resp(content='{"n": 1}')] * 2
    with pytest.raises(ValueError, match="rejected by validator"):
        run(validate=lambda o: ["no"], attempts=2)


def test_rate_limit_is_busy_and_bad_key_is_fatal(api):
    _, queue = api
    queue.append(Resp(status=429, headers={"retry-after": "7"}, text="slow down"))
    with pytest.raises(gc._ProviderBusy) as busy:
        run()
    assert busy.value.wait == 7.0
    queue.append(Resp(status=401, text="bad key"))
    with pytest.raises(gc.GeminiUnavailable):
        run()


def test_server_errors_and_network_errors_are_retried(api):
    _, queue = api
    queue += [Resp(status=503, text="down"), requests.ConnectionError("reset"), Resp(content='{"ok": true}')]
    assert run()[0] == {"ok": True}


def test_classify_error_kinds():
    assert gc._classify(RuntimeError("429 RESOURCE_EXHAUSTED per day"))[0] == "daily"
    assert gc._classify(RuntimeError("503 UNAVAILABLE"))[0] == "transient"
    assert gc._classify(RuntimeError("404 NOT_FOUND"))[0] == "unusable"


def test_gemini_repairs_a_rejected_draft_instead_of_starting_again(monkeypatch):
    from types import SimpleNamespace as NS

    seen, answers = [], ['{"n": 1}', '{"n": 2}']

    def generate(model, contents, config):
        seen.append(contents)
        return NS(text=answers.pop(0), usage_metadata=None)
    monkeypatch.setattr(gc.genai, "Client", lambda **kw: NS(models=NS(generate_content=generate)))
    monkeypatch.setattr(gc, "model_chain", lambda client: ["m1", "m2"])
    monkeypatch.setattr(gc, "_parked_for", lambda m: 0.0)
    monkeypatch.setattr(gc, "_count_use", lambda m: None)
    obj, _, model = gc._gemini_structured("prompt", None, None, validate=lambda o: [] if o["n"] == 2 else ["n must be 2"])
    assert obj == {"n": 2} and model == "m1"  # the author fixes its own draft first
    assert seen[0] == "prompt" and [c.role for c in seen[1]] == ["user", "model", "user"]
    assert seen[1][1].parts[0].text == '{"n": 1}' and "n must be 2" in seen[1][2].parts[0].text


def test_an_outage_does_not_use_up_an_attempt(monkeypatch):
    from types import SimpleNamespace as NS

    parked, calls = set(), []

    def generate(model, contents, config):
        calls.append(model)
        if model == "down":
            raise RuntimeError("503 UNAVAILABLE")
        return NS(text='{"n": 1}' if calls.count("up") < 2 else '{"n": 2}', usage_metadata=None)
    monkeypatch.setattr(gc.genai, "Client", lambda **kw: NS(models=NS(generate_content=generate)))
    monkeypatch.setattr(gc, "model_chain", lambda client: ["down", "up"])
    monkeypatch.setattr(gc, "_park", lambda m, *a: parked.add(m))
    monkeypatch.setattr(gc, "_parked_for", lambda m: 1e6 if m in parked else 0.0)
    monkeypatch.setattr(gc, "_count_use", lambda m: None)
    obj, _, _ = gc._gemini_structured("p", None, None, validate=lambda o: [] if o["n"] == 2 else ["no"], max_passes=1)
    assert obj == {"n": 2} and calls == ["down", "up", "up"]  # two real attempts although the budget is two calls


def test_a_model_that_hangs_rests_longer_than_one_that_refuses():
    assert gc._classify(RuntimeError("504 DEADLINE_EXCEEDED"))[1] == gc.HANG_COOLDOWN
    kind, secs = gc._classify(RuntimeError("503 UNAVAILABLE"))
    assert kind == "transient" and secs < 60
