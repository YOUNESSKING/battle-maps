#!/usr/bin/env python3
"""Own script (not from the kit). Re-bakes the Orbit set's local Earth plates around a new centre from the kit's global
equirectangular rasters (NASA Blue Marble day map, SRTM height, land mask, Black Marble lights).
usage: [LIGHTS=0] [LAND_SCALE=1.5e-5] python3 -I bake_orbit_plate.py EARTH_DIR ORIG_PLATE_DIR OUT_DIR LON LAT [--validate]
Geometry copied from the kit's orbit.py plate()/local(): texture u,v in [0,1] -> a = 2u-1 -> angle th = 72deg*(0.4a+0.6a^3);
local unit vector (east, north, up) = (cos(thy)sin(thx), sin(thy), cos(thy)cos(thx)); rotated to lon/lat about the centre."""
import sys, os, numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
earth, orig, out, lon0, lat0 = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), float(sys.argv[5])
validate = '--validate' in sys.argv
LIMIT = np.radians(72.0)
def lonlat(a_x, a_y):
    thx = LIMIT * (0.4 * a_x + 0.6 * a_x ** 3); thy = LIMIT * (0.4 * a_y + 0.6 * a_y ** 3)
    X = np.cos(thy)[:, None] * np.sin(thx)[None, :]; Y = np.broadcast_to(np.sin(thy)[:, None], X.shape); Z = np.cos(thy)[:, None] * np.cos(thx)[None, :]
    y0 = np.radians(lat0)
    lat = np.arcsin(np.clip(Y * np.cos(y0) + Z * np.sin(y0), -1, 1))
    d = np.arctan2(X, Z * np.cos(y0) - Y * np.sin(y0))
    lon = (np.degrees(d) + lon0 + 180.0) % 360.0 - 180.0
    return lon, np.degrees(lat)
def sample(arr, lon, lat):
    H, W = arr.shape[:2]
    c = np.clip(((lon + 180.0) / 360.0 * W).astype(np.int64), 0, W - 1); r = np.clip(((90.0 - lat) / 180.0 * H).astype(np.int64), 0, H - 1)
    return arr[r, c]
def tex_coords(n):       # pixel centres; row 0 = top = v 1
    a = 2 * (np.arange(n) + 0.5) / n - 1
    return a, -a
N = 1024 if validate else 4096
ax, ay = tex_coords(N)
lon, lat = lonlat(ax, ay)
os.makedirs(out, exist_ok=True)
day = np.asarray(Image.open(os.path.join(earth, 'day.jpg')))
surf = sample(day, lon, lat); del day
if validate:
    ref = np.asarray(Image.open(os.path.join(orig, 'surface.jpg')).convert('L').resize((N, N))).astype(np.float32)
    mine = np.asarray(Image.fromarray(surf).convert('L')).astype(np.float32)
    def cc(a, b): a = a - a.mean(); b = b - b.mean(); return float((a * b).sum() / np.sqrt((a * a).sum() * (b * b).sum()))
    print('correlation with the kit plate: as-is %.3f  flipLR %.3f  flipUD %.3f  transpose %.3f' % (cc(mine, ref), cc(mine[:, ::-1], ref), cc(mine[::-1], ref), cc(mine.T, ref)))
    Image.fromarray(surf).save(os.path.join(out, 'validate_surface.jpg'), quality=90)
    sys.exit(0)
Image.fromarray(surf).save(os.path.join(out, 'surface.jpg'), quality=93); del surf
land = sample(np.asarray(Image.open(os.path.join(earth, 'land.png'))), lon, lat)
lights = sample(np.asarray(Image.open(os.path.join(earth, 'lights.jpg'))), lon, lat)
if os.environ.get('LIGHTS', '1') == '0': lights = np.zeros_like(lights)      # LIGHTS=0: no modern city lights (pre-electric stories)
weather = np.asarray(Image.open(os.path.join(orig, 'coast_lamps_weather.png')))[:, :, 2]
Image.fromarray(np.dstack([land, lights, weather]).astype(np.uint8)).save(os.path.join(out, 'coast_lamps_weather.png'))
height = np.asarray(Image.open(os.path.join(earth, 'height.png')))
Image.fromarray(sample(height, lon, lat).astype(np.uint16)).save(os.path.join(out, 'relief.png'))
# mesh heights on the kit's 537-vertex grid; scale calibrated so the same bake at the kit's own centre matches its 'land' array
z = np.load(os.path.join(orig, 'mesh.npz'))
a = np.linspace(-1, 1, 537)
glon, glat = lonlat(a, a)      # row i = north angle, column j = east angle (as in plate())
hm = sample(height, glon, glat).astype(np.float32); lm = sample(np.asarray(Image.open(os.path.join(earth, 'land.png'))), glon, glat).astype(np.float32) / 255.0
scale = float(os.environ.get('LAND_SCALE', '0'))
print('height raw: min %.0f max %.0f mean %.1f ; kit land array: max %.3f mean %.4f' % (hm.min(), hm.max(), hm.mean(), z['land'].max(), z['land'].mean()))
if scale <= 0: scale = float(z['land'].max()) / 65535.0 * 4.0
landz = np.clip(hm * scale, 0, 1.0) * (lm > 0.5)
np.savez(os.path.join(out, 'mesh.npz'), land=landz.astype(np.float32), low=z['low'], high=z['high'])
for f in ('high.png', 'low.png'):
    if os.path.abspath(out) != os.path.abspath(orig): Image.open(os.path.join(orig, f)).save(os.path.join(out, f))
print('baked plates for', lon0, lat0, 'into', out, 'land mesh max %.3f mean %.4f scale %.3g' % (landz.max(), landz.mean(), scale))
