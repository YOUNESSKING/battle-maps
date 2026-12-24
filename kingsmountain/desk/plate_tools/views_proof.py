"""Proof sheet of the 3D-desk views: frames of several built plate scenes (desk/scenes_p) on one sheet + a phone row.
usage: python3 desk/plate_tools/views_proof.py OUT.jpg SCENE@T:label ...  [--phone 1,4,5] [--note TEXT]"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from stills import stills
from PIL import Image, ImageDraw, ImageFont
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = sys.argv[1:]; note = A.pop(A.index("--note") + 1) if "--note" in A else ""; ph = [int(x) - 1 for x in A.pop(A.index("--phone") + 1).split(",")] if "--phone" in A else [0, 1, 2, 3, 4]
I = [a for a in A[1:] if "@" in a]; F = [(a.split("@")[0], a.split("@")[1].split(":")[0], a.split(":", 1)[1]) for a in I]; im = {}
for s in dict.fromkeys(f[0] for f in F): im.update({(s, t): v for t, v in stills(f"{K}/scenes_p/{s}", [f[1] for f in F if f[0] == s]).items()})
f1 = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 21); c, w, h = 3, 1144, 644; rows = -(-len(F) // c); top = 46 if note else 0; S = Image.new("RGB", (c * (w + 8), top + rows * (h + 40) + 440), (18, 18, 18)); D = ImageDraw.Draw(S)
if note: D.text((8, 12), note, font=f1, fill=(240, 200, 120))
for i, (s, t, l) in enumerate(F): x, y = i % c * (w + 8), top + i // c * (h + 40); D.text((x + 8, y + 8), f"{i + 1}  {l}", font=f1, fill=(240, 235, 220)); S.paste(im[(s, t)].resize((w, h), Image.LANCZOS), (x, y + 38))
y = top + rows * (h + 40); D.text((8, y + 8), "PHONE size (640 px wide, 1:1)", font=f1, fill=(240, 235, 220))
for i, k in enumerate(ph[:5]): S.paste(im[F[k][:2]].resize((640, 360), Image.LANCZOS), (i * 676, y + 40))
S.save(A[0], quality=89); print(A[0], S.size)
