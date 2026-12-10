"""Cut Wayne out of the Peale c.1783 oil (Commons 'Anthony Wayne Portrait.jpg', PD). rembg models cut only the oval (dark coat on dark ground),
so: GrabCut seeded with a hand trimap (head + torso core = FG, outside oval + upper corners = BG). Output youtube/thumb/wayne_oil_cut.png (RGBA).
usage (from wayne/): python3 tools/cut_wayne_oil_wy.py"""
import numpy as np, cv2
from PIL import Image
img = cv2.imread("youtube/thumb/dl/wayne_oil.jpg"); h, w = img.shape[:2]
oval = np.array(Image.open("youtube/thumb/wayne_oil_cut_raw.png"))[..., 3] > 128   # rembg isnet found the oval reliably
m = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
m[~oval] = cv2.GC_BGD
fg = np.zeros((h, w), np.uint8)
cv2.ellipse(fg, (625, 470), (215, 270), 0, 0, 360, 1, -1)                       # hair + face
cv2.fillPoly(fg, [np.array([(470, 700), (800, 700), (1080, 900), (1100, 1300), (230, 1330), (200, 1000), (430, 780)])], 1)   # collar, cravat, coat
cv2.fillPoly(fg, [np.array([(150, 1000), (300, 880), (420, 760), (440, 1350), (180, 1300)])], 1)   # epaulette + left shoulder
m[fg > 0] = cv2.GC_FGD
# probable foreground band around the figure
pf = np.zeros((h, w), np.uint8); cv2.ellipse(pf, (625, 450), (280, 320), 0, 0, 360, 1, -1); cv2.fillPoly(pf, [np.array([(380, 650), (880, 650), (1170, 870), (1200, 1431), (100, 1431), (110, 960)])], 1)
m[(pf > 0) & (m == cv2.GC_PR_BGD)] = cv2.GC_PR_FGD
for y0 in (0,):   # definite background: the dark ground above the shoulders on both sides of the head
    cv2.fillPoly(m, [np.array([(60, 120), (370, 120), (330, 600), (120, 820), (60, 820)])], cv2.GC_BGD)
    cv2.fillPoly(m, [np.array([(900, 120), (1220, 120), (1220, 800), (1120, 840), (930, 700), (855, 640), (860, 540), (900, 520)])], cv2.GC_BGD)
bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
cv2.grabCut(img, m, None, bgd, fgd, 6, cv2.GC_INIT_WITH_MASK)
a = np.where((m == cv2.GC_FGD) | (m == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
a[~oval] = 0
a = cv2.morphologyEx(a, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)); a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(a); k = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); a = np.where(lab == k, 255, 0).astype(np.uint8)
a = cv2.GaussianBlur(a, (5, 5), 0)
out = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)).convert("RGBA"); out.putalpha(Image.fromarray(a))
# extend the bottom: the oval clips the coat; crop so the figure's lowest row is the image bottom
bb = out.getbbox(); out = out.crop((0, 0, w, 1180))   # below ~1180 the oval frame clips the coat: crop so the shoulders bleed off the thumbnail edge
out.save("youtube/thumb/wayne_oil_cut.png"); print(out.size, bb)
