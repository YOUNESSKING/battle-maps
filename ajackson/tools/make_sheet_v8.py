"""sheet_v8: Jackson v8 fight thumbnails (new A MAIN + PEACE alt) next to v5 A (now the B version) and the Marion reference,
each at full size with 168x94 + 336x188 feed strips.  python3 ajackson/tools/make_sheet_v8.py -> ajackson/youtube/new_thumbs/sheet_v8.jpg"""
from PIL import Image, ImageDraw, ImageFont
R = "/home/user/battle-maps/"; T = R + "ajackson/youtube/new_thumbs/"
items = [(T + "thumb_v8_A_MAIN_fight_WAR_WAS_OVER.jpg", "NEW A MAIN v8: THE WAR WAS OVER."),
         (T + "thumb_v8_A_alt_fight_PEACE_WAS_SIGNED.jpg", "v8 ALT: PEACE WAS SIGNED."),
         (T + "thumb_v5_A_MAIN_backdoor_HE_DUG.jpg", "v5 A (now B): HE DUG."),
         (R + "reference/thumbnails/example-A-backdoor-marion-HE_RAN.jpg", "MARION REFERENCE (published)")]
W, H, P = 1280, 720, 30; CH = 44 + H + 16 + 188 + 30
f = ImageFont.truetype(R + "marion/tools/oswald-latin-700-normal.ttf", 30)
s = Image.new("RGB", (2 * W + 3 * P, 2 * CH + P), (22, 22, 24)); d = ImageDraw.Draw(s)
for k, (pth, lab) in enumerate(items):
    x = P + (k % 2) * (W + P); y = P + (k // 2) * CH; im = Image.open(pth).convert("RGB").resize((W, H), Image.LANCZOS)
    d.text((x, y), lab, font=f, fill=(240, 225, 160)); s.paste(im, (x, y + 44))
    s.paste(im.resize((168, 94), Image.LANCZOS), (x, y + 44 + H + 16)); s.paste(im.resize((336, 188), Image.LANCZOS), (x + 190, y + 44 + H + 16))
s.save(T + "sheet_v8.jpg", quality=88); print(T + "sheet_v8.jpg", s.size)
