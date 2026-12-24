import sys, textwrap
from PIL import Image, ImageDraw, ImageFont
R = "/home/user/battle-maps/custer"; O = sys.argv[1]; TITLES = sys.argv[2:5]
F = lambda p, s: ImageFont.truetype(p, s); OS_ = f"{R}/tools/oswald-latin-700-normal.ttf"; SB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; SR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
new = [Image.open(f"{O}/custer_new_{n}.jpg") for n in ("R", "A2", "B2")]; old = [Image.open(f"{R}/youtube/thumb_{n}.jpg").convert("RGB") for n in ("A", "B")]
names = ["1  RED DISC  (like the Little Bighorn film)", "2  PAINTED PLACE  (new Back Door)", "3  NAVY MAP  (new Grand Maneuver)"]
W = 2000; M = 28; bw = (W - 4 * M) // 3; bh = bw * 9 // 16; H = 60 + 3 * 0 + bh + 150 + 60 + 300 + 40
sh = Image.new("RGB", (W, 60 + bh + 190 + 70 + 330), (20, 18, 16)); d = ImageDraw.Draw(sh)
d.text((M, 12), "CUSTER  ·  three new thumbnails, each with its title", font=F(OS_, 34), fill=(236, 226, 200))
y = 64
for i, im in enumerate(new):
    x = M + i * (bw + M); sh.paste(im.resize((bw, bh), Image.LANCZOS), (x, y)); d.text((x, y + bh + 10), names[i], font=F(OS_, 30), fill=(244, 200, 96))
    yy = y + bh + 54
    for ln in textwrap.wrap(TITLES[i], 44): d.text((x, yy), ln, font=F(SB, 22), fill=(240, 240, 240)); yy += 30
# the feed row: how each looks small, as YouTube shows it, beside the two current ones
y2 = y + bh + 190; d.text((M, y2), "AS YOUTUBE SHOWS THEM (small), next to the two you did not like", font=F(OS_, 28), fill=(236, 226, 200)); y2 += 48
fw, fh = 336, 189; x = M
for i, im in enumerate(new + old):
    sh.paste(im.resize((fw, fh), Image.LANCZOS), (x, y2)); lab = ["NEW 1", "NEW 2", "NEW 3", "old A", "old B"][i]; d.text((x, y2 + fh + 6), lab, font=F(OS_, 24), fill=(244, 200, 96) if i < 3 else (150, 150, 150))
    sw, s2 = 168, 94; sh.paste(im.resize((sw, s2), Image.LANCZOS), (x + fw - sw, y2 + fh + 8))
    x += fw + (W - 2 * M - 5 * fw) // 4
sh.save(f"{O}/Custer_new_thumbnails_sheet.jpg", quality=90); print(sh.size)
