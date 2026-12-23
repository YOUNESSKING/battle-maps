"""Geronimo #29 thumbnail sheet: A (MAIN, Margins merge) and B (Grand Maneuver) side by side + feed strips at 360x202 and 168x94 beside 6 REAL
competitor thumbnails of Geronimo / Apache Wars videos (YouTube hqdefault, letterbox cropped; youtube/thumb/competitors/<id>.jpg, fetched 2026-12-22).
usage (from geronimo/): python3 tools/make_thumb_sheet_ge.py -> youtube/thumb_sheet.jpg"""
import glob, os
from PIL import Image, ImageDraw, ImageFont
SER = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
A = Image.open("youtube/thumb_A.jpg"); B = Image.open("youtube/thumb_B.jpg")
comp = [Image.open(f).convert("RGB").crop((0, 45, 480, 315)) for f in sorted(glob.glob("youtube/thumb/competitors/*.jpg"))][:6]
Wsh, Hsh = 1920, 1330; sh = Image.new("RGB", (Wsh, Hsh), (15, 15, 15)); d = ImageDraw.Draw(sh)
fT = ImageFont.truetype(SER, 26); fs = ImageFont.truetype(SER, 18)
d.text((30, 20), "A  MAIN  (In The Margins merge)", font=fT, fill=(240, 240, 240)); d.text((990, 20), "B  Test & Compare  (Grand Maneuver, navy)", font=fT, fill=(240, 240, 240))
sh.paste(A.resize((900, 506), Image.LANCZOS), (30, 60)); sh.paste(B.resize((900, 506), Image.LANCZOS), (990, 60))
def row(y, w, h, label, gap):
    d.text((30, y), label, font=fs, fill=(200, 200, 200)); x = 30
    for t in [A, B] + comp:
        sh.paste(t.resize((w, h), Image.LANCZOS), (x, y + 30)); x += w + gap
row(600, 216, 122, "feed 216 x 122 (home grid, mobile)  — A, B, then 6 real competitor thumbnails (Geronimo / Apache Wars videos)", 14)
row(790, 168, 94, "feed 168 x 94 (sidebar / suggested)", 14)
d.text((30, 950), "A and B at 168 x 94, shown 2x (nearest) to inspect the pixels", font=fs, fill=(200, 200, 200)); x = 30
for t in [A, B]:
    sh.paste(t.resize((168, 94), Image.LANCZOS).resize((336, 188), Image.NEAREST), (x, 980)); x += 352
for i, s in enumerate(["Caption (both): NEVER CAUGHT / DIED A PRISONER  (red: PRISONER)",
                       "A line 3: WHAT HISTORY LEFT OUT · 1886–1909",
                       "Portrait: real A. F. Randall studio photograph of Geronimo, 1886 (public domain), rembg cut, tone only",
                       "A map: our painted border-country map, route Sierra Madre -> Skeleton Canyon -> east",
                       "B: seal 1886 (Skeleton Canyon) -> gold arc -> 1909 seal PRISONER OF WAR / FORT SILL on our navy usa map",
                       "No flags, insignia or invented symbols. Nothing AI-made."]):
    d.text((760, 985 + i * 30), s, font=fs, fill=(230, 230, 230))
sh.crop((0, 0, Wsh, 1190)).save("youtube/thumb_sheet.jpg", quality=90)
