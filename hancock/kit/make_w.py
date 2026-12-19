"""MARION MAP KIT basemap generator (copy of the Yorktown kit make_w.py + the CYPRESS SWAMP: kit/swamp.py mask -> darker wet ground with
water glints between dense dark dome canopies, wide AND close looks; upland woods unchanged).
Original: YORKTOWN MAP KIT basemap generator (copy of research/style_tests/make_style_w.py, Style W green turf, STYLE_LOCK 2d/2e) for COASTAL maps:
the Chesapeake, the York + James estuaries and the Atlantic are wide water painted in the 2e carved middle blue (kit/water.py), the
named rivers come from NHD (kit/fetch_rivers.py), creeks are few and narrow; woods kept (2e item 7) but cleared along the period roads
(lanes), around the towns and on the siege ground (kit/data/places.py). The hachure story ground of make_style_w is not used (2e hills).
usage (from yorktown/): python3 kit/make_w.py <map> assets/<map>_w.jpg close=assets/<map>_w_close.jpg
"""
"""Style W v2: fresh copy of the Warhawk 'Dakota War' basemap (owner reference video NiXnbOO7Vt0, 2026-11-05),
rebuilt from two independent critic reports (warhawk/CRITIC_NOTES.md). Our map rules are deliberately NOT applied
(owner: 'start fresh, ditch the rules'). MAP ONLY; units stay ours.
usage (from a video folder): python3 ../research/style_tests/make_style_w.py <map> OUT.jpg [close=CLOSE.jpg] [key=value ...]
Glyph specs are SCREEN px (1920 wide) of the reference; K converts to 5760-map image px for the camera zoom where the
wide look is seen (s ~ 1.33 => 1 image px = 0.67 screen px => K = 1.5). The close look is tuned for s ~ 3 (1 image px = 1.5 screen px)."""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
from skimage.morphology import skeletonize
import cv2
base, out = sys.argv[1], sys.argv[2]
P = dict(mult=1, tint=0, green=1, story='', close='', creeks=4, main_r=6.5, creek_r=3.5, forest=0.12, patches=55, K=1.5, seed=5, ground='162,159,112')
import os as _os0, sys as _sys0; _sys0.path.insert(0, _os0.path.join(_os0.path.dirname(_os0.path.abspath(__file__)), 'data'))
from places import MAPS as _M0
for kv in [f'{k}={v}' for k, v in _M0[base].get('w_args', {}).items()] + sys.argv[3:]:   # MARION r2: per-map make_w options (places.py w_args)
    k, v = kv.split('='); P[k] = type(P[k])(v) if not isinstance(P[k], str) else v
import os as _os1; _sys0.path.insert(0, _os1.path.dirname(_os1.path.abspath(__file__)))
from proj import MW, MH, IW, R as RS, map_s  # hi-res test: MW image width (default 5760), IW image px per world px, RS = MW / 5760
W, H = MW, MH; rng = np.random.default_rng(P['seed']); K0 = P['K']; K = K0 * RS   # K = image px per screen px of the wide look (s ~ 1.33)

def fbm(sig, shape=(H, W)):
    """normalised gaussian noise; large sigmas built on a reduced grid."""
    if sig >= 24: sig = sig * RS                       # hi-res test: large fields (woods layout, mottle) keep their world size; fine grain stays image-px fine
    f = 8 if sig >= 24 else 1
    n = ndimage.gaussian_filter(rng.standard_normal((shape[0] // f + 1, shape[1] // f + 1)).astype(np.float32), sig / f)
    n /= n.std() + 1e-6
    return cv2.resize(n, (shape[1], shape[0]), interpolation=cv2.INTER_CUBIC) if f > 1 else n[:shape[0], :shape[1]]

# ---------- YORKTOWN KIT: coastal water (kit/water.py) instead of the det_riv ribbons; woods keep-off along roads, towns, siege ground
import os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "data"))
from water import build_water, carve
from proj import ll2px
from places import MAPS
water, RIV = build_water(base); wB = water; wD = np.zeros_like(water)
from swamp import build_swamp
SWP = build_swamp(base, water)   # MARION: cypress swamp (bool, image px)
print('swamp %.1f%%' % (100 * SWP.mean()), flush=True)
CFG = MAPS[base]; US = IW / map_s(CFG)                       # image px per screen px at the map's typical camera scale
KEEPI = Image.new("L", (W // 4, H // 4), 0); _kd = ImageDraw.Draw(KEEPI)
for _id, _pts in CFG["roads"]:                             # cleared lanes: no trees within ~9 screen px of a road
    _p = [(ll2px(base, la, lo)[0] * IW / 4, ll2px(base, la, lo)[1] * IW / 4) for la, lo in _pts]; _kd.line(_p, fill=255, width=max(2, int(round(CFG.get('lane', 18) * US / 4))), joint="curve")
for _k, _t in CFG["towns"].items():
    _x, _y = ll2px(base, _t[1], _t[2]); _x, _y = _x * IW / 2, _y * IW / 2; _r = _t[3] * 1.5 * US / 4; _kd.ellipse([_x / 2 - _r, _y / 2 - _r, _x / 2 + _r, _y / 2 + _r], fill=255)
for la, lo, rm in CFG["keep"]:
    _x, _y = ll2px(base, la, lo); _x, _y = _x * IW / 2, _y * IW / 2; _r = rm / MAPS_MPP / 2 if False else rm / __import__("json").load(open(f"assets/{base}.json"))["meters_per_px"] * IW / 4
    _kd.ellipse([_x / 2 - _r, _y / 2 - _r, _x / 2 + _r, _y / 2 + _r], fill=255)
KEEP = np.asarray(KEEPI.resize((W, H), Image.NEAREST)) > 0
# HANCOCK #26 (optional, additive): places.py `woods` = the historic woodlots [[(lat, lon), ...], ...] (polygons) or (lat, lon, r_m) circles.
# When given, clumps are placed ONLY inside them (the open fields between them stay open); same tree glyphs / style as every map.
WOODS = None
if CFG.get("woods"):
    _WI = Image.new("L", (W // 4, H // 4), 0); _wd = ImageDraw.Draw(_WI); _mpp = __import__("json").load(open(f"assets/{base}.json"))["meters_per_px"]
    def _wdraw(_dd, _w):
        if len(_w) == 3 and not isinstance(_w[0], (list, tuple)):
            _x, _y = ll2px(base, _w[0], _w[1]); _r = _w[2] / _mpp * IW / 4; _x, _y = _x * IW / 4, _y * IW / 4; _dd.ellipse([_x - _r, _y - _r, _x + _r, _y + _r], fill=255)
        else: _dd.polygon([(ll2px(base, la, lo)[0] * IW / 4, ll2px(base, la, lo)[1] * IW / 4) for la, lo in _w], fill=255)
    for _w in CFG["woods"]:
        if isinstance(_w, dict) and "and" in _w:   # r2: {"and": [A, B, ...]} = the intersection (e.g. an OSM wood clipped to one hill)
            _acc = None
            for _p in _w["and"]:
                _t = Image.new("L", (W // 4, H // 4), 0); _wdraw(ImageDraw.Draw(_t), _p); _t = np.asarray(_t) > 0; _acc = _t if _acc is None else (_acc & _t)
            _WI.paste(255, mask=Image.fromarray((_acc * 255).astype(np.uint8)))
        else: _wdraw(_wd, _w)
    WOODS = np.asarray(_WI.resize((W, H), Image.NEAREST)) > 0
    WOODS_IN = ndimage.binary_erosion(WOODS[::4, ::4], iterations=3); WOODS_IN = cv2.resize(WOODS_IN.astype(np.uint8), (W, H), interpolation=cv2.INTER_NEAREST) > 0
    print('woods polygons %.1f%% of the map' % (100 * WOODS.mean()), flush=True)

# ---------- story ground (owner 2026-11-05: show what the narration talks about), critic round-3 recipe ----------
# contour-row hachures (rows along contours, strokes straight downslope, heavy on the shaded SE side, light on the lit NW side,
# blank summits and crest), a pale crest line on the narrow spine, a V-notch ravine, rail on a pale bed with jittered ties,
# outward-facing tunnel portals + pale dashed hidden tunnel, a crisp field with parallel furrows.
import json
from scipy.ndimage import maximum_filter
ST = json.load(open(P['story'])) if P['story'] else None
# generalised 2026-11-05 (Cleburne restyle): ridge/ravine may be ONE polyline or a LIST of polylines; hills/rail/fields/tunnel optional
_pl = lambda v: [] if not v else (v if isinstance(v[0][0], (list, tuple)) else [v])
if ST:
    RIDGES, RAVINES = _pl(ST.get('ridge')), _pl(ST.get('ravine'))
    for _k in ('hills', 'rail', 'fields'): ST.setdefault(_k, [])
    def dist_to(poly):
        m = np.ones((H // 4, W // 4), np.uint8); cv2.polylines(m, [np.array([[x / 2, y / 2] for x, y in poly], np.int32)], False, 0, 1)
        return cv2.resize(cv2.distanceTransform(m, cv2.DIST_L2, 5), (W, H)) * 4
    yy_, xx_ = np.mgrid[0:H, 0:W].astype(np.float32)
    hgt = np.zeros((H, W), np.float32)
    for i, (x, y, r) in enumerate(ST['hills']):                       # first hill = the highest (the real Tunnel Hill)
        hgt = np.maximum(hgt, (1.0 if i == 0 else 0.78) * np.exp(-(((xx_ - x * 2) ** 2 + (yy_ - y * 2) ** 2) / (r * 2 * 0.9) ** 2)))
    for _r in RIDGES: hgt = np.maximum(hgt, ST.get('ridge_h', 0.62) * np.exp(-(dist_to(_r) / ST.get('ridge_w', 28)) ** 2))   # the NARROW ridge spine(s)
    rvd = np.minimum.reduce([dist_to(_r) for _r in RAVINES]) if RAVINES else np.full((H, W), 1e4, np.float32)
    hgt -= 0.45 * np.exp(-(rvd / 11) ** 2)                                   # the ravine pinches the contours between the hills
    hgt = cv2.GaussianBlur(hgt, (0, 0), 4); del yy_, xx_
    gy, gx = np.gradient(hgt * 260)
    hs = np.clip((gx * 0.7 + gy * 0.7) / np.sqrt(gx * gx + gy * gy + 1), -1, 1)   # + = NW-facing (lit), - = SE-facing (shade)
    hmask = np.clip(hgt * 2.2, 0, 1)
    lmax = maximum_filter(hgt, size=121)
    sumthr = lmax * 0.86 + 0.04 * fbm(6)                               # ragged summit edge
    fmask = np.zeros((H, W), np.uint8)
    for poly in ST['fields']: cv2.fillPoly(fmask, [np.array([[x * 2, y * 2] for x, y in poly], np.int32)], 1)
    keepoff = cv2.dilate(fmask, np.ones((25, 25), np.uint8))
    for seg in ST['rail']: cv2.polylines(keepoff, [np.array([[x * 2, y * 2] for x, y in seg], np.int32)], False, 1, 30)
    treeoff = (keepoff | cv2.dilate((hgt > 0.12).astype(np.uint8), np.ones((90, 90), np.uint8))).astype(bool)   # woods keep the story ground open
    keepoff = keepoff.astype(bool)
def story_paint(a, close=False):
    """gentle painted light/shade on the story ground (<=15 % darkening), ravine band, crisp field tint (array stage)."""
    if not ST: return a
    k = (hmask * hs)[..., None]
    a = np.where(k < 0, a * (1 + k * 0.15), a * (1 + k * 0.12))
    a = a * (1 - 0.12 * np.exp(-(rvd / 10) ** 2))[..., None]
    f = fmask.astype(np.float32)[..., None]
    fcol = np.array([128, 128, 66] if P['green'] or close else [176, 168, 112], np.float32)
    return a * (1 - f * 0.35) + fcol * f * 0.35
def story_draw(d, SSf, ink, close=False):
    """ink layer (draw stage, coordinates x SSf). u = image px per screen px at the zoom this look is seen at."""
    if not ST: return
    u = 1.5 if not close else 0.6; Z = u * SSf
    c = lambda p: (p[0] * 2 * SSf, p[1] * 2 * SSf)
    rng2 = np.random.default_rng(3); gys, gxs = np.gradient(hgt)
    # 1) contour-row hachures
    step_lev = 0.09 if not close else 0.054; gmag = np.hypot(gxs, gys); p95 = np.percentile(gmag[hgt > 0.12], 95)
    for li, lev in enumerate(np.arange(0.10, 0.92, step_lev)):
        cs, _ = cv2.findContours((hgt > lev).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
        sp = max(1, round((3.2 if not close else 6.0) * u))
        for cnt in cs:
            if len(cnt) < 20: continue
            off_ = (sp // 2 if li % 2 else 0) if not close else int(rng2.integers(0, sp))
            for x, y in cnt[:, 0, :][off_::sp]:           # brick offset (wide) / random row start (close)
                if keepoff[y, x] or wdist(x, y) < 9 * K or lev > sumthr[y, x]: continue
                gxv, gyv = gxs[y, x], gys[y, x]; gm = np.hypot(gxv, gyv) + 1e-6
                if gm < 0.25 * p95: continue                                    # no rings on flat ground
                ux, uy = -gxv / gm, -gyv / gm
                L = np.clip(step_lev / gm, 5 * u, 11 * u) * 0.88 if not close else np.clip(step_lev / gm * 1.05, 5 * u, 24 * u)
                shd = np.clip(0.5 + 0.5 * (ux * 0.7 + uy * 0.7), 0, 1)        # 1 = facing SE (shade)
                sl = np.clip(gm / p95, 0, 1)
                lit = (ux * 0.7 + uy * 0.7) < -0.3 * 1.414 / 2 * 2 ** 0.5
                if close and lit and rng2.random() < 0.4: continue
                x0, y0 = x + rng2.normal(0, 0.3 * u), y + rng2.normal(0, 0.3 * u)
                wd0 = ((0.8 + 1.6 * sl) * (0.8 + 0.3 * shd) if not close else (0.9 if lit else 1.2 + 0.8 * sl)) * Z
                pts = [(x0 * SSf - uy * wd0 / 2, y0 * SSf + ux * wd0 / 2), (x0 * SSf + uy * wd0 / 2, y0 * SSf - ux * wd0 / 2),
                       ((x0 + ux * L) * SSf + uy * wd0 / 4, (y0 + uy * L) * SSf - ux * wd0 / 4), ((x0 + ux * L) * SSf - uy * wd0 / 4, (y0 + uy * L) * SSf + ux * wd0 / 4)]
                d.polygon(pts, fill=ink + ((int(100 + 100 * shd),) if not close else ((100,) if lit else (int(150 + 80 * shd),))))     # tapered stroke
    # 2) pale crest line along the spine (unhachured)
    # 3) ravine: slanted strokes from both banks running down into a faint broken thalweg (not a trench symbol)
    seg = []
    for (x0, y0), (x1, y1) in [pr for _r in RAVINES for pr in zip(np.array([c(p) for p in _r], np.float32)[:-1], np.array([c(p) for p in _r], np.float32)[1:])]:
        L = np.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / L, (y1 - y0) / L
        for t in np.arange(0, L, 6 * Z):
            mx, my = x0 + ux * t, y0 + uy * t
            for sgn in (1, -1):
                ang = np.radians(35); nx, ny = uy * sgn, -ux * sgn                # normal pointing to this bank
                sx, sy = mx + nx * 10 * Z, my + ny * 10 * Z
                dx, dy = -nx * np.cos(ang) + ux * np.sin(ang), -ny * np.cos(ang) + uy * np.sin(ang)
                d.line([(sx, sy), (sx + dx * (8 if not close else 6) * Z, sy + dy * (8 if not close else 6) * Z)], fill=ink + ((160 if not close else 110),), width=max(1, round(1.2 * Z)))
        for t in np.arange(0, L, 3 * Z): seg.append((x0 + ux * t + rng2.normal(0, 0.2 * Z), y0 + uy * t + rng2.normal(0, 0.2 * Z)))
    for i in range(0, len(seg) - 1, 1):
        if (i // 5) % 3 != 2: d.line([seg[i], seg[i + 1]], fill=ink + (110,), width=max(1, round(1.0 * Z)))
    # 4) field: crisp dashed border + parallel furrows along the long axis
    for poly in ST['fields']:
        P2 = np.array([c(p) for p in poly], np.float32)
        for _ in range(2): P2 = np.concatenate([[0.75 * a + 0.25 * b, 0.25 * a + 0.75 * b] for a, b in zip(P2, np.roll(P2, -1, 0))])   # Chaikin rounding
        P2 = P2 + rng2.normal(0, 1.2 * Z, P2.shape).astype(np.float32); ctr = P2.mean(0); ev = np.linalg.eigh(np.cov((P2 - ctr).T))[1][:, -1]
        nx, ny = -ev[1], ev[0]
        fm = Image.new('L', (W * SSf, H * SSf), 0); ImageDraw.Draw(fm).polygon([tuple(p) for p in P2], fill=255)
        lay = Image.new('L', (W * SSf, H * SSf), 0); dl = ImageDraw.Draw(lay); R = np.abs(P2 - ctr).max() * 1.5
        for o in np.arange(-R, R, 5 * Z):
            pts = [(ctr[0] + ev[0] * t + nx * (o + np.sin(t / (80 * Z)) * Z), ctr[1] + ev[1] * t + ny * (o + np.sin(t / (80 * Z)) * Z)) for t in np.arange(-R, R, 6 * Z)]
            dl.line(pts, fill=90, width=max(1, round(1.0 * Z)))
        from PIL import ImageChops
        d.bitmap((0, 0), ImageChops.multiply(lay, fm), fill=ink + (255,))
        bd = [tuple(p) for p in P2] + [tuple(P2[0])]
        for (x0, y0), (x1, y1) in zip(bd[:-1], bd[1:]):
            L = np.hypot(x1 - x0, y1 - y0)
            for t in np.arange(0, L, 8 * Z): d.line([(x0 + (x1 - x0) * t / L, y0 + (y1 - y0) * t / L), (x0 + (x1 - x0) * min(t + 4 * Z, L) / L, y0 + (y1 - y0) * min(t + 4 * Z, L) / L)], fill=ink + (120,), width=max(1, round(1.0 * Z)))
    # 5) railroad: pale bed, rail, jittered ties (rail/tunnel drawn a bit bigger on the close image so they stay legible)
    Z = (1.5 if not close else 0.9) * SSf
    for seg_ in ST['rail']:
        pts = [c(p) for p in seg_]
        d.line(pts, fill=(196, 190, 146, 120), width=max(2, round(7 * Z)), joint='curve')
        for (x0, y0), (x1, y1) in zip(pts[:-1], pts[1:]):
            L = np.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / L, (y1 - y0) / L
            for t in np.arange(0, L, 8 * Z):
                a_ = rng2.normal(0, 0.12); vx, vy = -uy * np.cos(a_) - ux * np.sin(a_), ux * np.cos(a_) - uy * np.sin(a_); hl = (3 + rng2.normal(0, 0.35)) * Z
                px, py = x0 + ux * t, y0 + uy * t; d.line([(px - vx * hl, py - vy * hl), (px + vx * hl, py + vy * hl)], fill=(40, 36, 16, 235), width=max(1, round(1.3 * Z)))
        d.line(pts, fill=(40, 36, 16, 255), width=max(1, round(2.2 * Z)), joint='curve')
    # 6) tunnel: pale dashed hidden line on top + outward-facing portals
    if not ST.get('tunnel'): return
    a_, b_ = [c(p) for p in ST['tunnel']]
    L = np.hypot(b_[0] - a_[0], b_[1] - a_[1]); ux, uy = (b_[0] - a_[0]) / L, (b_[1] - a_[1]) / L
    for t in np.arange(0, L, 11 * Z): d.line([(a_[0] + ux * t, a_[1] + uy * t), (a_[0] + ux * min(t + 6 * Z, L), a_[1] + uy * min(t + 6 * Z, L))], fill=(215, 205, 160, 220), width=max(1, round(2.2 * Z)))
    for (px, py), sgn in ((a_, -1), (b_, 1)):
        ox, oy = ux * sgn, uy * sgn; nx, ny = -oy, ox                       # o = outward along the track, n = across
        for side in (-1, 1):                                                # cutting walls leading into the portal
            for k in range(4):
                bx, by = px + ox * (6 + 4 * k) * Z + nx * side * (7 - k * 0.5) * Z, py + oy * (6 + 4 * k) * Z + ny * side * (7 - k * 0.5) * Z
                d.line([(bx, by), (bx + nx * side * 5 * Z, by + ny * side * 5 * Z)], fill=ink + (170,), width=max(1, round(1.2 * Z)))
        arch = [(px + nx * 5 * Z * np.cos(t) + ox * 4 * Z * np.sin(t), py + ny * 5 * Z * np.cos(t) + oy * 4 * Z * np.sin(t)) for t in np.linspace(0, np.pi, 14)]
        d.polygon(arch, fill=(20, 18, 10, 255))                            # horseshoe opening, 10 x 8 px
        d.line(arch, fill=(160, 150, 120, 255), width=max(1, round(1.5 * Z)), joint='curve')    # stone rim on the arch only
def sh2(m, dy, dx): return sh(sh(m, dy).T, dx).T
def sh(m, dy): o = np.zeros_like(m); (o.__setitem__(slice(dy, None), m[:-dy]) if dy > 0 else o.__setitem__(slice(None, dy), m[-dy:])); return o

# ---------- WIDE look: warm khaki paper ----------
g = np.array([float(c) for c in P['ground'].split(',')], np.float32)
v = fbm(120) * 2.0 + fbm(24 * K0 / 1.5) * 2.2 + fbm(9) * 3.0 + fbm(3) * 1.6
a = np.stack([g[0] + v + fbm(6) * 1.5, g[1] + v, g[2] + v * 0.75], -1) + rng.standard_normal((H, W, 1)).astype(np.float32) * 2
# river: cut-paper bevel. top inner band blue-grey (shadow side), pale fill, sharp lower edge + warm dark line under it
top = np.zeros_like(water); below = np.zeros_like(water)
a[below] = a[below] * 0.5 + np.array([148, 146, 122], np.float32) * 0.5
yy = np.cumsum(water, axis=0).astype(np.float32)          # depth into the river from its top edge (for the soft fill gradient)
if P['green']:                                            # owner 2026-11-05: one colour for the whole map, the greener (close) one
    lum_ = 4.0 * fbm(0.7) + 2.5 * fbm(1.6) + 3 * fbm(5) + 2.2 * fbm(40); fl_ = fbm(3); sp_ = (fbm(1.5) > 1.4)[..., None]   # critic r3: ref turf (107,112,62)
    a = np.stack([106 + lum_ + fl_ * 4, 111 + lum_ - fl_, 61 + lum_ * 0.75 - fl_ * 2], -1) + sp_ * np.array([6, 0, -4], np.float32); del lum_, fl_, sp_
    a[below] = a[below] * 0.6
    a = story_paint(a)
else:
    a = story_paint(a)
a = cv2.GaussianBlur(a, (0, 0), 0.6)
# ---------- MARION: cypress swamp ground (wide): darker wet olive-teal under the canopies + water glints in the gaps ----------
SWC = np.array([46, 62, 52], np.float32); GLINT = np.array([150, 178, 186], np.float32)
def glints(img, dens, L0, L1, th, alpha, seed):
    """short pale water glints (slightly tilted dashes) scattered inside the swamp; dens = glints per 10^4 swamp px"""
    g_ = np.random.default_rng(seed); ys_, xs_ = np.nonzero(SWP[::4, ::4]); n_ = int(len(ys_) * 16 * dens / 1e4)
    if not n_: return img
    pk = g_.choice(len(ys_), n_, replace=False if n_ <= len(ys_) else True); M = np.zeros((H, W), np.uint8); Dk = np.zeros((H, W), np.uint8)
    for i in pk:
        x0_, y0_ = xs_[i] * 4 + g_.uniform(0, 4), ys_[i] * 4 + g_.uniform(0, 4); L_ = g_.uniform(L0, L1); an = g_.uniform(-0.25, 0.25)
        p0 = (int(x0_), int(y0_)); p1 = (int(x0_ + L_ * np.cos(an)), int(y0_ + L_ * np.sin(an)))
        cv2.line(Dk, (p0[0], p0[1] - max(1, int(th))), (p1[0], p1[1] - max(1, int(th))), 255, max(1, int(round(th))), cv2.LINE_AA)
        cv2.line(M, p0, p1, 255, max(1, int(round(th))), cv2.LINE_AA)
    m_ = (cv2.GaussianBlur(M.astype(np.float32), (0, 0), 0.7) / 255 * alpha * SWP)[..., None]
    k_ = (cv2.GaussianBlur(Dk.astype(np.float32), (0, 0), 0.7) / 255 * alpha * 0.6 * SWP)[..., None]
    img = img * (1 - k_) + np.array([24, 32, 26], np.float32) * k_          # dark lip above (a little hollow)
    return img * (1 - m_) + GLINT * m_
if SWP.any():
    swf = cv2.GaussianBlur(SWP.astype(np.float32), (0, 0), 4 * K)[..., None] * (0.85 + 0.15 * fbm(30))[..., None]
    a = a * (1 - 0.32 * swf) + SWC * 0.32 * swf
    a = glints(a, 11.0, 6 * K, 13 * K, 1.4 * K, 0.6, 17)
a[water] = (77, 125, 154) if P['green'] else (213, 229, 240); a[top] = (60, 100, 126) if P['green'] else (154, 173, 183)
wm = cv2.GaussianBlur(cv2.dilate(water.astype(np.uint8), np.ones((round(5 * RS), round(5 * RS)), np.uint8)).astype(np.float32), (0, 0), 2 * RS)[..., None]
a = a * (1 - wm) + cv2.GaussianBlur(a, (0, 0), 1.0 * RS) * wm
img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); del a, v, wm, yy   # hi-res test: free the ground arrays (memory)

# ---------- vegetation (drawn at 2x, then softened) ----------
SS = 2; S = SS * K
G = Image.new('RGBA', (W * SS, H * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(G)
MULT = bool(P['mult'])
if MULT: F = Image.new('L', (W * SS, H * SS), 255); dF = ImageDraw.Draw(F)
INK, DARK, MID, LITE, UNDER = (50, 44, 20, 255), (86, 81, 52, 255), (118, 112, 82, 255), (150, 145, 108, 255), (70, 64, 35, 255)
if MULT: INK = (45, 40, 18, 255)
if P['green'] and P['tint']: INK, DARK, MID, LITE, UNDER = (30, 34, 14, 255), (58, 70, 34, 255), (84, 98, 50, 255), (120, 130, 70, 255), (44, 54, 24, 255)
wd = ndimage.distance_transform_edt(~cv2.resize(water.astype(np.uint8), (W // 8, H // 8), interpolation=cv2.INTER_NEAREST).astype(bool)) * 8
def wdist(x, y): return wd[min(int(y // 8), wd.shape[0] - 1), min(int(x // 8), wd.shape[1] - 1)]
fn = fbm(260) + fbm(90) * 0.6
_rd = ndimage.distance_transform_edt(~cv2.resize(RIV.astype(np.uint8), (W // 8, H // 8), interpolation=cv2.INTER_NEAREST).astype(bool)) * 8
fn += 0.9 * np.clip(1 - cv2.resize(_rd.astype(np.float32), (W, H)) / (90 * K), 0, 1)      # woods hug the rivers + creeks (not the sea coast)
thr = np.quantile(fn, 1 - P['forest'])
if WOODS is not None: fn = np.where(WOODS_IN, fn + 50.0, fn); thr = 40.0   # HANCOCK: clump centres only inside the historic woodlots
def jit(pts, s, amt=0.08): return [(x + rng.normal(0, amt) * s, y + rng.normal(0, amt) * s) for x, y in pts]
def streak(x, y, s):
    if MULT: dF.line([(x - 2 * s, y + 1 * s), (x + 14 * s, y + 2 * s)], fill=150, width=max(2, round(3 * s))); return
    d.line([(x - 2 * s, y + 1 * s), (x + 14 * s, y + 2 * s)], fill=(60, 55, 30, 110), width=max(2, round(3 * s)))
def dome(x, y, s, wet=False):                                   # mushroom dome ~21x15 screen px: thick dark arch, light hollow inside, open base, dark base smudge
    rx, ry = 8.5 * s * rng.uniform(0.85, 1.15) * (0.8 if wet else 1), 8.5 * s * rng.uniform(0.85, 1.12) * (0.8 if wet else 1); bump = rng.uniform(0, 6.28); lean = rng.uniform(-0.25, 0.25); arch = []
    cy = y - ry * 0.95
    for i in range(55):                                # lumpy ~300-degree crown, open at the bottom-left where the trunk goes
        t = 0.6 * np.pi + 1.8 * np.pi * i / 54; sc = 1 + 0.18 * abs(np.sin(1.5 * (t - 0.6 * np.pi) * 2 + bump)) - 0.06
        arch.append((x + rx * np.cos(t) * sc - lean * rx * np.sin(t) * 0.3, cy + ry * 0.92 * np.sin(t) * sc))
    arch = jit(arch, s * 5, 0.05)
    if MULT:                                         # ink-and-wash on green: fills shade the turf, outline stays sepia
        dF.polygon(arch, fill=174 if wet else 186); dF.chord([x - rx * 0.6, cy - ry * 0.1, x + rx * 1.05, cy + ry * 1.05], -10, 120, fill=118 if wet else 135)   # MARION: swamp canopies darker
        d.line(arch, fill=INK, width=max(2, round(2.0 * s)), joint='curve')
        d.line([(x - rx * 0.1, cy + ry * 0.7), (x, y + 2 * s)], fill=INK, width=max(2, round(2 * s)))
        for k in range(2):
            r = rx * rng.uniform(0.22, 0.32); px, py = x + rng.uniform(0.05, 0.45) * rx, cy + rng.uniform(-0.55, -0.1) * ry
            st = rng.uniform(170, 220); d.arc([px - r, py - r * 0.75, px + r, py + r * 0.75], st, st + rng.uniform(100, 150), fill=INK, width=max(1, round(1.4 * s)))
        return
    d.polygon(arch, fill=(MID[:3] + (235,)) if P['green'] and P['tint'] else (128, 122, 84, 235))
    d.chord([x - rx * 0.6, cy - ry * 0.1, x + rx * 1.05, cy + ry * 1.05], -10, 120, fill=(50, 44, 20, 255))   # dark crescent lower right
    d.line(arch, fill=INK if P['green'] and P['tint'] else (40, 35, 14, 255), width=max(2, round(2.4 * s)), joint='curve')
    d.line([(x - rx * 0.1, cy + ry * 0.7), (x, y + 2 * s)], fill=(40, 35, 14, 255), width=max(2, round(2 * s)))
    for k in range(rng.integers(1, 3)):
        r = rx * rng.uniform(0.3, 0.42); px, py = x + rng.uniform(-0.35, 0.3) * rx, cy + rng.uniform(-0.4, 0.15) * ry
        st = rng.uniform(170, 220); d.arc([px - r, py - r * 0.75, px + r, py + r * 0.75], st, st + rng.uniform(120, 170), fill=(40, 35, 14, 255), width=max(1, round(1.6 * s)))
def pine(x, y, s):                                   # plain A-frame ~15x24 screen px, light left half, dark right half
    h, w = 21 * s * rng.uniform(0.9, 1.1), 8.5 * s * rng.uniform(0.9, 1.1)
    tp, l, r, m = (x + rng.normal(0, 0.8) * s, y - h), (x - w, y), (x + w, y), (x, y)
    if MULT:
        dF.polygon([tp, l, r], fill=135); dF.polygon([tp, l, (x - 0.3 * w, y)], fill=240); dF.line([(x - w * 0.6, y + 1 * s), (x + w * 1.6, y + 1.8 * s)], fill=140, width=max(2, round(2.6 * s)))
        d.line(jit([tp, l, r], s * 4) + [tp], fill=INK, width=max(1, round(1.3 * s)), joint='curve'); d.line([(x, y), (x, y + 2.5 * s)], fill=INK, width=max(1, round(1.6 * s)))
        return
    d.polygon([tp, l, r], fill=DARK); d.polygon([tp, l, (x - 0.3 * w, y)], fill=MID)
    d.line([((tp[0] + r[0]) / 2 - 1.5 * s, (tp[1] + y) / 2 + 2 * s), (x + w * 0.45, y - 1 * s)], fill=INK, width=max(1, round(1.3 * s)))
    d.line([(x - w * 0.6, y + 1 * s), (x + w * 1.6, y + 1.8 * s)], fill=(44, 39, 16, 200), width=max(2, round(2.6 * s)))
    d.line(jit([tp, l, r], s * 4) + [tp], fill=INK, width=max(1, round(1.3 * s)), joint='curve')
    d.line([(x, y), (x, y + 2.5 * s)], fill=INK, width=max(1, round(1.6 * s)))
# clump centres by dart throwing inside the woods field; one tree type per clump
clumps = []; tries = 0
if WOODS is not None:   # r2: one clump seeded in every woodlot first (a small grove / the copse is too small for the dart throwing to find)
    _lab, _nl = ndimage.label(WOODS[::4, ::4])
    for _i in range(1, _nl + 1):
        _ys, _xs = np.nonzero(_lab == _i); _cy, _cx = _ys.mean() * 4 + 2, _xs.mean() * 4 + 2
        _k = int(np.argmin((_ys * 4 - _cy) ** 2 + (_xs * 4 - _cx) ** 2)); _cx, _cy = _xs[_k] * 4 + 2.0, _ys[_k] * 4 + 2.0   # nearest woodlot px to its centroid
        _rr = min(rng.uniform(30, 60) * K, max(12.0, np.sqrt(len(_ys) * 16 / np.pi) * 1.1))
        clumps.append((_cx, _cy, _rr, 'dome'))
while tries < 60000:
    tries += 1; x, y = rng.uniform(30, W - 30), rng.uniform(60, H - 20)
    if fn[int(y), int(x)] < thr or wdist(x, y) < 10 * K or KEEP[int(y), int(x)] or SWP[int(y), int(x)]: continue   # MARION: swamp woods are placed below
    R = rng.uniform(30, 60) * K
    if any((x - cx) ** 2 + (y - cy) ** 2 < (R + cr + rng.uniform(15, 50) * K) ** 2 for cx, cy, cr, _ in clumps): continue
    clumps.append((x, y, R, 'pine' if rng.random() < 0.45 else 'dome'))
trees, hatch = [], []
for cx, cy, R, t in clumps:
    step = (17 if t == 'pine' else 12.5) * K; ang = rng.uniform(0, 6.28); rng_k = rng.integers(3, 6); lob = rng.uniform(0.3, 0.5)
    for yy_ in np.arange(cy - R, cy + R, step * (0.65 if t == 'pine' else 0.7)):
        for xx_ in np.arange(cx - R * 1.2, cx + R * 1.2, step):
            x, y = xx_ + rng.uniform(-0.45, 0.45) * step, yy_ + rng.uniform(-0.45, 0.45) * step
            if rng.random() < (0.2 if t == 'pine' else 0.06): continue
            dx, dy = (x - cx) / (R * 1.2), (y - cy) / R; th = np.arctan2(dy, dx)
            if dx * dx + dy * dy > (1 + lob * np.sin(rng_k * th + ang) + 0.15 * np.sin(7 * th)) ** 2 or wdist(x, y) < (19 if t == 'pine' else 14) * K or KEEP[min(int(y), H - 1), min(int(x), W - 1)] or SWP[min(int(y), H - 1), min(int(x), W - 1)]: continue
            if WOODS is not None and not WOODS[min(max(int(y), 0), H - 1), min(max(int(x), 0), W - 1)]: continue   # HANCOCK: trees stay inside the woodlot
            trees.append((y, x, t))
    for k in range(rng.integers(8, 14)):
        y = cy + rng.uniform(0.3, 1.1) * R; x0 = cx + rng.uniform(-1.0, 0.7) * R
        hatch.append((x0, y, rng.uniform(10, 30) * K))
for _ in range(8 if WOODS is None else 0):            # a few lone pines near clumps (none when the woodlots are given)
    cx, cy, R, _t = clumps[rng.integers(0, len(clumps))]; x, y = cx + rng.uniform(-1, 1) * (R + 60 * K), cy + rng.uniform(-1, 1) * (R + 40 * K)
    if 0 < x < W and 0 < y < H and wdist(x, y) > 14 * K: trees.append((y, x, 'pine'))
# MARION: the cypress swamp = dense dark domes on a jittered grid (gaps let the water glints show), right down to the river bank
_st = 12.5 * K
for yy_ in np.arange(20, H - 10, _st * 0.72):
    for xx_ in np.arange(20, W - 10, _st):
        x, y = xx_ + rng.uniform(-0.45, 0.45) * _st, yy_ + rng.uniform(-0.45, 0.45) * _st
        xi, yi = min(int(x), W - 1), min(int(y), H - 1)
        if not SWP[yi, xi] or KEEP[yi, xi] or wdist(x, y) < 6 * K or rng.random() < 0.48: continue
        trees.append((y, x, 'wet'))
for x0, y, L in hatch:
    if MULT: dF.line([(x0 * SS, y * SS), ((x0 + L) * SS, y * SS)], fill=150, width=max(2, round(1.7 * S)))
    else: d.line([(x0 * SS, y * SS), ((x0 + L) * SS, y * SS)], fill=(70, 64, 35, 120), width=max(2, round(2.2 * S)))
for y, x, t in sorted(trees, key=lambda p: p[0]):
    s = S * rng.uniform(0.88, 1.12); streak(x * SS, y * SS, s); (pine(x * SS, y * SS, s) if t == 'pine' else dome(x * SS, y * SS, s, wet=(t == 'wet')))
# grass patches: faint long hatch rows first, calligraphic tufts sitting on them
def blade(x, y, h, bend, s):
    pts_l, pts_r = [], []
    for i in range(9):
        t = i / 8; px = x + bend * t ** 3; py = y - h * t; wdt = ((1.4 if MULT else 1.2) - (1.15 if MULT else 0.95) * t) * s
        pts_l.append((px - wdt, py)); pts_r.append((px + wdt, py))
    d.polygon(pts_l + pts_r[::-1], fill=(40, 36, 16, 255) if MULT else (50, 44, 20, 255))
def tuft(x, y, s):                                     # mixed asymmetric glyphs: hooked 'fr', straight 'il', curling fan
    kind = rng.choice(3, p=[0.15, 0.15, 0.7]) if MULT else rng.choice(3, p=[0.33, 0.33, 0.34]); h0 = rng.uniform(12, 16) * s * (1.25 if MULT else 1)
    if kind == 0:
        blade(x, y, h0, rng.choice([-1, 1]) * rng.uniform(0, 3) * s, s); blade(x + 1 * s, y - h0 * 0.45, h0 * 0.45, rng.choice([-1, 1]) * rng.uniform(7, 11) * s, s * 0.8)
    elif kind == 1:
        for k in range(rng.choice([2, 3])): blade(x + k * 2.6 * s, y, h0 * rng.uniform(0.7, 1.0), rng.uniform(-1.5, 1.5) * s, s)
    else:
        nb = rng.choice([3, 4]) if MULT else rng.choice([2, 3, 4], p=[0.35, 0.4, 0.25])
        for k in range(nb):
            o = (k - (nb - 1) / 2); sg = np.sign(o) if (o != 0 and rng.random() < 0.7) else rng.choice([-1, 1])
            blade(x + o * 2.2 * s, y, h0 * rng.uniform(0.7, 1.05), (sg * rng.uniform(7, 11) if abs(o) >= 0.5 else rng.uniform(-1.5, 1.5)) * s, s)
n = tries = 0
while n < P['patches'] and tries < 20000:
    tries += 1; x, y = rng.uniform(80, W - 200 * K), rng.uniform(80, H - 80)
    f = fn[int(y), int(x)]
    if f > thr - 0.1 or wdist(x, y) < 25 * K: continue
    pw, ph = rng.uniform(110, 170) * K, rng.uniform(70, 100) * K
    rows = rng.integers(7, 12)
    for j in range(rows):
        ry_ = y + j * 7 * K * rng.uniform(0.9, 1.2); x0 = x + rng.uniform(-0.15, 0.3) * pw; L = rng.uniform(25, 60) * K
        if MULT: dF.line([(x0 * SS, ry_ * SS), (min(x0 + L, x + pw) * SS, ry_ * SS)], fill=165, width=max(2, round(1.7 * S)))
        else: d.line([(x0 * SS, ry_ * SS), (min(x0 + L, x + pw) * SS, ry_ * SS)], fill=(105, 100, 66, 150), width=max(2, round(1.7 * S)))
    for k in range(rng.integers(6, 13)):
        j = rng.integers(0, rows); tuft((x + rng.uniform(0, pw)) * SS, (y + j * 7 * K) * SS, S * rng.uniform(0.85, 1.1))
    n += 1
story_draw(d, SS, (45, 40, 18))
G = G.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur((0.5 if MULT else 0.8) * K))
Ga = np.asarray(G).copy(); Ga[water, 3] = 0; G = Image.fromarray(Ga); del Ga                # no ink over the water
if MULT:
    Fa = np.asarray(F.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.5 * K))).astype(np.float32)[..., None] / 255
    Fa[water] = 1.0
    img = Image.fromarray(np.clip(np.asarray(img).astype(np.float32) * Fa, 0, 255).astype(np.uint8)); del Fa, F
img.paste(G, (0, 0), G); del G, fn, _rd; img = Image.fromarray(carve(np.asarray(img).astype(np.float32), water).astype(np.uint8)); img.save(out, quality=92); print(out, 'clumps', len(clumps), 'trees', len(trees), 'patches', n)

# ---------- CLOSE battle look (same woods + rivers; tuned for s ~ 3): mossy turf, top-down canopies; vignette is done in CSS ----------
if P['close']:
    q0 = 1 / 1.5; q = q0 * RS                          # screen px -> image px at s ~ 3 (q0: the 5760 value, for the fine turf noise)
    lum = 5 * fbm(max(0.5, 0.7 * q0)) + 4 * fbm(1.6 * q0) + 3 * fbm(5 * q0) + 2.5 * fbm(40 * q0)
    fl = fbm(3 * q0); sp = (fbm(1.0) > 1.4)[..., None]
    c = np.stack([106 + lum + fl * 4, 111 + lum - fl, 61 + lum * 0.75 - fl * 2], -1) + sp * np.array([6, 0, -4], np.float32); del sp
    c = story_paint(c, close=True)
    bank = (cv2.dilate(water.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0) & ~water
    bs = cv2.GaussianBlur(sh2(water, round(2 * K), round(1.5 * K)).astype(np.float32) * (~water), (0, 0), 2 * RS)[..., None]
    c = c * (1 - 0.35 * bs); c[water] = (77, 125, 154); c[top] = (60, 100, 126)
    if SWP.any():   # MARION: dark wet ground under the swamp canopies + glints (seen between the crowns)
        swf = cv2.GaussianBlur(SWP.astype(np.float32), (0, 0), 3)[..., None] * (0.85 + 0.15 * fbm(20))[..., None]
        c = c * (1 - 0.6 * swf) + np.array([34, 48, 46], np.float32) * 0.6 * swf
        c = glints(c, 9.0, 5, 12, 1.3, 0.55, 29)
    img = Image.fromarray(np.clip(c, 0, 255).astype(np.uint8))
    G = Image.new('RGBA', (W * SS, H * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(G)
    Sh = Image.new('L', (W * SS, H * SS), 0); ds = ImageDraw.Draw(Sh)
    cans = []
    ctrees = [(y + rng.uniform(-14, 14) * K, x + rng.uniform(-16, 16) * K, t) for y, x, t in trees for _ in range((1 + int(rng.random() < 0.6)) if t == 'wet' else 3)]
    ctrees = [p_ for p_ in ctrees if wdist(p_[1], p_[0]) > (5 if p_[2] == 'wet' else 9) * K and not KEEP[min(max(int(p_[0]), 0), H - 1), min(max(int(p_[1]), 0), W - 1)]]   # MARION r2: lanes stay clear
    for y, x, t in ctrees:
        R = rng.uniform(12, 20) * q * SS * (0.85 if t == 'pine' else 0.82 if t == 'wet' else 1); X, Y = x * SS, y * SS
        cs = [(X + rng.uniform(-0.45, 0.45) * R, Y + rng.uniform(-0.45, 0.45) * R, R * rng.uniform(0.3, 0.8)) for _ in range(rng.integers(8, 15))]
        cans.append((cs, t == 'wet'))
        for cx, cy, r in cs: ds.ellipse([cx - r + 3 * SS * q, cy - r + 3 * SS * q, cx + r + 3 * SS * q, cy + r + 3 * SS * q], fill=255)
    Sh = Sh.resize((W, H), Image.BILINEAR).filter(ImageFilter.GaussianBlur(6 * q))
    img = Image.composite(Image.new('RGB', (W, H), (15, 20, 10)), img, Sh.point(lambda v: int(v * 0.35)))
    # MARION: swamp crowns (wet) in darker, cooler greens (bald cypress / tupelo), upland crowns unchanged
    for cs, wt_ in cans:                               # dark rim on the south-east half of each lobe
        for cx, cy, r in cs: d.ellipse([cx - r + 1.2 * SS * q, cy - r + 1.2 * SS * q, cx + r + 1.2 * SS * q, cy + r + 1.2 * SS * q], fill=(24, 36, 28, 255) if wt_ else (34, 44, 24, 255))
    for cs, wt_ in cans:
        for cx, cy, r in cs: d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(34, 50, 38, 255) if wt_ else (46, 58, 32, 255))
    for cs, wt_ in cans:                               # lit north-west disc + stipple only inside it
        for cx, cy, r in cs:
            lx, ly, lr = cx - 0.25 * r, cy - 0.25 * r, r * 0.7
            d.ellipse([lx - lr, ly - lr, lx + lr, ly + lr], fill=(48, 66, 48, 160) if wt_ else (62, 76, 40, 160))
            for k in range(rng.integers(3, 8)):
                a_, rr = rng.uniform(0, 6.28), lr * np.sqrt(rng.uniform(0, 1)); pr = max(1.0, rng.uniform(0.7, 1.4) * q) * SS
                px, py = lx + rr * np.cos(a_), ly + rr * np.sin(a_); d.ellipse([px - pr, py - pr, px + pr, py + pr], fill=(60, 80, 58, 220) if wt_ else (74, 90, 48, 220))
    story_draw(d, SS, (45, 40, 18), close=True)
    G = G.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.5)); _Ga = np.asarray(G).copy(); _Ga[water, 3] = 0; G = Image.fromarray(_Ga); img.paste(G, (0, 0), G)
    img = Image.fromarray(carve(np.asarray(img).astype(np.float32), water).astype(np.uint8))
    img.save(P['close'], quality=92); print(P['close'])
