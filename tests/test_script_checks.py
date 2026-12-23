"""What a hand-written script goes through before the voice is paid, and the scene times kept after the upload."""
import json
import sys
from types import SimpleNamespace as NS

from services import scene_times, script_preview


def test_repeated_topics_are_caught_from_the_script_itself(tmp_path):
    from scripts.genera_batch import repeated_topics
    for name, title in (("a", "How Much RAM Do You Need for Gaming? #ram"), ("b", "How Much RAM Do You Need for Gaming in 2027?"), ("c", "Why Laptops Throttle on Battery")):
        (tmp_path / f"{name}.json").write_text(json.dumps({"title": title}))
    plan = [{"format": "tier", "script": str(tmp_path / f"{n}.json")} for n in "abc"]
    assert len(repeated_topics(plan, ["How Much RAM Do You Need for Gaming? | Tier List #13"])) == 2
    assert len(repeated_topics(plan, [])) == 1  # b repeats a, both in this plan
    assert repeated_topics([{**p, "allow_repeat": True} for p in plan], ["How Much RAM Do You Need for Gaming?"]) == []
    assert repeated_topics([{"format": "fix"}], ["Anything"]) == []


def test_a_changed_script_needs_a_new_sheet(tmp_path, monkeypatch):
    monkeypatch.setattr(script_preview, "DIR", tmp_path)
    script, sheet = tmp_path / "week9_x.json.src", tmp_path / "week9_x.jpg"
    script.write_text("{}")
    assert script_preview.previewed(script) is None
    sheet.write_bytes(b"x")
    script_preview._record(script).write_text(json.dumps({"digest": script_preview.digest(script), "look": "neon", "sheet": str(sheet)}))
    assert script_preview.previewed(script)["look"] == "neon"
    script.write_text('{"edited": 1}')
    assert script_preview.previewed(script) is None


def test_the_batch_refuses_a_script_nobody_has_seen(tmp_path, monkeypatch, capsys):
    import services.series as series
    from scripts import genera_batch as gb
    monkeypatch.setattr(script_preview, "DIR", tmp_path)
    monkeypatch.setattr(series, "channel_titles", lambda: ["Something else"])
    monkeypatch.setattr(gb, "ranked_slots", lambda: gb.DEFAULT_SLOTS_UTC)
    monkeypatch.setattr(gb, "source_errors", lambda plan: ([], []))
    monkeypatch.setattr(gb, "script_errors", lambda plan: [])
    (tmp_path / "topics.json").write_text(json.dumps([{"format": "versus", "script": "data/scripts/sample_split.json"}]))
    monkeypatch.setattr(sys, "argv", ["genera_batch", "--topics", str(tmp_path / "topics.json")])
    assert gb.main() == 1 and "no contact sheet" in capsys.readouterr().out


def test_scene_times_survive_the_upload_and_name_the_losing_scene(tmp_path, monkeypatch):
    monkeypatch.setattr(scene_times, "STORE", tmp_path / "times.json")
    scene = lambda t, frames: NS(type=t, durationInFrames=frames, text=t, narration=f"{t} said")  # noqa: E731
    line = scene_times.timeline(NS(scenes=[scene("bigText", 300), scene("card", 300), scene("list", 300), scene("outro", 300)]))
    assert [s["start"] for s in line] == [0, 10, 20, 30]
    video = tmp_path / "v.mp4"
    assert not scene_times.remember("ID", video)
    video.with_suffix(".scenes.json").write_text(json.dumps(line))
    assert scene_times.remember("ID", video) and scene_times.load()["ID"] == line
    curve = [1.0] * 25 + [1.0 - 0.02 * i for i in range(25)] + [0.5] * 25 + [0.1] * 25  # everybody who leaves, leaves in the second scene (and at the outro)
    lost = scene_times.losses(curve, line)
    assert len(lost) == 3 and max(lost, key=lambda s: s["lost"])["n"] == 2
    text = "\n".join(scene_times.report([{"title": "T", "published": "2026-12-24", "scenes": lost}]))
    assert "| T | 2 card | 10 s |" in text and scene_times.report([{"title": "T"}]) == []
