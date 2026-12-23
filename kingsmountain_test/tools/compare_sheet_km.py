"""Comparison sheet: the same 6 moments from every version, side by side (rows = versions, columns = moments).
usage (from kingsmountain_test/): python3 tools/compare_sheet_km.py OUT.jpg LABEL=FILM.mp4 [LABEL=FILM.mp4 ...]"""
import subprocess, sys, io
from PIL import Image, ImageDraw, ImageFont
MOM = [(1.6, 'the year: "In seventeen eighty"'), (16.3, 'the place: "Kings Mountain"'), (37.0, 'the battle: "The Loyalists charged"'),
       (76.2, '"It is murder to kill them now"'), (90.6, 'the numbers: "only about a hundred and thirty"'), (105.6, 'the hangings: "three at a time"')]
out = sys.argv[1]; V = [a.split("=", 1) for a in sys.argv[2:]]
tw, th, lw, hh = 640, 360, 150, 40
F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 20); Fs = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 17)
S = Image.new("RGB", (lw + len(MOM) * tw, hh + len(V) * th), (16, 16, 16)); d = ImageDraw.Draw(S)
for j, (t, cap) in enumerate(MOM): d.text((lw + j * tw + 8, 10), f"{t:.1f} s  {cap}", font=Fs, fill=(235, 215, 150))
for i, (lab, f) in enumerate(V):
    d.text((8, hh + i * th + th // 2 - 12), lab, font=F, fill=(255, 255, 255))
    for j, (t, _) in enumerate(MOM):
        r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", f, "-frames:v", "1", "-vf", f"scale={tw}:{th}", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True)
        S.paste(Image.open(io.BytesIO(r.stdout)).convert("RGB"), (lw + j * tw, hh + i * th))
S.save(out, quality=88); print(out, S.size)
