"""The video library of the portal (scripts/build_library.py, data/library.json) and the name decoder (docs/decoder.js)."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

from scripts import build_library as bl

BASE = Path(__file__).resolve().parent.parent


def test_library_is_complete():
    assert bl.check(bl.load()) == []


def test_a_batch_brings_its_narration_and_sources(tmp_path):
    script = tmp_path / "s.json"
    script.write_text(json.dumps({"scenes": [
        {"narration": "It moves 80 gigabits.", "source": "https://a.example/x", "evidence": "80 Gbit/s"},
        {"narration": "Twice as much.", "source": "own: simple arithmetic"},
        {"narration": "Two pages.", "source": "https://a.example/1 https://b.example/2", "evidence": "only one quote"}]}))
    manifest = tmp_path / "m.json"
    manifest.write_text(json.dumps([{"video_id": "abc", "title": "What Does DDR5 Mean? | Decoded #10", "date": "2027-01-05", "script": str(script)}, {"video_id": "old", "title": "x", "date": "2027-01-05"}]))
    lib = {"videos": [], "symptoms": [], "skip": {"old": "repeated"}}
    assert [v["id"] for v in bl.add_batch(lib, manifest)] == ["abc"]
    v = lib["videos"][0]
    assert (v["title"], v["series"], v["slug"], v["public"]) == ("What Does DDR5 Mean?", "Decoded #10", "what-does-ddr5-mean", False)
    assert [(s["url"], s["quote"]) for s in v["sources"]] == [("https://a.example/x", "80 Gbit/s"), ("https://a.example/1", ""), ("https://b.example/2", "")]
    assert len(v["said"]) == 3 and bl.check(lib)  # its answer is still to be written
    assert bl.add_batch(lib, manifest) == []


def test_the_feed_publishes_scheduled_shorts_and_never_the_skipped_ones():
    lib = {"videos": [{"id": "a", "slug": "a", "title": "A", "public": False}], "symptoms": [], "skip": {"s": "repeated"}}
    feed = [{"id": i, "snippet": {"title": f"Video {i} #Shorts", "publishedAt": "2027-01-05T16:00:00Z"}} for i in "abs"]
    bl.follow_feed(lib, feed)
    assert {v["id"]: v["public"] for v in lib["videos"]} == {"a": True, "b": True}


def test_every_short_stands_on_one_shelf():
    vids = [v for v in bl.load()["videos"] if v["public"]] + [{"id": "odd", "topics": []}]
    placed = [v["id"] for _, _, vs in bl.shelves(vids) for v in vs]
    assert sorted(placed) == sorted(v["id"] for v in vids)
    for name in [*bl.PART_OF.values(), *(p for _, p, _ in bl.shelves(vids))]:
        assert (BASE / "docs" / "assets" / "parts" / f"{name}.webp").is_file()
    assert set(bl.PART_OF) == set(bl.TOPICS) == {t for _, ts, _ in bl.SHELVES for t in ts}


def test_texts_are_escaped():
    v = {"id": "a", "slug": "a", "title": "<b>&", "series": "", "date": "2027-01-05", "topics": ["cpu"], "answer": "</script><i>", "sources": [{"claim": "<x>", "url": "https://a.example/?a=1&b=2", "quote": ""}], "said": ["<u>"]}
    page = bl.video_page(v, [v])
    assert "<b>&" not in page and "</script><i>" not in page and "<x>" not in page and "<u>" not in page


@pytest.mark.skipif(not shutil.which("node"), reason="needs Node")
def test_decoder():
    cases = {"RTX 5070 Ti": "RTX 50 70 Ti", "rtx4070 ti super": "RTX 40 70 Ti Super", "5090": "RTX 50 90", "RX 7900 XTX": "RX 7 900 XTX", "Ryzen 7 9800X3D": "Ryzen 7 9 800 X3D", "7950x3d": "Ryzen 9 7 950 X3D",
             "Core i7-14700KF": "Core i7 14 700 KF", "i5 1235U": "Core i5 12 35 U", "i7 7700K": "Core i7 7 700 K", "Core Ultra 7 265K": "Core Ultra 7 2 65 K", "DDR5-6000 CL30 2x16GB": "DDR5 6000 CL30 2×16 GB",
             "PCIe 4.0 x4 NVMe 7000 MB/s": "PCIe 4.0 x4 NVMe 7000 MB/s", "80 Plus Gold 750W": "80 Plus Gold 750 W", "banana": "", "": "", "RTX 9999": ""}
    code = "const d=require(process.argv[1]);console.log(JSON.stringify(JSON.parse(process.argv[2]).map(x=>{const r=d(x);return r?{t:r.pieces.map(p=>p.t).join(' '),l:r.link,d:r.pieces.map(p=>p.d)}:{t:''}})))"
    got = json.loads(subprocess.run(["node", "-e", code, str(BASE / "docs" / "decoder.js"), json.dumps(list(cases))], capture_output=True, text=True, check=True).stdout)
    assert [g["t"] for g in got] == list(cases.values())
    slugs = {v["slug"] for v in bl.load()["videos"]}
    assert all(g["l"] in slugs and all(g["d"]) for g in got if g["t"])
