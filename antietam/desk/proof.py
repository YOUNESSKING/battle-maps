"""Contact sheet of a BUILT scene. usage: python3 desk/proof.py SCENE t1[:label] t2[:label] ... [--out FILE.jpg] [--phone t1,t2]
Big stills (3 per row, scaled from 1920) + a phone row (640 px wide, 1:1). Times = scene seconds."""
import argparse, os
from stills import stills
from PIL import Image, ImageDraw, ImageFont
K = os.path.dirname(os.path.abspath(__file__)); a = argparse.ArgumentParser(); a.add_argument("scene"); a.add_argument("t", nargs="+"); a.add_argument("--out"); a.add_argument("--phone"); a.add_argument("--plates", action="store_true"); a = a.parse_args()
T = [(x.split(":", 1)[0], x.split(":", 1)[1] if ":" in x else "") for x in a.t]; ph = a.phone.split(",") if a.phone else [t for t, _ in T]; al = sorted({t for t, _ in T} | set(ph), key=float); d = f"{K}/{'scenes_p' if a.plates else 'scenes'}/{a.scene}"
im = stills(d, al)
F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 21); c, pc = 3, 5; w, h = 1144, 644; rows = -(-len(T) // c); pr = -(-len(ph) // pc); pw = 676
S = Image.new("RGB", (c * (w + 8), rows * (h + 40) + pr * 400 + 40), (18, 18, 18)); D = ImageDraw.Draw(S)
for i, (t, l) in enumerate(T): x, y = i % c * (w + 8), i // c * (h + 40); D.text((x + 8, y + 8), f"{i + 1}  {l} ({t} s)", font=F, fill=(240, 235, 220)); S.paste(im[t].resize((w, h), Image.LANCZOS), (x, y + 38))
y0 = rows * (h + 40); D.text((8, y0 + 8), "PHONE size (640 px wide, 1:1)", font=F, fill=(240, 235, 220))
for i, t in enumerate(ph): S.paste(im[t].resize((640, 360), Image.LANCZOS), (i % pc * pw, y0 + 38 + i // pc * 400))
o = a.out or f"{K}/build/{a.scene}{"_p" if a.plates else ""}_proof.jpg"; os.makedirs(os.path.dirname(os.path.abspath(o)), exist_ok=True); S.save(o, quality=88); print(o, S.size)
