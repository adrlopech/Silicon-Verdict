"""Trims the pictures of stills.mjs and writes docs/assets/parts/: `node stills.mjs /tmp/parts && python stills.py /tmp/parts`. `-s` is the size for phones; `-b` the same part out of focus, for the back of the hero."""
import sys
from pathlib import Path

from PIL import Image, ImageFilter

SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parents[2] / "docs/assets/parts"
SIZES = {"gpu": (1000, 520), "case": (940, 480), "cpu": (460, 230), "ram": (640, 320), "fan": (480, 240), "ssd": (560, 280), "psu": (560, 0), "router": (440, 0), "headset": (360, 0), "phone": (250, 0), "mouse": (260, 0), "hdd": (460, 0), "monitor": (560, 0)}
OUT.mkdir(parents=True, exist_ok=True)


def save(im: Image.Image, width: int, name: str, q: int = 82) -> None:
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", "WEBP", quality=q, alpha_quality=85, method=6)
    print(name, im.size, (OUT / f"{name}.webp").stat().st_size // 1024, "KB")


for name, (big, small) in SIZES.items():
    im = Image.open(SRC / f"{name}.png")
    im = im.crop(im.getbbox())
    q = 66 if name == "fan" else 78  # the fluff on the fan is all fine detail
    save(im, big, name, q)
    if small:
        save(im, small, name + "-s", q)
for name in ("psu", "mouse", "hdd"):
    im = Image.open(SRC / f"{name}.png")
    im = im.crop(im.getbbox())
    im = im.resize((220, round(im.height * 220 / im.width)), Image.LANCZOS)
    pad = Image.new("RGBA", (im.width + 60, im.height + 60))
    pad.paste(im, (30, 30))
    save(pad.convert("RGBa").filter(ImageFilter.GaussianBlur(6)).convert("RGBA"), 240, name + "-b", 70)
