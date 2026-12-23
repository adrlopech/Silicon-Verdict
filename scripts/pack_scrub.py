"""Packs the stills that docs/home.js plays inside the phone: six files (one per beat, 20 webp stills each) instead of 120 requests, so each beat is fetched only when the scroll gets near it.

File format: twenty little-endian uint32 lengths, then the twenty webp files one after another.
usage: python scripts/pack_scrub.py <folder with 000.webp ... 119.webp>
The first still and the middle one of each beat also stay as plain files (poster of the phone; page without JavaScript).
"""
import shutil
import struct
import sys
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "docs" / "assets" / "scrub"
BEATS, PER = 6, 20


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    src = Path(sys.argv[1])
    stills = [src / f"{i:03d}.webp" for i in range(BEATS * PER)]
    missing = [p.name for p in stills if not p.is_file()]
    if missing:
        sys.exit(f"missing stills in {src}: {', '.join(missing[:5])}")
    OUT.mkdir(parents=True, exist_ok=True)
    for b in range(BEATS):
        blobs = [p.read_bytes() for p in stills[b * PER:(b + 1) * PER]]
        (OUT / f"{b}.bin").write_bytes(struct.pack(f"<{PER}I", *map(len, blobs)) + b"".join(blobs))
    for i in [0, *range(15, BEATS * PER, PER)]:
        if stills[i].resolve() != (OUT / stills[i].name).resolve():
            shutil.copy(stills[i], OUT / stills[i].name)
    print(f"{BEATS} packs, {sum(p.stat().st_size for p in OUT.glob('*.bin')) // 1024} KB in {OUT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
