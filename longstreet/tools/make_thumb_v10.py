"""Longstreet B (Grand Maneuver recipe; copy of the Marion v10 script, inputs/positions/labels changed). Marion docs: v9 (owner 2026-11-17; harsh critics round 6): the portrait is now a TRUE cut-out (oil repaint of the lithograph,
helmet in frame, top feathered, shoulders bleeding off the bottom, facing the action, warm rim light + drop shadow, overlapping the scene).
Grant style: 14 red + 6 blue small grounded blocks (perspective shrink), thick solid cream escape arrow with dark outline.
GM style: wide GONE., one glowing main river + few hairlines, glossy seal with steel sabres, bold ivory labels, big lit island payoff.
usage (from marion/): python3 tools/make_thumb_v10.py"""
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
SRC = Image.open("youtube/thumb/longstreet_oil_cut.png").convert("RGBA")   # 1152x2048; face centre (560, 890), brow..chin ~260
def cutout(face_h, flip, grade, crop_top=0, feather=0):
    """face_h = hair-top to beard-bottom height in px (source: 85..1000 = 915 px)"""
    b = SRC.copy(); a = np.array(b.split()[3]).astype(np.float32)
    a = cv2.erode(a, np.ones((11, 11), np.uint8), 1); _, a = cv2.threshold(a, 128, 255, cv2.THRESH_BINARY); a = cv2.GaussianBlur(a, (3, 3), 0)   # hard 2 px matte
    rgb = b.convert("RGB").filter(ImageFilter.GaussianBlur(0.9)); rgb = ImageEnhance.Contrast(rgb).enhance(1.05); rgb = ImageEnhance.Color(rgb).enhance(0.9)
    b = rgb.convert("RGBA"); b.putalpha(Image.fromarray(a.astype(np.uint8))); fx = 560
    if flip: b = b.transpose(Image.FLIP_LEFT_RIGHT); fx = 1152 - 560
    s_ = face_h / 915.0; return b.resize((int(b.width * s_), int(b.height * s_)), Image.LANCZOS), (fx * s_, 85 * s_)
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
def grant(word, key):
    rng = np.random.default_rng(5)
    im = Image.open("youtube/thumb/bg_vidiq_brick.jpg").convert("RGB").crop((0, 100, 1500, 944)).resize((W, H), Image.LANCZOS)
    im = ImageEnhance.Contrast(im).enhance(1.05).convert("RGBA")
    fog = Image.new("RGBA", (W, H), (0, 0, 0, 0)); fd = ImageDraw.Draw(fog)
    for k in range(5): r = 100 + k * 30; fd.ellipse([150 - r * 1.5, 470 - r * 0.6, 150 + r * 1.5, 470 + r * 0.6], fill=(238, 234, 222, 26))
    im = Image.alpha_composite(im, fog.filter(ImageFilter.GaussianBlur(40)))
    # red Legion column packed on the dusty road (2 files, shrinking toward the house)
    a0, a1 = (612, 284), (872, 432)
    for i in range(9):
        t = i / 8; x = a0[0] + (a1[0] - a0[0]) * t; y = a0[1] + (a1[1] - a0[1]) * t; sc = 0.7 + 0.45 * t
        for off in (-1, 1): im = block(im, (x + off * 7 * sc, y - off * 10 * sc), (184, 30, 40), 20 * sc, 13 * sc)
    blue = [(330, 440), (356, 452), (306, 458), (332, 470), (380, 436), (356, 426)]
    for c in blue: im = block(im, c, (30, 76, 172), 22, 14)
    im = v5["taper_arrow"](im, [(300, 432), (210, 352), (80, 410)], 34, 16, (246, 236, 210, 225), glow=(255, 214, 150, 170))
    im = v8["label"](im, (280, 368), "MARION", (34, 78, 190)); im = v8["label"](im, (600, 216), "TARLETON", (178, 24, 30))
    pan = Image.new("RGBA", (W, H), (0, 0, 0, 0)); pd = ImageDraw.Draw(pan)
    for x in range(840, W): pd.line([(x, 0), (x, H)], fill=(11, 11, 11, int(255 * min(1, (x - 840) / 120))))
    im = Image.alpha_composite(im, pan)
    b, (fx, fy) = cutout(190, flip=True, grade="cool"); x0, y0 = int(1060 - fx), int(355 - fy)
    im = place(im, b, x0, y0, (255, 214, 150), "left")
    d = ImageDraw.Draw(im); d.rectangle([28, 26, 28 + 330, 26 + 52], fill=(17, 17, 17)); d.text((44, 30), "BLACK RIVER · 1780", font=ImageFont.truetype(OS, 34), fill=(247, 243, 234))
    f = ImageFont.truetype(AN, 150); trk = 6; tw = sum(ImageDraw.Draw(im).textlength(ch, font=f) + trk for ch in word) - trk
    bx, by, bh = 34, 528, 160; im = v8["torn_grain"](im, bx, by, int(tw + 80), bh)
    x = bx + 40
    for ch in word: im = v5["text_shadow"](im, (x, by + bh / 2 + 6), ch, f, (255, 255, 255), "lm", off=(0, 6), blur=8, op=170, stroke_width=3, stroke_fill=(42, 0, 0)); x += ImageDraw.Draw(im).textlength(ch, font=f) + trk
    out = f"youtube/thumb/marion-V10-grant-{key}.jpg"; im.convert("RGB").save(out, quality=94); outs.append(out)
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
    f0 = ImageFont.truetype(AN, 250); tmp = Image.new("L", (1600, 330), 0); ImageDraw.Draw(tmp).text((0, 0), word, font=f0, fill=255); glyph = tmp.crop(tmp.getbbox())
    glyph = glyph.resize((min(900, int(glyph.width * 1.2)), glyph.height), Image.LANCZOS); gx, gy = int(800 - glyph.width / 2), 30
    fs = ImageFont.truetype(SER, 42); s = "   ".join(" ".join(w) for w in sub.split()); sy_ = gy + glyph.height + 24
    tm = Image.new("L", (W, H), 0); tm.paste(glyph, (gx, gy)); ImageDraw.Draw(tm).text((800, sy_), s, font=fs, fill=255, anchor="ma")
    rv = v8["branch_rivers"](seed=9); rv.putalpha(ImageChops.subtract(rv.split()[3].point(lambda v: int(v * 0.45)), tm.filter(ImageFilter.MaxFilter(31)))); im = Image.alpha_composite(im, rv)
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
    f0 = ImageFont.truetype(AN, 250); tmp = Image.new("L", (1600, 330), 0); ImageDraw.Draw(tmp).text((0, 0), word, font=f0, fill=255); glyph = tmp.crop(tmp.getbbox())
    glyph = glyph.resize((min(900, int(glyph.width * 1.2)), glyph.height), Image.LANCZOS); gx, gy = int(800 - glyph.width / 2), 30
    fs = ImageFont.truetype(SER, 42); s = "   ".join(" ".join(w) for w in sub.split()); sy_ = gy + glyph.height + 24
    tm = Image.new("L", (W, H), 0); tm.paste(glyph, (gx, gy)); ImageDraw.Draw(tm).text((800, sy_), s, font=fs, fill=255, anchor="ma")
    rv = v8["branch_rivers"](seed=9); rv.putalpha(ImageChops.subtract(rv.split()[3].point(lambda v: int(v * 0.45)), tm.filter(ImageFilter.MaxFilter(31)))); im = Image.alpha_composite(im, rv)
    # one brighter glowing river through the empty centre (Bull Run, schematic) so the middle of the map is not bare
    kp = np.array([(400, 372), (500, 336), (610, 366), (700, 424), (790, 440), (880, 478)], float); tt = np.linspace(0, 1, len(kp)); t2 = np.linspace(0, 1, 120)
    br = [(float(np.interp(t, tt, kp[:, 0])), float(np.interp(t, tt, kp[:, 1]))) for t in t2]
    from scipy.ndimage import gaussian_filter1d
    bx_, by_ = gaussian_filter1d([q[0] for q in br], 7, mode="nearest"), gaussian_filter1d([q[1] for q in br], 7, mode="nearest"); br = list(zip(bx_, by_))
    gl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); gd = ImageDraw.Draw(gl); gd.line(br, fill=(80, 150, 235, 150), width=20, joint="curve")
    im = Image.alpha_composite(im, gl.filter(ImageFilter.GaussianBlur(9))); ln = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(ln).line(br, fill=(190, 220, 255, 190), width=3, joint="curve"); im = Image.alpha_composite(im, ln)
    sx, sy = 560, 520; ix, iy = 1050, 500
    ic = Image.open("youtube/thumb/icon_vidiq_stonebridge_raw.png").convert("RGBA"); ic = ic.crop(ic.getbbox())
    ia = np.array(ic.split()[3]).astype(float); h0 = int(ic.height * 0.66); ia[h0:] *= np.linspace(1, 0, ic.height - h0)[:, None] ** 2.2; ic.putalpha(Image.fromarray(ia.astype(np.uint8)))   # no white cloud plate
    ic.thumbnail((410, 410), Image.LANCZOS); px, py = int(ix - ic.width / 2), int(iy - ic.height * 0.62)
    lx, ly = px + ic.width * 0.565, py + ic.height * 0.47                  # lantern position in the icon
    bloom = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(bloom).ellipse([lx - 150, ly - 150, lx + 150, ly + 150], fill=(255, 138, 42, 150)); im = Image.alpha_composite(im, bloom.filter(ImageFilter.GaussianBlur(60)))
    im.alpha_composite(ic, (px, py))
    hot = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(hot).ellipse([lx - 90, ly - 90, lx + 90, ly + 90], fill=(255, 160, 60, 120)); im = Image.alpha_composite(im, hot.filter(ImageFilter.GaussianBlur(30)))
    im = glossy_seal(im, (sx, sy), 92)
    im = v5["taper_arrow"](im, [(sx + 100, sy - 4), (740, sy - 110), (ix - 195, sy - 15)], 40, 20, (110, 178, 255, 255), glow=(70, 150, 240, 200))
    fl = ImageFont.truetype(SER, 30)
    for t, (x, y), anc in [("THOROUGHFARE GAP", (490, 632), "ls"), ("STONE BRIDGE", (1015, 632), "ms")]:
        g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text((x, y), t, font=fl, fill=(255, 210, 140, 160), anchor=anc); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(6)))
        im = v5["text_shadow"](im, (x, y), t, fl, (246, 232, 196), anc, off=(2, 3), blur=3, op=220, stroke_width=1, stroke_fill=(246, 232, 196))
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); shg = Image.new("RGBA", glyph.size, (0, 0, 0, 255)); shg.putalpha(glyph.point(lambda v: int(v * 0.5))); sh.alpha_composite(shg, (gx, gy + 8))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(12))); col = Image.new("RGBA", glyph.size, (244, 236, 216, 255)); col.putalpha(glyph); im.alpha_composite(col, (gx, gy))
    im = v5["text_shadow"](im, (800, sy_), s, fs, (232, 220, 192), "ma", off=(0, 3), blur=4, op=180)
    b, (fx, fy) = cutout(520, flip=True, grade="warm"); x0, y0 = int(185 - fx), int(130 - fy)
    im = place(im, b, x0, y0, (156, 196, 255), "right")
    out = f"youtube/thumb/longstreet-B-gm-{key}.jpg"; im.convert("RGB").save(out, quality=94); outs.append(out)
gm("HE WAITED.", "THEN 25,000 MEN STRUCK", "HE_WAITED")
print(outs)
