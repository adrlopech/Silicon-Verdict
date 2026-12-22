"""run_plan overlaps the three stages of a batch (prepare N+1, render N, upload N-1) and survives failures."""
import threading
import time

from scripts.genera_batch import run_plan


def make_plan(n: int, fmt: str = ""):
    return [{"format": fmt or ["myth", "tier", "fix", "top5"][i], "slot": f"{13 + 3 * i:02d}:00", "name": f"v{i}"} for i in range(n)]


def test_stages_overlap_and_order_is_kept():
    events, lock = [], threading.Lock()

    def log(kind, name):
        with lock:
            events.append((kind, name, time.time()))

    def prepare(p):
        log("prepare_start", p["name"]); time.sleep(0.2); log("prepare_end", p["name"]); return p["name"]

    def finish(prep):
        log("render_start", prep); time.sleep(0.4); log("render_end", prep); return {"res": prep}

    published = []

    def publish(p, res, now):
        time.sleep(0.2); published.append((p["name"], res["res"], now))

    start = time.time()
    run_plan(make_plan(3), prepare, finish, publish, public_first=True)
    elapsed = time.time() - start
    assert published == [("v0", "v0", True), ("v1", "v1", False), ("v2", "v2", False)]  # upload order = plan order, only the first is "now"
    by = {(k, n): t for k, n, t in events}
    assert by[("prepare_start", "v1")] < by[("render_end", "v0")]  # video 1 is prepared while video 0 renders
    assert by[("prepare_start", "v2")] < by[("render_end", "v1")]
    assert elapsed < 2.3  # sequential would take 3 * (0.2 + 0.4 + 0.2) = 2.4 s, the overlap about 1.8 s (the ordering asserts above are the real test; this only guards against fully serial code)


def test_a_failed_prepare_or_render_skips_only_that_video(capsys):
    def prepare(p):
        if p["name"] == "v1":
            raise ValueError("script rejected")
        return p["name"]

    def finish(prep):
        if prep == "v2":
            raise RuntimeError("render crashed")
        return {"res": prep}

    published = []
    run_plan(make_plan(4), prepare, finish, lambda p, res, now: published.append(p["name"]))
    assert published == ["v0", "v3"]
    assert capsys.readouterr().out.count("FAILED") == 2


def test_game_capable_formats_are_not_prefetched():
    order, lock = [], threading.Lock()

    def prepare(p):
        with lock:
            order.append(("prepare", p["name"]))
        return p["name"]

    def finish(prep):
        time.sleep(0.2)
        with lock:
            order.append(("finish", prep))
        return {"res": prep}

    plan = make_plan(2, fmt="classic")
    run_plan(plan, prepare, finish, lambda p, res, now: None)
    assert order == [("prepare", "v0"), ("finish", "v0"), ("prepare", "v1"), ("finish", "v1")]  # classic may pick game footage: strictly one after the other


def test_fallback_picks_banked_formats_not_already_in_the_plan():
    from scripts.genera_batch import choose_fallback
    plan = [{"format": "top5"}, {"format": "versus"}, {"format": "whatif"}, {"format": "numbers"}]
    stock = {"versus": 5, "myth": 3, "whatif": 4, "evolution": 0, "decode": 2, "tier": 1}
    assert choose_fallback(plan, "top5", stock) == ["myth", "decode", "tier"]  # versus and whatif are taken, evolution has no stock
    assert choose_fallback(plan, "numbers", {}) == []  # nothing banked: nothing to fall back to


def test_prepare_with_fallback_swaps_the_format_and_keeps_hand_written_scripts(monkeypatch, capsys):
    import scripts.genera_batch as gb
    import services.motion_pipeline as mp
    import services.story_bank as sb

    def failing_prepare(p):
        raise RuntimeError("503 UNAVAILABLE")

    monkeypatch.setattr(gb, "prepare", failing_prepare)
    monkeypatch.setattr(sb, "ready_by_format", lambda series="motion": {"myth": 2})
    monkeypatch.setattr(mp, "prepare_motion_video", lambda **kw: ("prepared", kw))
    plan = [{"format": "top5", "why": "weighted draw"}, {"format": "versus", "why": "proven"}]
    prep = gb.prepare_with_fallback(plan[0], plan)
    assert prep == ("prepared", {"fmt": "myth", "bank_only": True})
    assert plan[0]["format"] == "myth" and "fallback for top5" in plan[0]["why"]

    hand = {"format": "tier", "script": "data/scripts/x.json", "why": "mine"}
    try:
        gb.prepare_with_fallback(hand, [hand])
        raise AssertionError("a hand-written script must not be replaced")
    except RuntimeError:
        assert hand["format"] == "tier"


def test_week_schedule_is_tue_thu_sat_two_a_day():
    from datetime import date

    from scripts.genera_batch import assign_days, posting_days

    for start, expected in [
        (date(2026, 12, 1), [date(2026, 12, 1), date(2026, 12, 3), date(2026, 12, 5)]),  # a Tuesday starts there
        (date(2026, 12, 2), [date(2026, 12, 3), date(2026, 12, 5), date(2026, 12, 8)]),  # a Wednesday: Thu, Sat, next Tue
        (date(2026, 12, 6), [date(2026, 12, 8), date(2026, 12, 10), date(2026, 12, 12)]),  # a Sunday
    ]:
        assert posting_days(start) == expected
    days = posting_days(date(2026, 12, 1))
    slots = assign_days(6, days, ["13:00", "19:00"])
    assert [s for _, s in slots] == ["13:00"] * 3 + ["19:00"] * 3  # the 3 best picks take the best slot, one per day
    assert [d for d, _ in slots] == days + days  # every day gets exactly 2 videos


def test_two_scripts_are_written_at_once_but_never_two_of_a_format():
    running, peak, lock, together = set(), [0], threading.Lock(), []

    def prepare(p):
        with lock:
            running.add(p["name"]); peak[0] = max(peak[0], len(running)); together.append(sorted(running))
        time.sleep(0.1)
        with lock:
            running.discard(p["name"])
        return p["name"]
    done = []
    plan = [{"format": f, "slot": "13:00", "name": f"{f}{i}"} for i, f in enumerate(["fix", "tier", "top5", "top5", "myth"])]
    run_plan(plan, prepare, lambda prep: time.sleep(0.05) or {"res": prep}, lambda p, res, now: done.append(p["name"]))
    assert done == [p["name"] for p in plan] and peak[0] == 2
    assert not any({"top52", "top53"} <= set(t) for t in together)


def test_a_video_waits_for_the_previous_one_of_its_format_and_ends_overlap():
    events, lock, render = [], threading.Lock(), threading.Lock()

    def log(*e):
        with lock:
            events.append(e)

    def finish(prep):
        with render:
            log("render", prep); time.sleep(0.05)
        log("mix", prep); time.sleep(0.15); log("end", prep)
        return {"res": prep}
    plan = [{"format": f, "slot": "13:00", "name": n} for f, n in (("fix", "a"), ("tier", "b"), ("tier", "c"))]
    run_plan(plan, lambda p: log("prepare", p["name"]) or p["name"], finish, lambda p, res, now: None)
    assert events.index(("render", "b")) < events.index(("end", "a"))  # b renders while the sound of a is mixed
    assert events.index(("prepare", "c")) > events.index(("end", "b"))  # c needs the series number b leaves behind


def test_hand_written_scripts_are_checked_before_the_batch(tmp_path, monkeypatch):
    import scripts.genera_batch as gb

    good = {"format": "versus", "script": "data/scripts/sample_split.json"}
    assert gb.script_errors([good, {"format": "fix"}]) == []
    (tmp_path / "broken.json").write_text("{}")
    errors = gb.script_errors([{"format": "fix", "script": str(tmp_path / "broken.json")}, {"format": "fix", "script": "data/scripts/none.json"}, {**good, "format": "fix"}])
    assert len({e.split(": ")[0] for e in errors}) == 3
