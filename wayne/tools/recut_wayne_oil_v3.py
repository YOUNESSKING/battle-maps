"""Wayne thumbs v3: re-matte the Peale oil cut-out (critics: ragged light / torn-paper fringe on B).
Removes edge pixels that match the painting's dark olive ground, smooths the contour, then a hard ~2 px edge.
in: youtube/thumb/dl/wayne_oil.jpg + youtube/thumb/wayne_oil_cut.png -> youtube/thumb_v3/wayne_oil_cut_v3.png. usage (from wayne/): python3 tools/recut_wayne_oil_v3.py"""
import numpy as np, cv2
from PIL import Image
src = cv2.imread("youtube/thumb/dl/wayne_oil.jpg")[:1180]; old = np.asarray(Image.open("youtube/thumb/wayne_oil_cut.png"))[..., 3]
raw = np.asarray(Image.open("youtube/thumb/wayne_oil_cut_raw.png"))[..., 3][:1180]
lab = cv2.cvtColor(src, cv2.COLOR_BGR2LAB).astype(np.float32)
fg = (old > 128).astype(np.uint8); oval = raw > 128
bgm = (cv2.dilate(fg, np.ones((61, 61), np.uint8)) > 0) & ~(cv2.dilate(fg, np.ones((15, 15), np.uint8)) > 0) & oval   # the ground just outside the figure
mu = lab[bgm].mean(0); cov = np.cov(lab[bgm].T) + np.eye(3) * 4; ic = np.linalg.inv(cov)
d = lab - mu; md = np.sqrt(np.einsum("...i,ij,...j->...", d, ic, d))
band = (fg > 0) & ~(cv2.erode(fg, np.ones((15, 15), np.uint8)) > 0)
keep = fg.copy(); keep[band & (md < 2.0)] = 0
keep = cv2.morphologyEx(keep, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8)); keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((11, 11), np.uint8))
n, labm, st, _ = cv2.connectedComponentsWithStats(keep); k = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); keep = (labm == k).astype(np.uint8)
inv = 1 - keep; n, l2, st2, _ = cv2.connectedComponentsWithStats(inv); bgk = l2[0, 0]; keep = np.where((l2 != bgk) & (inv > 0), 1, keep).astype(np.uint8)   # fill holes
sm = cv2.GaussianBlur(keep.astype(np.float32), (0, 0), 5) > .5                                    # smooth contour, no lumps
sm = cv2.erode(sm.astype(np.uint8), np.ones((5, 5), np.uint8))                                       # 2 px inside the old edge: no light rim
a = cv2.GaussianBlur(sm.astype(np.float32), (0, 0), .9)
out = np.dstack([cv2.cvtColor(src, cv2.COLOR_BGR2RGB), (a * 255).astype(np.uint8)])
Image.fromarray(out).save("youtube/thumb_v3/wayne_oil_cut_v3.png"); print("removed px", int(fg.sum() - sm.sum()))
