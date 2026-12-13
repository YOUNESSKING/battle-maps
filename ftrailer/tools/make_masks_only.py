"""Rebuild only assets/<map>_m_water/_land/_swamp.png (git-ignored outputs of kit/make_m.py) without re-baking the basemap."""
import os, sys
import numpy as np, cv2
from PIL import Image
K = "/home/user/battle-maps/ftrailer/kit"
for p in (K, f"{K}/data", f"{K}/lib", f"{K}/lib/towns"): sys.path.insert(0, p)
from water import build_water
from swamp import build_swamp
m = sys.argv[1]
W, _ = build_water(m); S = build_swamp(m, W)
wm = cv2.resize(W.astype(np.float32), (2880, 1620), interpolation=cv2.INTER_AREA); sm = cv2.resize(S.astype(np.float32), (2880, 1620), interpolation=cv2.INTER_AREA)
for nm, a in (("water", wm), ("land", 1 - wm), ("swamp", sm)):
    rgba = np.zeros((1620, 2880, 4), np.uint8); rgba[..., :3] = 255; rgba[..., 3] = (np.clip(a, 0, 1) * 255).astype(np.uint8)
    po = f"/home/user/battle-maps/ftrailer/assets/{m}_m_{nm}.png"
    if os.path.exists(po): os.unlink(po)
    Image.fromarray(rgba).save(po, optimize=True); print(po, float(a.mean()))
