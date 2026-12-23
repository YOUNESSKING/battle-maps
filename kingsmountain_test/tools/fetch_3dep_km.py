"""kmridge: replace the upsampled z15 terrain (assets/src/<map>_hd_elev.npy, 5760 x 3240) with the USGS 3DEP DEM on the same web-mercator pixel grid.
usage: python3 tools/fetch_3dep_km.py kmridge   (after bake_hd.py; used by relief_km.py)"""
import json, sys, io, math, time, urllib.parse, urllib.request
import numpy as np
from PIL import Image
m = sys.argv[1]; J = json.load(open(f"assets/{m}.json")); W, H = 5760, 3240; z = J["zoom"] + 1
R = 20037508.342789244; res = 2 * R / (256 * 2 ** z); x0, y0 = [v * 2 for v in J["origin_world_px"]]
out = np.zeros((H, W), np.float32); T = 1620
for j in range(0, H, T):
    for i in range(0, W, 1920):
        bb = [-R + (x0 + i) * res, R - (y0 + j + T) * res, -R + (x0 + i + 1920) * res, R - (y0 + j) * res]
        q = dict(bbox=",".join(map(str, bb)), bboxSR=3857, imageSR=3857, size=f"1920,{T}", format="tiff", pixelType="F32", interpolation="RSP_BilinearInterpolation", f="image")
        u = "https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer/exportImage?" + urllib.parse.urlencode(q)
        for k in range(5):
            try: a = np.array(Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "map-kit"}), timeout=180).read()))); break
            except Exception as e: print("retry", e, flush=True); time.sleep(10 * (k + 1))
        assert a.shape == (T, 1920) and a.min() > -50; out[j:j + T, i:i + 1920] = a; time.sleep(1)
old = np.load(f"assets/src/{m}_hd_elev.npy"); print("3DEP", out.min(), out.max(), "terrarium", old.min(), old.max(), "median |diff|", float(np.median(np.abs(out - old))))
np.save(f"assets/src/{m}_hd_elev.npy", out)
