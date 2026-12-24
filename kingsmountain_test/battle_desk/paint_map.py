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
W, H = 5760, 3240; WIN = (960.0, 470.0, 960.0, 540.0); S = W / WIN[2]              # window in kmridge map px; S print px per map px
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
art = col0[None, None] * (1 + .028 * n1 + .018 * n2)[..., None] + np.float32([2, 1, -2])[None, None] * n1[..., None] + grain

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
rel_b, slope_b = shade_of(elb, 3.4); rel_f, slope = shade_of(cv2.GaussianBlur(up(e_m), (0, 0), 4), 3.0); rel = .56 * rel_b + .62 * rel_f; rel = cv2.GaussianBlur(rel, (0, 0), 2.5)      # the ravines get a light and a dark side from the surface itself
_cr = np.array(chaikin([P(p) for p in G["crest"]], 3), np.float32); _m = np.full((H, W), 255, np.uint8); cv2.polylines(_m, [_cr.astype(np.int32)], False, 0, 3)
dcr = cv2.distanceTransform(_m, cv2.DIST_L2, 5) * MPP                                 # metres from the crest line
_yy, _xx = np.mgrid[0:H, 0:W].astype(np.float32); _c0, _c1 = _cr[0], _cr[-1]; _ax = (_c1 - _c0) / np.hypot(*(_c1 - _c0)); side = (_xx - _c0[0]) * _ax[1] - (_yy - _c0[1]) * _ax[0]      # > 0 on the south-east side
flank = np.exp(-((dcr - 55) / 45) ** 2) * np.clip(dcr / 25, 0, 1)                     # strongest on the steep flanks, 30 to 100 m from the crest
rel = rel + .11 * cv2.GaussianBlur(flank * np.where(side > 0, -1.0, .75), (0, 0), 30)
# the top is a fairly level plateau, 60 yards wide at the south-west end and 120 at the north-east (NPS): lit flat across its sourced width; the shade starts at its rim
n_c = len(_cr); cm = np.zeros((H, W), np.uint8)
for i in range(n_c - 1): cv2.line(cm, tuple(_cr[i].astype(int)), tuple(_cr[i + 1].astype(int)), 255, int((60 + 60 * i / (n_c - 2)) * YD * .92))
plat = np.clip(soft(cm / 255.0, 22) * 1.25, 0, 1); rel = rel * (1 - plat) + .07 * plat
rel = rel * (.42 + .58 * np.exp(-(dcr / 280.0) ** 2))                               # the battle ridge carries the strongest light and shade on the sheet
lit, dk = np.clip(rel, 0, None), np.clip(-rel, 0, None)
art = art * (1 + .50 * lit - .46 * dk)[..., None] + np.float32([18, 15, 6])[None, None] * lit[..., None]
# ravines: where the surface is cut below its surroundings (true gullies of the ridge's flanks), as a darker crease
cut = e_m - cv2.GaussianBlur(e_m, (0, 0), 7.0); rav = np.clip((-cut - .22) / .55, 0, 1) * (1 - np.clip(modf * 3, 0, 1)); rav = up(cv2.GaussianBlur(rav, (0, 0), 1.0)); rav = np.clip(rav, 0, 1)
art = art * (1 - .16 * rav)[..., None]


# ================================================================ 3. the ground's own colours: forest floor under the woods (leaf litter, bare earth), the bare stony top
crest = _cr; AX = np.array([0.8631, -0.5050]); NN = np.array([-0.5050, -0.8631]); ridge_ang = math.atan2(AX[1], AX[0])     # the film's own axis: along the ridge to the NE, across it to the NW
bare = plat * (0.90 + 0.10 * np.clip(noise(46, 5) * .6 + .5, 0, 1))
floor_ = (1 - np.clip(bare * 1.6, 0, 1))                                             # everything off the top is wood floor: a browner, quieter olive than grass
art = art * (1 - .55 * floor_[..., None]) + (art * np.float32([1.03, .955, .86])[None, None] + np.float32([3, -2, -4])[None, None]) * (.55 * floor_[..., None])
stone = np.float32([164, 156, 126]); patch_ = np.clip(noise(26, 61) * .8 + noise(9, 62) * .5 - .15, 0, 1)                   # thin soil: stone shows through in patches, no scattered pebbles
art = art * (1 - .36 * bare[..., None]) + (stone[None, None] * (1 + .9 * rel)[..., None] + grain * 1.25) * (.36 * bare[..., None])
art = art + np.float32([16, 15, 13])[None, None] * (bare * patch_ * .55)[..., None]

# ================================================================ 4. water: the branch (NHD), the seep on the north-west slope and its rill: tapering, wandering, carved
OX, OY = 4594501, 6636551
def ll2map(lat, lon):
    n = 256 * 2 ** 16; x = (lon + 180) / 360 * n; y = (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n; return (x - OX, y - OY)
def wander(pts, amp, seed):
    """small irregular bends of its own along a traced line (the trace stays within `amp` px)"""
    p = np.array(chaikin(pts, 3), np.float32); r_ = np.random.default_rng(seed); n = len(p); t = np.gradient(p, axis=0); nr = np.stack([-t[:, 1], t[:, 0]], 1); nr /= (np.hypot(nr[:, 0], nr[:, 1])[:, None] + 1e-6)
    off = cv2.GaussianBlur(r_.standard_normal((n, 1)).astype(np.float32), (1, 0), 6, sigmaY=6)[:, 0] if n > 30 else np.zeros(n, np.float32); off = off / (np.abs(off).max() + 1e-6) * amp
    off *= np.clip(np.minimum(np.arange(n), n - 1 - np.arange(n)) / 12.0, 0, 1); return p + nr * off[:, None]
RV = json.load(open(f"{T}/kit/data/rivers_kmridge.json")); streams = {}; water = np.zeros((H, W), np.uint8)
def stream(pts, w0, w1, seed, amp=9, head_taper=True):
    p = wander(pts, amp, seed); n = len(p)
    for i in range(n - 1):
        u = i / (n - 1); w = w0 + (w1 - w0) * u
        if head_taper: w *= min(1.0, .12 + u * 5.0)                                  # a head tapers to nothing
        cv2.line(water, tuple(p[i].astype(int)), tuple(p[i + 1].astype(int)), 255, max(1, int(round(w))), cv2.LINE_AA)
    return p
for k_, (nm, v) in enumerate(RV.items()):
    for ln in v:
        mp = [ll2map(*q) for q in ln]; ins = [WIN[0] - 120 < q[0] < WIN[0] + WIN[2] + 120 and WIN[1] - 120 < q[1] < WIN[1] + WIN[3] + 120 for q in mp]; mp2 = [q for q, o in zip(mp, ins) if o]
        if len(mp2) >= 2:
            head_in = ins[0] and (WIN[0] < mp[0][0] < WIN[0] + WIN[2]) and (WIN[1] < mp[0][1] < WIN[1] + WIN[3])
            streams.setdefault(nm, []).append(stream([P(q) for q in mp2], 12 if head_in else 20, 24, 40 + k_, 10, head_in))
rill = stream([P(q) for q in G["spring_rill"]], 5, 8, 77, 7, True); spring = np.array(P(G["points"]["spring"]))
wm = soft(water / 255.0, 1.4); wedge = np.clip(soft(cv2.dilate(water, np.ones((7, 7), np.uint8)) / 255.0, 1.6) - wm, 0, 1); inner = soft(cv2.erode(water, np.ones((7, 7), np.uint8)) / 255.0, 1.6)
wc = np.float32([98, 128, 138])[None, None] * (1 + .04 * n3)[..., None]; art = art * (1 - wedge[..., None] * .62)       # a carved, darker edge
art = art * (1 - wm[..., None]) + wc * wm[..., None]; art = art + np.float32([20, 22, 20])[None, None] * inner[..., None] * .45
damp = np.zeros((H, W), np.uint8); cv2.fillPoly(damp, [np.stack([spring[0] + np.cos(np.linspace(0, 6.28, 24)) * (30 + 9 * np.sin(3 * np.linspace(0, 6.28, 24) + 1)), spring[1] + np.sin(np.linspace(0, 6.28, 24)) * (20 + 6 * np.cos(2 * np.linspace(0, 6.28, 24)))], 1).astype(np.int32)], 255)
dm = soft(damp / 255.0, 7); art = art * (1 - .30 * dm[..., None]) + np.float32([-2, 4, 8])[None, None] * dm[..., None]              # the seep: a dark damp patch, no ring of stones

# ================================================================ 5. the road: a dirt trace (narrower and rougher than the home map's roads), a ford at the branch
road_pts = wander([P(q) for q in G["road"]], 5, 91); RW = 34.0; r5 = np.random.default_rng(5); road = np.zeros((H, W), np.uint8); rutm = np.zeros((H, W), np.uint8); mid = np.zeros((H, W), np.uint8)
wv = cv2.GaussianBlur(r5.standard_normal((len(road_pts), 1)).astype(np.float32), (1, 0), 10, sigmaY=10)[:, 0]; wv = 1 + .22 * wv / (np.abs(wv).max() + 1e-6)
for i in range(len(road_pts) - 1):
    a_, b_ = tuple(road_pts[i].astype(int)), tuple(road_pts[i + 1].astype(int)); cv2.line(road, a_, b_, 255, int(RW * wv[i]), cv2.LINE_AA); cv2.line(rutm, a_, b_, 255, int(RW * wv[i] * .74), cv2.LINE_AA); cv2.line(mid, a_, b_, 255, max(2, int(RW * wv[i] * .36)), cv2.LINE_AA)
rb = soft(road / 255.0, 2.6); ruts = np.clip(soft((rutm.astype(np.float32) - mid) / 255.0, 1.6), 0, 1); redge = np.clip(soft((cv2.dilate(road, np.ones((7, 7), np.uint8)).astype(np.float32) - road) / 255.0, 2), 0, 1)
nz = np.clip(noise(40, 9) * .3 + .5, 0, 1); fine = noise(8, 10); wet = soft(cv2.dilate(water, np.ones((9, 9), np.uint8)) / 255.0, 3); dry = 1 - wet
grassmid = np.clip(soft(mid / 255.0, 2), 0, 1) * (.45 + .4 * nz)                    # a grown-over crown between the ruts
ab = (rb * dry * (0.50 + 0.25 * nz) * (1 - .7 * grassmid))[..., None]; art = art * (1 - ab) + (np.float32([158, 142, 100]) + fine[..., None] * 8) * ab
ar = (ruts * dry * (0.50 + 0.40 * nz))[..., None]; art = art * (1 - ar) + np.float32([78, 64, 40]) * ar
ae = (redge * dry * .30)[..., None]; art = art * (1 - ae) + np.float32([56, 46, 28]) * ae
fordm = soft(((road > 0) & (cv2.dilate(water, np.ones((5, 5), np.uint8)) > 0)).astype(np.float32), 5)                           # the ford: shallows over a stony bed, churned banks
art = art * (1 - .55 * fordm[..., None]) + np.float32([150, 150, 128])[None, None] * (.55 * fordm[..., None])
churn = np.clip(soft(cv2.dilate((fordm > .2).astype(np.uint8), np.ones((61, 61), np.uint8)), 12) * rb - fordm, 0, 1); art = art * (1 - .35 * churn[..., None]) + np.float32([88, 72, 48])[None, None] * (.35 * churn[..., None])
fy, fx = np.nonzero(fordm > .5)
if len(fx):
    for _ in range(9): k_ = int(r5.integers(0, len(fx))); cv2.ellipse(art, (int(fx[k_]), int(fy[k_])), (int(r5.uniform(4, 8)), int(r5.uniform(3, 5))), float(r5.uniform(0, 180)), 0, 360, (np.float32([176, 172, 152]) * r5.uniform(.85, 1.05)).tolist(), -1, cv2.LINE_AA)

# ================================================================ 6. ink and wash, the home map's way (make_w.py): fills only shade the ground, the line is thin warm sepia
mult = np.ones((H, W), np.float32); inkA = np.zeros((H, W), np.float32); tintL = np.zeros((H, W, 3), np.float32); SEP = np.float32([50, 43, 24])
def draw(ops):
    """one glyph: ops = ('fill', pts, value, tint) covers what is behind it; ('shade', pts, value) only darkens; ('line', pts, width, strength)"""
    allp = np.concatenate([np.asarray(o[1], np.float32).reshape(-1, 2) for o in ops]); x0, y0 = np.floor(allp.min(0)).astype(int) - 8; x1, y1 = np.ceil(allp.max(0)).astype(int) + 8
    x0, y0, x1, y1 = max(0, x0), max(0, y0), min(W, x1), min(H, y1)
    if x1 - x0 < 2 or y1 - y0 < 2: return
    M_ = mult[y0:y1, x0:x1]; I_ = inkA[y0:y1, x0:x1]; T_ = tintL[y0:y1, x0:x1]; off = np.float32([x0, y0])
    for o in ops:
        m = np.zeros((y1 - y0, x1 - x0), np.uint8); pts = (np.asarray(o[1], np.float32).reshape(-1, 2) - off)
        if o[0] == "fill":
            cv2.fillPoly(m, [pts.astype(np.int32)], 255, cv2.LINE_AA); a = m.astype(np.float32) / 255; M_[:] = M_ * (1 - a) + o[2] * a; I_[:] = I_ * (1 - a); T_[:] = T_ * (1 - a[..., None]) + np.float32(o[3] if len(o) > 3 and o[3] is not None else (0, 0, 0)) * a[..., None]
        elif o[0] == "shade":
            (cv2.fillPoly(m, [pts.astype(np.int32)], 255, cv2.LINE_AA) if len(o) < 4 else cv2.polylines(m, [pts.astype(np.int32)], False, 255, int(o[3]), cv2.LINE_AA)); a = m.astype(np.float32) / 255; M_[:] = M_ * (1 - a * (1 - o[2]))
        else:
            w = o[2]; n = len(pts); st = o[3] if len(o) > 3 else 1.0
            for i in range(0, n - 1, 3):                                             # the pen's pressure changes along the line
                cv2.polylines(m, [pts[i:i + 4].astype(np.int32)], False, 255, max(1, int(round(w * (.75 + .5 * abs(math.sin(i * .37 + pts[0][0])))))), cv2.LINE_AA)
            I_[:] = np.maximum(I_, m.astype(np.float32) / 255 * st)
def crown(cx_, cy_, rx, ry, r_, lumps, lean=0.0, t0=.6, span=1.8, taper=0.0):
    """a lumpy crown arch, open at the base where the trunk goes (the home map's dome), with its own number and depth of lumps"""
    ph = r_.uniform(0, 6.28); depth = r_.uniform(.10, .22); pts = []
    for i in range(48):
        t = t0 * math.pi + span * math.pi * i / 47; sc = 1 + depth * abs(math.sin(lumps * (t - t0 * math.pi) + ph)) - depth * .35 + r_.normal(0, .012)
        nar = 1 - taper * max(0.0, -math.sin(t))                                    # tall kinds narrow toward the top
        pts.append((cx_ + rx * math.cos(t) * sc * nar - lean * rx * math.sin(t) * .3, cy_ + ry * .95 * math.sin(t) * sc))
    return np.float32(pts)
def crescent(a, cx_, cy_, rx, ry, depth=.36):
    """the shaded south-east side of a crown: the band between its edge (from the right shoulder round to the lower left) and a smaller copy moved up and left"""
    a = np.asarray(a, np.float32); ang = np.arctan2((a[:, 1] - cy_) / max(ry, 1), (a[:, 0] - cx_) / max(rx, 1)); k = (ang > -1.0) & (ang < 2.2); idx = np.nonzero(k)[0]
    if len(idx) < 4: return a
    idx = idx[np.argsort(ang[idx])]; out = a[idx]; inn = np.float32([cx_ - rx * .10, cy_ - ry * .12]) + (out - [cx_, cy_]) * (1 - depth); return np.concatenate([out, inn[::-1]])
def strokes(ops, cx_, cy_, rx, ry, r_, n, side=-1):
    """leaf-mass strokes that follow the form on the lit side: each of its own length and place (never a pair, never a row)"""
    for _ in range(n):
        a = r_.uniform(3.4, 5.6) if side < 0 else r_.uniform(-.6, 1.0); d_ = r_.uniform(.35, .78); px, py = cx_ + math.cos(a) * rx * d_, cy_ + math.sin(a) * ry * d_; L_ = r_.uniform(.18, .42) * rx; b = a + math.pi / 2 + r_.normal(0, .3)
        q = [(px + math.cos(b) * L_ * u + math.cos(a) * L_ * .22 * math.sin(u * 3.14 + 1.57), py + math.sin(b) * L_ * u * .8 + math.sin(a) * L_ * .22 * math.sin(u * 3.14 + 1.57)) for u in np.linspace(-.5, .5, 7)]
        ops.append(("line", np.float32(q), 2.0, .8))
HUES = [(0, 0, 0), (-4, 3, -4), (4, 6, -2), (-6, -2, 2), (6, 2, -6), (2, 8, 0)]; TURN = [(30, 22, -18), (36, 10, -20), (22, 26, -16), (40, 16, -22)]     # greens; a few yellows and russets (7 October)
def hue(r_): return TURN[int(r_.integers(0, 4))] if r_.random() < .11 else HUES[int(r_.integers(0, 6))]
def t_oak(x, y, s, r_):
    rx, ry = s * r_.uniform(27, 37), s * r_.uniform(17, 23); cy_ = y - ry * 1.02; lean = r_.uniform(-.3, .3); a = crown(x, cy_, rx, ry, r_, r_.uniform(2.2, 3.4), lean); h_ = hue(r_)
    ops = [("shade", [(x - rx * .3, y + 3), (x + rx * 1.25, y + 6)], .76, 6), ("fill", a, r_.uniform(.74, .82), h_), ("shade", crescent(a, x, cy_, rx, ry, r_.uniform(.3, .42)), .72)]
    ops += [("line", a, 3.4), ("line", [(x - rx * .06, cy_ + ry * .55), (x + r_.normal(0, 2), y + 3)], 4.2), ("line", [(x - rx * .05, cy_ + ry * .6), (x - rx * r_.uniform(.25, .45), cy_ + ry * .05)], 2.4, .85), ("line", [(x, cy_ + ry * .62), (x + rx * r_.uniform(.2, .42), cy_ + ry * .1)], 2.4, .85)]
    strokes(ops, x, cy_, rx, ry, r_, int(r_.integers(2, 6))); return ops, rx
def t_tall(x, y, s, r_):
    rx, ry = s * r_.uniform(12, 17), s * r_.uniform(27, 38); cy_ = y - ry * 1.12; a = crown(x, cy_, rx, ry, r_, r_.uniform(3.2, 4.6), r_.uniform(-.2, .2), .62, 1.76, taper=.38); h_ = hue(r_)
    ops = [("shade", [(x - rx * .2, y + 3), (x + rx * 1.6, y + 5)], .78, 5), ("fill", a, r_.uniform(.76, .84), h_), ("shade", crescent(a, x, cy_, rx, ry, r_.uniform(.36, .5)), .74)]
    ops += [("line", a, 2.8), ("line", [(x, cy_ + ry * .7), (x + r_.normal(0, 1.5), y + 3)], 3.6)]
    for k_ in range(int(r_.integers(1, 4))): yy = cy_ - ry * .55 + ry * 1.1 * (k_ + r_.uniform(.2, .8)) / 3.2; ops.append(("line", [(x - rx * r_.uniform(.5, .7), yy), (x - rx * .1, yy - ry * r_.uniform(.08, .16))], 2.0, .8))
    return ops, rx
def t_giant(x, y, s, r_):
    R_ = s * r_.uniform(40, 54); nl = int(r_.integers(3, 5)); h_ = hue(r_); ops = [("shade", [(x - R_ * .3, y + 4), (x + R_ * 1.2, y + 8)], .74, 8)]; lumps = []
    for k_ in range(nl): u = (k_ + .5) / nl - .5; lumps.append((x + u * R_ * 1.5 + r_.normal(0, 3), y - R_ * (.62 + .30 * math.cos(u * 3.0)) + r_.normal(0, 3), R_ * r_.uniform(.42, .56), R_ * r_.uniform(.34, .44)))
    for lx, ly, rx, ry in sorted(lumps, key=lambda q: q[1]):
        a = crown(lx, ly, rx, ry, r_, r_.uniform(2, 3), 0, .9, 1.2); ops += [("fill", np.concatenate([a, [(lx + rx * .62, ly + ry * .62), (lx + rx * .2, ly + ry * .82), (lx - rx * .2, ly + ry * .82), (lx - rx * .62, ly + ry * .62)]]), r_.uniform(.74, .8), h_), ("shade", crescent(a, lx, ly, rx, ry, .34), .74), ("line", a, 3.2)]; strokes(ops, lx, ly, rx, ry, r_, int(r_.integers(1, 3)))
    ops += [("line", [(x - 3, y - R_ * .36), (x - 5, y + 2), (x - 11, y + 5)], 5.0), ("line", [(x + 4, y - R_ * .36), (x + 5, y + 2), (x + 11, y + 5)], 5.0)]
    ops += [("line", [(x - 2, y - R_ * .3), (x - R_ * .34, y - R_ * .5)], 3.0, .85), ("line", [(x + 3, y - R_ * .3), (x + R_ * .3, y - R_ * .52)], 3.0, .85)]; return ops, R_
def t_young(x, y, s, r_):
    rx, ry = s * r_.uniform(8, 12), s * r_.uniform(9, 13); th = s * r_.uniform(14, 22); cy_ = y - th - ry * .5; a = crown(x, cy_, rx, ry, r_, r_.uniform(1.6, 2.6), r_.uniform(-.4, .4), .7, 1.6)
    return [("shade", [(x - 2, y + 2), (x + rx * 1.4, y + 4)], .8, 4), ("fill", a, r_.uniform(.8, .88), hue(r_)), ("line", a, 2.4), ("line", [(x + r_.normal(0, 1), cy_ + ry * .7), (x, y + 2)], 2.6)], rx
def t_thin(x, y, s, r_):
    """a ragged, half-bare crown: the limbs show, a few leaf clumps still on (some leaves were down by 7 October)"""
    hgt = s * r_.uniform(36, 52); ops = [("shade", [(x - 2, y + 2), (x + hgt * .5, y + 5)], .8, 4), ("line", [(x, y + 2), (x + r_.normal(0, 2), y - hgt * .45), (x + r_.normal(0, 3), y - hgt * .72)], 3.8)]; tip = TURN[int(r_.integers(0, 4))]
    for k_ in range(int(r_.integers(4, 7))):
        b0 = (x + r_.normal(0, 2), y - hgt * r_.uniform(.35, .7)); a = r_.uniform(-2.6, -.5); L_ = hgt * r_.uniform(.28, .5); b1 = (b0[0] + math.cos(a) * L_, b0[1] + math.sin(a) * L_ * .8); mid_ = ((b0[0] + b1[0]) / 2 + r_.normal(0, 3), (b0[1] + b1[1]) / 2 - 3)
        ops.append(("line", [b0, mid_, b1], 2.2, .9))
        if r_.random() < .7: c_ = crown(b1[0], b1[1], s * r_.uniform(6, 10), s * r_.uniform(5, 8), r_, 2, 0, 0, 2.0); ops += [("fill", c_, .86, tip), ("line", c_, 1.8, .75)]
    return ops, hgt * .4
def t_snag(x, y, s, r_):
    hgt = s * r_.uniform(24, 36); top = (x + r_.normal(0, 3), y - hgt); return [("shade", [(x - 2, y + 2), (x + hgt * .4, y + 4)], .82, 4), ("line", [(x, y + 2), top], 4.2), ("line", [top, (top[0] - 6, top[1] - 7)], 2.2), ("line", [top, (top[0] + 5, top[1] - 4)], 2.2), ("line", [(x + 1, y - hgt * .5), (x + hgt * .3, y - hgt * .7)], 2.4)], 8
def t_log(x, y, s, r_):
    L_ = s * r_.uniform(34, 62); a = r_.uniform(-.5, .5); dx, dy = math.cos(a) * L_ / 2, math.sin(a) * L_ / 2; w = s * r_.uniform(4, 6); n_ = (-math.sin(a) * w, math.cos(a) * w)
    body = [(x - dx + n_[0], y - dy + n_[1]), (x + dx + n_[0], y + dy + n_[1]), (x + dx - n_[0], y + dy - n_[1]), (x - dx - n_[0], y - dy - n_[1])]
    return [("shade", [(x - dx, y - dy + w + 3), (x + dx, y + dy + w + 3)], .8, 5), ("fill", body, .78, (10, 2, -6)), ("line", body + [body[0]], 2.2), ("line", [(x - dx * .3, y - dy * .3), (x - dx * .3 + 8, y - dy * .3 - 14)], 2.2)], L_ / 2
def pine_tiers(x, y, h, w, r_, tiers, flat=0.0):
    """a pine's silhouette with boughs: each side steps out and in; its own lean"""
    lean = r_.normal(0, .05) * h; top = (x + lean, y - h); L_, R_ = [top], [top]
    if flat: L_ = [(top[0] - w * flat, top[1] + h * .03)]; R_ = [(top[0] + w * flat, top[1] + h * .03)]
    for k_ in range(tiers):
        u0, u1 = (k_ + .25) / tiers, (k_ + 1) / tiers; wj = r_.uniform(.85, 1.1)
        L_ += [(x + lean * (1 - u1) - w * u1 * wj, y - h + h * u1), (x + lean * (1 - u1) - w * u1 * wj * (.62 if k_ < tiers - 1 else 1), y - h + h * u1 + (h * .02 if k_ < tiers - 1 else 0))]
        R_ += [(x + lean * (1 - u1) + w * u1 * wj, y - h + h * u1), (x + lean * (1 - u1) + w * u1 * wj * (.62 if k_ < tiers - 1 else 1), y - h + h * u1 + (h * .02 if k_ < tiers - 1 else 0))]
    return np.float32(L_), np.float32(R_), (x + lean * .15, y)
def t_pine(x, y, s, r_, form):
    h, w, tiers, flat = [(s * r_.uniform(52, 70), s * r_.uniform(12, 16), int(r_.integers(3, 5)), 0.0), (s * r_.uniform(40, 50), s * r_.uniform(20, 26), int(r_.integers(3, 5)), r_.uniform(.08, .16)), (s * r_.uniform(22, 32), s * r_.uniform(9, 12), 2, 0.0)][form]
    L_, R_, base_ = pine_tiers(x, y, h, w, r_, tiers, flat); spine = [((L_[0][0] + R_[0][0]) / 2, L_[0][1]), base_]
    left = np.concatenate([L_, [base_], [spine[0]]]); right = np.concatenate([R_, [base_], [spine[0]]])
    ops = [("shade", [(x - w * .5, y + 3), (x + w * 1.7, y + 5)], .76, 5), ("fill", left, r_.uniform(.80, .86), (-6, 2, 4)), ("fill", right, r_.uniform(.56, .64), (-8, 0, 6)), ("line", np.concatenate([L_[::-1], R_]), 2.4), ("line", [L_[-1], R_[-1]], 2.4), ("line", [base_, (base_[0], y + s * 6)], 3.0)]
    if form != 2: ops.append(("line", spine, 1.8, .7))
    return ops, w
KINDS = {"oak": t_oak, "tall": t_tall, "giant": t_giant, "young": t_young, "thin": t_thin, "snag": t_snag, "log": t_log}
def boulder(x, y, r, r_):
    """a stone half sunk in the ground: only its upper edge is inked; a shade side; its own mark (a crack, a moss dab, a second facet, or none)"""
    th = np.linspace(math.pi * 1.02, math.pi * 1.98, 14); rr = 1 + r_.normal(0, .12, 14); st_ = r_.uniform(1.0, 1.8); top = np.stack([x + np.cos(th) * r * rr * st_, y + np.sin(th) * r * rr * .8], 1); body = np.concatenate([top, [(x + r * st_ * .9, y + r * .25), (x - r * st_ * .9, y + r * .25)]])
    ops = [("shade", [(x - r * st_, y + r * .3), (x + r * st_ * 1.3, y + r * .42)], .78, max(3, int(r * .3))), ("fill", body, r_.uniform(1.02, 1.12), (4, 4, 10)), ("shade", [(x + r * .1 * st_, y - r * .55), (x + r * st_ * .95, y - r * .1), (x + r * st_ * .9, y + r * .25), (x, y + r * .25)], .8), ("line", top, 2.2)]
    k_ = int(r_.integers(0, 4))
    if k_ == 0: ops.append(("line", [(x - r * .3, y - r * .5), (x - r * .05, y - r * .1), (x - r * .2, y + r * .15)], 1.6, .7))
    elif k_ == 1: ops.append(("fill", crown(x - r * .3, y - r * .45, r * .4, r * .22, r_, 2, 0, 0, 2.0), .86, (-8, 10, -10)))
    elif k_ == 2: ops.append(("line", [(x + r * .15, y - r * .7), (x + r * .3, y + r * .2)], 1.6, .7))
    return ops
def ledge(x, y, L_, w, ang, r_):
    """a schist slab along the strike of the ridge, mostly buried: a pale top, an inked shade edge on the south-east, a crack or two"""
    c, s_ = math.cos(ang), math.sin(ang); n = 9; us = np.linspace(-.5, .5, n); up_ = [(u * L_, -w * (.5 + r_.normal(0, .18)) * (1 - (2 * u) ** 2 * .7)) for u in us]; dn = [(u * L_, w * (.5 + r_.normal(0, .18)) * (1 - (2 * u) ** 2 * .7)) for u in us[::-1]]
    R_ = lambda q: (x + q[0] * c - q[1] * s_, y + q[0] * s_ + q[1] * c); poly = [R_(q) for q in up_ + dn]; lo = [R_(q) for q in dn]
    ops = [("fill", poly, r_.uniform(1.03, 1.10), (5, 5, 9)), ("shade", [R_((q[0] + 3, q[1] + 5)) for q in dn], .80, 4), ("line", lo, 2.0, .8)]
    for _ in range(int(r_.integers(0, 3))): u = r_.uniform(-.35, .35); ops.append(("line", [R_((u * L_, -w * .4)), R_((u * L_ + r_.normal(0, 4), w * .4))], 1.4, .6))
    return ops

# ---------------- where things stand: both slopes wooded almost to the top, the country round the ridge forested; trees kept apart (no undergrowth)
roadc = soft(cv2.dilate(road, np.ones((41, 41), np.uint8)) / 255.0, 8); waterc = soft(cv2.dilate(water, np.ones((33, 33), np.uint8)) / 255.0, 6)
camp = np.array(P(G["points"]["ferguson_camp"])); ne_end = np.array(P(G["points"]["ridge_ne_end"]))
wd = np.asarray(Image.open(f"{T}/kit/data/masks_kmridge/woods_w.png").convert("L"))[ey0:ey0 + eh, ex0:ex0 + ew]; wd = soft(cv2.resize(wd, (W, H), interpolation=cv2.INTER_CUBIC) / 255.0, 26)
topm = np.clip(plat * 1.9, 0, 1)                                                    # the bare top
dens = np.clip((.80 + .14 * wd + .10 * n2) * (1 - topm) * (1 - roadc) * (1 - waterc), 0, 1)
f_pine = noise(300, 21) + .6 * noise(120, 22) + .8 * np.clip((np.gradient(elb)[0] / MPP) * 3.0, -1, 1)     # stands of pine: a few patches, more on the dry south-facing spurs
f_tall = noise(240, 23); f_old = noise(200, 24); f_thin = noise(160, 25)
TS = 1.75                                                                           # one painted size: a grown oak is about 110 px across on the 5760 sheet
things = []                                                                         # (y_base, x, kind, size, seed)
cell = 78
for yy in range(-cell, H + cell, cell):
    for xx in range(-cell, W + cell, cell):
        x, y = xx + rng.uniform(0, cell), yy + rng.uniform(0, cell)
        if not (20 <= x < W - 20 and 30 <= y < H - 6) or rng.random() > dens[int(y), int(x)] * .9: continue
        u = rng.random(); xi, yi = int(x), int(y)
        if f_pine[yi, xi] > 1.05 and u < .85: kind = "pine%d" % (0 if rng.random() < .45 else 1 if rng.random() < .55 else 2)
        elif u < .025: kind = "snag" if rng.random() < .5 else "log"
        elif f_old[yi, xi] > .9 and u < .5: kind = "giant"
        elif f_tall[yi, xi] > .5 and u < .7: kind = "tall"
        elif f_thin[yi, xi] > .9 and u < .5: kind = "thin"
        else: kind = ["oak", "oak", "oak", "oak", "tall", "tall", "giant", "thin", "young"][int(rng.integers(0, 9))]
        things.append([y, x, kind, TS * rng.uniform(.82, 1.18), int(rng.integers(1, 1 << 30))])
RAD = {"oak": 34, "tall": 17, "giant": 46, "young": 12, "thin": 20, "snag": 8, "log": 26, "pine0": 14, "pine1": 23, "pine2": 10}
things.sort(key=lambda t: -RAD[t[2]] * t[3]); kept = []; grid = {}
for t in things:
    r = RAD[t[2]] * t[3]; gx_, gy_ = int(t[1] // 200), int(t[0] // 200); ok = True
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            for q in grid.get((gx_ + dx, gy_ + dy), []):
                rq = RAD[q[2]] * q[3]; close_ = .62 if (t[2].startswith("pine") and q[2].startswith("pine")) else 1.0      # pines stand shoulder to shoulder; hardwoods stand apart
                if abs(t[1] - q[1]) < (r + rq) * close_ * .80 and abs(t[0] - q[0]) < (r + rq) * close_ * .50: ok = False
    if ok: kept.append(t); grid.setdefault((gx_, gy_), []).append(t)
things = kept
# stones: boulders on the steep slopes on both sides; ledges on the top; none in the camp, none in neat rows
steep = soft(np.clip((slope_b - .12) / .12, 0, 1), 16) * (1 - topm) * (1 - roadc) * (1 - waterc) * np.exp(-(dcr / 230.0) ** 2)
r6 = np.random.default_rng(66); stones = []
for _ in range(900):
    x, y = r6.uniform(20, W - 20), r6.uniform(20, H - 20)
    if r6.random() < steep[int(y), int(x)] * .9:
        for k_ in range(int(r6.integers(1, 4))): xs, ys = x + r6.normal(0, 46), y + r6.normal(0, 34); stones.append([ys, xs, "boulder", r6.uniform(8, 18) * (1.5 if k_ == 0 and r6.random() < .3 else 1), int(r6.integers(1, 1 << 30))]) if 0 < xs < W and 0 < ys < H else None
campd = lambda p: np.hypot(*(p - (camp + AX * 150)))
ledges = []
for _ in range(1500):
    i = int(r6.integers(0, n_c)); p = crest[i] + AX * r6.normal(0, 70) + NN * r6.normal(0, (60 + 60 * i / n_c) * YD * .30)
    if 0 < p[0] < W and 0 < p[1] < H and plat[int(p[1]), int(p[0])] > .55 and campd(p) > 470 and all(np.hypot(*(p - q)) > 120 for q in ledges): ledges.append(p)
    if len(ledges) >= 30: break
for y, x, kind, sz, sd in sorted(stones, key=lambda t: t[0]): draw(boulder(x, y, sz, np.random.default_rng(sd)))
for p in ledges: draw(ledge(p[0], p[1], r6.uniform(46, 130), r6.uniform(10, 20), ridge_ang + r6.normal(0, .2), r6))
for y, x, kind, sz, sd in sorted(things, key=lambda t: t[0]):
    r_ = np.random.default_rng(sd); ops, _ = (t_pine(x, y, sz * 1.0, r_, int(kind[4])) if kind.startswith("pine") else KINDS[kind](x, y, sz, r_)); draw(ops)
# the wash and the line go onto the ground: fills shade it (so every tree sits in the ground's own colour and light), the ink is thin sepia
art = art * mult[..., None] + tintL * np.clip((1 - mult) * 3.2, 0, 1)[..., None]
ia = np.clip(cv2.GaussianBlur(inkA, (0, 0), .7) * .88, 0, 1)[..., None]; art = art * (1 - ia) + SEP[None, None] * ia

# ================================================================ 7. the camp on the broad north-east end: tents in loose groups, the wagons in a line along the north-east rim
img = Image.fromarray(np.clip(art, 0, 255).astype(np.uint8)).convert("RGBA"); r7 = np.random.default_rng(7)
ov = Image.new("RGBA", img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov); shl = Image.new("RGBA", img.size, (0, 0, 0, 0)); ds = ImageDraw.Draw(shl); SI = (50, 43, 24, 255)
trod = Image.new("L", img.size, 0); dt = ImageDraw.Draw(trod)
def tent(x, y, s, ang, tone, big=False):
    c, sn = math.cos(ang), math.sin(ang); R_ = lambda u, v: (x + u * c - v * sn, y + u * sn + v * c); w_ = s * (.66 if not big else .8)
    ds.polygon([R_(-s + 5, -w_ + 7), R_(s + 5, -w_ + 7), R_(s + 5, w_ + 7), R_(-s + 5, w_ + 7)], fill=(0, 0, 0, 90)); dt.ellipse([x - s * 2.2, y - s * 1.8, x + s * 2.2, y + s * 1.8], fill=150)
    lt = tuple(int(v * tone) for v in (226, 214, 184)); dk_ = tuple(int(v * tone) for v in (176, 162, 132))
    d.polygon([R_(-s, -w_), R_(s, -w_), R_(s, 0), R_(-s, 0)], fill=lt + (255,)); d.polygon([R_(-s, 0), R_(s, 0), R_(s, w_), R_(-s, w_)], fill=dk_ + (255,))
    d.line([R_(-s, -w_), R_(s, -w_), R_(s, w_), R_(-s, w_), R_(-s, -w_)], fill=SI, width=2); d.line([R_(-s, 0), R_(s, 0)], fill=SI, width=2)
    for u, v in ((-s, -w_), (s, -w_), (s, w_), (-s, w_)): d.line([R_(u, v), R_(u * 1.3, v * 1.45)], fill=(50, 43, 24, 150), width=1)      # guy lines
    if big: d.line([R_(-s * .5, -w_), R_(-s * .5, w_)], fill=(50, 43, 24, 130), width=1); d.line([R_(s * .5, -w_), R_(s * .5, w_)], fill=(50, 43, 24, 130), width=1)
def wagon(x, y, s, ang, covered):
    c, sn = math.cos(ang), math.sin(ang); R_ = lambda u, v: (x + u * c - v * sn, y + u * sn + v * c); w_ = s * .46
    ds.polygon([R_(-s + 4, -w_ + 6), R_(s + 4, -w_ + 6), R_(s + 4, w_ + 6), R_(-s + 4, w_ + 6)], fill=(0, 0, 0, 95)); dt.ellipse([x - s * 2, y - s * 1.6, x + s * 2, y + s * 1.6], fill=120)
    for u in (-s * .62, s * .62):                                                    # four wheels
        for v in (-w_ - 2.5, w_ + 2.5): d.line([R_(u - s * .26, v), R_(u + s * .26, v)], fill=SI, width=3)
    d.polygon([R_(-s, -w_), R_(s, -w_), R_(s, w_), R_(-s, w_)], fill=(112, 86, 54, 255), outline=SI)
    if covered:
        d.polygon([R_(-s * .86, -w_ * .96), R_(s * .62, -w_ * .96), R_(s * .62, w_ * .96), R_(-s * .86, w_ * .96)], fill=(206, 194, 164, 255)); d.polygon([R_(-s * .86, 0), R_(s * .62, 0), R_(s * .62, w_ * .96), R_(-s * .86, w_ * .96)], fill=(170, 158, 130, 255))
        for u in (-s * .5, -s * .13, s * .25): d.line([R_(u, -w_ * .96), R_(u, w_ * .96)], fill=(50, 43, 24, 120), width=1)
    else:
        for v in (-w_ * .5, 0, w_ * .5): d.line([R_(-s * .9, v), R_(s * .9, v)], fill=(60, 46, 28, 200), width=1)
    d.line([R_(s, 0), R_(s * 1.9, 0)], fill=SI, width=2)                              # the tongue
def fire(x, y):
    d.ellipse([x - 7, y - 5, x + 7, y + 5], fill=(40, 34, 28, 255))
    for a in np.linspace(0, 6.28, int(r7.integers(4, 7)), endpoint=False): d.ellipse([x + math.cos(a) * 9 - 3, y + math.sin(a) * 7 - 2, x + math.cos(a) * 9 + 3, y + math.sin(a) * 7 + 2], fill=(150, 144, 128, 255))
    dt.ellipse([x - 30, y - 24, x + 30, y + 24], fill=170)
# headquarters marquee near the camp point; five loose groups of small tents along the top toward the north-east end (the number of tents is not sourced)
tent(camp[0], camp[1], 21, ridge_ang + r7.normal(0, .06), 1.0, big=True)
for gi, (u0, v0, n_) in enumerate([(-250, -40, 6), (-120, 60, 7), (70, -75, 7), (190, 50, 8), (330, -30, 6), (-360, 40, 4)]):
    for k_ in range(n_):
        p = camp + AX * (u0 + (k_ % 4) * 44 + r7.normal(0, 9)) + NN * (v0 + (k_ // 4) * 46 + r7.normal(0, 9))
        if plat[int(p[1]), int(p[0])] > .5: tent(p[0], p[1], r7.uniform(10, 13), ridge_ang + r7.normal(0, .16) + (1.57 if r7.random() < .15 else 0), r7.uniform(.9, 1.04))
    fp = camp + AX * (u0 + 60) + NN * (v0 - 34 * np.sign(v0)); fire(fp[0], fp[1])
# seventeen wagons "along the north-eastern part of the mountain ... so as to form some slight appearance of protection" (Draper): a loose curved line round the north-east rim
nw = 17; arc_c = ne_end - AX * 210
for k_ in range(nw):
    a = -1.25 + 2.5 * k_ / (nw - 1) + r7.normal(0, .035); rad = (300 + 40 * math.cos(a * 1.3)) * r7.uniform(.95, 1.05); p = arc_c + AX * math.cos(a) * rad + NN * math.sin(a) * rad * .62
    wagon(p[0], p[1], r7.uniform(10.5, 12.5), ridge_ang + a + 1.57 + r7.normal(0, .2), k_ % 3 != 1)
tr = np.asarray(trod.filter(ImageFilter.GaussianBlur(26))).astype(np.float32) / 255
base_ = np.asarray(img.convert("RGB")).astype(np.float32); base_ = base_ * (1 - .22 * tr[..., None]) + np.float32([168, 154, 116])[None, None] * (.22 * tr[..., None])       # trodden ground
img = Image.fromarray(np.clip(base_, 0, 255).astype(np.uint8)).convert("RGBA"); img = Image.alpha_composite(img, shl.filter(ImageFilter.GaussianBlur(4))); img = Image.alpha_composite(img, ov)

# ================================================================ 8. no name and no scale is baked (the film's names are live labels that land on their word). They are written beside the map.
FD = f"{R}/research/style_tests/roads_towns/towns/fonts"; FONT = f"{FD}/eb-garamond-latin-600-normal.ttf"
out = f"{K}/build/battle_map{'_' + TAG if TAG else ''}.jpg"; img.convert("RGB").save(out, quality=93)
lab = Image.new("RGBA", img.size, (0, 0, 0, 0))
def carve(text, xy, size, angle=0, fill=(239, 227, 200, 255)):
    global lab
    f = ImageFont.truetype(FONT, size); L_ = Image.new("RGBA", lab.size, (0, 0, 0, 0)); ImageDraw.Draw(L_).text(xy, text, font=f, fill=fill, anchor="mm")
    if angle: L_ = L_.rotate(angle, center=xy, resample=Image.BICUBIC)
    a = L_.split()[3]; halo = a.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(5)); hl = Image.new("RGBA", lab.size, (28, 22, 14, 0)); hl.putalpha(halo.point(lambda v: min(255, int(v * 1.25))))
    lab = Image.alpha_composite(Image.alpha_composite(lab, hl), L_)
deg = -math.degrees(ridge_ang); CREAM = (239, 227, 200, 255); WATERC = (198, 218, 224, 255)
carve("Ferguson's camp", tuple(camp - NN * 255 + AX * 120), 84, deg, CREAM)
lb = max(streams.get("Long Branch", [rill]), key=len); i = int(len(lb) * .55); p0, p1 = lb[max(0, i - 40)], lb[min(len(lb) - 1, i + 40)]; a2 = -math.degrees(math.atan2(p1[1] - p0[1], p1[0] - p0[0])); nr = np.array([-(p1[1] - p0[1]), p1[0] - p0[0]]); nr = nr / np.hypot(*nr)
carve("Long Branch", tuple(lb[i] + nr * 74 * (1 if nr[1] < 0 else -1)), 84, a2 if abs(a2) < 90 else a2 + 180, WATERC)
carve("the spring", (spring[0] - 170, spring[1] + 56), 66, 0, WATERC)
rp = np.array(road_pts); j = int(len(rp) * .16); a3 = -math.degrees(math.atan2(rp[j + 30][1] - rp[j - 30][1], rp[j + 30][0] - rp[j - 30][0])); carve("the road", (rp[j][0] + 44, rp[j][1] - 70), 66, a3, CREAM)
dd = ImageDraw.Draw(lab); bx, by = W - 1160, H - 150; f2 = ImageFont.truetype(FONT, 56)
for i in range(4): dd.rectangle([bx + i * 50 * YD, by, bx + (i + 1) * 50 * YD, by + 16], fill=(239, 227, 200, 255) if i % 2 == 0 else (40, 32, 22, 255), outline=(28, 22, 14, 255), width=3)
for i, t_ in ((0, "0"), (2, "100"), (4, "200 yards")): dd.text((bx + i * 50 * YD, by + 58), t_, font=f2, fill=(239, 227, 200, 255), anchor="mm" if i < 4 else "lm", stroke_width=5, stroke_fill=(28, 22, 14, 255))
lab.save(f"{K}/build/battle_map_labels{'_' + TAG if TAG else ''}.png")
from collections import Counter
cnt = Counter(t[2] for t in things)
json.dump({"size": [W, H], "window_kmridge_map_px": list(WIN), "print_px_per_map_px": S, "metres_per_print_px": MPP, "kinds": dict(cnt), "boulders": len(stones), "ledges": len(ledges), "wagons": 17}, open(f"{K}/build/battle_map.json", "w"), indent=1)
print("painted ->", out, dict(cnt), "boulders", len(stones), "ledges", len(ledges))
