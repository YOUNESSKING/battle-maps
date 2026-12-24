"""build/dive/track.json (tools/dive_track_km.mjs) -> build/dive/homog.json: per clean-dive frame the kmwide map px -> 1920 x 1080 homography, the pins' cloud dimming near the ridge,
and a printed table of the framing. usage: python3 tools/dive_homog_km.py"""
import json, numpy as np, cv2
P = np.array([p["p"] for p in json.load(open("dive/films/km_track.json"))["pins"]], float); T = json.load(open("build/dive/track.json")); out = {}
for n, v in T.items():
    a = np.array([[(q[0] if q[0] is not None else np.nan), (q[1] if q[1] is not None else np.nan)] for q in v], float) * 1.5
    ok = np.isfinite(a).all(1) & np.array([q[2] > 0.001 for q in v])       # a pin the page hides keeps its old transform: not used
    if ok.sum() < 6 or np.linalg.matrix_rank(np.c_[P[ok], np.ones(ok.sum())]) < 3: out[n] = None; continue
    H, _ = cv2.findHomography(P[ok], a[ok], 0)
    if H is None: out[n] = None; continue
    e = np.abs(cv2.perspectiveTransform(P[ok][None], H)[0] - a[ok]).max(); r = [q[2] for q, k in zip(v[:25], ok[:25]) if k]
    out[n] = dict(H=H.tolist(), op=float(np.median([q[2] for q in v[:25]])), err=float(e), ops=[round(q[2], 3) for q in v])
    if int(n) % 20 == 0 or 205 <= int(n) < 270 and int(n) % 5 == 0:
        c = cv2.perspectiveTransform(np.array([[[0, 0], [1920, 0], [1920, 1080], [0, 1080], [960, 540]]], float), np.linalg.inv(H))[0]
        w = cv2.perspectiveTransform(np.array([[[1787.125, 1039.5], [1788.125, 1039.5]]], float), H)[0]
        print(n, "n %d op %.2f err %.2f" % (ok.sum(), out[n]["op"], e), "corners", c.round(1).tolist(), "px/map %.2f" % np.linalg.norm(w[1] - w[0]), "ridge at", w[0].round().tolist())
json.dump(out, open("build/dive/homog.json", "w"))
