"""Custer #23: three NEW thumbnails (owner 2026-12-24: "create new thumbnails... the other versions of the two... and one like
the first film that we did, the guy in the red background").
  R  the In The Margins look (Little Bighorn A): our map, unit boxes, one red route, two caption strips, the head on a red disc
  A2 the Back Door look, new: a new painted aerial (road to the court house, the station), bigger blocks, one sweep, red band
  B2 the Grand Maneuver look, new: navy map, colour portrait, the word, seal -> arrow -> the white flag of truce
Word (true, in the film): HE CORNERED LEE. Portrait: the real 1865 Brady photograph (cut, toned, mirrored), and the colour
repaint of the same photograph already used on the film's B.
usage: python3 make_thumbs_new_cu.py OUTDIR"""
import math, sys, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps, ImageChops
OUT = sys.argv[1]; R = "/home/user/battle-maps/custer"; HERE = f"{R}/youtube/thumb"
W, H = 1280, 720; AN = f"{R}/tools/Anton-Regular.ttf"; OS_ = f"{R}/tools/oswald-latin-700-normal.ttf"; CIN = f"{R}/tools/cinzel-600.ttf"
CREAM = (246, 238, 218); RED = (212, 71, 47); NAVY = (30, 63, 148); INK = (22, 14, 10)
F = lambda p, s: ImageFont.truetype(p, s)
def blur(im, r): return im.filter(ImageFilter.GaussianBlur(r))
def shadow_of(layer, off=(5, 7), r=7, a=0.6):
    sh = Image.new("RGBA", layer.size, (0, 0, 0, 0)); al = layer.split()[3].point(lambda v: int(v * a)); blk = Image.new("RGBA", layer.size, (0, 0, 0, 255)); blk.putalpha(al)
    sh.alpha_composite(blk, off); return blur(sh, r)
def put(im, layer, sh=True, **k):
    if sh: im.alpha_composite(shadow_of(layer, **k))
    im.alpha_composite(layer); return im
# ---------------- portraits
def sepia_cut(face_h, flip=True):
    """the 1865 photograph, cut (rembg) and toned; the head (hair top to beard) is rows 63..395 of the 920x1020 crop, centred on x 340"""
    c = Image.open(f"{HERE}/custer_1865_cut.png").convert("RGBA"); a = c.split()[3]; g = ImageOps.autocontrast(c.convert("L"), cutoff=1); g = g.point([int(255 * (i / 255) ** 1.22) for i in range(256)]); g = ImageEnhance.Contrast(g).enhance(1.16)
    rgb = ImageOps.colorize(g, (24, 15, 9), (247, 233, 205), mid=(150, 118, 84)); a = a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    rgb = rgb.convert("RGBA"); rgb.putalpha(a)
    if flip: rgb = rgb.transpose(Image.FLIP_LEFT_RIGHT)
    s = face_h / 332.0; return rgb.resize((int(rgb.width * s), int(rgb.height * s)), Image.LANCZOS), s
def face_xy(s, flip=True):          # face centre and hair top in the scaled cut
    fx = 340; return ((920 - fx) if flip else fx) * s, 63 * s
# ---------------- unit blocks (our film's boxes: cream edge, type mark, soft shadow)
def block(im, c, col, w, h, ang=0, kind="inf"):
    S = 4; B = int(max(w, h) * 2.2); lay = Image.new("RGBA", (B * S, B * S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); cx = cy = B * S / 2
    x0, y0, x1, y1 = cx - w * S / 2, cy - h * S / 2, cx + w * S / 2, cy + h * S / 2; e = max(2.0, h * 0.11) * S
    d.rectangle([x0 - e, y0 - e, x1 + e, y1 + e], fill=CREAM + (255,)); d.rectangle([x0, y0, x1, y1], fill=col + (255,))
    d.rectangle([x0, y0, x1, y0 + (y1 - y0) * 0.22], fill=tuple(min(255, int(v * 1.18 + 10)) for v in col) + (255,))
    lw = int(max(2.0, h * 0.10) * S)
    if kind == "cav": d.line([x0, y1, x1, y0], fill=CREAM + (255,), width=lw)
    else: d.line([x0, y0, x1, y1], fill=CREAM + (255,), width=lw); d.line([x0, y1, x1, y0], fill=CREAM + (255,), width=lw)
    d.rectangle([x0 - e, y0 - e, x1 + e, y1 + e], outline=INK + (255,), width=int(1.2 * S))
    lay = lay.rotate(ang, resample=Image.BICUBIC).resize((B, B), Image.LANCZOS); full = Image.new("RGBA", im.size, (0, 0, 0, 0)); full.alpha_composite(lay, (int(c[0] - B / 2), int(c[1] - B / 2)))
    return put(im, full, off=(3, 5), r=4, a=0.7)
def strip(im, xy, text, size, fg=INK, bg=CREAM, red_from=None, pad=(16, 6), font=AN, hair=(196, 160, 96)):
    """a caption strip: text on a cream plate with a gold hairline; words from red_from on are red"""
    f = F(font, size); d = ImageDraw.Draw(im); x, y = xy; tw = d.textlength(text, font=f); asc, desc = f.getmetrics(); hgt = int(size * 1.06)
    lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); dl = ImageDraw.Draw(lay); box = [x, y, x + tw + 2 * pad[0], y + hgt + 2 * pad[1]]
    dl.rectangle(box, fill=bg + (255,)); dl.rectangle([box[0] + 4, box[1] + 4, box[2] - 4, box[3] - 4], outline=hair + (255,), width=2)
    ty = y + pad[1] + (hgt - asc) / 2 - size * 0.02
    if red_from is None: dl.text((x + pad[0], ty), text, font=f, fill=fg + (255,))
    else:
        a, b = text[:red_from], text[red_from:]; dl.text((x + pad[0], ty), a, font=f, fill=fg + (255,)); dl.text((x + pad[0] + dl.textlength(a, font=f), ty), b, font=f, fill=(196, 30, 32, 255))
    put(im, lay, off=(4, 6), r=6, a=0.75); return box
def tag(im, c, text, size=30, ang=-2, arrow=None):
    """a torn parchment tag (cream paper, dark ink)"""
    f = F(OS_, size); tw = int(ImageDraw.Draw(im).textlength(text, font=f)); w, h = tw + 40, int(size * 1.7); rng = np.random.default_rng(len(text) * 7 + size)
    lay = Image.new("RGBA", (w + 20, h + 20), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); top = [(10 + i * w / 12 + rng.uniform(-2, 2), 10 + rng.uniform(-3, 3)) for i in range(13)]; bot = [(10 + i * w / 12 + rng.uniform(-2, 2), 10 + h + rng.uniform(-3, 3)) for i in range(13)][::-1]
    d.polygon(top + bot, fill=(232, 216, 178, 255)); d.line(top + bot + [top[0]], fill=(96, 70, 40, 255), width=2); d.text((10 + w / 2, 10 + h / 2), text, font=f, fill=(34, 22, 12, 255), anchor="mm")
    lay = lay.rotate(ang, resample=Image.BICUBIC, expand=True); full = Image.new("RGBA", im.size, (0, 0, 0, 0)); full.alpha_composite(lay, (int(c[0] - lay.width / 2), int(c[1] - lay.height / 2)))
    return put(im, full, off=(4, 6), r=5, a=0.7)
def bez(p0, p1, p2, n=80): return [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]) for t in np.linspace(0, 1, n)]
def sweep(im, pts, w0, w1, fill=(244, 236, 214), edge=(40, 26, 16), grunge=True):
    """one thick sweep arrow along a polyline (width w0 -> w1), with a head"""
    P = pts; N = len(P); L, Rr = [], []
    for i in range(N - 6):
        a_, b_ = P[max(i - 1, 0)], P[min(i + 1, N - 1)]; ang = math.atan2(b_[1] - a_[1], b_[0] - a_[0]); w = (w0 + (w1 - w0) * i / N) / 2
        L.append((P[i][0] + math.cos(ang + math.pi / 2) * w, P[i][1] + math.sin(ang + math.pi / 2) * w)); Rr.append((P[i][0] - math.cos(ang + math.pi / 2) * w, P[i][1] - math.sin(ang + math.pi / 2) * w))
    ang = math.atan2(P[-1][1] - P[-8][1], P[-1][0] - P[-8][0]); ex, ey = P[N - 7]; hw, hl = w1 * 1.15, w1 * 1.75
    head = [(ex + math.cos(ang + math.pi / 2) * hw, ey + math.sin(ang + math.pi / 2) * hw), (ex + math.cos(ang) * hl, ey + math.sin(ang) * hl), (ex - math.cos(ang + math.pi / 2) * hw, ey - math.sin(ang + math.pi / 2) * hw)]
    poly = L + head + Rr[::-1]; lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay); d.polygon(poly, fill=fill + (255,)); d.line(poly + [poly[0]], fill=edge + (255,), width=3)
    if grunge:
        rng = np.random.default_rng(3); n = cv2.GaussianBlur(rng.random((H // 3, W // 3)).astype(np.float32), (0, 0), 2.2); n = cv2.resize((n - n.min()) / (n.max() - n.min()), (W, H))
        a = np.array(lay.split()[3]).astype(np.float32) * np.clip(0.55 + 1.4 * (n - 0.30), 0.35, 1.0); lay.putalpha(Image.fromarray(a.astype(np.uint8)))
    return put(im, lay, off=(5, 8), r=7, a=0.65)
def vignette(im, cx, cy, rx, ry, k=0.6):
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); v = 1 - k * np.clip(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2, 0, 1)
    a = np.array(im.convert("RGB")).astype(np.float32) * v[..., None]; return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert("RGBA")
# =====================================================================================================================
def thumb_R():
    """the head on the red disc, our map, the road blocked"""
    Z = 256 * 2 ** 14; OX, OY = 1177508, 1626372
    def ll(lat, lon): x = (lon + 180) / 360 * Z - OX; s = math.sin(math.radians(lat)); y = (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * Z - OY; return x, y
    sc = 0.66; st = ll(37.3571, -78.8253); X0, Y0 = st[0] - 214 / sc, st[1] - 378 / sc           # the station lands at thumb (214, 378)
    g2t = lambda lat, lon: ((ll(lat, lon)[0] - X0) * sc, (ll(lat, lon)[1] - Y0) * sc)
    m = Image.open(f"{R}/assets/appo.jpg").convert("RGB"); box = (int(X0), int(Y0), int(X0 + W / sc), int(Y0 + H / sc)); assert box[0] >= 0 and box[1] >= 0 and box[2] <= m.width and box[3] <= m.height, box
    rel = np.array(m.crop(box).resize((W, H), Image.LANCZOS).convert("L")).astype(np.float32) / 255; rel = (rel - rel.mean()) / (rel.std() + 1e-6)
    rng = np.random.default_rng(23); n = cv2.GaussianBlur(rng.random((H, W)).astype(np.float32), (0, 0), 1.2); n = (n - n.mean()) / n.std()
    lum = np.clip(0.34 + 0.10 * rel + 0.012 * n, 0, 1); base = np.stack([lum * 0.78, lum * 0.90, lum * 0.47], -1)                   # our green ground with painted relief
    wood = cv2.GaussianBlur(rng.random((H // 8, W // 8)).astype(np.float32), (0, 0), 2.0); wood = cv2.resize(wood, (W, H)); wood = np.clip((wood - 0.56) * 9, 0, 1)[..., None]
    base = base * (1 - 0.34 * wood)                                                                                                  # darker woods
    im = Image.fromarray(np.clip(base * 255, 0, 255).astype(np.uint8)).convert("RGBA"); im = vignette(im, 430, 300, 820, 560, 0.62)
    CH = g2t(37.3776, -78.7961); STN = g2t(37.3571, -78.8253)
    road = [g2t(37.3893, -78.7560), g2t(37.3842, -78.7760), CH, g2t(37.3742, -78.8085), g2t(37.3705, -78.8230), g2t(37.3690, -78.8420), g2t(37.3680, -78.8640)]   # the stage road, east to west
    rail = [g2t(37.3440, -78.7800), g2t(37.3520, -78.8050), STN, g2t(37.3620, -78.8460), g2t(37.3660, -78.8700)]                       # the South Side Railroad
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    rp = bez(road[0], road[1], road[2], 30) + bez(road[2], road[3], road[4], 30) + bez(road[4], road[5], road[6], 30)
    d.line(rp, fill=(60, 52, 30, 255), width=11, joint="curve"); d.line(rp, fill=(196, 180, 132, 255), width=6, joint="curve")
    lp = bez(rail[0], rail[1], rail[2], 30) + bez(rail[2], rail[3], rail[4], 30); d.line(lp, fill=(26, 20, 14, 255), width=4, joint="curve")
    for i in range(0, len(lp) - 1, 2):
        a_, b_ = lp[i], lp[i + 1]; ang = math.atan2(b_[1] - a_[1], b_[0] - a_[0]) + math.pi / 2; d.line([(a_[0] - math.cos(ang) * 6, a_[1] - math.sin(ang) * 6), (a_[0] + math.cos(ang) * 6, a_[1] + math.sin(ang) * 6)], fill=(26, 20, 14, 255), width=2)
    im.alpha_composite(lay)
    # Lee's column: the red route along the road from the east, stopped at the blue line west of the court house
    stop = g2t(37.3748, -78.8062); k = min(range(len(rp)), key=lambda i: math.hypot(rp[i][0] - stop[0], rp[i][1] - stop[1])); route = rp[:k + 1]
    gl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(gl).line(route, fill=(255, 70, 40, 150), width=20, joint="curve"); im.alpha_composite(blur(gl, 8))
    rl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(rl).line(route, fill=(214, 34, 30, 255), width=8, joint="curve"); put(im, rl, off=(2, 4), r=3, a=0.6)
    ang_r = lambda i: -math.degrees(math.atan2(rp[i + 1][1] - rp[i][1], rp[i + 1][0] - rp[i][0]))
    for i in (4, 12, 20, 28, 36): im = block(im, (rp[i][0], rp[i][1]), RED, 46, 29, ang_r(i))                 # Lee's army on the road
    bx, by = rp[k]; a0 = math.radians(-ang_r(k)) + math.pi / 2
    for o in (-84, -28, 28, 84): im = block(im, (bx - 34 + math.cos(a0) * o, by + math.sin(a0) * o), NAVY, 46, 29, 0, "cav")   # the cavalry across it
    for o in ((-30, 34), (26, 40)): im = block(im, (STN[0] + o[0], STN[1] + o[1]), NAVY, 44, 28, 8, "cav")      # and at the station
    d = ImageDraw.Draw(im); d.ellipse([bx - 13, by - 13, bx + 13, by + 13], fill=(255, 236, 200, 255), outline=(120, 16, 14, 255), width=4)
    im = tag(im, (bx - 196, by - 132), "LEE'S LAST ROAD WEST", 27, -3); im = tag(im, (STN[0] + 150, STN[1] - 34), "APPOMATTOX STATION", 25, 2)
    # the disc and the head
    cx, cy, rad = 1012, 404, 322; disc = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dd = ImageDraw.Draw(disc)
    dd.ellipse([cx - rad - 9, cy - rad - 9, cx + rad + 9, cy + rad + 9], fill=(214, 172, 92, 255)); dd.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=(150, 20, 24, 255))
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); gr = np.clip(1 - np.hypot(xx - (cx - 60), yy - (cy - 90)) / (rad * 1.5), 0, 1)
    hi = Image.new("RGBA", (W, H), (226, 60, 44, 0)); hi.putalpha(Image.fromarray((gr * 120).astype(np.uint8))); mk = Image.new("L", (W, H), 0); ImageDraw.Draw(mk).ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=255)
    hi.putalpha(ImageChops.multiply(hi.split()[3], mk)); disc.alpha_composite(hi); put(im, disc, off=(-8, 10), r=14, a=0.7)
    p, s = sepia_cut(352); fx, fy = face_xy(s); px, py = int(cx + 4 - fx), int(34 - fy)
    pl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); pl.alpha_composite(p, (px, py)); keep = Image.new("L", (W, H), 0); dk = ImageDraw.Draw(keep); dk.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=255); dk.rectangle([cx - rad, 0, cx + rad, cy], fill=255)
    pl.putalpha(ImageChops.multiply(pl.split()[3], keep)); put(im, pl, off=(-10, 8), r=12, a=0.55)
    ring = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(ring); dr.arc([cx - rad - 5, cy - rad - 5, cx + rad + 5, cy + rad + 5], 20, 160, fill=(214, 172, 92, 255), width=9); im.alpha_composite(ring)   # the ring passes over the shoulders at the bottom
    # captions
    b1 = strip(im, (34, 462), "LAST IN HIS CLASS", 74); b2 = strip(im, (34, b1[3] + 8), "HE CORNERED LEE", 74, red_from=3)
    f = F(OS_, 27); d = ImageDraw.Draw(im); t = "BEFORE THE LITTLE BIGHORN  ·  1863–1865"; tw = d.textlength(t, font=f); d.rectangle([34, b2[3] + 8, 34 + tw + 28, b2[3] + 8 + 42], fill=(18, 14, 12, 235)); d.text((48, b2[3] + 8 + 21), t, font=f, fill=CREAM + (255,), anchor="lm")
    return im.convert("RGB")
# =====================================================================================================================
def thumb_A2():
    """Back Door, new: the stage road to the court house, the station, the cavalry swung across the road"""
    bg = Image.open(f"{HERE}/bg_aerial_new.jpg").convert("RGB"); x0, y0, cw = 0, 40, 1880; ch = cw * H / W; k = W / cw
    im = bg.crop((x0, y0, x0 + cw, int(y0 + ch))).resize((W, H), Image.LANCZOS); im = ImageEnhance.Contrast(im).enhance(1.06); im = ImageEnhance.Color(im).enhance(1.05).convert("RGBA")
    T = lambda x, y: ((x - x0) * k, (y - y0) * k)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); dark = np.clip((xx - 700) / 420, 0, 1) ** 1.3 * 0.86; a = np.array(im.convert("RGB")).astype(np.float32) * (1 - dark)[..., None] + np.array([14, 9, 6], np.float32) * dark[..., None]
    bot = np.clip((yy - 520) / 240, 0, 1) * 0.35; a = a * (1 - bot)[..., None]; im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert("RGBA")
    road = [T(905, 232), T(930, 330), T(890, 400), T(760, 450), T(690, 520), T(640, 600), T(500, 660), T(520, 740)]                # from the village down toward us (source px)
    sm = []
    for i in range(len(road) - 2): sm += bez(((road[i][0] + road[i + 1][0]) / 2, (road[i][1] + road[i + 1][1]) / 2), road[i + 1], ((road[i + 1][0] + road[i + 2][0]) / 2, (road[i + 1][1] + road[i + 2][1]) / 2), 14)
    def at(t): i = min(len(sm) - 2, int(t * (len(sm) - 1))); return sm[i], -math.degrees(math.atan2(sm[i + 1][1] - sm[i][1], sm[i + 1][0] - sm[i][0]))
    for j, t in enumerate((0.02, 0.15, 0.28, 0.42, 0.58)):                                                                           # Lee's column, growing toward us
        (x, y), ang = at(t); s_ = 0.62 + 0.40 * t / 0.58; im = block(im, (x, y), RED, 50 * s_, 31 * s_, ang)
    (bx, by), ang = at(0.80); a0 = math.radians(-ang) + math.pi / 2
    arrow = bez((742, 512), (600, 566), (bx + 92, by + 34), 70); im = sweep(im, arrow, 50, 24)                                  # the cavalry's swing, from the station side
    for o in (-124, -62, 0, 62, 124): im = block(im, (bx + math.cos(a0) * o, by + math.sin(a0) * o + 2), NAVY, 58, 36, 0, "cav")
    im = tag(im, (318, 150), "LEE'S LAST ROAD WEST", 30, -3); im = tag(im, (668, 356), "APPOMATTOX STATION", 26, 2)
    p, s = sepia_cut(420); fx, fy = face_xy(s); px, py = int(1058 - fx), int(16 - fy); pl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); pl.alpha_composite(p, (px, py))
    al = np.array(pl.split()[3]).astype(np.float32) * np.clip((H - 4 - yy) / 90, 0, 1); pl.putalpha(Image.fromarray(al.astype(np.uint8))); put(im, pl, off=(-12, 8), r=14, a=0.7)
    # the red brush band and the word
    rng = np.random.default_rng(11); band = Image.new("RGBA", (W, H), (0, 0, 0, 0)); db = ImageDraw.Draw(band); x1 = 742; y_t, y_b = 566, 700
    top = [(i * x1 / 40, y_t + rng.uniform(-7, 7)) for i in range(41)]; right = [(x1 + rng.uniform(-14, 16), y_t + j * (y_b - y_t) / 12) for j in range(13)]; bot = [(i * x1 / 40, y_b + rng.uniform(-6, 6)) for i in range(40, -1, -1)]
    db.polygon([(0, y_t)] + top + right + bot + [(0, y_b)], fill=(186, 26, 30, 255))
    n = cv2.GaussianBlur(rng.random((H // 2, W // 2)).astype(np.float32), (0, 0), 1.6); n = cv2.resize((n - n.min()) / (n.max() - n.min()), (W, H)); al = np.array(band.split()[3]).astype(np.float32) * np.clip(0.80 + 0.9 * (n - 0.35), 0.72, 1.0); band.putalpha(Image.fromarray(al.astype(np.uint8)))
    put(im, band, off=(4, 8), r=8, a=0.7); f = F(AN, 116); d = ImageDraw.Draw(im); d.text((36 + 4, 574 + 5), "HE CORNERED LEE.", font=f, fill=(60, 6, 8, 255)); d.text((36, 574), "HE CORNERED LEE.", font=f, fill=CREAM + (255,))
    return im.convert("RGB")
# =====================================================================================================================
def thumb_B2():
    """Grand Maneuver, new: navy map, colour portrait, the word, the seal -> the arrow -> the white flag"""
    rng = np.random.default_rng(42); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    n1 = cv2.resize(cv2.GaussianBlur(rng.random((H // 16, W // 16)).astype(np.float32), (0, 0), 3), (W, H)); n1 = (n1 - n1.min()) / (n1.max() - n1.min())
    base = np.stack([14 + 16 * n1, 30 + 26 * n1, 74 + 46 * n1], -1); im = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert("RGBA")
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    for i in range(9):                                                                                                               # faint map hairlines (rivers and roads)
        x, y = rng.uniform(250, W), rng.uniform(0, H); pts = [(x, y)]; ang = rng.uniform(0, 6.28)
        for _ in range(40): ang += rng.uniform(-0.35, 0.35); x += math.cos(ang) * 26; y += math.sin(ang) * 26; pts.append((x, y))
        d.line(pts, fill=(96, 140, 210, 70), width=2, joint="curve")
    im.alpha_composite(lay); im = vignette(im, 760, 330, 900, 620, 0.55)
    # the word
    f = F(AN, 168); d = ImageDraw.Draw(im)
    for j, (t, y) in enumerate((("HE CORNERED", 4), ("LEE.", 168))):
        tw = d.textlength(t, font=f); x = W - 34 - tw if j == 0 else W - 34 - d.textlength("HE CORNERED", font=f) + (d.textlength("HE CORNERED", font=f) - tw) / 2
        d.text((x + 5, y + 7), t, font=f, fill=(4, 10, 26, 255)); d.text((x, y), t, font=f, fill=CREAM + (255,))
    f2 = F(CIN, 44); t = "THEN CAME THE WHITE FLAG"; x = 578; sp = (W - 40 - x - sum(d.textlength(c, font=f2) for c in t)) / (len(t) - 1)
    for c in t: d.text((x, 366), c, font=f2, fill=(226, 214, 186, 255)); x += d.textlength(c, font=f2) + sp
    # the seal (red wax, crossed sabres)
    sx, sy, sr = 716, 566, 70; seal = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ds = ImageDraw.Draw(seal)
    ds.polygon([(sx + math.cos(t_) * (sr + 9 * math.sin(t_ * 9) + 3), sy + math.sin(t_) * (sr + 9 * math.sin(t_ * 9) + 3)) for t_ in np.linspace(0, 6.283, 180)], fill=(150, 18, 22, 255))
    ds.ellipse([sx - sr + 10, sy - sr + 10, sx + sr - 10, sy + sr - 10], fill=(186, 28, 30, 255), outline=(110, 10, 14, 255), width=4)
    hl_ = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(hl_).ellipse([sx - sr + 22, sy - sr + 18, sx + 4, sy - 12], fill=(246, 130, 110, 90)); seal.alpha_composite(blur(hl_, 6))
    for sg in (-1, 1):                                                                                                               # two curved sabres
        pts = [(sx + sg * (-44 + 88 * t_), sy + 34 - 68 * t_ - 14 * math.sin(t_ * math.pi)) for t_ in np.linspace(0, 1, 24)]
        ds.line(pts, fill=(34, 26, 22, 255), width=11, joint="curve"); ds.line(pts, fill=(226, 228, 232, 255), width=6, joint="curve")
        hx, hy = pts[0]; ds.line([(hx - 12, hy - 4), (hx + 12, hy + 6)], fill=(214, 172, 92, 255), width=6); ds.ellipse([hx - 8 - sg * 6, hy + 2, hx + 8 - sg * 6, hy + 18], outline=(214, 172, 92, 255), width=4)
    put(im, seal, off=(4, 8), r=9, a=0.7)
    # the white flag of truce
    fx_, fy_ = 1076, 548; fl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); df = ImageDraw.Draw(fl); glow = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(glow).ellipse([fx_ - 150, fy_ - 110, fx_ + 190, fy_ + 150], fill=(150, 196, 255, 110)); im.alpha_composite(blur(glow, 46))
    df.line([(fx_ - 62, fy_ - 96), (fx_ - 36, fy_ + 112)], fill=(60, 40, 24, 255), width=11); df.line([(fx_ - 62, fy_ - 96), (fx_ - 36, fy_ + 112)], fill=(128, 92, 56, 255), width=5)
    Wf, Hf, x0f, y0f, cols = 214, 126, fx_ - 52, fy_ - 90, 107
    def edge(u):
        ph = 2 * math.pi * 1.25 * u + 0.4; yo = 15 * (0.35 + 0.65 * u) * math.sin(ph) + 24 * u
        return x0f + u * Wf, y0f + yo, y0f + Hf * (1 - 0.05 * u) + yo + 7 * u * math.sin(ph + 0.6)
    for i in range(cols):                                                                                                            # the cloth, lit by its own folds
        xa, ta, ba = edge(i / cols); xb, tb, bb = edge((i + 1) / cols); sh = 0.89 + 0.11 * math.cos(2 * math.pi * 1.25 * (i + 0.5) / cols + 1.3)
        df.polygon([(xa, ta), (xb + 1, tb), (xb + 1, bb), (xa, ba)], fill=tuple(int(v * sh) for v in (254, 251, 243)) + (255,))
    ol = [edge(i / 40)[:2] for i in range(41)] + [(edge(i / 40)[0], edge(i / 40)[2]) for i in range(40, -1, -1)]; df.line(ol + [ol[0]], fill=(96, 104, 124, 255), width=3, joint="curve")
    put(im, fl, off=(5, 8), r=8, a=0.6)
    # the arrow between them
    ar = bez((sx + 92, sy - 4), (850, 470), (fx_ - 100, fy_ + 6), 70); g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).line(ar[:-6], fill=(120, 190, 255, 200), width=30, joint="curve"); im.alpha_composite(blur(g, 12))
    im = sweep(im, ar, 26, 22, fill=(150, 206, 255), edge=(20, 50, 110), grunge=False)
    f3 = F(OS_, 30); d = ImageDraw.Draw(im)
    for (x, y, t) in ((sx, sy + sr + 36, "APPOMATTOX STATION"), (fx_ + 44, sy + sr + 36, "9 APRIL 1865")): d.text((x + 2, y + 3), t, font=f3, fill=(4, 10, 26, 255), anchor="mm"); d.text((x, y), t, font=f3, fill=CREAM + (255,), anchor="mm")
    # the colour portrait (the repaint of the 1865 photograph already used on the film's B), tighter and larger
    src = Image.open(f"{R}/youtube/thumb/custer_oil_cut.png").convert("RGBA"); s = 0.76; p = src.resize((int(src.width * s), int(src.height * s)), Image.LANCZOS)   # head centre x~850, hair top y~8 in the source
    px, py = int(198 - 850 * s), int(50 - 8 * s); pl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); pl.alpha_composite(p, (px, py)); al = np.array(pl.split()[3]).astype(np.float32) * np.clip((H - 2 - yy) / 60, 0, 1); pl.putalpha(Image.fromarray(al.astype(np.uint8)))
    put(im, pl, off=(12, 8), r=14, a=0.7)
    return im.convert("RGB")
if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, fn in (("R", thumb_R), ("A2", thumb_A2), ("B2", thumb_B2)):
        if len(sys.argv) > 2 and name not in sys.argv[2:]: continue
        fn().save(f"{OUT}/custer_new_{name}.jpg", quality=93); print("wrote", name)
