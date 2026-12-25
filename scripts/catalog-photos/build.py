"""Makes the web sizes of the product photos.

Usage: python scripts/catalog-photos/build.py [handle ...]
Reads photo-originals/<handle>.(jpg|png) and writes to public/catalog:
  <handle>.jpg (up to 1600 px wide: zoom, link previews, emails)
  <handle>-1200.webp, <handle>-700.webp, <handle>-240.webp
src/lib/images.ts picks between them, so keep the widths in step.
"""
import io
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

ROOT = Path(__file__).resolve().parents[2]
SRC, OUT = ROOT / "photo-originals", ROOT / "public" / "catalog"
SRGB = ImageCms.createProfile("sRGB")


def load(path):
    im = ImageOps.exif_transpose(Image.open(path))
    icc = im.info.get("icc_profile")
    if im.mode == "RGBA":
        flat = Image.new("RGB", im.size, "white")
        flat.paste(im, mask=im.getchannel("A"))
        im = flat
    im = im.convert("RGB")
    if icc:
        im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), SRGB, outputMode="RGB")
    return im


def resized(im, width):
    if im.width <= width:
        return im
    return im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)


def build(path):
    im = resized(load(path), 1600)
    im.info.clear()
    im.save(OUT / f"{path.stem}.jpg", quality=84, optimize=True, progressive=True)
    for width in (1200, 700, 240):
        resized(im, width).save(OUT / f"{path.stem}-{width}.webp", quality=90, method=5)
    return path.stem


wanted = set(sys.argv[1:])
files = [p for p in sorted(SRC.iterdir()) if p.suffix in {".jpg", ".png"} and (not wanted or p.stem in wanted)]
OUT.mkdir(parents=True, exist_ok=True)
with ThreadPoolExecutor(4) as pool:
    print(len(list(pool.map(build, files))), "photos ready")
