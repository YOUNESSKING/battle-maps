import sys, os
sys.path[:0] = ['/home/user/battle-maps/stuart/kit', '/home/user/battle-maps/stuart/kit/data', '/home/user/battle-maps/stuart/kit/lib']
import numpy as np, cv2
from PIL import Image
from water import build_water
m = sys.argv[1]
WATER, _ = build_water(m)
_wm = cv2.resize(WATER.astype(np.float32), (2880, 1620), interpolation=cv2.INTER_AREA)
for nm_, a_ in (("water", _wm), ("land", 1 - _wm), ("swamp", np.zeros_like(_wm))):
    rgba = np.zeros((1620, 2880, 4), np.uint8); rgba[..., :3] = 255; rgba[..., 3] = (np.clip(a_, 0, 1) * 255).astype(np.uint8)
    Image.fromarray(rgba).save(f"/home/user/battle-maps/stuart/assets/{m}_m_{nm_}.png", optimize=True)
print("ok", WATER.mean())
