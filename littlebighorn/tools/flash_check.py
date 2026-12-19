"""Local pre-render emulation of the gate's flash-sync 'no early flash' rule (check_look_lock.py --mp4): for every isolated / ripple-first shot
frame n of a built scene, snapshot frames n-2 and n-1 (hyperframes snapshot, SwiftShader) and count the gate's 'new warm px' within 90 px of each
of n's shots on frame n-1 (warm = R>200, G>140, R-B>40, brighter than frame n-2 by > 90). > 20 = the render will FAIL. Typical cause: the camera
or a red box (its pink anti-aliased X) moving near the shot in the frame before. usage: python3 tools/flash_check.py SCENE [SCENE ...]"""
import glob, json, os, shutil, subprocess, sys
import numpy as np
from PIL import Image
L = "/home/user/battle-maps/littlebighorn"
for s in sys.argv[1:]:
    f = f"/tmp/claude-0/fc_{s}.json"
    if os.path.exists(f): os.remove(f)
    subprocess.run(["python3", "/home/user/battle-maps/research/look_lock_stylew/tools/make_shots.py", f, f"{L}/scenes/{s}:0:0"], capture_output=True)
    S = json.load(open(f)); fr = sorted({q[0] for q in S}); first = [n for n in fr if not any(0 < n - m <= 2 for m in fr)]
    if not first: print(s, "no shots"); continue
    ts = sorted({k for n in first for k in (n - 2, n - 1) if k >= 0})
    out = f"/tmp/claude-0/fc_{s}"; shutil.rmtree(out, ignore_errors=True)
    subprocess.run(["hyperframes", "snapshot", ".", "--at", ",".join(f"{k / 30 + 0.001:.4f}" for k in ts), "--no-end", "-o", out], cwd=f"{L}/scenes/{s}", capture_output=True, timeout=3000)
    files = sorted(glob.glob(f"{out}/frame-*.png")); img = {k: np.asarray(Image.open(p).convert("RGB")).astype(np.int16) for k, p in zip(ts, files)}
    bad = []
    for n in first:
        if n - 2 not in img or n - 1 not in img: continue
        a, b = img[n - 1], img[n - 2]; H, W = a.shape[:2]; worst = 0
        for q in [q for q in S if q[0] == n]:
            x, y = int(q[1]), int(q[2]); y0, y1, x0, x1 = max(0, y - 90), min(H, y + 90), max(0, x - 90), min(W, x + 90)
            A, B = a[y0:y1, x0:x1], b[y0:y1, x0:x1]
            worst = max(worst, int(((A[..., 0] > 200) & (A[..., 1] > 140) & (A[..., 0] - A[..., 2] > 40) & (A.sum(2) - B.sum(2) > 90)).sum()))
        if worst > 12: bad.append((n, round(n / 30, 2), worst))
    print(s, f"{len(first)} ripple-first frames; FAIL (frame, s, px):", bad); shutil.rmtree(out, ignore_errors=True)
