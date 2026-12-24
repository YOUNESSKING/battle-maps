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
col0 = patch.reshape(-1, 3).mean(0); patch = cv2.medianBlur(patch.astype(np.uint8), 5).astype(np.float32); gr0 = patch - cv2.GaussianBlur(patch, (0, 0), 18)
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
grain = canvas / np.sqrt(wsum + 1e-4) * 1.15; _gs = grain.std(); grain = cv2.GaussianBlur(np.clip(grain, -1.6 * _gs, 1.6 * _gs), (0, 0), .8)      # the print's soft grain without its specks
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
_tt = ((_xx - _c0[0]) * _ax[0] + (_yy - _c0[1]) * _ax[1]) / np.hypot(*(_c1 - _c0)); _along = np.clip(np.minimum(_tt, 1 - _tt) * 5 + .15, 0, 1)      # the flank shade belongs to the two long sides, not to a ring round the ends
rel = rel + .11 * cv2.GaussianBlur(flank * _along * np.where(side > 0, -1.0, .75), (0, 0), 30)
# the top is a fairly level plateau, 60 yards wide at the south-west end and 120 at the north-east (NPS): lit flat across its sourced width; the shade starts at its rim
n_c = len(_cr); cm = np.zeros((H, W), np.uint8)
for i in range(n_c - 1): cv2.line(cm, tuple(_cr[i].astype(int)), tuple(_cr[i + 1].astype(int)), 255, int((60 + 60 * i / (n_c - 2)) * YD * .92))
plat = np.clip(soft(cm / 255.0, 22) * 1.25, 0, 1); rel = rel * (1 - plat) + .07 * plat
rel = rel * (.42 + .58 * np.exp(-(dcr / 280.0) ** 2))                               # the battle ridge carries the strongest light and shade on the sheet
lit, dk = np.clip(rel, 0, None), np.clip(-rel, 0, None)
art = art * (1 + .50 * lit - .46 * dk)[..., None] + np.float32([13, 14, 6])[None, None] * lit[..., None]
# ravines: where the surface is cut below its surroundings (true gullies of the ridge's flanks), as a darker crease
cut = e_m - cv2.GaussianBlur(e_m, (0, 0), 7.0); rav = np.clip((-cut - .22) / .55, 0, 1) * (1 - np.clip(modf * 3, 0, 1)); rav = up(cv2.GaussianBlur(rav, (0, 0), 1.0)); rav = np.clip(rav, 0, 1)
art = art * (1 - .16 * rav)[..., None]


# ================================================================ 3. the ground's own colours: forest floor under the woods (leaf litter, bare earth), the bare stony top
crest = _cr; AX = np.array([0.8631, -0.5050]); NN = np.array([-0.5050, -0.8631]); ridge_ang = math.atan2(AX[1], AX[0])     # the film's own axis: along the ridge to the NE, across it to the NW
bare = plat * (0.90 + 0.10 * np.clip(noise(46, 5) * .6 + .5, 0, 1))
floor_ = (1 - np.clip(bare * 1.6, 0, 1))                                             # everything off the top is wood floor: the home map's green-olive, a little quieter
art = art * (1 - .55 * floor_[..., None]) + (art * np.float32([.97, .985, .90])[None, None] + np.float32([-2, 1, -3])[None, None]) * (.55 * floor_[..., None])
stone = np.float32([164, 156, 126]); patch_ = np.clip(noise(26, 61) * .8 + noise(9, 62) * .5 - .15, 0, 1)                   # thin soil: stone shows through in patches, no scattered pebbles
art = art * (1 - .36 * bare[..., None]) + (stone[None, None] * (1 + .9 * rel)[..., None] + grain * 1.1) * (.36 * bare[..., None])
art = art + np.float32([16, 15, 13])[None, None] * (bare * patch_ * .55)[..., None]
_gy, _gx = np.gradient(plat); rimNW = np.clip(-(_gx * NN[0] + _gy * NN[1]) * 42, 0, 1) * np.clip(noise(70, 63) * .5 + .8, .3, 1.2)       # the north-west rim of the top: a slightly darker, greener lip, so the top keeps its sourced width
art = art * (1 - .13 * rimNW[..., None]) + np.float32([-3, 2, -2])[None, None] * rimNW[..., None]

# ================================================================ 4. water: Long Branch and Stonehouse Branch (NHD), the spring on the north-west slope and its rill
OX, OY = 4594501, 6636551
def ll2map(lat, lon):
    n = 256 * 2 ** 16; x = (lon + 180) / 360 * n; y = (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n; return (x - OX, y - OY)
def smooth1(v, sig):
    return cv2.GaussianBlur(np.asarray(v, np.float32).reshape(-1, 1), (1, 0), sig, sigmaY=sig)[:, 0]
def resample(pts, step=6.0):
    p = np.array(chaikin([tuple(q) for q in pts], 3), np.float32); d_ = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; t = np.arange(0, d_[-1], step)
    return np.stack([np.interp(t, d_, p[:, 0]), np.interp(t, d_, p[:, 1])], 1).astype(np.float32)
def wander(pts, amp, seed, step=6.0, sig=9):
    """small irregular bends of its own along a traced line (the trace stays within `amp` px); evenly resampled"""
    p = resample(pts, step); r_ = np.random.default_rng(seed); n = len(p); t = np.gradient(p, axis=0); nr = np.stack([-t[:, 1], t[:, 0]], 1); nr /= (np.hypot(nr[:, 0], nr[:, 1])[:, None] + 1e-6)
    off = smooth1(r_.standard_normal(n), sig) + .5 * smooth1(r_.standard_normal(n), sig * 3.5); off = off / (np.abs(off).max() + 1e-6) * amp
    off *= np.clip(np.minimum(np.arange(n), n - 1 - np.arange(n)) / 14.0, 0, 1); return p + nr * off[:, None], nr
RV = json.load(open(f"{T}/kit/data/rivers_kmridge.json")); streams = {}; water = np.zeros((H, W), np.uint8)
def stream(pts, w0, w1, seed, amp=10, head=True):
    """a brook as a filled shape: each bank has its own small ins and outs, pools and narrows; a head thins to a thread"""
    p, nr = wander(pts, amp, seed); n = len(p); r_ = np.random.default_rng(seed + 1000); u = np.linspace(0, 1, n)
    nz_ = lambda sg: (lambda v: v / (v.std() + 1e-6))(smooth1(r_.standard_normal(n), sg))
    w = (w0 + (w1 - w0) * u) * (1 + .26 * nz_(6) + .30 * nz_(26)); w = np.clip(w, .38 * w0, 1.9 * w1)                 # pools and narrows
    if head: w *= np.clip(.04 + (np.arange(n) * 6.0 / (520.0 if head is True else head)) ** .8, 0, 1)                # the first 170 yards are a thread that grows
    jl = nz_(2.5) * 2.6; jr = nz_(2.5) * 2.6
    L_ = p + nr * (w / 2 + np.clip(jl, -w / 4, w / 3))[:, None]; R_ = p - nr * (w / 2 + np.clip(jr, -w / 4, w / 3))[:, None]
    cv2.fillPoly(water, [np.concatenate([L_, R_[::-1]]).astype(np.int32)], 255, cv2.LINE_AA); return p
def inwin(q, m=160): return -m < q[0] < W + m and -m < q[1] < H + m
lines = []
for nm, v in RV.items():
    for ln in v: lines.append([nm, [P(ll2map(*q)) for q in ln]])
merged = []                                                                          # the survey's pieces of one brook are joined end to end before they are drawn (no seam, no knob at a join)
for nm, p in lines:
    for m_ in merged:
        if m_[0] == nm and np.hypot(m_[1][-1][0] - p[0][0], m_[1][-1][1] - p[0][1]) < 8: m_[1] += p[1:]; break
    else: merged.append([nm, list(p)])
for k_, (nm, p) in enumerate(merged):
    q = [c for c in p if inwin(c, 700)]
    if len(q) < 2: continue
    head = 0 < p[0][0] < W and 0 < p[0][1] < H
    streams.setdefault(nm, []).append(stream(q, 13 if head else 19, 27, 40 + k_, 11, head))
spring = np.array(P(G["points"]["spring"]))
rill_tr = [P(q) for q in G["spring_rill"]]; _e = np.array(rill_tr[-1]); _d = np.array(rill_tr[-1]) - np.array(rill_tr[-2]); _d /= np.hypot(*_d)
rill_tr = rill_tr[:-1] + [tuple(_e - _d * 8 + np.array([10, -4])), tuple(_e + np.array([34, -22]))]            # it turns downstream as it falls in, as a brook does
rill = stream(rill_tr, 3.6, 8.0, 77, 9, 150.0)
th_ = np.linspace(0, 6.283, 30, endpoint=False); pr = np.random.default_rng(78); rr = 1 + smooth1(np.r_[pr.standard_normal(30)], 2) * .5
pool = np.stack([spring[0] + 2 + np.cos(th_) * 12 * rr, spring[1] + 1 + np.sin(th_) * 7 * rr], 1); cv2.fillPoly(water, [pool.astype(np.int32)], 255, cv2.LINE_AA)       # the spring: a small pool where the water rises
# the ford: where the road meets the branch the banks open, the water spreads thin and pale
road_tr = [P(q) for q in G["road"]]; road_pts, road_nr = wander(road_tr, 7, 91, 6.0, 12)
lbm = np.zeros((H, W), np.uint8)
for p in streams.get("Long Branch", []): cv2.polylines(lbm, [p.astype(np.int32)], False, 255, 9)
fi = [i for i, q in enumerate(road_pts) if 0 <= q[0] < W and 0 <= q[1] < H and lbm[int(q[1]), int(q[0])] > 0]
ford = road_pts[fi[len(fi) // 2]] if fi else None; fordz = np.zeros((H, W), np.float32)
if ford is not None:
    th2 = np.linspace(0, 6.283, 26, endpoint=False); rr2 = 1 + smooth1(pr.standard_normal(26), 2) * .45
    _fa = math.atan2(road_nr[fi[len(fi) // 2]][1], road_nr[fi[len(fi) // 2]][0]); _ex, _ey = 58 * rr2 * np.cos(th2), 24 * rr2 * np.sin(th2)
    cv2.fillPoly(water, [np.stack([ford[0] + _ex * math.cos(_fa) - _ey * math.sin(_fa), ford[1] + _ex * math.sin(_fa) + _ey * math.cos(_fa)], 1).astype(np.int32)], 255, cv2.LINE_AA)
    fz = np.zeros((H, W), np.uint8); cv2.ellipse(fz, (int(ford[0]), int(ford[1])), (70, 40), math.degrees(_fa), 0, 360, 255, -1); fordz = soft(fz / 255.0, 20)
water = cv2.GaussianBlur(water, (0, 0), 1.6); water = ((water > 118) * 255).astype(np.uint8)                                       # one clean shape: no seam where pieces meet
wm = soft(water / 255.0, 1.2); out_ = soft(cv2.dilate(water, np.ones((9, 9), np.uint8)) / 255.0, 1.8); inner = soft(cv2.erode(water, np.ones((9, 9), np.uint8)) / 255.0, 2.0)
# the bed lies in a small cut: the bank on the light side throws a shade on the water, the far bank catches light; the cut itself is a soft darker trough
trough = np.clip(soft(cv2.dilate(water, np.ones((45, 45), np.uint8)) / 255.0, 16), 0, 1) * (1 - .8 * fordz); art = art * (1 - .13 * trough[..., None])
sh_nw = np.clip(np.roll(np.roll(out_, 5, 0), 5, 1) - np.roll(np.roll(out_, -3, 0), -3, 1), -1, 1)                                   # > 0 on the south-east side of an edge
_sz = np.zeros((H, W), np.uint8); cv2.circle(_sz, (int(spring[0]), int(spring[1])), 30, 255, -1); bankv = np.clip(noise(22, 71) * .65 + .62, .0, 1.3) * (1 - .9 * fordz) * (1 - .7 * soft(_sz / 255.0, 8))
edge = np.clip(out_ - wm, 0, 1) * bankv; art = art * (1 - edge[..., None] * .58)
wc = np.float32([92, 124, 136])[None, None] * (1 + .05 * n3 + .04 * noise(14, 72))[..., None]
shal = np.float32([128, 142, 132])[None, None]                                       # shallows over stones
wcol = wc * (1 - .62 * fordz[..., None]) + shal * (.62 * fordz[..., None])
art = art * (1 - wm[..., None]) + wcol * wm[..., None]
art = art + np.float32([22, 24, 22])[None, None] * (inner * np.clip(noise(22, 73) * .5 + .6, 0, 1))[..., None] * .5                # light on the middle of the water, broken
art = art * (1 - (wm * np.clip(sh_nw, 0, 1) * .9 * (1 - fordz))[..., None] * .30)                                                 # the near bank's shade lies on the water
dz = np.zeros((H, W), np.uint8); cv2.ellipse(dz, (int(spring[0]) + 2, int(spring[1]) + 4), (52, 30), 8, 0, 360, 255, -1)
dm = soft(dz / 255.0, 11) * (1 - wm); art = art * (1 - .26 * dm[..., None]) + np.float32([-3, 3, 4])[None, None] * dm[..., None]        # damp ground round the spring

for dx_, dy_, rs_ in ((-15, -5, 5), (13, -7, 4), (17, 4, 6), (-9, 8, 4)):                    # a few half-buried stones where the water rises (no ring, no wall)
    cv2.ellipse(art, (int(spring[0] + dx_ + 1), int(spring[1] + dy_ + 2)), (rs_ + 1, int(rs_ * .7)), 20 * dx_ % 180, 0, 360, (62, 60, 44), -1, cv2.LINE_AA); cv2.ellipse(art, (int(spring[0] + dx_), int(spring[1] + dy_)), (rs_, int(rs_ * .62)), 20 * dx_ % 180, 0, 360, (138 + dx_ % 9, 134, 114), -1, cv2.LINE_AA)

# ================================================================ 5. the road: a dirt trace with two pressed ruts and a grown-over middle (the home map's rut-road recipe, narrower and rougher); it leaves the sheet at both ends
RW = 36.0; r5 = np.random.default_rng(5); nR = len(road_pts)
wv = 1 + .30 * smooth1(r5.standard_normal(nR), 9) * 3 + .10 * smooth1(r5.standard_normal(nR), 2.5) * 2; wv = np.clip(wv, .7, 1.45)
eL = RW * wv / 2 + smooth1(r5.standard_normal(nR), 3) * 9; eR = RW * wv / 2 + smooth1(r5.standard_normal(nR), 3) * 9                 # the two edges wear unevenly
road = np.zeros((H, W), np.uint8); cv2.fillPoly(road, [np.concatenate([road_pts + road_nr * eL[:, None], (road_pts - road_nr * eR[:, None])[::-1]]).astype(np.int32)], 255, cv2.LINE_AA)
rut1 = np.zeros((H, W), np.uint8); rut2 = np.zeros((H, W), np.uint8)
o1 = RW * .25 + smooth1(r5.standard_normal(nR), 6) * 7; o2 = RW * .25 + smooth1(r5.standard_normal(nR), 6) * 7
w1_ = 5.5 + smooth1(r5.standard_normal(nR), 5) * 6; w2_ = 5.5 + smooth1(r5.standard_normal(nR), 5) * 6
g1 = smooth1(r5.standard_normal(nR), 8) * 3 > -.55; g2 = smooth1(r5.standard_normal(nR), 8) * 3 > -.55                                # a rut fades where the ground is hard
for i in range(nR - 1):
    for m_, o_, w_, g_, sg in ((rut1, o1, w1_, g1, 1), (rut2, o2, w2_, g2, -1)):
        if g_[i]: cv2.line(m_, tuple((road_pts[i] + sg * road_nr[i] * o_[i]).astype(int)), tuple((road_pts[i + 1] + sg * road_nr[i + 1] * o_[i + 1]).astype(int)), 255, max(2, int(round(np.clip(w_[i], 3, 9)))), cv2.LINE_AA)
rb = soft(road / 255.0, 2.0); ruts = np.clip(soft(np.maximum(rut1, rut2) / 255.0, 1.5), 0, 1)
redge = np.clip(soft((cv2.dilate(road, np.ones((7, 7), np.uint8)).astype(np.float32) - road) / 255.0, 1.8), 0, 1) * np.clip(noise(26, 12) * .6 + .6, 0, 1.2)
nz = np.clip(noise(40, 9) * .3 + .5, 0, 1); fine = noise(7, 10); wet = wm; dry = 1 - wet * (1 - .0)
grassmid = rb * (1 - np.clip(soft(cv2.dilate(np.maximum(rut1, rut2), np.ones((9, 9), np.uint8)) / 255.0, 3), 0, 1)) * np.clip(noise(34, 13) * .7 + .55, 0, 1)      # grass keeps the middle and the verges where no wheel runs
ab = (rb * dry * (0.66 + 0.20 * nz) * (1 - .62 * grassmid))[..., None]; art = art * (1 - ab) + (np.float32([166, 150, 106]) * (1 + .5 * rel)[..., None] + fine[..., None] * 7 + grain * .6) * ab
ar = (ruts * (1 - .40 * wet) * (0.62 + 0.30 * nz))[..., None]; art = art * (1 - ar) + np.float32([84, 68, 42]) * ar                   # the ruts go down into the ford
ae = (redge * dry * .34)[..., None]; art = art * (1 - ae) + np.float32([54, 45, 27]) * ae
if ford is not None:
    churn = np.clip(soft(cv2.dilate(water, np.ones((41, 41), np.uint8)) / 255.0, 10) * rb * fordz * 1.6 - wm, 0, 1); art = art * (1 - .40 * churn[..., None]) + np.float32([92, 76, 50])[None, None] * (.40 * churn[..., None])
    for _ in range(16):                                                              # stones of the bed show in the shallows, each its own size
        a_, d_ = r5.uniform(0, 6.28), r5.uniform(0, 44); sx, sy = int(ford[0] + math.cos(a_) * d_), int(ford[1] + math.sin(a_) * d_ * .7)
        if water[sy, sx]:
            c_ = (np.float32([170, 168, 150]) * r5.uniform(.8, 1.06)).tolist(); ax_ = (int(r5.uniform(3, 8)), int(r5.uniform(2, 5))); an = float(r5.uniform(0, 180))
            cv2.ellipse(art, (sx + 1, sy + 2), ax_, an, 0, 360, (70, 86, 92), -1, cv2.LINE_AA); cv2.ellipse(art, (sx, sy), ax_, an, 0, 360, c_, -1, cv2.LINE_AA)

# ================================================================ 6. trees and stones in the home map's hand (dark lumpy crowns gathered in masses, A-frame pines, sepia pen line, short ground strokes), painted opaque
TL = np.zeros((H, W, 3), np.float32); TA = np.zeros((H, W), np.float32); GS = np.ones((H, W), np.float32); SEP = np.float32([44, 37, 21])
def pen(m, pts, w, r_, gaps=.10):
    """a pen line: the pressure swells and thins along it, and now and then the pen lifts"""
    pts = np.asarray(pts, np.float32); n = len(pts)
    if n < 2: return
    if n < 6: cv2.polylines(m, [pts.astype(np.int32)], False, 255, max(1, int(round(w))), cv2.LINE_AA); return
    ph = r_.uniform(0, 6.28); f1 = r_.uniform(.25, .6); lift = int(r_.integers(0, n)) if r_.random() < gaps * 4 else -99; ll_ = int(r_.integers(1, 4))
    for i in range(n - 1):
        if lift <= i < lift + ll_: continue
        ww = w * (.62 + .46 * (.5 + .5 * math.sin(i * f1 + ph)) + .2 * math.sin(i * 1.7 + ph * 2)) * min(1.0, .45 + .55 * min(i, n - 2 - i) / 2.0)
        cv2.line(m, tuple(pts[i].astype(int)), tuple(pts[i + 1].astype(int)), 255, max(1, int(round(ww))), cv2.LINE_AA)
def draw(ops, r_):
    """one thing, painted on top of what stands behind it. ('fill', pts, rgb) opaque paint; ('shade', pts, k) darkens the paint under it;
    ('line', pts, width[, strength, gaps]) pen; ('ground', pts, k, width) a short shade stroke on the ground"""
    allp = np.concatenate([np.asarray(o[1], np.float32).reshape(-1, 2) for o in ops]); x0, y0 = np.floor(allp.min(0)).astype(int) - 10; x1, y1 = np.ceil(allp.max(0)).astype(int) + 10
    x0, y0, x1, y1 = max(0, x0), max(0, y0), min(W, x1), min(H, y1)
    if x1 - x0 < 2 or y1 - y0 < 2: return
    L_ = TL[y0:y1, x0:x1]; A_ = TA[y0:y1, x0:x1]; G_ = GS[y0:y1, x0:x1]; off = np.float32([x0, y0])
    for o in ops:
        m = np.zeros((y1 - y0, x1 - x0), np.uint8); pts = (np.asarray(o[1], np.float32).reshape(-1, 2) - off)
        if o[0] == "fill":
            cv2.fillPoly(m, [pts.astype(np.int32)], 255, cv2.LINE_AA); a = (m.astype(np.float32) / 255)[..., None]; L_[:] = L_ * (1 - a) + np.float32(o[2]) * a; A_[:] = np.maximum(A_, a[..., 0])
        elif o[0] == "shade":
            cv2.fillPoly(m, [pts.astype(np.int32)], 255, cv2.LINE_AA); a = cv2.GaussianBlur(m, (0, 0), 1.2).astype(np.float32) / 255; L_[:] = L_ * (1 - a * (1 - o[2]))[..., None]
        elif o[0] == "ground":
            cv2.polylines(m, [pts.astype(np.int32)], False, 255, int(o[3]), cv2.LINE_AA); a = m.astype(np.float32) / 255; G_[:] = np.minimum(G_, 1 - a * (1 - o[2]))
        else:
            pen(m, pts, o[2], r_, o[4] if len(o) > 4 else .10); a = (m.astype(np.float32) / 255 * (o[3] if len(o) > 3 else 1.0))[..., None]; L_[:] = L_ * (1 - a) + SEP * a; A_[:] = np.maximum(A_, a[..., 0])
GREENS = [(86, 90, 50), (78, 86, 50), (92, 94, 52), (74, 82, 52), (88, 86, 48), (82, 92, 56), (94, 90, 48), (70, 80, 48)]
TURNS = [(150, 120, 52), (140, 88, 44), (162, 138, 60), (128, 102, 48), (150, 104, 46)]                                           # 7 October: a few crowns have turned
def tone(r_, turned=None):
    c = np.float32(TURNS[int(r_.integers(0, 5))] if (turned if turned is not None else r_.random() < .09) else GREENS[int(r_.integers(0, 8))]); return c * r_.uniform(.93, 1.07)
def lobe(cx_, cy_, r, r_, sq=.86):
    """one mass of leaves: a closed lumpy outline, its own number and depth of lumps, never round"""
    k = int(r_.integers(4, 8)); ph = r_.uniform(0, 6.28); dep = r_.uniform(.10, .24); n = 34; t = np.linspace(0, 6.283, n, endpoint=False)
    rad = r * (1 - dep * .4 + dep * np.abs(np.sin(k * t / 2 + ph)) + smooth1(r_.standard_normal(n), 1.6) * .16) * (1 + r_.uniform(-.14, .14) * np.cos(t - r_.uniform(0, 6.28)))
    return np.stack([cx_ + np.cos(t) * rad, cy_ + np.sin(t) * rad * sq], 1).astype(np.float32)
def paint_lobe(ops, cx_, cy_, r, r_, col, lw, arcs=True, sq=.86):
    a = lobe(cx_, cy_, r, r_, sq); c2 = np.float32(col) * r_.uniform(.94, 1.06); ops.append(("fill", a, c2))
    ang = np.arctan2(a[:, 1] - cy_, a[:, 0] - cx_); k = (ang > -.9) & (ang < 2.3); idx = np.nonzero(k)[0]                             # the side away from the light
    if len(idx) > 4:
        idx = idx[np.argsort(ang[idx])]; o_ = a[idx]; d_ = r_.uniform(.30, .52); inn = np.float32([cx_ - r * .12, cy_ - r * .12]) + (o_ - [cx_, cy_]) * (1 - d_); ops.append(("shade", np.concatenate([o_, inn[::-1]]), r_.uniform(.70, .80)))
    ops.append(("line", np.concatenate([a, a[:2]]), lw, 1.0, .16))
    if arcs:
        for _ in range(int(r_.integers(0, 3))):                                      # a leaf-mass mark or two inside, each its own
            a0 = r_.uniform(2.6, 5.4); d_ = r_.uniform(.25, .62); L_ = r_.uniform(.5, 1.2); tt = np.linspace(a0, a0 + L_, 7); rr_ = r * d_
            ops.append(("line", np.stack([cx_ + np.cos(tt) * rr_ + r_.normal(0, .6, 7), cy_ + np.sin(tt) * rr_ * sq + r_.normal(0, .6, 7)], 1), lw * .62, .85, 0))
def ground_strokes(ops, x, y, wdt, r_):
    """the home map's ground shade: a few short uneven strokes beside the foot, different on every tree"""
    for k_ in range(int(r_.integers(2, 5))):
        x0 = x + wdt * r_.uniform(-.25, .35); L_ = wdt * r_.uniform(.35, 1.1); yy = y + 2 + k_ * r_.uniform(4, 7) + r_.normal(0, 1.2)
        n = 6; xs = np.linspace(x0, x0 + L_, n); ops.append(("ground", np.stack([xs, yy + r_.normal(0, .9, n)], 1), r_.uniform(.72, .84), int(r_.integers(2, 5))))
def trunk(ops, x, y, top, wdt, r_):
    lean = r_.normal(0, .18) * (y - top); mx = x + lean * .5 + r_.normal(0, 1.5); p = [(x, y + 2), (mx, (y + top) / 2), (x + lean, top)]
    ops.append(("line", np.float32(chaikin(p, 2)), wdt, 1.0, 0))
    if r_.random() < .35: ops.append(("line", [(x, y + 2), (x - r_.uniform(4, 9), y + r_.uniform(3, 6))], wdt * .6, 1.0, 0))            # a root flare, sometimes
def crown_mass(ops, cx_, cy_, rx, ry, n, r_, col, lw, rl=(.36, .52)):
    """a crown built of several leaf masses, the back ones first; no two crowns share an arrangement"""
    L = []
    for k_ in range(n):
        a = r_.uniform(0, 6.28); d_ = math.sqrt(r_.random()) * .72; L.append((cx_ + math.cos(a) * rx * d_, cy_ + math.sin(a) * ry * d_, rx * r_.uniform(*rl)))
    for lx, ly, lr in sorted(L, key=lambda q: q[1]): paint_lobe(ops, lx, ly, lr, r_, col, lw)
def t_oak(x, y, s, r_):
    rx = s * r_.uniform(30, 46); ry = rx * r_.uniform(.55, .78); cy_ = y - ry * r_.uniform(.95, 1.25); col = tone(r_); ops = []; ground_strokes(ops, x, y, rx * 1.5, r_)
    if r_.random() < .40: trunk(ops, x + r_.normal(0, rx * .12), y, cy_ + ry * .3, s * r_.uniform(3.4, 5.0), r_)
    form = r_.random()
    if form < .07: paint_lobe(ops, x, cy_, rx * .8, r_, col, s * 2.6, True, r_.uniform(.7, .9))                                    # one full head
    elif form < .30: crown_mass(ops, x + r_.normal(0, rx * .2), cy_, rx * 1.1, ry * .55, int(r_.integers(3, 5)), r_, col, s * 2.4)      # flat and spreading
    else: crown_mass(ops, x, cy_, rx, ry, int(r_.integers(4, 9)), r_, col, s * 2.4)
    return ops
def t_tall(x, y, s, r_):
    hgt = s * r_.uniform(78, 118); wd_ = s * r_.uniform(19, 28); col = tone(r_); ops = []; ground_strokes(ops, x, y, wd_ * 2.0, r_); n = int(r_.integers(2, 5)); lean = r_.normal(0, .07) * hgt
    if r_.random() < .65: trunk(ops, x, y, y - hgt * .35, s * r_.uniform(3.0, 4.4), r_)
    L = []
    for k_ in range(n):
        u = (k_ + r_.uniform(.2, .8)) / n; L.append((x + lean * u + r_.normal(0, wd_ * .45), y - hgt * (.34 + .52 * u), wd_ * (1.25 - .40 * u) * r_.uniform(.85, 1.2)))
    for lx, ly, lr in sorted(L, key=lambda q: -q[1] if r_.random() < .0 else q[1]): paint_lobe(ops, lx, ly, lr, r_, col, s * 2.2, True, r_.uniform(1.0, 1.35))
    return ops
def t_giant(x, y, s, r_):
    rx = s * r_.uniform(62, 84); ry = rx * r_.uniform(.6, .75); cy_ = y - ry * 1.15; col = tone(r_, False) * .96; ops = []; ground_strokes(ops, x, y, rx * 1.5, r_); ground_strokes(ops, x + rx * .3, y + 6, rx, r_)
    tw = s * r_.uniform(5, 7); ops += [("fill", [(x - tw, y + 3), (x - tw * .7, cy_ + ry * .4), (x + tw * .7, cy_ + ry * .4), (x + tw, y + 3)], (78, 66, 44))]
    ops += [("line", [(x - tw, y + 3), (x - tw * .7, cy_ + ry * .4)], s * 2.4, 1, 0), ("line", [(x + tw, y + 3), (x + tw * .7, cy_ + ry * .4)], s * 2.8, 1, 0)]
    if r_.random() < .6: ops.append(("line", [(x + tw * .5, cy_ + ry * .6), (x + rx * r_.uniform(.4, .7), cy_ + ry * r_.uniform(.1, .4))], s * 2.6, 1, 0))      # a great limb shows under the leaves
    crown_mass(ops, x, cy_, rx, ry, int(r_.integers(9, 15)), r_, col, s * 2.6, (.26, .40)); return ops
def t_young(x, y, s, r_):
    hgt = s * r_.uniform(34, 52); col = tone(r_) * 1.06; ops = []; ground_strokes(ops, x, y, s * 26, r_); lean = r_.normal(0, .12) * hgt
    ops.append(("line", np.float32(chaikin([(x, y + 2), (x + lean * .4 + r_.normal(0, 2), y - hgt * .45), (x + lean, y - hgt * .8)], 2)), s * 2.2, 1, 0))
    n = int(r_.integers(1, 4)); r0 = s * r_.uniform(11, 16)
    for k_ in range(n): paint_lobe(ops, x + lean * (.7 + .3 * k_ / max(1, n - 1)) + r_.normal(0, r0 * .5), y - hgt * (.62 + .3 * (k_ + r_.random()) / n), r0 * r_.uniform(.75, 1.15), r_, col, s * 1.9, False, r_.uniform(.8, 1.2))
    return ops
def t_thin(x, y, s, r_):
    """a half-bare crown: the limbs show, a few leaf masses still on (some leaves were down by 7 October)"""
    hgt = s * r_.uniform(60, 92); ops = []; ground_strokes(ops, x, y, hgt * .5, r_); lean = r_.normal(0, .08) * hgt; col = tone(r_, r_.random() < .6)
    ops.append(("line", np.float32(chaikin([(x, y + 2), (x + lean * .4, y - hgt * .5), (x + lean, y - hgt * .9)], 2)), s * 3.2, 1, 0))
    for k_ in range(int(r_.integers(3, 7))):
        u = r_.uniform(.38, .86); b0 = (x + lean * u, y - hgt * u); sg = -1 if r_.random() < .5 else 1; L_ = hgt * r_.uniform(.18, .42) * (1.15 - u); b1 = (b0[0] + sg * L_, b0[1] - L_ * r_.uniform(.3, 1.0))
        ops.append(("line", np.float32(chaikin([b0, ((b0[0] + b1[0]) / 2 + r_.normal(0, 2), (b0[1] + b1[1]) / 2 + r_.uniform(0, 5)), b1], 2)), s * r_.uniform(1.5, 2.3), .95, 0))
        if r_.random() < .62: paint_lobe(ops, b1[0] + r_.normal(0, 2), b1[1] - 2, s * r_.uniform(8, 14), r_, col, s * 1.7, False, r_.uniform(.7, 1.0))
    return ops
def t_snag(x, y, s, r_):
    hgt = s * r_.uniform(40, 66); ops = []; ground_strokes(ops, x, y, hgt * .35, r_); lean = r_.normal(0, .12) * hgt; top = (x + lean, y - hgt)
    ops.append(("line", np.float32(chaikin([(x, y + 2), (x + lean * .3 + r_.normal(0, 2), y - hgt * .5), top], 2)), s * r_.uniform(3.2, 4.6), 1, 0))
    for k_ in range(int(r_.integers(1, 4))):
        u = r_.uniform(.45, .95); sg = -1 if r_.random() < .5 else 1; L_ = hgt * r_.uniform(.12, .3); ops.append(("line", [(x + lean * u, y - hgt * u), (x + lean * u + sg * L_, y - hgt * u - L_ * r_.uniform(.4, 1.1))], s * 1.8, .95, 0))
    return ops
def t_log(x, y, s, r_):
    """a fallen trunk: tapering, a little bent, a broken root end, a stub of a limb"""
    L_ = s * r_.uniform(46, 84); a = r_.uniform(-.7, .7) + (3.14 if r_.random() < .5 else 0); n = 7; us = np.linspace(-.5, .5, n); bend = r_.normal(0, .06) * L_; w0 = s * r_.uniform(4.5, 6.5)
    c, sn = math.cos(a), math.sin(a); mid_ = [(x + u * L_ * c - (bend * (1 - (2 * u) ** 2)) * sn, y + (u * L_ * sn + bend * (1 - (2 * u) ** 2) * c) * .8) for u in us]; wd_ = [w0 * (1.0 - .5 * (u + .5)) + r_.normal(0, .4) for u in us]
    up_ = [(q[0], q[1] - w) for q, w in zip(mid_, wd_)]; dn = [(q[0], q[1] + w) for q, w in zip(mid_, wd_)]; col = np.float32([112, 96, 66]) * r_.uniform(.9, 1.08)
    ops = [("ground", np.float32([(q[0] + 3, q[1] + 4) for q in dn]), .78, 5), ("fill", up_ + dn[::-1], col), ("shade", mid_ + dn[::-1], .78), ("line", up_, s * 1.8, 1, .1), ("line", dn, s * 2.2, 1, .1)]
    e0 = mid_[0]; ops += [("line", [(e0[0] + r_.normal(0, 3), e0[1] - w0 * 1.7), e0, (e0[0] + r_.normal(0, 3), e0[1] + w0 * 1.6)], s * 2.0, 1, 0), ("line", [e0, (e0[0] - c * 7 + r_.normal(0, 2), e0[1] - sn * 5 + r_.normal(0, 3))], s * 1.6, 1, 0)]
    q = mid_[int(r_.integers(2, 5))]; ops.append(("line", [q, (q[0] + r_.normal(0, 5), q[1] - w0 * r_.uniform(2, 3.4))], s * 1.7, 1, 0)); return ops
PINE_L = [(96, 104, 68), (88, 100, 70), (102, 106, 66), (84, 96, 66)]
def t_pine(x, y, s, r_, form):
    """the home map's A-frame pine (lit left half, dark right half, the stem as a centre line), in forms of its own:
    0 plain A-frame, 1 boughs in steps, 2 a young one, 3 an old shortleaf: a long bare stem and a ragged head, 4 two stems from one foot"""
    ops = []; cl = np.float32(PINE_L[int(r_.integers(0, 4))]) * r_.uniform(.94, 1.06); cd = cl * r_.uniform(.58, .68)
    def aframe(x, y, h, w, tiers, lw, y_top=None):
        lean = r_.normal(0, .045) * h; top = (x + lean, y - h); Ls, Rs = [top], [top]
        for k_ in range(tiers):
            u1 = (k_ + 1) / tiers; wl, wr = w * u1 * r_.uniform(.82, 1.12), w * u1 * r_.uniform(.82, 1.12); yb = y - h + h * u1 + (r_.normal(0, h * .012) if k_ < tiers - 1 else 0); xc = x + lean * (1 - u1)
            Ls.append((xc - wl, yb)); Rs.append((xc + wr, yb))
            if k_ < tiers - 1: nt = r_.uniform(.50, .74); Ls.append((xc - wl * nt, yb - h * r_.uniform(.0, .03))); Rs.append((xc + wr * nt, yb - h * r_.uniform(.0, .03)))
        foot = (x + r_.normal(0, w * .06), y); Ls = np.float32(Ls); Rs = np.float32(Rs)
        ops.extend([("fill", np.concatenate([Ls, [foot], [top]]), cl), ("fill", np.concatenate([Rs, [foot], [top]]), cd), ("line", np.concatenate([Ls[::-1], Rs]), lw, 1, .14), ("line", [Ls[-1], foot, Rs[-1]], lw, 1, .2), ("line", [top, foot], lw * .7, .9, .3)])
    if form == 0:
        h, w = s * r_.uniform(62, 90), s * r_.uniform(19, 28); ground_strokes(ops, x, y, w * 1.9, r_); ops.append(("line", [(x, y), (x + r_.normal(0, 1), y + s * r_.uniform(4, 9))], s * 2.6, 1, 0)); aframe(x, y, h, w, 1, s * 2.3)
    elif form == 1:
        h, w = s * r_.uniform(70, 104), s * r_.uniform(20, 30); ground_strokes(ops, x, y, w * 1.9, r_); ops.append(("line", [(x, y), (x + r_.normal(0, 1), y + s * r_.uniform(5, 10))], s * 2.8, 1, 0)); aframe(x, y, h, w, int(r_.integers(2, 5)), s * 2.2)
    elif form == 2:
        h, w = s * r_.uniform(30, 46), s * r_.uniform(11, 16); ground_strokes(ops, x, y, w * 1.8, r_); aframe(x, y, h, w, int(r_.integers(1, 3)), s * 1.9)
    elif form == 3:
        h = s * r_.uniform(96, 128); stem = h * r_.uniform(.42, .58); lean = r_.normal(0, .06) * h; ground_strokes(ops, x, y, s * 30, r_)
        ops.append(("line", np.float32(chaikin([(x, y + 2), (x + lean * .5 + r_.normal(0, 2), y - stem * .55), (x + lean, y - stem - 3)], 2)), s * 3.0, 1, 0))
        if r_.random() < .6: sg = -1 if r_.random() < .5 else 1; ops.append(("line", [(x + lean * .7, y - stem * .8), (x + lean * .7 + sg * s * r_.uniform(8, 14), y - stem * .8 - s * r_.uniform(2, 8))], s * 1.7, 1, 0))      # a dead bough stub
        aframe(x + lean, y - stem, h - stem, s * r_.uniform(22, 32), int(r_.integers(2, 4)), s * 2.2)
    else:
        h, w = s * r_.uniform(58, 80), s * r_.uniform(15, 20); ground_strokes(ops, x, y, w * 3, r_); dx = w * r_.uniform(.8, 1.2); aframe(x - dx * .5, y - r_.uniform(2, 6), h * r_.uniform(.7, .9), w * .9, int(r_.integers(1, 3)), s * 2.1); aframe(x + dx * .5, y, h, w, int(r_.integers(1, 4)), s * 2.2)
    return ops
KINDS = {"oak": t_oak, "tall": t_tall, "giant": t_giant, "young": t_young, "thin": t_thin, "snag": t_snag, "log": t_log}
ROCK = [(140, 136, 114), (132, 130, 112), (146, 140, 114), (126, 124, 106)]
def boulder(x, y, r, r_):
    """a stone half sunk in the ground: low, wider than high, only its upper edge inked; each with its own facets"""
    n = int(r_.integers(6, 11)); th = np.sort(r_.uniform(math.pi * 1.0, math.pi * 2.0, n)); th[0], th[-1] = math.pi, 2 * math.pi; st_ = r_.uniform(1.1, 2.1); hh = r_.uniform(.45, .8)
    top = np.stack([x + np.cos(th) * r * st_ * (1 + r_.normal(0, .08, n)), y + np.sin(th) * r * hh * (1 + r_.normal(0, .14, n))], 1); col = np.float32(ROCK[int(r_.integers(0, 4))]) * r_.uniform(.92, 1.06)
    body = np.concatenate([top, [(x + r * st_ * .8, y + r * .22), (x - r * st_ * .8, y + r * .22)]]); k = int(r_.integers(2, n - 2)); ridge_ = top[k]
    ops = [("ground", [(x - r * st_ * .6, y + r * .3), (x + r * st_ * 1.25, y + r * .36 + r_.normal(0, 1))], .76, max(3, int(r * .28))), ("fill", body, col), ("shade", np.concatenate([[ridge_], top[k:], [(x + r * st_ * .8, y + r * .22), (x + r_.normal(0, r * .2), y + r * .22)]]), r_.uniform(.66, .78)), ("line", top, 2.0, 1, .2)]
    if r_.random() < .5: ops.append(("line", [ridge_, (ridge_[0] + r_.normal(0, r * .2), y + r * .15)], 1.4, .8, 0))
    return ops
def ledge(x, y, L_, w, ang, r_, kind):
    """schist showing through the thin soil of the top. kind 0: a plain crack; 1: a slab with a shade edge; 2: a long broken shelf; 3: a knot of small slabs"""
    c, s_ = math.cos(ang), math.sin(ang); R_ = lambda q: (x + q[0] * c - q[1] * s_, y + q[0] * s_ + q[1] * c); col = np.float32(ROCK[int(r_.integers(0, 4))]) * r_.uniform(1.04, 1.14); ops = []
    if kind == 0:
        n = int(r_.integers(4, 8)); us = np.sort(r_.uniform(-.5, .5, n)); ops.append(("line", [R_((u * L_, r_.normal(0, w * .25))) for u in us], r_.uniform(1.4, 2.2), .8, .3))
        if r_.random() < .5: u = r_.uniform(-.3, .3); ops.append(("line", [R_((u * L_, 0)), R_((u * L_ + r_.normal(0, 8), w * r_.uniform(.5, 1.2)))], 1.3, .7, 0))
        return ops
    def slab(u0, u1, w_):
        n = int(r_.integers(5, 9)); us = np.linspace(u0, u1, n); t_ = [(u * L_, -w_ * r_.uniform(.25, .7) * (1 - abs(2 * (u - u0) / (u1 - u0) - 1) ** 2 * .8)) for u in us]; b_ = [(u * L_ + r_.normal(0, 2), w_ * r_.uniform(.25, .7) * (1 - abs(2 * (u - u0) / (u1 - u0) - 1) ** 2 * .8)) for u in us[::-1]]
        ops.extend([("fill", [R_(q) for q in t_ + b_], col * r_.uniform(.95, 1.05)), ("ground", [R_((q[0] + 2, q[1] + 4)) for q in b_], .80, int(r_.integers(3, 6))), ("line", [R_(q) for q in b_], r_.uniform(1.4, 2.2), .85, .25)])
        if r_.random() < .6: u = r_.uniform(u0, u1); ops.append(("line", [R_((u * L_, -w_ * .3)), R_((u * L_ + r_.normal(0, 4), w_ * .3))], 1.2, .6, 0))
    if kind == 1: slab(-.5, .5, w)
    elif kind == 2:
        cuts = np.sort(np.r_[-.5, r_.uniform(-.4, .4, int(r_.integers(1, 3))), .5])
        for a_, b_ in zip(cuts, cuts[1:]):
            if b_ - a_ > .12: slab(a_ + .02, b_ - .02, w * r_.uniform(.6, 1.1))
    else:
        for _ in range(int(r_.integers(2, 5))): ox, oy = r_.normal(0, L_ * .2), r_.normal(0, w * .9); x, y = x + ox, y + oy; R_ = lambda q, x=x, y=y: (x + q[0] * c - q[1] * s_, y + q[0] * s_ + q[1] * c); slab(-.2, .2, w * r_.uniform(.5, .9))
    return ops

# ---------------- where things stand: both slopes wooded almost to the top, the country round the ridge forested; open woods with thicker stands in the hollows, thinner ground on the spurs, a few gaps
keepoff = np.maximum(soft(cv2.dilate(road, np.ones((25, 25), np.uint8)) / 255.0, 4), soft(cv2.dilate(water, np.ones((21, 21), np.uint8)) / 255.0, 4))
camp = np.array(P(G["points"]["ferguson_camp"])); ne_end = np.array(P(G["points"]["ridge_ne_end"]))
wd = np.asarray(Image.open(f"{T}/kit/data/masks_kmridge/woods_w.png").convert("L"))[ey0:ey0 + eh, ex0:ex0 + ew]; wd = soft(cv2.resize(wd, (W, H), interpolation=cv2.INTER_CUBIC) / 255.0, 26)
topm = np.clip(plat * 1.9, 0, 1)                                                    # the bare top
hollow = np.clip(-(elb - cv2.GaussianBlur(elb, (0, 0), 60)) / 2.2, -1, 1)           # > 0 in the hollows, < 0 on the spur tops (from the surface)
nearw = soft(cv2.dilate(water, np.ones((151, 151), np.uint8)) / 255.0, 40)
ringf = np.exp(-((dcr - 118) / 62.0) ** 2) * np.clip(noise(150, 31) * .6 + .75, .2, 1.2)      # an irregular belt round the foot of the ridge where the woods stand thinner (where the regiments formed)
gapf = np.clip((noise(190, 32) + .5 * noise(80, 33) - 1.15) * 2.2, 0, 1)            # a few natural gaps
labz = np.zeros((H, W), np.uint8)                                                   # calm ground kept where the film's live names and the scale bar land
LAB = {"road": None, "spring": (spring[0] - 200, spring[1] + 70, 190, 46), "scale": (W - 1160 + 330, H - 120, 420, 70)}
for k_, v in LAB.items():
    if v: cv2.ellipse(labz, (int(v[0]), int(v[1])), (int(v[2]), int(v[3])), 0, 0, 360, 255, -1)
labf = soft(labz / 255.0, 14)
dens = (.64 + .30 * np.clip(hollow, 0, 1) + .22 * nearw - .22 * np.clip(-hollow, 0, 1) + .10 * wd + .16 * n2) * (1 - .46 * ringf) * (1 - .8 * gapf) * (1 - .85 * labf)
dens = np.clip(dens, 0.05, 1) * (1 - topm)
clump = np.clip(noise(130, 34) * .9 + .35 * noise(50, 35), -2, 2)                   # where crowns close up into a mass (the home map's groves)
_gyb = np.gradient(elb)[0]
f_pine = noise(300, 21) + .6 * noise(120, 22) + .8 * np.clip((_gyb / MPP) * 3.0, -1, 1)     # stands of pine: a few patches, more on the dry south-facing spurs
f_tall = noise(240, 23) + .5 * np.clip(hollow, -1, 1); f_old = noise(200, 24); f_thin = noise(160, 25)
TS = 1.0
RAD = {"oak": 38, "tall": 24, "giant": 72, "young": 15, "thin": 22, "snag": 10, "log": 34, "pine0": 22, "pine1": 24, "pine2": 13, "pine3": 26, "pine4": 30}
HGT = {"oak": 70, "tall": 110, "giant": 120, "young": 50, "thin": 85, "snag": 60, "log": 14, "pine0": 80, "pine1": 95, "pine2": 42, "pine3": 120, "pine4": 76}
things = []; cell = 62
for yy in range(-cell, H + cell, cell):
    for xx in range(-cell, W + cell, cell):
        x, y = xx + rng.uniform(0, cell), yy + rng.uniform(0, cell)
        if not (-30 <= x < W + 30 and 0 <= y < H + 60): continue
        xi, yi = int(np.clip(x, 0, W - 1)), int(np.clip(y, 0, H - 1))
        if rng.random() > dens[yi, xi]: continue
        u = rng.random()
        if f_pine[yi, xi] > 1.0 and u < .82: kind = "pine%d" % [0, 0, 1, 1, 1, 2, 2, 3, 3, 4][int(rng.integers(0, 10))]
        elif u < .022: kind = "snag" if rng.random() < .55 else "log"
        elif f_old[yi, xi] > 1.25 and u < .35: kind = "giant"
        elif f_tall[yi, xi] > .9 and u < .5: kind = "tall"
        elif f_thin[yi, xi] > 1.0 and u < .45: kind = "thin"
        else: kind = ["oak"] * 11 + ["tall"] * 2 + ["thin"] * 2 + ["young"] * 4 + ["pine3", "pine0", "giant"]; kind = kind[int(rng.integers(0, len(kind)))]
        sz = TS * float(np.clip(rng.lognormal(-.06, .20), .62, 1.5))                 # most trees modest, a few great ones
        things.append([y, x, kind, sz, int(rng.integers(1, 1 << 30))])
def clear_of(x, y, kind, sz):
    """no tree stands on the road, in the water or over the ford: its foot and the body of its crown stay off both"""
    r = RAD[kind] * sz; h = HGT[kind] * sz
    for dx, dy in ((0, 4), (0, -h * .3), (0, -h * .6), (0, -h * .9), (-r * .8, -h * .5), (r * .8, -h * .5), (-r * .6, 0), (r * .6, 0)):
        xi, yi = int(x + dx), int(y + dy)
        if 0 <= xi < W and 0 <= yi < H and (keepoff[yi, xi] > .25 or (dy > -h * .45 and topm[yi, xi] > .45)): return False
    return True
things = [t for t in things if clear_of(t[1], t[0], t[2], t[3])]
order = rng.permutation(len(things)); kept = []; grid = {}
for i in order:
    t = things[i]; r = RAD[t[2]] * t[3]; gx_, gy_ = int(t[1] // 220), int(t[0] // 220); ok = True; cl_t = clump[int(np.clip(t[0], 0, H - 1)), int(np.clip(t[1], 0, W - 1))]
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            for q in grid.get((gx_ + dx, gy_ + dy), []):
                rq = RAD[q[2]] * q[3]; bothp = t[2].startswith("pine") and q[2].startswith("pine")
                close_ = (.50 if bothp else .46) if cl_t > .30 else (.78 if bothp else 1.12 + .25 * max(0.0, -cl_t))      # in a grove the crowns close up; elsewhere the trees stand well apart
                if abs(t[1] - q[1]) < (r + rq) * close_ * .86 and abs(t[0] - q[0]) < (r + rq) * close_ * .62: ok = False
    if ok: kept.append(t); grid.setdefault((gx_, gy_), []).append(t)
things = kept
# stones: boulders on the steep slopes on both sides (NPS: "some boulders"); schist ledges on the top; none in the camp, none in rows
steep = soft(np.clip((slope_b - .12) / .12, 0, 1), 16) * (1 - np.clip(plat * 3, 0, 1)) * (1 - keepoff) * np.exp(-(dcr / 230.0) ** 2)
r6 = np.random.default_rng(66); stones = []
for _ in range(900):
    x, y = r6.uniform(20, W - 20), r6.uniform(20, H - 20)
    if r6.random() < steep[int(y), int(x)] * .8:
        for k_ in range(int(r6.integers(1, 4))):
            xs, ys = x + r6.normal(0, 46), y + r6.normal(0, 34)
            if 0 < xs < W and 0 < ys < H and plat[int(ys), int(xs)] < .2 and keepoff[int(ys), int(xs)] < .2: stones.append([ys, xs, "boulder", float(np.clip(r6.lognormal(2.3, .38), 5, 26)), int(r6.integers(1, 1 << 30))])
campd = lambda p: np.hypot(*(p - (camp + AX * 150)))
ledges = []
for _ in range(2500):
    i = int(r6.integers(0, n_c)); p = crest[i] + AX * r6.normal(0, 70) + NN * r6.normal(0, (60 + 60 * i / n_c) * YD * .30)
    if 0 < p[0] < W and 0 < p[1] < H and plat[int(p[1]), int(p[0])] > .55 and campd(p) > 500 and all(np.hypot(*(p - q)) > r6.uniform(70, 190) for q in ledges): ledges.append(p)
    if len(ledges) >= 26: break
for p in ledges:
    kind = int(r6.choice([0, 0, 0, 1, 1, 2, 3])); L_ = {0: r6.uniform(40, 150), 1: r6.uniform(36, 90), 2: r6.uniform(150, 300), 3: r6.uniform(50, 90)}[kind]
    draw(ledge(p[0], p[1], L_, r6.uniform(8, 20), ridge_ang + r6.normal(0, .5 if kind != 2 else .15), r6, kind), r6)
allthings = [(y, x, kind, sz, sd) for y, x, kind, sz, sd in stones] + [tuple(t) for t in things]
for y, x, kind, sz, sd in sorted(allthings, key=lambda t: t[0]):
    r_ = np.random.default_rng(sd)
    draw(boulder(x, y, sz, r_) if kind == "boulder" else t_pine(x, y, sz, r_, int(kind[4])) if kind.startswith("pine") else KINDS[kind](x, y, sz, r_), r_)
# onto the ground: the ground strokes shade it; the paint is opaque and takes the light of the slope it stands on (the shaded side of the ridge is darker)
lightf = cv2.GaussianBlur((1 + .50 * lit - .46 * dk).astype(np.float32), (0, 0), 20); lightf = np.clip(.42 + .58 * lightf, .62, 1.16)
GSs = cv2.GaussianBlur(GS, (0, 0), .9); art = art * (GSs * (1 - wm) + wm)[..., None]
ta = np.clip(cv2.GaussianBlur(TA, (0, 0), .6), 0, 1)[..., None]; tl = TL / np.maximum(TA, 1e-3)[..., None]; tl = tl * lightf[..., None] + grain * .55
art = art * (1 - ta) + tl * ta

# ================================================================ 7. the camp on the broad north-east end: tents in loose groups, the wagons in a line along the north-east rim
img = Image.fromarray(np.clip(art, 0, 255).astype(np.uint8)).convert("RGBA"); r7 = np.random.default_rng(7)
ov = Image.new("RGBA", img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov); shl = Image.new("RGBA", img.size, (0, 0, 0, 0)); ds = ImageDraw.Draw(shl); SI = (50, 43, 24, 255)
trod = Image.new("L", img.size, 0); dt = ImageDraw.Draw(trod)
def tent(x, y, s, ang, tone, big=False):
    c, sn = math.cos(ang), math.sin(ang); R_ = lambda u, v: (x + u * c - v * sn, y + u * sn + v * c); w_ = s * (.66 if not big else .8)
    ds.polygon([R_(-s + 3, -w_ + 5), R_(s + 4, -w_ + 5), R_(s + 4, w_ + 5), R_(-s + 3, w_ + 5)], fill=(34, 26, 12, 62)); dt.ellipse([x - s * 2.2, y - s * 1.8, x + s * 2.2, y + s * 1.8], fill=150)
    lt = tuple(int(v * tone) for v in (226, 214, 184)); dk_ = tuple(int(v * tone) for v in (176, 162, 132))
    d.polygon([R_(-s, -w_), R_(s, -w_), R_(s, 0), R_(-s, 0)], fill=lt + (255,)); d.polygon([R_(-s, 0), R_(s, 0), R_(s, w_), R_(-s, w_)], fill=dk_ + (255,))
    d.line([R_(-s, -w_), R_(s, -w_), R_(s, w_), R_(-s, w_), R_(-s, -w_)], fill=SI, width=2); d.line([R_(-s, 0), R_(s, 0)], fill=SI, width=2)
    for u, v in ((-s, -w_), (s, -w_), (s, w_), (-s, w_)): d.line([R_(u, v), R_(u * 1.3, v * 1.45)], fill=(50, 43, 24, 150), width=1)      # guy lines
    if big: d.line([R_(-s * .5, -w_), R_(-s * .5, w_)], fill=(50, 43, 24, 130), width=1); d.line([R_(s * .5, -w_), R_(s * .5, w_)], fill=(50, 43, 24, 130), width=1)
def wagon(x, y, s, ang, covered):
    c, sn = math.cos(ang), math.sin(ang); R_ = lambda u, v: (x + u * c - v * sn, y + u * sn + v * c); w_ = s * .46
    ds.polygon([R_(-s + 4, -w_ + 6), R_(s + 4, -w_ + 6), R_(s + 4, w_ + 6), R_(-s + 4, w_ + 6)], fill=(34, 26, 12, 66)); dt.ellipse([x - s * 2, y - s * 1.6, x + s * 2, y + s * 1.6], fill=120)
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
    """a cook fire: a patch of grey ash on worn ground, a few stones round it, a charred stick or two (no black blot)"""
    n = int(r7.integers(7, 11)); th = np.linspace(0, 6.283, n, endpoint=False); rr = 1 + r7.normal(0, .18, n); d.polygon([(x + math.cos(t) * 8 * q, y + math.sin(t) * 6 * q) for t, q in zip(th, rr)], fill=(142, 136, 122, 255))
    d.ellipse([x - 3, y - 2, x + 3, y + 2], fill=(92, 84, 72, 255))
    for a in r7.uniform(0, 6.28, int(r7.integers(3, 7))): rs = r7.uniform(1.8, 3.2); d.ellipse([x + math.cos(a) * 10 - rs, y + math.sin(a) * 8 - rs * .8, x + math.cos(a) * 10 + rs, y + math.sin(a) * 8 + rs * .8], fill=(168, 162, 146, 255), outline=(60, 50, 32, 255))
    for _ in range(int(r7.integers(1, 3))): a = r7.uniform(0, 3.14); d.line([(x - math.cos(a) * 6, y - math.sin(a) * 4), (x + math.cos(a) * 6, y + math.sin(a) * 4)], fill=(52, 42, 30, 255), width=2)
    dt.ellipse([x - 30, y - 24, x + 30, y + 24], fill=170)
# headquarters marquee near the camp point; five loose groups of small tents along the top toward the north-east end (the number of tents is not sourced)
tent(camp[0], camp[1], 21, ridge_ang + r7.normal(0, .06), 1.0, big=True)
for gi, (u0, v0, n_) in enumerate([(-250, -40, 6), (-120, 60, 7), (70, -75, 7), (190, 50, 8), (330, -30, 6), (-360, 40, 4)]):
    for k_ in range(n_):
        p = camp + AX * (u0 + (k_ % 4) * 44 + r7.normal(0, 9)) + NN * (v0 + (k_ // 4) * 46 + r7.normal(0, 9))
        if plat[int(p[1]), int(p[0])] > .5: tent(p[0], p[1], float(r7.choice([8.5, 10, 11.5, 11.5, 13, 15.5])) * r7.uniform(.94, 1.06), ridge_ang + r7.normal(0, .16) + (1.57 if r7.random() < .15 else 0), r7.uniform(.9, 1.04))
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
carve("Ferguson's camp", tuple(camp - AX * 470 + NN * 10), 80, deg, CREAM)
lb = max(streams.get("Long Branch", [rill]), key=len); i = int(len(lb) * .55); p0, p1 = lb[max(0, i - 40)], lb[min(len(lb) - 1, i + 40)]; a2 = -math.degrees(math.atan2(p1[1] - p0[1], p1[0] - p0[0])); nr = np.array([-(p1[1] - p0[1]), p1[0] - p0[0]]); nr = nr / np.hypot(*nr)
carve("Long Branch", tuple(lb[i] + nr * 74 * (1 if nr[1] < 0 else -1)), 80, a2 if abs(a2) < 90 else a2 + 180, WATERC)
carve("the spring", (spring[0] - 200, spring[1] + 70), 62, 0, WATERC)
rp = np.array(road_pts); j = int(len(rp) * .16); a3 = -math.degrees(math.atan2(rp[j + 30][1] - rp[j - 30][1], rp[j + 30][0] - rp[j - 30][0])); carve("the road", (rp[j][0] + 50, rp[j][1] - 62), 62, a3 if abs(a3) < 90 else a3 + 180, CREAM)
dd = ImageDraw.Draw(lab); bx, by = W - 1160, H - 150; f2 = ImageFont.truetype(FONT, 56)
for i in range(4): dd.rectangle([bx + i * 50 * YD, by, bx + (i + 1) * 50 * YD, by + 16], fill=(239, 227, 200, 255) if i % 2 == 0 else (40, 32, 22, 255), outline=(28, 22, 14, 255), width=3)
for i, t_ in ((0, "0"), (2, "100"), (4, "200 yards")): dd.text((bx + i * 50 * YD, by + 58), t_, font=f2, fill=(239, 227, 200, 255), anchor="mm" if i < 4 else "lm", stroke_width=5, stroke_fill=(28, 22, 14, 255))
lab.save(f"{K}/build/battle_map_labels{'_' + TAG if TAG else ''}.png")
from collections import Counter
cnt = Counter(t[2] for t in things)
json.dump({"size": [W, H], "window_kmridge_map_px": list(WIN), "print_px_per_map_px": S, "metres_per_print_px": MPP, "kinds": dict(cnt), "boulders": len(stones), "ledges": len(ledges), "wagons": 17}, open(f"{K}/build/battle_map.json", "w"), indent=1)
print("painted ->", out, dict(cnt), "boulders", len(stones), "ledges", len(ledges))
