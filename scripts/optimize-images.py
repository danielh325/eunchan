"""Write AVIF copies of every photo at the sizes the site shows them.

Run by hand after adding an image: python3 scripts/optimize-images.py
Images already in the manifest are skipped; delete their entry to redo them.
Needs Pillow 11.3+ (AVIF). The output in public/avif and src/data/avif.json is committed,
so builds never need it. The WebP originals stay as the fallback.
"""
import io, json, math, re
from pathlib import Path
from PIL import Image, ImageChops, ImageStat

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "public/__l5e/assets-v1"
OUT = ROOT / "public/avif"
WIDTHS = (360, 720, 1100)
SMALLEST_WORTH_IT = 8_000  # bytes; logos are already tiny
MIN_PSNR = 40.0  # dB against the source at the same size: no visible difference


def psnr(a, b):
    mse = sum(ImageStat.Stat(ImageChops.difference(a.convert("RGB"), b.convert("RGB"))).sum2) / (a.width * a.height * 3)
    return 99.0 if mse == 0 else 10 * math.log10(255 * 255 / mse)


def encode(image):
    """The smallest quality step that still clears the PSNR floor."""
    for quality in (62, 70, 77, 84, 90):
        buffer = io.BytesIO()
        image.save(buffer, "AVIF", quality=quality, speed=3, subsampling="4:4:4")
        if psnr(image, Image.open(buffer)) >= MIN_PSNR:
            break
    return buffer.getvalue(), quality


def main():
    OUT.mkdir(exist_ok=True)
    listing = ROOT / "src/data/avif.json"
    manifest, before, after = json.loads(listing.read_text()) if listing.exists() else {}, 0, 0
    for path in sorted(SOURCE.glob("*/*.webp")):
        if re.search(r"-\d{3,4}\.webp$", path.name) or path.stat().st_size < SMALLEST_WORTH_IT or path.parent.name in manifest:
            continue
        original = Image.open(path)
        original = original.convert("RGBA" if "A" in original.getbands() else "RGB")
        kept = []
        for width in sorted({min(w, original.width) for w in WIDTHS} | {min(original.width, 1600)}):
            height = round(original.height * width / original.width)
            image = original if width == original.width else original.resize((width, height), Image.LANCZOS)
            data, quality = encode(image)
            if width == original.width and len(data) >= path.stat().st_size:
                continue  # the original file is already smaller
            (OUT / f"{path.parent.name}-{width}.avif").write_bytes(data)
            kept.append(width)
            after += len(data)
        if kept:
            manifest[path.parent.name] = kept
        before += path.stat().st_size
        print(f"{path.name:44} {path.stat().st_size // 1024:4} KB  ->  " + ", ".join(f"{w}w {(OUT / f'{path.parent.name}-{w}.avif').stat().st_size // 1024} KB" for w in kept))
    listing.write_text(json.dumps(manifest, separators=(",", ":")) + "\n")
    print(f"{len(manifest)} images listed; new originals {before // 1024} KB, all AVIF sizes {after // 1024} KB")


main()
