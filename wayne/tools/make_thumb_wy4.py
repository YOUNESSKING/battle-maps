"""Wayne #24 thumbnails v4 = v3 + round-2 polish (B: matte eroded 3 px + edge colour decontaminated (tools/recut_wayne_oil_v4.py), Stony Point dot on the Hudson; A: no MIDNIGHT tag, deeper unit shadows, north boxes on the shore).
v3 = v2 fixed per THUMB_V2_INDEP_CRITIC1/2 (true caption "HE TOOK IT IN 30 MINUTES", A sepia portrait + point/marsh geography + midnight grade + smaller shadowed units,
B plain navy + hard-matte re-cut + bigger seal/arrow/slip group). Builder of v2 (owner 2026-12-31: "these look cheap ... create our usual ... portrait ... use vidIQ to create the background").
Copied from kingsmountain/tools/make_thumb_km.py (our usual: big portrait on a red disc with a gold rim, background beside it, navy/red unit
blocks + ONE red route arrow, caption in cream Anton boxes with one red word, small dark line; B = navy Grand Maneuver variant, same words).
Changed: inputs, positions, labels. Background A = AI-made vidIQ painting (youtube/thumb_v2/bg_vidiq_c2_aerial.jpg, no people/text/flags).
Portrait = Charles Willson Peale, Anthony Wayne, oil c.1783 (PD), cut-out youtube/thumb/wayne_oil_cut.png (tools/cut_wayne_oil_wy.py); tone only.
Drawn at 2x (2560x1440) and reduced. v4 usage (from wayne/): python3 tools/make_thumb_wy4.py A B sheet (-> _v4 files); v3 usage was tools/make_thumb_wy3.py A B sheet -> youtube/thumb_A_v3.jpg, thumb_B_v3.jpg (plain navy), thumbs_sheet_v4.jpg (+ _2560x1440)"""
import math, sys, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
K = 2; W, H = 1280 * K, 720 * K; AN = "tools/Anton-Regular.ttf"; CIN = "tools/cinzel-600.ttf"; ARC = "assets/media/archive/"
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32) / K
CREAM, INK, CRED, GOLD = (244, 236, 216), (18, 14, 12), (200, 20, 18), (196, 152, 64)
VERM, NAVY, EDGE = (0xd4, 0x47, 0x2f), (0x1e, 0x3f, 0x94), (0xf6, 0xee, 0xda)
def font(p, s): return ImageFont.truetype(p, int(round(s * K)))
def blank(c=(0, 0, 0, 0)): return Image.new("RGBA", (W, H), c)
def blur(im, r): return im.filter(ImageFilter.GaussianBlur(r * K))
def over(a, b): return Image.alpha_composite(a, b)
def arr(im): return np.asarray(im).astype(np.float32) / 255
def img(a): return Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))
def P(pts): return [(x * K, y * K) for x, y in pts]
def smooth(lo, hi, v): t = np.clip((v - lo) / (hi - lo), 0, 1); return t * t * (3 - 2 * t)
def catmull(Q, n=24, closed=False):
    Q = [np.array(q, float) for q in Q]; Q = [Q[-1]] + Q + Q[:2] if closed else [Q[0]] + Q + [Q[-1]]; out = []
    for i in range(1, len(Q) - 2):
        p0, p1, p2, p3 = Q[i - 1:i + 3]
        for t in np.linspace(0, 1, n, endpoint=False): out.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    if not closed: out.append(Q[-2])
    return np.array(out)
def region(shape, polys, feather, curve=True):
    m = np.zeros(shape, np.uint8)
    for q in polys: cv2.fillPoly(m, [np.round(catmull(q, 12, True) if curve else np.array(q)).astype(np.int32)], 255)
    return cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), feather)
def ramp(l, stops):
    xs = [s[0] for s in stops]; return np.stack([np.interp(l, xs, [s[1][c] / 255 for s in stops]) for c in range(3)], -1)
def sepia(l, a, sh):
    """warm high-contrast sepia, the Geronimo / Little Bighorn treatment: tone only"""
    lo = cv2.GaussianBlur(l, (0, 0), 45); v = np.clip(.50 + (l - .5) * 1.10 + (lo - .55) * .30, 0, 1)                    # the painting's broad light and shade is lifted, not its texture
    tone = lambda *y: np.interp(v, (0, .25, .5, .75, 1), y); return np.dstack([tone(.035, .25, .52, .78, .93), tone(.024, .175, .395, .645, .835), tone(.020, .108, .255, .455, .655), a])
def place(port, face_h, cx, top):
    """scale so that hairline-to-chin = face_h; hairline at y = top, face centre at x = cx"""
    a, q = port; f = face_h * K / (q["chin"] - q["top"]); M = np.float32([[f, 0, cx * K - q["cx"] * f], [0, f, top * K - q["top"] * f]])
    pre = a.copy(); pre[..., :3] *= pre[..., 3:]; o = cv2.warpAffine(pre.astype(np.float32), M, (W, H), flags=cv2.INTER_AREA if f < 1 else cv2.INTER_CUBIC, borderValue=(0, 0, 0, 0))
    al = np.clip(o[..., 3:], 0, 1); o[..., :3] = o[..., :3] / np.maximum(al, 1e-3); o[..., 3:] = al; return np.clip(o, 0, 1), f
# ================= shared drawing =================
def ubox(im, c, col, w, h, ang=0):
    B = int(max(w, h) * 2 * K); S = 3; lay = Image.new("RGBA", (B * S, B * S)); d = ImageDraw.Draw(lay); m = B * S / 2; hw, hh = w * K * S / 2, h * K * S / 2
    d.rectangle([m - hw, m - hh, m + hw, m + hh], fill=col + (255,)); e = int(3.2 * K * S)
    d.line([m - hw, m - hh, m + hw, m + hh], fill=EDGE + (255,), width=int(2.6 * K * S)); d.line([m - hw, m + hh, m + hw, m - hh], fill=EDGE + (255,), width=int(2.6 * K * S)); d.rectangle([m - hw, m - hh, m + hw, m + hh], outline=EDGE + (255,), width=e)
    lay = lay.rotate(ang, resample=Image.BICUBIC).resize((B, B), Image.LANCZOS); sh = Image.new("RGBA", (B, B)); sh.putalpha(lay.split()[3].point(lambda v: int(v * .95)))
    x, y = int(c[0] * K - B / 2), int(c[1] * K - B / 2); im.alpha_composite(blur(sh, 6), (x + 6 * K, y + 10 * K)); im.alpha_composite(blur(sh, 2), (x + 2 * K, y + 4 * K)); im.alpha_composite(lay, (x, y)); return im
def label(im, xy, t, size, fill=(250, 230, 168), anchor="mm"):
    f = font(CIN, size); g = blank(); ImageDraw.Draw(g).text((xy[0] * K, xy[1] * K), t, font=f, fill=(0, 0, 0, 255), anchor=anchor, stroke_width=6 * K, stroke_fill=(0, 0, 0, 255)); im = over(im, blur(g, 4))
    ImageDraw.Draw(im).text((xy[0] * K, xy[1] * K), t, font=f, fill=fill + (255,), anchor=anchor, stroke_width=K, stroke_fill=fill + (255,)); return im
def finish(im, name, seed):
    a = np.asarray(im.convert("RGB")).astype(np.float32) + np.random.default_rng(seed).normal(0, 4, (H, W, 1)); o = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    o.save(f"youtube/{name}_2560x1440.jpg", quality=94, subsampling=0); o.resize((1280, 720), Image.LANCZOS).save(f"youtube/{name}.jpg", quality=93, subsampling=0); print("saved", name)
def size_for(t, w): return w * K / ImageFont.truetype(AN, 1000).getlength(t) * 1000 / K
def strip(im, x, y, parts, size, pad=(15, 8), bg=CREAM, track=0):
    f = font(AN, size); d = ImageDraw.Draw(im); tr = track * K; tw = sum(sum(d.textlength(c, font=f) + tr for c in t) if tr else d.textlength(t, font=f) for t, _ in parts) - tr; bb = f.getbbox("HEAKW09"); x1 = x * K + tw + 2 * pad[0] * K; y1 = y * K + bb[3] - bb[1] + 2 * pad[1] * K
    s = blank(); ImageDraw.Draw(s).rectangle([(x + 4) * K, (y + 7) * K, x1 + 5 * K, y1 + 7 * K], fill=(0, 0, 0, 200)); im = over(im, blur(s, 6)); d = ImageDraw.Draw(im); d.rectangle([x * K, y * K, x1, y1], fill=bg + (255,)); cx = (x + pad[0]) * K
    for t, c in parts:
        for ch in (t if tr else [t]): d.text((cx, (y + pad[1]) * K - bb[1]), ch, font=f, fill=c + (255,)); cx += d.textlength(ch, font=f) + tr
    return im, x1 / K, y1 / K
def portrait(im, o, dx):
    lay = img(o); A_ = lay.split()[3]; sh = blank(); sh.paste(blank((12, 0, 0, 215)), (dx * K, 9 * K), A_); im = over(over(im, blur(sh, 11)), lay)
    e = ImageChops.subtract(A_, A_.filter(ImageFilter.GaussianBlur(RIM[0] * K))); side = img(smooth(640, 420, yy)); rim = blank(RIM[2] + (0,)); rim.putalpha(ImageChops.multiply(e, side).point(lambda v: int(min(255, v * RIM[1])))); return over(im, rim)
# ================= B =================
def seal(im, c, R):
    S = 2; N = int(R * 3 * K) * S; lay = Image.new("RGBA", (N, N)); d = ImageDraw.Draw(lay); m = N / 2; u = R * K * S; r2 = np.random.default_rng(int(c[0]))
    el = lambda x, y, r, **k: d.ellipse([m + (x - r) * u, m + (y - r) * u, m + (x + r) * u, m + (y + r) * u], **k)
    for i in range(26): a = i / 26 * 2 * math.pi + r2.uniform(-.06, .06); el(math.cos(a) * .97, math.sin(a) * .97, r2.uniform(.15, .24), fill=(128, 10, 16, 255))
    for i in range(90, 0, -1): t = i / 90; el(-(1 - t) * .15, -(1 - t) * .15, t, fill=(int(120 + 84 * (1 - t)), int(10 + 20 * (1 - t)), int(16 + 20 * (1 - t)), 255))
    el(0, 0, .68, outline=(84, 6, 10, 255), width=int(4 * K * S)); el(0, 0, .655, outline=(226, 80, 70, 90), width=int(1.5 * K * S))
    for txt, size, dy in [("7 OCT", .60, -.10)]:
        f = ImageFont.truetype(AN, int(size * u))
        for dx, col in ((3, (70, 4, 8, 255)), (0, (255, 238, 190, 255))): d.text((m + dx * K * S, m + dy * u + dx * K * S), txt, font=f, fill=col, anchor="mm")
    lay = lay.resize((N // S, N // S), Image.LANCZOS); x, y = int(c[0] * K - N / S / 2), int(c[1] * K - N / S / 2); full = blank(); full.alpha_composite(lay, (max(0, x), max(0, y))) if x >= 0 and y >= 0 else None
    sh = blank(); sh.paste(blank((0, 0, 0, 220)), (5 * K, 9 * K), full.split()[3]); return over(over(im, blur(sh, 8)), full)
def gold_arc(im, bz, w0, w1):
    a, b, c, e = [np.array(v, float) for v in bz]; t = np.linspace(0, 1, 200)[:, None]; q = (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * e; hl = w1 * 2.2
    cut = np.nonzero(np.hypot(*(q - q[-1]).T) > hl * .8)[0][-1]; T = np.gradient(q, axis=0); T /= np.hypot(*T.T)[:, None]; Nn = np.stack([-T[:, 1], T[:, 0]], 1); w = (w0 + (w1 - w0) * np.linspace(0, 1, 200))[:, None] / 2
    dr = (q[-1] - q[cut]) / np.hypot(*(q[-1] - q[cut])); nn = np.array([-dr[1], dr[0]]); bs = q[-1] - dr * hl; L = (q + Nn * w)[:cut]; R = (q - Nn * w)[:cut][::-1]
    poly = [tuple(v * K) for v in [*L, bs + nn * w1 * 1.25, q[-1], bs - nn * w1 * 1.25, *R]]; m = Image.new("L", (W, H)); ImageDraw.Draw(m).polygon(poly, fill=255); m = m.filter(ImageFilter.GaussianBlur(.8))
    sh = blank(); sh.paste(blank((0, 0, 0, 190)), (4 * K, 7 * K), m); gl = blank((255, 190, 90, 0)); gl.putalpha(m.filter(ImageFilter.GaussianBlur(12 * K)).point(lambda v: min(255, int(v * 1.2)))); bd = blank((250, 214, 120, 255)); bd.putalpha(m); return over(over(over(im, blur(sh, 5)), gl), bd)
# ================= portrait: the Peale oil, tone only =================
def wayne(mode="colour", flip=False):
    c = np.asarray(Image.open(CUT).convert("RGBA")).astype(np.float32) / 255; c = np.concatenate([c, np.repeat(c[-1:], 160, 0)]); v, a = c[..., :3], c[..., 3]      # the coat runs on below the frame (it is clipped by the disc / burned dark)
    a = cv2.GaussianBlur((a > .5).astype(np.float32), (0, 0), .9) if CUT.endswith(("_v3.png", "_v4.png")) else cv2.GaussianBlur(cv2.erode((a > .5).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(np.float32), (0, 0), 1.2)      # hard 2 px matte: no dark halo of the oval ground
    q = dict(cx=650, top=190, chin=770); l = v @ np.array([.3, .59, .11], np.float32)
    if mode == "sepia": o = sepia(np.clip((l - .04) / .92, 0, 1), a, a.shape)
    else:
        lo = cv2.GaussianBlur(v, (0, 0), 40); v2 = np.clip(.5 + (v - .5) * 1.10 + (lo - .45) * .12, 0, 1); l2 = v2 @ np.array([.3, .59, .11], np.float32)
        v2 = l2[..., None] + (v2 - l2[..., None]) * COL_SAT; o = np.dstack([np.clip(v2 * np.array([1.02, 1.0, .95], np.float32), 0, 1), a])
    if flip: o = o[:, ::-1].copy(); q = dict(q, cx=o.shape[1] - q["cx"])
    return o.astype(np.float32), q
# ================= A =================
def background(path, s, x0, y0):
    src = arr(Image.open(path).convert("RGB")); M = np.float32([[s * K, 0, x0 * K], [0, s * K, y0 * K]])
    return cv2.warpAffine(src, M, (W, H), flags=cv2.INTER_AREA if s * K < 1 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
def grade(p):
    lum = p @ np.array([.3, .59, .11], np.float32); lm = lum.mean(); p = lum[..., None] + (p - lum[..., None]) * BG_SAT; p = np.clip(lm + (p - lm) * BG_CON, 0, 1) * np.array(BG_TINT, np.float32) * BG_GAIN
    return p
def make_A():
    rng = np.random.default_rng(24); fx, fy = FORT
    base = grade(background(BG, *BG_POS))
    warm = np.clip((base[..., 0] - base[..., 2]) * 3 - .15, 0, 1)[..., None]; lum = base @ np.array([.3, .59, .11], np.float32)   # the painted campfires: pulled down to embers, cooled toward moonlight
    base = base * (1 - FIRE_CUT * warm) + (lum[..., None] * np.array([.80, .92, 1.10], np.float32)) * FIRE_CUT * warm
    if MOON: mx, my, mr = MOON; mo = np.exp(-((xx - mx) ** 2 + (yy - my) ** 2) / (2 * (mr * 2.2) ** 2)); base = base + mo[..., None] * np.array([.10, .13, .18], np.float32)
    lit = np.exp(-((xx - fx) / 300) ** 2 - ((yy - fy) / 210) ** 2); base = base * (.80 + FORT_LIT * lit[..., None] * np.array(MOON_LIT, np.float32))
    fire = np.exp(-((xx - fx - 10) / 150) ** 2 - ((yy - fy + 5) / 70) ** 2); base = base + fire[..., None] * np.array([.20, .10, .02], np.float32) * FORT_FIRE
    fade = smooth(980, 760, xx) * smooth(FADE_Y[1], FADE_Y[0], yy); base = base * (.45 + .55 * fade)[..., None]
    im = img(base).convert("RGBA")
    # ONE red route: the southern column, through the marsh, up the south side into the works
    b = np.array(ROUTE[-1], float); q = catmull(ROUTE, 40); n = len(q); wob = np.cumsum(rng.normal(0, .8, (n, 2)), 0); wob -= np.linspace(0, 1, n)[:, None] * wob[-1]; kk = np.ones(11) / 11
    q = q + np.stack([np.convolve(wob[:, i], kk, "same") for i in (0, 1)], 1) * np.minimum(1, np.minimum(np.arange(n), n - 1 - np.arange(n)) / 12)[:, None]; q = q[np.hypot(*(q - b).T) > 30]
    lay = blank(); d = ImageDraw.Draw(lay)
    for i in range(len(q) - 1):
        w = K * (12 + 1.6 * math.sin(i * .17) + rng.random()); d.line([tuple(q[i] * K), tuple(q[i + 1] * K)], fill=(232, 30, 22, 255), width=int(w)); x, y = q[i] * K; d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=(232, 30, 22, 255))
    e = q[-1]; v = b - e; an = math.atan2(v[1], v[0]); hl, hw = 36, 23; tip = lambda f, s: ((e[0] + math.cos(an) * hl * f - math.sin(an) * hw * s) * K, (e[1] + math.sin(an) * hl * f + math.cos(an) * hw * s) * K)
    d.polygon([tip(.62, 0), tip(-.4, 1), tip(-.4, -1)], fill=(232, 30, 22, 255)); a_ = lay.split()[3]
    sh = blank(); sh.paste(blank((0, 0, 0, 210)), (4 * K, 6 * K), a_); im = over(im, blur(sh, 4)); gl = blank((255, 60, 40, 0)); gl.putalpha(a_.filter(ImageFilter.GaussianBlur(9 * K)).point(lambda v: int(v * .5))); im = over(over(im, gl), lay)
    for (x, y), c in A_BOX: im = ubox(im, (x, y), c, *BOX)
    d = ImageDraw.Draw(im); dot = lambda x, y, r, f, o, w: d.ellipse([(x - r) * K, (y - r) * K, (x + r) * K, (y + r) * K], fill=f, outline=o, width=int(w * K))
    s0 = ROUTE[0]; dot(*s0, 12, (255, 246, 228, 255), (232, 30, 22, 255), 5)
    for t, (x, y), sz in LABELS: im, *_ = strip(im, x, y, [(t, INK)], sz, pad=(12, 7))
    CX, CY, CR = A_DISC; g = blank(); ImageDraw.Draw(g).ellipse([(CX - CR) * K, (CY - CR + 10) * K, (CX + CR) * K, (CY + CR + 10) * K], fill=(0, 0, 0, 220)); im = over(im, blur(g, 20))
    S = 2; D = Image.new("RGBA", (W * S, H * S)); dd = ImageDraw.Draw(D); el = lambda r, c: dd.ellipse([(CX - r) * K * S, (CY - r) * K * S, (CX + r) * K * S, (CY + r) * K * S], fill=c)
    el(CR + 9, (222, 176, 78, 255)); el(CR + 1, (90, 10, 12, 255)); el(CR - 1, (158, 14, 18, 255)); im = over(im, D.resize((W, H), Image.LANCZOS))
    g = blank((236, 44, 36, 0)); ImageDraw.Draw(g).ellipse([(CX - CR * .9) * K, (CY - CR * .9) * K, (CX + CR * .5) * K, (CY + CR * .2) * K], fill=(236, 44, 36, 150)); g.putalpha(ImageChops.multiply(blur(g, 50).split()[3], img(((xx - CX) ** 2 + (yy - CY) ** 2 < (CR - 2) ** 2).astype(np.float32)))); im = over(im, g)
    o, f = place(wayne(A_MODE, A_FLIP), *A_FACE); al = o[..., 3]
    ins = smooth(1.5, -1.5, np.sqrt((xx - CX) ** 2 + (yy - CY) ** 2) - (CR - 1)); al = al * np.where(yy < CY - 20, 1, np.maximum(ins, smooth(CY + 20, CY - 20, yy)))
    o[..., :3] *= (1 - A_BURN * smooth(540, 715, yy))[..., None]; im = portrait(im, np.dstack([o[..., :3], al]), 8)
    x, WD = 22, CAP_W; im, r1, y1 = strip(im, x, CAP_Y, L1, size_for("".join(t for t, _ in L1), WD - 30)); im, r2, y2 = strip(im, x, y1 + 6, L2, size_for("".join(t for t, _ in L2), WD - 30)); im, r3, y3 = strip(im, x, y2 + 6, [(T3, (250, 246, 236))], 28, pad=(12, 6), bg=(10, 8, 8), track=1.2)
    print("A caption right", r1, r2, r3, "bottom", y3); finish(im, A_OUT, 1)
# ================= B =================
def slip(im, c, w, h, ang, big, small):
    """cream payoff slip, the Kings Mountain tally-slip treatment: a big red number and a dark Anton line"""
    S = 2; u = K * S; B = int(max(w, h) * 1.5 * u); L = Image.new("RGBA", (B, B)); d = ImageDraw.Draw(L); m = B / 2; d.rectangle([m - w * u / 2, m - h * u / 2, m + w * u / 2, m + h * u / 2], fill=CREAM + (255,))
    d.text((m, m - h * .13 * u), big, font=ImageFont.truetype(AN, int(h * .56 * u)), fill=CRED + (255,), anchor="mm"); d.text((m, m + h * .31 * u), small, font=ImageFont.truetype(AN, int(h * .22 * u)), fill=INK + (255,), anchor="mm")
    L = L.rotate(ang, resample=Image.BICUBIC).resize((B // S, B // S), Image.LANCZOS); full = blank(); full.alpha_composite(L, (int(c[0] * K - B / S / 2), int(c[1] * K - B / S / 2)))
    sh = blank(); sh.paste(blank((0, 0, 0, 220)), (6 * K, 10 * K), full.split()[3]); return over(over(im, blur(sh, 9)), full)
def seal2(im, c, R, txt):
    S = 2; N = int(R * 3 * K) * S; lay = Image.new("RGBA", (N, N)); d = ImageDraw.Draw(lay); m = N / 2; u = R * K * S; r2 = np.random.default_rng(int(c[0]))
    el = lambda x, y, r, **k: d.ellipse([m + (x - r) * u, m + (y - r) * u, m + (x + r) * u, m + (y + r) * u], **k)
    for i in range(26): a = i / 26 * 2 * math.pi + r2.uniform(-.06, .06); el(math.cos(a) * .97, math.sin(a) * .97, r2.uniform(.15, .24), fill=(128, 10, 16, 255))
    for i in range(90, 0, -1): t = i / 90; el(-(1 - t) * .15, -(1 - t) * .15, t, fill=(int(120 + 84 * (1 - t)), int(10 + 20 * (1 - t)), int(16 + 20 * (1 - t)), 255))
    el(0, 0, .68, outline=(84, 6, 10, 255), width=int(4 * K * S)); el(0, 0, .655, outline=(226, 80, 70, 90), width=int(1.5 * K * S))
    f = ImageFont.truetype(AN, int(SEAL_FS * u))
    for dx, col in ((3, (70, 4, 8, 255)), (0, (255, 238, 190, 255))): d.text((m + dx * K * S, m - .04 * u + dx * K * S), txt, font=f, fill=col, anchor="mm")
    lay = lay.resize((N // S, N // S), Image.LANCZOS); x, y = int(c[0] * K - N / S / 2), int(c[1] * K - N / S / 2); full = blank(); full.alpha_composite(lay, (x, y))
    sh = blank(); sh.paste(blank((0, 0, 0, 220)), (5 * K, 9 * K), full.split()[3]); return over(over(im, blur(sh, 8)), full)
def make_B(dark_bg=False):
    if dark_bg:
        p = grade(background(BG, *BG_POS_B)); lum = p @ np.array([.3, .59, .11], np.float32); base = (lum[..., None] * .55 + p * .45) * np.array([.62, .74, 1.02], np.float32) * .78
        vig = 1.10 - .60 * np.clip(((xx - 900) / 900) ** 2 + ((yy - 380) / 560) ** 2, 0, 1); im = img(base * vig[..., None]).convert("RGBA")
    else:
        r = arr(Image.open(NAVY_RELIEF).convert("L").resize((W, H), Image.LANCZOS)); r = np.clip((r - r.mean()) / r.std(), -2, 2); wm = arr(Image.open(NAVY_WATER).split()[3].resize((W, H), Image.LANCZOS))
        base = np.array([17, 36, 80], np.float32) / 255 * (1 + .18 * r[..., None]); base = base + wm[..., None] * np.array([.10, .18, .30], np.float32) * .7
        vig = 1.12 - .55 * np.clip(((xx - 820) / 900) ** 2 + ((yy - 330) / 560) ** 2, 0, 1); im = img(base * vig[..., None]).convert("RGBA")
    g = blank((110, 145, 215, 0)); ImageDraw.Draw(g).ellipse([-120 * K, 20 * K, 560 * K, 700 * K], fill=(110, 145, 215, 110)); im = over(im, blur(g, 70))
    o, f = place(wayne(B_MODE, B_FLIP), *B_FACE); o[..., :3] *= (1 - .6 * smooth(560, 720, yy))[..., None]; im = portrait(im, o, 12)
    def line(im, y, parts, width, x1):
        t = "".join(p for p, _ in parts); s = width / ImageFont.truetype(AN, 1000).getlength(t) * 1000; f = font(AN, s); bb = f.getbbox("HEAKW09"); x = x1 * K - f.getlength(t); g = blank(); ImageDraw.Draw(g).text((x + 5 * K, y * K - bb[1] + 8 * K), t, font=f, fill=(0, 0, 0, 240), stroke_width=5 * K, stroke_fill=(0, 0, 0, 240)); im = over(im, blur(g, 8)); d = ImageDraw.Draw(im)
        for p, c in parts: d.text((x, y * K - bb[1]), p, font=f, fill=c + (255,), stroke_width=4 * K, stroke_fill=(10, 8, 16, 255)); x += f.getlength(p)
        return im, y + (bb[3] - bb[1]) / K
    WH = (250, 243, 226); RD = (255, 48, 34); X1 = 1250; w_ = B_W
    y = B_Y
    for k, parts in enumerate(B_LINES): im, y = line(im, y + (18 if k else 0), [(t, RD if c == CRED else WH) for t, c in parts], w_, X1)
    im, r3, y3 = strip(im, X1 - w_, y + 16, [(T3, (250, 246, 236))], 27, pad=(10, 6), bg=(8, 8, 12), track=1.0); print("B text bottom", y, y3, r3)
    (ax, ay), R, (bx, by), (sw, sh_) = B_LOW; im = gold_arc(im, [(ax + R * .9, ay - 6), (ax + R * 1.5, ay - 38), (bx - sw / 2 - 90, by - 38), (bx - sw / 2 - 12, by - 4)], *ARC_W)
    im = seal2(im, (ax, ay), R, SEAL_TXT); t = SEAL_LAB
    if t: fz = 38; wd = ImageFont.truetype(AN, 1000).getlength(t) * fz / 1000 + 24; im, *_ = strip(im, ax - wd / 2, ay + R * .74, [(t, INK)], fz, pad=(12, 7))
    if SP_DOT:
        (px, py), t = SP_DOT; d = ImageDraw.Draw(im); g = blank(); ImageDraw.Draw(g).ellipse([(px - 16) * K, (py - 16) * K, (px + 16) * K, (py + 16) * K], fill=(255, 60, 40, 170)); im = over(im, blur(g, 8)); d = ImageDraw.Draw(im)
        d.ellipse([(px - 9) * K, (py - 9) * K, (px + 9) * K, (py + 9) * K], fill=(255, 246, 228, 255), outline=(232, 30, 22, 255), width=4 * K); im = label(im, (px + 18, py), t, 22, anchor="lm")
    im = slip(im, (bx, by), sw, sh_, -2.5, *SLIP); finish(im, B_OUT_D if dark_bg else B_OUT, 2)
# ================= sheet =================
def sheet():
    F = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s); op = lambda p: Image.open(p).convert("RGB").resize((1280, 720), Image.LANCZOS)
    A, B = op(f"youtube/{A_OUT}.jpg"), op(f"youtube/{B_OUT}.jpg"); old = [("v3 A (critics 8.6 / 8.7)", op("youtube/thumb_A_v3.jpg")), ("v3 B (8.4 / 8.5)", op("youtube/thumb_B_v3.jpg")), ("v2 A", op("youtube/thumb_A_v2.jpg"))]
    comp = [(t, op(p)) for t, p in COMPS]
    s = Image.new("RGB", (2640, 1910), (15, 15, 15)); d = ImageDraw.Draw(s)
    for i, (t, im) in enumerate([("A MAIN (v4)", A), ("B Test & Compare (v4)", B)]): d.text((30 + i * 1300, 14), t + "  (full size 1280 x 720)", font=F(24), fill="white"); s.paste(im, (30 + i * 1300, 50))
    for i, (t, im) in enumerate(old): d.text((30 + i * 660, 800), t, font=F(20), fill=(200, 200, 200)); s.paste(im.resize((640, 360), Image.LANCZOS), (30 + i * 660, 832))
    L = [("A v4", A), ("B v4", B)] + comp
    for y, w, h in [(1230, 360, 202), (1500, 168, 94)]:
        d.text((30, y), f"feed size {w} x {h}: A v4, B v4, then competitors on YouTube: " + " | ".join(t for t, _ in comp), font=F(18), fill=(200, 200, 200))
        for i, (_, im) in enumerate(L): s.paste(im.resize((w, h), Image.LANCZOS), (30 + i * (w + 14), y + 34))
    d.text((30, 1660), "A and B v4 at 168 x 94, enlarged 2x (the same pixels)", font=F(20), fill=(200, 200, 200))
    for i, im in enumerate((A, B)): s.paste(im.resize((168, 94), Image.LANCZOS).resize((336, 188), Image.NEAREST), (30 + i * 352, 1694))
    s.save("youtube/thumbs_sheet_v4.jpg", quality=90); print("sheet")
# ================= settings (1280x720 units) =================
CUT = "youtube/thumb_v3/wayne_oil_cut_v4.png"; BG_POS_B = (.70, -60, 40)
BG = "youtube/thumb_v2/bg_vidiq_c2_aerial.jpg"; BG_POS = (.56, 0, -30); BG_SAT, BG_CON, BG_TINT, BG_GAIN = .62, 1.14, (.86, .96, 1.12), 1.02   # whole point in view: river behind, water in front, marsh on the landward (west) side
FORT, FORT_LIT, FORT_FIRE, MOON_LIT, FIRE_CUT, MOON, FADE_Y = (490, 178), .42, 0.0, (.80, .92, 1.10), .70, (834, 9, 26), (470, 600)
ROUTE = [(96, 452), (190, 430), (275, 385), (335, 318), (385, 250), (418, 205)]      # Wayne's southern column: across the marsh (landward, west side) and up into the works
BOX = (38, 24); A_BOX = [((468, 166), VERM), ((520, 154), VERM), ((560, 178), VERM),
    ((150, 410), NAVY), ((238, 448), NAVY), ((206, 392), NAVY),                      # southern column in the marsh
    ((318, 178), NAVY), ((364, 163), NAVY)]                                           # northern column round the far (north) end, outside the abatis
LABELS = []
A_DISC, A_FACE, A_MODE, A_FLIP, A_BURN = (1030, 415, 302), (315, 1028, 172), "sepia", True, .70
COL_SAT = .92
L1 = [("THEY CALLED HIM MAD", INK)]; L2 = [("HE TOOK IT IN ", INK), ("30 MINUTES", CRED)]; T3 = "STONY POINT · 16 JULY 1779"; CAP_Y, CAP_W = 478, 760
B_LINES = [L1, [("HE TOOK IT IN", INK)], [("30 MINUTES", CRED)]]; B_MODE, B_FLIP, B_FACE, B_W, B_Y = "colour", False, (360, 250, 110), 560, 22
B_LOW = ((636, 552), 88, (990, 540), (250, 178)); SEAL_TXT, SEAL_LAB, SLIP, SEAL_FS = "NIGHT", "", ("472", "PRISONERS"), .60; ARC_W = (24, 42); SP_DOT = None; RIM = (2.5, .55, (255, 214, 170))   # thin edge light (v3: 6 px at .75 read as a beige halo on navy)   # optional dot left out: it repeats STONY POINT right under the subline, and the map extent is not verified to place it truly
A_OUT, B_OUT, B_OUT_D, SHEET_BD = "thumb_A_v4", "thumb_B_v4", "thumb_B_v4_painted", False
COMPS = [("Timeline Archives", "youtube/thumb_v2/comp/V9OoJX2xNxg.jpg"), ("Behind The Battle", "youtube/thumb_v2/comp/ao5Ucw3xRUU.jpg"), ("Jon Scott Bennett", "youtube/thumb_v2/comp/4RgNCBIB43w.jpg"), ("Chronicles of America", "youtube/thumb_v2/comp/FQO1YKemZ9o.jpg")]; NAVY_RELIEF, NAVY_WATER = "assets/hwide_hd_lift.jpg", "assets/hwide_m_water.png"
if __name__ == "__main__":
    for a in sys.argv[1:] or ["A", "B", "sheet"]:
        if "=" in a: k, v = a.split("=", 1); globals()[k] = eval(v)
        else: dict(A=make_A, B=make_B, Bd=lambda: make_B(True), sheet=sheet)[a]()
