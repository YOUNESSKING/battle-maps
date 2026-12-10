"""Wayne thumbnail sheet: A + B large, then a feed-size row (168x94) and a 360 row next to the channel references and the Stony Point competitors
(youtube/thumb/competitors: Timeline Archives V9OoJX2xNxg, Chronicles of America FQO1YKemZ9o, from i.ytimg.com) + two Custer-topic competitors.
usage (from wayne/): python3 tools/make_thumb_sheet_wy.py"""
from PIL import Image, ImageDraw, ImageFont
OS = "tools/oswald-latin-700-normal.ttf"; F = ImageFont.truetype(OS, 22); F2 = ImageFont.truetype(OS, 16)
R = "../reference/thumbnails/"; C = "youtube/thumb/competitors/"; CC = "../custer/youtube/thumb/competitors/"
ours = [("A  MAIN (Back Door)", "youtube/thumb_A.jpg"), ("B  Test & Compare (Grand Maneuver)", "youtube/thumb_B.jpg")]
others = [("OURS A", "youtube/thumb_A.jpg"), ("OURS B", "youtube/thumb_B.jpg"), ("ref: Grant Back Door (published)", R + "ref-A-backdoor-PUBLISHED-grant.jpg"),
          ("ref: Marion HE RAN. (B)", R + "example-B-grandmaneuver-marion-HE_RAN.jpg"), ("comp: Timeline Archives (Stony Point, 2026)", C + "timeline_V9OoJX2xNxg.jpg"),
          ("comp: Chronicles of America (Stony Point)", C + "chronicles_FQO1YKemZ9o.jpg"), ("comp: History In Doses (big-channel style)", CC + "indoses_CKfByOfDnvI.jpg"), ("comp: Uncovered (1.3M views)", CC + "uncovered_7xVVKbbowkY.jpg")]
W = 1360; S = Image.new("RGB", (W, 40 + 360 + 60 + 2 * 230 + 70 + 120), (24, 22, 20)); d = ImageDraw.Draw(S)
for i, (n, p) in enumerate(ours):
    im = Image.open(p).convert("RGB").resize((640, 360), Image.LANCZOS); S.paste(im, (20 + i * 670, 40)); d.text((20 + i * 670, 10), n, font=F, fill=(230, 220, 200))
y = 440; d.text((20, y - 28), "FEED-SIZE 168x94 (dark feed) - ours first, then references and competitors", font=F, fill=(230, 220, 200))
for i, (n, p) in enumerate(others):
    im = Image.open(p).convert("RGB").resize((168, 94), Image.LANCZOS); x = 20 + (i % 4) * 330; yy = y + 24 + (i // 4) * 130
    S.paste(im, (x, yy)); d.text((x, yy - 18), n, font=F2, fill=(200, 190, 170))
y2 = 740; d.text((20, y2 - 28), "SAME AT 360x202 (sidebar size)", font=F, fill=(230, 220, 200))
for i, (n, p) in enumerate(others[:2] + others[4:6]):
    im = Image.open(p).convert("RGB").resize((320, 180), Image.LANCZOS); S.paste(im, (20 + i * 335, y2)); d.text((20 + i * 335, y2 + 184), n, font=F2, fill=(200, 190, 170))
S = S.crop((0, 0, W, y2 + 215)); S.save("youtube/thumb_sheet.jpg", quality=92); print(S.size)
