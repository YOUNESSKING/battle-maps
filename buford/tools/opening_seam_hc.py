"""HANCOCK film-local copy of the locked r22 tool (OWNER_DECISIONS r1): identical except that an ECC fit that fails (scale > 15 % off,
shear, or a shift > 120 px: frame 274-283 fits gave y-scale 1.6 / shift -440 px -> a mirrored plaque + double labels at the seam) is replaced
by the nearest later good fit, as the locked tool already does for every frame before FIT0."""
"""r22: opening_seam_r21.py with the first frame as an argument (r22 re-renders the dive from 180: the unit boxes hidden under the cloud and the white-out, the date plaque tracked onto r15's plate). r21 opening seam (critics on r20: (a) a framing jump at ~8.25 s, (b) the date plate vanished for ~0.3 s).
(a) The dive frames are warped onto the 2D scene's framing (per-frame ECC affine fit dive -> scene for frames >= FIT0, before that the fit of
    FIT0 held), eased in over 7.0-8.4 s (r20: 8.0-8.4 s; its ~30 px correction in 0.33 s reversed the camera's vertical motion).
(b) The scene's plate (its HUD pixels, the plate box from the scene frame at 8.6 s, feathered 3 px) is laid over the dive frames with alpha
    rising over 8.0-8.3 s while the dive page fades its own plaque over the same 8.0-8.3 s: a plate is on screen the whole time.
Then the 8.4-8.6 crossfade (frames 252-257: weight of the scene = (f - 251) / 7). Scene frames = the new hook-a render (SCENE_FRAMES/fNNNN.png
or an mp4 whose frame 0 = share frame S0). Writes OUTDIR/fNNNN.png for 210..257.
usage: python3 opening_seam_r22.py DIVE_FRAMES_DIR SCENE.mp4 S0 OUTDIR [F0=180]
LOOK LOCK v2 (dive block): env DIVE_SW = the film's swap time (default 7.0 = r22); every frame number / window below moves with it."""
import os, subprocess, sys, cv2, numpy as np
DT = float(os.environ.get("DIVE_SW", "7.0")) - 7.0; SH = round(DT * 30)   # lock v2: shift of the whole seam with the film's SW
DV, SC, S0, OUT = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]; os.makedirs(OUT, exist_ok=True); F0, F1, FIT0 = (int(sys.argv[5]) if len(sys.argv) > 5 else 180 + SH), 257 + SH, 244 + SH   # fits before ~8.1 s are unreliable (the dive is still far from the 2D framing)
def scene(i):
    a = ["ffmpeg", "-v", "error", "-i", SC, "-vf", f"select=eq(n\\,{i - S0})", "-vsync", "0", "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"]
    return np.frombuffer(subprocess.run(a, capture_output=True).stdout, np.uint8).reshape(1080, 1920, 3)
ss = lambda a, b, x: (lambda k: k * k * (3 - 2 * k))(min(1, max(0, (x - a) / (b - a))))
g = lambda im: cv2.GaussianBlur(cv2.cvtColor(cv2.resize(im, (480, 270), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY), (0, 0), 2).astype(np.float32)
mask = np.full((270, 480), 255, np.uint8); mask[:45, :120] = 0
dive = lambda f: cv2.resize(cv2.imread(f"{DV}/f{f:04d}.jpg"), (1920, 1080), interpolation=cv2.INTER_LANCZOS4)
# the scene's plate: the cream box top-left of the frame at 8.6 s
ref = scene(258 + SH); b, gch, r = [ref[..., k].astype(int) for k in range(3)]; pm = (r > 195) & (gch > 185) & (b > 150); pm[300:] = False; pm[:, 500:] = False
n_, lab, st, _ = cv2.connectedComponentsWithStats(pm.astype(np.uint8), 8); pm = lab == (1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])))   # hc: the plaque only (r2: the cream 'Gettysburg' label sat inside the search box)
ys, xs = np.nonzero(pm); y0, y1, x0, x1 = ys.min() - 3, ys.max() + 4, xs.min() - 3, xs.max() + 4
PA = np.zeros((1080, 1920), np.float32); PA[y0:y1, x0:x1] = 1; PA = cv2.GaussianBlur(PA, (0, 0), 1.5); print("plate box", x0, y0, x1, y1)
fits = {}
for f in range(FIT0, F1 + 1):
    M = np.eye(2, 3, dtype=np.float32)
    _, M = cv2.findTransformECC(g(scene(f)), g(dive(f)), M, cv2.MOTION_AFFINE, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 200, 1e-6), mask, 5); M[:, 2] *= 4; fits[f] = M
bad = lambda M: abs(M[0, 0] - 1) > 0.15 or abs(M[1, 1] - 1) > 0.15 or abs(M[0, 1]) > 0.1 or abs(M[1, 0]) > 0.1 or abs(M[0, 2]) > 120 or abs(M[1, 2]) > 120
if os.environ.get("BF_IDENT"): fits = {f: np.eye(2, 3, dtype=np.float32) for f in fits}; print("bf: identity warp (matches plate_track)")   # bf r1: plate_track fell back to identity; the seam must use the same warp or the plaque doubles
if bad(fits[F1]):   # bf (Buford r1): the last fit was never checked; a bad F1 poisoned every rejected frame (shift -454,-409 -> mirrored edges)
    good = [f for f in range(F1, FIT0 - 1, -1) if not bad(fits[f])]
    fits[F1] = fits[good[0]] if good else np.eye(2, 3, dtype=np.float32); print("bf: fit", F1, "rejected, using", good[0] if good else "identity")
for f in range(F1 - 1, FIT0 - 1, -1):
    if bad(fits[f]): print("hc: fit", f, "rejected, using", f + 1); fits[f] = fits[f + 1]
# bf full r2 (critic A #1): even with the plate cut, the 3D and 2D maps sit ~5-12 px apart around the town (a perspective difference the
# affine fit cannot take: 'Gettysburg', the town and the roads doubled through the SW+1.4..+1.63 crossfade). BF_FLOW_ALIGN (default on): one
# smooth optical-flow field (DIS, median of the crossfade frames, confidence-weighted on the scene's edges, limited to the town / label / road
# region in the lower right, |v| <= 14 px) bends the dive onto the 2D map, eased in over SW+0.8..+1.4, so the crossfade dissolves aligned art.
FL = None
if os.environ.get("BF_FLOW_ALIGN", "1") == "1":
    gh = lambda im: cv2.cvtColor(cv2.resize(im, (960, 540), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    wd = lambda f: cv2.warpAffine(dive(f), fits[max(f, FIT0)], (1920, 1080), flags=cv2.INTER_LANCZOS4 | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REFLECT)
    dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); fl = [dis.calc(gh(scene(f)), gh(wd(f)), None) for f in range(250 + SH, F1 + 1)]
    Fm = np.median(np.stack(fl), 0); s2 = gh(scene(254 + SH)).astype(np.float32)
    wt = np.clip(cv2.GaussianBlur(np.hypot(cv2.Sobel(s2, cv2.CV_32F, 1, 0), cv2.Sobel(s2, cv2.CV_32F, 0, 1)), (0, 0), 2) / 40, 0, 1) * (np.hypot(Fm[..., 0], Fm[..., 1]) < 12)
    RG = np.zeros((540, 960), np.float32); RG[200:540, 420:960] = 1; RG = cv2.GaussianBlur(RG, (0, 0), 40); wt = wt * RG
    bw = cv2.GaussianBlur(wt, (0, 0), 15); Fs = np.dstack([cv2.GaussianBlur(Fm[..., k] * wt, (0, 0), 15) / (bw + 1e-3) for k in range(2)])
    Fs = Fs * (np.clip(bw * 20, 0, 1) * RG)[..., None]; mg = np.hypot(Fs[..., 0], Fs[..., 1]); Fs = Fs * np.minimum(1, 7 / (mg + 1e-6))[..., None]   # 7 half-res px = 14 px
    FL = cv2.resize(Fs, (1920, 1080)).astype(np.float32) * 2; YY, XX = np.mgrid[0:1080, 0:1920].astype(np.float32)
    print("bf: flow align on, |v| p99 %.1f px" % np.percentile(np.hypot(FL[..., 0], FL[..., 1]), 99))
for f in range(F0, F1 + 1):
    t = f / 30; d = dive(f); M = fits[max(f, FIT0)]; w = ss(7.0 + DT, 8.4 + DT, t); Mw = (1 - w) * np.eye(2, 3, dtype=np.float32) + w * M
    out = cv2.warpAffine(d, Mw, (1920, 1080), flags=cv2.INTER_LANCZOS4 | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REFLECT)
    if FL is not None and (wf := ss(7.8 + DT, 8.4 + DT, t)) > 0:
        out = cv2.remap(out, XX + wf * FL[..., 0], YY + wf * FL[..., 1], cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REFLECT)
    out = out.astype(float)
    r = scene(f) if f >= 240 + SH else None
    if r is not None:   # the scene's plate dissolves in (r22: over SW+1.0..+1.3)
        # bf full r1 (critic A #1): the tracked dive plate and the 2D plate share the box but not the text position ('1863' doubled ~20 px for
        # ~3 frames in the dissolve) -> BF_PLATE_CUT (default on): the 2D plate replaces the dive plate on ONE frame (SW+1.0, the dissolve's start)
        pa = PA * ((1.0 if t >= 8.0 + DT - 1e-6 else 0.0) if os.environ.get('BF_PLATE_CUT', '1') == '1' else ss(8.0 + DT, 8.3 + DT, t))
        out = out * (1 - pa[..., None]) + r.astype(float) * pa[..., None]
    if f >= 252 + SH: a = (f - 251 - SH) / 7; out = (1 - a) * out + a * r.astype(float)
    cv2.imwrite(f"{OUT}/f{f:04d}.png", np.clip(out, 0, 255).astype(np.uint8))
    print(f, f"w {w:.2f} shift ({Mw[0, 2]:+.1f},{Mw[1, 2]:+.1f})")
