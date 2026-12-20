"""Parchment quote cards + dark title cards for the Little Bighorn archive blocks -> assets/media/quote_<id>.jpg / dark_<id>.jpg"""
import numpy as np, textwrap
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
M = "/home/user/battle-maps/littlebighorn/assets/media/"
SI = "/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf"; SR = "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"
CZ = "/home/user/battle-maps/littlebighorn/tools/cinzel-600.ttf"
PW, PH = 2400, 1350
QUOTES = {
    "twomoons": ("\u201cWe circled all around him, swirling like water around a stone.\u201d", "TWO MOONS, NORTHERN CHEYENNE · TO HAMLIN GARLAND, 1898"),
    "treaty12": ("\u201c... unless executed and signed by at least three-fourths of all the adult male Indians, occupying or interested in the same.\u201d", "TREATY OF FORT LARAMIE, 1868 · ARTICLE XII"),
    "renoverdict": ("\u201c... there was nothing in his conduct which requires animadversion from this Court.\u201d", "RENO COURT OF INQUIRY · CHICAGO, 1879"),
    "slaughter": ("\u201cThe greatest slaughter of United States troops by Indians on record.\u201d", "A NEWSPAPER EDITORIAL · JULY 1876"),
    "riperank": ("\u201cA more ripe and rank case of dishonorable dealings will never, in all probability, be found in our history.\u201d", "U.S. COURT OF CLAIMS, 1975 · QUOTED BY THE SUPREME COURT, 1980"),
}
DARK = {
    "crazyhorse": ["CRAZY HORSE", "OGLALA LAKOTA", "NO PHOTOGRAPH OF HIM EXISTS"],
    "crazyhorse_end": ["CRAZY HORSE", "c. 1840 \u2013 1877", "BURIAL PLACE UNKNOWN"],
}
def paper(seed):
    rng = np.random.default_rng(seed)
    pap = np.full((PH, PW, 3), (214, 203, 176), np.float32) + rng.normal(0, 7, (PH, PW, 1)) + ndimage.gaussian_filter(rng.normal(0, 25, (PH, PW)), 40)[..., None]
    yy, xx = np.mgrid[0:PH, 0:PW]; v = 1 - 0.35 * (((xx - PW / 2) / (PW / 2)) ** 2 + ((yy - PH / 2) / (PH / 2)) ** 2)
    return Image.fromarray((pap * v[..., None]).clip(0, 255).astype(np.uint8))
for i, (k, (q, src)) in enumerate(QUOTES.items()):
    im = paper(i + 3); d = ImageDraw.Draw(im); ink = (30, 25, 20)
    lines = textwrap.wrap(q, 34); f = ImageFont.truetype(SI, 104); step = 128
    y0 = PH / 2 - (len(lines) * step) / 2 - 60
    for j, l in enumerate(lines): d.text((PW / 2, y0 + j * step), l, font=f, fill=ink, anchor="mm")
    y = y0 + len(lines) * step + 40
    d.line((PW / 2 - 300, y, PW / 2 + 300, y), fill=(120, 90, 40), width=3)
    d.text((PW / 2, y + 70), src, font=ImageFont.truetype(SR, 46), fill=(70, 55, 40), anchor="mm")
    im.save(M + f"quote_{k}.jpg", quality=92); print("quote", k)
for k, lines in DARK.items():
    im = Image.new("RGB", (PW, PH), (38, 32, 26)); d = ImageDraw.Draw(im); gold = (201, 170, 100); ivory = (240, 232, 214)
    d.text((PW / 2, PH / 2 - 120), lines[0], font=ImageFont.truetype(CZ, 150), fill=ivory, anchor="mm")
    d.line((PW / 2 - 380, PH / 2 - 20, PW / 2 + 380, PH / 2 - 20), fill=gold, width=4)
    d.text((PW / 2, PH / 2 + 60), lines[1], font=ImageFont.truetype(CZ, 64), fill=gold, anchor="mm")
    d.text((PW / 2, PH / 2 + 160), lines[2], font=ImageFont.truetype(CZ, 56), fill=ivory, anchor="mm")
    im.save(M + f"dark_{k}.jpg", quality=92); print("dark", k)
