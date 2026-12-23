"""The contact sheet of a hand-written script: its cover and one still of every scene, drawn before any voice credit is spent.

`genera_batch.py --plan --preview` makes them in output/preview/ and the batch refuses a script whose current text has no sheet: whoever writes the script looks at it first.
The look is chosen here and kept, so the video that is produced is the one that was seen."""
import hashlib
import json
import subprocess
import tempfile
from pathlib import Path
from typing import Any, Dict, List, Optional

from config.settings import settings

DIR = Path(settings.BASE_DIR) / "output" / "preview"
TILE = (300, 533)
COLUMNS = 7


def _record(script: Path) -> Path:
    return DIR / f"{Path(script).stem}.json"


def digest(script: Path) -> str:
    return hashlib.sha256(Path(script).read_bytes()).hexdigest()[:16]


def previewed(script: Path) -> Optional[Dict[str, Any]]:
    """{"digest", "look", "sheet"} of the sheet of this exact script, or None when there is none or the script changed since."""
    try:
        rec = json.loads(_record(script).read_text(encoding="utf-8"))
        return rec if rec["digest"] == digest(script) and Path(rec["sheet"]).is_file() else None
    except (OSError, ValueError, KeyError):
        return None


def _staged(script: Path) -> Any:
    """The project as the pipeline would hand it to the renderer, with the scene lengths estimated from the words."""
    from scripts.render_silent_preview import time_scenes
    from services.looks import choose_look
    from services.motion_generator import MotionProject, add_vote_items, assign_cursors, fix_duplicate_accents, mark_tier_teasers, sanitize_cursors, strip_markers
    from services.motion_pipeline import synthetic_captions
    from services.series import apply_series
    p = MotionProject.model_validate_json(Path(script).read_text(encoding="utf-8"))
    strip_markers(p)
    sanitize_cursors(p.scenes, p.format)
    assign_cursors(p.scenes, p.format)
    fix_duplicate_accents(p.scenes)
    add_vote_items(p)
    mark_tier_teasers(p.scenes)
    if not p.look:
        try:  # a corrected script keeps the look of its first sheet
            p.look = json.loads(_record(script).read_text(encoding="utf-8"))["look"]
        except (OSError, ValueError, KeyError):
            p.look = choose_look(p.format, p.topic)
    apply_series(p)
    time_scenes(p)
    synthetic_captions(p)
    return p


def make(scripts: List[Path]) -> List[Path]:
    """Draws the sheet of every script and records it. Returns the sheets, in order."""
    from PIL import Image, ImageDraw, ImageFont
    DIR.mkdir(parents=True, exist_ok=True)
    marks = {s: digest(s) for s in scripts}  # taken before drawing: a script edited meanwhile needs a new sheet
    sheets = []
    with tempfile.TemporaryDirectory(prefix="preview_") as tmp:
        staged = {}
        for s in scripts:
            staged[s] = _staged(s)
            Path(tmp, f"{Path(s).stem}.json").write_text(json.dumps(staged[s].to_props(), ensure_ascii=False), encoding="utf-8")
        run = subprocess.run(["node", str(Path(settings.BASE_DIR) / "scripts" / "scene_stills.mjs"), tmp, *(str(Path(tmp, f"{Path(s).stem}.json")) for s in scripts)],
                             cwd=str(settings.BASE_DIR), capture_output=True, text=True, timeout=300)
        if run.returncode:
            raise RuntimeError("The preview could not be drawn: " + (run.stdout + run.stderr)[-400:])
        font = ImageFont.load_default(20)
        for s, p in staged.items():
            stem = Path(s).stem
            stills = [Path(tmp, f"{stem}_cover.jpg"), *(Path(tmp, f"{stem}_{i:02d}.jpg") for i in range(len(p.scenes)))]
            w, h = TILE[0] + 6, TILE[1] + 34
            sheet = Image.new("RGB", (COLUMNS * w, -(-len(stills) // COLUMNS) * h), "#ffffff")
            pen = ImageDraw.Draw(sheet)
            for k, f in enumerate(stills):
                x, y = k % COLUMNS * w, k // COLUMNS * h
                pen.text((x + 4, y + 4), "cover" if not k else f"{k} {p.scenes[k - 1].type}", fill="#000000", font=font)
                sheet.paste(Image.open(f).convert("RGB").resize(TILE, Image.LANCZOS), (x, y + 30))
            out = DIR / f"{stem}.jpg"
            sheet.save(out, quality=86)
            _record(s).write_text(json.dumps({"digest": marks[s], "look": p.look, "sheet": str(out)}), encoding="utf-8")
            sheets.append(out)
    return sheets
