"""Kings Mountain TEST: the battle map repainted in the hand of the home map (STYLE_LOCK 2j paint), FULL FRAME (no desk: the film dives into it).
Owner, 24 Dec: "he used only one bush, one type of trees ... there's roads, there's multiple different types of everything."

EVERYTHING ON IT IS GROUND THE RIDGE HAD (sources in battle_desk/GROUND_SOURCES.md):
  heights      USGS 3DEP surface (assets/src/kmridge_hd_elev.npy, the film's own grid): the ridge, its spurs, every ravine
  the crest    the film's traced crest line; 60 yards wide at the south-west end, 120 at the north-east; bare, thin soil over schist ledges
  the slopes   large, widely spaced hardwoods with little undergrowth, scattered stands of pine, boulders on the steep parts (NPS)
  water        Long Branch (NHD flowline, the film's rivers_kmridge.json) and the spring on the north-west slope with its rill (NPS; the rill's bed is in the 3DEP surface)
  the road     the old dirt road past the north-east foot of the ridge (NPS: Battleground / Colonial Road, a dirt trace in 1780); its bed is read off the 3DEP surface
  the camp     tents and the seventeen wagons on the broad north-east end (FACT_NOTES part 1 row 99; NPS inventory)
NOT on it: farms, fields, fences, houses, brush filling space, block formations, modern roads, trails, monuments.
PAINT: ground grain borrowed from our painted base (research/style_tests/map_six_places/print_base.jpg); painted relief, light from the north-west;
every tree, boulder and ledge is drawn once from its own random numbers (no stamp is repeated); rut road as on the home map (make_map.py recipe).

usage (from kingsmountain_test/): python3 battle_desk/paint_map.py [--tag r1]  ->  battle_desk/build/battle_map[_TAG].jpg (5760 x 3240) + battle_map.json"""
import json, math, os, sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
K = os.path.dirname(os.path.abspath(__file__)); T = os.path.dirname(K); R = os.path.dirname(T); Image.MAX_IMAGE_PIXELS = None
TAG = sys.argv[sys.argv.index("--tag") + 1] if "--tag" in sys.argv else ""
W, H = 5760, 3240; WIN = (1010.0, 505.0, 871.0, 490.0); S = W / WIN[2]              # window in kmridge map px; S print px per map px
MPP = 1.95 / S; YD = 0.9144 / MPP                                                   # metres per print px; print px per yard
rng = np.random.default_rng(1780)
G = json.load(open(f"{K}/ground.json"))
def P(p): return ((p[0] - WIN[0]) * S, (p[1] - WIN[1]) * S)
def chaikin(p, n=3):
    for _ in range(n):
        q = [p[0]]
        for a, b in zip(p, p[1:]): q += [(.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]), (.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1])]
        p = q + [p[-1]]
    return p
def noise(sig, seed, shape=None):
    h, w = shape or (H, W); r = np.random.default_rng(seed); n = r.standard_normal((h // 8 + 2, w // 8 + 2)).astype(np.float32); n = cv2.GaussianBlur(n, (0, 0), max(.5, sig / 8))
    n = cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC); return (n - n.mean()) / (n.std() + 1e-6)
def line_mask(pts, width):
    m = np.zeros((H, W), np.uint8); cv2.polylines(m, [np.array(pts, np.float32).astype(np.int32)], False, 255, int(round(width)), cv2.LINE_AA); return m
soft = lambda m, s: cv2.GaussianBlur(m.astype(np.float32), (0, 0), max(.3, s))
INK = (36, 31, 21)

# ================================================================ 1. ground: slow colour + the grain of our painted base
base = np.asarray(Image.open(f"{R}/research/style_tests/map_six_places/print_base.jpg").convert("RGB")).astype(np.float32)
g = cv2.cvtColor(base.astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32); PS = 360
hp = np.abs(g - cv2.GaussianBlur(g, (0, 0), 6)); ink = cv2.blur((hp > 14).astype(np.float32), (PS, PS)); dark = cv2.blur((g < 62).astype(np.float32), (PS, PS)); blue = cv2.blur((base[..., 2] > base[..., 0] + 4).astype(np.float32), (PS, PS))
score = ink + 50 * dark + 50 * blue; score[:PS, :] = 1e9; score[-PS:, :] = 1e9; score[:, :PS] = 1e9; score[:, -PS:] = 1e9
cy, cx = np.unravel_index(np.argmin(score), score.shape); patch = base[cy - PS // 2: cy + PS // 2, cx - PS // 2: cx + PS // 2]
col0 = patch.reshape(-1, 3).mean(0); gr0 = patch - cv2.GaussianBlur(patch, (0, 0), 18)
canvas = np.zeros((H, W, 3), np.float32); wsum = np.zeros((H, W, 1), np.float32); win = np.outer(np.hanning(PS), np.hanning(PS)).astype(np.float32)[..., None] + 1e-3
for y in range(-PS // 2, H + PS // 2, PS // 3):
    for x in range(-PS // 2, W + PS // 2, PS // 3):
        t = gr0
        if rng.random() < .5: t = t[:, ::-1]
        if rng.random() < .5: t = t[::-1]
        if rng.random() < .5: t = t.transpose(1, 0, 2)
        yy, xx = y + int(rng.integers(-50, 50)), x + int(rng.integers(-50, 50)); y0, x0 = max(0, yy), max(0, xx); y1, x1 = min(H, yy + PS), min(W, xx + PS)
        if y1 <= y0 or x1 <= x0: continue
        canvas[y0:y1, x0:x1] += (t * win)[y0 - yy:y1 - yy, x0 - xx:x1 - xx]; wsum[y0:y1, x0:x1] += (win * win)[y0 - yy:y1 - yy, x0 - xx:x1 - xx]
grain = canvas / np.sqrt(wsum + 1e-4) * 1.15
n1, n2, n3, n4 = noise(520, 1), noise(170, 2), noise(60, 3), noise(900, 4)
art = col0[None, None] * (1 + .04 * n1 + .028 * n2)[..., None] + np.float32([4, 1, -3])[None, None] * n1[..., None] + np.float32([-2, 2, -1])[None, None] * n3[..., None] + grain

# ================================================================ 2. the real ground: 3DEP heights. Broad forms + the ravines; modern cuts smoothed away
E0 = np.load(f"{T}/assets/src/kmridge_hd_elev.npy"); ex0, ey0, ew, eh = [int(round(v * 2)) for v in WIN]; ec = E0[ey0:ey0 + eh, ex0:ex0 + ew].astype(np.float32)
MOD = np.zeros((eh, ew), np.uint8)                                                  # modern cuts in the surface (park road, car park, visitor centre): map px, read off the surface
def mod_line(pts, w): cv2.polylines(MOD, [((np.array(pts, np.float32) - [WIN[0], WIN[1]]) * 2).astype(np.int32)], False, 255, w * 2)
mod_line([(1140, 480), (1150, 560), (1166, 640), (1196, 760), (1222, 840), (1250, 900), (1300, 958), (1370, 1012)], 30)
mod_line([(1010, 590), (1090, 572), (1150, 568), (1240, 540), (1300, 512), (1345, 492)], 22); mod_line([(1010, 628), (1100, 640), (1150, 570)], 20)
mod_line([(1620, 800), (1700, 790), (1790, 800), (1881, 830)], 46); mod_line([(1560, 960), (1620, 900), (1660, 850), (1700, 800)], 40); cv2.rectangle(MOD, (int((1640 - WIN[0]) * 2), int((790 - WIN[1]) * 2)), (int((1881 - WIN[0]) * 2), int((930 - WIN[1]) * 2)), 255, -1)
cv2.rectangle(MOD, (int((1085 - WIN[0]) * 2), int((690 - WIN[1]) * 2)), (int((1190 - WIN[0]) * 2), int((830 - WIN[1]) * 2)), 255, -1)
modf = cv2.GaussianBlur((cv2.dilate(MOD, np.ones((25, 25), np.uint8)) > 0).astype(np.float32), (0, 0), 14)
e_s = cv2.GaussianBlur(ec, (0, 0), 3.0); e_b = cv2.GaussianBlur(ec, (0, 0), 28.0); e_m = e_s * (1 - modf) + e_b * modf      # modern cuts take the broad form only
up = lambda a: cv2.resize(a, (W, H), interpolation=cv2.INTER_CUBIC)
el = cv2.GaussianBlur(up(e_m), (0, 0), 7); elb = cv2.GaussianBlur(up(cv2.GaussianBlur(e_m, (0, 0), 9)), (0, 0), 16)
def shade_of(e, ve):
    gy, gx = np.gradient(e); gx /= MPP; gy /= MPP; lx, ly, lz = -0.60, -0.60, 0.53; nrm = np.sqrt((ve * gx) ** 2 + (ve * gy) ** 2 + 1)
    return ((-ve * gx) * lx + (-ve * gy) * ly + lz) / nrm - lz, np.sqrt(gx * gx + gy * gy)
rel_b, slope_b = shade_of(elb, 3.4); rel_f, slope = shade_of(el, 2.6); rel = .62 * rel_b + .55 * rel_f; rel = cv2.GaussianBlur(rel, (0, 0), 3)
_cr = np.array(chaikin([P(p) for p in G["crest"]], 3), np.float32); _m = np.full((H, W), 255, np.uint8); cv2.polylines(_m, [_cr.astype(np.int32)], False, 0, 3)
dcr = cv2.distanceTransform(_m, cv2.DIST_L2, 5) * MPP                                 # metres from the crest line
_yy, _xx = np.mgrid[0:H, 0:W].astype(np.float32); _c0, _c1 = _cr[0], _cr[-1]; _ax = (_c1 - _c0) / np.hypot(*(_c1 - _c0)); side = (_xx - _c0[0]) * _ax[1] - (_yy - _c0[1]) * _ax[0]      # > 0 on the south-east side
flank = np.exp(-((dcr - 55) / 45) ** 2) * np.clip(dcr / 25, 0, 1)                     # strongest on the steep flanks, 30 to 100 m from the crest
rel = rel + .16 * flank * np.where(side > 0, -1.0, .75)
lit, dk = np.clip(rel, 0, None), np.clip(-rel, 0, None)
art = art * (1 + .56 * lit - .66 * dk)[..., None] + np.float32([22, 18, 6])[None, None] * lit[..., None] - np.float32([3, 0, -6])[None, None] * dk[..., None]
# ravines: where the surface is cut below its surroundings (true gullies of the ridge's flanks), as a darker crease
cut = e_m - cv2.GaussianBlur(e_m, (0, 0), 7.0); rav = np.clip((-cut - .22) / .55, 0, 1) * (1 - np.clip(modf * 3, 0, 1)); rav = up(cv2.GaussianBlur(rav, (0, 0), 1.0)); rav = np.clip(rav, 0, 1)
art = art * (1 - .34 * rav)[..., None] + np.float32([-4, -2, 4])[None, None] * rav[..., None]

# ================================================================ 3. the bare crest (60 yards wide SW, 120 NE) with its schist ledges
crest = np.array(chaikin([P(p) for p in G["crest"]], 3), np.float32); n_c = len(crest)
cm = np.zeros((H, W), np.uint8)
for i in range(n_c - 1): cv2.line(cm, tuple(crest[i].astype(int)), tuple(crest[i + 1].astype(int)), 255, int((60 + 60 * i / (n_c - 2)) * YD * .84))
cmf = soft(cm / 255.0, 34); bare = np.clip(cmf * 1.3, 0, 1) * (0.86 + 0.14 * np.clip(noise(46, 5) * .6 + .5, 0, 1)); bare_core = cmf > .62
stone = np.float32([172, 163, 130]); art = art * (1 - .60 * bare[..., None]) + (stone[None, None] * (1 + .95 * rel)[..., None] + grain * 1.3) * (.60 * bare[..., None])
AX = np.array([0.8631, -0.5050]); NN = np.array([-0.5050, -0.8631])                 # along the ridge (to the NE), across it (to the NW): the film's own axis
def blob(cx_, cy_, r, n=9, rough=.28, stretch=1.0, ang=0.0, seed=None):
    """an irregular closed outline, its own every time: radius by a few random harmonics"""
    r_ = rng if seed is None else np.random.default_rng(seed); th = np.linspace(0, 2 * math.pi, 40, endpoint=False); rr = np.ones_like(th)
    for k_ in range(2, 2 + n // 2): rr += r_.normal(0, rough / k_) * np.cos(k_ * th + r_.uniform(0, 6.28))
    x = np.cos(th) * rr * r * stretch; y = np.sin(th) * rr * r; ca, sa = math.cos(ang), math.sin(ang)
    return np.stack([cx_ + x * ca - y * sa, cy_ + x * sa + y * ca], 1).astype(np.int32)
def rock(img, x, y, r, tone=1.0, stretch=1.0, ang=0.0, shadow=True):
    """a boulder or a ledge: grey stone, a lighter north-west facet, ink outline, a cast shadow to the south-east"""
    pts = blob(x, y, r, 7, .22, stretch, ang)
    if shadow: cv2.fillPoly(img, [pts + np.int32([int(r * .32), int(r * .38)])], (np.float32(img[int(np.clip(y, 0, H - 1)), int(np.clip(x, 0, W - 1))]) * .52).tolist(), cv2.LINE_AA)
    cv2.fillPoly(img, [pts], (np.float32([128, 124, 110]) * tone).tolist(), cv2.LINE_AA)
    f = blob(x - r * .16 * stretch, y - r * .2, r * .62, 7, .25, stretch, ang); cv2.fillPoly(img, [f], (np.float32([160, 155, 138]) * tone).tolist(), cv2.LINE_AA)
    cv2.polylines(img, [pts], True, INK, max(2, int(r * .09)), cv2.LINE_AA)
    if r * stretch > 22:
        a = rng.uniform(0, 6.28); cv2.line(img, (int(x - math.cos(a) * r * .5 * stretch), int(y - math.sin(a) * r * .4)), (int(x + math.cos(a) * r * .35 * stretch), int(y + math.sin(a) * r * .3)), INK, 2, cv2.LINE_AA)
ridge_ang = math.atan2(AX[1], AX[0]); ledges = []
for _ in range(900):                                                               # schist ledges along the strike of the ridge, on the bare top
    i = int(rng.integers(0, n_c)); p = crest[i] + AX * rng.normal(0, 60) + NN * rng.normal(0, (60 + 60 * i / n_c) * YD * .26)
    if 0 < p[0] < W and 0 < p[1] < H and bare_core[int(p[1]), int(p[0])] and all(np.hypot(*(p - q)) > 110 for q in ledges): ledges.append(p)
    if len(ledges) >= 34: break
for p in ledges:
    r = rng.uniform(7, 17); rock(art, p[0], p[1], r, rng.uniform(.92, 1.12), rng.uniform(1.6, 3.4), ridge_ang + rng.normal(0, .22))
for _ in range(210):                                                               # loose stones round them
    i = int(rng.integers(0, n_c)); p = crest[i] + AX * rng.normal(0, 90) + NN * rng.normal(0, (60 + 60 * i / n_c) * YD * .33)
    if 0 < p[0] < W and 0 < p[1] < H and bare[int(p[1]), int(p[0])] > .4:
        r = rng.uniform(2.5, 8) * rng.uniform(.6, 1.4); cv2.fillPoly(art, [blob(p[0], p[1], r, 5, .3, rng.uniform(1, 1.9), ridge_ang + rng.normal(0, .5))], (stone * rng.uniform(.74, 1.06)).tolist(), cv2.LINE_AA)

# ================================================================ 4. water: Long Branch (NHD), the spring on the north-west slope and its rill
OX, OY = 4594501, 6636551
def ll2map(lat, lon):
    n = 256 * 2 ** 16; x = (lon + 180) / 360 * n; y = (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n; return (x - OX, y - OY)
RV = json.load(open(f"{T}/kit/data/rivers_kmridge.json")); streams = {}; water = np.zeros((H, W), np.uint8); wwide = np.zeros((H, W), np.uint8)
def stream(pts, w0, w1):
    """a tapering branch: narrow at its head, wider downstream"""
    pts = np.array(chaikin(pts, 3), np.float32)
    for i in range(len(pts) - 1): cv2.line(water, tuple(pts[i].astype(int)), tuple(pts[i + 1].astype(int)), 255, int(round(w0 + (w1 - w0) * i / (len(pts) - 1))), cv2.LINE_AA)
    return pts
for nm, v in RV.items():
    for ln in v:
        mp = [ll2map(*q) for q in ln]; mp = [q for q in mp if WIN[0] - 80 < q[0] < WIN[0] + WIN[2] + 80 and WIN[1] - 80 < q[1] < WIN[1] + WIN[3] + 80]
        if len(mp) >= 2: streams.setdefault(nm, []).append(stream([P(q) for q in mp], 10, 30))
rill = stream([P(q) for q in G["spring_rill"]], 6, 12); spring = np.array(P(G["points"]["spring"]))
wm = soft(water / 255.0, 2.0); bank = soft(cv2.dilate(water, np.ones((13, 13), np.uint8)) / 255.0, 3) - wm; inner = soft(cv2.erode(water, np.ones((9, 9), np.uint8)) / 255.0, 2)
wc = np.float32([104, 136, 150])[None, None] * (1 + .05 * n3)[..., None]; art = art * (1 - np.clip(bank, 0, 1)[..., None] * .58)
art = art * (1 - wm[..., None]) + wc * wm[..., None]; art = art + np.float32([22, 24, 22])[None, None] * inner[..., None] * .5

# ================================================================ 5. the old road: a rut road as on the home map (light bed, two ruts, a soft edge)
road_pts = chaikin([P(q) for q in G["road"]], 3); RW = 54.0
road = line_mask(road_pts, RW); rb = soft(road / 255.0, RW * .07); ruts = soft((line_mask(road_pts, RW * .74).astype(np.float32) - line_mask(road_pts, RW * .40)) / 255.0, RW * .045)
redge = soft((cv2.dilate(road, np.ones((9, 9), np.uint8)).astype(np.float32) - road) / 255.0, RW * .05); nz = np.clip(noise(48, 9) * .25 + .5, 0, 1); fine = noise(8, 10)
dry = (1 - soft(cv2.dilate(water, np.ones((5, 5), np.uint8)) / 255.0, 3))                # the road fords the branch: its bed stops at the water
ab = (rb * dry * (0.52 + 0.22 * nz))[..., None]; art = art * (1 - ab) + (np.float32([166, 152, 108]) + fine[..., None] * 7) * ab
ar = (np.clip(ruts, 0, 1) * dry * (0.34 + 0.50 * nz))[..., None]; art = art * (1 - ar) + np.float32([82, 68, 42]) * ar
ae = (np.clip(redge, 0, 1) * dry * .34)[..., None]; art = art * (1 - ae) + np.float32([52, 44, 26]) * ae

# ================================================================ 6. the woods: large, widely spaced hardwoods of several kinds, stands of pine, boulders; little undergrowth
wd = np.asarray(Image.open(f"{T}/kit/data/masks_kmridge/woods_w.png").convert("L"))[ey0:ey0 + eh, ex0:ex0 + ew]
wd = soft(cv2.resize(wd, (W, H), interpolation=cv2.INTER_CUBIC) / 255.0, 26)        # the film's own wood masses: denser there, open woods between them
roadc = soft(cv2.dilate(road, np.ones((61, 61), np.uint8)) / 255.0, 10); waterc = soft(cv2.dilate(water, np.ones((45, 45), np.uint8)) / 255.0, 6)
campm = np.zeros((H, W), np.uint8); camp = np.array(P(G["points"]["ferguson_camp"])); cv2.ellipse(campm, (int(camp[0] + AX[0] * 120), int(camp[1] + AX[1] * 120)), (420, 170), math.degrees(ridge_ang), 0, 360, 255, -1); campc = soft(campm / 255.0, 30)
dens = (0.20 + 0.66 * wd + 0.20 * rav + 0.10 * n2 + 0.10 * n4) * (1 - np.clip(bare * 1.7, 0, 1)) * (1 - roadc) * (1 - waterc) * (1 - campc)
dens = np.clip(dens, 0, 1)
pine_f = noise(260, 21) + .5 * noise(110, 22) + 1.6 * np.clip(-rel_b * 2.2, -.5, .5) * 0          # stands of pine: a few patches, mostly on the dry south-facing spurs
south = np.clip((np.gradient(elb)[0] / MPP) * 3.0, -1, 1)                           # > 0 where the ground falls to the south (dry side)
pine_f = pine_f + .7 * south
TINTS = [(58, 68, 44), (66, 78, 47), (74, 84, 50), (82, 90, 52), (64, 74, 52), (70, 80, 46), (78, 86, 48), (90, 94, 50), (98, 96, 50), (106, 90, 48)]     # oak green to hickory yellow and chestnut russet (early October)
def lobed(cx_, cy_, r, seed, stretch=1.0, ang=0.0, rough=.2, bumps=None):
    """a crown outline: a few slow harmonics (the tree's own shape) + many small leaf-mass bumps along the edge"""
    r_ = np.random.default_rng(seed); n = 96; th = np.linspace(0, 2 * math.pi, n, endpoint=False); rr = np.ones_like(th)
    for k_ in range(2, 6): rr += r_.normal(0, rough / k_) * np.cos(k_ * th + r_.uniform(0, 6.28))
    nb = bumps or int(r_.integers(9, 15)); ph = r_.uniform(0, 6.28); rr += .075 * np.abs(np.sin(nb / 2 * th + ph)) ** .7 + r_.normal(0, .012, n)
    x = np.cos(th) * rr * r * stretch; y = np.sin(th) * rr * r; ca, sa = math.cos(ang), math.sin(ang)
    return np.stack([cx_ + x * ca - y * sa, cy_ + x * sa + y * ca], 1).astype(np.int32)
def hardwood(img, x, y, r, seed):
    """one large hardwood: its own lobed outline, a dark south-east side, three to seven leaf masses lighter to the north-west, ink scallops; never the same twice"""
    r_ = np.random.default_rng(seed); kind = int(r_.integers(0, 4)); ti = int(r_.integers(0, 7)) if r_.random() < .86 else int(r_.integers(7, 10)); tint = np.float32(TINTS[ti]) * r_.uniform(.9, 1.08)      # mostly green; about one tree in seven has begun to turn
    stretch = [1.0, 1.28, .84, 1.12][kind] * r_.uniform(.92, 1.1); ang = r_.uniform(0, 3.14); rough = [.18, .30, .14, .24][kind]
    out = lobed(x, y, r, seed, stretch, ang, rough); cv2.fillPoly(img, [lobed(x + 2, y + 3, r + 5, seed, stretch, ang, rough)], INK, cv2.LINE_AA)
    cv2.fillPoly(img, [out], (tint * .74).tolist(), cv2.LINE_AA)                      # the shaded south-east side shows as a crescent
    cv2.fillPoly(img, [lobed(x - r * .10, y - r * .12, r * .88, seed, stretch, ang, rough)], (tint * .92).tolist(), cv2.LINE_AA)
    nm = int(r_.integers(3, 8))
    for i in range(nm):                                                             # leaf masses
        a = r_.uniform(0, 6.28); d = r * r_.uniform(.12, .52); mx_, my_ = x + math.cos(a) * d - r * .06, y + math.sin(a) * d - r * .08; mr = r * r_.uniform(.24, .44)
        lightness = 1.02 + .20 * (-(mx_ - x) - (my_ - y)) / (r * 1.4)                 # lighter on the north-west side
        cv2.fillPoly(img, [lobed(mx_, my_, mr, seed * 31 + i, 1.0, 0, .2, 7)], (tint * lightness).tolist(), cv2.LINE_AA)
        a0 = int(r_.uniform(15, 70)); cv2.ellipse(img, (int(mx_), int(my_)), (int(mr * .92), int(mr * .84)), r_.uniform(-25, 25), a0, a0 + int(r_.uniform(50, 115)), INK, 2, cv2.LINE_AA)
    cv2.fillPoly(img, [lobed(x - r * .30, y - r * .32, r * .30, seed * 7 + 3, 1.0, 0, .25, 6)], (tint * 1.22).tolist(), cv2.LINE_AA)
    for i in range(int(r_.integers(2, 5))):                                         # short ink ticks of leaf texture on the dark side
        a = r_.uniform(.2, 1.4); d = r * r_.uniform(.45, .8); tx, ty = x + math.cos(a) * d * stretch * .8, y + math.sin(a) * d; cv2.ellipse(img, (int(tx), int(ty)), (int(r * .13), int(r * .09)), 0, 20, 160, INK, 2, cv2.LINE_AA)
def pine(img, x, y, s, seed):
    """a pine as the home map draws it: an A-frame, light on the left, dark on the right, a short trunk; its own lean and width"""
    r_ = np.random.default_rng(seed); w = s * r_.uniform(.42, .56); h = s * r_.uniform(1.05, 1.3); lean = r_.normal(0, .06) * h; base_y = y + h * .42; top = (x + lean, y - h * .58)
    L_ = (x - w, base_y); R_ = (x + w, base_y); mid = (x + lean * .2, base_y)
    cv2.fillPoly(img, [np.int32([[top[0], top[1] - 4], [L_[0] - 5, L_[1] + 4], [R_[0] + 5, R_[1] + 4]])], INK, cv2.LINE_AA)
    cv2.fillPoly(img, [np.int32([top, L_, mid])], (np.float32([84, 96, 62]) * r_.uniform(.9, 1.08)).tolist(), cv2.LINE_AA); cv2.fillPoly(img, [np.int32([top, mid, R_])], (np.float32([44, 58, 44]) * r_.uniform(.9, 1.08)).tolist(), cv2.LINE_AA)
    for k_ in range(int(r_.integers(2, 4))):                                         # boughs
        t = (k_ + 1) / 4.2 + r_.normal(0, .03); yb = top[1] + (base_y - top[1]) * t; cv2.line(img, (int(x + lean * (1 - t) - w * t * .9), int(yb + 3)), (int(x + lean * (1 - t) + w * t * .2), int(yb - 4)), INK, 2, cv2.LINE_AA)
    cv2.line(img, (int(top[0]), int(top[1])), (int(mid[0]), int(mid[1])), INK, 2, cv2.LINE_AA)
trees = []                                                                          # (x, y, r, kind, seed)
cell = 64
for yy in range(-cell, H + cell, cell):
    for xx in range(-cell, W + cell, cell):
        x, y = xx + rng.uniform(0, cell), yy + rng.uniform(0, cell)
        if not (0 <= x < W and 0 <= y < H): continue
        d_ = dens[int(y), int(x)]
        if rng.random() > d_ * .86: continue
        is_pine = pine_f[int(y), int(x)] > 1.25 and rng.random() < .85
        if is_pine: trees.append((x, y, rng.uniform(46, 78), "pine", int(rng.integers(1, 1 << 30))))
        else:
            u = rng.random(); r = rng.uniform(56, 88) if u < .18 else rng.uniform(36, 54) if u < .74 else rng.uniform(22, 33)      # old giants, grown trees, a few young ones
            trees.append((x, y, r, "hard", int(rng.integers(1, 1 << 30))))
# keep trees apart (widely spaced: crowns may touch, never pile up)
trees.sort(key=lambda t: -t[2]); kept = []; grid = {}
for t in trees:
    gx_, gy_ = int(t[0] // 96), int(t[1] // 96); ok = True
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            for q in grid.get((gx_ + dx, gy_ + dy), []):
                if math.hypot(t[0] - q[0], t[1] - q[1]) < (t[2] + q[2]) * (.9 if t[3] == "hard" else .5): ok = False
    if ok: kept.append(t); grid.setdefault((gx_, gy_), []).append(t)
trees = sorted(kept, key=lambda t: t[1] + (t[2] * .4 if t[3] == "pine" else 0))
# boulders on the steep parts of the slopes (clusters, each stone its own)
steep = soft(np.clip((slope_b - .13) / .12, 0, 1), 20) * (1 - np.clip(bare * 2, 0, 1)) * (1 - roadc) * (1 - waterc) * (soft(cv2.dilate(cm, np.ones((int(210 / MPP),) * 2, np.uint8)) / 255.0, 60))
boulders = []
for _ in range(420):
    cxb, cyb = rng.uniform(0, W), rng.uniform(0, H)
    if rng.random() > steep[int(cyb), int(cxb)] * 1.4: continue
    for k_ in range(int(rng.integers(2, 8))):
        x, y = cxb + rng.normal(0, 60), cyb + rng.normal(0, 46)
        if 0 < x < W and 0 < y < H and steep[int(y), int(x)] > .25: boulders.append((x, y, rng.uniform(8, 22) if k_ else rng.uniform(18, 32)))
# leaf litter under the hardwoods (early October: the first leaves are down), then shadows, then the trees themselves
lit_m = np.zeros((H, W), np.uint8); sh = np.zeros((H, W), np.float32)
for x, y, r, kind, sd in trees:
    if kind == "hard": cv2.circle(lit_m, (int(x), int(y)), int(r * 1.5), 255, -1)
    cv2.ellipse(sh, (int(x + r * .42), int(y + r * (.46 if kind == "hard" else .62))), (int(r * (1.0 if kind == "hard" else .7)), int(r * (.78 if kind == "hard" else .34))), 0, 0, 360, 1.0, -1, cv2.LINE_AA)
lm = soft(lit_m / 255.0, 28) * np.clip(.5 + .5 * noise(22, 31), 0, 1); speck = np.clip(noise(3.0, 32) - 1.25, 0, 1)
art = art + (np.float32([14, 4, -10])[None, None] * (lm * .55)[..., None]) + np.float32([58, 26, -8])[None, None] * (speck * lm * .9)[..., None]
art *= (1 - .30 * np.clip(soft(sh, 14), 0, 1))[..., None]
layer = np.clip(art, 0, 255).copy()
for x, y, r in boulders: rock(layer, x, y, r, rng.uniform(.86, 1.08), rng.uniform(1.0, 1.5), rng.uniform(0, 3.14))
for x, y, r, kind, sd in trees:                                                     # the home map's hatch strokes under each tree: two to four, of their own lengths
    r_ = np.random.default_rng(sd + 5); nst = int(r_.integers(2, 5)); by = y + r * (.74 if kind == "hard" else .46)
    for k_ in range(nst):
        yy = int(by + r * .15 * k_); x0_ = int(x - r * r_.uniform(.0, .4)); x1_ = int(x + r * r_.uniform(.6, 1.15) * (1 - .12 * k_)); cv2.line(layer, (x0_, yy), (x1_, yy), INK, 3, cv2.LINE_AA)
for x, y, r, kind, sd in trees: (hardwood if kind == "hard" else pine)(layer, x, y, r, sd)
tm = np.zeros((H, W), np.uint8)
for x, y, r, kind, sd in trees: cv2.circle(tm, (int(x), int(y)), int(r * 1.2), 255, -1)
tmf = soft(tm / 255.0, 3)[..., None]; layer = layer * (1 + tmf * (.50 * lit - .58 * dk)[..., None]) + (grain * .85) * tmf      # trees sit in the same light and grain
art = layer
# grass tufts on the open top and in the gaps (small ink marks, the base's own kind)
for _ in range(2600):
    x, y = rng.uniform(20, W - 20), rng.uniform(20, H - 20)
    if tm[int(y), int(x)] or water[int(y), int(x)] or road[int(y), int(x)] or rng.random() > (.25 + .6 * bare[int(y), int(x)]): continue
    s_ = rng.uniform(5, 10); c_ = (np.float32(art[int(y), int(x)]) * .55).tolist()
    for a in (-.5, 0, .45)[: int(rng.integers(2, 4))]: cv2.line(art, (int(x), int(y)), (int(x + math.sin(a + rng.normal(0, .15)) * s_), int(y - math.cos(a) * s_)), c_, 2, cv2.LINE_AA)

# ================================================================ 7. the spring (a small pool in a ring of stones) and the camp: tents and the seventeen wagons
img = Image.fromarray(np.clip(art, 0, 255).astype(np.uint8)).convert("RGBA")
ov = Image.new("RGBA", img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov); shl = Image.new("RGBA", img.size, (0, 0, 0, 0)); ds = ImageDraw.Draw(shl)
d.ellipse([spring[0] - 20, spring[1] - 15, spring[0] + 20, spring[1] + 15], fill=(104, 138, 152, 255), outline=INK + (255,), width=3)
for a in np.linspace(0, 6.28, 9, endpoint=False):
    sx, sy = spring[0] + math.cos(a) * 27, spring[1] + math.sin(a) * 21; rr = float(rng.uniform(6, 9)); d.ellipse([sx - rr, sy - rr * .8, sx + rr, sy + rr * .8], fill=(168, 162, 146, 255), outline=INK + (255,), width=2)
def tent(x, y, s, ang, tone):
    c, sn = math.cos(ang), math.sin(ang); R_ = lambda u, v: (x + u * c - v * sn, y + u * sn + v * c); w_ = s * .62
    ds.polygon([R_(-s, -w_), R_(s, -w_), R_(s, w_), R_(-s, w_)], fill=(0, 0, 0, 0)); ds.ellipse([x - s + 10, y - w_ + 12, x + s + 10, y + w_ + 12], fill=(0, 0, 0, 110))
    d.polygon([R_(-s - 3, -w_ - 3), R_(s + 3, -w_ - 3), R_(s + 3, w_ + 3), R_(-s - 3, w_ + 3)], fill=INK + (255,))
    lt = tuple(int(v * tone) for v in (232, 220, 190)); dk_ = tuple(int(v * tone) for v in (184, 170, 138))
    d.polygon([R_(-s, -w_), R_(s, -w_), R_(s, 0), R_(-s, 0)], fill=lt + (255,)); d.polygon([R_(-s, 0), R_(s, 0), R_(s, w_), R_(-s, w_)], fill=dk_ + (255,)); d.line([R_(-s, 0), R_(s, 0)], fill=(52, 42, 28, 255), width=3)
    d.line([R_(-s, 0), R_(-s - 10, 0)], fill=(52, 42, 28, 255), width=2); d.line([R_(s, 0), R_(s + 10, 0)], fill=(52, 42, 28, 255), width=2)
def wagon(x, y, s, ang, covered):
    c, sn = math.cos(ang), math.sin(ang); R_ = lambda u, v: (x + u * c - v * sn, y + u * sn + v * c); w_ = s * .44
    ds.ellipse([x - s + 9, y - w_ + 12, x + s + 9, y + w_ + 12], fill=(0, 0, 0, 115))
    d.polygon([R_(-s - 3, -w_ - 3), R_(s + 3, -w_ - 3), R_(s + 3, w_ + 3), R_(-s - 3, w_ + 3)], fill=INK + (255,)); d.polygon([R_(-s, -w_), R_(s, -w_), R_(s, w_), R_(-s, w_)], fill=(118, 90, 56, 255))
    if covered:
        d.polygon([R_(-s * .82, -w_), R_(s * .5, -w_), R_(s * .5, w_), R_(-s * .82, w_)], fill=(214, 202, 172, 255))
        for u in (-s * .5, -s * .15, s * .2): d.line([R_(u, -w_), R_(u, w_)], fill=(126, 112, 86, 255), width=2)
    else:
        for u in (-s * .55, -s * .1, s * .35): d.line([R_(u, -w_), R_(u, w_)], fill=(70, 52, 32, 255), width=2)
    for u in (-s * .6, s * .6):
        for v in (-w_ - 5, w_ + 5): d.line([R_(u - 9, v), R_(u + 9, v)], fill=INK + (255,), width=5)
    d.line([R_(s, 0), R_(s * 1.75, 0)], fill=(52, 42, 28, 255), width=3)
r2 = np.random.default_rng(7); camp_items = []
for i, (u, v) in enumerate([(-270, -74), (-175, -70), (-80, -78), (15, -70), (110, -76), (205, -72), (-230, 66), (-130, 74), (-35, 68), (60, 76), (150, 66), (250, 74), (310, -8), (-330, 4)]): camp_items.append(("t", u, v, r2.normal(0, .08), r2.uniform(.92, 1.04)))
for i, (u, v) in enumerate([(300, -190), (400, -200), (500, -190), (600, -170), (700, -130), (780, -60), (800, 30), (770, 120), (690, 180), (590, 210), (490, 220), (390, 215), (300, 200), (520, -60), (540, 60), (640, -10), (430, 10)]): camp_items.append(("w", u, v, 1.57 + r2.normal(0, .28), i % 3 != 2))
assert sum(1 for c in camp_items if c[0] == "w") == 17
for kind, u, v, a_, x_ in camp_items:
    p = camp + (AX * u + NN * v) * (.62 if kind == "t" else .50) + AX * (0 if kind == "t" else 120) + r2.normal(0, 5, 2)
    if kind == "t": tent(p[0], p[1], 22, ridge_ang + a_, x_)
    else: wagon(p[0], p[1], 24, ridge_ang + a_, x_)
img = Image.alpha_composite(img, shl.filter(ImageFilter.GaussianBlur(7))); img = Image.alpha_composite(img, ov)

# ================================================================ 8. a few carved names, a small scale (no key plate: the film's own slips sit in the corners)
FD = f"{R}/research/style_tests/roads_towns/towns/fonts"; FONT = f"{FD}/eb-garamond-latin-600-normal.ttf"
def carve(text, xy, size, angle=0, fill=(239, 227, 200, 255)):
    global img
    f = ImageFont.truetype(FONT, size); L_ = Image.new("RGBA", img.size, (0, 0, 0, 0)); ImageDraw.Draw(L_).text(xy, text, font=f, fill=fill, anchor="mm")
    if angle: L_ = L_.rotate(angle, center=xy, resample=Image.BICUBIC)
    a = L_.split()[3]; halo = a.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(5)); hl = Image.new("RGBA", img.size, (28, 22, 14, 0)); hl.putalpha(halo.point(lambda v: min(255, int(v * 1.25))))
    img = Image.alpha_composite(Image.alpha_composite(img, hl), L_)
if "--no-names" not in sys.argv:
    deg = -math.degrees(ridge_ang)
    carve("Ferguson's camp", tuple(camp - NN * 300 + AX * 120), 84, deg)
    lb = max(streams.get("Long Branch", [rill]), key=len); i = int(len(lb) * .5); p0, p1 = lb[max(0, i - 40)], lb[min(len(lb) - 1, i + 40)]; a2 = -math.degrees(math.atan2(p1[1] - p0[1], p1[0] - p0[0])); nr = np.array([-(p1[1] - p0[1]), p1[0] - p0[0]]); nr = nr / np.hypot(*nr)
    carve("Long Branch", tuple(lb[i] + nr * 80 * (1 if nr[1] < 0 else -1)), 84, a2 if abs(a2) < 90 else a2 + 180, (196, 216, 222, 255))
    carve("the spring", (spring[0] - 190, spring[1] + 70), 70, 0, (196, 216, 222, 255))
    rp = np.array(road_pts); j = int(len(rp) * .2); a3 = -math.degrees(math.atan2(rp[j + 30][1] - rp[j - 30][1], rp[j + 30][0] - rp[j - 30][0])); carve("the old road", (rp[j][0] + 40, rp[j][1] - 86), 74, a3, (226, 214, 186, 255))
    dd = ImageDraw.Draw(img); bx, by = W - 1240, H - 150; f2 = ImageFont.truetype(FONT, 58)
    for i in range(4): dd.rectangle([bx + i * 50 * YD, by, bx + (i + 1) * 50 * YD, by + 18], fill=(239, 227, 200, 255) if i % 2 == 0 else (40, 32, 22, 255), outline=(28, 22, 14, 255), width=3)
    for i, t_ in ((0, "0"), (2, "100"), (4, "200 yards")): dd.text((bx + i * 50 * YD, by + 60), t_, font=f2, fill=(239, 227, 200, 255), anchor="mm" if i < 4 else "lm", stroke_width=5, stroke_fill=(28, 22, 14, 255))
out = f"{K}/build/battle_map{'_' + TAG if TAG else ''}.jpg"; img.convert("RGB").save(out, quality=93)
kinds = {k: sum(1 for t in trees if t[3] == k) for k in ("hard", "pine")}
json.dump({"size": [W, H], "window_kmridge_map_px": list(WIN), "print_px_per_map_px": S, "metres_per_print_px": MPP, "trees": kinds, "boulders": len(boulders), "ledges": len(ledges), "tents": 14, "wagons": 17}, open(f"{K}/build/battle_map.json", "w"), indent=1)
print("painted ->", out, kinds, "boulders", len(boulders), "ledges", len(ledges))
