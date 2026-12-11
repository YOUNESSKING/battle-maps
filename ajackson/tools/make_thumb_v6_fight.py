"""JACKSON thumbnail v6 (owner 2026-12-11): new MAIN = the channel "Back Door" recipe, but a FIGHT IN MOTION.
The British charge breaks apart at the mud wall: red blocks shattered at the canal, a few routed back, red attack arrows
stopped/broken at the wall, the blue line behind the rampart firing (muzzle flashes + rolling gun smoke), blue counter-fire cue.
Darker, moodier: powder smoke, dim cold dawn, orange fire glow. v5 A (HE DUG.) becomes the B version and is not touched.
Background: vidIQ painted aerial (no people) ajackson/assets/thumb_bg_v6/bg_v6_chalmette_smoke.jpg.
v7 (critics 7 / 6.5): fewer, bigger elements for 168x94: one big red attack arrow snapped at the wall, one bold fire band of
8 large flashes, 3 big broken red columns + a few routed, wider blue counter-fire arrow, only THE MUD WALL tag (+30 %), smoke/debris
over the lower field. v6 outputs kept in git (commit 2a2948b3).
v8 (critics 8 / 7): short red arrow starts from the British column and drives up into the wall, snapped head tumbles down
with a gap, 2x impact burst, denser red mass at the wall base, blue arrow 40 px left. v7 = commit b908ec53.
Portrait: ajackson/assets/portraits/jackson_repaint_cutout.png in sepia (as v5). Band/tags/blocks code from make_thumb_backdoor.py.
usage:
  python3 ajackson/tools/make_thumb_v6_fight.py                       -> both owner variants (WAR WAS OVER main + PEACE WAS SIGNED alt)
  python3 ajackson/tools/make_thumb_v6_fight.py "THE WAR|WAS OVER." out.jpg   ("|" = line break in the band)"""
import sys, math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops, ImageOps
R = '/home/user/battle-maps/'; AJ = R + 'ajackson/'; OUT = AJ + 'youtube/new_thumbs/'
W, H = 1280, 720; AN = R + "marion/tools/Anton-Regular.ttf"; SERB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
VARIANTS = [("THE WAR|WAS OVER.", OUT + "thumb_v8_A_MAIN_fight_WAR_WAS_OVER.jpg"),
            ("PEACE WAS|SIGNED.", OUT + "thumb_v8_A_alt_fight_PEACE_WAS_SIGNED.jpg")]
RED, BLUE = (186, 30, 36), (40, 84, 186)
def wall_y(x): return 314 - 0.138 * x          # top of the rampart in output coords (measured on the crop)
def canal_y(x): return 342 + 0.12 * x          # the canal in front of it
WALL_ANG = math.atan(-0.138)

def scene():
    rng = np.random.default_rng(15)
    # ---------- background: crop + dark cold dawn grade (keep the fire glow along the wall) ----------
    src = Image.open(AJ + "assets/thumb_bg_v6/bg_v6_chalmette_smoke.jpg").convert("RGB")
    im = src.crop((150, 330, 1263, 956)).resize((W, H), Image.LANCZOS)   # zoomed onto the wall
    a = np.asarray(im).astype(float) / 255
    lum = a @ [0.3, 0.59, 0.11]
    orange = np.clip((a[..., 0] - a[..., 2]) * 2.2, 0, 1)                 # fire + sun pixels
    yy, xx = np.mgrid[0:H, 0:W].astype(float)
    sky = np.clip((230 - yy) / 140, 0, 1) * np.clip((700 - xx) / 300, 0, 1)   # the sun corner: cool it down hard
    keep = np.clip(orange * 1.3, 0, 1) * (1 - sky * 0.6)                                       # fire glow survives, sun glare does not
    cold = np.stack([lum * 0.80, lum * 0.90, lum * 1.05], -1)              # blue-grey
    a = cold * (1 - keep[..., None] * 0.9) + a * (keep[..., None] * 0.9)
    a = a * 0.97
    a = np.clip((a - 0.5) * 1.18 + 0.5 - 0.04, 0, 1)
    vig = 1 - 0.45 * np.clip(np.hypot((xx - 470) / 820, (yy - 270) / 520) - 0.35, 0, 1)
    a = a * vig[..., None]
    a = a * (1 - 0.42 * sky[..., None]) * (1 - 0.35 * np.clip((140 - yy) / 140, 0, 1)[..., None])                                    # stormy dark river/sky corner
    im = Image.fromarray((a * 255).astype(np.uint8)).convert("RGBA")

    def blur_layer(im, lay, r): return Image.alpha_composite(im, lay.filter(ImageFilter.GaussianBlur(r)))
    def smoke(im, puffs, col=(205, 205, 200), alpha=80, blur=14):
        """billowy powder smoke: each puff = a few overlapping round lobes; alpha accumulates (max), noise-broken, lit from above"""
        acc = np.zeros((H, W), np.float32)
        for (cx, cy, rx, ry) in puffs:
            for q in range(4):
                ox, oy = rng.uniform(-0.5, 0.5) * rx, rng.uniform(-0.4, 0.3) * ry; r = rng.uniform(0.55, 0.85)
                x0_, x1_ = int(max(cx + ox - rx * r, 0)), int(min(cx + ox + rx * r, W - 1)); y0_, y1_ = int(max(cy + oy - ry * r * 1.3, 0)), int(min(cy + oy + ry * r * 1.3, H - 1))
                if x1_ <= x0_ or y1_ <= y0_: continue
                gy, gx = np.mgrid[y0_:y1_, x0_:x1_]
                d = 1 - np.hypot((gx - cx - ox) / (rx * r), (gy - cy - oy) / (ry * r * 1.3))
                acc[y0_:y1_, x0_:x1_] = np.maximum(acc[y0_:y1_, x0_:x1_], np.clip(d * 2.2, 0, 1))
        n = np.asarray(ImageOps.autocontrast(Image.effect_noise((W, H), 90).convert("L").filter(ImageFilter.GaussianBlur(5)))).astype(np.float32) / 255
        al = np.clip(acc * (0.55 + 0.6 * n), 0, 1) * alpha / 255 * 1.6
        al = np.asarray(Image.fromarray((np.clip(al, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(blur))).astype(np.float32) / 255
        shade = np.asarray(Image.fromarray((acc * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6)).transform((W, H), Image.AFFINE, (1, 0, 0, 0, 1, -6))).astype(np.float32) / 255
        lit = 0.78 + 0.22 * shade                                       # tops brighter, undersides greyer
        rgb = np.stack([np.full((H, W), c, np.float32) for c in col], -1) * lit[..., None]
        base = np.asarray(im).astype(np.float32)
        base[..., :3] = base[..., :3] * (1 - al[..., None]) + rgb * al[..., None]
        return Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), "RGBA")

    def block(d, ds, x, y, ang, cw, ch, col, edge=0.55):
        ca, sa = math.cos(ang), math.sin(ang)
        pts = [(x + px * ca - py * sa, y + px * sa + py * ca) for px, py in [(-cw / 2, -ch / 2), (cw / 2, -ch / 2), (cw / 2, ch / 2), (-cw / 2, ch / 2)]]
        ds.polygon([(p[0] + 2, p[1] + 3) for p in pts], fill=(0, 0, 0, 170))
        sh = tuple(int(v * rng.uniform(0.85, 1.06)) for v in col)
        d.polygon(pts, fill=sh + (255,), outline=tuple(int(v * edge) for v in col) + (255,))

    def draw_blocks(im, items):
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d, ds = ImageDraw.Draw(lay), ImageDraw.Draw(sh)
        for it in items: block(d, ds, *it)
        im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(1.6))); return Image.alpha_composite(im, lay)

    gl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); gd0 = ImageDraw.Draw(gl)
    for x in range(0, 900, 30): gd0.ellipse([x - 40, wall_y(x) - 40, x + 40, wall_y(x) + 10], fill=(255, 110, 30, 46))
    im = blur_layer(im, gl, 22)
    # ---------- muzzle flashes along the wall, firing out at the British, each in a fresh white smoke puff ----------
    # v7: fewer, larger flashes on one bold glowing fire band (reads at 168x94)
    xs = [int(x + rng.uniform(-18, 18)) for x in np.linspace(45, 815, 8)]
    flashes = [(x, wall_y(x) + 4 + rng.uniform(-3, 3), rng.uniform(1.55, 2.05)) for x in xs]
    gb = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(gb).line([(0, wall_y(0) + 4), (860, wall_y(860) + 4)], fill=(255, 120, 30, 200), width=30)
    im = blur_layer(im, gb, 16)
    puffs = []                                     # gun smoke rolling out of the rampart and along it (wind pushes it left)
    for (x, y, s) in flashes:
        for k in range(4): puffs.append((x + 20 - k * 26 + rng.uniform(-6, 6), y + 22 - k * 6 + rng.uniform(-4, 4), 22 * s + k * 10, 11 * s + k * 3))
    im = smoke(im, puffs, col=(232, 230, 222), alpha=150, blur=5)
    # ---------- blue line behind the rampart (Jackson's men), river to swamp ----------
    blues = []
    for x0 in [30, 175, 320, 465, 610, 755]:
        for i in range(7):
            for j in range(2):
                u = x0 + i * 18; blues.append((u - j * 3, wall_y(u) - 16 - j * 13, WALL_ANG, 17, 11, BLUE))
    im = draw_blocks(im, blues)

    fl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    fd, gd = ImageDraw.Draw(fl), ImageDraw.Draw(glow)
    for (x, y, s) in flashes:
        gd.ellipse([x - 34 * s, y - 20 * s, x + 34 * s, y + 24 * s], fill=(255, 140, 40, 200))
        fwd = math.pi / 2 + 0.5 + rng.uniform(-0.25, 0.25)              # toward the British (down the field)
        for r in range(9):                                              # starburst, long rays forward
            t = fwd + (r - 4) * 0.42 + rng.uniform(-0.1, 0.1); L = (36 if r == 4 else rng.uniform(12, 24)) * s * (1.25 - abs(r - 4) * 0.08)
            w = 4.5 * s; sx, sy = math.cos(t + math.pi / 2) * w, math.sin(t + math.pi / 2) * w
            fd.polygon([(x + sx, y + sy), (x + math.cos(t) * L, y + math.sin(t) * L), (x - sx, y - sy)], fill=(255, 196, 90, 245))
        fd.ellipse([x - 8 * s, y - 6 * s, x + 8 * s, y + 6 * s], fill=(255, 250, 225, 255))
    im = Image.alpha_composite(im, glow.filter(ImageFilter.GaussianBlur(12)))
    im = Image.alpha_composite(im, fl.filter(ImageFilter.GaussianBlur(1.0)))
    im = smoke(im, [(x, wall_y(x) - 72 + rng.uniform(-12, 12), 110, 30) for x in range(40, 900, 85)], col=(150, 152, 156), alpha=70, blur=18)
    im = smoke(im, [(x, canal_y(x) - 20 + rng.uniform(-6, 6), 80, 18) for x in range(80, 880, 70)], col=(170, 170, 168), alpha=55, blur=14)

    # ---------- the British: columns shattered between the canal and the wall, fallen, routed ----------
    reds = []
    for cx in [120, 300, 490]:                                          # v8: dense mass bunched at the wall base, front ranks broken
        cy = wall_y(cx) + 74
        for i in range(7):
            for j in range(5):                                          # j = 0 nearest the wall: head shattered, tail ragged
                k = 4 - j
                if rng.random() < 0.05 + 0.04 * k: continue
                bx = cx + (i - 3) * 23 + rng.normal(0, 2 + k * 3)
                by = cy + (j - 2) * 15 - (i - 3) * 23 * 0.138 + rng.normal(0, 1.5 + k * 2.5)
                ang = WALL_ANG + rng.normal(0, 0.06 + 0.2 * k)
                if rng.random() < 0.06 + 0.07 * k: reds.append((bx, by + 4, ang + rng.uniform(-1.3, 1.3), 24, 9, (110, 20, 24)))   # fallen
                else: reds.append((bx, by, ang, 24, 15, RED))
    # v8: the attacking column the big arrow starts from (lower-middle field, clear of the portrait)
    for i in range(4):
        for j in range(3):
            u, v = (i - 1.5) * 25, (j - 1) * 18
            reds.append((ATK_COL[0] + u + rng.normal(0, 1.5), ATK_COL[1] + v - u * 0.12 + rng.normal(0, 1.5), -0.12 + rng.normal(0, 0.05), 24, 15, RED))
    routed = [(x, y, rng.uniform(-1.2, 1.2), 25, 16, RED) for (x, y) in [(455, 414), (585, 432), (640, 452), (790, 470), (812, 430)]]
    st = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(st)
    for (x, y, *_ ) in routed:                                          # dust streaks: running back, away from the wall
        for q in range(3):
            sd.line([(x + rng.uniform(-8, 8), y - 8), (x + rng.uniform(-10, 10) + 4, y - 34 - q * 9)], fill=(210, 190, 170, 80), width=6)
    im = Image.alpha_composite(im, st.filter(ImageFilter.GaussianBlur(2.5)))
    im = draw_blocks(im, reds + routed)

    # v7: drifting smoke + debris over the lower field so it is not a dead zone
    im = smoke(im, [(x + rng.uniform(-20, 20), y + rng.uniform(-15, 15), rng.uniform(70, 120), rng.uniform(20, 32)) for (x, y) in
                    [(640, 560), (760, 610), (700, 680), (860, 540), (560, 640), (820, 690), (900, 620), (620, 470)]], col=(150, 150, 148), alpha=95, blur=12)
    deb = []
    for q in range(16):
        x = rng.uniform(610, 880); y = rng.uniform(470, 700); deb.append((x, y, rng.uniform(-1.5, 1.5), rng.uniform(8, 16), rng.uniform(3, 6), (62, 48, 38)))
    im = draw_blocks(im, deb)
    # ---------- arrows: red attacks driving at the wall (two broken at it), blue counter-fire ----------
    def bez(pts, N=140):
        (a_, b, c, d) = pts; out = []
        for t in np.linspace(0, 1, N):
            out.append(((1 - t) ** 3 * a_[0] + 3 * (1 - t) ** 2 * t * b[0] + 3 * (1 - t) * t ** 2 * c[0] + t ** 3 * d[0],
                        (1 - t) ** 3 * a_[1] + 3 * (1 - t) ** 2 * t * b[1] + 3 * (1 - t) * t ** 2 * c[1] + t ** 3 * d[1]))
        return out
    def grunge_arrow(im, pts, w0, w1, col, dark, broken=False, cut=0.9):
        P = bez(pts); P = P[:int(len(P) * cut)]; L, Rr = [], []
        for i in range(len(P)):
            p0, p1 = P[max(i - 1, 0)], P[min(i + 1, len(P) - 1)]; ang = math.atan2(p1[1] - p0[1], p1[0] - p0[0]); w = (w0 + (w1 - w0) * i / len(P)) / 2
            L.append((P[i][0] + math.cos(ang + math.pi / 2) * w, P[i][1] + math.sin(ang + math.pi / 2) * w)); Rr.append((P[i][0] - math.cos(ang + math.pi / 2) * w, P[i][1] - math.sin(ang + math.pi / 2) * w))
        ang = math.atan2(P[-1][1] - P[-5][1], P[-1][0] - P[-5][0]); ex, ey = P[-1]
        if broken:   # splintered end: jagged teeth, no head -> the attack is stopped here
            nx, ny = math.cos(ang + math.pi / 2), math.sin(ang + math.pi / 2); fx, fy = math.cos(ang), math.sin(ang)
            teeth = []
            for k in range(7):
                t = 1 - 2 * k / 6; o = ((10 if k % 2 else -4) + rng.uniform(-3, 3)) * max(1, w1 / 40)
                teeth.append((ex + nx * t * w1 / 2 + fx * o, ey + ny * t * w1 / 2 + fy * o))
            poly = L + teeth + Rr[::-1]
        else:
            hw, hl = w1 * 1.15, w1 * 1.45
            head = [(ex + math.cos(ang + math.pi / 2) * hw, ey + math.sin(ang + math.pi / 2) * hw), (ex + math.cos(ang) * hl, ey + math.sin(ang) * hl), (ex - math.cos(ang + math.pi / 2) * hw, ey - math.sin(ang + math.pi / 2) * hw)]
            poly = L + head + Rr[::-1]
        m = Image.new("L", im.size, 0); ImageDraw.Draw(m).polygon(poly, fill=255)
        tex = ImageOps.autocontrast(Image.effect_noise(im.size, 60).convert("L").filter(ImageFilter.GaussianBlur(1.2)))
        c = Image.composite(Image.new("RGBA", im.size, dark + (255,)), Image.new("RGBA", im.size, col + (255,)), tex.point(lambda v: 255 if v < 70 else 0))
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh.paste(Image.new("RGBA", im.size, (0, 0, 0, 170)), (5, 8), m); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(6)))
        out = im.copy(); out.paste(c, (0, 0), m.filter(ImageFilter.GaussianBlur(0.8)))
        if broken:   # impact burst where it hit
            b = Image.new("RGBA", im.size, (0, 0, 0, 0)); bd = ImageDraw.Draw(b)
            for k in range(14):
                t = k * math.pi / 7 + rng.uniform(-0.2, 0.2); r = rng.uniform(0.75, 1.25) * w1
                bd.line([(ex + fx * 6, ey + fy * 6), (ex + fx * 6 + math.cos(t) * r, ey + fy * 6 + math.sin(t) * r)], fill=(255, 226, 160, 240), width=max(3, int(w1 / 9)))
            bd.ellipse([ex + fx * 6 - w1 * .35, ey + fy * 6 - w1 * .3, ex + fx * 6 + w1 * .35, ey + fy * 6 + w1 * .3], fill=(255, 236, 190, 200))
            out = Image.alpha_composite(out, b.filter(ImageFilter.GaussianBlur(0.8)))
            # v7: the snapped-off head tumbles back, tilted, just past the break
            hw, hl = w1 * 0.62, w1 * 0.85; rot = ang - math.radians(32)   # knocked ~30 deg off course, dropping down beside the stump
            hx, hy = ex - w1 * 0.5 - 40 - hl * 0.55, ey + 46   # ~40 px clear gap left of the stump, fallen lower
            head = [(hx + math.cos(rot + math.pi / 2) * hw, hy + math.sin(rot + math.pi / 2) * hw), (hx + math.cos(rot) * hl, hy + math.sin(rot) * hl),
                    (hx - math.cos(rot + math.pi / 2) * hw, hy - math.sin(rot + math.pi / 2) * hw), (hx - math.cos(rot) * hl * 0.25 + rng.uniform(-4, 4), hy - math.sin(rot) * hl * 0.25)]
            hm = Image.new("L", im.size, 0); ImageDraw.Draw(hm).polygon(head, fill=255)
            sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh.paste(Image.new("RGBA", im.size, (0, 0, 0, 170)), (5, 8), hm); out = Image.alpha_composite(out, sh.filter(ImageFilter.GaussianBlur(6)))
            out.paste(c, (0, 0), hm.filter(ImageFilter.GaussianBlur(0.8)))
            ImageDraw.Draw(out).polygon(head, outline=(250, 236, 205, 255), width=3)   # cream rim: separates it from the red mass
        return out
    AR, ARD = (206, 34, 38), (140, 18, 22)
    for (pts, w0, w1, brk, cut) in ARROWS:
        im = grunge_arrow(im, pts, w0, w1, AR, ARD, broken=brk, cut=cut)
    # blue counter-fire: one short thick arrow out of the wall into the stalled columns
    im = grunge_arrow(im, BLUE_ARROW, 70, 54, (74, 124, 232), (34, 66, 150), cut=0.86)

    # ---------- torn parchment tags (2 max) ----------
    def parchment(im, xy, text, size=38):
        f = ImageFont.truetype(SERB, size); d0 = ImageDraw.Draw(im); w = d0.textlength(text, font=f); h = size + 6
        x, y = xy; pw, ph = int(w + 36), int(h + 22)
        m = Image.new("L", im.size, 0); pts = [(x + i, y + rng.integers(-3, 4)) for i in range(0, pw + 1, 8)] + [(x + pw + rng.integers(-3, 4), y + j) for j in range(0, ph + 1, 8)] + [(x + i, y + ph + rng.integers(-3, 4)) for i in range(pw, -1, -8)] + [(x + rng.integers(-3, 4), y + j) for j in range(ph, -1, -8)]
        ImageDraw.Draw(m).polygon(pts, fill=255)
        paper = Image.new("RGBA", im.size, (232, 214, 172, 255)); n = Image.effect_noise(im.size, 30).convert("L").filter(ImageFilter.GaussianBlur(2))
        paper = Image.composite(Image.new("RGBA", im.size, (206, 182, 136, 255)), paper, n.point(lambda v: 120 if v > 150 else 0))
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh.paste(Image.new("RGBA", im.size, (0, 0, 0, 170)), (4, 6), m); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(4)))
        out = im.copy(); out.paste(paper, (0, 0), m); ImageDraw.Draw(out).text((x + pw / 2, y + 11), text, font=f, fill=(40, 28, 16), anchor="ma")
        return out

    # ---------- big sepia portrait right, painting running behind him (no black panel) ----------
    bleed = np.clip((xx - 860) / 420, 0, 1) ** 1.3 * 0.5
    pg = ImageOps.colorize(ImageOps.grayscale(im.convert("RGB")), black=(20, 16, 12), mid=(100, 80, 58), white=(210, 190, 150)).convert("RGBA")
    im = Image.composite(pg, im, Image.fromarray((bleed * 255).astype(np.uint8)))
    vg = np.clip(np.clip((xx - 900) / 380, 0, 1) ** 2 * 0.5 + np.clip((yy - 420) / 300, 0, 1) * np.clip((xx - 820) / 460, 0, 1) * 0.35, 0, 0.62)
    vgn = Image.new("RGBA", (W, H), (14, 11, 9, 0)); vgn.putalpha(Image.fromarray((vg * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(25)))
    im = Image.alpha_composite(im, vgn)
    psrc = Image.open(AJ + "assets/portraits/jackson_repaint_cutout.png").convert("RGBA")   # 1536x1536, face centre (690, 560)
    al = np.array(psrc.split()[3]); al = cv2.erode(al, np.ones((5, 5), np.uint8), 1); _, al = cv2.threshold(al, 128, 255, cv2.THRESH_BINARY); al = cv2.GaussianBlur(al, (3, 3), 0)
    g = ImageEnhance.Contrast(ImageOps.grayscale(psrc.convert("RGB"))).enhance(1.25)
    sep = ImageOps.colorize(g, black=(26, 18, 12), mid=(140, 108, 78), white=(244, 230, 204)).convert("RGBA"); sep.putalpha(Image.fromarray(al))
    s = 0.66; sep = sep.resize((int(sep.width * s), int(sep.height * s)), Image.LANCZOS)
    fx_, fy_ = 690 * s, 560 * s; x0, y0 = int(1058 - fx_), int(362 - fy_)
    shd = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sb = Image.new("RGBA", sep.size, (0, 0, 0, 255)); sb.putalpha(sep.split()[3].point(lambda v: int(v * 0.75))); shd.alpha_composite(sb, (x0 - 14, y0 + 8))
    im = Image.alpha_composite(im, shd.filter(ImageFilter.GaussianBlur(14)))
    # warm fire rim on his left edge (the side facing the battle)
    rim = Image.new("RGBA", sep.size, (255, 150, 60, 0)); ra = ImageChops.subtract(sep.split()[3], sep.split()[3].transform(sep.size, Image.AFFINE, (1, 0, -7, 0, 1, 0)))
    rim.putalpha(ra.filter(ImageFilter.GaussianBlur(3)).point(lambda v: int(v * 0.55)))
    im.alpha_composite(sep, (x0, y0)); im.alpha_composite(rim, (x0, y0))
    im = parchment(im, TAG_WALL, "THE MUD WALL", size=50)   # v7: one tag only, +30 %
    return im, rng

BAND_SIZE, BAND_MAXW = 124, 495   # keeps the band clear of the BRITISH CHARGE tag
TAG_WALL = (150, 70)
# red attack arrows: (bezier pts, width start, width end, broken at the wall?, cut)
ATK_COL = (712, 545)
ARROWS = [([(700, 515), (690, 440), (655, 370), (618, 300)], 86, 70, True, 1.0)]   # v7: ONE big British attack, snapped at the wall
BLUE_ARROW = [(260, 250), (263, 268), (267, 290), (272, 322)]   # from the wall line into the red mass

def band(base, text, rng):
    im = base.copy(); lines = text.split("|")
    size = BAND_SIZE
    while True:
        f = ImageFont.truetype(AN, size); tw = max(ImageDraw.Draw(im).textlength(l, font=f) for l in lines)
        if tw <= BAND_MAXW or size <= 80: break
        size -= 2
    asc = f.getbbox("A")[1]; capH = f.getbbox("A")[3] - asc; lh = int(capH * 1.12)
    bx0, by1 = -10, 714; by0 = by1 - (lh * len(lines) + int(capH * 0.55)); bx1 = int(36 + tw + 58)
    m = Image.new("L", (W, H), 0); top = [(x, by0 + int(rng.integers(-12, 13))) for x in range(bx0, bx1 + 1, 10)]; bot = [(x, by1 + int(rng.integers(-10, 11))) for x in range(bx1, bx0 - 1, -10)]
    right = [(bx1 + int(rng.integers(0, 30)), y) for y in range(by0, by1 + 1, 12)]
    ImageDraw.Draw(m).polygon(top + right + bot, fill=255)
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (0, 0, 0, 150)), (0, -6), m); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(8)))
    bnd = Image.new("RGBA", (W, H), (194, 24, 30, 255)); n = Image.effect_noise((W, H), 40).convert("L")
    bnd = Image.composite(Image.new("RGBA", (W, H), (160, 16, 22, 255)), bnd, n.point(lambda v: 110 if v > 160 else 0))
    im.paste(bnd, (0, 0), m.filter(ImageFilter.GaussianBlur(1)))
    tm = Image.new("L", (W, H), 0); td = ImageDraw.Draw(tm)
    ty = by0 + int(capH * 0.32)
    for i, l in enumerate(lines): td.text((36, ty + i * lh - asc), l, font=f, fill=255)
    speck = Image.effect_noise((W, H), 70).convert("L").point(lambda v: 0 if v > 238 else 255)
    tm = ImageChops.multiply(tm, speck)
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (40, 0, 0, 180)), (4, 6), tm); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(3)))
    im.paste(Image.new("RGBA", (W, H), (250, 246, 238, 255)), (0, 0), tm)
    return im

if __name__ == "__main__":
    jobs = [(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else OUT + "thumb_v6_custom.jpg")] if len(sys.argv) > 1 else VARIANTS
    base, rng = scene()
    for text, out in jobs:
        band(base, text, np.random.default_rng(8)).convert("RGB").save(out, quality=94); print(out)
