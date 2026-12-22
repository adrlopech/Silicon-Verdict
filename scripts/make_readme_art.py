#!/usr/bin/env python3
"""Turns the captures of scripts/make_readme_art.mjs into the files the README and the site use:
docs/assets/readme/scroll.webp (animated), formats.webp, looks.webp and docs/og-image.png.

  .venv/bin/python scripts/make_readme_art.py <framesDir>"""
import sys
from pathlib import Path

from PIL import Image

BASE = Path(__file__).resolve().parent.parent
OUT = BASE / "docs" / "assets" / "readme"


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    src = Path(sys.argv[1])
    frames = [Image.open(p).convert("RGB") for p in sorted(src.glob("loop_*.jpg"))]
    if not frames:
        print(f"no loop_*.jpg in {src}: run scripts/make_readme_art.mjs first")
        return 1
    OUT.mkdir(parents=True, exist_ok=True)
    times = [85] * len(frames)
    times[0], times[-1] = 1600, 1800  # rest on the title and on the verdict
    frames[0].save(OUT / "scroll.webp", save_all=True, append_images=frames[1:], duration=times, loop=0, quality=62, method=4)
    for name in ("formats", "looks"):
        Image.open(src / f"{name}.png").convert("RGB").resize((1440, 810), Image.LANCZOS).save(OUT / f"{name}.webp", quality=84, method=6)
    Image.open(src / "share.png").convert("RGB").quantize(256, dither=Image.Dither.FLOYDSTEINBERG).save(BASE / "docs" / "og-image.png", optimize=True)
    for f in [*sorted(OUT.glob("*.webp")), BASE / "docs" / "og-image.png"]:
        print(f"{f.relative_to(BASE)}: {f.stat().st_size // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
