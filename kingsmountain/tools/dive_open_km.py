"""Kings Mountain (Battle 30): the opening from the dive to the cut to s2, in FILM frames 0..628 (0-20.97 s; the cut to s2 is
frame 629); only 480.. is meant to be seen, frames before 390 are the clean dive held on its wide frame (tools/assemble_km.py counts film frames from 0).
  1. dive frames = build/dive/clean/fNNNN.jpg, the locked dive page rendered by the locked frames18.mjs from films/kingsmountain_clean.json (sw 7.5).
     films/kingsmountain.json is the same dive with sw 18.5: its frame n = clean frame n - 330 (same clip time; nothing in the page depends on anything else).
  2. pins: the art and places of films/kingsmountain.json at the 2h size (81 x 54 px), laid over with the page's own projection + cloud dimming
     (build/dive/homog.json from tools/dive_track_km.mjs); the blue ring closes in on the ridge between CLOSE[0] and CLOSE[1]; all out before the swap.
  3. the locked seam's timing (LOCK.md 3: warp eased in over SW .. SW+1.4, crossfade frames 252..257 + SH) onto s1; no plate step: this film's date slip is laid
     over in assembly and the page draws no plaque. A fit that fails is the identity, as tools/opening_seam_hc.py (landKey already matches).
usage: python3 tools/dive_open_km.py [--clean]   -> renders_v5/s1_open.mp4; with --clean -> build/dive_clean.mp4"""
import json, os, subprocess, sys, cv2, numpy as np
SW, SHIFT, F0, SH = 18.5, 330, 0, 345; CLEAN = "build/dive/clean"; CLOSE = (17.0, 18.15); SCENE = "renders_v5/s1.mp4"; OUT = "renders_v5/s1_open.mp4"
ss = lambda a, b, x: (lambda k: k * k * (3 - 2 * k))(min(1, max(0, (x - a) / (b - a))))
def enc(path, crf="14", tag=()): return subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "1920x1080", "-r", "30", "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", crf, "-pix_fmt", "yuv420p", *tag, path], stdin=subprocess.PIPE)
clean = lambda n: cv2.resize(cv2.imread(f"{CLEAN}/f{n:04d}.jpg"), (1920, 1080), interpolation=cv2.INTER_LANCZOS4)
if "--clean" in sys.argv:
    e = enc("build/dive_clean.mp4", tag=("-vf", "scale=out_color_matrix=bt709:out_range=tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"))   # tagged bt709: tools/assemble_km.py reads it as such
    for n in range(291): e.stdin.write(clean(n).tobytes())
    e.stdin.close(); e.wait(); print("build/dive_clean.mp4 291 frames"); sys.exit()
FILM = json.load(open("dive/films/kingsmountain.json")); HG = json.load(open("build/dive/homog.json")); T = np.array(FILM["target"]); GRID = np.array([q["p"] for q in json.load(open("dive/films/km_track.json"))["pins"]], float)
ART = {p["src"]: cv2.imread("dive/" + p["src"], cv2.IMREAD_UNCHANGED) for p in FILM["pins"]}
def pins(im, f):
    t = f / 30; h = HG.get(str(f - SHIFT))
    if t >= SW - 0.2 or not h: return im
    H = np.array(h["H"]); out_k = 1 - ss(SW - 0.4, SW - 0.2, t)
    def dim(q):                                                     # the page's own cloud dimming at the calibration point nearest to the pin
        op = h["ops"][int(np.argmin(np.linalg.norm(GRID - q, axis=1)))]; return op * out_k * (1 - ss(0.04, 0.5, 1 - op) if t > SW - 1.0 else 1)
    c = cv2.perspectiveTransform(np.array([[T, T + [1, 0], T + [0, 1]]], float), H)[0]; sc = np.linalg.norm(c[1] - c[0]);
    r = 1 + 1.15 * (1 - ss(*CLOSE, t)); out = im.astype(np.float32); items = []
    for p in FILM["pins"]:
        u = np.array(p["p"]) - T; blue = "blue" in p["src"]; q = T + u * SPREAD(sc) * (r if blue else 1); x, y = cv2.perspectiveTransform(np.array([[q]], float), H)[0][0]; items.append((y, x, p["src"], dim(q)))
    for y, x, src, op in sorted(items):
        if op < 0.004: continue
        a = ART[src]; w, hh = 81, 54; L = cv2.warpAffine(cv2.resize(a, (w, hh), interpolation=cv2.INTER_AREA), np.float32([[1, 0, x - w / 2], [0, 1, y - hh / 2]]), (1920, 1080), flags=cv2.INTER_LINEAR).astype(np.float32)
        al = L[..., 3:] / 255 * op; sh = cv2.GaussianBlur(np.roll(al[..., 0], 5, 0), (0, 0), 4)[..., None] * 0.55; out = out * (1 - sh); out = out * (1 - al) + L[..., :3] * al
    return np.clip(out, 0, 255).astype(np.uint8)
SPREAD = lambda sc: 104.0 / sc    # neighbours stand 104 screen px apart whatever the height (the json's places are in units of 1 map px)
if __name__ == "__main__":
    F1 = 257 + SH; FIT0 = 244 + SH; e = enc(OUT); S = {}; n = 0
    # read through ffmpeg (it honours the render's bt709 tag; cv2.VideoCapture does not: the 2D frames came out in other reds than the dive's); the output is untagged bt601
    rd = subprocess.Popen(["ffmpeg", "-v", "error", "-i", SCENE, "-vf", "scale=out_range=pc,format=bgr24", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    while True:
        b = rd.stdout.read(1920 * 1080 * 3)
        if len(b) < 1920 * 1080 * 3: break
        if n + 30 >= FIT0: S[n + 30] = np.frombuffer(b, np.uint8).reshape(1080, 1920, 3).copy()      # scene s1 starts at film 1.0 s = frame 30
        n += 1
    print("s1 frames", n, "-> film", 30, "..", 29 + n)
    g = lambda im: cv2.GaussianBlur(cv2.cvtColor(cv2.resize(im, (480, 270), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY), (0, 0), 2).astype(np.float32)
    mask = np.full((270, 480), 255, np.uint8); mask[70:255, 120:360] = 0   # the ring and the carved name are only in the 2D scene
    fits = {}
    for f in range(FIT0, F1 + 1):
        M = np.eye(2, 3, dtype=np.float32)
        try: _, M = cv2.findTransformECC(g(S[f]), g(clean(f - SHIFT)), M, cv2.MOTION_AFFINE, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 200, 1e-6), mask, 5); M[:, 2] *= 4
        except cv2.error: M = np.eye(2, 3, dtype=np.float32); print("fit", f, "failed")
        if abs(M[0, 0] - 1) > .15 or abs(M[1, 1] - 1) > .15 or abs(M[0, 1]) > .1 or abs(M[1, 0]) > .1 or abs(M[:, 2]).max() > 120: print("fit", f, "rejected -> identity"); M = np.eye(2, 3, dtype=np.float32)
        fits[f] = M
    print("fits", {f: [round(float(v), 3) for v in M.ravel()] for f, M in fits.items() if f % 6 == 0 or f == F1})
    for f in range(F0, 629):
        if f > F1: out = S[f]
        else:
            if f <= 390: last = locals().get("last"); last = pins(clean(60), 390) if last is None else last; e.stdin.write(last.tobytes()); continue
            d = pins(clean(f - SHIFT), f); w = ss(SW, SW + 1.4, f / 30); out = d
            if w > 0: Mw = (1 - w) * np.eye(2, 3, dtype=np.float32) + w * fits[max(f, FIT0)]; out = cv2.warpAffine(d, Mw, (1920, 1080), flags=cv2.INTER_LANCZOS4 | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REFLECT)
            if f >= 252 + SH: a = (f - 251 - SH) / 7; out = np.clip((1 - a) * out.astype(float) + a * S[f].astype(float), 0, 255).astype(np.uint8)
        e.stdin.write(np.ascontiguousarray(out).tobytes())
    e.stdin.close(); e.wait(); print(OUT, 629 - F0, "frames")
