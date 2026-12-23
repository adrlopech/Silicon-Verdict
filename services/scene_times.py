"""When each scene of a published video starts, and what the retention curve says about it.

The renderer writes <video>.scenes.json next to the file; the upload copies it here under the YouTube id (the exports are deleted by `limpieza`, this stays).
scripts/report_retention.py crosses it with the audience curve and names the scenes where viewers leave."""
import json
from pathlib import Path
from typing import Any, Dict, List

from config.settings import settings

STORE = Path(settings.BASE_DIR) / "data" / "batches" / "scene_times.json"
FPS = 30


def timeline(project: Any) -> List[Dict[str, Any]]:
    out, at = [], 0
    for s in project.scenes:
        out.append({"type": s.type, "start": round(at / FPS, 2), "seconds": round(s.durationInFrames / FPS, 2), "text": s.text, "said": s.narration})
        at += s.durationInFrames
    return out


def load() -> Dict[str, List[Dict[str, Any]]]:
    try:
        return json.loads(STORE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def remember(video_id: str, video: Path) -> bool:
    """Keeps the timeline of an uploaded file under its YouTube id. False when the file has none (an old export)."""
    try:
        scenes = json.loads(Path(video).with_suffix(".scenes.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return False
    STORE.parent.mkdir(parents=True, exist_ok=True)
    STORE.write_text(json.dumps({**load(), video_id: scenes}, ensure_ascii=False, indent=1), encoding="utf-8")
    return True


def losses(curve: List[float], scenes: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Per scene (the outro left out: everybody leaves there): the share of the people watching when it starts who are gone when it ends, and the same per second, so long scenes compare with short ones."""
    if len(curve) < 20 or not scenes:
        return []
    total = scenes[-1]["start"] + scenes[-1]["seconds"]

    def at(second: float) -> float:
        x = min(1.0, second / total) * (len(curve) - 1)
        i = min(int(x), len(curve) - 2)
        return curve[i] + (curve[i + 1] - curve[i]) * (x - i)

    out = []
    for n, s in enumerate(scenes[:-1], 1):
        a, b = at(s["start"]), at(s["start"] + s["seconds"])
        lost = 100 * (1 - b / a) if a else 0.0
        out.append({"n": n, "type": s["type"], "text": s["text"], "said": s["said"], "start": s["start"], "lost": round(lost, 1), "per_second": round(lost / max(s["seconds"], 0.5), 2)})
    return out


def report(rows: List[Dict[str, Any]]) -> List[str]:
    """The markdown section of the retention report from rows with `scenes` (see losses)."""
    rows = [r for r in rows if r.get("scenes")]
    if not rows:
        return []
    lines = ["", "## Where viewers leave (scene by scene)", "", "Lost: share of the people watching at the start of the scene who are gone at its end. The two worst scenes of each video.", "",
             "| video | scene | at | lost | per second | said |", "|--|--|--:|--:|--:|--|"]
    for r in sorted(rows, key=lambda r: r["published"], reverse=True):
        for s in sorted(r["scenes"], key=lambda s: -s["lost"])[:2]:
            lines.append(f"| {r['title'][:34]}{' (times estimated)' if r.get('scenes_estimated') else ''} | {s['n']} {s['type']} | {s['start']:.0f} s | {s['lost']:.0f}% | {s['per_second']:.1f} | {s['said'][:90]} |")
    for title, key in (("scene number", lambda s: s["n"] if s["n"] <= 6 else None), ("scene type", lambda s: s["type"])):
        acc: Dict[Any, List[float]] = {}
        for r in rows:
            for s in r["scenes"]:
                if key(s) is not None:
                    acc.setdefault(key(s), []).append(s["per_second"])
        order = sorted(acc) if title == "scene number" else sorted(acc, key=lambda k: -sum(acc[k]) / len(acc[k]))
        lines += ["", f"Viewers lost per second, by {title}:", "", f"| {title} | scenes | lost per second |", "|--|--:|--:|"] + [f"| {k} | {len(acc[k])} | {sum(acc[k]) / len(acc[k]):.2f}% |" for k in order]
    return lines
