"""The painted aerial of thumbnail A: our own battle map of the Walloomsac laid over the real survey heights and seen from the south, with small ranks of men, smoke and fire on Baum's hill.
usage: from thumb_aerial import aerial, proj   (nothing AI-made; heights x1.7 so the hill reads at a glance)"""
import math, os, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFilter
F = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W, H = 1280, 720; EX = 1.7; M = 1.75
CX, CY, CH, FL, HZ, SX = 1600, 2100, 1900, 1200, -1030, 350          # camera over (CX, CY) map px, height above the river, focal length, horizon row, screen column of CX
_e = None
def elev():
    global _e
    if _e is None: e = np.load(F + "/assets/src/walloomsac_hd_elev.npy").astype(np.float32); _e = cv2.GaussianBlur(cv2.resize(e, (2880, 1620), interpolation=cv2.INTER_AREA), (0, 0), 3); _e = (_e - np.percentile(_e, 2)) * EX / M
    return _e
def proj(x, y, up=0):
    e = elev(); h = e[int(np.clip(y, 0, 1619)), int(np.clip(x, 0, 2879))] + up; d = CY - y; return SX + (x - CX) * FL / d, HZ + (CH - h) * FL / d, FL / d
def aerial():
    S = 2; e = elev(); im = cv2.imread(F + "/assets/walloomsac_m.jpg")[:, :, ::-1]; k = im.shape[1] / 2880
    gy, gx = np.gradient(e); lit = np.clip(1 + 1.15 * (gx * .75 - gy * .35), .35, 1.75)                       # low sun from the west
    out = np.zeros((H * S, W * S, 3), np.float32); yb = np.full(W * S, H * S); sx = np.arange(W * S); d = 600.0
    while d < CY - 2:
        y = CY - d; x = CX + (sx / S - SX) * d / FL; ok = (x > 1) & (x < 2878); xi = np.clip(x, 0, 2879).astype(int); yi = int(y)
        r = (HZ + (CH - e[yi, xi]) * FL / d) * S; top = np.clip(r, 0, H * S).astype(int); c = im[int(y * k), np.clip(x * k, 0, im.shape[1] - 1).astype(int)].astype(np.float32) / 255 * lit[yi, xi][:, None]
        hz = np.clip((d - 1650) / 700, 0, .4); c = c * (1 - hz) + np.array([.62, .50, .36]) * hz
        for s in np.nonzero((top < yb) & ok)[0]: out[top[s]:yb[s], s] = c[s]; yb[s] = top[s]
        d += max(.35, d / FL / S * .8)
    for r in range(H * S): q = yb > r; out[r, q] = np.array([.36, .30, .24]) * (.6 + .4 * r / 120)          # a little dusk sky where the map ends
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8)).resize((W, H), Image.LANCZOS)
def ranks(im, x, y, ang, col, n=6, rows=2, w=15, dp=9, gap=5):
    """a body of men: small blocks lying on the ground, each with a lit top and a dark side"""
    S = 3; l = Image.new("RGBA", (W * S, H * S)); D = ImageDraw.Draw(l); ca, sa = math.cos(ang), math.sin(ang); B = []
    for r in range(rows):
        for i in range(n):
            u, v = (i - (n - 1) / 2) * (w + gap), (r - (rows - 1) / 2) * (dp + gap); B.append([(x + (u + a) * ca - (v + b) * sa, y + (u + a) * sa + (v + b) * ca) for a, b in ((-w / 2, -dp / 2), (w / 2, -dp / 2), (w / 2, dp / 2), (-w / 2, dp / 2))])
    for q in sorted(B, key=lambda q: q[0][1]):
        g = [tuple(v * S for v in proj(*p)[:2]) for p in q]; t = [tuple(v * S for v in proj(*p, 7)[:2]) for p in q]
        D.polygon([(a + 5 * S / 2, b + 4 * S / 2) for a, b in g], fill=(0, 0, 0, 120))
        for i in range(4): D.polygon([g[i], g[(i + 1) % 4], t[(i + 1) % 4], t[i]], fill=tuple(int(v * .5) for v in col) + (255,))
        D.polygon(t, fill=col + (255,)); D.line(t + t[:1], fill=tuple(min(255, int(v * 1.35 + 40)) for v in col) + (255,), width=S)
    return Image.alpha_composite(im, l.resize((W, H), Image.LANCZOS))
def smoke(im, x, y, r, rise, col=(214, 200, 178), op=.55, seed=1, lean=.35):
    g = np.random.default_rng(seed); a = np.zeros((H, W), np.float32); n = 26
    for i in range(n):
        t = i / n; cx, cy, rr = x + lean * rise * t + g.normal(0, r * .35), y - rise * t + g.normal(0, r * .15), r * (.45 + 1.0 * t); yy, xx = np.ogrid[:H, :W]; a = 1 - (1 - a) * (1 - np.exp(-(((xx - cx) ** 2 + ((yy - cy) * 1.25) ** 2) / rr ** 2)) * .34 * (1 - .55 * t))
    f = np.zeros((H, W), np.float32)
    for s, w in ((26, .5), (12, .3), (5, .2)): q = cv2.GaussianBlur(g.normal(0, 1, (H, W)).astype(np.float32), (0, 0), s); f += w * q / q.std()
    a = np.clip(a * (1 + .45 * f), 0, 1) * op; sh = np.clip(1 + .16 * f, .6, 1.3)[..., None]; b = np.asarray(im.convert("RGB")).astype(np.float32); b = b * (1 - a[..., None]) + np.array(col) * sh * a[..., None]; return Image.fromarray(np.clip(b, 0, 255).astype(np.uint8)).convert("RGBA")
def fire(im, x, y, r):
    yy, xx = np.ogrid[:H, :W]; q = (xx - x) ** 2 + ((yy - y) * 1.2) ** 2; b = np.asarray(im.convert("RGB")).astype(np.float32)
    b += np.exp(-q / (r * 2.4) ** 2)[..., None] * np.array([150, 66, 12]) + np.exp(-q / (r * .5) ** 2)[..., None] * np.array([255, 200, 90]); return Image.fromarray(np.clip(b, 0, 255).astype(np.uint8)).convert("RGBA")
if __name__ == "__main__": aerial().save("/tmp/aer.png"); print([proj(*p)[:2] for p in ((1585, 465), (1300, 465), (1870, 465), (1585, 700))])
