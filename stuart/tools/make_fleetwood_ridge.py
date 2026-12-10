import sys, json
sys.path.insert(0, '/home/user/battle-maps/research/style_tests/roads_towns/hills')
import numpy as np
from PIL import Image
import make_hill as M
S = '/home/user/battle-maps/stuart'
# Fleetwood Hill spine in map px (GEO: GNIS summit N end 1314,611 -> Fleetwood Heights Rd 1385,740), image px = x2
spine = [(1400, 740), (1395, 714), (1385, 686), (1366, 656), (1342, 630), (1320, 608)]
wd = [34, 48, 54, 52, 46, 34]; hs = [0.95, 1.25, 1.4, 1.4, 1.3, 1.05]
pts = [(x * 2, y * 2) for x, y in spine]
shapes = [M.Ridge(pts, 40, widths=[w * 2 for w in wd], heights=hs, irregular=0.25)]
KW = dict(rough=0.35, blur=1.0, warm=1.0, crest=0.8, lit=1.2, hi_desat=0.45, mass=1.0, weight=0.7, rim=1.0)
base = np.asarray(Image.open(f'{S}/assets/brandy_m.jpg').convert('RGB'))
rgba, comp, bb = M.render_hills(base, shapes, clean=False, seed=21, shadow=0.7, **KW)
x0, y0, x1, y1 = bb
Image.fromarray(rgba[y0:y1, x0:x1]).save(f'{S}/assets/media/fleetwood_ridge.png', optimize=True)
Image.fromarray(comp[y0 - 100:y1 + 100, x0 - 200:x1 + 200]).save('/tmp/claude-0/s/341699033904/scratchpad/f2/ridge_prev.jpg', quality=90)
print(json.dumps(dict(map_xy=[x0 / 2, y0 / 2], map_wh=[(x1 - x0) / 2, (y1 - y0) / 2])))
