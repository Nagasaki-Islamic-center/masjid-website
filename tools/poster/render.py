#!/usr/bin/env python3
"""Render a poster artboard (.dc.html from the posters canvas) to a PNG (1080 wide; the height comes from the artboard's $preview, default 1080).

Usage:  python3 tools/poster/render.py <artboard.dc.html> src/assets/posters/YYYY-MM-DD-short-title.png

Needs: pip install playwright (uses /usr/bin/google-chrome if present, else
`python3 -m playwright install chromium`) and `npm install` in tools/poster
(local Amiri / Poppins / Noto Sans JP fonts, so no web access is needed).
The canvas's /_blob/ images (logo and the three QR codes) are mapped to tools/poster/assets.
"""
import asyncio, os, re, sys, pathlib

HERE = pathlib.Path(__file__).resolve().parent
BLOBS = {
    "d2fbc4e7728ca69a8ea1632ecc6cef1f": "logo.png",
    "66324e6b38535ad4a2fa06e5db0ef448": "qr-email.png",
    "28d547c764ba53a6928a336065fea671": "qr-facebook.png",
    "a37a27cb8988a819289197046a930a8f": "qr-facebook-page.png",  # new Facebook Page (from 26 Dec 2026)
    "4df73e5a41a0653216091738367cc89b": "qr-instagram.png",
}
ALT = {"logo": "logo.png", "email": "qr-email.png", "facebook": "qr-facebook-page.png", "instagram": "qr-instagram.png"}

def build(src: str) -> str:
    body = re.search(r"<x-dc>(.*)</x-dc>", src, re.S).group(1)
    body = re.sub(r"<helmet>.*?</helmet>", "", body, flags=re.S)
    def img(m):
        tag = m.group(0)
        h = re.search(r"/_blob/([0-9a-f]+)", tag)
        f = BLOBS.get(h.group(1)) if h else None
        if not f:  # unknown blob: guess from alt text
            alt = (re.search(r'alt="([^"]*)"', tag) or [None, ""])[1].lower()
            f = next((v for k, v in ALT.items() if k in alt), None)
        if not f:
            sys.exit(f"Unknown image in artboard: {tag[:120]}")
        return re.sub(r'src="[^"]*"', f'src="file://{HERE}/assets/{f}"', tag)
    body = re.sub(r"<img\b[^>]*>", img, body)
    fs = HERE / "node_modules" / "@fontsource"
    css = "".join(f'@import url("file://{fs}/{p}");\n' for p in [
        "amiri/400.css", "amiri/700.css", "poppins/400.css", "poppins/500.css", "poppins/600.css",
        "noto-sans-jp/400.css", "noto-sans-jp/500.css", "noto-sans-jp/700.css"])
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{css}body{{margin:0}}</style></head><body>{body}</body></html>'

async def main(inp, out):
    from playwright.async_api import async_playwright
    raw = open(inp, encoding="utf-8").read()
    m = re.search(r'"\$preview"\s*:\s*\{[^}]*"height"\s*:\s*(\d+)', raw)
    H = int(m.group(1)) if m else 1080
    html = build(raw)
    tmp = pathlib.Path(out).with_suffix(".render.html")
    tmp.write_text(html, encoding="utf-8")
    async with async_playwright() as p:
        kw = {"executable_path": "/usr/bin/google-chrome"} if os.path.exists("/usr/bin/google-chrome") else {}
        b = await p.chromium.launch(**kw)
        pg = await b.new_page(viewport={"width": 1080, "height": H})
        await pg.goto(tmp.resolve().as_uri())
        await pg.evaluate("document.fonts.ready")
        await pg.wait_for_timeout(500)
        await pg.screenshot(path=out, clip={"x": 0, "y": 0, "width": 1080, "height": H})
        await b.close()
    tmp.unlink()
    print("saved", out)

if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    asyncio.run(main(sys.argv[1], sys.argv[2]))
