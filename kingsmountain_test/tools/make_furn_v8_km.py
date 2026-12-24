"""V8: ONE set of furniture across the kit's 3D shots and our own scenes. The 3D desk carries the kit's date card (letterpress day over raised
year numerals); these are the flat twins of it for our 2D parts, drawn by us in the same two type faces (read from the kit folder at build
time, never copied into the repo): the date card, the time card and the side key. -> build/v8furn/{d7oct,time3,key2}.png (1920x1080, transparent).
usage (from kingsmountain_test/): python3 tools/make_furn_v8_km.py"""
import json, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
KF = "/home/user/kits/first-light/kit/First Light/Blender/assets/fonts"; U = json.load(open("units.json")); os.makedirs("build/v8furn", exist_ok=True)
P = lambda s: ImageFont.truetype(f"{KF}/Press.ttf", s); T = lambda s: ImageFont.truetype(f"{KF}/Tower.ttf", s)
PAPER, EDGE, INK, NUM, BRASS, RED = (238, 227, 201), (120, 98, 74), (52, 44, 38), (92, 104, 100), (178, 142, 76), (150, 52, 36)
def card(w, h):
    c = Image.new("RGBA", (w, h), PAPER + (255,)); d = ImageDraw.Draw(c); d.rectangle((5, 5, w - 6, h - 6), outline=EDGE, width=3); d.rectangle((11, 11, w - 12, h - 12), outline=EDGE, width=1); return c, d
def place(canvas, c, x, y, rot):
    sh = Image.new("RGBA", (c.width + 60, c.height + 60), (0, 0, 0, 0)); sh.paste((0, 0, 0, 150), (30, 38, 30 + c.width, 38 + c.height)); sh = sh.filter(ImageFilter.GaussianBlur(10))
    lay = Image.new("RGBA", sh.size, (0, 0, 0, 0)); lay.alpha_composite(sh); lay.alpha_composite(c, (30, 30)); lay = lay.rotate(rot, resample=Image.BICUBIC, expand=True); canvas.alpha_composite(lay, (x - 30, y - 30))
def date_card(day):
    c, d = card(330, 176)
    if day: d.text((165, 40), day, font=P(40), fill=INK, anchor="mm")
    for off, col in (((4, 5), BRASS), ((0, 0), NUM)): d.text((165 + off[0], (112 if day else 92) + off[1]), "1780", font=T(92 if day else 110), fill=col, anchor="mm")
    d.line((40, 160, 290, 160), fill=RED, width=2); return c
def full(): return Image.new("RGBA", (1920, 1080), (0, 0, 0, 0))
im = full(); place(im, date_card("7 OCTOBER"), 60, 52, 1.5); im.save("build/v8furn/d7oct.png")
im = full(); c, d = card(360, 62); d.text((180, 32), "3 IN THE AFTERNOON", font=P(32), fill=INK, anchor="mm"); place(im, c, 66, 236, 0.8); im.save("build/v8furn/time3.png")
im = full(); c, d = card(420, 132)
for i, (col, nm) in enumerate(((U["blue"], "PATRIOT MILITIA"), (U["red"], "LOYALIST MILITIA"))):
    y = 22 + i * 48; d.rectangle((24, y, 78, y + 38), fill=col, outline=U["edge"], width=3); d.line((27, y + 3, 75, y + 35), fill=U["edge"], width=3); d.line((27, y + 35, 75, y + 3), fill=U["edge"], width=3)
    d.rectangle((23, y - 1, 79, y + 39), outline=(30, 26, 18), width=1); d.text((98, y + 20), nm, font=P(34), fill=INK, anchor="lm")
place(im, c, 62, 900, -0.8); im.save("build/v8furn/key2.png")
# V9: the key shows a side only once the narrator has named it: key1 = the Patriot line alone (same card, the second line empty)
im = full(); c, d = card(420, 132); y = 22; col = U["blue"]
d.rectangle((24, y, 78, y + 38), fill=col, outline=U["edge"], width=3); d.line((27, y + 3, 75, y + 35), fill=U["edge"], width=3); d.line((27, y + 35, 75, y + 3), fill=U["edge"], width=3)
d.rectangle((23, y - 1, 79, y + 39), outline=(30, 26, 18), width=1); d.text((98, y + 20), "PATRIOT MILITIA", font=P(34), fill=INK, anchor="lm")
place(im, c, 62, 900, -0.8); im.save("build/v8furn/key1.png")
for k in ("d1780", "dDEC", "d14"):   # the same card for the composition is drawn in CSS (v5/build_v5.py, V8=1); these three are for reference stills only
    im = full(); place(im, date_card({"d1780": "", "dDEC": "DECEMBER", "d14": "14 OCTOBER"}[k]), 60, 52, 1.5); im.save(f"build/v8furn/{k}.png")
print("furniture written: build/v8furn")
