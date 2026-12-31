"""CLOUD PASSES: real cloud of our own dive page (build/dive/clean), lifted off its ground with a matte and laid over the film's own pictures, so a dive or a
rise goes through textured cloud and the clouds part over the REAL next picture. The page's blank white core (its frames 219-238) is never used.
edit.json "passes": {"id", "cut": film time of the base's hard cut (hidden under full cloud), "dir": "down" (map -> battle) | "up" (battle -> map)}.
  down: the piece before the cut is the dive itself and ends on page frame 218 (full cloud); after it the big cloud flies past and the clouds part over the battle.
  "slow" (down): 1.7 = the clouds take 1.7x as long to part.   "gather" (down): the desk piece before the cut is not a dive: clouds gather over it for 10 frames first.
  up:   clouds gather over the battle (page 259 -> 239), the big cloud closes, and opens again over the desk picture (page 218 -> 207).
Everything is a function of the film frame. usage: python3 tools/cloudpass_km.py   -> a sheet of the lifted clouds (scratch check)"""
import os
import cv2, numpy as np
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VER = 7; FULL = 218
#  recipe rows: (film frame - cut, [(page frame, zoom, opacity, solid?), ...])  bottom layer first
def down(slow=1): return [(k, [(239 + 1.35 * i, 1 + .30 * (1 - min(1, i / 11)) ** 2, 1, 0)] + ([(FULL, 1.10 * 1.16 ** i, float(np.interp(i, (0, 1, 2, 3, 4), (.94, .72, .42, .16, .0))), 1)] if i < 4 else [])) for k in range(0, int(round(15 * slow))) for i in [k / slow]]
UP = [(-10 + i, [(259 - 2.5 * i, 1 + .02 * i, 1, 0)] + ([(FULL, 1.42 - .11 * (i - 6), (.22, .5, .78, .95)[i - 6], 1)] if i >= 6 else [])) for i in range(0, 10)] + \
     [(0, [(FULL, 1.03, 1, 1)])] + [(i, [(FULL - 1.35 * i, 1, 1, 0)]) for i in range(1, 9)]
def up_early(n):
    """"early" (up): the clouds gather and close under a dark chapter card, n frames sooner, and the closed cloud keeps coming nearer until the cut: the battle never shows again when the card lifts"""
    N = 10 + n; o = []
    for j in range(N):
        i = j * .8; L = [(259 - 2.5 * i, 1 + .02 * i, 1, 0)] if i < 10 else []
        if i >= 5: L.append((FULL, 1.42 - .39 * (j - 6) / (N - 6), float(np.interp(i, (5, 6, 7, 8, 9), (.22, .5, .78, .95, 1))), 1))
        o.append((j - N, L))
    return o + UP[10:]
rows = lambda p: (up_early(p["early"]) if p.get("early") else UP) if p["dir"] == "up" else (UP[:10] if p.get("gather") else []) + down(p.get("slow", 1))   # "gather" (down): no dive clip before the cut, so the clouds close over the desk first (Stark dive2)
def window(p): r = rows(p); return p["cutf"] + r[0][0], p["cutf"] + r[-1][0] + 1
_c = {}
def page(n):
    if n not in _c:
        if len(_c) > 6: _c.pop(next(iter(_c)))
        _c[n] = cv2.imread(f"{K}/build/dive/clean/f{n:04d}.jpg")[..., ::-1].astype(np.float32)
    return _c[n]
def matte(im):
    """cloud = bright and neutral or bluish; ground = green / fawn; rivers are bright too, but thin: anything thinner than the opening is dropped"""
    r, g, b = im[..., 0], im[..., 1], im[..., 2]; k = b - 1.1 * np.maximum(np.maximum(r, g) - b, 0); a = np.clip((k - 74) / 86, 0, 1)
    e = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n)); core = cv2.dilate(cv2.GaussianBlur(cv2.morphologyEx(a, cv2.MORPH_OPEN, e(15)), (0, 0), 2), e(21)); a = np.minimum(a, np.clip(core * 1.25, 0, 1)); a = a * a * (3 - 2 * a) * .35 + a * .65
    return cv2.GaussianBlur(a, (0, 0), .8)
def cloud(n):
    """(rgb unmixed from the ground, alpha) of a fractional page frame: the nearer frame (the page moves too fast to blend two)"""
    im = page(int(round(n))); a = matte(im); G = np.float32([84, 88, 50]); A = a[..., None]; c = np.clip((im - (1 - A) * G) / np.maximum(A, .2), 0, 255); w = np.clip((a - .15) / .5, 0, 1)[..., None]
    lum = cv2.GaussianBlur(im.mean(-1), (0, 0), 9)[..., None]; return c * w + (1 - w) * np.clip(lum * .5 + 100, 150, 215) * np.float32([.985, 1, 1.02]), a
_t = {}
def breakup(n, op):
    """the full cloud thins by its own billows, the dark hollows first: holes with soft edges, never an even veil (op 1 = closed)"""
    if n not in _t: L = page(n).mean(-1); b = lambda q: cv2.GaussianBlur(L, (0, 0), q); T = np.abs(b(2) - b(9)); g = b(14) - .55 * b(150) + 1.6 * (b(3) - b(14)) + 1.2 * cv2.GaussianBlur(T, (0, 0), 3); _t[n] = (np.argsort(np.argsort(g.ravel())) / g.size).reshape(g.shape).astype(np.float32)
    a = np.clip((_t[n] - (1 - op) * 1.4 + .4) / .4, 0, 1); return a * a * (3 - 2 * a)
def layer(n, z, W, H, solid):
    if solid: rgb = page(int(n)) * .975; a = breakup(int(n), solid)
    else: rgb, a = cloud(n)
    h, w = a.shape; s = W / w * z; M = np.float32([[s, 0, (W - s * w) / 2], [0, s, (H - s * h) / 2]]); f = lambda x: cv2.warpAffine(x, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); return f(rgb), np.clip(f(a), 0, 1)
def over(p, f, rgb):
    """rgb float HxWx3 (0..255) of the base picture at film frame f -> with the clouds of pass p"""
    row = next((r for r in rows(p) if r[0] == f - p["cutf"]), None)
    if row is None: return rgb
    H, W = rgb.shape[:2]
    for n, z, op, solid in row[1]:
        c, a = layer(n, z, W, H, solid and op); a = a if solid else a * op
        if not solid: s = W / 1920; sh = cv2.GaussianBlur(cv2.warpAffine(a, np.float32([[1, 0, 26 * s], [0, 1, 40 * s]]), (W, H)), (0, 0), 16 * s); rgb = rgb * (1 - .30 * sh * (1 - a))[..., None]      # the clouds' shadow on the ground
        rgb = rgb * (1 - a[..., None]) + c * a[..., None]
    return np.clip(rgb, 0, 255)
