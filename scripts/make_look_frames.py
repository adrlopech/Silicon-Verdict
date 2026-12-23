#!/usr/bin/env python3
"""Everything the website and the README need to show the looks, drawn by the engine of the videos. About 20 seconds.
Run it when a look is added, or its world (remotion_studio/src/motion/worlds.ts) or the drawing of the opening scene changes.

  docs/assets/looks/<look>.webp      the same opening frame in every look
  docs/assets/looks/<look>-fg.webp   only its type and its object, on nothing: the home page paints the living world behind it
  docs/worlds.js                     the worlds themselves, compiled for the browser from the file the videos use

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
    banner = "/* The living worlds of the fifteen looks. Compiled from remotion_studio/src/motion/worlds.ts by scripts/make_look_frames.py: edit that file, not this one. */"
    esbuild = [str(STUDIO / "node_modules" / ".bin" / "esbuild"), "src/motion/worlds.ts", "--bundle", "--minify", "--format=iife", "--global-name=SVWorlds", "--target=es2020", f"--banner:js={banner}"]
    subprocess.run([*esbuild, f"--outfile={BASE / 'docs' / 'worlds.js'}"], cwd=STUDIO, check=True, capture_output=True)
    with tempfile.TemporaryDirectory() as tmp:
        remotion = [str(STUDIO / "node_modules" / ".bin" / "remotion")]
        subprocess.run([*remotion, "bundle", "src/index.ts", "--out-dir", f"{tmp}/bundle"], cwd=STUDIO, check=True, capture_output=True)

        def frame(job: tuple) -> str:
            look, bare = job
            name = look + ("-fg" if bare else "")
            props, png = Path(tmp, f"{name}.json"), Path(tmp, f"{name}.png")
            theme = {"accent": "#00F0FF", "background": "#05070C", "text": "#FFFFFF"}
            props.write_text(json.dumps({"title": "RTX 50 Tier List", "theme": theme, "look": look, "captions": [], "scenes": SCENES, "bare": bare}))
            subprocess.run([*remotion, "still", f"{tmp}/bundle", "MotionGraphic", str(png), f"--props={props}", "--frame=70", "--scale=0.5"], cwd=STUDIO, check=True, capture_output=True)
            img = Image.open(png).convert("RGBA" if bare else "RGB")
            img.resize((450, 800) if bare else (360, 640), Image.LANCZOS).save(OUT / f"{name}.webp", quality=72 if bare else 84, alpha_quality=92, method=6)
            return name

        with ThreadPoolExecutor(4) as pool:
            for name in pool.map(frame, [(look, bare) for look in LOOKS for bare in (False, True)]):
                print(name, (OUT / f"{name}.webp").stat().st_size // 1024, "KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
