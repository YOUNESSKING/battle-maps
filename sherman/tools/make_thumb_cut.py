"""Composite the one-idea thumbnail. usage: make_thumb_cut.py SCENE.png OUT.jpg [WORDS]"""
import sys, json, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, H = 1280, 720; rng = np.random.default_rng(5); scene, out = sys.argv[1:3]; words = sys.argv[3] if len(sys.argv) > 3 else "HIS OWN BRIDGE"
P = json.load(open(scene[:-4] + ".json")); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
def fire(src, steps, seed, s=1):
    """small 2D fluid simulation: hot gas rises, curls and cools; src = list of (x0, y0, x1, y1, strength) burning lines. Returns heat and smoke."""
    r = np.random.default_rng(seed); h, w = H // s, W // s; T = np.zeros((h, w), np.float32); K = T.copy(); u = T.copy(); v = T.copy(); gy, gx = np.mgrid[0:h, 0:w].astype(np.float32); em = T.copy()
    for a, b, c, d, k in src: cv2.line(em, (int(a / s), int(b / s)), (int(c / s), int(d / s)), float(k), max(2, 7 // s))
    fx = np.fft.fftfreq(w) * 2 * np.pi; fy = np.fft.fftfreq(h) * 2 * np.pi; k2 = fx[None] ** 2 + fy[:, None] ** 2; k2[0, 0] = 1
    for i in range(steps):
        n = cv2.resize(r.random((h // 9, w // 9)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC); q = em * np.clip(n * 2.6 - .75, 0, 1.6); T = np.maximum(T, q); K = np.maximum(K, q * .8)
        v -= T * .86; cu = cv2.Sobel(v, -1, 1, 0) - cv2.Sobel(u, -1, 0, 1); ac = np.abs(cu); nx, ny = cv2.Sobel(ac, -1, 1, 0), cv2.Sobel(ac, -1, 0, 1); m = np.sqrt(nx * nx + ny * ny) + 1e-3
        if i % 5 == 0: ps = cv2.GaussianBlur(r.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 5); ps /= ps.std(); du, dv_ = np.gradient(ps, axis=0) * 2.6, -np.gradient(ps, axis=1) * 2.6
        u += du * np.clip(K, 0, 1) + .05 * K; v += dv_ * np.clip(K, 0, 1)   # gusts, not curls
        U, V = np.fft.fft2(u), np.fft.fft2(v); dv = (fx[None] * U + fy[:, None] * V) / k2; u = np.real(np.fft.ifft2(U - fx[None] * dv)).astype(np.float32); v = np.real(np.fft.ifft2(V - fy[:, None] * dv)).astype(np.float32)
        mp = (gx - u, gy - v); ad = lambda f: cv2.remap(f, mp[0], mp[1], cv2.INTER_LINEAR, borderValue=0); T, K, u, v = ad(T) * .968 - .0045, ad(K) * .992, ad(u) * .985, ad(v) * .985; T = np.clip(T, 0, 2)
    return [cv2.resize(f, (W, H), interpolation=cv2.INTER_CUBIC) for f in (T, K)]
im = Image.open(scene).convert("RGBA").resize((W, H), Image.LANCZOS); a = np.array(im).astype(np.float32); al = a[..., 3:] / 255
sky = np.array([20., 21, 25]) * np.clip(1 - np.abs(yy - 190) / 260., 0, 1)[..., None]; px = a[..., :3] * al + sky * (1 - al)
D, B, F, K0, G = P["deckend"], P["deckback"], P["fallen"], P["bank"], P["foot"]
L = lambda p, q, f: (p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f)
Z = P["wat"]; lines = []
for f0, f1, k in ((-.9, -.5, .7), (-.1, .45, .95), (.55, 1.08, 1.15)): lines.append((*L(B, D, f0), *L(B, D, f1), k))
small = [(K0[0] - 40 + 13 * q, K0[1] + 6 - 2 * q, K0[0] - 34 + 13 * q, K0[1] + 6 - 2 * q, .42 + .1 * (q % 2)) for q in range(6)]
for f in (.25, .5, .75, .95): q = L(D, F, f); lines.append((q[0] - 9, q[1] + 6, q[0] + 9, q[1] + 6, .62))
lines.append((F[0] - 34, F[1] + 4, F[0] + 22, F[1] + 4, 1.0))
T, K = fire(lines, 110, 3); T2, _ = fire(lines, 90, 11); T3, _ = fire(small, 42, 8); T = np.maximum(cv2.GaussianBlur(T, (0, 0), 1.2), cv2.GaussianBlur(T2, (0, 0), 2.2) * .75); T = np.maximum(T, T3)
ho = P["hor"][1]; far = np.clip((ho + 150 - yy) / 150., 0, 1) ** .7 * np.clip((K0[0] - 60 - xx) / 50., 0, 1); far = (np.maximum(far, np.clip((ho + 75 - yy) / 60., 0, 1)) * (1 - .0))[..., None]; px += (np.array([26., 28, 34]) * np.clip(.35 + yy / 330., 0, 1)[..., None] - px) * far * .92   # no hard line where the water ends
px *= (1 - .6 * np.clip((ho + 130 - yy) / 110., 0, 1) * np.clip((xx - K0[0] + 120) / 80., 0, 1) * np.clip((yy - ho + 40) / 40., 0, 1))[..., None] ; sm = np.clip(cv2.GaussianBlur(K, (0, 0), 6) * .8, 0, .8)[..., None]; px = px * (1 - sm) + np.array([46., 38, 33]) * sm
T = T * np.clip((yy - 188) / 70., 0, 1); nc, lb, st_, _ = cv2.connectedComponentsWithStats((T > .13).astype(np.uint8)); keep = np.isin(lb, [q for q in range(1, nc) if st_[q, 1] + st_[q, 3] > B[1] - 45]).astype(np.float32); T = T * cv2.GaussianBlur(cv2.dilate(keep, np.ones((5, 5))), (0, 0), 2); t = np.clip(T, 0, 1.2);   # no loose wisps
fl = np.stack([np.interp(t, [.09, .22, .42, .75, 1.1], c) for c in ([0, 120, 245, 255, 255], [0, 22, 105, 190, 240], [0, 2, 12, 60, 170])], -1)
glow = cv2.GaussianBlur(fl, (0, 0), 30) * .55 + cv2.GaussianBlur(fl, (0, 0), 90) * .5
rf = cv2.GaussianBlur(cv2.flip(np.roll(fl, 0, 0), 0), (0, 0), sigmaX=9, sigmaY=16); M_ = np.float32([[1, 0, 0], [0, 1, 2 * Z[1] - H]]); rf = cv2.warpAffine(rf, M_, (W, H)) * (yy > Z[1])[..., None] * (xx < K0[0] - 70)[..., None] * (np.clip(.62 + .55 * (lambda q: q / q.std())(cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), sigmaX=16, sigmaY=1.6)), 0, 1.5))[..., None]   # the river carries the fire
wm = np.clip((yy - 560) / 60., 0, 1) * np.clip((K0[0] - 190 + (yy - 720) * -.35 - xx) / 40., 0, 1) * (px.mean(2) < 62); wv = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), sigmaX=22, sigmaY=1.3); wv = np.clip(wv / wv.std() - .15, 0, 2) * wm * np.exp(-((xx - 330) / 230.) ** 2)   # firelight broken up across the whole river
px *= (1 - .45 * wm)[..., None]; rf = rf * .35 + wv[..., None] * np.array([150., 74, 20])
for add in (fl, glow, rf): px = 255 - (255 - px) * (1 - np.clip(add, 0, 255) / 255.)
for _ in range(150):   # sparks
    s0 = [D, F, K0][rng.integers(3)]; x, y = s0[0] + rng.normal(20, 55), s0[1] - rng.gamma(2., 55); c = float(rng.uniform(.4, 1)); cv2.line(px, (int(x), int(y)), (int(x + rng.normal(1, 2)), int(y - rng.uniform(1, 5))), (255 * c, 150 * c, 50 * c), 1, cv2.LINE_AA)
px += cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), .7)[..., None] * 5
px *= (1 - .75 * np.clip((yy - 530) / 190., 0, 1) * np.clip((xx - 520) / 200., 0, 1))[..., None]
im = Image.fromarray(np.clip(px, 0, 255).astype(np.uint8)).convert("RGBA")
f = ImageFont.truetype("marion/tools/Anton-Regular.ttf", 164); m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).text((44, 112), words, font=f, fill=255, anchor="lm")
s = Image.new("RGBA", (W, H)); s.paste((0, 0, 0, 230), (4, 7), m); im = Image.alpha_composite(im, s.filter(ImageFilter.GaussianBlur(8))); im.paste((250, 246, 238, 255), (0, 0), m)
im.convert("RGB").save(out, quality=94)
