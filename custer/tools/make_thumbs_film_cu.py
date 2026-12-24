"""Custer #23 thumbnails v3 (owner 2026-12-24: "remake them, use the film's look"): A, B, C all built from the film itself: the baked Appomattox map
(assets/appo_m_close.jpg) in the dive's perspective, the kit's unit boxes at the film's 9 April 1865 positions, and the REAL photographs (Brady Custer
LoC 95512236, Lee). No AI images. usage (from custer/): python3 tools/make_thumbs_film_cu.py [A B C]   -> youtube/thumb_{A,B,C}.jpg"""
import sys, os, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
Image.MAX_IMAGE_PIXELS = None
SS = 2; W, H = 1280 * SS, 720 * SS; T = "youtube/thumb/"; F = "../marion/tools/"
BLUE, RED, CREAM, GOLD = (38, 92, 214), (206, 28, 34), (246, 236, 212), (226, 184, 96)
font = lambda n, s: ImageFont.truetype(F + {"anton": "Anton-Regular.ttf", "cinzel": "cinzel-600.ttf", "oswald": "oswald-latin-700-normal.ttf"}[n], int(s * SS))
rng = np.random.default_rng(23)

def cut(src, box, out):
    if os.path.exists(out): return Image.open(out)
    from rembg import new_session, remove
    im = Image.open(src); im = Image.fromarray((np.array(im).astype(float) / np.array(im).max() * 255).astype("uint8")) if im.mode in ("L", "I;16", "I") else im
    im = im.convert("RGB"); w, h = im.size; c = im.crop((int(w * box[0]), int(h * box[1]), int(w * box[2]), int(h * box[3])))
    r = remove(c, session=new_session("isnet-general-use")); a = np.array(r.split()[3]).astype(np.float32)
    n, lab, st, _ = cv2.connectedComponentsWithStats((a > 110).astype(np.uint8)); k = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); a = a * cv2.dilate((lab == k).astype(np.uint8), np.ones((9, 9)))
    a = cv2.GaussianBlur(np.clip((a - 45) / 190 * 255, 0, 255), (0, 0), .8); o = c.convert("RGBA"); o.putalpha(Image.fromarray(a.astype("uint8"))); o.save(out); return o
CUS = lambda: cut("assets/media/arch_custer_1865.jpg", (.10, .27, .50, .62), T + "custer_photo_cut.png")
LEE = lambda: cut("../grant/assets/media/lee_src.jpg", (.04, .05, .93, .93), T + "lee_photo_cut.png")

# ---- the film's map in perspective: quad = the 4 map points (1600x900 units) that land on the 4 frame corners
def scene(quad, light, gain=1.35):
    m = cv2.imread("assets/appo_m_close.jpg"); k = m.shape[1] / 1600
    Hm = cv2.getPerspectiveTransform(np.float32(quad) * k, np.float32([[0, 0], [W, 0], [W, H], [0, H]]))
    lay = np.zeros(m.shape[:2], np.uint8); P = (np.array(ROAD, np.float32) * k).astype(np.int32)
    cv2.polylines(lay, [P], False, 255, int(4.6 * k), cv2.LINE_AA); lay = cv2.GaussianBlur(lay, (0, 0), 3)[..., None] / 255.
    m = m * (1 - lay * .75) + np.array([108, 158, 190]) * lay * .75
    im = cv2.warpPerspective(m.astype(np.uint8), Hm, (W, H), flags=cv2.INTER_AREA if False else cv2.INTER_LINEAR).astype(np.float32)[..., ::-1]
    y, x = np.mgrid[0:H, 0:W]; lx, ly, lr = light[0] * SS, light[1] * SS, light[2] * SS
    L = np.exp(-(((x - lx) / lr) ** 2 + ((y - ly) / (lr * .72)) ** 2))[..., None]
    g = im.mean(2, keepdims=True); im = g + (im - g) * .92; im = (im - 78) * 1.3 + 78
    im = im * (.36 + gain * .78 * L) * np.array([1.05, 1.0, .98]) + L * np.array([20, 15, 8])
    f = lambda p: (lambda q: (q[0] / q[2], q[1] / q[2]))(Hm @ np.array([p[0] * k, p[1] * k, 1.]))
    return Image.fromarray(np.clip(im, 0, 255).astype("uint8")).convert("RGBA"), f
COAT = [(0, 1120), (0, 560), (160, 500), (195, 455), (240, 445), (265, 428), (305, 391), (345, 399), (372, 405), (400, 428), (450, 446), (500, 462), (515, 442), (540, 430), (610, 510), (1030, 700), (1030, 1120)]
STRAP = [(168, 500), (205, 448), (250, 444), (300, 462), (328, 492), (290, 528), (250, 496), (205, 482)]
SKIN = [(392, 150), (418, 112), (480, 100), (540, 118), (560, 190), (568, 262), (548, 300), (545, 362), (505, 400), (440, 380), (384, 350), (372, 270), (392, 205)]
FIELD = [(207, 457), (236, 455), (270, 462), (305, 479), (287, 505), (262, 489), (235, 477), (207, 475)]
ROAD = [(0, 236), (150, 283), (300, 325), (450, 372), (560, 398), (640, 409), (735, 410), (790, 400), (890, 366), (928, 328), (1000, 255), (1030, 215), (1060, 130), (1090, 60), (1160, 0)]

def shadow(base, mask, dx, dy, blur, al):
    s = Image.new("L", base.size, 0); s.paste(mask, (int(dx * SS), int(dy * SS))); s = s.filter(ImageFilter.GaussianBlur(blur * SS)).point(lambda v: int(v * al)); base.paste(Image.new("RGBA", base.size, (0, 0, 0, 255)), (0, 0), s)
def unit(base, xy, col, sym, w=62, rot=0):
    """the kit's box: flat colour, dark frame, thin light mark, with a lit top edge and a cast shadow"""
    w = int(w * SS); h = int(w * .62); b = max(3, w // 22); q = Image.new("RGBA", (w, h), (18, 14, 12, 255)); d = ImageDraw.Draw(q)
    g = np.linspace(1.18, .82, h - 2 * b)[:, None, None] * np.array(col)[None, None]; q.paste(Image.fromarray(np.clip(np.repeat(g, w - 2 * b, 1), 0, 255).astype("uint8")), (b, b))
    lw = max(3, w // 17); m = b + lw // 2
    d.line([(m, h - m), (w - m, m)], fill=(244, 240, 230, 255), width=lw)
    if sym == "inf": d.line([(m, m), (w - m, h - m)], fill=(244, 240, 230, 255), width=lw)
    d.rectangle([0, 0, w - 1, h - 1], outline=(18, 14, 12, 255), width=b)
    q = q.rotate(rot, expand=True, resample=Image.BICUBIC); x, y = int(xy[0] - q.width / 2), int(xy[1] - q.height / 2)
    M = Image.new("L", base.size, 0); M.paste(q.split()[3], (x, y)); shadow(base, M, 5, 8, 5, .75); base.alpha_composite(q, (max(x, 0), max(y, 0))) if x >= 0 and y >= 0 else base.paste(q, (x, y), q)
def portrait(base, cutim, face_h, src_face, at, tint, rim, coat=None, despeck=False, gl=.15):
    """src_face = (cx, top, bottom) of hair-to-chin in the cut; at = (cx, top) on the frame"""
    s = face_h * SS / (src_face[2] - src_face[1]); p = cutim.resize((int(cutim.width * s), int(cutim.height * s)), Image.LANCZOS); a = np.array(p).astype(np.float32); g = a[..., :3].mean(2)
    g8 = np.clip(g, 0, 255).astype(np.uint8); bh = cv2.morphologyEx(g8, cv2.MORPH_BLACKHAT, np.ones((11, 11), np.uint8)); hd = np.mgrid[0:g.shape[0], 0:g.shape[1]][0] < (src_face[1] + .42 * (src_face[2] - src_face[1])) * s; lm = np.mgrid[0:g.shape[0], 0:g.shape[1]][1] < 362 * s
    g8 = cv2.inpaint(g8, (((bh > 26) & hd & (cv2.blur(g, (41, 41)) > 165) & lm) * 255).astype(np.uint8), 5, cv2.INPAINT_TELEA) if despeck else g8
    if despeck: th = cv2.morphologyEx(g8, cv2.MORPH_TOPHAT, np.ones((9, 9), np.uint8)); g8 = cv2.inpaint(g8, cv2.dilate((((th > 22) & hd & (cv2.blur(g, (41, 41)) > 120) & lm) * 255).astype(np.uint8), np.ones((3, 3))), 4, cv2.INPAINT_TELEA)
    g = cv2.createCLAHE(1.6, (6, 6)).apply(g8).astype(np.float32) * .45 + g8 * .55; g = 255 * (g / 255) ** 1.42; bl = cv2.GaussianBlur(g, (0, 0), 2.2 * SS); g = np.clip(g + (.12 if despeck else .5) * (g - bl), 0, 250)
    if coat: w_ = cv2.morphologyEx(g.astype(np.uint8), cv2.MORPH_TOPHAT, np.ones((9, 9), np.uint8)); yy = np.mgrid[0:g.shape[0], 0:g.shape[1]]; rg = (yy[0] > 555 * s) & (yy[1] < 330 * s); g = cv2.inpaint(g.astype(np.uint8), cv2.dilate(((w_ > 14) & rg).astype(np.uint8) * 255, np.ones((5, 5))), 5, cv2.INPAINT_TELEA).astype(np.float32)
    t = (g / 255)[..., None]; c = t * np.array(tint) * 1.0 + (1 - t) * t * np.array([46, 26, 8])
    if coat: q_ = cv2.GaussianBlur(cv2.fillPoly(np.zeros(g.shape, np.uint8), [(np.array(SKIN) * s).astype(np.int32)], 255), (0, 0), 7 * SS) / 255.; g = g * (1 - .65 * q_) + .65 * q_ * cv2.bilateralFilter(g.astype(np.uint8), 31, 34, 14).astype(np.float32)
    if coat:   # hand-drawn mask of the cloth (below the black collar), so skin and hair stay sepia; the strap's field goes dark so its two stars read
        pm = lambda P, bl: cv2.GaussianBlur(cv2.fillPoly(np.zeros(g.shape, np.uint8), [(np.array(P) * s).astype(np.int32)], 255), (0, 0), bl).astype(np.float32) / 255
        fl = pm(FIELD, .5 * SS); g = g * (1 - fl) + 20 * fl; sm = np.zeros(g.shape, np.uint8)   # the strap's two stars (they sit there in the photograph, burnt out): repainted clean
        for cx_, cy_, r1 in ((229, 466, 10.5), (271, 481, 11.5)):
            an = np.radians(np.arange(10) * 36 - 78); rr = np.where(np.arange(10) % 2 == 0, r1, r1 * .42); cv2.fillPoly(sm, [np.c_[(cx_ + rr * np.cos(an)) * s, (cy_ + rr * np.sin(an)) * s].astype(np.int32)], 255, cv2.LINE_AA)
        g = np.maximum(g, sm * .93); sk = pm(SKIN, 7 * SS)[..., None] * .6; hr = (1 - np.clip((np.mgrid[0:g.shape[0], 0:g.shape[1]][0] - 400 * s) / 20, 0, 1))[..., None]; t = (g / 255)[..., None]
        c = c * (1 - hr) + hr * (t * np.array([255, 224, 176]) + (1 - t) * t * np.array([64, 30, 0])); gs = np.clip(((g / 255) ** 1.12) * 1.03, 0, 1)[..., None]; c = c * (1 - sk) + sk * (gs * np.array([255, 212, 172]) + (1 - gs) * gs * np.array([86, 22, 0]))
        k = pm(COAT, 1.6 * SS); st = pm(STRAP, 1.2 * SS); g = g * (1 - st) + st * np.where(g < 185, g * .30, g); t = (g / 255)[..., None]
        k = (k * np.clip((200 - cv2.GaussianBlur(g, (0, 0), 1.2 * SS)) / 40, 0, 1))[..., None]; c = c * (1 - st[..., None]) + st[..., None] * t * np.array(tint)
        c = c * (1 - k) + (t * 1.25 * np.array(coat)) * k
    al = a[..., 3]; p = Image.fromarray(np.dstack([np.clip(c, 0, 255), al]).astype("uint8"), "RGBA")
    x, y = int(at[0] * SS - src_face[0] * s), int(at[1] * SS - src_face[1] * s); L = Image.new("RGBA", base.size); L.paste(p, (x, y)); M = L.split()[3]
    glow = M.filter(ImageFilter.GaussianBlur(16 * SS)).point(lambda v: int(v * gl)); base.paste(Image.new("RGBA", base.size, rim + (255,)), (0, 0), glow); shadow(base, M, 8, 10, 14, .85)
    base.alpha_composite(L)
    inner = Image.fromarray(np.clip(np.array(M).astype(int) - np.array(M.filter(ImageFilter.GaussianBlur(4 * SS))).astype(int), 0, 255).astype("uint8")).point(lambda v: int(v * .9)); base.paste(Image.new("RGBA", base.size, (255, 226, 168, 255)), (0, 0), inner)
    return M
def dark(base, fn, al=.9):
    y, x = np.mgrid[0:H, 0:W]; k = np.clip(fn(x / SS, y / SS), 0, 1) * al * 255; base.paste(Image.new("RGBA", base.size, (10, 9, 8, 255)), (0, 0), Image.fromarray(k.astype("uint8")))
def word(base, runs, xy, size, anchor="l", stroke=0, sh=True, name="anton"):
    """runs = [(text, colour)]; xy = left (or centre) x and CAP TOP y"""
    f = font(name, size); d = ImageDraw.Draw(base); tot = sum(d.textlength(t, font=f) for t, _ in runs); x = xy[0] * SS - (tot / 2 if anchor == "m" else 0); top = f.getbbox("H")[1]; y = xy[1] * SS - top
    M = Image.new("L", base.size, 0); md = ImageDraw.Draw(M); xx = x
    for t, _ in runs: md.text((xx, y), t, font=f, fill=255, stroke_width=stroke * SS); xx += d.textlength(t, font=f)
    if sh: shadow(base, M, 0, 0, 12, .8); shadow(base, M, 5, 7, 3, 1)
    if stroke: base.paste(Image.new("RGBA", base.size, (12, 10, 9, 255)), (0, 0), M)
    for t, c in runs: d.text((x, y), t, font=f, fill=c + (255,)); x += d.textlength(t, font=f)
    b = f.getbbox("H"); return tot / SS, (b[3] - b[1]) / SS
def fit(text, width, name="anton"):
    f = font(name, 100); return 100 * width * SS / ImageDraw.Draw(Image.new("L", (9, 9))).textlength(text, font=f)
def plate(base, text, xy, size, anchor="m"):
    """the film's date plate: cream engraved card, dark hairline"""
    f = font("cinzel", size); d = ImageDraw.Draw(base); w = d.textlength(text, font=f); h = size * SS * 1.75; x = xy[0] * SS - (w / 2 if anchor == "m" else 0); y = xy[1] * SS; r = [x - 16 * SS, y, x + w + 16 * SS, y + h]
    M = Image.new("L", base.size, 0); ImageDraw.Draw(M).rounded_rectangle(r, 5 * SS, fill=255); shadow(base, M, 4, 6, 5, .8); d.rounded_rectangle(r, 5 * SS, fill=(226, 214, 178, 255), outline=(60, 46, 26, 255), width=SS); d.rounded_rectangle([r[0] + 4 * SS, r[1] + 4 * SS, r[2] - 4 * SS, r[3] - 4 * SS], 3 * SS, outline=(120, 98, 60, 255), width=SS)
    d.text(((r[0] + r[2]) / 2, (r[1] + r[3]) / 2), text, font=f, fill=(34, 24, 14, 255), anchor="mm")
def save(base, n):
    im = base.convert("RGB").resize((1280, 720), Image.LANCZOS); a = np.array(im).astype(np.float32); a += rng.normal(0, 2.2, a.shape[:2])[..., None]; Image.fromarray(np.clip(a, 0, 255).astype("uint8")).save(f"youtube/thumb_{n}.jpg", quality=93); print("youtube/thumb_%s.jpg" % n)

# 9 April 1865 (the film's m3c): Lee's army in the pocket at the Court House; cavalry + Ord / V Corps across the road west, Meade's corps behind
def army(b, f, w, units):
    for p in sorted(units, key=lambda q: q[0][1]): unit(b, f(p[0]), BLUE if p[1] == "b" else RED, p[2], w)
def card(b, xy, w, fr=RED):
    """Lee as the film's banner shows him: the photograph in a red frame"""
    L_ = LEE(); q = Image.new("RGBA", L_.size, (58, 44, 34, 255)); q.alpha_composite(L_); q = q.crop((172, 88, 452, 424)); h = w * 336 / 280; q = q.resize((int(w * SS), int(h * SS)), Image.LANCZOS)
    G = np.array(q.convert("L")); bh = cv2.morphologyEx(G, cv2.MORPH_BLACKHAT, np.ones((13, 13), np.uint8)); hd = (np.mgrid[0:G.shape[0], 0:G.shape[1]][0] < .37 * G.shape[0]) & (cv2.blur(G, (45, 45)) > 140); G = cv2.inpaint(G, cv2.dilate(((bh > 18) & hd & (np.mgrid[0:G.shape[0], 0:G.shape[1]][1] < .67 * G.shape[1])).astype(np.uint8) * 255, np.ones((3, 3))), 5, cv2.INPAINT_TELEA); g = G.astype(np.float32) / 255; g = np.clip(g ** 1.05 * 1.12, 0, 1)[..., None]; q = Image.fromarray((g * np.array([252, 232, 200])).astype("uint8")).convert("RGBA")
    e = 9 * SS; o = Image.new("RGBA", (q.width + 2 * e, q.height + 2 * e), fr + (255,)); o.paste(q, (e, e)); ImageDraw.Draw(o).rectangle([0, 0, o.width - 1, o.height - 1], outline=(18, 14, 12, 255), width=2 * SS); ImageDraw.Draw(o).rectangle([e - SS, e - SS, o.width - e, o.height - e], outline=GOLD + (255,), width=SS)
    x, y = int(xy[0] * SS - o.width / 2), int(xy[1] * SS - o.height / 2); M = Image.new("L", b.size, 0); M.paste(255, (x, y, x + o.width, y + o.height)); shadow(b, M, 6, 9, 7, .9); b.alpha_composite(o, (x, y))
PX = lambda p: (p[0] * SS, p[1] * SS)   # screen px: the film's m3c order (cavalry + Ord across the road west, V Corps south, Meade north-east), spaced for a phone
def A():
    b, f = scene([(500, 225), (1140, 225), (1060, 585), (590, 585)], (800, 215, 420), 1.6)
    dark(b, lambda x, y: np.maximum((y - 480) / 110, (330 - x) / 380), .93); dark(b, lambda x, y: (x - 1130) / 150, .55)
    army(b, PX, 156, [((500, 104), "b", "cav"), ((494, 236), "b", "cav"), ((552, 366), "b", "inf"), ((718, 452), "b", "inf"), ((1164, 96), "b", "inf"),
        ((1034, 236), "r", "inf"), ((896, 446), "r", "inf")])
    card(b, (796, 200), 280)
    portrait(b, CUS(), 335, FC, (226, 24), (255, 230, 194), (255, 190, 96), (66, 92, 150))
    dark(b, lambda x, y: (y - 500) / 90, .9)
    word(b, [("HE CORNERED ", CREAM), ("LEE.", (236, 40, 40))], (640, 536), fit("HE CORNERED LEE.", 1210), "m", 4); save(b, "A")
def B():
    b, f = scene([(505, 95), (1105, 95), (1045, 446), (565, 446)], (650, 560, 460), 1.6)
    dark(b, lambda x, y: np.abs(x - 640) / 520 - .45, .8); dark(b, lambda x, y: (440 - y) / 160, .52)
    army(b, PX, 128, [((562, 504), "b", "cav"), ((834, 504), "b", "inf"), ((698, 588), "r", "inf"), ((698, 674), "b", "inf")])
    portrait(b, LEE(), 352, FL, (1112, 58), (255, 232, 198), (150, 40, 30), None, True, .25); portrait(b, CUS(), 362, FC, (236, 34), (255, 230, 194), (60, 90, 170), (66, 92, 150), False, .25)
    word(b, [("HE", CREAM)], (690, 14), 122, "m", 4); word(b, [("CORNERED", CREAM)], (690, 132), fit("CORNERED", 510), "m", 4); word(b, [("LEE.", (236, 40, 40))], (690, 260), 204, "m", 4)
    save(b, "B")
def strip(base, runs, x, y, size, pad=12, col=CREAM):
    f = font("anton", size); d = ImageDraw.Draw(base); w = sum(d.textlength(t, font=f) for t, _ in runs) / SS; b = f.getbbox("H"); ch = (b[3] - b[1]) / SS; r = [x * SS, y * SS, (x + w + 2 * pad) * SS, (y + ch + 2 * pad) * SS]
    M = Image.new("L", base.size, 0); ImageDraw.Draw(M).rectangle(r, fill=255); shadow(base, M, 5, 7, 5, .85); d.rectangle(r, fill=col + (255,)); word(base, runs, (x + pad, y + pad), size, sh=False); return y + ch + 2 * pad
def sweep(b, P, w0, w1, col=(38, 96, 226)):
    """one thick tapered arrow along a smooth path, dark edge + cast shadow; the last point is the tip"""
    P = np.array(P, float) * SS; t = np.linspace(0, 1, 120)[:, None]; Q = (1 - t) ** 2 * P[0] + 2 * t * (1 - t) * P[1] + t ** 2 * P[2]; v = np.gradient(Q, axis=0); v /= np.linalg.norm(v, axis=1)[:, None]; n = np.c_[-v[:, 1], v[:, 0]]
    hl = w1 * 1.35 * SS; c = np.argmin(np.abs(np.linalg.norm(Q - Q[-1], axis=1) - hl)); w = (w0 + (w1 - w0) * t[:c + 1, 0]) * SS / 2; L_ = Q[:c + 1] + n[:c + 1] * w[:, None]; R_ = Q[:c + 1] - n[:c + 1] * w[:, None]; h = w1 * .95 * SS
    poly = [tuple(p) for p in L_] + [tuple(Q[c] + n[c] * h), tuple(Q[-1]), tuple(Q[c] - n[c] * h)] + [tuple(p) for p in R_[::-1]]
    M = Image.new("L", b.size, 0); ImageDraw.Draw(M).polygon(poly, fill=255); E_ = M.filter(ImageFilter.MaxFilter(5 * SS * 2 // 2 * 2 - 1)); shadow(b, E_, 6, 10, 7, .85); b.paste(Image.new("RGBA", b.size, (14, 14, 20, 255)), (0, 0), E_)
    m = np.array(b.convert("L")).astype(np.float32); tx = 1 + cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.6 * SS)[..., None] * .35   # the map's own grain shows through, like paint on the map
    e = np.array(M.filter(ImageFilter.MinFilter(6 * SS + 1))).astype(np.float32); ed = np.clip((np.array(M) - cv2.GaussianBlur(e, (0, 0), 1.5 * SS)) / 255, 0, 1)[..., None]
    g = tx * np.array(col)[None, None] * (np.linspace(1.12, .82, H)[:, None, None]) + ed * np.array([70, 84, 70]); b.paste(Image.fromarray(np.clip(g, 0, 255).astype("uint8")).convert("RGBA"), (0, 0), M)
TEX = None
def C():
    b, f = scene([(500, 225), (1140, 225), (1060, 585), (590, 585)], (820, 230, 430), 1.6)
    dark(b, lambda x, y: np.maximum((y - 480) / 110, (330 - x) / 380), .93); dark(b, lambda x, y: (x - 1150) / 140, .5)
    global TEX; TEX = np.array(b.convert('L')).astype(np.float32)
    army(b, PX, 116, [((492, 60), "b", "cav"), ((482, 142), "b", "cav"), ((478, 452), "b", "inf"), ((1204, 52), "b", "inf"), ((1086, 318), "r", "inf"), ((1086, 402), "r", "inf")])
    sweep(b, [(424, 318), (548, 300), (672, 252)], 40, 78); sweep(b, [(546, 446), (790, 498), (812, 408)], 26, 66); sweep(b, [(1330, 104), (1170, 104), (1022, 206)], 34, 90)
    card(b, (842, 208), 288)
    portrait(b, CUS(), 335, FC, (226, 24), (255, 230, 194), (255, 190, 96), (66, 92, 150))
    dark(b, lambda x, y: (y - 500) / 90, .9)
    word(b, [("HE CORNERED ", CREAM), ("LEE.", (236, 40, 40))], (640, 536), fit("HE CORNERED LEE.", 1210), "m", 4); save(b, "C")
if __name__ == "__main__":
    FC = (420, 58, 368); FL = (310, 113, 400)
    for n in sys.argv[1:] or ["A", "B", "C"]: globals()[n]()
