"""V6: the overview sheet with places on it (owner 2026-12-23: "put a symbol on the map for the towns ... not just that empty space").
Bakes onto the dive plate marion/assets/kmwide_m.jpg (5760 x 3240 = 2 x the kmwide map px of kit/PLACES.md):
  towns (our painted town sprite, research/style_tests/roads_towns/towns/edwards.png): Gilbert Town, Charlotte
  smaller symbol for places that were NOT towns: a homestead (two or three roofs cut from the same painting) for the Cowpens and
  Biggerstaff's, a ford mark (stepping stones across the river) for Cherokee Ford and Alexander's Ford
  carved arced names (towns/label.py), except Biggerstaff's, whose name lands on its spoken word in the film
  map furniture: a compass rose and a 10-mile scale bar (16.02 map px per km, kit/PLACES.md -> 515.6 plate px per 10 miles)
What each place was in October 1780: FACT_NOTES.md rows 20-25. usage (from kingsmountain_test/): python3 tools/make_sheet_km.py"""
import sys, math
from PIL import Image, ImageDraw, ImageFilter, ImageFont
R = "/home/user/battle-maps"; T = f"{R}/research/style_tests/roads_towns/towns"; sys.path.insert(0, T)
from label import render_label
plate = Image.open(f"{R}/marion/assets/kmwide_m.jpg").convert("RGBA")
town = Image.open(f"{T}/edwards.png").convert("RGBA")
def paste(im, cx, cy): plate.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2)))
def soft(im, r):   # feather the alpha edge
    a = im.getchannel("A").filter(ImageFilter.GaussianBlur(r)); im.putalpha(a); return im
def homestead():   # a few roofs of the same painted town, on its own small yard
    c = town.crop((28, 60, 128, 140)).copy(); m = Image.new("L", c.size, 0); ImageDraw.Draw(m).ellipse((6, 6, c.width - 6, c.height - 6), fill=255)
    c.putalpha(Image.composite(c.getchannel("A"), Image.new("L", c.size, 0), m)); return soft(c.resize((150, 120), Image.LANCZOS), 3)
def ford(ang):     # stepping stones across the river on a worn bank patch
    im = Image.new("RGBA", (150, 150), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.ellipse((35, 55, 115, 95), fill=(150, 128, 92, 150))
    for k in range(-2, 3): d.ellipse((75 + k * 17 - 6, 75 - 6, 75 + k * 17 + 6, 75 + 6), fill=(226, 214, 180, 255), outline=(52, 42, 28, 255), width=2)
    return soft(im.filter(ImageFilter.GaussianBlur(0.6)), 1).rotate(ang, resample=Image.BICUBIC)
# The places are separate sprites (v5/assets/pl_*.png + places.json) laid on the sheet by the composition, so they can be drawn LARGE on the
# wide view and ease down as the camera comes close (the first proof baked them in and they vanished at phone size).
import json, numpy as np
A = f"{R}/kingsmountain_test/v5/assets"
def carved(text, size):   # cream lettering with a dark carved edge, tighter tracking: readable on the green at phone size
    im, (ax, ay) = render_label(text, size=size, ppu=2.0, font="garamond", tracking=0.22, arc=6, rotate=-3, colour=(246, 238, 204))
    pad = 14; big_ = Image.new("RGBA", (im.width + 2 * pad, im.height + 2 * pad), (0, 0, 0, 0)); big_.alpha_composite(im, (pad, pad))
    edge = big_.getchannel("A").filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2.2)).point(lambda v: min(255, int(v * 1.5)))
    out = Image.new("RGBA", big_.size, (24, 22, 10, 0)); out.putalpha(edge); out.alpha_composite(big_); return out, (ax + pad, ay + pad)
town.resize((town.width * 2, town.height * 2), Image.LANCZOS).save(f"{A}/pl_town.png")
homestead().resize((300, 240), Image.LANCZOS).save(f"{A}/pl_home.png")
for k, ang in (("a", 35), ("b", -20)): ford(ang).resize((300, 300), Image.LANCZOS).save(f"{A}/pl_ford_{k}.png")
PL = [  # key, name, plate px (2 x kit map px), symbol file, symbol width on the plate (wide view), label size
    ("gilbert", "Gilbert Town", (1942, 1142), "pl_town.png", 520, 92), ("charlotte", "Charlotte", (5144, 1774), "pl_town.png", 520, 92),
    ("cowpens", "The Cowpens", (2304, 2096), "pl_home.png", 250, 64), ("biggerstaffs", None, (2280, 1018), "pl_home.png", 250, 0),
    ("cherokee", "Cherokee Ford", (3060, 2322), "pl_ford_a.png", 230, 64), ("alexanders", "Alexander's Ford", (1638, 1514), "pl_ford_b.png", 230, 64)]
out = []
for key, name, (x, y), sym, w, ls in PL:
    e = dict(key=key, x=x, y=y, sym=sym, w=w, above=key in ("gilbert", "charlotte"))   # the two town names sit above their towns, clear of the fords and the name slip
    if name: im, (ax, ay) = carved(name, ls); im.save(f"{A}/lb_{key}.png"); e.update(label=f"lb_{key}.png", lw=im.width, lh=im.height, ax=ax, ay=ay)
    out.append(e)
json.dump(out, open(f"{R}/kingsmountain_test/v5/places.json", "w"), indent=1)
# map furniture, in cream ink
ink = (236, 226, 190, 205); fx = Image.new("RGBA", plate.size, (0, 0, 0, 0)); d = ImageDraw.Draw(fx)
cx, cy, r = 5330, 430, 210
d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=ink, width=4); d.ellipse((cx - r * .78, cy - r * .78, cx + r * .78, cy + r * .78), outline=ink, width=2)
for k in range(8):
    a = math.radians(k * 45 - 90); L = r * (1.0 if k % 2 == 0 else 0.62); w = r * 0.13
    tip = (cx + L * math.cos(a), cy + L * math.sin(a)); l = (cx + w * math.cos(a + math.pi / 2), cy + w * math.sin(a + math.pi / 2)); rr = (cx - w * math.cos(a + math.pi / 2), cy - w * math.sin(a + math.pi / 2))
    d.polygon([tip, l, (cx, cy)], fill=ink); d.polygon([tip, rr, (cx, cy)], outline=ink)
f = ImageFont.truetype(f"{R}/kingsmountain_test/v5/assets/fonts/eb-garamond-latin-600-normal.ttf", 84)
d.text((cx, cy - r - 62), "N", font=f, fill=ink, anchor="mm")
x0, y0, L10 = 300, 2960, 515.6                                   # 10 miles
for i in range(2): d.rectangle((x0 + i * L10 / 2, y0, x0 + (i + 1) * L10 / 2, y0 + 16), fill=ink if i == 0 else None, outline=ink, width=3)
for i, t in enumerate(("0", "5", "10 miles")): d.text((x0 + i * L10 / 2, y0 - 44), t, font=ImageFont.truetype(f"{R}/kingsmountain_test/v5/assets/fonts/eb-garamond-latin-600-normal.ttf", 56), fill=ink, anchor="lm" if i == 2 else "mm")
sh = fx.filter(ImageFilter.GaussianBlur(3)); sh = Image.eval(sh, lambda v: v)   # soft dark under-shadow so the ink sits on the paint
dark = Image.new("RGBA", plate.size, (20, 22, 8, 0)); dark.putalpha(sh.getchannel("A").point(lambda v: int(v * 0.6))); plate.alpha_composite(dark, (3, 4)); plate.alpha_composite(fx)
plate.convert("RGB").save(f"{R}/kingsmountain_test/v5/assets/kmwide_towns.jpg", quality=93); print("sheet with places written", plate.size)
