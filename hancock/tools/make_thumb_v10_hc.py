"""Hancock thumbnail B (Test & Compare; copy of tools/make_thumb_v10_st.py, inputs/positions/labels changed) in the Grand Maneuver recipe:
navy map with faint rivers, COLOUR portrait left (vidIQ oil repaint of the LoC photograph, flipped to face the move), huge cream word HE CHOSE IT. + a two-line Cinzel-style twist
(THE GROUND PICKETT'S CHARGE DIED ON), red wax seal (crossed muskets) at Cemetery Hill -> ONE glowing arrow over the red charge -> payoff icon: the stone wall and the copse (vidIQ painting, AI-made, no people).
usage (from hancock/): python3 tools/make_thumb_v10_hc.py"""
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
SRC = Image.open("youtube/thumb/hancock_oil_cut2.png").convert("RGBA")   # 1152x2048 cut of the colour oil repaint; hair top y~145, beard bottom y~760, face centre x~590
FT, FB, FX = 227, 750, 660
def cutout(face_h, flip, grade, crop_top=0, feather=0):
    """face_h = wig-top to chin height in px (source: 178..690 = 512 px)"""
    b = SRC.copy(); a = np.array(b.split()[3]).astype(np.float32); a[1200:, 940:] = 0
    a = cv2.erode(a, np.ones((13, 13), np.uint8), 1); _, a = cv2.threshold(a, 128, 255, cv2.THRESH_BINARY); a = cv2.GaussianBlur(a, (3, 3), 0)   # hard 2 px matte
    rgb = b.convert("RGB"); rgb = ImageEnhance.Contrast(rgb).enhance(1.08); rgb = ImageEnhance.Color(rgb).enhance(1.05)
    b = rgb.convert("RGBA"); b.putalpha(Image.fromarray(a.astype(np.uint8))); fx = FX
    if flip: b = b.transpose(Image.FLIP_LEFT_RIGHT); fx = b.width - FX
    s_ = face_h / float(FB - FT); return b.resize((int(b.width * s_), int(b.height * s_)), Image.LANCZOS), (fx * s_, FT * s_)
def place(im, b, x0, y0, rim_col, rim_side):
    a = b.split()[3]
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sb = Image.new("RGBA", b.size, (0, 0, 0, 255)); sb.putalpha(a.point(lambda v: int(v * 0.75)))
    sh.alpha_composite(sb, (x0 + (-10 if rim_side == "left" else 10), y0 + 8)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(10)))
    rim = Image.new("RGBA", b.size, rim_col + (0,)); edge = ImageChops.subtract(a, a.filter(ImageFilter.MinFilter(13))).filter(ImageFilter.GaussianBlur(3))   # inner warm rim light
    side = np.linspace(1, 0, b.width) if rim_side == "left" else np.linspace(0, 1, b.width)
    rim.putalpha(Image.fromarray((np.array(edge).astype(float) * side[None, :] ** 0.8 * 0.0).clip(0, 255).astype(np.uint8)))
    im.alpha_composite(b, (x0, y0)); im.alpha_composite(rim, (x0, y0)); return im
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
    """one cavalry SABRE (curved steel blade, brass knuckle guard, grip), hilt at p0, tip at p1 (drawn on a 3x layer, S = scale)"""
    (x0, y0), (x1, y1) = p0, p1; L_ = math.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / L_, (y1 - y0) / L_; nx, ny = -uy, ux; k = R * S
    P = lambda t, o=0: (x0 + ux * L_ * t + nx * o, y0 + uy * L_ * t + ny * o)
    cur = lambda t: 0.10 * k * math.sin(math.pi * t) * -1          # blade bows away from the edge
    bl = [P(0.22 + 0.78 * t, cur(t) - 0.035 * k * (1 - t) - 0.004 * k) for t in np.linspace(0, 1, 18)] + [P(0.22 + 0.78 * t, cur(t) + 0.035 * k * (1 - t) + 0.004 * k) for t in np.linspace(1, 0, 18)]
    d.polygon(bl, fill=(205, 212, 222, 255), outline=(40, 44, 52, 255)); d.line([P(0.24 + 0.74 * t, cur(t) - 0.012 * k) for t in np.linspace(0, 1, 18)], fill=(250, 252, 255, 255), width=S)   # blade + fuller highlight
    d.polygon([P(0.00, -0.03 * k), P(0.17, -0.032 * k), P(0.17, 0.032 * k), P(0.00, 0.03 * k)], fill=(70, 40, 22, 255), outline=(30, 18, 10, 255))   # grip
    for q in range(5): d.line([P(0.02 + 0.03 * q, -0.032 * k), P(0.02 + 0.03 * q, 0.032 * k)], fill=(150, 112, 60, 255), width=S)
    gx, gy = P(0.20); d.ellipse([gx - 0.06 * k, gy - 0.17 * k, gx + 0.06 * k, gy + 0.17 * k], fill=(200, 160, 74, 255), outline=(60, 40, 14, 255), width=S)   # brass guard
    d.line([P(0.17, 0.0), P(0.20, -0.10 * k)], fill=(200, 160, 74, 255), width=S * 2)
def glossy_seal(im, c, R):
    """red wax seal with CROSSED MUSKETS AND BAYONETS (EXT fix: the Stony Point assault went in with unloaded muskets, bayonets only)"""
    sx, sy = c; lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    _r2 = np.random.default_rng(5)
    for i in range(30):
        a = i / 30 * 2 * math.pi + _r2.uniform(-0.05, 0.05); rr = R * _r2.uniform(0.18, 0.34); d.ellipse([sx + math.cos(a) * R * 0.96 - rr, sy + math.sin(a) * R * 0.96 - rr, sx + math.cos(a) * R * 0.96 + rr, sy + math.sin(a) * R * 0.96 + rr], fill=(112, 8, 14, 255))
    d.ellipse([sx + R * 0.15 - R * 0.16, sy + R * 1.05 - R * 0.22, sx + R * 0.15 + R * 0.16, sy + R * 1.05 + R * 0.30], fill=(112, 8, 14, 255))   # wax drip
    for i in range(22):
        a = i / 22 * 2 * math.pi; rr = R * 0.27; d.ellipse([sx + math.cos(a) * R * 0.92 - rr, sy + math.sin(a) * R * 0.92 - rr, sx + math.cos(a) * R * 0.92 + rr, sy + math.sin(a) * R * 0.92 + rr], fill=(120, 10, 16, 255))
    for r in range(int(R), 0, -1):
        t = r / R; d.ellipse([sx - r - (1 - t) * R * 0.2, sy - r - (1 - t) * R * 0.2, sx + r - (1 - t) * R * 0.2, sy + r - (1 - t) * R * 0.2], fill=(int(96 + 134 * (1 - t) ** 1.2), int(10 + 60 * (1 - t) ** 2), int(16 + 56 * (1 - t) ** 2), 255))
    d.ellipse([sx - R * 0.74, sy - R * 0.74, sx + R * 0.74, sy + R * 0.74], outline=(80, 6, 10, 255), width=5)
    S = 3; B = int(R * 2.2); ml = Image.new("RGBA", (B * S, B * S), (0, 0, 0, 0)); md = ImageDraw.Draw(ml); c0 = B * S / 2; e = R * 0.76 * S
    for ang_ in (-math.pi / 2, math.pi / 6, 5 * math.pi / 6):   # II CORPS trefoil (clover): three leaves + stem, embossed cream/gold
        lx, ly = c0 + math.cos(ang_) * R * 0.30 * S, c0 - R * 0.04 * S + math.sin(ang_) * R * 0.30 * S; rr = R * 0.27 * S
        md.ellipse([lx - rr, ly - rr, lx + rr, ly + rr], fill=(238, 214, 150, 255), outline=(120, 80, 30, 255), width=S)
    md.ellipse([c0 - R * 0.30 * S, c0 - R * 0.34 * S, c0 + R * 0.30 * S, c0 + R * 0.26 * S], fill=(238, 214, 150, 255))
    md.polygon([(c0 - R * 0.05 * S, c0 + R * 0.2 * S), (c0 + R * 0.05 * S, c0 + R * 0.2 * S), (c0 + R * 0.12 * S, c0 + R * 0.62 * S), (c0 - R * 0.02 * S, c0 + R * 0.62 * S)], fill=(238, 214, 150, 255), outline=(120, 80, 30, 255))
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
    gl = Image.new("RGBA", (Wb, Hb), (70, 140, 255, 0)); gl.putalpha(m.filter(ImageFilter.GaussianBlur(14 * S)).point(lambda v: int(min(255, v * 1.6) * 0.75)))
    sh = Image.new("RGBA", (Wb, Hb), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (Wb, Hb), (0, 0, 0, 150)), (5 * S, 8 * S), m)
    yy = np.linspace(0, 1, Hb)[:, None]; grad = np.zeros((Hb, Wb, 4), np.uint8)
    edge = np.array(m.filter(ImageFilter.MinFilter(2 * S + 1)))   # inner body (cream) vs gold rim
    body = np.dstack([np.full((Hb, Wb), 150), np.full((Hb, Wb), 196), np.full((Hb, Wb), 255), np.zeros((Hb, Wb))]).astype(np.uint8)
    body[..., 3] = edge; rim = Image.new("RGBA", (Wb, Hb), (46, 98, 196, 255)); rim.putalpha(m)
    lay = Image.alpha_composite(Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6 * S)), gl), rim); lay = Image.alpha_composite(lay, Image.fromarray(body))
    return Image.alpha_composite(im, lay.resize(im.size, Image.LANCZOS))
def tracked(d, xy, text, font, fill, track, anchor_mid=True, **kw):
    """text with tight letter tracking (EXT fix: the old sub-line was spaced with whole blanks and faded at feed size)"""
    ws = [d.textlength(ch, font=font) for ch in text]; tw = sum(ws) + track * (len(text) - 1); x = xy[0] - tw / 2 if anchor_mid else xy[0]
    for ch, w in zip(text, ws): d.text((x, xy[1]), ch, font=font, fill=fill, anchor="la", **kw); x += w + track

def red_arc(im, blocks):
    """Union (McClellan's) kit-style unit blocks: bright vermilion, dark outline, one short dark infantry bar (no saltire; wax seal is a darker crimson)"""
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ds = ImageDraw.Draw(sh); lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    for (x, y, an, k_) in blocks:
        ca, sa = math.cos(an), math.sin(an); P_ = lambda px, py, o=0: (x + (px * ca - py * sa) * k_ + o, y + (px * sa + py * ca) * k_ + o * 1.3)
        pts = [P_(-36, -24), P_(36, -24), P_(36, 24), P_(-36, 24)]; ds.polygon([P_(px, py, 6) for px, py in [(-36, -24), (36, -24), (36, 24), (-36, 24)]], fill=(0, 0, 0, 170))
        d.polygon(pts, fill=(226, 52, 40, 255), outline=(20, 8, 8, 255), width=4)
        d.line([P_(-28, -17), P_(28, -17)], fill=(255, 150, 120, 255), width=3)
        d.line([P_(-14, 4), P_(14, 4)], fill=(24, 8, 8, 255), width=6)
    return Image.alpha_composite(Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(4))), lay)
def gm(word, sub, key):
    base = Image.new("RGB", (W, H), (14, 26, 46)); grad = Image.linear_gradient("L").resize((W, H)); base = Image.composite(Image.new("RGB", (W, H), (20, 39, 68)), base, grad.point(lambda v: int(v * 0.6)))
    n = Image.effect_noise((W, H), 22).convert("RGB"); base = Image.blend(base, ImageChops.overlay(base, n), 0.12); im = base.convert("RGBA")
    f0 = ImageFont.truetype(AN, 250); lines = word.split("|"); gl = []
    for ln in lines:
        tmp = Image.new("L", (1800, 330), 0); ImageDraw.Draw(tmp).text((0, 0), ln, font=f0, fill=255); gl.append(tmp.crop(tmp.getbbox()))
    gw = max(g.width for g in gl); gh = sum(g.height for g in gl) + 18 * (len(gl) - 1); glyph = Image.new("L", (gw, gh), 0); yy_ = 0
    for g in gl: glyph.paste(g, ((gw - g.width) // 2, yy_)); yy_ += g.height + 18
    sc = min(850 / gw, 300 / gh); glyph = glyph.resize((int(gw * sc), int(gh * sc)), Image.LANCZOS); gx, gy = int(850 - glyph.width / 2), 36   # EXT: off the frame top
    s = sub; s_tw = sub; fs = ImageFont.truetype(SER, 58)
    while sum(ImageDraw.Draw(Image.new("L", (9, 9))).textlength(c_, font=fs) for c_ in s_tw) + 7 * (len(s_tw) - 1) > 850: fs = ImageFont.truetype(SER, fs.size - 2)
    sy_ = gy + glyph.height + 14
    tm = Image.new("L", (W, H), 0); tm.paste(glyph, (gx, gy)); [tracked(ImageDraw.Draw(tm), (845, sy_ + n_ * 62), l_, fs, 255, 7, stroke_width=1, stroke_fill=255) for n_, l_ in enumerate(s.split('|'))]
    rv = v8["branch_rivers"](seed=9); rv.putalpha(ImageChops.subtract(rv.split()[3].point(lambda v: int(v * 0.45)), tm.filter(ImageFilter.MaxFilter(31)))); im = Image.alpha_composite(im, rv)
    sx, sy = 600, 410                                                       # seal at RICHMOND
    # payoff = the rebuilt timber bridge over the flooded Chickahominy (Forge Bridge, 14 Jun 1862), vidIQ painting icon_copse_raw.jpg (AI-made, no people/text/flags)
    ic = Image.open("youtube/thumb/icon_copse_raw.jpg").convert("RGB").crop((120, 0, 1800, 1000))
    ic = ImageEnhance.Brightness(ImageEnhance.Contrast(ic).enhance(1.10)).enhance(1.12)
    ic = ic.resize((420, int(420 * ic.height / ic.width)), Image.LANCZOS); px, py = 835, 300
    ic = ic.convert("RGBA"); hh, ww_ = ic.height, ic.width; yy_, xx_ = np.mgrid[0:hh, 0:ww_].astype(np.float32)
    _n = np.array(Image.effect_noise((ww_, hh), 70).convert("L").filter(ImageFilter.GaussianBlur(9))).astype(np.float32) / 255 - 0.5
    _r = np.hypot((xx_ - ww_ * 0.5) / (ww_ * 0.5), (yy_ - hh * 0.5) / (hh * 0.5)) + _n * 0.35
    fa = np.clip((0.98 - _r) / 0.5, 0, 1); fa = fa * fa * (3 - 2 * fa)   # full smoothstep, torn-noise edge: no box or oval edge
    ic.putalpha(Image.fromarray((fa * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6)))
    bloom = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(bloom).ellipse([px + 50, py + 110, px + 380, py + 230], fill=(255, 150, 50, 70)); im = Image.alpha_composite(im, bloom.filter(ImageFilter.GaussianBlur(45)))
    im.alpha_composite(ic, (px, py))
    im = glossy_seal(im, (sx, sy), 72)
    im = gold_arrow(im, [(sx + 78, sy + 2), (sx + 150, sy - 30), (px - 80, sy - 22), (px + 8, sy + 4)], 26, 40)   # ONE glowing blue arrow looping over the army to the bridge
    fl = ImageFont.truetype(SER, 36)                                             # EXT: labels 38 -> 50 px
    for t, (x, y), anc in [("CEMETERY HILL", (sx + 25, sy + 125), "ms"), ("CEMETERY RIDGE", (1040, 585), "ms")]:
        g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text((x, y), t, font=fl, fill=(255, 210, 140, 150), anchor=anc); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(7)))
        im = v5["text_shadow"](im, (x, y), t, fl, (248, 236, 204), anc, off=(2, 4), blur=4, op=240, stroke_width=3, stroke_fill=(30, 22, 14))
    fd = ImageFont.truetype(SER, 26)
    for t, x, yd in [("1 JULY", sx + 25, sy + 160), ("3 JULY", 1040, 621)]:
        im = v5["text_shadow"](im, (x, yd), t, fd, (255, 214, 120), "ms", off=(2, 3), blur=3, op=230, stroke_width=2, stroke_fill=(30, 22, 14))
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); shg = Image.new("RGBA", glyph.size, (0, 0, 0, 255)); shg.putalpha(glyph.point(lambda v: int(v * 0.5))); sh.alpha_composite(shg, (gx, gy + 8))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(12))); col = Image.new("RGBA", glyph.size, (244, 236, 216, 255)); col.putalpha(glyph); im.alpha_composite(col, (gx, gy))
    shl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); [tracked(ImageDraw.Draw(shl), (845, sy_ + 4 + n_ * 62), l_, fs, (0, 0, 0, 220), 7, stroke_width=3, stroke_fill=(0, 0, 0, 220)) for n_, l_ in enumerate(s.split('|'))]; im = Image.alpha_composite(im, shl.filter(ImageFilter.GaussianBlur(4)))
    [tracked(ImageDraw.Draw(im), (845, sy_ + n_ * 62), l_, fs, (244, 236, 216), 7, stroke_width=0) for n_, l_ in enumerate(s.split('|'))]
    b, (fx, fy) = cutout(380, flip=True, grade="warm"); x0, y0 = int(200 - fx), int(112 - fy)
    im = place(im, b, x0, y0, (255, 176, 96), "right")   # warm rim from the glowing bridge side
    out = f"youtube/thumb_B.jpg"; im.convert("RGB").save(out, quality=94); outs.append(out)
gm("HE CHOSE IT.", "WHERE PICKETT'S CHARGE DIED", "HE_CHOSE_IT")
print(outs)