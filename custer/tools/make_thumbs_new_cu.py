"""Custer #23: three NEW thumbnails (owner 2026-12-24: "create new thumbnails... the other versions of the two... and one like
the first film that we did, the guy in the red background").
  R  the In The Margins look (Little Bighorn A): our map, unit boxes, one red route, two caption strips, the head on a red disc
  A2 the Back Door look, new: a new painted aerial (road to the court house, the station), bigger blocks, one sweep, red band
  B2 the Grand Maneuver look, new: navy map, colour portrait, the word, seal -> arrow -> the white flag of truce
Word (true, in the film): HE CORNERED LEE. Portrait: the real 1865 Brady photograph (cut, toned, mirrored), and the colour
repaint of the same photograph already used on the film's B.
Round 2 (two critics, 2026-12-24): R = one clear shape (the column stopped by a cavalry wall), bigger boxes and plates, two plain
labels; A2 = the invented cupola painted out, the wall lying on the ground, one long clean sweep, tags APPOMATTOX COURT HOUSE and
LEE'S WAY OUT; B2 = the word clear of the hair, a bold twist line, a painted white flag, nothing in the duration-badge corner.
usage: python3 make_thumbs_new_cu.py OUTDIR [R A2 B2]"""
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
    A = np.array(a); dist = cv2.distanceTransform((A > 128).astype(np.uint8), cv2.DIST_L2, 3); yy, xx = np.mgrid[0:A.shape[0], 0:A.shape[1]]
    hair = ((xx < 360) & (yy < 450)) | (yy < 118)                                                  # the back and top of the hair (the face's own outline is left alone)
    hw = cv2.GaussianBlur((hair & (A > 128)).astype(np.float32), (0, 0), 9) * np.clip(1.25 - dist / 150.0, 0, 1)                   # how much each pixel belongs to the hair (soft, so nothing steps)
    G = np.array(g).astype(np.float32); G = G * (1 - hw) + np.clip((G - 150) * 1.20 + 128, 26, 255) * hw                             # more depth in the pale blond hair
    gain = np.where(hair, 0.46 + 0.54 * np.clip(dist / 22.0, 0, 1), 1.0); g = Image.fromarray(np.clip(G * gain, 0, 255).astype(np.uint8))   # the studio backdrop shone through the hair's edge
    a3 = np.clip((np.array(a.filter(ImageFilter.MinFilter(9))).astype(np.float32) - 120) * 2.4, 0, 255)                           # the soft see-through rim of the hair goes
    a = Image.fromarray(np.where(hair, a3, np.array(a.filter(ImageFilter.MinFilter(3)))).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.9))
    rgb = ImageOps.colorize(g, (24, 15, 9), (247, 233, 205), mid=(150, 118, 84))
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
def label(im, xy, text, size=32, anchor="mm", fill=CREAM):
    """a map label in the In The Margins look: cream capitals with a dark edge"""
    lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(lay).text(xy, text, font=F(OS_, size), fill=fill + (255,), anchor=anchor, stroke_width=4, stroke_fill=(20, 14, 8, 255))
    return put(im, lay, off=(3, 4), r=4, a=0.6)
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
        a = np.array(lay.split()[3]).astype(np.float32) * (np.clip(0.90 + 0.5 * (n - 0.30), 0.86, 1.0) if grunge == "light" else np.clip(0.55 + 1.4 * (n - 0.30), 0.35, 1.0)); lay.putalpha(Image.fromarray(a.astype(np.uint8)))
    return put(im, lay, off=(5, 8), r=7, a=0.65)
def vignette(im, cx, cy, rx, ry, k=0.6):
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); v = 1 - k * np.clip(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2, 0, 1)
    a = np.array(im.convert("RGB")).astype(np.float32) * v[..., None]; return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert("RGBA")
# =====================================================================================================================
def thumb_R():
    """the head on the red disc, our map, the road blocked"""
    Z = 256 * 2 ** 14; OX, OY = 1177508, 1626372
    def ll(lat, lon): x = (lon + 180) / 360 * Z - OX; s = math.sin(math.radians(lat)); y = (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * Z - OY; return x, y
    sc = 0.66; st = ll(37.3571, -78.8253); X0, Y0 = st[0] - 244 / sc, st[1] - 402 / sc           # the station would land at thumb (244, 402)
    g2t = lambda lat, lon: ((ll(lat, lon)[0] - X0) * sc, (ll(lat, lon)[1] - Y0) * sc)
    m = Image.open(f"{R}/assets/appo.jpg").convert("RGB"); box = (int(X0), int(Y0), int(X0 + W / sc), int(Y0 + H / sc)); assert box[0] >= 0 and box[1] >= 0 and box[3] <= m.height and box[2] - m.width < 90, box
    if box[2] > m.width: m = Image.fromarray(np.pad(np.array(m), ((0, 0), (0, box[2] - m.width), (0, 0)), mode="edge"))                # a strip past the map's east edge, hidden behind the portrait
    rel = np.array(m.crop(box).resize((W, H), Image.LANCZOS).convert("L")).astype(np.float32) / 255; rel = (rel - rel.mean()) / (rel.std() + 1e-6)
    rng = np.random.default_rng(23); n = cv2.GaussianBlur(rng.random((H, W)).astype(np.float32), (0, 0), 1.2); n = (n - n.mean()) / n.std()
    lum = np.clip(0.34 + 0.10 * rel + 0.012 * n, 0, 1); base = np.stack([lum * 0.78, lum * 0.90, lum * 0.47], -1)                   # our green ground with painted relief
    wood = cv2.GaussianBlur(rng.random((H // 8, W // 8)).astype(np.float32), (0, 0), 2.0); wood = cv2.resize(wood, (W, H)); wood = np.clip((wood - 0.56) * 9, 0, 1)[..., None]
    base = base * (1 - 0.34 * wood)                                                                                                  # darker woods
    im = Image.fromarray(np.clip(base * 255, 0, 255).astype(np.uint8)).convert("RGBA"); im = vignette(im, 430, 300, 820, 560, 0.62)
    CH = g2t(37.3776, -78.7961)
    road = [g2t(37.3893, -78.7560), g2t(37.3842, -78.7760), CH, g2t(37.3742, -78.8085), g2t(37.3705, -78.8230), g2t(37.3690, -78.8420), g2t(37.3680, -78.8640)]   # the stage road, east to west
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    rp = bez(road[0], road[1], road[2], 30) + bez(road[2], road[3], road[4], 30) + bez(road[4], road[5], road[6], 30)
    d.line(rp, fill=(60, 52, 30, 255), width=13, joint="curve"); d.line(rp, fill=(204, 188, 140, 255), width=7, joint="curve"); im.alpha_composite(lay)
    # Lee's column: the red route along the road from the east, stopped by the Union cavalry across it west of the court house (9 April 1865)
    stop = g2t(37.3748, -78.8062); k = min(range(len(rp)), key=lambda i: math.hypot(rp[i][0] - stop[0], rp[i][1] - stop[1])); route = rp[:k + 1]
    gl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(gl).line(route, fill=(255, 70, 40, 160), width=26, joint="curve"); im.alpha_composite(blur(gl, 9))
    rl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(rl).line(route, fill=(214, 34, 30, 255), width=12, joint="curve"); put(im, rl, off=(2, 4), r=3, a=0.6)
    def back(dist):                                                                                  # the point `dist` px before the stop, and the road's angle there
        acc = 0
        for i in range(k, 0, -1):
            seg = math.hypot(rp[i][0] - rp[i - 1][0], rp[i][1] - rp[i - 1][1])
            if acc + seg >= dist: return rp[i - 1], -math.degrees(math.atan2(rp[i][1] - rp[i - 1][1], rp[i][0] - rp[i - 1][0]))
            acc += seg
        return rp[0], 0
    for dist in (84, 204, 324): (x, y), a_ = back(dist); im = block(im, (x, y), RED, 69, 44, a_)                 # Lee's army on the road
    bx, by = rp[k]; th = math.atan2(rp[k + 1][1] - rp[k - 1][1], rp[k + 1][0] - rp[k - 1][0]); ux, uy = math.cos(th), math.sin(th); wx, wy = bx + ux * 52, by + uy * 52
    for o in (-62, 0, 62): im = block(im, (wx - uy * o, wy + ux * o), NAVY, 69, 44, 0, "cav")                   # the cavalry wall across it
    d = ImageDraw.Draw(im); d.ellipse([bx - 13, by - 13, bx + 13, by + 13], fill=(255, 236, 200, 255), outline=(120, 16, 14, 255), width=4)
    lx = wx - 62; ry = min(rp, key=lambda p_: abs(p_[0] - (lx - 110)))[1]                                         # the road west of the wall
    im = label(im, (lx, ry - 46), "LEE'S WAY OUT", 34, "rm"); tw_ = ImageDraw.Draw(im).textlength("LEE'S WAY OUT", font=F(OS_, 34)); ax, ay = lx - tw_ - 16, ry - 46
    arr = Image.new("RGBA", (W, H), (0, 0, 0, 0)); da = ImageDraw.Draw(arr); pts_a = [(ax, ay - 7), (ax - 22, ay - 7), (ax - 22, ay - 16), (ax - 46, ay), (ax - 22, ay + 16), (ax - 22, ay + 7), (ax, ay + 7)]
    da.polygon(pts_a, fill=CREAM + (255,)); da.line(pts_a + [pts_a[0]], fill=(20, 14, 8, 255), width=3); put(im, arr, off=(3, 4), r=4, a=0.6)
    im = label(im, (wx + 26, wy + 62 + 68), "APPOMATTOX · 1865", 34)
    # the disc and the head
    cx, cy, rad = 1034, 404, 322; disc = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dd = ImageDraw.Draw(disc)
    dd.ellipse([cx - rad - 9, cy - rad - 9, cx + rad + 9, cy + rad + 9], fill=(214, 172, 92, 255)); dd.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=(150, 20, 24, 255))
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); gr = np.clip(1 - np.hypot(xx - (cx - 60), yy - (cy - 90)) / (rad * 1.5), 0, 1)
    hi = Image.new("RGBA", (W, H), (226, 60, 44, 0)); hi.putalpha(Image.fromarray((gr * 120).astype(np.uint8))); mk = Image.new("L", (W, H), 0); ImageDraw.Draw(mk).ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=255)
    hi.putalpha(ImageChops.multiply(hi.split()[3], mk)); disc.alpha_composite(hi); put(im, disc, off=(-8, 10), r=14, a=0.7)
    p, s = sepia_cut(352); fx, fy = face_xy(s); px, py = int(cx + 4 - fx), int(34 - fy)
    pl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); pl.alpha_composite(p, (px, py)); keep = Image.new("L", (W, H), 0); dk = ImageDraw.Draw(keep); dk.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=255); dk.rectangle([cx - rad, 0, cx + rad, cy], fill=255)
    pl.putalpha(ImageChops.multiply(pl.split()[3], keep)); put(im, pl, off=(-10, 8), r=12, a=0.55)
    ring = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(ring); dr.arc([cx - rad - 5, cy - rad - 5, cx + rad + 5, cy + rad + 5], 20, 160, fill=(214, 172, 92, 255), width=9); im.alpha_composite(ring)   # the ring passes over the shoulders at the bottom
    # captions
    b1 = strip(im, (34, 458), "LAST IN HIS CLASS", 96); b2 = strip(im, (34, b1[3] + 8), "HE CORNERED LEE", 96, red_from=3); assert b1[2] < 706 and b2[3] < 704, (b1, b2)
    return im.convert("RGB")
# =====================================================================================================================
CUP = (928, 92, 966, 160)        # the cupola the painter invented, in the painting's own pixels
def thumb_A2():
    """Back Door, new: the stage road to the court house, the station, the cavalry swung across the road"""
    bg = Image.open(f"{HERE}/bg_aerial_new.jpg").convert("RGB"); x0, y0, cw = 0, 40, 1880; ch = cw * H / W; k = W / cw
    a_ = np.array(bg); mk = np.zeros(a_.shape[:2], np.uint8); mk[CUP[1]:CUP[3], CUP[0]:CUP[2]] = 255; bg = Image.fromarray(cv2.inpaint(a_, mk, 6, cv2.INPAINT_TELEA))   # the real court house was a plain hip-roofed brick building: no cupola
    im = bg.crop((x0, y0, x0 + cw, int(y0 + ch))).resize((W, H), Image.LANCZOS); im = ImageEnhance.Contrast(im).enhance(1.06); im = ImageEnhance.Color(im).enhance(1.05).convert("RGBA")
    T = lambda x, y: ((x - x0) * k, (y - y0) * k)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); dark = np.clip((xx - 700) / 420, 0, 1) ** 1.3 * 0.86; a = np.array(im.convert("RGB")).astype(np.float32) * (1 - dark)[..., None] + np.array([14, 9, 6], np.float32) * dark[..., None]
    bot = np.clip((yy - 520) / 240, 0, 1) * 0.35; a = a * (1 - bot)[..., None]; im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert("RGBA")
    road = [T(905, 232), T(930, 330), T(890, 400), T(760, 450), T(690, 520), T(640, 600), T(500, 660), T(520, 740)]                # from the village down toward us (source px)
    sm = []
    for i in range(len(road) - 2): sm += bez(((road[i][0] + road[i + 1][0]) / 2, (road[i][1] + road[i + 1][1]) / 2), road[i + 1], ((road[i + 1][0] + road[i + 2][0]) / 2, (road[i + 1][1] + road[i + 2][1]) / 2), 14)
    def at(t): i = min(len(sm) - 2, int(t * (len(sm) - 1))); return sm[i], -math.degrees(math.atan2(sm[i + 1][1] - sm[i][1], sm[i + 1][0] - sm[i][0]))
    for j, t in enumerate((0.02, 0.15, 0.28, 0.42, 0.58)):                                                                           # Lee's column, growing toward us
        (x, y), ang = at(t); s_ = 0.74 + 0.52 * t / 0.58; im = block(im, (x, y), RED, 50 * s_, 31 * s_, ang)
    (bx, by), ang = at(0.76); th = math.radians(-ang); dx, dy = math.cos(th), math.sin(th); fs = 0.45                                # the road's direction on screen; the ground is seen at a slant
    wxv, wyv = -dy / fs, dx * fs; n_ = math.hypot(wxv, wyv); wxv, wyv = (wxv / n_, wyv / n_) if wyv > 0 else (-wxv / n_, -wyv / n_)   # a line across the road, lying on the ground, toward us
    wa = -math.degrees(math.atan2(wyv, wxv)); ws = [64 * (0.84 + 0.13 * i) for i in range(4)]; L = sum(ws) + 3 * 13; E = (bx + wxv * (L / 2 + 34), by + wyv * (L / 2 + 34))
    arrow = bez((792, 452), (E[0] + 150, min(540, E[1] + 96)), E, 80); im = sweep(im, arrow, 44, 28, grunge="light")   # the cavalry's ride round to the road
    pos = -L / 2
    for i, w_ in enumerate(ws): c_ = pos + w_ / 2; im = block(im, (bx + wxv * c_, by + wyv * c_), NAVY, w_, w_ * 0.63, wa, "cav"); pos += w_ + 13   # the wall across the road, bigger toward us
    im = tag(im, (386, 110), "APPOMATTOX COURT HOUSE", 26, -3); im = tag(im, (170, 470), "LEE'S WAY OUT", 30, 2)
    p, s = sepia_cut(420); fx, fy = face_xy(s); px, py = int(1058 - fx), int(16 - fy); pl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); pl.alpha_composite(p, (px, py))
    al = np.array(pl.split()[3]).astype(np.float32) * np.clip((H - 4 - yy) / 90, 0, 1); pl.putalpha(Image.fromarray(al.astype(np.uint8))); put(im, pl, off=(-12, 8), r=14, a=0.7)
    # the red brush band and the word
    rng = np.random.default_rng(11); band = Image.new("RGBA", (W, H), (0, 0, 0, 0)); db = ImageDraw.Draw(band); x1 = 742; y_t, y_b = 552, 690
    top = [(i * x1 / 40, y_t + rng.uniform(-2, 2)) for i in range(41)]; right = [(x1 + rng.uniform(-14, 16), y_t + j * (y_b - y_t) / 12) for j in range(13)]; bot = [(i * x1 / 40, y_b + rng.uniform(-6, 6)) for i in range(40, -1, -1)]
    db.polygon([(0, y_t)] + top + right + bot + [(0, y_b)], fill=(186, 26, 30, 255))
    n = cv2.GaussianBlur(rng.random((H // 2, W // 2)).astype(np.float32), (0, 0), 1.6); n = cv2.resize((n - n.min()) / (n.max() - n.min()), (W, H)); al = np.array(band.split()[3]).astype(np.float32) * np.clip(0.97 + 0.3 * (n - 0.35), 0.95, 1.0); band.putalpha(Image.fromarray(al.astype(np.uint8)))
    put(im, band, off=(4, 8), r=8, a=0.7); f = F(AN, 116); d = ImageDraw.Draw(im); d.text((36 + 4, 560 + 5), "HE CORNERED LEE.", font=f, fill=(60, 6, 8, 255)); d.text((36, 560), "HE CORNERED LEE.", font=f, fill=CREAM + (255,))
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
    f = F(AN, 164); d = ImageDraw.Draw(im)
    for j, (t, y) in enumerate((("HE CORNERED", 4), ("LEE.", 160))):
        tw = d.textlength(t, font=f); x = W - 34 - tw if j == 0 else W - 34 - d.textlength("HE CORNERED", font=f) + (d.textlength("HE CORNERED", font=f) - tw) / 2
        d.text((x + 5, y + 7), t, font=f, fill=(4, 10, 26, 255)); d.text((x, y), t, font=f, fill=CREAM + (255,))
    f2 = F(OS_, 44); t = "THEN CAME THE WHITE FLAG"; x = W - 34 - d.textlength("HE CORNERED", font=f) + 8; sp = (W - 38 - x - sum(d.textlength(c, font=f2) for c in t)) / (len(t) - 1)
    for c in t: d.text((x + 2, 352 + 3), c, font=f2, fill=(4, 10, 26, 255)); d.text((x, 352), c, font=f2, fill=(240, 212, 140, 255)); x += d.textlength(c, font=f2) + sp
    # the seal (red wax, crossed sabres)
    sx, sy, sr = 690, 544, 86; seal = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ds = ImageDraw.Draw(seal)
    ds.polygon([(sx + math.cos(t_) * (sr + 9 * math.sin(t_ * 9) + 3), sy + math.sin(t_) * (sr + 9 * math.sin(t_ * 9) + 3)) for t_ in np.linspace(0, 6.283, 180)], fill=(150, 18, 22, 255))
    ds.ellipse([sx - sr + 10, sy - sr + 10, sx + sr - 10, sy + sr - 10], fill=(186, 28, 30, 255), outline=(110, 10, 14, 255), width=4)
    hl_ = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(hl_).ellipse([sx - sr + 22, sy - sr + 18, sx + 4, sy - 12], fill=(246, 130, 110, 90)); seal.alpha_composite(blur(hl_, 6))
    sa = np.array(seal.split()[3]).astype(np.float32) / 255; shd = np.clip(((xx - sx) + (yy - sy)) / (2.0 * sr), -1, 1)                 # the wax is lit from the upper left
    dk = Image.new("RGBA", (W, H), (40, 0, 4, 0)); dk.putalpha(Image.fromarray((np.clip(shd, 0, 1) * 150 * sa).astype(np.uint8))); seal.alpha_composite(dk)
    lt = Image.new("RGBA", (W, H), (255, 150, 130, 0)); lt.putalpha(Image.fromarray((np.clip(-shd, 0, 1) * 70 * sa).astype(np.uint8))); seal.alpha_composite(lt)
    ds = ImageDraw.Draw(seal); rb = [sx - sr + 13, sy - sr + 13, sx + sr - 13, sy + sr - 13]; ds.arc(rb, 170, 300, fill=(244, 128, 110, 210), width=3); ds.arc(rb, 350, 120, fill=(92, 6, 10, 230), width=3)
    for sg in (-1, 1):                                                                                                               # two curved sabres
        pts = [(sx + sg * (-54 + 108 * t_), sy + 42 - 84 * t_ - 17 * math.sin(t_ * math.pi)) for t_ in np.linspace(0, 1, 24)]
        ds.line(pts, fill=(34, 26, 22, 255), width=11, joint="curve"); ds.line(pts, fill=(226, 228, 232, 255), width=6, joint="curve")
        hx, hy = pts[0]; ds.line([(hx - 12, hy - 4), (hx + 12, hy + 6)], fill=(214, 172, 92, 255), width=6); ds.ellipse([hx - 8 - sg * 6, hy + 2, hx + 8 - sg * 6, hy + 18], outline=(214, 172, 92, 255), width=4)
    put(im, seal, off=(4, 8), r=9, a=0.7)
    # the white flag of truce (a painted cloth on a staff)
    fxl, fyt, fh = 948, 404, 270; glow = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(glow).ellipse([fxl - 30, fyt - 20, fxl + fh + 50, fyt + fh - 10], fill=(150, 196, 255, 120)); im.alpha_composite(blur(glow, 46))
    fl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); fl.alpha_composite(Image.open(f"{HERE}/white_flag_painted.png").convert("RGBA").resize((fh, fh), Image.LANCZOS), (fxl, fyt)); put(im, fl, off=(5, 8), r=8, a=0.6)
    # the arrow between them
    ar = bez((sx + sr + 18, sy - 6), ((sx + fxl) / 2 + 40, sy - 112), (fxl + 4, fyt + 122), 70); g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).line(ar[:-6], fill=(120, 190, 255, 200), width=30, joint="curve"); im.alpha_composite(blur(g, 12))
    im = sweep(im, ar, 26, 22, fill=(150, 206, 255), edge=(20, 50, 110), grunge=False)
    f3 = F(OS_, 30); d = ImageDraw.Draw(im)
    for (x, y, t) in ((sx, sy + sr + 34, "APPOMATTOX STATION"), (fxl + 160, fyt + 222, "9 APRIL 1865")): d.text((x + 2, y + 3), t, font=f3, fill=(4, 10, 26, 255), anchor="mm"); d.text((x, y), t, font=f3, fill=CREAM + (255,), anchor="mm")
    # the colour portrait (the repaint of the 1865 photograph already used on the film's B), tighter and larger
    src = Image.open(f"{R}/youtube/thumb/custer_oil_cut.png").convert("RGBA"); A_ = np.array(src); hsv = cv2.cvtColor(A_[..., :3], cv2.COLOR_RGB2HSV).astype(np.float32); sy_, sx_ = np.mgrid[0:A_.shape[0], 0:A_.shape[1]]
    hm = ((hsv[..., 0] > 8) & (hsv[..., 0] < 18) & (hsv[..., 1] > 140) & (hsv[..., 2] > 50) & (hsv[..., 2] < 195) & (((sx_ < 860) & (sy_ < 740)) | (sy_ < 180))).astype(np.float32); hm = cv2.GaussianBlur(hm, (0, 0), 5)[..., None]   # the hair (he was golden to reddish blond)
    gold = hsv.copy(); gold[..., 0] += 2.0; gold[..., 1] *= 0.90; gold[..., 2] = np.clip(gold[..., 2] * 1.17, 0, 255); A_[..., :3] = np.clip(A_[..., :3] * (1 - hm) + cv2.cvtColor(gold.astype(np.uint8), cv2.COLOR_HSV2RGB) * hm, 0, 255).astype(np.uint8); src = Image.fromarray(A_)
    s = 0.76; p = src.resize((int(src.width * s), int(src.height * s)), Image.LANCZOS)   # head centre x~850, hair top y~8 in the source
    px, py = int(184 - 850 * s), int(50 - 8 * s); pl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); pl.alpha_composite(p, (px, py)); al = np.array(pl.split()[3]).astype(np.float32) * np.clip((H - 2 - yy) / 60, 0, 1); pl.putalpha(Image.fromarray(al.astype(np.uint8)))
    put(im, pl, off=(12, 8), r=14, a=0.7)
    return im.convert("RGB")
if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, fn in (("R", thumb_R), ("A2", thumb_A2), ("B2", thumb_B2)):
        if len(sys.argv) > 2 and name not in sys.argv[2:]: continue
        fn().save(f"{OUT}/custer_new_{name}.jpg", quality=93); print("wrote", name)
