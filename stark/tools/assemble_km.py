"""THE PICTURE of the film from build/edit.json: every frame composited on the film's own frame grid, cached in chunks.
usage: python3 tools/assemble_km.py [--from S --to S | --pilot] [--height 1080|480] [--final] [--no-clips] [--out FILE] [--dry]
  -> build/KM_video[_FROM-TO][_480p].mp4 (video only)     --pilot = 0-107.2 s (PILOT_TO) -> build/KM_pilot_video.mp4
  --height 480 = quick proof; default 1080 = the master (x264 crf 17, bt709).  --final refuses placeholders and short sources.
Missing sources become labelled grey cards. Chunks of 30 s in build/seg_km/ are reused while their inputs are unchanged, so a killed run resumes.
Rules built in: film frame n = round(30 x seconds); a dissolve never adds a frame; furniture (date / time slip, side key) and the chapter card
are laid over in film time; the tail pushes in 4 % on the last frame."""
import argparse, glob, hashlib, json, os, subprocess, sys, time
import cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import edit_km as ED, furniture_km as FU, overlay_km as OV, cloudpass_km as CP
K, FPS = ED.K, 30; VERSION = 6; CHUNK = 900
a = argparse.ArgumentParser(); a.add_argument("--from", dest="a", type=float, default=0); a.add_argument("--to", dest="b", type=float); a.add_argument("--pilot", action="store_true")
a.add_argument("--height", type=int, default=1080); a.add_argument("--final", action="store_true"); a.add_argument("--no-clips", action="store_true"); a.add_argument("--out"); a.add_argument("--dry", action="store_true"); a.add_argument("--edit"); a = a.parse_args()
if a.pilot: a.a, a.b = 0, float(os.environ.get("PILOT_TO", "107.2"))
H = a.height; W = H * 16 // 9; W += W % 2; THREADS = os.environ.get("THREADS", "2"); cv2.setNumThreads(int(THREADS)); SEG = f"{K}/build/seg_km"; os.makedirs(SEG, exist_ok=True)
L = ED.load(a.edit, clips=not a.no_clips); R = L["R"]; N0 = ED.fr(a.a); N1 = min(L["n"], ED.fr(a.b)) if a.b else L["n"]; FN = ED.furniture(L)
A709 = np.array([[.2126, .7152, .0722], [-.114572, -.385428, .5], [.5, -.454153, -.045847]], np.float32)
# ---------------------------------------------------------------- pixels: a frame = (Y HxW, UV H/2xW/2x2) uint8, bt709 limited
def rgb2yuv(rgb):                                                                     # rgb float 0..255
    q = rgb @ A709.T * np.float32(1 / 255); y = q[..., 0] * 219 + 16; uv = cv2.resize(q[..., 1:], (rgb.shape[1] // 2, rgb.shape[0] // 2), interpolation=cv2.INTER_AREA) * 224 + 128
    return np.clip(y + .5, 0, 255).astype(np.uint8), np.clip(uv + .5, 0, 255).astype(np.uint8)
def yuv2rgb(f):
    y = (f[0].astype(np.float32) - 16) / 219; uv = (cv2.resize(f[1], (W, H), interpolation=cv2.INTER_LINEAR).astype(np.float32) - 128) / 224; u, v = uv[..., 0], uv[..., 1]
    return np.clip(np.stack([y + 1.5748 * v, y - .187324 * u - .468124 * v, y + 1.8556 * u], -1), 0, 1) * 255
def mix(p, q, w):
    if w <= 0: return p
    if w >= 1: return q
    return tuple(cv2.addWeighted(x, 1 - w, y, w, 0) for x, y in zip(p, q))
def unpack(b):
    n = W * H; y = np.frombuffer(b, np.uint8, n).reshape(H, W); q = n // 4
    return y, np.stack([np.frombuffer(b, np.uint8, q, n).reshape(H // 2, W // 2), np.frombuffer(b, np.uint8, q, n + q).reshape(H // 2, W // 2)], -1)
def pack(f): return b"".join((np.ascontiguousarray(f[0]).tobytes(), np.ascontiguousarray(f[1][..., 0]).tobytes(), np.ascontiguousarray(f[1][..., 1]).tobytes()))
class Src:
    """frames of a source by number; sequential reading is a stream, anything else reopens; past either end the nearest frame is held (and counted)"""
    def __init__(s, S): s.S = S; s.p = None; s.pos = None; s.last = None; s.lastn = None; s.held = 0; s.cache = {}
    def _open(s, k):
        s.close(); vf = f"scale={W}:{H}:flags=lanczos+accurate_rnd+full_chroma_int+full_chroma_inp"
        if s.S.get("matrix", "bt709") == "bt601" or s.S.get("cs") in ("smpte170m", "bt470bg"): vf += ":in_color_matrix=bt601:out_color_matrix=bt709"
        s.p = subprocess.Popen(["ffmpeg", "-v", "error", "-threads", THREADS] + (["-ss", f"{(k - .5) / FPS:.5f}"] if k else []) + ["-i", s.S["path"], "-an", "-vf", vf + ",format=yuv420p", "-fps_mode", "passthrough", "-f", "rawvideo", "-"], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, bufsize=W * H * 3); s.pos = k
    def close(s):
        if s.p: s.p.kill(); s.p.stdout.close(); s.p.wait(); s.p = None
    def get(s, k):
        q = min(max(k, 0), s.S["n"] - 1); s.held += q != k
        if q == s.lastn: return s.last
        if s.S["seq"]:
            im = cv2.imread(s.S["path"] % (q + s.S.get("first", 0))); im = im if im.shape[:2] == (H, W) else cv2.resize(im, (W, H), interpolation=cv2.INTER_LANCZOS4 if im.shape[0] < H else cv2.INTER_AREA)
            s.last = rgb2yuv(im[..., ::-1].astype(np.float32))
        else:
            if s.p is None or not 0 <= q - s.pos <= 45: s._open(q)
            while s.pos <= q:
                b = s.p.stdout.read(W * H * 3 // 2)
                if len(b) < W * H * 3 // 2: raise SystemExit(f"{s.S['path']}: frame {s.pos} of {s.S['n']} does not decode (another job may be rewriting it: run the same command again, finished chunks are kept)")
                s.pos += 1
            s.last = unpack(b)
        s.lastn = q; return s.last
SRC = {}
def src(p): return SRC.setdefault((p["S"]["path"], p["i"]), Src(p["S"]))
def text_card(p, f):
    im = np.full((H, W, 3), (58, 60, 62) if p["i"] % 2 else (74, 72, 68), np.uint8); s = H / 480; c = (225, 225, 215)
    for y, t, z in ((.44, f"{p['id'].upper()}   ({p['kind']})", 1.6), (.56, "MISSING RENDER", .8), (.64, f"film {p['f0'] / 30:.2f} - {p['f1'] / 30:.2f} s", .7), (.9, f"frame {f}", .6)):
        (w, _), _ = cv2.getTextSize(t, cv2.FONT_HERSHEY_SIMPLEX, z * s, max(1, int(2 * s))); cv2.putText(im, t, ((W - w) // 2, int(H * y)), cv2.FONT_HERSHEY_SIMPLEX, z * s, c, max(1, int(2 * s)), cv2.LINE_AA)
    return rgb2yuv(im.astype(np.float32))
# ---------------------------------------------------------------- furniture: the desk kit's own pictures
grain = None
def layer(d, name):                                                                   # -> (x, y, premultiplied-free rgb float, alpha float) crop at the output size
    z = LAY.get((d, name))
    if z is None:
        im = cv2.cvtColor(cv2.imread(f"{d}/{name}.png", cv2.IMREAD_UNCHANGED), cv2.COLOR_BGRA2RGBA); al = im[..., 3]; ys, xs = np.nonzero(al)
        if not len(ys): z = LAY[(d, name)] = (); return z
        m = 1080 / H; x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; g = max(2, int(round(4 * m))) ; x0 -= x0 % 18; y0 -= y0 % 18; x1 = min(1920, x1 + -x1 % 18); y1 = min(1080, y1 + -y1 % 18)
        z = LAY[(d, name)] = (int(x0), int(y0), im[y0:y1, x0:x1].astype(np.float32))
    return z
LAY = {}
def over(fr, z, al, f, boil=True):
    """alpha over in yuv; the desk's film grain (11 % overlay blend, moving each frame) goes on the paper exactly as the kit lays it"""
    global grain
    if not z or al <= 0: return fr
    x, y, im = z; rgb = im[..., :3] / 255; h, w = rgb.shape[:2]
    if boil:
        if grain is None: grain = cv2.imread(f"{FU.PAGE}/assets/grain.png")[..., ::-1].astype(np.float32) / 255; grain = np.tile(grain, (2, 2, 1))
        gx, gy = (x + 256 - (f * 73) % 256) % 1920, (y + 256 - (f * 151) % 256) % 1080; g = grain[gy:gy + h, gx:gx + w]; o = np.where(rgb <= .5, 2 * rgb * g, 1 - 2 * (1 - rgb) * (1 - g)); rgb = rgb + (o - rgb) * .11
    A = im[..., 3] * (al / 255); pm = np.dstack([rgb * 255 * A[..., None], A]); s = H / 1080
    X, Y = x * s, y * s; ox, oy = int(X) // 2 * 2, int(Y) // 2 * 2; w2 = min(W - ox, int(np.ceil((w * s + X - ox) / 2)) * 2); h2 = min(H - oy, int(np.ceil((h * s + Y - oy) / 2)) * 2)
    if s != 1: pm = cv2.warpAffine(cv2.GaussianBlur(pm, (0, 0), .4 / s), np.float32([[s, 0, X - ox], [0, s, Y - oy]]), (w2, h2), flags=cv2.INTER_LINEAR)
    else:
        q = np.zeros((h2, w2, 4), np.float32); hh, ww = min(h2 - (y - oy), h), min(w2 - (x - ox), w); q[y - oy:y - oy + hh, x - ox:x - ox + ww] = pm[:hh, :ww]; pm = q
    A = pm[..., 3]; q = pm[..., :3] @ A709.T / 255; Yo = q[..., 0] * 219 + 16 * A; As = cv2.resize(A, (w2 // 2, h2 // 2), interpolation=cv2.INTER_AREA)[..., None]; UV = cv2.resize(q[..., 1:], (w2 // 2, h2 // 2), interpolation=cv2.INTER_AREA) * 224 + 128 * As
    yy, uv = fr[0].copy(), fr[1].copy(); r = yy[oy:oy + h2, ox:ox + w2]; r[:] = np.clip(r * (1 - A) + Yo + .5, 0, 255); r = uv[oy // 2:(oy + h2) // 2, ox // 2:(ox + w2) // 2]; r[:] = np.clip(r * (1 - As) + UV + .5, 0, 255); return yy, uv
def slip(ev, f):
    """which picture of a flipping slip is up at film frame f: ev = [[frame, text|None, 'cut'?], ...]; a change folds away over 4 frames, then in over 4, reading the new text ON its frame"""
    cur = nxt = None
    for e in ev:
        if e[0] <= f: cur = e
        elif nxt is None: nxt = e
    if nxt and nxt[1] and len(nxt) < 3 and -3 <= f - nxt[0] < 0: return nxt[1], f"in-{nxt[0] - f}"
    if nxt and nxt[1] and len(nxt) < 3 and -7 <= f - nxt[0] <= -4: return (cur[1], f"out{f - nxt[0] + 8}") if cur and cur[1] else None
    if cur and cur[1] is None and len(cur) < 3 and 0 < f - cur[0] <= 4:
        prev = [e for e in ev if e[0] < cur[0]]; return (prev[-1][1], f"out{f - cur[0]}") if prev and prev[-1][1] else None
    return (cur[1], "full") if cur and cur[1] else None
def furn_state(p, f):
    if p["kind"] not in ("stylew", "dive", "rise") and not (p["kind"] == "clip" and p.get("furniture")) and not passing(f) and not swinging(f): return []      # under a cloud pass the desk's own slip is covered: laid on again above the clouds
    out = []; s = slip(FN["dates"], f)
    if s: out.append(("date", s[0], s[1], 1.0))
    s = slip(FN["times"], f)
    if s and p["kind"] == "stylew": out.append(("time", s[0], s[1], 1.0))
    if p["kind"] == "stylew":
        for k0, k1, rows in FN["keys"]:
            r = json.dumps(rows or L["E"].get("key_rows", FU.ROWS))
            if k0 - 3 <= f < k0 and not any(q[1] == k0 for q in FN["keys"]): out.append(("key", r, f"in-{k0 - f}", 1.0))
            elif k0 <= f <= k1: out.append(("key", r, "full", 1.0))
            elif 0 < f - k1 <= 7: out.append(("key", r, f"out{f - k1}", 1.0))
    return out
DIR = {}
def prep():
    jobs = {("date", t): dict(kind="date", text=t) for _, t, *_c in FN["dates"]}; jobs.update({("time", e[1]): dict(kind="time", text=e[1]) for e in FN["times"] if e[1]})
    for k in FN["keys"]: r = k[2] or L["E"].get("key_rows", FU.ROWS); jobs[("key", json.dumps(r))] = dict(kind="key", rows=r)
    for i, c in enumerate(L["E"].get("cards", [])):
        f0 = ED.fr(ED.tm(c["from"])); t0 = f0 / FPS; un = ED.tm(c["until"]); n = ED.fr(un + max(c.get("lift", .333), .25)) - f0 + 2; c.update(f0=f0, n=n)
        jobs[("card", i)] = dict(kind="card", kicker=c["kicker"], title=c["title"], kickerT=round(ED.tm(c["kicker_at"]) - t0, 4), t=round(ED.tm(c["title_at"]) - t0, 4), darkFrom=0, until=round(un - t0, 4), lift=c.get("lift", .333), n=n)
    for k, d in zip(jobs, FU.make(list(jobs.values()))): DIR[k] = d
    for i, c in enumerate(L["E"].get("cards", [])): c["d"] = DIR[("card", i)]; c["m"] = json.load(open(c["d"] + "/card.json"))
OVL = []
def ovl(fm, f):
    for v in OVL:
        i = f - v["f0"]
        if 0 <= i < v["f1"] - v["f0"]:
            if os.path.exists(f"{v['d']}/f{i:04d}.png"): LAY.pop((v["d"], v.get("n")), None); v["n"] = f"f{i:04d}"; fm = over(fm, layer(v["d"], v["n"]), 1.0, f)
    return fm
def cards(fm, f):
    for c in L["E"].get("cards", []):
        i = f - c["f0"]
        if not 0 <= i < c["n"]: continue
        m = c["m"][i]
        if m["dark"] <= 0 and m["card"] <= 0 and m["leak"] <= 0: continue
        rgb = yuv2rgb(fm); rgb = rgb * (1 - m["dark"]) + np.float32([10, 6, 4]) * m["dark"]
        if m["card"] > 0:
            q = cv2.cvtColor(cv2.imread(f"{c['d']}/c{i:04d}.png", cv2.IMREAD_UNCHANGED), cv2.COLOR_BGRA2RGBA).astype(np.float32); q[..., :3] *= q[..., 3:] / 255
            if H != 1080: q = cv2.resize(q, (W, H), interpolation=cv2.INTER_AREA)
            rgb = rgb * (1 - q[..., 3:] / 255) + q[..., :3]
        if m["leak"] > 0:                                                               # the kit's 300 % wide light leak, slid in %, screen blend
            if "leak" not in c: c["leak"] = cv2.imread(c["d"] + "/leak.png")[..., ::-1].astype(np.float32)
            sc = H / 1080; q = cv2.warpAffine(c["leak"], np.float32([[sc, 0, (-1920 + 57.6 * m["x"]) * sc], [0, sc, 0]]), (W, H), flags=cv2.INTER_AREA if sc < 1 else cv2.INTER_LINEAR) * m["leak"]; rgb = 255 - (255 - rgb) * (255 - q) / 255
        fm = rgb2yuv(rgb)
    return fm
PASS = L["E"].get("passes", [])
for v in PASS: v["cutf"] = ED.fr(ED.tm(v["cut"])); v["w"] = CP.window(v)
passing = lambda f: next((v for v in PASS if v["w"][0] <= f < v["w"][1]), None)
# ---------------------------------------------------------------- one film frame
def furnish(fm, p, f):
    for kind, t, st, al in furn_state(p, f): fm = over(fm, layer(DIR[(kind, t)], st), al, f)
    return fm
LASTF = {}
def last_of(p):                                                                        # the held last frame of a piece, furnished, before any card
    if p["i"] not in LASTF: LASTF.clear(); LASTF[p["i"]] = raw(p, p["f1"] - 1, True)
    return LASTF[p["i"]]
def patch(fm, f):
    """edit.json "patches": a small stray thing painted out of a few frames of a render (from its surroundings), until the scene itself is rendered again"""
    for q in L["E"].get("patches", []):
        if q["frames"][0] <= f <= q["frames"][1]:
            x0, y0, x1, y1 = (int(v * H / 1080) // 2 * 2 for v in q["rect"]); m = 24 * H // 1080 * 2; X0, Y0 = max(0, x0 - m), max(0, y0 - m); rgb = np.clip(np.rint(yuv2rgb(fm)), 0, 255).astype(np.uint8); c = rgb[Y0:y1 + m, X0:x1 + m].copy(); k = np.zeros(c.shape[:2], np.uint8); k[y0 - Y0:y1 - Y0, x0 - X0:x1 - X0] = 255
            o = cv2.inpaint(c, k, 5, cv2.INPAINT_TELEA); w = cv2.GaussianBlur(cv2.dilate(k, np.ones((5, 5), np.uint8)), (0, 0), 2)[..., None] / 255.; rgb[Y0:y1 + m, X0:x1 + m] = np.rint(c * (1 - w) + o * w); g = rgb2yuv(rgb.astype(np.float32)); y, uv = fm[0].copy(), fm[1].copy(); a, b, d, e = Y0, min(H, y1 + m), X0, min(W, x1 + m); y[a:b, d:e] = g[0][a:b, d:e]; uv[a // 2:b // 2, d // 2:e // 2] = g[1][a // 2:b // 2, d // 2:e // 2]; fm = (y, uv)
    return fm
def raw(p, f, fresh=False, passes=True):
    if p["kind"] == "tail" and p.get("live"):                              # edit.json "tail_live": the last scene was rendered past the narration (--post), so the tail plays on instead of freezing
        return raw(R[p["i"] - 1], f, fresh, passes)
    if p["kind"] == "tail":
        b = last_of(R[p["i"] - 1]); u = (f - p["f0"] + 1) / (p["f1"] - p["f0"]); z = 1 + p["zoom"] * u; g = lambda im, w, h: cv2.warpAffine(im, np.float32([[z, 0, (1 - z) * (w - 1) / 2], [0, z, (1 - z) * (h - 1) / 2]]), (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
        return g(b[0], W, H), g(b[1], W // 2, H // 2)
    if p["miss"]: fm = text_card(p, f)
    elif fresh: s = Src(p["S"]); fm = s.get(ED.srcframe(p, f)); fm = tuple(x.copy() for x in fm); s.close()
    else: fm = src(p).get(ED.srcframe(p, f))
    fm = patch(fm, f)
    v = passing(f) if passes else None
    if v: fm = rgb2yuv(CP.over(v, f, yuv2rgb(fm)).astype(np.float32))
    return furnish(fm, p, f)
SW = {q["f0"]: q["swing"] for q in R if q.get("swing")}; STAND = {q["f0"] for q in R if q.get("swing_slip")}                # "swing_slip": the date slip is up on both sides of the join
def swinging(f): return any(c - n // 2 <= f < c + n // 2 and c in STAND for c, n in SW.items())
def swing(fm, f):
    """ONE fast camera swing at a join that changes the view (LOCK.md 4 "move"): the old picture leaves sideways with real motion blur, the new one comes to rest;
    they change over at the cut, on the two fastest frames. Half of the frames before the cut, half after it; nothing is re-timed."""
    for c, n in SW.items():
        if not c - n // 2 <= f < c + n // 2: continue
        i = f - (c - n // 2); u = lambda k: (k + 1) / (n + 1); d = lambda x: (-.9 * W * (2 * x) ** 2 if f < c else .9 * W * (2 * (1 - x)) ** 2); x, h = u(i), .5 / (n + 1)
        dx, bl = int(round(d(x))) // 2 * 2, int(abs(d(x + h) - d(x - h)))
        if c in STAND:                                              # the desk scene's own date slip is in its picture: painted out with the map under it; it is laid on again standing still, above the swing
            L_ = layer(DIR[("date", FN["dates"][0][1])], "full"); sc = H / 1080; y0_, y1_, x1_ = (int(v * sc) // 2 * 2 for v in (max(0, L_[1] - 12), L_[1] + L_[2].shape[0] + 12, 640)); fm = (fm[0].copy(), fm[1].copy())
            for im, s in ((fm[0], 1), (fm[1], 2)): y0, y1 = y0_ // s, y1_ // s; im[y0:y1, :x1_ // s] = im[y1:y1 + (y1 - y0), :x1_ // s][::-1]
        def g(im, s):
            im = np.roll(im, dx // s, axis=1); k = max(1, bl // s) | 1
            if k < 3: return im
            return cv2.blur(np.concatenate([im[:, -k:], im, im[:, :k]], 1), (k, 1))[:, k:-k]
        return g(fm[0], 1), g(fm[1], 2)
    return fm
def endfade(f):                                                       # edit.json "end_fade": seconds; picture (here) and music (mix_a_km.py) go out together, the last frame is black
    n = ED.fr(L["E"].get("end_fade", 0)); u = (L["n"] - 1 - f) / n if n else 1
    return 1 if u >= 1 else u * u * (3 - 2 * u)
def cloud_over(b, c):
    """edit.json "matte": "cloud": only the clouds of the dive clip, laid over the desk map that keeps falling under them (the clip's own ground is another map: it never shows)"""
    y = c[0].astype(np.float32); uv = np.abs(c[1].astype(np.float32) - 128).max(-1); n = cv2.resize(np.clip((20 - uv) / 10, 0, 1), (W, H), interpolation=cv2.INTER_LINEAR)
    a = np.clip((y - 98) / 62, 0, 1) * n; a = cv2.GaussianBlur(a * a * (3 - 2 * a), (0, 0), 1.2 * H / 1080); k = cv2.resize(a, (W // 2, H // 2), interpolation=cv2.INTER_AREA)[..., None]
    return np.rint(b[0] * (1 - a) + c[0] * a).astype(np.uint8), np.rint(b[1] * (1 - k) + c[1] * k).astype(np.uint8)
def frame(p, f):
    fm = furnish(cloud_over(raw(R[p["i"] - 1], f), raw(p, f)), p, f) if p.get("matte") == "cloud" else swing(raw(p, f), f)
    if swinging(f): fm = furnish(fm, p, f)
    i = f - p["f0"]
    if i < p["dissolve"]:
        q = R[p["i"] - 1]; g = last_of(q) if p["dissolve_from"] == "held" else raw(q, f, passes=not (passing(f) and passing(f)["dir"] == "down")); fm = mix(g, fm, (i + 1) / (p["dissolve"] + 1))
    fm = cards(ovl(fm, f), f); k = endfade(f)
    if k < 1: fm = (np.clip(16 + (fm[0].astype(np.float32) - 16) * k + .5, 0, 255).astype(np.uint8), np.clip(128 + (fm[1].astype(np.float32) - 128) * k + .5, 0, 255).astype(np.uint8))
    return fm
# ---------------------------------------------------------------- chunks
ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "17"] if H >= 720 else ["-c:v", "libx264", "-preset", "veryfast", "-crf", "26"]
def chunks():
    for p in R:
        f = p["f0"]
        while f < p["f1"]: g = min(p["f1"], f + CHUNK); yield p, max(f, N0), min(g, N1); f = g
def key(p, f0, f1):
    pr = R[p["i"] - 1] if p["i"] else None; q = lambda x: x and {k: v for k, v in x.items() if k not in ("i", "src", "miss", "at0", "nat_end", "whoosh", "paras", "from", "to", "_")}
    ev = [furn_state(p, f) for f in range(f0, f1)]; dep = f0 - p["f0"] < p["dissolve"] or p["kind"] == "tail" or bool(p.get("matte")); ca = [[c["d"], c["f0"]] for c in L["E"].get("cards", []) if c["f0"] < f1 and c["f0"] + c["n"] > f0]
    if dep: ev += [furn_state(pr, pr["f1"] - 1)] + [furn_state(pr, f) for f in range(p["f0"], p["f0"] + p["dissolve"])]
    ov = [[v['id'], v['f0'], v['sig']] for v in OVL if v['f0'] < f1 and v['f1'] > f0]
    return hashlib.md5(json.dumps([VERSION, H, ENC, f0, f1, q(p), q(pr) if dep else 0, ev, ca, sorted(DIR.values()) if any(ev) else 0] + ([ov] if ov else []) + [[CP.VER, v["dir"], v["cutf"], v.get("slow", 1), v.get("gather", 0), v.get("early", 0)] for v in PASS if v["w"][0] < f1 and v["w"][1] > f0] + [["patch", q["frames"], q["rect"]] for q in L["E"].get("patches", []) if q["frames"][0] < f1 and q["frames"][1] >= f0] + ([["end_fade", L["E"]["end_fade"]]] if L["E"].get("end_fade") and f1 > L["n"] - ED.fr(L["E"]["end_fade"]) else []) + [["swing3", c, n_, c in STAND] for c, n_ in SW.items() if c - n_ // 2 < f1 and c + n_ // 2 > f0], sort_keys=True, default=str).encode()).hexdigest()[:16]
def count(f): return int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip().split(",")[0] or 0)
def main():
    for v in ED.overlays(L["E"]):
        if v["f0"] < N1 and v["f1"] > N0: v["d"] = OV.make(v["scene"]); v["sig"] = os.path.getmtime(v["d"] + "/ok"); OVL.append(v)
    prep(); bad = []
    for p in R:
        x, y = max(p["f0"], N0), min(p["f1"], N1)
        if p["kind"] == "tail" or y <= x: continue
        if p["miss"]: bad.append(f"{p['id']}: no render"); continue
        u, v = sorted((ED.srcframe(p, x), ED.srcframe(p, y - 1)))
        if u < 0 or v > p["S"]["n"]: bad.append(f"{p['id']}: needs source frames {u}..{v} of {p['S']['n']}")         # one held frame at the very end (rounding) is allowed
    short = [b for b in bad if "needs" in b]; print(f"film frames {N0}..{N1} of {L['n']}, {W}x{H}; missing: {', '.join(b.split(':')[0] for b in bad if 'no render' in b) or 'none'}; optional clips not there: {L['missing_clips'] or 'none'}", flush=True)
    for b in short: print("WARNING short source (the last frame is held):", b, flush=True)
    st = ED.stale(L); fb = ED.fallbacks(L)
    if fb: print("NOTE drawn desk used, plate render missing:", ", ".join(fb), flush=True)
    if st: print("WARNING stale renders (the scene was rebuilt later; picture and sounds may disagree):", ", ".join(st), flush=True)
    if a.final and bad: raise SystemExit("--final: fix these first:\n  " + "\n  ".join(bad))
    if a.dry: return
    lst = []; t0 = time.time(); done = new = 0; todo = [c for c in chunks() if c[1] < c[2]]
    HP = os.environ.get("HELPER")                                                          # HELPER=0/2, 1/2 ...: a second process beside the main one: makes chunks from the end backwards into the cache, no film file
    if HP: todo = todo[::-1][int(HP[0])::int(HP[2])]; PART = f".h{os.getpid()}.part.mp4"
    else: PART = ".part.mp4"
    for p, f0, f1 in todo:
        o = f"{SEG}/{H}_{f0:06d}_{f1:06d}_{key(p, f0, f1)}.mp4"; lst.append((o, p, f0, f1)); n = f1 - f0
        if not (os.path.exists(o) and count(o) == n):
            e = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "yuv420p", "-s", f"{W}x{H}", "-r", "30", "-color_range", "tv", "-colorspace", "bt709", "-i", "-", *ENC, "-threads", THREADS, "-pix_fmt", "yuv420p", "-color_range", "tv", "-colorspace", "bt709",
                                  "-color_primaries", "bt709", "-color_trc", "bt709", "-video_track_timescale", "15360", o + PART], stdin=subprocess.PIPE)
            for f in range(f0, f1): e.stdin.write(pack(frame(p, f)))
            e.stdin.close()
            if e.wait() or count(o + PART) != n: raise SystemExit(f"chunk {o}: encoder failed")
            for x in glob.glob(f"{SEG}/{H}_{f0:06d}_{f1:06d}_*.mp4"):
                if x != o and not x.endswith(".part.mp4"): os.remove(x)
            os.replace(o + PART, o); new += 1
            for k in [k for k in SRC if k[1] < p["i"] - 1]: SRC.pop(k).close()
        done += n; print(f"  {p['id']:6s} {f0:6d}-{f1:6d}  {done}/{N1 - N0} frames  {time.time() - t0:.0f} s", flush=True)
    if HP: return
    tag = "" if (N0, N1) == (0, L["n"]) else f"_{a.a:g}-{N1 / FPS:g}"; out = a.out or ((f"{K}/build/KM_pilot_video" if a.pilot else f"{K}/build/KM_video{tag}") + ("" if H == 1080 else f"_{H}p") + ".mp4")
    ls = f"{SEG}/list_{os.getpid()}.txt"; open(ls, "w").write("".join(f"file '{o}'\nduration {(f1 - f0) / FPS:.6f}\n" for o, p, f0, f1 in lst))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", ls, "-c", "copy", "-video_track_timescale", "15360", "-movflags", "+faststart", out + ".part.mp4"], check=True); os.remove(ls)
    pts = sorted(int(x) for x in subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "packet=pts", "-of", "csv=p=0", out + ".part.mp4"], capture_output=True, text=True).stdout.replace(",", " ").split())
    steps = set(np.diff(pts)); ok = len(pts) == N1 - N0 and steps == {512}
    print(f"FRAME CHECK {'OK' if ok else 'FAILED'}: {len(pts)} frames, wanted {N1 - N0}; time steps {sorted(steps)} (512 = 1/30 s); {new} chunks made, {len(lst) - new} from the cache")
    if not ok: raise SystemExit(1)
    os.replace(out + ".part.mp4", out); print("wrote", os.path.relpath(out, K), f"{len(pts) / FPS:.3f} s")
if __name__ == "__main__": main()
