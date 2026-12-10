"""sheet_v4: Jackson v4 thumbnails next to the two published Marion references, full size + 168x94 feed size.
python3 ajackson/tools/make_sheet_v4.py -> ajackson/youtube/new_thumbs/sheet_v4.jpg"""
from PIL import Image, ImageDraw, ImageFont
R = "/home/user/battle-maps/"; T = R + "ajackson/youtube/new_thumbs/"
rows = [(R + "reference/thumbnails/example-A-backdoor-marion-HE_RAN.jpg", T + "thumb_v4_A_MAIN_backdoor_HE_DUG.jpg"),
        (R + "reference/thumbnails/example-B-grandmaneuver-marion-HE_RAN.jpg", T + "thumb_v4_B_gm_HE_DUG.jpg")]
W, H, P = 1280, 720, 30
f = ImageFont.truetype(R + "marion/tools/oswald-latin-700-normal.ttf", 30)
s = Image.new("RGB", (2 * W + 3 * P, 2 * (44 + H + 16 + 188 + 30) + P), (22, 22, 24)); d = ImageDraw.Draw(s)
y = P
for ref, ours in rows:
    for i, (pth, lab) in enumerate([(ref, "MARION REFERENCE (published)"), (ours, "JACKSON v4: " + ours.split("/")[-1])]):
        x = P + i * (W + P); im = Image.open(pth).convert("RGB").resize((W, H), Image.LANCZOS)
        d.text((x, y), lab, font=f, fill=(240, 225, 160)); s.paste(im, (x, y + 44))
        s.paste(im.resize((168, 94), Image.LANCZOS), (x, y + 44 + H + 16)); s.paste(im.resize((336, 188), Image.LANCZOS), (x + 190, y + 44 + H + 16))
    y += 44 + H + 16 + 188 + 30
s = s.crop((0, 0, s.width, y)); s.save(T + "sheet_v4.jpg", quality=88); print(T + "sheet_v4.jpg", s.size)
