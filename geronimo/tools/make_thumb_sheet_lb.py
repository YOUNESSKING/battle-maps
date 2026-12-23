"""Thumbnail sheet: A (MAIN, Margins merge) and B (Grand Maneuver) side by side + feed strips at 360x202 and 168x94 next to generic dark
'Margins-style' mock tiles (grey placeholder text, no real channel art) to judge contrast in a dark feed.
usage (from littlebighorn/): python3 tools/make_thumb_sheet_lb.py -> youtube/thumb_sheet.jpg"""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
AN = "tools/Anton-Regular.ttf"; SER = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
A = Image.open("youtube/thumb_A.jpg"); B = Image.open("youtube/thumb_B.jpg")
Wsh, Hsh = 1920, 1400; sh = Image.new("RGB", (Wsh, Hsh), (15, 15, 15)); d = ImageDraw.Draw(sh)
fT = ImageFont.truetype(SER, 26); fs = ImageFont.truetype(SER, 18)
d.text((30, 20), "A  MAIN  (In The Margins merge)", font=fT, fill=(240, 240, 240)); d.text((990, 20), "B  Test & Compare  (Grand Maneuver, navy)", font=fT, fill=(240, 240, 240))
sh.paste(A.resize((900, 506), Image.LANCZOS), (30, 60)); sh.paste(B.resize((900, 506), Image.LANCZOS), (990, 60))
rng = np.random.default_rng(3)
def mock(w, h, seed, line1, line2, circ):
    r = np.random.default_rng(seed); base = np.full((h, w, 3), (r.integers(18, 34), r.integers(22, 40), r.integers(26, 46)), np.uint8)
    base = (base + r.normal(0, 6, (h, w, 1))).clip(0, 255).astype(np.uint8); im = Image.fromarray(base); dd = ImageDraw.Draw(im)
    s = w / 1280; cc = circ
    dd.ellipse([w * 0.6, h * 0.25, w * 0.6 + h * 0.75, h], fill=cc); dd.ellipse([w * 0.66, h * 0.12, w * 0.66 + h * 0.42, h * 0.62], fill=(150, 140, 125))
    f1 = ImageFont.truetype(AN, max(8, int(100 * s))); y = h * 0.55
    for t, col in [(line1, (20, 20, 20)), (line2, (20, 20, 20))]:
        tw = dd.textlength(t, font=f1); bb = f1.getbbox(t); dd.rectangle([w * 0.03, y, w * 0.03 + tw + 12 * s, y + bb[3] - bb[1] + 12 * s], fill=(236, 230, 214)); dd.text((w * 0.03 + 6 * s, y + 6 * s - bb[1]), t, font=f1, fill=col); y += bb[3] - bb[1] + 22 * s
    return im
mocks = [("MOCK TILE", "PLACEHOLDER", (180, 30, 30)), ("SAMPLE", "DARK MAP TILE", (210, 140, 40)), ("MOCK", "FEED TILE", (180, 30, 30))]
y0 = 610; d.text((30, y0), "feed 360 x 202 (home / suggested, desktop)   — grey tiles are generic mock-ups, not real thumbnails", font=fs, fill=(200, 200, 200))
x = 30
for t in [A, B] + [mock(360, 202, i, *mocks[i]) for i in range(3)]:
    im = t.resize((360, 202), Image.LANCZOS) if t.size != (360, 202) else t; sh.paste(im, (x, y0 + 30)); x += 376
y1 = 880; d.text((30, y1), "feed 168 x 94 (sidebar / mobile list)", font=fs, fill=(200, 200, 200))
x = 30
for t in [A, B] + [mock(168, 94, i + 5, *mocks[i]) for i in range(3)]:
    im = t.resize((168, 94), Image.LANCZOS) if t.size != (168, 94) else t; sh.paste(im, (x, y1 + 30)); x += 184
d.text((30, 1030), "same at 2x zoom (to inspect the 168 px pixels)", font=fs, fill=(200, 200, 200)); x = 30
for t in [A, B]:
    sh.paste(t.resize((168, 94), Image.LANCZOS).resize((336, 188), Image.NEAREST), (x, 1060)); x += 352
d.text((760, 1060), "Caption (both): THEY WON / THEN LOST IT ALL", font=fs, fill=(230, 230, 230))
d.text((760, 1090), "A line 3: WHAT HISTORY LEFT OUT · 1876-1980", font=fs, fill=(230, 230, 230))
d.text((760, 1120), "Portrait: real D. F. Barry photograph of Sitting Bull, c.1883 (public domain), tone only", font=fs, fill=(230, 230, 230))
d.text((760, 1150), "No Crazy Horse image. No flags, insignia or invented symbols. Nothing AI-made.", font=fs, fill=(230, 230, 230))
sh.crop((0, 0, Wsh, 1270)).save("youtube/thumb_sheet.jpg", quality=90)
