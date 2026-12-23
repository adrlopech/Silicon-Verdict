#!/usr/bin/env python3
"""Turns the captures of scripts/make_readme_art.mjs into the files the README and the site use:
docs/assets/readme/short.webp (animated), formats.webp, looks.webp and docs/og-image.png.
With only the loop in <framesDir> (LOOP=1), the stills are left as they are.

  .venv/bin/python scripts/make_readme_art.py <framesDir>"""
import sys
from pathlib import Path

from PIL import Image, ImageChops

BASE = Path(__file__).resolve().parent.parent
OUT = BASE / "docs" / "assets" / "readme"
FPS = 15


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    src = Path(sys.argv[1])
    frames = [Image.open(p).convert("RGB") for p in sorted(src.glob("loop_*.png"))]
    if not frames:
        print(f"no loop_*.png in {src}: run scripts/make_readme_art.mjs first")
        return 1
    OUT.mkdir(parents=True, exist_ok=True)
    # equal frames in a row become one that lasts longer (the poster rests, the words wait to be read)
    kept, times = [], []
    for i, frame in enumerate(frames):
        ms = round((i + 1) * 1000 / FPS) - round(i * 1000 / FPS)
        if kept and ImageChops.difference(kept[-1], frame).getbbox() is None:
            times[-1] += ms
        else:
            kept.append(frame)
            times.append(ms)
    kept[0].save(OUT / "short.webp", save_all=True, append_images=kept[1:], duration=times, loop=0, quality=72, method=4)
    if not (src / "share.png").exists():
        print(f"short.webp: {(OUT / 'short.webp').stat().st_size // 1024} KB, {len(kept)} frames, {sum(times) / 1000:.1f} s")
        return 0
    for name in ("formats", "looks"):
        Image.open(src / f"{name}.png").convert("RGB").resize((1440, 810), Image.LANCZOS).save(OUT / f"{name}.webp", quality=84, method=6)
    Image.open(src / "share.png").convert("RGB").quantize(256, dither=Image.Dither.FLOYDSTEINBERG).save(BASE / "docs" / "og-image.png", optimize=True)
    for f in [*sorted(OUT.glob("*.webp")), BASE / "docs" / "og-image.png"]:
        print(f"{f.relative_to(BASE)}: {f.stat().st_size // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
