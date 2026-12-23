#!/usr/bin/env python3
"""Renders the same opening frame in every look (docs/assets/looks/<look>.webp), for the ring of the home page and the swatch book of the README. About 10 seconds.
Run it when a look is added or the drawing of the opening scene changes.

  PYTHONPATH=. .venv/bin/python scripts/make_look_frames.py"""
import json
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

from services.looks import LOOKS

BASE = Path(__file__).resolve().parent.parent
OUT = BASE / "docs" / "assets" / "looks"
STUDIO = BASE / "remotion_studio"
SCENES = [
    {"type": "bigText", "text": "Every RTX 50 card", "accentText": "By gaming value", "kicker": "tier list", "icons": ["gpu"], "light": False, "narration": "", "durationInFrames": 150},
    {"type": "textWithAccent", "text": "Next", "accentText": "scene", "light": False, "narration": "", "durationInFrames": 90},
]


def main() -> int:
    with tempfile.TemporaryDirectory() as tmp:
        remotion = [str(STUDIO / "node_modules" / ".bin" / "remotion")]
        subprocess.run([*remotion, "bundle", "src/index.ts", "--out-dir", f"{tmp}/bundle"], cwd=STUDIO, check=True, capture_output=True)

        def frame(look: str) -> str:
            props, png = Path(tmp, f"{look}.json"), Path(tmp, f"{look}.png")
            theme = {"accent": "#00F0FF", "background": "#05070C", "text": "#FFFFFF"}
            props.write_text(json.dumps({"title": "RTX 50 Tier List", "theme": theme, "look": look, "captions": [], "scenes": SCENES}))
            subprocess.run([*remotion, "still", f"{tmp}/bundle", "MotionGraphic", str(png), f"--props={props}", "--frame=70", "--scale=0.5"], cwd=STUDIO, check=True, capture_output=True)
            Image.open(png).convert("RGB").resize((360, 640), Image.LANCZOS).save(OUT / f"{look}.webp", quality=84, method=6)
            return look

        with ThreadPoolExecutor(3) as pool:
            for look in pool.map(frame, LOOKS):
                print(look, (OUT / f"{look}.webp").stat().st_size // 1024, "KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
