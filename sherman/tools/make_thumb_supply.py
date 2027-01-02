"""Sherman thumbnail "NO SUPPLY LINE" in the look of our five hits (painted aerial, blocks, one arrow, big face, red band).
Base = our own sherman-thumb-B-cut-loose.jpg: old arrows and band painted out. No paid tools.
usage (repo root): python3 sherman/tools/make_thumb_supply.py "NO SUPPLY LINE" OUT.jpg [A|B|T troops.png]   (B = first version; A = arrow above the cut railroad;
T = first version with the 3D soldiers of thumb_troops_blender.py)"""
import sys, math, re, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps, ImageChops
word, out = sys.argv[1], sys.argv[2]; lay = sys.argv[3] if len(sys.argv) > 3 else 'A'
W, H = 1280, 720; AN = "marion/tools/Anton-Regular.ttf"; SERB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
rng = np.random.default_rng(8); np.random.seed(8)
b = cv2.imread("sherman/youtube/thumb/sherman-thumb-B-cut-loose.jpg")
# paint out the two old arrows: light, colourless pixels inside their zones
z = np.zeros((H, W), np.uint8)
cv2.polylines(z, [np.array([(122, 320), (135, 400), (170, 460), (230, 500), (300, 520), (435, 530)])], False, 255, 46)
cv2.fillPoly(z, [np.array([(92, 365), (122, 300), (160, 360)])], 255)
cv2.polylines(z, [np.array([(500, 238), (560, 240), (620, 255), (665, 285), (695, 338)])], False, 255, 40)
if lay == 'T':   # the old flat unit blocks go too
    for x0, y0, x1, y1 in [(18, 396, 54, 440), (66, 494, 102, 520), (94, 514, 134, 540), (412, 216, 454, 244), (16, 238, 84, 276), (592, 210, 670, 238)]: z[y0:y1, x0:x1] = 255
b = cv2.inpaint(b, z, 9, cv2.INPAINT_TELEA)
g = b.astype(np.float32); n = cv2.GaussianBlur(rng.normal(0, 26, (H, W)).astype(np.float32), (0, 0), 1.6) * 2
zf = cv2.GaussianBlur(z, (0, 0), 5)[..., None] / 255.; g += n[..., None] * zf
im = Image.fromarray(np.clip(g, 0, 255).astype(np.uint8)[..., ::-1])
# calmer hair, brighter and warmer field, face left almost as it is
hsv = np.array(im.convert("HSV")).astype(np.float32); yy, xx = np.mgrid[0:H, 0:W]
hair = ((xx > 890) & (yy < 300) & (hsv[..., 1] > 130) & (hsv[..., 0] < 25)); hm = cv2.GaussianBlur(hair.astype(np.float32), (0, 0), 3)
hsv[..., 1] *= 1 - (0.55 if lay == 'T' else 0.42) * hm; im = Image.fromarray(hsv.astype(np.uint8), "HSV").convert("RGB")
a = np.array(im).astype(np.float32)
if lay == 'T':   # softer skin, lighter shadow side
    fm = np.zeros((H, W), np.float32); cv2.ellipse(fm, (1040, 205), (115, 185), 0, 0, 360, 1, -1); fm = cv2.GaussianBlur(fm, (0, 0), 18)[..., None]
    bl = cv2.bilateralFilter(a, 9, 26, 5); a = a * (1 - .55 * fm) + bl * .55 * fm; a = a * (1 - fm) + 255 * (np.clip(a, 0, 255) / 255) ** .86 * fm
m = np.clip((880 - xx) / 90., 0, 1)[..., None]
a2 = 255 * (a / 255) ** (0.72 if lay == 'T' else 0.70) * np.array([1.10, 1.0, 0.84] if lay == 'T' else [1.14, 1.0, 0.76]); a = a * (1 - m) + np.clip(a2, 0, 255) * m
im = ImageEnhance.Contrast(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))).enhance(1.12).convert("RGBA")
J0 = lambda k: int(rng.integers(-k, k))
src = open("marion/tools/make_thumb_backdoor.py").read()           # same arrow, blocks and tags as the Marion hit
for name in ("formation", "grunge_arrow", "parchment"): exec(re.search(rf"^def {name}\(.*?(?=^\S)", src, re.S | re.M)[0])
if lay == 'T':
    sea = Image.new("L", (W, H), 0); ImageDraw.Draw(sea).polygon([(640, 80), (940, 80), (940, 238), (884, 226), (852, 212), (818, 190), (796, 168), (752, 148), (730, 124), (690, 106), (660, 90)], fill=255)   # the coast, far off
    soft = lambda im_, k: np.array(im_.filter(ImageFilter.GaussianBlur(k))).astype(np.float32) / 255
    edge = np.clip((930 - xx) / 60., 0, 1); sm = soft(sea, 4.5) * edge; sand = np.clip(soft(sea, 11) * 1.5, 0, 1) * (1 - soft(sea, 3)) * edge * (yy > 84)
    wv = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), sigmaX=4, sigmaY=.9) * 22; t = np.clip((yy - 80) / 120., 0, 1)[..., None] ** .8
    gl = np.exp(-((xx - 815) / 46.) ** 2 - ((yy - 130) / 34.) ** 2)[..., None] * 46; px = np.array(im.convert("RGB")).astype(np.float32)
    px += (np.array([186., 170, 134]) - px) * (sand * .8)[..., None]; wat = np.array([196., 196, 178]) * (1 - t) + np.array([78., 112, 124]) * t + wv[..., None] + gl; px += (wat - px) * (sm * .94)[..., None]
    hz = np.exp(-((yy - 84) / 15.) ** 2) * np.clip((xx - 540) / 120., 0, 1) * edge; px += (np.array([204., 196, 168]) - px) * (hz * .5)[..., None]
    dust = np.zeros((H, W), np.float32); cv2.ellipse(dust, (235, 500), (300, 70), 0, 0, 360, 1, -1); cv2.ellipse(dust, (120, 400), (190, 34), 0, 0, 360, .8, -1); dust = cv2.GaussianBlur(dust, (0, 0), 24) * (.62 + .25 * cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 14) * 14)
    px += (np.array([206., 184, 146]) - px) * np.clip(dust, 0, .8)[..., None]; im = Image.fromarray(np.clip(px, 0, 255).astype(np.uint8)).convert("RGBA")
    tr = Image.open(sys.argv[4]).convert("RGBA").resize((W, H), Image.LANCZOS)
    tr = Image.merge("RGBA", (*ImageEnhance.Contrast(tr.convert("RGB")).enhance(1.06).split(), tr.split()[3])).filter(ImageFilter.GaussianBlur(.45))
    ta = np.array(tr).astype(np.float32); lum = ta[..., :3].mean(2, keepdims=True)
    cm = cv2.GaussianBlur(np.clip((ta[..., 2] - ta[..., 0] * 1.08 - 3) / 16., 0, 1) * (ta[..., 3] > 60), (0, 0), 1.1)[..., None]; cm[330:430, 335:442] = 0   # the coats only (not the flag): Union blue that still reads on a phone
    ta[..., :3] += (np.clip(lum * [.52, .74, 1.30] + [2, 5, 12], 0, 255) - ta[..., :3]) * cm * .72
    base = np.array(im.convert("RGB")).astype(np.float32); gm = np.zeros((H, W), np.float32); cv2.fillPoly(gm, [np.array([(0, 335), (150, 330), (240, 385), (440, 430), (480, 535), (0, 535)])], 1); gm = cv2.GaussianBlur(gm, (0, 0), 20)[..., None]
    base += (np.array([176., 158, 122]) * (.55 + .45 * base.mean(2, keepdims=True) / 110.) - base) * gm * .42; im = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert("RGBA")   # pale trodden dust under the men
    gr = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), .8) * 20; ta[..., :3] = ta[..., :3] * ([1.06, 1.0, .90] * (1 - cm) + cm) * .98 + gr[..., None] * .7   # grain and warm air of the painting
    al = Image.fromarray(ta[..., 3].astype(np.uint8)); tr = Image.fromarray(np.clip(ta, 0, 255).astype(np.uint8))
    im = Image.alpha_composite(im, tr)
    px = np.array(im.convert("RGB")).astype(np.float32); cl = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 16); cl = np.clip(.6 + cl / cl.std() * .35, 0, 1.2)
    for (cx, cy), ax, k in (((120, 418), (230, 17), .62), ((240, 528), (300, 14), .34), ((70, 375), (190, 40), .06)):   # dust: between the columns, at the feet, over the rear ranks
        q = np.zeros((H, W), np.float32); cv2.ellipse(q, (cx, cy), ax, 0, 0, 360, 1, -1); q = cv2.GaussianBlur(q, (0, 0), 12) * cl * k; px += (np.array([190., 166, 126]) - px) * np.clip(q, 0, .8)[..., None]
    im = Image.fromarray(np.clip(px, 0, 255).astype(np.uint8)).convert("RGBA")
    im = grunge_arrow(im, [(492, 462), (610, 486), (742, 420), (836, 248)], 40, 60)
    im = parchment(im, (150, 150), ["ATLANTA"], 40); im = parchment(im, (462, 292), ["TO THE SEA"], 40)
elif lay == 'B':
    for x, y, c, r, an in [(180, 385, 5, 3, .55), (285, 452, 5, 3, .35), (400, 490, 5, 2, .12)]: im = formation(im, (x, y), (38, 78, 168), c, r, 15, 10, 4, an)
    for x, y in [(596, 203)]: im = formation(im, (x, y), (176, 34, 40), 5, 3, 13, 8, 4, .1)
    im = grunge_arrow(im, [(345, 395), (480, 505), (640, 500), (862, 345)], 40, 62)
    im = parchment(im, (165, 165), ["ATLANTA"], 36); im = parchment(im, (462, 312), ["TO THE SEA"], 36)
else:
    # fire glow: the burning pixels light the smoke and the ground around them
    px = np.array(im.convert("RGB")).astype(np.float32); fire = ((px[..., 0] > 190) & (px[..., 0] > px[..., 2] * 1.9) & (xx < 560) & (yy < 440)).astype(np.float32)
    g1 = cv2.GaussianBlur(fire, (0, 0), 7) * 1.5 + cv2.GaussianBlur(fire, (0, 0), 34) * 3.2
    px = 255 - (255 - px) * (1 - np.clip(g1, 0, .8)[..., None] * np.array([1.0, .50, .12]))
    # the wrecked railroad: lighter and sharper, so "no supply line" is something you can see
    zr = np.zeros((H, W), np.float32); cv2.ellipse(zr, (632, 425), (135, 125), 0, 0, 360, 1, -1); zr = cv2.GaussianBlur(zr, (0, 0), 28)[..., None]
    sh = np.clip(px * 1.7 - cv2.GaussianBlur(px, (0, 0), 2.2) * 0.7, 0, 255); px = px * (1 - zr) + np.clip(sh * 1.18 + 4, 0, 255) * zr
    im = Image.fromarray(np.clip(px, 0, 255).astype(np.uint8)).convert("RGBA")
    BL = (44, 92, 200)   # Sherman's army: dense formations, like the Thomas and Morgan thumbnails
    for x, y, c, r, an in [(30, 372, 6, 4, .42), (14, 452, 6, 4, .40), (168, 425, 7, 5, .30), (318, 455, 7, 4, .10), (452, 420, 5, 4, -.22)]:
        im = formation(im, (x, y), BL, c, r, 15, 10, 4, an)
    im = grunge_arrow(im, [(395, 350), (530, 392), (690, 375), (868, 232)], 36, 66)
    c0 = (628, 452); L = Image.new("RGBA", im.size); d = ImageDraw.Draw(L)   # red cross on the cut track
    for dx, dy in ((50, 42), (50, -42)):
        for k in range(-9, 10): d.line([(c0[0] - dx + J0(4), c0[1] - dy + k), (c0[0] + dx + J0(4), c0[1] + dy + k)], fill=(222, 24, 30, 255), width=3)
    sd = Image.new("RGBA", im.size); sd.paste((0, 0, 0, 190), (4, 6), L.split()[3]); im = Image.alpha_composite(im, sd.filter(ImageFilter.GaussianBlur(5))); im = Image.alpha_composite(im, L)
    im = parchment(im, (90, 150), ["ATLANTA"], 38); im = parchment(im, (498, 212), ["TO THE SEA"], 38)
# red band over the old one
f = ImageFont.truetype(AN, 142); tw = ImageDraw.Draw(im).textlength(word, font=f); x1 = int(max(tw + 95, 862))
m = Image.new("L", (W, H), 0); J = lambda k: int(rng.integers(-k, k))
d = ImageDraw.Draw(m); top = 529 + 5 * np.sin(np.arange(1300) / 31.) * np.sin(np.arange(1300) / 83.) + rng.normal(0, 1.6, 1300)
for y in range(522, 724, 9):   # brush strokes of uneven length with tapered ends, like the band of the hits
    e = x1 - 30 + J(22); d.polygon([(0, y - 6), (e - 40, y - 6), (e, y + J(3)), (e - 46, y + 6), (0, y + 6)], fill=255)
for x in range(0, x1 + 30): d.line([(x, 500), (x, int(top[x]))], fill=0)
if lay == 'T':
    st = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), sigmaX=16, sigmaY=1.1); st = st / st.std(); m2 = np.array(m).astype(np.float32); ln = cv2.GaussianBlur(rng.normal(0, 1, (H, 1)).astype(np.float32), (0, 0), sigmaX=.1, sigmaY=2.2)[:, 0]; ln = ln / ln.std() * 17
    m2[xx > (x1 - 30 + np.interp(yy, [520, 566, 568, 614, 616, 668, 670, 720], [-34, -16, 14, 24, -8, 2, -30, -22]) + ln[:, None] * .18)] = 0; m2[(xx > x1 - 130) & (st > 1.5 + (x1 - xx) / 110.)] = 0; m = Image.fromarray(m2.astype(np.uint8))
    im.paste(Image.fromarray(np.clip(np.array([188., 22, 28]) * (1 + .045 * st[..., None]), 0, 255).astype(np.uint8)), (0, 0), m.filter(ImageFilter.GaussianBlur(1)))
else: im.paste((192, 24, 30, 255), (0, 0), m.filter(ImageFilter.GaussianBlur(1)))
t = Image.new("L", (W, H), 0); ImageDraw.Draw(t).text((38, 628), word, font=f, fill=255, anchor="lm")
s = Image.new("RGBA", (W, H)); s.paste((50, 0, 0, 200), (5, 7), t); im = Image.alpha_composite(im, s.filter(ImageFilter.GaussianBlur(3)))
im.paste((250, 246, 238, 255), (0, 0), t); im.convert("RGB").save(out, quality=94)
