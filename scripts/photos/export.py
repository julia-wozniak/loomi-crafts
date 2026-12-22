"""Build the review page, and export chosen variants to src/assets as webp.

  python scripts/photos/export.py review              # writes .tmp/photos/review.html
  python scripts/photos/export.py export picks.json   # {"home-hero": "v1-2k", "pairing": "v2-2k", ...}
  Extra uses of other variants: {"any-key": {"shot": "cat-candles", "variant": "v2", "name": "blog-candles"}}

Export names: src/assets/scene-<shot>.webp (long edge <= 1600, quality 82).
home-hero also gets scene-home-hero-1200.webp and scene-home-hero-720.webp.
"""
from __future__ import annotations

import html
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
TMP = ROOT / ".tmp" / "photos"
OUT = TMP / "out"
ASSETS = ROOT / "src" / "assets"
WIDE = {"about-hero": 2400}  # full-width slots get a larger long edge


def review() -> None:
    cfg = json.loads((HERE / "shots.json").read_text(encoding="utf-8"))
    refs = {p.stem: p for p in (TMP / "ref").glob("*")}
    blocks = []
    for shot in cfg["shots"]:
        d = OUT / shot["id"]
        variants = sorted(d.glob("v*.png")) if d.exists() else []
        ref_imgs = []
        for r in shot["refs"]:
            p = ROOT / r[len("local:"):] if r.startswith("local:") else refs.get(r)
            if p:
                ref_imgs.append(f'<figure class="ref"><img src="{p.as_uri()}"><figcaption>wzór: {html.escape(r.split("/")[-1])}</figcaption></figure>')
        var_imgs = [
            f'<figure><a href="{v.as_uri()}" target="_blank"><img src="{v.as_uri()}"></a><figcaption>{v.stem}</figcaption></figure>'
            for v in variants
        ]
        blocks.append(
            f'<section><h2>{shot["id"]}</h2><p>{html.escape(shot["slot"])}</p>'
            f'<div class="row">{"".join(ref_imgs)}<span class="sep"></span>{"".join(var_imgs) or "<em>brak</em>"}</div></section>'
        )
    page = f"""<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><title>Loomi – wybór zdjęć</title>
<style>
body{{font-family:system-ui,sans-serif;background:#F1EEE9;color:#1D1A17;margin:0;padding:32px}}
h1{{font-weight:500}} section{{background:#FAF8F4;border:1px solid #C8CAC4;border-radius:4px;padding:16px 20px;margin:0 0 24px}}
h2{{margin:0 0 4px;font-size:18px}} p{{margin:0 0 12px;color:#5a534c;font-size:13px}}
.row{{display:flex;gap:12px;align-items:flex-end;overflow-x:auto}} figure{{margin:0}}
img{{height:340px;display:block;border-radius:3px}} .ref img{{height:160px;opacity:.9}}
figcaption{{font-size:13px;padding-top:4px;text-align:center}} .sep{{width:1px;align-self:stretch;background:#C8CAC4;margin:0 8px}}
</style></head><body><h1>Loomi – wybór zdjęć</h1><p>Po lewej wzór (oryginalne zdjęcie), po prawej warianty. Kliknij zdjęcie, aby otworzyć w pełnym rozmiarze.</p>
{''.join(blocks)}</body></html>"""
    dest = TMP / "review.html"
    dest.write_text(page, encoding="utf-8")
    print("Review page:", dest)


def save_webp(im: Image.Image, dest: Path, long_edge: int) -> None:
    im = im.copy()
    im.thumbnail((long_edge, long_edge), Image.LANCZOS)
    im.save(dest, "WEBP", quality=82, method=6)
    print(f"  {dest.name} {im.size} {dest.stat().st_size // 1024} KB")


def export(picks_file: str) -> None:
    picks = json.loads(Path(picks_file).read_text(encoding="utf-8"))
    for key, variant in picks.items():
        # value is "v1" (exports scene-<shot>.webp) or {"shot": ..., "variant": ..., "name": ...}
        name = None
        shot = key
        if isinstance(variant, dict):
            shot, name, variant = variant["shot"], variant["name"], variant["variant"]
        src = OUT / shot / f"{variant}.png"
        if not src.exists():
            sys.exit(f"Missing {src}")
        im = Image.open(src).convert("RGB")
        print(shot, "<-", src.name, im.size)
        if name:
            save_webp(im, ASSETS / f"scene-{name}.webp", 1600)
        elif shot == "home-hero":
            for w in (1200, 720):
                h = round(im.height * w / im.width)
                im.resize((w, h), Image.LANCZOS).save(ASSETS / f"scene-home-hero-{w}.webp", "WEBP", quality=82, method=6)
                print(f"  scene-home-hero-{w}.webp {(w, h)}")
        else:
            save_webp(im, ASSETS / f"scene-{shot}.webp", WIDE.get(shot, 1600))


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "review":
        review()
    elif len(sys.argv) == 3 and sys.argv[1] == "export":
        export(sys.argv[2])
    else:
        sys.exit(__doc__)
