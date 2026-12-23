"""Parchment quote card + dark cards for the Kings Mountain test (the Little Bighorn card look, tools/make_quote_cards_lb.py)
-> assets/media/quote_<id>.jpg / dark_<id>.jpg. usage (from kingsmountain_test/): python3 tools/make_cards_km.py"""
import numpy as np, textwrap
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
M = "/home/user/battle-maps/kingsmountain_test/assets/media/"
SI = "/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf"; SR = "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"
CZ = "/home/user/battle-maps/kingsmountain_test/tools/cinzel-600.ttf"
PW, PH = 2400, 1350
QUOTES = {"murder": ("\u201cIt is murder to kill them now.\u201d", "COL. WILLIAM CAMPBELL · AS ONE OF HIS MEN REMEMBERED IT, 1823")}
DARK = {   # [big line, gold line, ivory line]
    "campbell": ["COLONEL WILLIAM CAMPBELL", "PATRIOT MILITIA · VIRGINIA", "NO PORTRAIT OF HIM IS KNOWN TO EXIST"],
    "130": ["ONLY ABOUT 130", "TWO MONTHS LATER", "OF MORE THAN 600 PRISONERS"],
    "rest": ["SO WHERE DID THE REST GO?", "", ""],
    "chapter1": ["FIRE AND SWORD", "CHAPTER 1", ""],
}
def paper(seed):
    rng = np.random.default_rng(seed)
    pap = np.full((PH, PW, 3), (214, 203, 176), np.float32) + rng.normal(0, 7, (PH, PW, 1)) + ndimage.gaussian_filter(rng.normal(0, 25, (PH, PW)), 40)[..., None]
    yy, xx = np.mgrid[0:PH, 0:PW]; v = 1 - 0.35 * (((xx - PW / 2) / (PW / 2)) ** 2 + ((yy - PH / 2) / (PH / 2)) ** 2)
    return Image.fromarray((pap * v[..., None]).clip(0, 255).astype(np.uint8))
for i, (k, (q, src)) in enumerate(QUOTES.items()):
    im = paper(i + 3); d = ImageDraw.Draw(im); ink = (30, 25, 20)
    lines = textwrap.wrap(q, 34); f = ImageFont.truetype(SI, 124); step = 150
    y0 = PH / 2 - (len(lines) * step) / 2 - 60
    for j, l in enumerate(lines): d.text((PW / 2, y0 + j * step), l, font=f, fill=ink, anchor="mm")
    y = y0 + len(lines) * step + 40
    d.line((PW / 2 - 300, y, PW / 2 + 300, y), fill=(120, 90, 40), width=3)
    d.text((PW / 2, y + 70), src, font=ImageFont.truetype(SR, 46), fill=(70, 55, 40), anchor="mm")
    im.save(M + f"quote_{k}.jpg", quality=92); print("quote", k)
for k, lines in DARK.items():
    im = Image.new("RGB", (PW, PH), (38, 32, 26)); d = ImageDraw.Draw(im); gold = (201, 170, 100); ivory = (240, 232, 214)
    if k == "chapter1":
        d.text((PW / 2, PH / 2 - 150), lines[1], font=ImageFont.truetype(CZ, 70), fill=gold, anchor="mm")
        d.line((PW / 2 - 300, PH / 2 - 70, PW / 2 + 300, PH / 2 - 70), fill=gold, width=4)
        d.text((PW / 2, PH / 2 + 60), lines[0], font=ImageFont.truetype(CZ, 190), fill=ivory, anchor="mm")
    else:
        big = 150 if len(lines[0]) < 20 else 118
        d.text((PW / 2, PH / 2 - 120 if lines[1] else PH / 2), lines[0], font=ImageFont.truetype(CZ, big), fill=ivory, anchor="mm")
        if lines[1]:
            d.line((PW / 2 - 380, PH / 2 - 20, PW / 2 + 380, PH / 2 - 20), fill=gold, width=4)
            d.text((PW / 2, PH / 2 + 60), lines[1], font=ImageFont.truetype(CZ, 64), fill=gold, anchor="mm")
            d.text((PW / 2, PH / 2 + 160), lines[2], font=ImageFont.truetype(CZ, 56), fill=ivory, anchor="mm")
    im.save(M + f"dark_{k}.jpg", quality=92); print("dark", k)
