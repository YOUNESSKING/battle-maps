"""KINGS MOUNTAIN: calm the river lines of the small-scale sheets: at 250 m to 1 km per map px the real meanders are smaller than the drawn river and
read as a scalloped edge. Every line is resampled to 0.5 map px and gaussian-smoothed (ends fixed, so confluences stay joined). Run once, after the fetch.
usage (from kingsmountain/): python3 kit/smooth_rivers.py <map> SIGMA_map_px"""
import json, sys
import numpy as np
from scipy.ndimage import gaussian_filter1d
sys.path.insert(0, "kit")
from proj import ll2px, px2ll
m, sg = sys.argv[1], float(sys.argv[2]) * 2; f = f"kit/data/rivers_{m}.json"; R = json.load(open(f)); mv = []
for nm, ls in R.items():
    for i, s in enumerate(ls):
        p = np.array([ll2px(m, *q) for q in s], float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
        if d[-1] < 3: continue
        k = np.r_[True, np.diff(d) > 1e-9]; t = np.linspace(0, d[-1], max(4, int(d[-1] * 2))); q = np.c_[np.interp(t, d[k], p[k, 0]), np.interp(t, d[k], p[k, 1])]
        o = np.c_[[gaussian_filter1d(c, sg, mode="nearest") for c in q.T]].T
        w = np.minimum(1, np.minimum(np.arange(len(q)), np.arange(len(q))[::-1]) / max(1, 2 * sg))[:, None]; o = o * w + q * (1 - w)   # the ends keep their node
        mv.append(np.hypot(*(o - q).T)); ls[i] = [[round(float(v), 5) for v in px2ll(m, *a)] for a in np.r_[o[:-1:3], o[-1:]]]
json.dump(R, open(f, "w")); mv = np.concatenate(mv); print(m, "moved mean %.2f p99 %.2f map px" % (mv.mean(), np.percentile(mv, 99)))
