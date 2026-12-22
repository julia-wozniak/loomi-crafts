"""Generate product scene photos with Gemini image editing.

Each shot in shots.json sends the real product photos as references plus a
scene prompt, and saves the returned images to .tmp/photos/out/<shot>/.

Usage (from the loomicrafts folder):
  python scripts/photos/generate_scenes.py --dry-run            # fetch refs, show cost, no API calls
  python scripts/photos/generate_scenes.py --only home-hero pairing --variants 2
  python scripts/photos/generate_scenes.py --list-models        # image models your key can use

Needs GEMINI_API_KEY in .env. Paid API: run --dry-run first and confirm the cost.
"""
from __future__ import annotations

import argparse
import base64
import io
import json
import mimetypes
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
TMP = ROOT / ".tmp" / "photos"
REF_DIR = TMP / "ref"
OUT_DIR = TMP / "out"
CATALOG = ROOT / "scripts" / "catalog-update" / "catalog-snapshot-2026-12-22.json"
API = "https://generativelanguage.googleapis.com/v1beta"

# Rough USD per output image, for the dry-run estimate only. Check the
# current Gemini pricing page before a paid run and update these numbers.
PRICE_PER_IMAGE = {
    "gemini-3-pro-image": 0.134,
    "gemini-3-pro-image-preview": 0.134,
    "gemini-2.5-flash-image": 0.039,
    "gemini-3.1-flash-image": 0.067,
}


UPSCALE_PROMPT = (
    "Recreate this exact photograph at a higher resolution. Keep the composition, framing, every object, "
    "the product shapes, ribs, marble patterns, colours and lighting identical. Only add natural fine detail "
    "and sharpness. Do not add, remove or move anything, and add no text."
)


def load_env() -> None:
    env = ROOT / ".env"
    if not env.exists():
        return
    for line in env.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def catalog_urls() -> dict[str, str]:
    rows = json.loads(CATALOG.read_text(encoding="utf-8"))
    return {r["handle"]: r["image_url"] for r in rows if r.get("image_url")}


def ref_path(ref: str, urls: dict[str, str]) -> Path:
    """Return a local file for a ref: 'local:<path>' or a catalog handle (downloaded once)."""
    if ref.startswith("local:"):
        p = ROOT / ref[len("local:"):]
        if not p.exists():
            sys.exit(f"Missing local reference: {p}")
        return p
    if ref not in urls:
        sys.exit(f"Unknown catalog handle in shots.json: {ref}")
    url = urls[ref]
    ext = Path(url.split("?")[0]).suffix.lower() or ".jpg"
    dest = REF_DIR / f"{ref}{ext}"
    if not dest.exists():
        REF_DIR.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(url, headers={"User-Agent": "loomi-photo-tool"})
        with urllib.request.urlopen(req, timeout=60) as r:
            dest.write_bytes(r.read())
        print(f"  downloaded {ref}")
    return dest


def encode_image(path: Path, max_side: int = 1600) -> dict:
    """Downscale large refs (keeps requests small) and return an inline_data part."""
    try:
        from PIL import Image

        im = Image.open(path)
        im = im.convert("RGB")
        im.thumbnail((max_side, max_side))
        buf = io.BytesIO()
        im.save(buf, "JPEG", quality=92)
        data, mime = buf.getvalue(), "image/jpeg"
    except ImportError:
        data = path.read_bytes()
        mime = mimetypes.guess_type(path.name)[0] or "image/jpeg"
    return {"inline_data": {"mime_type": mime, "data": base64.b64encode(data).decode()}}


def build_prompt(style: str, shot: dict) -> str:
    refs = "\n".join(f"- Reference image {i + 1}: {d}" for i, d in enumerate(shot["ref_notes"]))
    return (
        "Create a new photograph that features the exact products shown in the reference images.\n"
        f"{refs}\n\n"
        f"Scene: {shot['scene']}\n\n"
        f"{style}"
    )


def post(url: str, key: str, body: dict, tries: int = 5) -> dict:
    data = json.dumps(body).encode()
    for attempt in range(tries):
        req = urllib.request.Request(
            url, data=data, method="POST",
            headers={"Content-Type": "application/json", "x-goog-api-key": key},
        )
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors="replace")[:500]
            if e.code == 429 and "limit: 0" in msg:
                sys.exit("Gemini API 429 with quota limit 0: this model has no free tier. "
                         "Enable billing for the key's project in Google AI Studio, or pick another --model.\n" + msg)
            if e.code == 429 and "spend" in msg.lower():
                sys.exit("Gemini API 429: the project's monthly spending cap is reached. "
                         "Raise it in Google AI Studio (Billing / spend cap), then rerun with --only the missing shots.\n" + msg)
            if e.code in (429, 500, 502, 503, 504) and attempt < tries - 1:
                wait = 2 ** attempt * 5
                print(f"    HTTP {e.code}, retrying in {wait}s")
                time.sleep(wait)
                continue
            sys.exit(f"Gemini API error {e.code}: {msg}")
    sys.exit("Gemini API: out of retries")


def list_models(key: str) -> None:
    req = urllib.request.Request(f"{API}/models?pageSize=200", headers={"x-goog-api-key": key})
    with urllib.request.urlopen(req, timeout=60) as r:
        models = json.loads(r.read()).get("models", [])
    for m in models:
        if "image" in m["name"]:
            print(m["name"], "|", m.get("displayName", ""))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", nargs="*", help="shot ids to run (default: all)")
    ap.add_argument("--variants", type=int, default=2)
    ap.add_argument("--model", default=None, help="override the model in shots.json")
    ap.add_argument("--size", default="2K", choices=["1K", "2K", "4K"], help="output resolution")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--list-models", action="store_true")
    ap.add_argument("--upscale", nargs=2, metavar=("IMAGE", "ASPECT"),
                    help="recreate a chosen output at --size, e.g. .tmp/photos/out/home-hero/v1.png 4:5")
    args = ap.parse_args()

    load_env()
    key = os.environ.get("GEMINI_API_KEY", "")
    if args.list_models:
        if not key:
            sys.exit("GEMINI_API_KEY is not set in .env")
        list_models(key)
        return

    if args.upscale:
        if not key:
            sys.exit("GEMINI_API_KEY is not set in .env")
        src, aspect = Path(args.upscale[0]), args.upscale[1]
        model = args.model or json.loads((HERE / "shots.json").read_text(encoding="utf-8"))["model"]
        body = {
            "contents": [{"role": "user", "parts": [
                {"text": UPSCALE_PROMPT}, encode_image(src, max_side=2048)]}],
            "generationConfig": {"responseModalities": ["TEXT", "IMAGE"],
                                 "imageConfig": {"aspectRatio": aspect, "imageSize": args.size}},
        }
        print(f"Upscaling {src} to {args.size} with {model}")
        resp = post(f"{API}/models/{model}:generateContent", key, body)
        parts = [p for c in resp.get("candidates", []) for p in c.get("content", {}).get("parts", [])
                 if "inlineData" in p or "inline_data" in p]
        if not parts:
            sys.exit(f"No image returned: {json.dumps(resp)[:300]}")
        blob = parts[0].get("inlineData") or parts[0].get("inline_data")
        dest = src.with_name(f"{src.stem}-{args.size.lower()}.png")
        dest.write_bytes(base64.b64decode(blob["data"]))
        print("Saved", dest)
        return

    cfg = json.loads((HERE / "shots.json").read_text(encoding="utf-8"))
    model = args.model or cfg["model"]
    shots = [s for s in cfg["shots"] if not args.only or s["id"] in args.only]
    if args.only:
        missing = set(args.only) - {s["id"] for s in shots}
        if missing:
            sys.exit(f"Unknown shot ids: {', '.join(sorted(missing))}")

    urls = catalog_urls()
    total = len(shots) * args.variants
    price = PRICE_PER_IMAGE.get(model)
    print(f"Model: {model}")
    print(f"Shots: {len(shots)} x {args.variants} variants = {total} images")
    print(f"Estimated cost: {'~$%.2f' % (total * price) if price else 'unknown (no price for this model)'}")

    for shot in shots:
        paths = [ref_path(r, urls) for r in shot["refs"]]
        if len(paths) != len(shot["ref_notes"]):
            sys.exit(f"{shot['id']}: refs and ref_notes must have the same length")
    if args.dry_run:
        print("\nDry run: references are cached in", REF_DIR)
        for shot in shots:
            print(f"- {shot['id']} ({shot['aspect']}): {', '.join(shot['refs'])}")
        return
    if not key:
        sys.exit("GEMINI_API_KEY is not set in .env")

    for shot in shots:
        out = OUT_DIR / shot["id"]
        out.mkdir(parents=True, exist_ok=True)
        prompt = build_prompt(cfg["style"], shot)
        parts = [{"text": prompt}] + [encode_image(ref_path(r, urls)) for r in shot["refs"]]
        body = {
            "contents": [{"role": "user", "parts": parts}],
            "generationConfig": {
                "responseModalities": ["TEXT", "IMAGE"],
                "imageConfig": {"aspectRatio": shot["aspect"], "imageSize": args.size},
            },
        }
        existing = len(list(out.glob("v*.png")))
        for v in range(args.variants):
            n = existing + v + 1
            print(f"{shot['id']}: variant {n}")
            resp = post(f"{API}/models/{model}:generateContent", key, body)
            imgs = [
                p for c in resp.get("candidates", [])
                for p in c.get("content", {}).get("parts", [])
                if "inlineData" in p or "inline_data" in p
            ]
            if not imgs:
                reason = json.dumps(resp.get("candidates", [{}])[0].get("finishReason", resp))[:300]
                print(f"  no image returned: {reason}")
                continue
            blob = imgs[0].get("inlineData") or imgs[0].get("inline_data")
            (out / f"v{n}.png").write_bytes(base64.b64decode(blob["data"]))
        (out / "request.json").write_text(
            json.dumps({"model": model, "aspect": shot["aspect"], "refs": shot["refs"], "prompt": prompt},
                       ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
    print("Done. Outputs in", OUT_DIR)


if __name__ == "__main__":
    main()
