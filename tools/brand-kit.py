"""Builds the brand kit from brand/kit.html: six pages as PNG and one PDF, the share picture, and the web copies for
davey.jaybulb.com/brand. Pictures come from `snap` (~/.local/bin, a Mac's own WebKit, no window), at twice the size on
a retina screen. Needs Pillow.      python3 tools/brand-kit.py
"""
import shutil
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
KIT, SITE = ROOT / "brand" / "kit", ROOT / "landing" / "brand"
PAGES = ["cover", "logo", "colour", "type", "screens", "in-use"]
LIGHT = 'document.documentElement.setAttribute("data-theme","light");'
PAIRS = [("white on Action", "#FFFFFF", "#1D4ED8"), ("white on Night", "#FFFFFF", "#0A1F55"), ("Wire on Night", "#8FD0FF", "#0A1F55"),
         ("Ink on Red", "#15161C", "#FF4F45"), ("Ink on Yellow", "#15161C", "#FFC928"), ("Ink on Green", "#15161C", "#2FC85A")]


def contrast(a, b):
    def lum(h):
        v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
        v = [c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4 for c in v]
        return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]
    low, high = sorted((lum(a), lum(b)))
    return (high + .05) / (low + .05)


def snap(page, out, w, h, js='return "ok"'):
    subprocess.run(["snap", str(page), str(out), str(w), str(h), js], check=True, stdout=subprocess.DEVNULL)


def main():
    tmp = Path(tempfile.mkdtemp())
    KIT.mkdir(exist_ok=True)
    SITE.mkdir(exist_ok=True)
    for w in ("Regular", "Semibold", "Bold", "Heavy"):
        shutil.copy(ROOT / f"type/fonts/Boxy-{w}.woff2", tmp)
    shutil.copy(ROOT / "brand/icon-1024.png", tmp / "icon.png")
    Image.open(ROOT / "landing/shots/describe-light.webp").save(tmp / "app.png")

    # the real site, photographed now
    page = ROOT / "landing/index.html"
    still = LIGHT + 'document.documentElement.style.scrollBehavior="auto"; document.querySelector("iframe").style.height="560px";'
    snap(page, tmp / "phone.png", 390, 844, still + 'var r=document.querySelector(".seam-range"); r.value=12; r.dispatchEvent(new Event("input")); setTimeout(function(){document.querySelector("#said bdi").textContent="a sign in screen"}, 2500); return "ok"')
    snap(page, tmp / "foot.png", 1200, 620, still + 'window.scrollTo(0, document.body.scrollHeight); setTimeout(function(){var r=document.querySelector(".word-band canvas").getBoundingClientRect(); document.querySelector(".foot").dispatchEvent(new PointerEvent("pointermove",{clientX:r.width*.625, clientY:r.top+r.height*.6, bubbles:true}))}, 800); return "ok"')
    foot = Image.open(tmp / "foot.png")
    band = round(min(400, max(240, .28 * 1200))) * foot.width // 1200
    foot.crop((0, foot.height - band, foot.width, foot.height)).save(tmp / "band.png")

    shutil.copy(ROOT / "brand/og.html", tmp)
    snap(tmp / "og.html", tmp / "og.png", 1200, 630)
    Image.open(tmp / "og.png").convert("RGB").resize((1200, 630), Image.LANCZOS).save(ROOT / "landing/og.png", optimize=True)

    words = ", ".join(f"{n} {contrast(a, b):.1f}" for n, a, b in PAIRS)
    assert all(contrast(a, b) >= 4.5 for _, a, b in PAIRS), words
    (tmp / "kit.html").write_text((ROOT / "brand/kit.html").read_text().replace("{{contrast}}", words))
    sheets = []
    for i, name in enumerate(PAGES, 1):
        out = KIT / f"{i}-{name}.png"
        snap(tmp / "kit.html", out, 1200, 750, f'document.body.dataset.page="{i}"; return "ok"')
        im = Image.open(out).convert("RGB")
        if im.width != 2400:
            im = im.resize((2400, 1500), Image.LANCZOS)
        im.save(out, optimize=True)
        im.resize((1600, 1000), Image.LANCZOS).save(SITE / f"{i}-{name}.webp", quality=88)
        sheets.append(im)
        print(out.relative_to(ROOT))
    pdf = KIT / "davey-brand-kit.pdf"
    sheets[0].save(pdf, save_all=True, append_images=sheets[1:], resolution=192)
    shutil.copy(pdf, SITE)
    shutil.rmtree(tmp)


main()
