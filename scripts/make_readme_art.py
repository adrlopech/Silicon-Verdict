#!/usr/bin/env python3
"""Turns the captures of scripts/make_readme_art.mjs into the files the README and the site use:
docs/assets/readme/short.webp and looks.webp (animated), formats.webp and docs/og-image.png.
With only the loops in <framesDir> (LOOP=1), the stills are left as they are.

  .venv/bin/python scripts/make_readme_art.py <framesDir>"""
import sys
from pathlib import Path

from PIL import Image, ImageChops

BASE = Path(__file__).resolve().parent.parent
OUT = BASE / "docs" / "assets" / "readme"
FPS = 15


def save_loop(frames: list[Image.Image], path: Path) -> None:
    """Equal frames in a row become one that lasts longer (the poster rests, the words wait to be read)."""
    kept, times = [], []
    for i, frame in enumerate(frames):
        ms = round((i + 1) * 1000 / FPS) - round(i * 1000 / FPS)
        if kept and ImageChops.difference(kept[-1], frame).getbbox() is None:
            times[-1] += ms
        else:
            kept.append(frame)
            times.append(ms)
    kept[0].save(path, save_all=True, append_images=kept[1:], duration=times, loop=0, quality=72, method=4)
    print(f"{path.name}: {path.stat().st_size // 1024} KB, {len(kept)} frames, {sum(times) / 1000:.1f} s")


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    src = Path(sys.argv[1])
    OUT.mkdir(parents=True, exist_ok=True)
    if not any(src.glob("*_000.png")):
        print(f"no loop in {src}: run scripts/make_readme_art.mjs first")
        return 1
    for prefix, name in (("loop", "short"), ("looks", "looks")):
        frames = sorted(src.glob(f"{prefix}_*.png"))
        if frames:
            save_loop([Image.open(p).convert("RGB") for p in frames], OUT / f"{name}.webp")
    if not (src / "share.png").exists():
        return 0
    if (src / "formats.png").exists():
        Image.open(src / "formats.png").convert("RGB").resize((1440, 810), Image.LANCZOS).save(OUT / "formats.webp", quality=84, method=6)
    Image.open(src / "share.png").convert("RGB").quantize(256, dither=Image.Dither.FLOYDSTEINBERG).save(BASE / "docs" / "og-image.png", optimize=True)
    for f in [*sorted(OUT.glob("*.webp")), BASE / "docs" / "og-image.png"]:
        print(f"{f.relative_to(BASE)}: {f.stat().st_size // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
