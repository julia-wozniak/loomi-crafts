"""Builds report.html (pricing + descriptions report) from report-data.json.

Product thumbnails are fetched once from the Shopify CDN into .thumbs/ and
embedded as small WebP data URIs, so the page works offline / in a sandbox.
Usage: python build_report.py
"""
import base64
import html
import io
import json
import urllib.request
from pathlib import Path

from PIL import Image

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
THUMBS = HERE / ".thumbs"
THUMBS.mkdir(exist_ok=True)

data = json.loads((HERE / "report-data.json").read_text(encoding="utf-8"))
products, market = data["products"], data["market"]


def to_webp(img: Image.Image, width: int, q: int) -> str:
    img = img.convert("RGB")
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    buf = io.BytesIO()
    img.save(buf, "WEBP", quality=q, method=6)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()


def thumb(p) -> str:
    cache = THUMBS / f"{p['handle']}.webp"
    if not cache.exists():
        url = p["image"] + ("&" if "?" in p["image"] else "?") + "width=320"
        req = urllib.request.Request(url, headers={"User-Agent": "catalog-report/1.0"})
        raw = urllib.request.urlopen(req, timeout=30).read()
        img = Image.open(io.BytesIO(raw))
        side = min(img.size)
        left, top = (img.width - side) // 2, (img.height - side) // 2
        img.crop((left, top, left + side, top + side)).convert("RGB").resize((240, 240), Image.LANCZOS).save(cache, "WEBP", quality=70, method=6)
    return "data:image/webp;base64," + base64.b64encode(cache.read_bytes()).decode()


hero = to_webp(Image.open(ROOT / "src/assets/about-apiary.jpg"), 1100, 68)

rows = []
for p in products:
    rows.append({
        "h": p["handle"], "t": p["title"], "type": p["type"],
        "old": p["old_price"], "new": p["new_price"],
        "w": p["weight"], "dim": p["dimensions"],
        "p100o": p["per100_old"], "p100n": p["per100_new"],
        "why": p["reason"], "desc": p["new_desc"], "uses": p["uses"],
        "seo_t": p["seo_title"], "seo_d": p["seo_desc"],
        "est": p["estimates"], "todo": p["todo"], "img": thumb(p),
    })

old_sum = sum(r["old"] for r in rows)
new_sum = sum(r["new"] for r in rows)
up = sum(r["new"] > r["old"] for r in rows)
down = sum(r["new"] < r["old"] for r in rows)
same = len(rows) - up - down
todo_weigh = sum("zważ" in r["todo"] for r in rows)
todo_burn = sum(any("czas" in t for t in r["todo"]) for r in rows)
todo_dim = sum(any("wymiar" in t for t in r["todo"]) for r in rows)
pct = (new_sum / old_sum - 1) * 100


def pl(n, dec=0):
    s = f"{n:,.{dec}f}".replace(",", " ").replace(".", ",")
    return s


# Candle zł/100 g: market points (with per100) vs Loomi new range
bars = [{"label": f"{m['shop']} – {m['item']}", "v": float(m["per100"].split()[0].replace(",", ".")), "kind": "rynek", "ok": m["confirmed"]}
        for m in market if m["per100"] != "—"]
med = sorted(r["p100n"] for r in rows if r["p100n"] and r["w"] >= 150)
bars.append({"label": "Loomi – świece 150–410 g (mediana nowych cen)", "v": med[len(med) // 2], "kind": "loomi", "ok": True})
small = sorted(r["p100n"] for r in rows if r["p100n"] and r["w"] < 150)
bars.append({"label": "Loomi – małe świece 50–125 g (mediana nowych cen)", "v": small[len(small) // 2], "kind": "loomi", "ok": True})

e = html.escape
market_rows = "".join(
    f"<tr><td><a href=\"{e(m['url'])}\">{e(m['shop'])}</a></td><td>{e(m['item'])}</td>"
    f"<td class=num>{e(m['price'])}</td><td>{'<span class=ok>potwierdzone na stronie sklepu</span>' if m['confirmed'] else '<span class=un>niepotwierdzone (fragment wyszukiwarki)</span>'}</td></tr>"
    for m in market)

page = (HERE / "report_template.html").read_text(encoding="utf-8")
page = (page
        .replace("__HERO__", hero)
        .replace("__DATA__", json.dumps(rows, ensure_ascii=False).replace("</", "<\\/"))
        .replace("__BARS__", json.dumps(bars, ensure_ascii=False))
        .replace("__MARKET_ROWS__", market_rows)
        .replace("__OLD__", pl(old_sum)).replace("__NEW__", pl(new_sum))
        .replace("__PCT__", pl(pct, 1)).replace("__UP__", str(up))
        .replace("__DOWN__", str(down)).replace("__SAME__", str(same))
        .replace("__N__", str(len(rows)))
        .replace("__TW__", str(todo_weigh)).replace("__TB__", str(todo_burn)).replace("__TD__", str(todo_dim)))
out = HERE / "report.html"
out.write_text(page, encoding="utf-8")
print(f"{out} {out.stat().st_size // 1024} KB | basket {old_sum:.0f} -> {new_sum:.0f} ({pct:+.1f}%) up {up} down {down} same {same}")
