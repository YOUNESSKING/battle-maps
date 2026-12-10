"""Wayne thumbnail B (Test & Compare; copy of the Custer/Marion v10 script, inputs/positions/labels changed) in the Grand Maneuver recipe:
navy map with the Hudson as the one glowing river, COLOUR portrait left (Peale c.1783 oil, PD, cut with tools/cut_wayne_oil_wy.py, flipped to face the move),
huge cream word + one Cinzel twist line, red wax seal at the marsh -> ONE glowing arrow -> painted payoff icon: the fort on the rock under the
British 1606 Union flag (vidIQ painting, AI-made; flag laid on by tools/fix_flag_1606_wy.py).
EXT critics fixes (2026-12-10, youtube/THUMB_FIXES_EXT.md): crossed MUSKETS WITH BAYONETS on the seal (bayonets-only assault), payoff = earthwork redoubt + abatis
(icon_earthwork_1606.jpg, colour-keyed + feathered, no box edge), long smooth cream/gold arrow ending on the western works, marsh reeds behind the seal, bigger labels + sub-line.
usage (from wayne/): python3 tools/make_thumb_v10_wy.py"""
import math, numpy as np, runpy, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; OS = "tools/oswald-latin-700-normal.ttf"; SER = "tools/cinzel-600.ttf"
import ast
def _defs(path, names):
    """load only the named helper functions from an older Marion script (their module-level code needs Marion-only files)"""
    src = open(path).read(); tree = ast.parse(src); ns = dict(globals()); ns.update(W=W, H=H, math=math, np=np)
    for n in tree.body:
        if isinstance(n, ast.FunctionDef) and n.name in names: exec(compile(ast.Module([n], []), path, "exec"), ns)
    return {k: ns[k] for k in names}
v5 = _defs("tools/make_thumb_v5.py", ["taper_arrow", "text_shadow"]); v8 = _defs("tools/make_thumb_v8.py", ["branch_rivers"])
SRC = Image.open("youtube/thumb/wayne_oil_cut.png").convert("RGBA")   # 1280x1180 cut of the Peale oil; wig top y~178, chin y~690, face centre x~660
FT, FB, FX = 178, 690, 660
def cutout(face_h, flip, grade, crop_top=0, feather=0):
    """face_h = wig-top to chin height in px (source: 178..690 = 512 px)"""
    b = SRC.copy(); a = np.array(b.split()[3]).astype(np.float32)
    a = cv2.erode(a, np.ones((7, 7), np.uint8), 1); _, a = cv2.threshold(a, 128, 255, cv2.THRESH_BINARY); a = cv2.GaussianBlur(a, (3, 3), 0)   # hard 2 px matte
    rgb = b.convert("RGB"); rgb = ImageEnhance.Contrast(rgb).enhance(1.08); rgb = ImageEnhance.Color(rgb).enhance(1.05)
    b = rgb.convert("RGBA"); b.putalpha(Image.fromarray(a.astype(np.uint8))); fx = FX
    if flip: b = b.transpose(Image.FLIP_LEFT_RIGHT); fx = b.width - FX
    s_ = face_h / float(FB - FT); return b.resize((int(b.width * s_), int(b.height * s_)), Image.LANCZOS), (fx * s_, FT * s_)
def place(im, b, x0, y0, rim_col, rim_side):
    a = b.split()[3]
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sb = Image.new("RGBA", b.size, (0, 0, 0, 255)); sb.putalpha(a.point(lambda v: int(v * 0.75)))
    sh.alpha_composite(sb, (x0 + (-10 if rim_side == "left" else 10), y0 + 8)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(10)))
    rim = Image.new("RGBA", b.size, rim_col + (0,)); edge = ImageChops.subtract(a.filter(ImageFilter.MaxFilter(7)), a).filter(ImageFilter.GaussianBlur(2))
    side = np.linspace(1, 0, b.width) if rim_side == "left" else np.linspace(0, 1, b.width)
    rim.putalpha(Image.fromarray((np.array(edge).astype(float) * side[None, :] * 0.8).astype(np.uint8)))
    im.alpha_composite(b, (x0, y0)); return im
def solid_arrow(im, pts, w0, w1, fill=(243, 230, 200), outline=(40, 26, 16)):
    (x0, y0), (cx, cy), (x1, y1) = pts; N = 120
    P = [((1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1) for t in np.linspace(0, 0.85, N)]
    L, R = [], []
    for i in range(N):
        a_, b_ = P[max(i - 1, 0)], P[min(i + 1, N - 1)]; ang = math.atan2(b_[1] - a_[1], b_[0] - a_[0]); w = (w0 + (w1 - w0) * i / N) / 2
        L.append((P[i][0] + math.cos(ang + math.pi / 2) * w, P[i][1] + math.sin(ang + math.pi / 2) * w)); R.append((P[i][0] - math.cos(ang + math.pi / 2) * w, P[i][1] - math.sin(ang + math.pi / 2) * w))
    ang = math.atan2(P[-1][1] - P[-4][1], P[-1][0] - P[-4][0]); ex, ey = P[-1]; hw, hl = w1 * 1.25, w1 * 1.7
    head = [(ex + math.cos(ang + math.pi / 2) * hw, ey + math.sin(ang + math.pi / 2) * hw), (ex + math.cos(ang) * hl, ey + math.sin(ang) * hl), (ex - math.cos(ang + math.pi / 2) * hw, ey - math.sin(ang + math.pi / 2) * hw)]
    poly = L + head + R[::-1]
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).polygon([(x + 5, y + 8) for x, y in poly], fill=(0, 0, 0, 150)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(7)))
    lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay); d.polygon(poly, fill=fill + (255,)); d.line(poly + [poly[0]], fill=outline + (255,), width=3)
    return Image.alpha_composite(im, lay)
def block(im, c, col, w, h):
    x, y = c; sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse([x - w * 0.6, y + h * 0.2, x + w * 0.7, y + h * 0.9], fill=(0, 0, 0, 150))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(3))); d = ImageDraw.Draw(im)
    d.rectangle([x - w / 2, y - h / 2, x + w / 2, y + h / 2 + 2], fill=tuple(int(v * 0.55) for v in col) + (255,))
    d.rectangle([x - w / 2, y - h / 2, x + w / 2, y + h / 2 - 1], fill=col + (255,), outline=(22, 12, 8, 220), width=1)
    d.line([x - w / 2 + 1, y - h / 2 + 1, x + w / 2 - 1, y - h / 2 + 1], fill=tuple(min(255, v + 80) for v in col) + (255,), width=1)
    return im
outs = []
def musket(d, p0, p1, R, S):
    """one Brown Bess with a fixed socket bayonet, butt at p0, bayonet point at p1 (drawn on a 3x layer, S = scale)"""
    (x0, y0), (x1, y1) = p0, p1; L_ = math.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / L_, (y1 - y0) / L_; nx, ny = -uy, ux
    P = lambda t, o=0: (x0 + ux * L_ * t + nx * o, y0 + uy * L_ * t + ny * o)
    def quad(t0, t1, w0, w1, col, off=0):
        d.polygon([P(t0, off - w0 / 2), P(t1, off - w1 / 2), P(t1, off + w1 / 2), P(t0, off + w0 / 2)], fill=col)
    k = R * S
    quad(0.0, 0.36, 0.20 * k, 0.085 * k, (40, 22, 12, 255)); quad(0.01, 0.35, 0.16 * k, 0.06 * k, (128, 74, 34, 255))          # walnut butt stock
    quad(0.04, 0.30, 0.03 * k, 0.012 * k, (176, 112, 58, 255), off=-0.03 * k)                                                     # stock highlight
    quad(0.30, 0.70, 0.075 * k, 0.065 * k, (40, 22, 12, 255)); quad(0.30, 0.66, 0.05 * k, 0.045 * k, (120, 70, 32, 255))          # forestock
    quad(0.33, 0.78, 0.042 * k, 0.036 * k, (30, 30, 34, 255), off=-0.035 * k); quad(0.33, 0.78, 0.022 * k, 0.018 * k, (190, 194, 200, 255), off=-0.037 * k)   # steel barrel
    lx, ly = P(0.36, 0.02 * k); d.ellipse([lx - 0.05 * k, ly - 0.035 * k, lx + 0.05 * k, ly + 0.035 * k], fill=(200, 160, 74, 255), outline=(40, 22, 12, 255), width=S)   # brass lock plate
    quad(0.76, 0.81, 0.05 * k, 0.05 * k, (30, 30, 34, 255), off=-0.045 * k); quad(0.765, 0.805, 0.03 * k, 0.03 * k, (170, 174, 180, 255), off=-0.045 * k)   # bayonet socket
    bl = [P(0.80, -0.075 * k), P(1.0, -0.06 * k), P(0.80, -0.03 * k)]                                                              # triangular bayonet blade
    d.polygon([(x + 0, y + 0) for x, y in bl], fill=(232, 236, 242, 255), outline=(30, 30, 34, 255)); d.line([P(0.81, -0.062 * k), P(0.97, -0.06 * k)], fill=(255, 255, 255, 255), width=S)
def glossy_seal(im, c, R):
    """red wax seal with CROSSED MUSKETS AND BAYONETS (EXT fix: the Stony Point assault went in with unloaded muskets, bayonets only)"""
    sx, sy = c; lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    for i in range(22):
        a = i / 22 * 2 * math.pi; rr = R * 0.27; d.ellipse([sx + math.cos(a) * R * 0.92 - rr, sy + math.sin(a) * R * 0.92 - rr, sx + math.cos(a) * R * 0.92 + rr, sy + math.sin(a) * R * 0.92 + rr], fill=(120, 10, 16, 255))
    for r in range(int(R), 0, -1):
        t = r / R; d.ellipse([sx - r - (1 - t) * R * 0.2, sy - r - (1 - t) * R * 0.2, sx + r - (1 - t) * R * 0.2, sy + r - (1 - t) * R * 0.2], fill=(int(96 + 134 * (1 - t) ** 1.2), int(10 + 60 * (1 - t) ** 2), int(16 + 56 * (1 - t) ** 2), 255))
    d.ellipse([sx - R * 0.74, sy - R * 0.74, sx + R * 0.74, sy + R * 0.74], outline=(80, 6, 10, 255), width=5)
    S = 3; B = int(R * 2.2); ml = Image.new("RGBA", (B * S, B * S), (0, 0, 0, 0)); md = ImageDraw.Draw(ml); c0 = B * S / 2; e = R * 0.76 * S
    for s in (1, -1):   # two muskets crossed, butts low, bayonets up and out
        md2 = ImageDraw.Draw(ml); musket(md2, (c0 - e * 0.78 * s, c0 + e * 0.80), (c0 + e * 0.86 * s, c0 - e * 0.86), R * 1.45, S)
    ml = ml.resize((B, B), Image.LANCZOS); msh = Image.new("RGBA", ml.size, (0, 0, 0, 0)); msh.putalpha(ml.split()[3].point(lambda v: int(v * 0.6)))
    lay.alpha_composite(msh.filter(ImageFilter.GaussianBlur(2)), (int(sx - B / 2 + 2), int(sy - B / 2 + 3))); lay.alpha_composite(ml, (int(sx - B / 2), int(sy - B / 2)))
    hl = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(hl).ellipse([sx - R * 0.75, sy - R * 0.85, sx - R * 0.05, sy - R * 0.35], fill=(255, 210, 210, 90))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse([sx - R + 6, sy - R + 11, sx + R + 6, sy + R + 11], fill=(0, 0, 0, 180))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(9))); im = Image.alpha_composite(im, lay); return Image.alpha_composite(im, hl.filter(ImageFilter.GaussianBlur(10)))
def gold_arrow(im, pts, w0, w1, S=3):
    """EXT fix: long smooth cubic arrow, cream body with a gold edge and warm glow, drawn at 3x and downsampled (no clip-art blue, no stepped head)"""
    Wb, Hb = im.size[0] * S, im.size[1] * S; (a, b, c, e) = [(x * S, y * S) for x, y in pts]; N = 220
    P = [((1 - t) ** 3 * a[0] + 3 * (1 - t) ** 2 * t * b[0] + 3 * (1 - t) * t ** 2 * c[0] + t ** 3 * e[0], (1 - t) ** 3 * a[1] + 3 * (1 - t) ** 2 * t * b[1] + 3 * (1 - t) * t ** 2 * c[1] + t ** 3 * e[1]) for t in np.linspace(0, 1, N)]
    hl = w1 * S * 2.3; acc = 0; cut = N - 1   # stop the shaft one head-length before the tip
    for i in range(N - 1, 0, -1):
        acc += math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])
        if acc >= hl * 0.8: cut = i; break
    Q = P[:cut + 1]; Lf, Rt = [], []
    for i in range(len(Q)):
        p0, p1 = Q[max(i - 1, 0)], Q[min(i + 1, len(Q) - 1)]; ang = math.atan2(p1[1] - p0[1], p1[0] - p0[0]); u = i / (len(Q) - 1)
        w = (w0 + (w1 - w0) * u) * S / 2 * (0.35 + 0.65 * min(1, u * 6))   # rounded, thin start (no blunt tail)
        Lf.append((Q[i][0] + math.cos(ang + math.pi / 2) * w, Q[i][1] + math.sin(ang + math.pi / 2) * w)); Rt.append((Q[i][0] - math.cos(ang + math.pi / 2) * w, Q[i][1] - math.sin(ang + math.pi / 2) * w))
    ex, ey = P[-1]; ang = math.atan2(P[-1][1] - Q[-1][1], P[-1][0] - Q[-1][0]); bx, by = ex - math.cos(ang) * hl, ey - math.sin(ang) * hl; hw = w1 * S * 1.25
    nb = lambda f, s: (bx + math.cos(ang) * hl * f + math.cos(ang + math.pi / 2) * hw * s, by + math.sin(ang) * hl * f + math.sin(ang + math.pi / 2) * hw * s)
    head = [Lf[-1], nb(-0.12, 1.0), (ex, ey), nb(-0.12, -1.0), Rt[-1]]   # swept-back barbs, flowing from the shaft
    poly = Lf + head[1:4] + Rt[::-1]
    m = Image.new("L", (Wb, Hb), 0); ImageDraw.Draw(m).polygon(poly, fill=255)
    gl = Image.new("RGBA", (Wb, Hb), (246, 186, 80, 0)); gl.putalpha(m.filter(ImageFilter.GaussianBlur(14 * S)).point(lambda v: int(min(255, v * 1.6) * 0.75)))
    sh = Image.new("RGBA", (Wb, Hb), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (Wb, Hb), (0, 0, 0, 150)), (5 * S, 8 * S), m)
    yy = np.linspace(0, 1, Hb)[:, None]; grad = np.zeros((Hb, Wb, 4), np.uint8)
    edge = np.array(m.filter(ImageFilter.MinFilter(2 * S + 1)))   # inner body (cream) vs gold rim
    body = np.dstack([np.full((Hb, Wb), 250), np.full((Hb, Wb), 236), np.full((Hb, Wb), 196), np.zeros((Hb, Wb))]).astype(np.uint8)
    body[..., 3] = edge; rim = Image.new("RGBA", (Wb, Hb), (206, 150, 58, 255)); rim.putalpha(m)
    lay = Image.alpha_composite(Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6 * S)), gl), rim); lay = Image.alpha_composite(lay, Image.fromarray(body))
    return Image.alpha_composite(im, lay.resize(im.size, Image.LANCZOS))
def tracked(d, xy, text, font, fill, track, anchor_mid=True, **kw):
    """text with tight letter tracking (EXT fix: the old sub-line was spaced with whole blanks and faded at feed size)"""
    ws = [d.textlength(ch, font=font) for ch in text]; tw = sum(ws) + track * (len(text) - 1); x = xy[0] - tw / 2 if anchor_mid else xy[0]
    for ch, w in zip(text, ws): d.text((x, xy[1]), ch, font=font, fill=fill, anchor="la", **kw); x += w + track
def marsh(im, c):
    """faint marsh hint behind the seal (EXT critic 2: the label THE MARSH needs a visual): reed tufts + water ripples, low opacity"""
    x, y = c; S = 3; lay = Image.new("RGBA", (im.size[0] * S, im.size[1] * S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); r_ = np.random.default_rng(4)
    for i in range(34):   # moonlit water glints between the reeds
        gx_ = x + r_.uniform(-30, 200); gy_ = y + r_.uniform(62, 112); ln = r_.uniform(14, 46)
        d.line([((gx_ - ln / 2) * S, gy_ * S), ((gx_ + ln / 2) * S, gy_ * S)], fill=(140, 180, 220, int(r_.uniform(70, 140))), width=2 * S)
    for (bx, by, n) in [(x + 40, y + 108, 9), (x + 105, y + 96, 7), (x + 160, y + 112, 8), (x - 10, y + 118, 6), (x + 200, y + 92, 5)]:   # reed clumps, fanned blades + cattails
        for j in range(n):
            ang = -math.pi / 2 + r_.uniform(-0.55, 0.55); hgt = r_.uniform(26, 52); bend = r_.uniform(-8, 8)
            tx, ty = bx + math.cos(ang) * hgt, by + math.sin(ang) * hgt; mx, my = (bx + tx) / 2 + bend, (by + ty) / 2
            pts = [((1 - t) ** 2 * bx + 2 * (1 - t) * t * mx + t * t * tx, (1 - t) ** 2 * by + 2 * (1 - t) * t * my + t * t * ty) for t in np.linspace(0, 1, 12)]
            d.line([(px_ * S, py_ * S) for px_, py_ in pts], fill=(120, 142, 92, 210), width=2 * S)
            if j % 3 == 0: d.ellipse([(tx - 2.5) * S, (ty - 9) * S, (tx + 2.5) * S, (ty + 2) * S], fill=(150, 104, 58, 230))
    lay = lay.resize(im.size, Image.LANCZOS)
    return Image.alpha_composite(im, lay.filter(ImageFilter.GaussianBlur(0.6)))
def gm(word, sub, key):
    base = Image.new("RGB", (W, H), (14, 26, 46)); grad = Image.linear_gradient("L").resize((W, H)); base = Image.composite(Image.new("RGB", (W, H), (20, 39, 68)), base, grad.point(lambda v: int(v * 0.6)))
    n = Image.effect_noise((W, H), 22).convert("RGB"); base = Image.blend(base, ImageChops.overlay(base, n), 0.12); im = base.convert("RGBA")
    f0 = ImageFont.truetype(AN, 250); lines = word.split("|"); gl = []
    for ln in lines:
        tmp = Image.new("L", (1800, 330), 0); ImageDraw.Draw(tmp).text((0, 0), ln, font=f0, fill=255); gl.append(tmp.crop(tmp.getbbox()))
    gw = max(g.width for g in gl); gh = sum(g.height for g in gl) + 18 * (len(gl) - 1); glyph = Image.new("L", (gw, gh), 0); yy_ = 0
    for g in gl: glyph.paste(g, ((gw - g.width) // 2, yy_)); yy_ += g.height + 18
    sc = min(790 / gw, 300 / gh); glyph = glyph.resize((int(gw * sc), int(gh * sc)), Image.LANCZOS); gx, gy = int(845 - glyph.width / 2), 40   # EXT: off the frame top
    fs = ImageFont.truetype(SER, 52); s = sub; sy_ = gy + glyph.height + 20   # EXT: 42 -> 52 px, semi-bold stroke, tight tracking
    tm = Image.new("L", (W, H), 0); tm.paste(glyph, (gx, gy)); tracked(ImageDraw.Draw(tm), (845, sy_), s, fs, 255, 7, stroke_width=2, stroke_fill=255)
    rv = v8["branch_rivers"](seed=9); rv.putalpha(ImageChops.subtract(rv.split()[3].point(lambda v: int(v * 0.45)), tm.filter(ImageFilter.MaxFilter(31)))); im = Image.alpha_composite(im, rv)
    # (a glowing Hudson ribbon was tried and dropped: it read as a light streak behind the icon; the faint hairline rivers carry the map)
    sx, sy = 590, 470                                                       # seal at the marsh
    # EXT fix: payoff = Stony Point as it was: an EARTHWORK redoubt on the rocky point, two rows of abatis, the 1606 Union flag
    # (vidIQ painting icon_earthwork_raw.jpg, AI-made, no people/text/flag; flag laid on by tools/fix_flag_1606_wy.py earthwork); ~30 % bigger, bleeds off the right edge
    ic = Image.open("youtube/thumb/icon_earthwork_1606.jpg").convert("RGB").crop((250, 30, 2048, 1152))
    ic = ImageEnhance.Brightness(ImageEnhance.Contrast(ic).enhance(1.10)).enhance(1.35)
    ic = ic.resize((640, int(640 * ic.height / ic.width)), Image.LANCZOS); px, py = 805, 352
    _r = np.array(ic).astype(np.float32); _l = _r[..., :3].mean(-1)
    _k = np.maximum(np.clip((_r[..., 0] - _r[..., 2] + 4) / 14, 0, 1), np.clip((_l - 40) / 20, 0, 1))   # colour key: the painting's blue-black sky -> thumbnail navy, warm earth/rock/flag kept
    _k = cv2.GaussianBlur(_k, (0, 0), 1.5)[..., None]; _r = _r * _k + np.array([18, 33, 58], np.float32) * (1 - _k)
    ic = Image.fromarray(_r.astype(np.uint8)).convert("RGBA")
    hh, ww_ = ic.height, ic.width; yy_, xx_ = np.mgrid[0:hh, 0:ww_].astype(np.float32)
    fa = np.clip(xx_ / 70, 0, 1) * np.clip((hh - 8 - yy_) / 60, 0, 1) * np.clip(yy_ / 12, 0, 1)            # feather left / bottom / top: no box edge anywhere
    fa = fa * np.clip(1.6 - np.hypot((xx_ - ww_ * 0.62) / (ww_ * 0.62), (yy_ - hh * 0.55) / (hh * 0.62)), 0, 1).clip(0, 1) ** 0.6
    ic.putalpha(Image.fromarray((fa * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6)))
    lx, ly = px + 300, py + 130                                                  # torch-lit parapet bloom
    bloom = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(bloom).ellipse([lx - 230, ly - 80, lx + 230, ly + 80], fill=(255, 138, 42, 80)); im = Image.alpha_composite(im, bloom.filter(ImageFilter.GaussianBlur(55)))
    im.alpha_composite(ic, (px, py))
    im = marsh(im, (sx, sy)); im = glossy_seal(im, (sx, sy), 90)
    im = gold_arrow(im, [(sx + 98, sy - 14), (sx + 190, sy - 135), (sx + 290, sy - 105), (892, 488)], 22, 36)   # long smooth arc, tip on the WESTERN works
    fl = ImageFont.truetype(SER, 50)                                             # EXT: labels 38 -> 50 px
    for t, (x, y), anc in [("THE MARSH", (590, 358), "ms"), ("STONY POINT", (1045, 708), "ms")]:
        g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text((x, y), t, font=fl, fill=(255, 210, 140, 150), anchor=anc); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(7)))
        im = v5["text_shadow"](im, (x, y), t, fl, (248, 236, 204), anc, off=(2, 4), blur=4, op=240, stroke_width=2, stroke_fill=(30, 22, 14))
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); shg = Image.new("RGBA", glyph.size, (0, 0, 0, 255)); shg.putalpha(glyph.point(lambda v: int(v * 0.5))); sh.alpha_composite(shg, (gx, gy + 8))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(12))); col = Image.new("RGBA", glyph.size, (244, 236, 216, 255)); col.putalpha(glyph); im.alpha_composite(col, (gx, gy))
    shl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); tracked(ImageDraw.Draw(shl), (845, sy_ + 4), s, fs, (0, 0, 0, 220), 7, stroke_width=3, stroke_fill=(0, 0, 0, 220)); im = Image.alpha_composite(im, shl.filter(ImageFilter.GaussianBlur(4)))
    tracked(ImageDraw.Draw(im), (845, sy_), s, fs, (246, 234, 206), 7, stroke_width=1, stroke_fill=(246, 234, 206))
    b, (fx, fy) = cutout(330, flip=True, grade="warm"); x0, y0 = int(235 - fx), int(118 - fy)
    im = place(im, b, x0, y0, (156, 196, 255), "left")
    out = f"youtube/thumb/wayne-B-gm-{key}.jpg"; im.convert("RGB").save(out, quality=94); outs.append(out)
gm("HE PLANNED.", "THEN THE FORT FELL", "HE_PLANNED")
print(outs)
