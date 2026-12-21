"""Buford thumbnail sheet (copy of hancock/tools/make_thumb_sheet_hc.py; 2026-12-21: + variant C "Margins merge", all three at full 1280x720):
A, B, C at full size, a feed-size row (168x94) with the references, and a 360x202 row (sidebar size).
usage (from buford/): python3 tools/make_thumb_sheet_bf.py [A.jpg B.jpg C.jpg out.jpg]"""
import sys
from PIL import Image, ImageDraw, ImageFont
OS = "tools/oswald-latin-700-normal.ttf"; F = ImageFont.truetype(OS, 26); F2 = ImageFont.truetype(OS, 16)
R = "../reference/thumbnails/"
a, b, c, o = sys.argv[1:5] if len(sys.argv) > 4 else ("youtube/thumb_A.jpg", "youtube/thumb_B.jpg", "youtube/thumb_C.jpg", "youtube/thumb_sheet.jpg")
ours = [("A  MAIN (Back Door)", a), ("B  Test & Compare (Grand Maneuver)", b), ("C  Test (Margins merge)", c)]
others = [("OURS A", a), ("OURS B", b), ("OURS C", c), ("ref: Grant Back Door (published)", R + "ref-A-backdoor-PUBLISHED-grant.jpg"),
          ("ref: Marion HE RAN. (B)", R + "example-B-grandmaneuver-marion-HE_RAN.jpg"), ("ref: Marion HE RAN. (A)", R + "example-A-backdoor-marion-HE_RAN.jpg")]
W = 1520; BG = (24, 22, 20)
y = 20; rows = []
S = Image.new("RGB", (W, 20 + 3 * 770 + 60 + 2 * 130 + 60 + 240), BG); d = ImageDraw.Draw(S)
for n, p in ours:
    d.text((20, y), n, font=F, fill=(230, 220, 200)); S.paste(Image.open(p).convert("RGB").resize((1280, 720), Image.LANCZOS), (20, y + 40)); y += 770
y += 40; d.text((20, y - 32), "FEED-SIZE 168x94 (dark feed) - ours first, then references", font=F, fill=(230, 220, 200))
for i, (n, p) in enumerate(others):
    im = Image.open(p).convert("RGB").resize((168, 94), Image.LANCZOS); x = 20 + (i % 3) * 330; yy = y + 24 + (i // 3) * 130
    S.paste(im, (x, yy)); d.text((x, yy - 20), n, font=F2, fill=(200, 190, 170))
y2 = y + 24 + 2 * 130 + 40; d.text((20, y2 - 32), "SAME AT 360x202 (sidebar size)", font=F, fill=(230, 220, 200))
for i, (n, p) in enumerate(others[:4]):
    im = Image.open(p).convert("RGB").resize((360, 202), Image.LANCZOS); S.paste(im, (20 + i * 375, y2)); d.text((20 + i * 375, y2 + 206), n, font=F2, fill=(200, 190, 170))
S = S.crop((0, 0, W, y2 + 236)); S.save(o, quality=88); print(S.size)
