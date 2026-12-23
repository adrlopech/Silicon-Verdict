#!/usr/bin/env python3
"""The six example covers of "Twenty ways to explain tech" (home page and README), drawn by the Cover composition of the videos, each in a different world.
Run it after a change of the cover design (Cover.tsx, worlds.ts). About 10 seconds. Writes docs/assets/formats/<format>.webp

  PYTHONPATH=. .venv/bin/python scripts/make_format_covers.py"""
import json
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

BASE = Path(__file__).resolve().parent.parent
OUT = BASE / "docs" / "assets" / "formats"
STUDIO = BASE / "remotion_studio"
COVERS = {
    "versus": ("ocean", {"text": "20 cores", "mark": "Or just 8?", "pair": ["Intel", "AMD"], "pairObjects": ["cpu", "cpu"]}),
    "whatif": ("indigo", {"text": "1 TB", "mark": "Of RAM?", "object": "ram", "badge": "1,024 GB"}),
    "decode": ("blueprint", {"text": "What does", "mark": "X3D mean?", "object": "cpu"}),
    "tier": ("studio", {"text": "How much", "mark": "RAM?", "object": "ram", "badge": "S tier?"}),
    "myth": ("neon", {"text": "4 GPU", "mark": "Myths", "object": "gpu", "bad": True, "badge": "Busted"}),
    "evolution": ("deepsea", {"text": "25 years", "mark": "Of Wi-Fi", "object": "router"}),
}


def main() -> int:
    remotion = str(STUDIO / "node_modules" / ".bin" / "remotion")
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run([remotion, "bundle", "src/index.ts", "--out-dir", f"{tmp}/bundle"], cwd=STUDIO, check=True, capture_output=True)

        def one(name: str) -> str:
            look, cover = COVERS[name]
            props, png = Path(tmp, f"{name}.json"), Path(tmp, f"{name}.png")
            scene = {"type": "bigText", "text": cover["text"], "narration": "", "durationInFrames": 60}
            theme = {"accent": "#00F0FF", "background": "#05070C", "text": "#FFFFFF"}
            props.write_text(json.dumps({"title": "", "theme": theme, "look": look, "captions": [], "scenes": [scene], "cover": cover}), encoding="utf-8")
            subprocess.run([remotion, "still", f"{tmp}/bundle", "Cover", str(png), f"--props={props}"], cwd=STUDIO, check=True, capture_output=True)
            Image.open(png).convert("RGB").resize((432, 768), Image.LANCZOS).save(OUT / f"{name}.webp", quality=82, method=6)
            return name

        with ThreadPoolExecutor(3) as pool:
            for name in pool.map(one, COVERS):
                print(name, (OUT / f"{name}.webp").stat().st_size // 1024, "KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
