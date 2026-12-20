"""Fleetwood Hill painted relief (Stuart #25, move 3). full r2 A3 (critic A): a long, slim N-S ridge in the map's own olive-ochre
painted tones (soft lit W/NW face + crest, soft E/SE shade), not a pale rocky blob. Writes assets/media/fleetwood_ridge.png and prints
its map placement (MAPLAYER x, y, w, h in map px) for scenes m3a..m3e.
Spine: GEO GNIS 'Fleetwood Hill' N end (1314,611) -> Fleetwood Heights Rd (1385,740), extended along the real crest (~3 km) toward the depot road."""
import sys, json
sys.path.insert(0, '/home/user/battle-maps/research/style_tests/roads_towns/hills')
import numpy as np, cv2
from PIL import Image
import make_hill as M
S = '/home/user/battle-maps/hancock'
spine = [(1402, 750), (1396, 728), (1384, 700), (1366, 670), (1346, 642), (1326, 614), (1310, 588), (1300, 566)]
wd = [18, 26, 30, 32, 32, 30, 26, 17]; hs = [0.75, 0.92, 1.0, 1.0, 1.0, 0.98, 0.9, 0.72]
R = M.Ridge([(x * 2, y * 2) for x, y in spine], 40, widths=[w * 2 for w in wd], heights=hs, irregular=0.16)
base = np.asarray(Image.open(f'{S}/assets/brandy_m.jpg').convert('RGB'))
x0, y0, x1, y1 = 1230 * 2, 520 * 2, 1470 * 2, 800 * 2          # image px crop (map x2)
crop = base[y0:y1, x0:x1].astype(np.float32); h, w = crop.shape[:2]
Y, X = np.mgrid[y0:y1, x0:x1].astype(np.float32)
wat = M.water_mask(base[y0:y1, x0:x1]).astype(np.float32)
wx, wy = M.fbm(h, w, 50, 4, 31), M.fbm(h, w, 50, 4, 32)
d, sh, _ = R.field(X, Y, wx, wy)
hgt = sh * np.clip(1 - d * d, 0, 1) ** 1.1
hgt = hgt * (1 + 0.16 * M.fbm(h, w, 26, 3, 33)) + 0.025 * np.clip(hgt * 2, 0, 1) * M.fbm(h, w, 14, 3, 34)    # knolls, soft spurs
hgt = cv2.GaussianBlur(np.clip(hgt, 0, None), (0, 0), 3.5)
# hillshade, light from the NW (az 305, el 35)
gy, gx = np.gradient(hgt * 70.0)
az, el = np.radians(305.0), np.radians(35.0)
lx, ly, lz = np.sin(az) * np.cos(el), -np.cos(az) * np.cos(el), np.sin(el)
shade = (-gx * lx - gy * ly + lz) / np.sqrt(gx * gx + gy * gy + 1) - lz
shade = np.clip(shade / 0.45, -1, 1)
# colours from the ground itself: olive grass -> ochre lit face, deep olive shade (no grey, no white)
G = cv2.GaussianBlur(crop, (0, 0), 10)
grain = np.clip(crop / np.maximum(G, 1), 0.8, 1.2) ** 0.7
lit = G * np.array([1.13, 1.09, 0.93]) + np.array([12, 9, 2])
dark = G * np.array([0.72, 0.74, 0.64])
s3 = shade[..., None]
col = G + (lit - G) * np.clip(s3 * 1.1, 0, 1) ** 1.2 + (dark - G) * np.clip(-s3, 0, 1) ** 0.9
crest = np.clip((hgt - 0.6) / 0.35, 0, 1)[..., None] * np.clip(0.5 + s3, 0, 1)                   # a touch lighter along the crest
col = col + (G * np.array([1.12, 1.08, 0.94]) + np.array([8, 7, 2]) - col) * 0.3 * crest
col = col * (1 - 0.06 * np.clip(hgt, 0, 1)[..., None]) * grain
# soft SE cast shadow into the grass
sup = M.smoothstep(0.0, 0.3, hgt)
cast = cv2.GaussianBlur(cv2.warpAffine(sup, np.float32([[1, 0, 10], [0, 1, 10]]), (w, h)), (0, 0), 16)
cast = np.clip(cast * 0.28 - sup * 0.28, 0, 0.28)[..., None]
a_body = M.smoothstep(0.0, 0.32, hgt + 0.05 * M.fbm(h, w, 12, 3, 35))[..., None]
comp = crop * (1 - cast) + crop * np.array([0.62, 0.64, 0.55]) * cast
comp = comp * (1 - a_body) + col * a_body
ws = cv2.GaussianBlur(wat, (0, 0), 1.5)[..., None]                                                   # streams stay on top
comp = np.clip(comp * (1 - ws) + crop * ws, 0, 255)
alpha = np.clip(np.maximum(a_body[..., 0], cast[..., 0] / 0.28) * 1.0, 0, 1)
alpha = cv2.GaussianBlur(np.maximum(alpha, (np.abs(comp - crop).max(2) > 1.5).astype(np.float32)), (0, 0), 1.5)
alpha = np.clip(alpha * 1.2, 0, 1) * (1 - ws[..., 0])
# straight (un-premultiplied) colour: comp over base with alpha must equal comp -> c = base + (comp - base) / alpha
a3 = np.maximum(alpha, 1e-3)[..., None]
c = np.clip(crop + (comp - crop) / a3, 0, 255)
rgba = np.dstack([c, alpha * 255]).round().astype(np.uint8)
Image.fromarray(rgba).save(f'{S}/assets/media/fleetwood_ridge.png', optimize=True)
full = base.copy(); full[y0:y1, x0:x1] = comp.round().astype(np.uint8)
Image.fromarray(full[y0 - 200:y1 + 200, x0 - 300:x1 + 300]).save('/tmp/claude-0/s/341699033904/scratchpad/f2/ridge_prev.jpg', quality=90)
print(json.dumps(dict(map_xy=[x0 / 2, y0 / 2], map_wh=[(x1 - x0) / 2, (y1 - y0) / 2])))
