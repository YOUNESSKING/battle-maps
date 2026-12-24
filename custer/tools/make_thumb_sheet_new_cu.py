"""Custer #23: one sheet of the three new thumbnails made in the orchestrator chat (red disc, painted place, navy map) beside
the three film-look ones (thumb_A/B/C.jpg), with the title and the small feed sizes.
usage: python3 make_thumb_sheet_new_cu.py DIR_WITH_custer_new_{R,A2,B2}.jpg "TITLE" """
import sys
from PIL import Image, ImageDraw, ImageFont
R = "/home/user/battle-maps/custer"; O = sys.argv[1]; TITLE = sys.argv[2]
F = lambda p, s: ImageFont.truetype(p, s); OS_ = f"{R}/tools/oswald-latin-700-normal.ttf"; SB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
new = [Image.open(f"{O}/custer_new_{n}.jpg").convert("RGB") for n in ("R", "A2", "B2")]; film = [Image.open(f"{R}/youtube/thumb_{n}.jpg").convert("RGB") for n in ("C", "A", "B")]
n1 = ["1  RED DISC  (like the Little Bighorn film)", "2  PAINTED PLACE  (new Back Door)", "3  NAVY MAP  (new Grand Maneuver)"]; n2 = ["4  the Custer chat's C  (its main)", "5  the Custer chat's A", "6  the Custer chat's B"]
W = 2000; M = 28; bw = (W - 4 * M) // 3; bh = bw * 9 // 16; GOLD = (244, 200, 96); INK = (236, 226, 200)
sh = Image.new("RGB", (W, 112 + 2 * (bh + 104) + 60 + 178 + 30), (20, 18, 16)); d = ImageDraw.Draw(sh)
d.text((M, 8), "CUSTER  ·  six thumbnails to choose from", font=F(OS_, 34), fill=INK)
d.text((M, 58), "TITLE FOR ALL:", font=F(OS_, 28), fill=GOLD); d.text((M + 190, 60), TITLE, font=F(SB, 25), fill=(240, 240, 240))
y = 112
for row, (ims, names, head) in enumerate(((new, n1, "MADE HERE (this chat)"), (film, n2, "MADE IN THE CUSTER CHAT"))):
    d.text((M, y), head, font=F(OS_, 28), fill=INK); y += 44
    for i, im in enumerate(ims):
        x = M + i * (bw + M); sh.paste(im.resize((bw, bh), Image.LANCZOS), (x, y)); d.text((x, y + bh + 8), names[i], font=F(OS_, 30), fill=GOLD)
    y += bh + 60
d.text((M, y), "AS YOUTUBE SHOWS THEM (small)", font=F(OS_, 28), fill=INK); y += 46
fw, fh = 316, 178; gap = (W - 2 * M - 6 * fw) // 5; x = M
for i, im in enumerate(new + film):
    sh.paste(im.resize((fw, fh), Image.LANCZOS), (x, y)); d.rectangle([x, y, x + 34, y + 34], fill=(20, 18, 16)); d.text((x + 17, y + 16), str(i + 1), font=F(OS_, 24), fill=GOLD, anchor="mm"); x += fw + gap
sh.save(f"{O}/Custer_thumbnails_six.jpg", quality=90); print(sh.size)
