"""Wayne thumbs v4: from the v3 matte, erode ~3 px more and decontaminate the edge colour (the critics' thin beige rim round the wig / coat):
edge-band RGB is replaced by colour pushed outward from the figure's interior, so the last pixels are wig grey / coat, not the painting's ground.
in youtube/thumb_v3/wayne_oil_cut_v3.png -> youtube/thumb_v3/wayne_oil_cut_v4.png. usage (from wayne/): python3 tools/recut_wayne_oil_v4.py"""
import numpy as np, cv2
from PIL import Image
c = np.asarray(Image.open("youtube/thumb_v3/wayne_oil_cut_v3.png")).astype(np.float32) / 255; rgb, a = c[..., :3], c[..., 3]
hard = cv2.erode((a > .5).astype(np.uint8), np.ones((7, 7), np.uint8))                       # ~3 px inside the v3 edge
core = cv2.erode(hard, np.ones((41, 41), np.uint8)).astype(np.float32)                         # trusted interior colour (20 px inside the new edge)
num, den = rgb * core[..., None], core.copy()
for s in (3, 6, 12):                                                                             # push interior colour outward (normalised blur)
    n2 = cv2.GaussianBlur(num, (0, 0), s); d2 = cv2.GaussianBlur(den, (0, 0), s); fill = n2 / np.maximum(d2, 1e-4)[..., None]
    num = np.where(den[..., None] > .5, num, fill * (d2[..., None] > 1e-3)); den = np.where(den > .5, den, (d2 > 1e-3).astype(np.float32))
fill = num / np.maximum(den, 1e-4)[..., None]
dist = cv2.distanceTransform(hard, cv2.DIST_L2, 5); w = np.clip(1 - dist / 20, 0, 1)[..., None] ** 1.3 * (hard > 0)[..., None]   # 20 px ramp: Peale's wig is painted soft into the olive ground
Y = np.array([.3, .59, .11], np.float32); lo, lf = (rgb @ Y)[..., None], (fill @ Y)[..., None]
L = lo + (np.maximum(lo, lf * .9) - lo) * w; out = rgb * (1 - w) + (fill * L / np.maximum(lf, 1e-3)) * w                      # own texture kept, colour + level taken from inside the figure
al = cv2.GaussianBlur(hard.astype(np.float32), (0, 0), .9)
Image.fromarray(np.dstack([np.clip(out, 0, 1) * 255, al * 255]).astype(np.uint8)).save("youtube/thumb_v3/wayne_oil_cut_v4.png"); print("ok")
