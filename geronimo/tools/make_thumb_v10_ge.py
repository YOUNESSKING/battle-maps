"""Geronimo #29 thumbnail B (Test & Compare) in the Grand Maneuver recipe (after tools/make_thumb_v10_lb.py, #27 B critics 8.3/8.7):
navy map (our border-country map: carved rivers + faint relief, assets/border_m_water.png + border_hd_lift.jpg), the REAL A. F. Randall 1886
portrait of Geronimo on the LEFT (rembg cut from tools/make_thumb_cut_ge.py; warm colour tone only, no repaint),
NEVER CAUGHT (cream Anton) over the twist DIED A PRISONER (big Anton, PRISONER bright red, dark outline) = the same words as A;
a red wax seal embossed 1886 (Skeleton Canyon, the surrender) -> ONE tapered glowing gold arc -> the payoff: a cold iron gate drawn in code
with a small dark 1909 seal and the label FORT SILL (he died a prisoner of war there, 17 Feb 1909).
usage (from geronimo/): python3 tools/make_thumb_v10_ge.py  -> youtube/thumb_B.jpg"""
import math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; CIN = "tools/cinzel-600.ttf"
rng = np.random.default_rng(1909)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
# ---------------- navy map: our usa map (land mask, carved rivers, relief), geo-true so the arc runs Skeleton Canyon -> Fort Sill ----------------
Z = 256 * 2 ** 6; OX, OY = 2382, 5707                                          # assets/usa.json (zoom 6, 2880x1620; _m art is 2x)
def ll(lat, lon):
    x = (lon + 180) / 360 * Z - OX; s_ = math.sin(math.radians(lat)); y = (0.5 - math.log((1 + s_) / (1 - s_)) / (4 * math.pi)) * Z - OY; return x, y
SX, SY = 735, 548; FSX = 1075                                                  # Skeleton Canyon seal, Fort Sill seal x (thumb px)
(sx0, sy0), (fx0, fy0) = ll(31.59, -109.05), ll(34.67, -98.40)
sc = (FSX - SX) / (fx0 - sx0); X0, Y0 = sx0 - SX / sc, sy0 - SY / sc; CW, CH = W / sc, H / sc; FSY = (fy0 - Y0) * sc
print("usa crop", round(X0), round(Y0), round(CW), round(CH), "Fort Sill y", round(FSY))
land = np.array(Image.open("assets/usa_m_land.png").split()[3].crop((int(X0), int(Y0), int(X0 + CW), int(Y0 + CH))).resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
wat = np.array(Image.open("assets/usa_m_water.png").split()[3].crop((int(X0), int(Y0), int(X0 + CW), int(Y0 + CH))).resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
rel = np.array(Image.open("assets/usa_hd_lift.jpg").convert("L").crop((int(X0 * 2), int(Y0 * 2), int((X0 + CW) * 2), int((Y0 + CH) * 2))).resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
riv = wat * land                                                               # rivers = water inside the land
rz = (rel - rel.mean()) / (rel.std() + 1e-6)
landc = np.array([20, 36, 70], np.float32) / 255; seac = np.array([8, 16, 34], np.float32) / 255
base = landc * (0.80 + 0.22 * np.clip(rz, -2, 2)[..., None] * 0.5)              # relief shading on the land
base = base * land[..., None] + seac * (1 - land[..., None])
coast = np.clip(cv2.GaussianBlur(land, (0, 0), 1.2) - cv2.GaussianBlur(land, (0, 0), 4.0), 0, 1) * 3
base += coast[..., None] * np.array([0.20, 0.30, 0.45], np.float32) * 0.6
rl = cv2.GaussianBlur(riv, (0, 0), 0.6); base = base * (1 - rl[..., None] * 0.6) + rl[..., None] * np.array([0.40, 0.55, 0.78], np.float32) * 0.6
vig = 1 - 0.45 * np.clip(((xx - 760) / 900) ** 2 + ((yy - 380) / 560) ** 2, 0, 1); base *= vig[..., None]
im = Image.fromarray(np.clip(base * 255, 0, 255).astype(np.uint8)).convert("RGBA")
# ---------------- portrait left (real photo, warm tone) ----------------
cut = Image.open("youtube/thumb/ge_randall_cut.png").convert("RGBA")
FT, FB, FXc = 360, 750, 840; FACE = 322; s_ = FACE / (FB - FT)
cut = cut.resize((int(cut.width * s_), int(cut.height * s_)), Image.LANCZOS)
rgb = np.array(cut.convert("RGB")).astype(np.float32) / 255; al = np.array(cut.split()[3])
g_ = rgb @ np.array([0.3, 0.59, 0.11], np.float32); g_ = np.clip((g_ - 0.03) * 1.15, 0, 1)
sep = np.stack([g_ * 1.08 + 0.035, g_ * 0.93 + 0.02, g_ * 0.74 + 0.005], -1)
_y = np.arange(sep.shape[0])[:, None] + int(196 - FT * s_); sep = sep * (1 - 0.40 * np.clip((_y - 470) / 250.0, 0, 1))[..., None]   # tone only: the shirt steps back, the face stays brightest
cut = Image.fromarray(np.clip(sep * 255, 0, 255).astype(np.uint8)).convert("RGBA"); cut.putalpha(Image.fromarray(al)); cut = ImageEnhance.Contrast(cut).enhance(1.12)
PX, PY = 212, 196                                                      # face centre x, hairline y in the thumbnail
big = Image.new("RGBA", (W + 4000, H + 4000), (0, 0, 0, 0)); big.alpha_composite(cut, (int(PX - FXc * s_) + 2000, int(PY - FT * s_) + 2000)); lay = big.crop((2000, 2000, 2000 + W, 2000 + H))
_xf = 1 - (1 - np.clip((600 - xx) / 50.0, 0, 1)) * np.clip((470 - yy) / 40.0, 0, 1)      # hides the rifle barrel that pokes out at the upper right
fade = Image.fromarray((np.clip((yy - 60) / 60.0, 0, 1) ** 1.3 * _xf * 255).astype(np.uint8)); lay.putalpha(ImageChops.multiply(lay.split()[3], fade))
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (0, 0, 0, 235)), (16, 12), lay.split()[3]); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(16)))
im = Image.alpha_composite(im, lay)
_a = lay.split()[3]; _e = ImageChops.subtract(_a, _a.filter(ImageFilter.MinFilter(5))).filter(ImageFilter.GaussianBlur(0.8))
_side = Image.fromarray((np.clip(1.3 - xx / 600.0, 0.5, 1) * np.clip(1.4 - yy / 700.0, 0.45, 1) * 255).astype(np.uint8))   # warm rim strongest on the top/left (hair) edge
_rim = Image.new("RGBA", (W, H), (242, 215, 160, 0)); _rim.putalpha(ImageChops.multiply(_e, _side).point(lambda v: int(v * 0.55))); im = Image.alpha_composite(im, _rim)   # a softer warm rim, no white halo
# ---------------- word + twist ----------------
def fit(font_path, text, width, start):
    s = start
    while ImageFont.truetype(font_path, s).getlength(text) > width: s -= 2
    return ImageFont.truetype(font_path, s)
def outlined(im, xy, parts, font, stroke=0, shadow=10):
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dg = ImageDraw.Draw(g); x = xy[0]
    for t, col in parts: dg.text((x + 7, xy[1] + 9), t, font=font, fill=(0, 0, 0, 210), stroke_width=stroke, stroke_fill=(0, 0, 0, 210)); x += font.getlength(t)
    im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(shadow))); d = ImageDraw.Draw(im); x = xy[0]
    for t, col in parts: d.text((x, xy[1]), t, font=font, fill=col + (255,), stroke_width=stroke, stroke_fill=(20, 6, 6, 255)); x += font.getlength(t)
    return im
RIGHT = 1167
f1 = fit(AN, "NEVER CAUGHT", 520, 260); bb1 = f1.getbbox("NEVER CAUGHT"); x1 = RIGHT - bb1[2]; y1 = 22 - bb1[1]
im = outlined(im, (x1, y1), [("NEVER CAUGHT", (246, 238, 220))], f1)
TW = "DIED A PRISONER"; f2 = fit(AN, TW, 770, 260); bb2 = f2.getbbox(TW); x2 = RIGHT - bb2[2] - 6; y2 = 22 + (bb1[3] - bb1[1]) + 16 - bb2[1]
im = outlined(im, (x2, y2), [("DIED A ", (246, 238, 220)), ("PRISONER", (255, 44, 32))], f2, stroke=5)
twist_bot = y2 + bb2[3]
print("line1", (x1 + bb1[0], 22, RIGHT, 22 + bb1[3] - bb1[1]), "line2", (x2 + bb2[0], y2 + bb2[1], x2 + bb2[2], twist_bot))
# ---------------- seal + arrow ----------------
def seal(im, c, R, txt="1876", dull=1.0):
    sx, sy = c; lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay); r2 = np.random.default_rng(5)
    for i in range(30):
        a = i / 30 * 2 * math.pi + r2.uniform(-0.05, 0.05); rr = R * r2.uniform(0.18, 0.34); d.ellipse([sx + math.cos(a) * R * 0.96 - rr, sy + math.sin(a) * R * 0.96 - rr, sx + math.cos(a) * R * 0.96 + rr, sy + math.sin(a) * R * 0.96 + rr], fill=(112, 8, 14, 255))
    d.ellipse([sx + R * 0.15 - R * 0.16, sy + R * 1.05 - R * 0.22, sx + R * 0.15 + R * 0.16, sy + R * 1.05 + R * 0.30], fill=(112, 8, 14, 255))
    for r in range(int(R), 0, -1):
        t = r / R; d.ellipse([sx - r - (1 - t) * R * 0.2, sy - r - (1 - t) * R * 0.2, sx + r - (1 - t) * R * 0.2, sy + r - (1 - t) * R * 0.2], fill=(int(96 + 134 * (1 - t) ** 1.2), int(10 + 60 * (1 - t) ** 2), int(16 + 56 * (1 - t) ** 2), 255))
    d.ellipse([sx - R * 0.74, sy - R * 0.74, sx + R * 0.74, sy + R * 0.74], outline=(80, 6, 10, 255), width=5)
    f = ImageFont.truetype(CIN, int(R * 0.62)); t = txt
    d.text((sx + 2, sy + 3), t, font=f, fill=(70, 4, 8, 255), anchor="mm"); d.text((sx, sy), t, font=f, fill=(238, 214, 150, 255), anchor="mm")
    hl = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(hl).ellipse([sx - R * 0.75, sy - R * 0.85, sx - R * 0.05, sy - R * 0.35], fill=(255, 210, 210, 80))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse([sx - R + 6, sy - R + 11, sx + R + 6, sy + R + 11], fill=(0, 0, 0, 180))
    if dull < 1:   # a darker, dulled seal for the land taken in 1877
        la = np.array(lay).astype(np.float32); la[..., :3] *= dull; lay = Image.fromarray(la.astype(np.uint8)); hl = Image.new("RGBA", im.size, (0, 0, 0, 0))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(9))); im = Image.alpha_composite(im, lay); return Image.alpha_composite(im, hl.filter(ImageFilter.GaussianBlur(10)))
def glow_arrow(im, pts, w0, w1, S=3):
    Wb, Hb = W * S, H * S; (a, b, c, e) = [(x * S, y * S) for x, y in pts]; N = 220
    P = [((1 - t) ** 3 * a[0] + 3 * (1 - t) ** 2 * t * b[0] + 3 * (1 - t) * t ** 2 * c[0] + t ** 3 * e[0], (1 - t) ** 3 * a[1] + 3 * (1 - t) ** 2 * t * b[1] + 3 * (1 - t) * t ** 2 * c[1] + t ** 3 * e[1]) for t in np.linspace(0, 1, N)]
    hl = w1 * S * 2.3; acc = 0; cutn = N - 1
    for i in range(N - 1, 0, -1):
        acc += math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])
        if acc >= hl * 0.8: cutn = i; break
    Q = P[:cutn + 1]; Lf, Rt = [], []
    for i in range(len(Q)):
        p0, p1 = Q[max(i - 1, 0)], Q[min(i + 1, len(Q) - 1)]; ang = math.atan2(p1[1] - p0[1], p1[0] - p0[0]); u = i / (len(Q) - 1)
        w = (w0 + (w1 - w0) * u) * S / 2 * (0.35 + 0.65 * min(1, u * 6))
        Lf.append((Q[i][0] + math.cos(ang + math.pi / 2) * w, Q[i][1] + math.sin(ang + math.pi / 2) * w)); Rt.append((Q[i][0] - math.cos(ang + math.pi / 2) * w, Q[i][1] - math.sin(ang + math.pi / 2) * w))
    ex, ey = P[-1]; ang = math.atan2(P[-1][1] - Q[-1][1], P[-1][0] - Q[-1][0]); bx, by = ex - math.cos(ang) * hl, ey - math.sin(ang) * hl; hw = w1 * S * 1.25
    nb = lambda f, s: (bx + math.cos(ang) * hl * f + math.cos(ang + math.pi / 2) * hw * s, by + math.sin(ang) * hl * f + math.sin(ang + math.pi / 2) * hw * s)
    poly = Lf + [nb(-0.12, 1.0), (ex, ey), nb(-0.12, -1.0)] + Rt[::-1]
    m = Image.new("L", (Wb, Hb), 0); ImageDraw.Draw(m).polygon(poly, fill=255)
    gl = Image.new("RGBA", (Wb, Hb), (255, 196, 110, 0)); gl.putalpha(m.filter(ImageFilter.GaussianBlur(12 * S)).point(lambda v: int(min(255, v * 1.6) * 0.65)))
    sh = Image.new("RGBA", (Wb, Hb), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (Wb, Hb), (0, 0, 0, 150)), (5 * S, 8 * S), m)
    rim = Image.new("RGBA", (Wb, Hb), (176, 124, 40, 255)); rim.putalpha(m)
    body = Image.new("RGBA", (Wb, Hb), (246, 214, 132, 255)); body.putalpha(m.filter(ImageFilter.MinFilter(2 * S + 1)))
    lay = Image.alpha_composite(Image.alpha_composite(Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6 * S)), gl), rim), body)
    return Image.alpha_composite(im, lay.resize((W, H), Image.LANCZOS))
def rim_text(im, c, R, top, bottom, size, fill=(246, 224, 160)):
    """curved rim lettering between the seal's inner ring and its edge (top arc reads left->right over the top, bottom arc left->right under)"""
    f = ImageFont.truetype(CIN, size); lay = Image.new("RGBA", im.size, (0, 0, 0, 0))
    for txt, mid, sgn in [(top, -90, 1), (bottom, 90, -1)]:
        ws = [f.getlength(ch) for ch in txt]; tot = sum(ws) + 2 * (len(txt) - 1); rr = R * 0.87
        ang = mid - sgn * math.degrees(tot / 2 / rr); 
        for ch, w_ in zip(txt, ws):
            a_ = ang + sgn * math.degrees((w_ / 2) / rr); x = c[0] + rr * math.cos(math.radians(a_)); y = c[1] + rr * math.sin(math.radians(a_))
            g = Image.new("RGBA", (size * 2, size * 2), (0, 0, 0, 0)); gd = ImageDraw.Draw(g)
            gd.text((size + 1, size + 2), ch, font=f, fill=(60, 4, 8, 255), anchor="mm"); gd.text((size, size), ch, font=f, fill=fill + (255,), anchor="mm", stroke_width=1, stroke_fill=fill + (255,))
            g = g.rotate(-(a_ + 90) if sgn > 0 else -(a_ - 90), resample=Image.BICUBIC)
            lay.alpha_composite(g, (int(x - size), int(y - size))); ang += sgn * math.degrees((w_ + 2) / rr)
    return Image.alpha_composite(im, lay)
FSY = max(FSY, 330)
im = glow_arrow(im, [(SX + 40, SY - 104), (SX + 80, SY - 200), (FSX - 210, FSY - 120), (FSX - 116, FSY - 18)], 8, 18)   # one flat smooth gold arc, rim to rim, west -> east (the #27 B shape)
im = seal(im, (SX, SY), 106, "1886"); im = rim_text(im, (SX, SY), 106, "SURRENDER", "SKELETON CANYON", 22)
im = seal(im, (FSX, FSY), 106, "1909", 0.92); im = rim_text(im, (FSX, FSY), 106, "PRISONER OF WAR", "FORT SILL", 22)
def label(im, xy, text, size, fill=(246, 230, 190)):
    f = ImageFont.truetype(CIN, size); g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text(xy, text, font=f, fill=(0, 0, 0, 255), anchor="mt")
    im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(5))); ImageDraw.Draw(im).text(xy, text, font=f, fill=fill + (255,), anchor="mt", stroke_width=1, stroke_fill=(40, 26, 10)); return im
pass   # SKELETON CANYON label dropped (round 2: it sat on the shirt; the seal + date carry it)
gr = rng.normal(0, 4, (H, W, 1)).astype(np.float32); a = np.array(im.convert("RGB")).astype(np.float32) + gr
out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); out.save("youtube/thumb_B.jpg", quality=93)
print("seals", (SX, SY), (FSX, round(FSY)))
