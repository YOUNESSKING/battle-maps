"""Kings Mountain (copy of the Battle 27 script): proof sheets for the five baked basemaps.
usage (from kingsmountain/): python3 tools/maps_proof.py
 -> build/maps_proof.jpg (contact sheet: the _m wide looks + 100 % crops of carolinas, downscaled, key PLACES dotted + labelled)
 -> build/proof_<map>.jpg (the wide _m look at 1440 px + the close look, a 1440 px crop around the map's key place, both with the key PLACES)"""
import os, sys
sys.path.insert(0, "kit"); sys.path.insert(0, "kit/data")
from PIL import Image, ImageDraw, ImageFont
from proj import ll2px
from places import PLACES
Image.MAX_IMAGE_PIXELS = None
KEY = {"kmwide": ["kings_mountain", "cowpens", "gilbert_town", "biggerstaffs", "cherokee_ford", "alexanders_ford", "charlotte"], "km14": ["ridge_centre", "long_branch_head"],
       "kmridge": ["ridge_sw_end", "ridge_high_point", "ridge_centre", "ferguson_camp", "ridge_ne_end", "ferguson_cairn", "long_branch_head"],
       "carolinas": ["sycamore_shoals", "yellow_mountain_gap", "quaker_meadows", "gilbert_town", "biggerstaffs", "cowpens", "kings_mountain", "charlotte", "bethabara", "salem", "hillsborough", "winnsboro", "camden", "ninety_six", "waxhaws", "jonesborough", "guilford_courthouse", "block_house"],
       "east": ["kings_mountain", "yorktown", "guilford_courthouse", "jonesborough", "knoxville", "nashville", "danville", "frankfort", "thames", "hillsborough", "camden"]}
FOCUS = {"kmwide": "kings_mountain", "km14": "ridge_centre", "kmridge": "ridge_centre", "carolinas": "gilbert_town", "east": "jonesborough"}
F = ImageFont.truetype("tools/cinzel-600.ttf", 18); FS = ImageFont.truetype("tools/cinzel-600.ttf", 13)
def dots(im, m, k, off=(0, 0), fnt=FS):
    d = ImageDraw.Draw(im)
    for name in KEY[m]:
        x, y = ll2px(m, *PLACES[name]); x, y = (x - off[0]) * k, (y - off[1]) * k
        if -20 < x < im.width + 20 and -20 < y < im.height + 20:
            d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(220, 30, 30), outline=(255, 255, 255))
            d.text((x + 7, y - 8), name, font=fnt, fill=(255, 245, 200), stroke_width=2, stroke_fill=(20, 20, 20))
    return im
os.makedirs("build", exist_ok=True)
tiles = []
for m in KEY:
    w = Image.open(f"assets/{m}_m.jpg").convert("RGB")
    t = dots(w.resize((960, 540), Image.LANCZOS), m, 960 / 2880)
    ImageDraw.Draw(t).text((10, 8), m, font=F, fill=(255, 255, 255), stroke_width=3, stroke_fill=(0, 0, 0)); tiles.append(t)
    wide = dots(w.resize((1440, 810), Image.LANCZOS), m, 0.5)
    c = Image.open(f"assets/{m}_m_close.jpg").convert("RGB"); fx, fy = ll2px(m, *PLACES[FOCUS[m]])
    x0 = int(min(max(fx - 360, 0), 2880 - 720)); y0 = int(min(max(fy - 202, 0), 1620 - 405))   # a 720 x 405 map-px window (= camera s 4)
    cl = dots(c.crop((x0 * 2, y0 * 2, x0 * 2 + 1440, y0 * 2 + 810)), m, 2, (x0, y0))
    sh = Image.new("RGB", (1440, 1640), (20, 20, 20)); sh.paste(wide, (0, 0)); sh.paste(cl, (0, 830))
    d = ImageDraw.Draw(sh); d.text((10, 8), f"{m}  wide (_m, full frame)", font=F, fill=(255, 255, 255), stroke_width=3, stroke_fill=(0, 0, 0))
    d.text((10, 838), f"{m}  close (_m_close, 720 x 405 map px round {FOCUS[m]} = camera s 4, 1:1 image px)", font=F, fill=(255, 255, 255), stroke_width=3, stroke_fill=(0, 0, 0))
    sh.save(f"build/proof_{m}.jpg", quality=88); print("build/proof_%s.jpg" % m)
w = Image.open("assets/carolinas_m.jpg").convert("RGB")                      # crops of the overview sheet at 100 % (960 x 540 image px = 480 x 270 map px)
for k in ("sycamore_shoals", "quaker_meadows", "kings_mountain", "bethabara", "hillsborough", "camden", "ninety_six"):
    x, y = ll2px("carolinas", *PLACES[k]); x0, y0 = int(x - 240), int(y - 135)
    t = dots(w.crop((x0 * 2, y0 * 2, x0 * 2 + 960, y0 * 2 + 540)), "carolinas", 2, (x0, y0))
    ImageDraw.Draw(t).text((10, 8), f"carolinas 100 %: {k}", font=F, fill=(255, 255, 255), stroke_width=3, stroke_fill=(0, 0, 0)); tiles.append(t)
n = (len(tiles) + 1) // 2
sheet = Image.new("RGB", (1950, 550 * n + 10), (20, 20, 20))
for i, t in enumerate(tiles): sheet.paste(t, (10 + (i % 2) * 970, 10 + (i // 2) * 550))
sheet.save("build/maps_proof.jpg", quality=88); print("build/maps_proof.jpg")
