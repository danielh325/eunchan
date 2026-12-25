"""Compress the still pictures of the opening hand into public/.

Run by hand: python3 scripts/hand-poster.py <wide.png> <stacked.png>
The pictures come from scripts/hand-poster.html. Needs Pillow 11.3+ (AVIF).
"""
import sys
from pathlib import Path
from PIL import Image

if len(sys.argv) != 3:
    sys.exit(__doc__)
OUT = Path(__file__).resolve().parent.parent / "public"
for name, source in zip(("wide", "stacked"), sys.argv[1:]):
    image = Image.open(source).convert("RGBA")
    if image.getchannel("A").getextrema()[0] != 0:
        sys.exit(f"{source} has no clear background")
    image.save(OUT / f"hero-hand-{name}.avif", quality=50, speed=2)
    image.save(OUT / f"hero-hand-{name}.webp", quality=74, method=6)
    print(name, image.size, *((OUT / f"hero-hand-{name}.{kind}").stat().st_size for kind in ("avif", "webp")))
