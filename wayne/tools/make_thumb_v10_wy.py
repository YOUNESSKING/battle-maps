"""Wayne thumbnail B (Test & Compare; copy of the Custer/Marion v10 script, inputs/positions/labels changed) in the Grand Maneuver recipe:
navy map with the Hudson as the one glowing river, COLOUR portrait left (Peale c.1783 oil, PD, cut with tools/cut_wayne_oil_wy.py, flipped to face the move),
huge cream word + one Cinzel twist line, red wax seal (crossed sabres) at the marsh -> ONE glowing blue arrow -> painted payoff icon: the fort on the rock under the
British 1606 Union flag (vidIQ painting, AI-made; flag repainted to the 1606 pattern by tools/fix_flag_1606_wy.py).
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
def glossy_seal(im, c, R):
    sx, sy = c; lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    for i in range(22):
        a = i / 22 * 2 * math.pi; rr = R * 0.27; d.ellipse([sx + math.cos(a) * R * 0.92 - rr, sy + math.sin(a) * R * 0.92 - rr, sx + math.cos(a) * R * 0.92 + rr, sy + math.sin(a) * R * 0.92 + rr], fill=(120, 10, 16, 255))
    for r in range(int(R), 0, -1):
        t = r / R; d.ellipse([sx - r - (1 - t) * R * 0.2, sy - r - (1 - t) * R * 0.2, sx + r - (1 - t) * R * 0.2, sy + r - (1 - t) * R * 0.2], fill=(int(96 + 134 * (1 - t) ** 1.2), int(10 + 60 * (1 - t) ** 2), int(16 + 56 * (1 - t) ** 2), 255))
    d.ellipse([sx - R * 0.7, sy - R * 0.7, sx + R * 0.7, sy + R * 0.7], outline=(80, 6, 10, 255), width=5)
    for s in (1, -1):   # curved steel sabres with grip and guard
        pts = [(sx - R * 0.48 * s + (R * 0.86 * s) * t, sy + R * 0.46 - R * 0.9 * t - math.sin(t * math.pi) * R * 0.12) for t in np.linspace(0, 1, 18)]
        d.line(pts, fill=(40, 40, 46, 255), width=11); d.line(pts, fill=(217, 221, 226, 255), width=7); d.line(pts[3:], fill=(255, 255, 255, 255), width=2)
        gx, gy = pts[3]; d.line([gx - 9 * s, gy - 9, gx + 9 * s, gy + 9], fill=(212, 170, 80, 255), width=6); d.line([pts[0], pts[3]], fill=(70, 40, 20, 255), width=8)
    hl = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(hl).ellipse([sx - R * 0.75, sy - R * 0.85, sx - R * 0.05, sy - R * 0.35], fill=(255, 210, 210, 110))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse([sx - R + 6, sy - R + 11, sx + R + 6, sy + R + 11], fill=(0, 0, 0, 180))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(9))); im = Image.alpha_composite(im, lay); return Image.alpha_composite(im, hl.filter(ImageFilter.GaussianBlur(10)))
def gm(word, sub, key):
    base = Image.new("RGB", (W, H), (14, 26, 46)); grad = Image.linear_gradient("L").resize((W, H)); base = Image.composite(Image.new("RGB", (W, H), (20, 39, 68)), base, grad.point(lambda v: int(v * 0.6)))
    n = Image.effect_noise((W, H), 22).convert("RGB"); base = Image.blend(base, ImageChops.overlay(base, n), 0.12); im = base.convert("RGBA")
    f0 = ImageFont.truetype(AN, 250); lines = word.split("|"); gl = []
    for ln in lines:
        tmp = Image.new("L", (1800, 330), 0); ImageDraw.Draw(tmp).text((0, 0), ln, font=f0, fill=255); gl.append(tmp.crop(tmp.getbbox()))
    gw = max(g.width for g in gl); gh = sum(g.height for g in gl) + 18 * (len(gl) - 1); glyph = Image.new("L", (gw, gh), 0); yy_ = 0
    for g in gl: glyph.paste(g, ((gw - g.width) // 2, yy_)); yy_ += g.height + 18
    sc = min(800 / gw, 330 / gh); glyph = glyph.resize((int(gw * sc), int(gh * sc)), Image.LANCZOS); gx, gy = int(840 - glyph.width / 2), 26
    fs = ImageFont.truetype(SER, 42); s = "   ".join(" ".join(w) for w in sub.split()); sy_ = gy + glyph.height + 24
    tm = Image.new("L", (W, H), 0); tm.paste(glyph, (gx, gy)); ImageDraw.Draw(tm).text((840, sy_), s, font=fs, fill=255, anchor="ma")
    rv = v8["branch_rivers"](seed=9); rv.putalpha(ImageChops.subtract(rv.split()[3].point(lambda v: int(v * 0.45)), tm.filter(ImageFilter.MaxFilter(31)))); im = Image.alpha_composite(im, rv)
    # (a glowing Hudson ribbon was tried and dropped: it read as a light streak behind the icon; the faint hairline rivers carry the map)
    sx, sy = 630, 525; ix, iy = 1060, 470
    ic = Image.open("youtube/thumb/icon_fort_1606.jpg").convert("RGB").crop((330, 10, 1740, 1010))   # vidIQ painted fort on the rock, 1606 flag; feathered into the navy (no box edge)
    ic = ImageEnhance.Brightness(ImageEnhance.Contrast(ic).enhance(1.10)).enhance(1.18).convert("RGBA")
    ic.thumbnail((490, 490), Image.LANCZOS); fm = Image.new("L", ic.size, 0); ImageDraw.Draw(fm).ellipse([ic.width * 0.04, ic.height * 0.0, ic.width * 0.96, ic.height * 1.02], fill=255)
    _r = np.array(ic).astype(np.float32); _l = _r[..., :3].mean(-1); _k = np.clip((_l - 22) / 40, 0, 1); _sc = ic.width / 1410.0
    _yy = np.mgrid[0:_k.shape[0], 0:_k.shape[1]][0] / _k.shape[0]; _k = np.maximum(_k, np.clip((_yy - 0.6) / 0.12, 0, 1) * 0.85)   # keep the rock under the fort (critic 2)
    _fz = np.zeros_like(_k, bool); _fz[int(70 * _sc):int(335 * _sc), int(540 * _sc):int(900 * _sc)] = True
    _R, _G, _B = _r[..., 0], _r[..., 1], _r[..., 2]; _flag = _fz & ((_B - _R > 50) | (_l > 90) | (_R > _G * 1.4))   # flag cloth keeps its colours (its blue is darker than the sky key)
    _k = np.maximum(_k, cv2.GaussianBlur(_flag.astype(np.float32), (5, 5), 0)); _k = _k[..., None]   # dark sky -> the thumbnail navy: no box edge (critic 1)
    _r[..., :3] = _r[..., :3] * _k + np.array([18, 33, 58], np.float32) * (1 - _k); ic = Image.fromarray(_r.astype(np.uint8))
    ic.putalpha(fm.filter(ImageFilter.GaussianBlur(26))); px, py = int(ix - ic.width / 2), int(iy - ic.height / 2)
    lx, ly = px + ic.width * 0.5, py + ic.height * 0.45                   # torch-lit palisade
    bloom = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(bloom).ellipse([lx - 170, ly - 90, lx + 170, ly + 90], fill=(255, 138, 42, 90)); im = Image.alpha_composite(im, bloom.filter(ImageFilter.GaussianBlur(50)))
    im.alpha_composite(ic, (px, py))
    im = glossy_seal(im, (sx, sy), 86)
    S3 = 3; lay3 = Image.new("RGBA", (W * S3, H * S3), (0, 0, 0, 0))   # arrow drawn at 3x and downsampled = smooth edges; starts clear of the seal
    ax0, ay0, ax1, ay1 = sx + 100, sy - 5, ix - 175, sy - 10
    lay3 = v5["taper_arrow"](lay3, [(ax0 * S3, ay0 * S3), ((ax0 + ax1) / 2 * S3, (sy - 140) * S3), (ax1 * S3, ay1 * S3)], 58 * S3, 34 * S3, (120, 184, 255, 255), glow=(70, 150, 240, 200))
    im = Image.alpha_composite(im, lay3.resize((W, H), Image.LANCZOS))
    fl = ImageFont.truetype(SER, 38)
    for t, (x, y), anc in [("THE MARSH", (630, 412), "ms"), ("STONY POINT", (1060, 668), "ms")]:
        g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text((x, y), t, font=fl, fill=(255, 210, 140, 160), anchor=anc); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(6)))
        im = v5["text_shadow"](im, (x, y), t, fl, (246, 232, 196), anc, off=(2, 3), blur=3, op=220, stroke_width=1, stroke_fill=(246, 232, 196))
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); shg = Image.new("RGBA", glyph.size, (0, 0, 0, 255)); shg.putalpha(glyph.point(lambda v: int(v * 0.5))); sh.alpha_composite(shg, (gx, gy + 8))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(12))); col = Image.new("RGBA", glyph.size, (244, 236, 216, 255)); col.putalpha(glyph); im.alpha_composite(col, (gx, gy))
    im = v5["text_shadow"](im, (840, sy_), s, fs, (232, 220, 192), "ma", off=(0, 3), blur=4, op=180)
    b, (fx, fy) = cutout(330, flip=True, grade="warm"); x0, y0 = int(235 - fx), int(118 - fy)
    im = place(im, b, x0, y0, (156, 196, 255), "left")
    out = f"youtube/thumb/wayne-B-gm-{key}.jpg"; im.convert("RGB").save(out, quality=94); outs.append(out)
gm("HE PLANNED.", "THEN THE FORT FELL", "HE_PLANNED")
print(outs)
