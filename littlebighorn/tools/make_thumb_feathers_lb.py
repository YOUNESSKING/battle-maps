"""Add the two feathers back to the rembg cut of the Barry photo (isnet drops them): a hand polygon around the feathers,
traced by hand on a grid (the feathers are too pale for a contrast mask). Real photo pixels only.
usage (from littlebighorn/): python3 tools/make_thumb_feathers_lb.py  (after make_thumb_cut_lb.py) -> youtube/thumb/sb_barry_cut2.png"""
import numpy as np, cv2
from PIL import Image
x0, y0, x1, y1 = 600, 100, 1250, 900
g = cv2.imread("assets/media/arch_sitting_bull_barry1883.jpg", 0).astype(np.float32); r = g[y0:y1, x0:x1]
bg = cv2.medianBlur(r.astype(np.uint8), 151).astype(np.float32)
m = ((np.abs(r - bg) > 11).astype(np.uint8) * 255)
m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
P = np.array([(50, 305), (58, 258), (88, 224), (140, 202), (185, 195), (222, 200), (250, 218), (280, 226), (320, 243), (355, 273), (388, 325), (420, 325),
              (445, 268), (470, 222), (488, 178), (494, 100), (506, 52), (520, 60), (528, 120), (535, 180), (548, 248), (562, 290), (572, 330), (568, 390),
              (560, 470), (552, 550), (545, 625), (525, 692), (500, 735), (480, 772), (440, 772), (400, 710), (350, 665), (318, 615), (296, 560), (280, 500),
              (262, 430), (252, 380), (242, 330), (236, 280), (238, 240), (222, 212), (185, 207), (142, 214), (95, 234), (66, 266), (56, 305)], np.float32)
poly = np.zeros_like(m); cv2.fillPoly(poly, [P.astype(np.int32)], 255, lineType=cv2.LINE_AA)   # smooth hand outline (the contrast mask was too jagged)
f = cv2.GaussianBlur(poly, (0, 0), 2.0)
cut = Image.open("youtube/thumb/sb_barry_cut.png"); a = np.array(cut.split()[3])
a[y0:y1, x0:x1] = np.maximum(a[y0:y1, x0:x1], f); cut.putalpha(Image.fromarray(a)); cut.save("youtube/thumb/sb_barry_cut2.png")
Image.alpha_composite(Image.new("RGBA", cut.size, (200, 30, 30, 255)), cut).convert("RGB").crop((500, 50, 1700, 1500)).resize((600, 725)).save("youtube/thumb/sb_cut2_check.jpg")
