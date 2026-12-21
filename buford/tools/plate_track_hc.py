"""HANCOCK film-local copy of the locked r22 tool (OWNER_DECISIONS r1): identical except that an ECC fit that fails (scale > 15 % off,
shear, or a shift > 120 px: frame 274-283 fits gave y-scale 1.6 / shift -440 px -> a mirrored plaque + double labels at the seam) is replaced
by the nearest later good fit, as the locked tool already does for every frame before FIT0."""
"""r22 plate hand-off (critics A + B on r21: the dive's small "1780" plaque dissolves over r15's larger plate at another place: two plates for
~5 frames). The dive page moves / scales its date plaque so that, AFTER opening_seam_r21.py's warp, it sits exactly on r15's plate box:
  P(t)  = the plate box in the share: the dive's own box D (measured on frame F0) eased onto r15's box B (scene frame 258) over 7.3-7.95 s
  Q     = Mw . P, with Mw = the seam tool's per-frame warp (output -> dive coordinates: ECC fit from frame 244 on, eased in over 7.0-8.4 s)
  track[f] = [Dx0, Dy0, sx, sy, Qx0, Qy0] (1920 coordinates = the overlay's), read by the dive page (window.PLQT, frames18.mjs PLQ=file)
usage: python3 plate_track_r22.py DIVE_FRAMES_DIR SCENE.mp4 S0 OUT.json   (dive frames = a pass without the track; the plate is masked out of the fit)
LOOK LOCK v2 (dive block): env DIVE_SW = the film's swap time (default 7.0 = r22); every frame number / window moves with it."""
import json, os, subprocess, sys, cv2, numpy as np
DT = float(os.environ.get("DIVE_SW", "7.0")) - 7.0; SH = round(DT * 30)   # lock v2: shift with the film's SW
DV, SC, S0, OUT = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]; F0, F1, FIT0 = 219 + SH, 257 + SH, 244 + SH
def scene(i):
    a = ["ffmpeg", "-v", "error", "-i", SC, "-vf", f"select=eq(n\\,{i - S0})", "-vsync", "0", "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"]
    return np.frombuffer(subprocess.run(a, capture_output=True).stdout, np.uint8).reshape(1080, 1920, 3)
ss = lambda a, b, x: (lambda k: k * k * (3 - 2 * k))(min(1, max(0, (x - a) / (b - a))))
g = lambda im: cv2.GaussianBlur(cv2.cvtColor(cv2.resize(im, (480, 270), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY), (0, 0), 2).astype(np.float32)
mask = np.full((270, 480), 255, np.uint8); mask[:45, :120] = 0
dive = lambda f: cv2.resize(cv2.imread(f"{DV}/f{f:04d}.jpg"), (1920, 1080), interpolation=cv2.INTER_LANCZOS4)
def pbox(im):
    b, gch, r = [im[..., k].astype(int) for k in range(3)]; pm = (r > 195) & (gch > 185) & (b > 150); pm[300:] = False; pm[:, 500:] = False
    n, lb = cv2.connectedComponents(pm.astype(np.uint8)); ok = []
    for i in range(1, n):
        ys, xs = np.nonzero(lb == i)
        if 120 < xs.max() - xs.min() < 420 and 30 < ys.max() - ys.min() < 120: ok.append(((lb == i).sum(), i))   # plate-shaped only (not a cloud)
    ys, xs = np.nonzero(lb == max(ok)[1])
    return np.array([xs.min(), ys.min(), xs.max() + 1, ys.max() + 1], float)
D, B = pbox(dive(236 + SH)), pbox(scene(258 + SH))   # the dive plaque is fixed on screen: measured on frame 236 (clear of clouds, before its 8.0 s fade)
print("dive plate", D, D[2] - D[0], D[3] - D[1], "| r15 plate", B, B[2] - B[0], B[3] - B[1])
fits = {}
for f in range(FIT0, F1 + 1):
    M = np.eye(2, 3, dtype=np.float32)
    _, M = cv2.findTransformECC(g(scene(f)), g(dive(f)), M, cv2.MOTION_AFFINE, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 200, 1e-6), mask, 5); M[:, 2] *= 4; fits[f] = M
bad = lambda M: abs(M[0, 0] - 1) > 0.15 or abs(M[1, 1] - 1) > 0.15 or abs(M[0, 1]) > 0.1 or abs(M[1, 0]) > 0.1 or abs(M[0, 2]) > 120 or abs(M[1, 2]) > 120
if bad(fits[F1]):   # bf (Buford r1): the last fit was never checked; a bad F1 poisoned every rejected frame (plaque pushed off screen)
    good = [f for f in range(F1, FIT0 - 1, -1) if not bad(fits[f])]
    fits[F1] = fits[good[0]] if good else np.eye(2, 3, dtype=np.float32); print("bf: fit", F1, "rejected, using", good[0] if good else "identity")
for f in range(F1 - 1, FIT0 - 1, -1):
    if bad(fits[f]): print("hc: fit", f, "rejected, using", f + 1); fits[f] = fits[f + 1]
tr = {}
for f in range(F0, F1 + 1):
    t = f / 30; w = ss(7.0 + DT, 8.4 + DT, t); Mw = (1 - w) * np.eye(2, 3) + w * fits[max(f, FIT0)]; k = ss(7.3 + DT, 7.95 + DT, t); P = (1 - k) * D + k * B
    q0 = Mw @ [P[0], P[1], 1]; q1 = Mw @ [P[2], P[3], 1]
    tr[f] = [D[0], D[1], (q1[0] - q0[0]) / (D[2] - D[0]), (q1[1] - q0[1]) / (D[3] - D[1]), q0[0], q0[1]]
json.dump({k: [round(float(x), 3) for x in v] for k, v in tr.items()}, open(OUT, "w")); print(F0, tr[F0], "|", F1, tr[F1])
