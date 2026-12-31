"""How fast the camera moves in each "air" window of build/edit.json, measured on the finished picture -> build/air_curves.json (tools/mix_a_km.py opens the wind with it).
usage: python3 tools/air_curves_km.py VIDEO.mp4       (after the picture, before the sound mix)"""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from scipy.ndimage import gaussian_filter1d, median_filter
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W, H = 192, 108

def curve(v):
    n = round((v["b"] - v["a"]) * 30); r = subprocess.run(["ffmpeg", "-v", "error", "-threads", "1", "-ss", f"{v['a'] - 1 / 30:.4f}", "-i", sys.argv[1], "-frames:v", str(n + 1), "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(r, np.uint8).reshape(-1, H, W).astype(np.int16); m = median_filter(np.abs(np.diff(x, axis=0)).mean((1, 2)), 3)      # one-frame jumps are cuts, not motion
    m = np.pad(m, (0, max(0, n - len(m))))[:n]; c = np.clip(m - .6, 0, None) ** .6; c = gaussian_filter1d(c, 3.0); c /= max(c.max(), 1e-6)
    f = min(9, n // 4); c[:f] *= np.linspace(0, 1, f); c[-f:] *= np.linspace(1, 0, f); return dict(v, curve=[round(float(q), 3) for q in c])

E = json.load(open(f"{K}/build/edit.json"))["air"]
with ThreadPoolExecutor(3) as ex: R = list(ex.map(curve, E))
json.dump({"video": os.path.basename(sys.argv[1]), "air": R}, open(f"{K}/build/air_curves.json", "w"))
for v in R: print(f"{v['a']:8.2f}-{v['b']:8.2f}  fastest at {v['a'] + np.argmax(v['curve']) / 30:8.2f}  {v['what']}")
