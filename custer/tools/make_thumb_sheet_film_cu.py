"""Sheet for the critics: the three film-look thumbnails at full size, the 168x94 feed strip and a 360x202 row beside the published references and
competitors. usage (from custer/): python3 tools/make_thumb_sheet_film_cu.py -> youtube/thumb_sheet.jpg"""
import glob
from PIL import Image, ImageDraw
N = [f"youtube/thumb_{x}.jpg" for x in "ABC"]; R = ["../reference/thumbnails/ref-A-backdoor-PUBLISHED-grant.jpg", "../reference/thumbnails/example-B-grandmaneuver-marion-HE_RAN.jpg"] + sorted(glob.glob("youtube/thumb/competitors/*.jpg"))[:4]
S = Image.new("RGB", (1960, 1080), (18, 18, 18)); d = ImageDraw.Draw(S)
for i, p in enumerate(N): S.paste(Image.open(p).convert("RGB").resize((640, 360), Image.LANCZOS), (10 + 650 * i, 26)); d.text((14 + 650 * i, 8), p, fill="yellow")
L = [N[0], R[0], N[1], R[1], N[2]] + R[2:]
for i, p in enumerate(L[:5]): S.paste(Image.open(p).convert("RGB").resize((360, 202), Image.LANCZOS), (10 + 385 * i, 420))
for i, p in enumerate(L[5:]): S.paste(Image.open(p).convert("RGB").resize((360, 202), Image.LANCZOS), (10 + 385 * i, 640))
for i, p in enumerate(L): S.paste(Image.open(p).convert("RGB").resize((168, 94), Image.LANCZOS), (10 + 190 * i, 880))
d.text((14, 404), "360x202 (ours 1st, 3rd, 5th; the rest = published references + competitors)", fill="yellow"); d.text((14, 862), "168x94 feed size", fill="yellow"); S.save("youtube/thumb_sheet.jpg", quality=92)
