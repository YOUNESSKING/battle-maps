"""Drift sheet: our film's stills next to the matching r22 golden stills (research/look_lock_stylew/golden/<id>_full.png, 960x540).
usage: python3 longstreet/tools/drift_sheet.py FILM.mp4 OUT.jpg id=frame [id=frame ...]   (frame = our film frame for that golden moment)"""
import subprocess, sys
from PIL import Image, ImageDraw, ImageFont
mp4, out, pairs = sys.argv[1], sys.argv[2], [a.split("=") for a in sys.argv[3:]]
G = "/home/user/battle-maps/research/look_lock_stylew/golden"; W, H = 960, 540
try: F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22)
except Exception: F = None
S = Image.new("RGB", (2 * W + 30, len(pairs) * (H + 36) + 10), (20, 20, 20)); d = ImageDraw.Draw(S)
for i, (gid, fr) in enumerate(pairs):
    g = Image.open(f"{G}/{gid}_full.png").convert("RGB").resize((W, H))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", mp4, "-vf", f"select=eq(n\\,{fr}),scale={W}:{H}", "-vsync", "0", "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
    o = Image.frombytes("RGB", (W, H), raw); y = 10 + i * (H + 36)
    d.text((10, y), f"r22  {gid}", fill=(255, 220, 120), font=F); d.text((W + 30, y), f"OURS  frame {fr} ({int(fr) / 30:.2f} s)", fill=(140, 200, 255), font=F)
    S.paste(g, (10, y + 30)); S.paste(o, (W + 20, y + 30))
S.save(out, quality=85); print("wrote", out)
