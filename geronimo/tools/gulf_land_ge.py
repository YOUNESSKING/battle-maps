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
# full-film critic A r1 #8: Pensacola Pass (between Perdido Key / Fort McRee and Santa Rosa Island's west tip at Fort Pickens, ~1 km wide, ~-87.307)
# is only 2-3 map px in the DEM mask and the water smoothing closed it: carve it open (~1.3 km = 5 map px wide), bay -> Gulf.
import sys, cv2
sys.path.insert(0, "kit")
from proj import ll2px
a = np.asarray(Image.open("assets/gulf_land.png")).copy()
p0 = ll2px("gulf", 30.338, -87.306); p1 = ll2px("gulf", 30.300, -87.309)
mk = np.zeros(a.shape[:2], np.uint8); cv2.line(mk, (int(round(p0[0])), int(round(p0[1]))), (int(round(p1[0])), int(round(p1[1]))), 1, 5)
a[mk > 0, :3] = 0
Image.fromarray(a, "RGBA").save("assets/gulf_land.png"); print("Pensacola Pass carved", int(mk.sum()), "map px", p0, p1)
