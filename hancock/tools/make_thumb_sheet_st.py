"""Stuart thumbnail sheet: A + B large, feed-size row (168x94) and a 360 row next to the channel references and the Stuart competitors
(youtube/thumb/competitors from i.ytimg.com). usage (from stuart/): python3 tools/make_thumb_sheet_st.py [A.jpg B.jpg out.jpg]"""
import sys
from PIL import Image, ImageDraw, ImageFont
OS = "tools/oswald-latin-700-normal.ttf"; F = ImageFont.truetype(OS, 22); F2 = ImageFont.truetype(OS, 16)
R = "../reference/thumbnails/"; C = "youtube/thumb/competitors/"
a, b, o = (sys.argv[1:4] + [None] * 3)[:3] if len(sys.argv) > 3 else ("youtube/thumb_A.jpg", "youtube/thumb_B.jpg", "youtube/thumb_sheet.jpg")
ours = [("A  MAIN (Back Door)", a), ("B  Test & Compare (Grand Maneuver)", b)]
others = [("OURS A", a), ("OURS B", b), ("ref: Grant Back Door (published)", R + "ref-A-backdoor-PUBLISHED-grant.jpg"), ("ref: Marion HE RAN. (B)", R + "example-B-grandmaneuver-marion-HE_RAN.jpg"),
          ("comp: Warhawk Ride Around McClellan", C + "warhawk_0QiYX7Eh_ls.jpg"), ("comp: Timeline Brandy Station (5.9M ch.)", C + "timeline_0hUGQ-C6h4g.jpg"),
          ("comp: Threads Confederate Cavalier", C + "threads_VoTSwRXhbKo.jpg"), ("comp: Civil War Legends", C + "cwlegends_rGzrs5YEaq8.jpg"),
          ("comp: History Gone Wilder Last Cavalier", C + "wilder_xHA9wkqmvnY.jpg"), ("comp: History Gone Wilder Last Hours", C + "wilder2_DPOMevlMdVU.jpg")]
W = 1360; S = Image.new("RGB", (W, 40 + 360 + 60 + 3 * 130 + 70 + 260), (24, 22, 20)); d = ImageDraw.Draw(S)
for i, (n, p) in enumerate(ours):
    im = Image.open(p).convert("RGB").resize((640, 360), Image.LANCZOS); S.paste(im, (20 + i * 670, 40)); d.text((20 + i * 670, 10), n, font=F, fill=(230, 220, 200))
y = 440; d.text((20, y - 28), "FEED-SIZE 168x94 (dark feed) - ours first, then references and competitors", font=F, fill=(230, 220, 200))
for i, (n, p) in enumerate(others):
    im = Image.open(p).convert("RGB").resize((168, 94), Image.LANCZOS); x = 20 + (i % 4) * 330; yy = y + 24 + (i // 4) * 130
    S.paste(im, (x, yy)); d.text((x, yy - 18), n, font=F2, fill=(200, 190, 170))
y2 = y + 24 + 3 * 130 + 40; d.text((20, y2 - 28), "SAME AT 360x202 (sidebar size)", font=F, fill=(230, 220, 200))
for i, (n, p) in enumerate([others[0], others[1], others[4], others[5]]):
    im = Image.open(p).convert("RGB").resize((320, 180), Image.LANCZOS); S.paste(im, (20 + i * 335, y2)); d.text((20 + i * 335, y2 + 184), n, font=F2, fill=(200, 190, 170))
S = S.crop((0, 0, W, y2 + 215)); S.save(o, quality=92); print(S.size)
