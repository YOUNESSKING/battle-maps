import sys, json, math
sys.path.insert(0, '/home/user/battle-maps/research/style_tests/roads_towns/hills')
import numpy as np, cv2
from PIL import Image
import make_hill as M
S = '/home/user/battle-maps/hancock'
base = np.asarray(Image.open(f'{S}/assets/chanc_m.jpg').convert('RGB')).astype(np.float32)
J = json.load(open(f'{S}/kit/data/chanc_bake.json'))
# Hazel Grove clearing (map px): the open plateau round the Hazel Grove house 1189,1024 where Alexander's guns stood (m2d/m2e gun boxes 1078-1185 x 990-1097)
cx, cy, rx, ry, rot = 1142, 1040, 100, 74, -18
x0, y0, x1, y1 = (cx - 150) * 2, (cy - 130) * 2, (cx + 150) * 2, (cy + 130) * 2
crop = base[y0:y1, x0:x1]; h, w = crop.shape[:2]
Y, X = np.mgrid[y0:y1, x0:x1].astype(np.float32) / 2
a = math.radians(rot); u = (X - cx) * math.cos(a) + (Y - cy) * math.sin(a); v = -(X - cx) * math.sin(a) + (Y - cy) * math.cos(a)
wob = M.fbm(h, w, 60, 4, 3) * 0.22
d = np.sqrt((u / rx) ** 2 + (v / ry) ** 2) + wob
alpha = M.smoothstep(1.0, 0.5, d) * 0.97
# keep the roads and the Hazel Grove house on top
keep = np.zeros((h, w), np.uint8)
for r in J['roads']:
    for p in r['paths']:
        pts = np.array([[q[0] * 2 - x0, q[1] * 2 - y0] for q in p], np.int32); cv2.polylines(keep, [pts], False, 1, 9)
cv2.circle(keep, (1189 * 2 - x0, 1024 * 2 - y0), 26, 1, -1)
keep = cv2.GaussianBlur(keep.astype(np.float32), (0, 0), 2.0)
alpha = alpha * (1 - np.clip(keep * 1.4, 0, 1))
# colour: the open grass of the map (median of the light pixels near by), a touch paler + warmer (sunlit trampled meadow), with fine grain
lum = crop.mean(2); light = crop[lum > np.percentile(lum, 60)]
g = np.median(light, 0) * np.array([1.10, 1.09, 1.0]) + np.array([9, 9, 3])
n1 = M.fbm(h, w, 14, 4, 9, persistence=0.6); n2 = M.fbm(h, w, 3, 3, 11)
col = g[None, None, :] * (1 + 0.045 * n1[..., None] + 0.035 * n2[..., None])
rgba = np.dstack([np.clip(col, 0, 255), np.clip(alpha * 255, 0, 255)]).astype(np.uint8)
Image.fromarray(rgba).save(f'{S}/assets/media/hazel_grove_clearing.png', optimize=True)
comp = crop * (1 - alpha[..., None]) + col * alpha[..., None]
Image.fromarray(np.clip(comp, 0, 255).astype(np.uint8)).save('/tmp/claude-0/s/341699033904/scratchpad/f2/hg_prev.jpg', quality=90)
print(dict(map_xy=[x0 / 2, y0 / 2], map_wh=[w / 2, h / 2]))
