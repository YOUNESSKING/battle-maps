"""Battle 29: the gulf land mask from the bake's HD DEM (z10, 2x the map) so the thin barrier islands survive (Santa Rosa Island = Fort Pickens,
Perdido Key, Dauphin Island): make_land.py's z9 mask loses them. Any-of-2x2 pooling to map px (2880 x 1620 RGBA, same format as make_land.py).
usage (from geronimo/): python3 tools/gulf_land_ge.py   (after tools/bake_ge.sh gulf; the original is kept as build/gulf_land_z9.png)"""
import numpy as np
from PIL import Image
e = np.load("assets/src/gulf_hd_elev.npy")
land = (e > 0.5).astype(np.uint8).reshape(1620, 2, 2880, 2).max(axis=(1, 3))
v = land * 255
Image.fromarray(np.dstack([v, v, v, np.full_like(v, 255)]).astype(np.uint8), "RGBA").save("assets/gulf_land.png")
print("land %.1f%%" % (100 * land.mean()))
