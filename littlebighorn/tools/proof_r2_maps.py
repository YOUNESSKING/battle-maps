"""Hancock r2 map proof: old (assets/_r1_backup) vs new basemap, full map + crops at scene framings. usage: python3 tools/proof_r2_maps.py gettys|gburg"""
import sys
from PIL import Image, ImageDraw, ImageFont
m = sys.argv[1]; F = ImageFont.truetype("/home/user/battle-maps/hancock/tools/cinzel-600.ttf", 22)
SRC = {"gettys": ("assets/_r1_backup/gettys_m_close.jpg", "assets/gettys_m_close.jpg"), "gburg": ("assets/_r1_backup/gburg_m.jpg", "assets/gburg_m.jpg")}[m]
SRC2 = {"gettys": ("assets/_r1_backup/gettys_m.jpg", "assets/gettys_m.jpg"), "gburg": ("assets/_r1_backup/gburg_m_close.jpg", "assets/gburg_m_close.jpg")}[m]
# crops = scene framings in map px (cx, cy, s): what a 1920x1080 frame shows
CROPS = {"gettys": [("hook-c / m2 ridge, s 2.0", 979, 940, 2.0), ("Cemetery Hill (hook-d / dive landing), s 2.6", 1097, 753, 2.6), ("Round Tops, s 2.0", 1010, 1180, 2.0)],
         "gburg": [("m3d the wall at the Angle, s 1.9", 1445, 700, 1.9), ("Cemetery Hill + Culp's Hill, s 1.6", 1700, 470, 1.6), ("Plum Run + Round Tops, s 1.5", 1420, 1150, 1.5)]}[m]
A, B = Image.open(SRC[0]).convert("RGB"), Image.open(SRC[1]).convert("RGB"); A2, B2 = Image.open(SRC2[0]).convert("RGB"), Image.open(SRC2[1]).convert("RGB")
W = 960; H = 540; rows = 2 + len(CROPS); sheet = Image.new("RGB", (2 * W + 30, rows * (H + 40) + 10), (24, 22, 18)); d = ImageDraw.Draw(sheet)
def put(im, r, c, t): sheet.paste(im.resize((W, H), Image.LANCZOS), (10 + c * (W + 10), 40 + r * (H + 40))); d.text((14 + c * (W + 10), 10 + r * (H + 40)), t, fill=(232, 220, 160), font=F)
lab = {"gettys": ("_m_close (scene art at s>1.7)", "_m (wide art)"), "gburg": ("_m (wide art)", "_m_close")}[m]
put(A, 0, 0, f"{m} OLD {lab[0]}"); put(B, 0, 1, f"{m} NEW {lab[0]}")
put(A2, 1, 0, f"{m} OLD {lab[1]}"); put(B2, 1, 1, f"{m} NEW {lab[1]}")
for i, (t, cx, cy, s) in enumerate(CROPS):
    hw, hh = 960 / s, 540 / s; box = tuple(int(round(v * 2)) for v in (cx - hw, cy - hh, cx + hw, cy + hh))
    put(A.crop(box), 2 + i, 0, f"OLD {t}"); put(B.crop(box), 2 + i, 1, f"NEW {t}")
sheet.save(f"build/proof_{m}_r2.jpg", quality=86); print(f"build/proof_{m}_r2.jpg", sheet.size)
