"""BUFORD #28 (copy of the Hancock script): proof sheets for the six baked basemaps.
usage (from buford/): python3 tools/maps_proof.py
 -> build/maps_proof.jpg (contact sheet: the six _m wide looks, downscaled, key PLACES dotted + labelled)
 -> build/proof_<map>.jpg (the wide _m look at 1440 px + the close look, a 1440 px crop around the map's key place, both with the key PLACES)"""
import os, sys
sys.path.insert(0, "kit"); sys.path.insert(0, "kit/data")
from PIL import Image, ImageDraw, ImageFont
from proj import ll2px
from places import PLACES
Image.MAX_IMAGE_PIXELS = None
KEY = {"gwide": ["gettysburg", "hanover", "york", "westminster", "frederick", "emmitsburg", "taneytown", "littlestown", "chambersburg", "hagerstown", "baltimore", "cemetery_hill"],
       "gettys": ["gettysburg", "cemetery_hill", "culps_hill", "seminary_ridge", "lutheran_seminary", "herr_ridge", "herrs_tavern", "mcpherson_ridge", "mcpherson_barn", "herbst_woods",
                  "marsh_creek_pike", "cashtown_arrow", "oak_hill", "railroad_cut", "devin_ewell_ground", "willoughby_run_pike", "gettysburg_depot"],
       "manassas": ["thoroughfare_gap", "haymarket", "gainesville", "groveton", "brawner_farm", "deep_cut", "sudley_church", "sudley_springs", "chinn_ridge", "henry_hill", "stone_house",
                    "stone_bridge", "lewis_ford", "balls_ford", "centreville", "manassas_junction", "stuarts_hill"],
       "brandy": ["brandy_station", "fleetwood_hill", "st_james_church", "beverlys_ford", "yew_ridge", "buford_knoll", "kellys_ford", "stevensburg", "culpeper", "rappahannock_station",
                  "cunningham_farm", "graffiti_house", "hansbrough_ridge"],
       "nva": ["washington", "alexandria", "fredericksburg", "culpeper", "warrenton", "thoroughfare_gap", "gainesville", "manassas_junction", "centreville", "gordonsville", "orange"],
       "east": ["richmond", "fredericksburg", "culpeper", "washington", "baltimore", "gettysburg", "harrisburg", "manassas_junction", "frederick", "hagerstown"]}
FOCUS = {"gwide": "gettysburg", "gettys": "herrs_tavern", "manassas": "stone_bridge", "brandy": "st_james_church", "nva": "gainesville", "east": "washington"}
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
sheet = Image.new("RGB", (1920 + 30, 1620 + 40), (20, 20, 20))
for i, t in enumerate(tiles): sheet.paste(t, (10 + (i % 2) * 970, 10 + (i // 2) * 550))
sheet.save("build/maps_proof.jpg", quality=88); print("build/maps_proof.jpg")
