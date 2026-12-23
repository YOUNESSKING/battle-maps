"""V8: OUR painted overview sheet as the print for the First Light kit's Atlas set (the real 3D desk).
The kit's print is 5400 x 4050 (4:3) and its pin is fixed at 51 % across / 45 % down. Our sheet is 16:9, so it is set on a 6000 x 4500
canvas with Kings Mountain (plate px 3574, 2080) exactly under the pin: the west 514 px (Blue Ridge) and the top 55 px are trimmed, and
the paper margin on the right and below carries real map furniture: the title block, a key to the symbols and the scale bar.
Places are printed at their wide-view size (v5/places.json; FACT_NOTES 20-25). KINGS MOUNTAIN and BIGGERSTAFF'S are NOT printed:
those names land on their spoken words. usage (from kingsmountain_test/): python3 tools/make_atlas_print_km.py OUT.jpg [key,key]   (keys of v5/places.json whose NAME is left off,
e.g. cowpens,alexanders for the close desk shot, where the date card lies over them)"""
import sys, json, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R = "/home/user/battle-maps"; M = f"{R}/kingsmountain_test"; A = f"{M}/v5/assets"; Image.MAX_IMAGE_PIXELS = None
sheet = Image.open(f"{A}/kmwide_towns.jpg").convert("RGBA")           # the plate with compass rose
sheet.paste(sheet.crop((260, 2700, 1200, 2860)), (260, 2880))   # its own small scale bar would be cut by the trim: covered with the ground just above it
SKIP = set(sys.argv[2].split(",")) if len(sys.argv) > 2 else set()   # names NOT printed (a name under a desk prop would be half-covered)
for p in json.load(open(f"{M}/v5/places.json")):
    sym = Image.open(f"{A}/{p['sym']}").convert("RGBA"); w = p["w"]; h = int(sym.height * w / sym.width); sym = sym.resize((w, h), Image.LANCZOS)
    sheet.alpha_composite(sym, (int(p["x"] - w / 2), int(p["y"] - h / 2)))
    if p.get("label") and p["key"] not in SKIP:
        lb = Image.open(f"{A}/{p['label']}").convert("RGBA"); x = int(p["x"] - p["ax"] - (170 if p["key"] == "charlotte" else 0)); y = int(p["y"] + (-h / 2 - p["lh"] + 10 if p["above"] else h / 2 - 6))
        sheet.alpha_composite(lb, (max(0, x), max(0, y)))
W, H, PX, PY, KX, KY = 6000, 4500, 0.51, 0.45, 3574, 2080
ox, oy = int(round(PX * W - KX)), int(round(PY * H - KY))                # map offset on the canvas (negative = trimmed)
paper = Image.new("RGBA", (W, H), (233, 223, 198, 255))
noise = Image.effect_noise((W // 4, H // 4), 14).resize((W, H)).convert("L"); paper = Image.blend(paper, Image.merge("RGBA", [noise] * 3 + [Image.new("L", (W, H), 255)]), 0.05)
paper.alpha_composite(sheet, (ox, oy)); d = ImageDraw.Draw(paper)
x1, y1 = ox + sheet.width, oy + sheet.height; ink = (58, 46, 30, 255)
d.rectangle((0, 0, x1, y1), outline=ink, width=6); d.rectangle((0, y1, W, H), fill=(233, 223, 198, 255)); d.rectangle((x1, 0, W, H), fill=(233, 223, 198, 255))
d.line((0, y1, x1, y1), fill=ink, width=6); d.line((x1, 0, x1, y1), fill=ink, width=6); d.line((0, y1 + 22, x1 + 22, y1 + 22), fill=ink, width=2); d.line((x1 + 22, 0, x1 + 22, y1 + 22), fill=ink, width=2)
F = lambda s: ImageFont.truetype(f"{A}/fonts/eb-garamond-latin-600-normal.ttf", s)
# title block (bottom margin, left)
d.text((260, y1 + 170), "THE CAROLINA BORDER COUNTRY", font=F(190), fill=ink); d.text((260, y1 + 400), "North and South Carolina, October 1780", font=F(120), fill=(96, 78, 52, 255))
d.line((260, y1 + 570, 2900, y1 + 570), fill=(150, 52, 36, 255), width=6)
# key to the symbols
kx, ky = 260, y1 + 660
for i, (sym, w, txt) in enumerate((("pl_town.png", 330, "Town"), ("pl_home.png", 230, "Farm or meeting ground"), ("pl_ford_a.png", 300, "Ford"))):
    im = Image.open(f"{A}/{sym}").convert("RGBA"); h = int(im.height * w / im.width); im = im.resize((w, h), Image.LANCZOS)
    patch = Image.new("RGBA", (420, 330), (112, 124, 58, 255)); patch.alpha_composite(im, ((420 - w) // 2, (330 - h) // 2)); paper.alpha_composite(patch, (kx, ky)); d.rectangle((kx, ky, kx + 420, ky + 330), outline=ink, width=3)
    d.text((kx + 470, ky + 165), txt, font=F(110), fill=ink, anchor="lm"); kx += 470 + int(d.textlength(txt, font=F(110))) + 200
# scale bar: 16.02 kit map px per km = 32.04 plate px per km; 10 miles = 515.6 px (the sheet is printed 1:1 on this canvas)
sx, sy, L10 = 3900, y1 + 830, 515.6 * 2
for i in range(4): d.rectangle((sx + i * L10 / 4, sy, sx + (i + 1) * L10 / 4, sy + 34), fill=ink if i % 2 == 0 else None, outline=ink, width=4)
for i, t in enumerate(("0", "5", "10", "15", "20 miles")): d.text((sx + i * L10 / 4, sy - 70), t, font=F(96), fill=ink, anchor="mm" if i < 4 else "lm")
out = paper.convert("RGB").resize((5400, 4050), Image.LANCZOS); out.save(sys.argv[1], quality=93)
print("atlas print", sys.argv[1], out.size, "map offset on the 6000 x 4500 canvas", (ox, oy), "Kings Mountain at", (round((ox + KX) / W, 3), round((oy + KY) / H, 3)))
