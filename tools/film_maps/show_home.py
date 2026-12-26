"""One still of a film's home sheet, the way the approved picture (research/style_tests/map_six_places/out_whole_sheet_2700.jpg) showed it:
a window of the baked 2j sheet with the names, the red ring on the battle and the dot markers laid over it at the approved sizes.
Nothing is painted here: the sheet comes from the locked chain (tools/film_maps/make_maps.py -> desk/sheets/<sheet>/sheet.jpg).
usage (repo root): python3 tools/film_maps/show_home.py FILM SHEET OUT.jpg [--win X0 Y0 W H] [--out W H] [--font 103] [--ring 41] [--hero KEY]
  --win   the window in map px (default: the home window, 1800 x 1145 in the middle of the 2880 x 1620 map)
  --font  size of a rank 1.0 name on the output (103 = the approved whole view at 2700 wide; 60 = the closer view at 1920 wide)
  --ring  radius of the battle ring on the output (41 whole view, 29 closer view); the dot is 0.46 of it"""
import argparse, json, os, sys
from PIL import Image, ImageDraw, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
a = argparse.ArgumentParser(); a.add_argument("film"); a.add_argument("sheet"); a.add_argument("out")
a.add_argument("--win", nargs=4, type=float, default=[540, 237.5, 1800, 1145]); a.add_argument("--out", dest="size", nargs=2, type=int, default=[2700, 1717])
a.add_argument("--font", type=float, default=103); a.add_argument("--ring", type=float, default=41); a.add_argument("--hero", default=None); a.add_argument("--nokey", action="store_true"); a = a.parse_args()
a.out = os.path.abspath(a.out)
F = f"{R}/{a.film}"; sys.path.insert(0, f"{F}/desk"); os.chdir(F)
import sheet2j                                                     # the film's own lettering (name) and marker family
C = json.load(open(f"desk/places_{a.sheet}.json")); P = {p["key"]: p for p in json.load(open(f"desk/sheets/{a.sheet}/places.json"))["places"]}
x0, y0, w, h = a.win; OW, OH = a.size; s = OW / w                  # output px per map px
Image.MAX_IMAGE_PIXELS = None
im = Image.open(f"desk/sheets/{a.sheet}/sheet{'_nokey' if a.nokey else ''}.jpg").convert("RGB").crop((int(2 * x0), int(2 * y0), int(2 * (x0 + w)), int(2 * (y0 + h)))).resize((OW, OH), Image.LANCZOS).convert("RGBA")
hero = a.hero or C["places"][0]["key"]; Rk = a.ring; ow = max(3, int(Rk * .11)); INK = (43, 33, 24, 255); RED = (212, 71, 47, 255); CRM = (246, 238, 218, 255)
sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ds = ImageDraw.Draw(sh); top = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(top)
xy = lambda p: ((p["x"] / 2 - x0) * s, (p["y"] / 2 - y0) * s)
def half(p, r):                                                    # where a name hangs: the marker's edge, or the edge of the painted town (plate px in places.json)
    if r: return dict(r=(r, 0), l=(-r, 0), t=(0, -r), b=(0, r))
    lx, ly = [v / 2 * s for v in p.get("lab", [0, 0])]; return {k: (lx, ly) for k in "rltb"}
for c in C["places"]:
    p = P[c["key"]]; x, y = xy(p); r = 0
    if not (0 <= x <= OW and 0 <= y <= OH): continue              # a place outside this view has no marker and no name here
    if c["key"] == hero:
        r = Rk + ow; ds.ellipse((x - r + Rk * .10, y - r + Rk * .16, x + r + Rk * .10, y + r + Rk * .16), fill=(14, 12, 6, 150)); d.ellipse((x - r, y - r, x + r, y + r), fill=INK); d.ellipse((x - Rk, y - Rk, x + Rk, y + Rk), fill=RED)
        d.ellipse((x - Rk * .62, y - Rk * .62, x + Rk * .62, y + Rk * .62), fill=CRM); d.ellipse((x - Rk * .26, y - Rk * .26, x + Rk * .26, y + Rk * .26), fill=RED)
    elif c.get("sym") == "dot":
        q = Rk * .46; r = q + ow; ds.ellipse((x - r + q * .12, y - r + q * .2, x + r + q * .12, y + r + q * .2), fill=(14, 12, 6, 150)); d.ellipse((x - r, y - r, x + r, y + r), fill=INK); d.ellipse((x - q, y - q, x + q, y + q), fill=CRM)
    if not c.get("name") or c.get("hidden"): continue
    size = int(a.font * c.get("size", 185) / 185); lb, tw, pad = sheet2j.name(c["name"], size); side = c.get("side", "r"); hx, hy = half(p, r)[side]; gap = size * .10
    ldx, ldy = [v / 2 * s for v in (c.get("ldx", 0), c.get("ldy", 0))]
    if side == "r": tx, ty = x + hx + gap, y - size * .70
    elif side == "l": tx, ty = x + hx - gap - tw, y - size * .70
    elif side == "t": tx, ty = x + hx - tw / 2, y + hy - gap * .4 - size * 1.12
    else: tx, ty = x + hx - tw / 2, y + hy + gap * .2 - size * .16
    top.alpha_composite(lb, (int(tx + ldx - pad), int(ty + ldy - pad)))
im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(Rk * .10))); im.alpha_composite(top); im.convert("RGB").save(a.out, quality=92); print(a.out, im.size)
