"""Water for the Marion Style W basemaps (copy of the Yorktown kit water.py; MARION: per-river masks RIVMASK for kit/swamp.py, hand ponds,
creek mouths tied to the river they drain into; the land mask is elevation > 0.5 m, so no modern reservoir is ever water).
Original: Coastal water for the Yorktown Style W basemaps (2e middle-ground carved blue, rivers/make_rivers.py palette BLUE_MIX 0.5).
build_water(map) -> (water, rivers): bool masks on the 5760 x 3240 basemap grid
   water  = cleaned sea/estuaries from assets/<map>_land.png (smoothed coast, no piers / grids / dredged cuts / spoil islands /
            inland ponds and reservoirs) + the named rivers (NHD lines, kit/data/rivers_<map>.json) + a few det_riv creeks
   rivers = only the narrow river/creek channels (woods may hug these, not the sea coast)
carve(rgb, water, seed) -> rgb painted with the carved middle-blue water: groove banks lit from the NW (dark wall + light rim),
   feathered darker bank band, thin soft dark edge, deeper tone offshore, faint shimmer streaks parallel to the banks."""
import json, math, os, sys
import numpy as np, cv2
from PIL import Image, ImageDraw
from scipy import ndimage
from skimage.morphology import skeletonize

HERE = os.path.dirname(os.path.abspath(__file__))
YT = os.path.dirname(HERE)
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, "data"))
from proj import ll2px, MW, MH, IW, R as RS  # noqa  (hi-res test: MW image width, IW image px per world px, RS = MW / 5760)
from places import MAPS  # noqa
Image.MAX_IMAGE_PIXELS = None
W, H = MW, MH
RIVMASK = {}   # MARION: name -> bool mask of that river's channel (kit/swamp.py)

# 2e palette (make_rivers.py): muted grey-blue mixed 50/50 with the Style W blue
OB = np.array([77, 125, 154], np.float32)
MIX = lambda muted, old: muted * 0.5 + old * 0.5
WATER = MIX(np.array([112, 119, 102], np.float32), OB)
WATER_DEEP = MIX(np.array([88, 98, 90], np.float32), OB * 0.84)
SHIMMER = MIX(np.array([132, 140, 130], np.float32), np.minimum(OB * 1.22, 255))
DARK = np.array([34, 38, 20], np.float32)
LIGHT = np.array([168, 170, 146], np.float32)
LDIR = np.array([-1.0, -1.0, 1.1]); LDIR /= np.linalg.norm(LDIR)


def disk(r):
    r = max(1, int(round(r))); return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))


def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t)


def vnoise(cell, rng):
    g = rng.standard_normal((H // cell + 3, W // cell + 3)).astype(np.float32)
    n = cv2.resize(g, (W + 2 * cell, H + 2 * cell), interpolation=cv2.INTER_CUBIC)[cell:cell + H, cell:cell + W]
    return n / (n.std() + 1e-6)


def smooth_line(p, step=6.0):
    """Catmull-Rom through the hand-traced points, resampled every ~step image px (no straight kinks)"""
    if len(p) < 3: return p
    ext = [p[0]] + list(p) + [p[-1]]; out = []
    for i in range(1, len(ext) - 2):
        p0, p1, p2, p3 = [np.array(v, float) for v in ext[i - 1:i + 3]]; n = max(2, int(np.hypot(*(p2 - p1)) / step))
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(tuple(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3)))
    out.append(tuple(p[-1])); return out


def build_water(m):
    C = MAPS[m]; wc = C["water"]
    land = np.asarray(Image.open(f"{YT}/assets/{m}_land.png").convert("L")).astype(np.float32) / 255
    land = cv2.resize(land, (W, H), interpolation=cv2.INTER_LINEAR)
    land = cv2.GaussianBlur(land, (0, 0), wc["blur"] * RS) > 0.5
    land = cv2.morphologyEx(land.astype(np.uint8), cv2.MORPH_OPEN, disk(wc["pier"] * RS)).astype(bool)        # piers, jetties, causeways
    sea = cv2.morphologyEx((~land).astype(np.uint8), cv2.MORPH_OPEN, disk(wc["chan"] * RS)).astype(bool)        # dredged cuts, canals, thin modern channels
    lab, n = ndimage.label(~sea)                                                                              # spoil islands / small islets -> water
    if n:
        sz = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1)); small = np.isin(lab, 1 + np.nonzero(sz < wc["island"] * RS * RS)[0]); sea |= small
    lab, n = ndimage.label(sea)                                                                               # inland ponds + modern reservoirs go
    if n:
        sz = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
        edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
        keep = [i + 1 for i in range(n) if sz[i] >= wc["lake"] * RS * RS or (i + 1) in edge]
        sea = np.isin(lab, keep)
    for la0, la1, lo0, lo1 in wc.get("dry", []):                                                            # named modern reservoirs -> land
        x0, y0 = ll2px(m, la1, lo0); x1, y1 = ll2px(m, la0, lo1)
        sea[max(0, int(y0 * IW)):int(y1 * IW), max(0, int(x0 * IW)):int(x1 * IW)] = False
    sea = cv2.GaussianBlur(sea.astype(np.float32), (0, 0), 1.5 * RS) > 0.5
    if wc.get("nosea"): sea[:] = False   # MARION: inland maps have no sea; DEM tile seams (0 m columns) would otherwise read as edge-to-edge water
    riv = np.zeros((H, W), np.uint8)
    rj = f"{HERE}/data/rivers_{m}.json"
    RIVMASK.clear()
    if C["rivers"] and os.path.exists(rj):
        R = json.load(open(rj)); im = Image.new("L", (W, H), 0); d = ImageDraw.Draw(im)
        for ri, (name, hw, (la0, la1, lo0, lo1)) in enumerate(C["rivers"]):
            hw = hw * RS   # half-width in 5760-image px -> this image
            one = Image.new("L", (W, H), 0); d1 = ImageDraw.Draw(one); ends = []
            for seg in R.get(name, []):
                # split a segment where it leaves the keep box (no straight jumps across the gap)
                run = []
                if name.endswith("1780") and len(seg) > 6:   # MARION r2: TIGER county lines are sawtoothed: 5-point moving average
                    _a = np.array(seg, float); _k = np.ones(5) / 5; _s = _a.copy(); _s[2:-2, 0] = np.convolve(_a[:, 0], _k, 'valid'); _s[2:-2, 1] = np.convolve(_a[:, 1], _k, 'valid'); seg = _s.tolist()
                for pt in seg + [None]:
                    la, lo = pt if pt else (None, None)
                    if la is not None and la0 <= la <= la1 and lo0 <= lo <= lo1: run.append((ll2px(m, la, lo)[0] * IW, ll2px(m, la, lo)[1] * IW)); continue
                    if len(run) > 1:
                        for dd in (d, d1): dd.line(run, fill=255, width=int(round(2 * hw)), joint="curve")
                        for p in run[:1] + run[-1:]:
                            for dd in (d, d1): dd.ellipse([p[0] - hw, p[1] - hw, p[0] + hw, p[1] + hw], fill=255)
                        ends += [run[0], run[-1]]
                    run = []
                    if la is None: break
            # MARION: tie a creek to the river it drains into (NHD stops it at today's lake shore / a gap): the end nearest the water drawn so far
            if ri > 0 and ends:
                cur = np.asarray(im) > 0; one_a = np.asarray(one) > 0; others = cur & ~cv2.dilate(one_a.astype(np.uint8), disk(hw + 2)).astype(bool)
                if others.any():
                    dist, (iy, ix) = ndimage.distance_transform_edt(~others[::4, ::4], return_indices=True)
                    ends = [p for p in ends if 8 * RS < p[0] < W - 8 * RS and 8 * RS < p[1] < H - 8 * RS]   # an end at the map edge is not a mouth (and negative px would wrap)
                    best = min(ends, key=lambda p: dist[int(p[1] // 4), int(p[0] // 4)]) if ends else None
                    by, bx = (int(best[1] // 4), int(best[0] // 4)) if best else (0, 0)
                    if best and 2 * RS < dist[by, bx] * 4 < C.get("tie", 260) * RS:
                        q = (ix[by, bx] * 4 + 2, iy[by, bx] * 4 + 2)
                        for dd in (d, d1): dd.line([best, q], fill=255, width=int(round(2 * hw)))
            RIVMASK[name] = np.asarray(one) > 0
        riv = np.asarray(im).copy()
        riv = (cv2.GaussianBlur(riv.astype(np.float32), (0, 0), 1.2 * RS) > 110).astype(np.uint8)
    if C["creeks"]:   # a few long creeks from det_riv (Style W recipe: skeleton, prune spurs, keep the longest), narrow constant width
        det = np.asarray(Image.open(f"{YT}/assets/media/{m}_det_riv.png"))[..., 3] > 25
        det &= ~cv2.dilate(sea.astype(np.uint8), disk(30)).astype(bool)
        h = cv2.resize(det.astype(np.uint8), (W // 2, H // 2), interpolation=cv2.INTER_AREA) > 0
        sk = skeletonize(np.pad(h, 120, mode="edge")); k3 = np.ones((3, 3), np.uint8)
        for _ in range(160):
            nb = cv2.filter2D(sk.astype(np.uint8), -1, k3, borderType=cv2.BORDER_CONSTANT) - sk; sk = sk & ~(nb <= 1)
        sk = sk[120:-120, 120:-120]
        lab, n = ndimage.label(sk, structure=np.ones((3, 3)))
        if n:
            ln = ndimage.sum(sk, lab, range(1, n + 1)); keep = 1 + np.argsort(ln)[::-1][:C["creeks"]]
            if C.get("creek_pick"):   # keep only the named creeks: the skeleton component nearest each named point
                ys, xs = np.nonzero(sk); keep = []
                for la, lo in C["creek_pick"]:
                    px, py = ll2px(m, la, lo); i = int(np.argmin((xs - px) ** 2 + (ys - py) ** 2)); keep.append(lab[ys[i], xs[i]])
                keep = np.array(sorted(set(keep)))
            sk = np.isin(lab, keep[ln[keep - 1] > 150])
            full = cv2.resize(sk.astype(np.uint8), (W, H), interpolation=cv2.INTER_NEAREST)
            dist = cv2.distanceTransform((1 - (cv2.GaussianBlur(full.astype(np.float32), (0, 0), 2.5) > 0.06)).astype(np.uint8), cv2.DIST_L2, 5)
            creek = cv2.GaussianBlur(cv2.GaussianBlur(dist, (0, 0), 6) - 2.6, (0, 0), 1.5) <= 0
            # tie each creek to the river it drains into (the coast smoothing can leave a gap at the mouth)
            dsea, (iy, ix) = ndimage.distance_transform_edt(~sea, return_indices=True)
            lab2, n2 = ndimage.label(full, structure=np.ones((3, 3)))
            cim = Image.fromarray(creek.astype(np.uint8) * 255); cd = ImageDraw.Draw(cim)
            for k in range(1, n2 + 1):
                ys, xs = np.nonzero(lab2 == k); j = int(np.argmin(dsea[ys, xs]))
                if dsea[ys[j], xs[j]] < 260: cd.line([(xs[j], ys[j]), (ix[ys[j], xs[j]], iy[ys[j], xs[j]])], fill=255, width=6)
            creek = np.asarray(cim) > 0
            riv |= creek.astype(np.uint8)
    for i, poly in enumerate(C.get("ponds", [])):   # MARION: hand-set ponds / oxbow lakes (Scott's Lake)
        im = Image.new("L", (W, H), 0); ImageDraw.Draw(im).polygon([(ll2px(m, la, lo)[0] * IW, ll2px(m, la, lo)[1] * IW) for la, lo in poly], fill=255)
        pm = cv2.GaussianBlur(np.asarray(im).astype(np.float32), (0, 0), 2.0 * RS) > 110; riv |= pm.astype(np.uint8); RIVMASK[f"pond{i}"] = pm
    if C.get("wet"):   # hand-set water the land mask misses at this zoom (New York harbour, the East River): (half-width image px, [(lat, lon), ...])
        im = Image.new("L", (W, H), 0); d = ImageDraw.Draw(im)
        for hw, pts in C["wet"]:
            hw = hw * RS; q = smooth_line([(ll2px(m, la, lo)[0] * IW, ll2px(m, la, lo)[1] * IW) for la, lo in pts], 6.0 * RS)   # MARION: hand traces drawn as smooth curves; d.line(q, fill=255, width=int(2 * hw), joint="curve")
            for p in q: d.ellipse([p[0] - hw, p[1] - hw, p[0] + hw, p[1] + hw], fill=255)
            one = Image.new("L", (W, H), 0); ImageDraw.Draw(one).line(q, fill=255, width=int(2 * hw), joint="curve"); RIVMASK[f"wet{len([k for k in RIVMASK if k.startswith('wet')])}"] = np.asarray(one) > 0
        riv |= (cv2.GaussianBlur(np.asarray(im).astype(np.float32), (0, 0), 1.5 * RS) > 110).astype(np.uint8)   # MARION: creeks, not sea (woods may hug them)
    water = sea | riv.astype(bool)
    return water, riv.astype(bool) & ~cv2.erode(sea.astype(np.uint8), disk(2 * RS)).astype(bool)


def carve(img, water, seed=5):
    """img float32 HxWx3 (0..255); returns the carved-water composite (float32)."""
    rng = np.random.default_rng(seed)
    wm = water.astype(np.uint8)
    dl = cv2.distanceTransform(1 - wm, cv2.DIST_L2, 5)            # land px: distance to water
    dw = cv2.distanceTransform(wm, cv2.DIST_L2, 5)                # water px: distance to the shore
    dl, dw = dl / RS, dw / RS                                      # hi-res test: distances in 5760-image px (same carved look in world px)
    sd = dl - dw                                                   # signed: + land, - water
    # bigness (0 creek .. 1 wide water) from the local channel half-width
    small = cv2.resize(dw, (W // 8, H // 8), interpolation=cv2.INTER_AREA)
    hwl = cv2.resize(ndimage.maximum_filter(small, int(round(9 * RS))), (W, H), interpolation=cv2.INTER_LINEAR)
    big = smoothstep(3.0, 12.0, hwl); del dl, small, hwl   # (memory)
    # carved groove height field, lit from the NW
    bank_w = 3.0 + 4.0 * big; depth = 1.0 + 1.2 * big
    h = -depth * (1 - smoothstep(-0.6, bank_w, sd)) - 0.35 * (1 - smoothstep(0, bank_w + 4, sd)) * (0.4 + big)
    hs = cv2.GaussianBlur(h, (0, 0), 0.9 * RS)
    gx = cv2.Sobel(hs, cv2.CV_32F, 1, 0, ksize=3) / 8 * RS; gy = cv2.Sobel(hs, cv2.CV_32F, 0, 1, ksize=3) / 8 * RS
    nx, ny = -gx * 2.6, -gy * 2.6; nn = np.sqrt(nx * nx + ny * ny + 1)
    shade = np.clip(((nx * LDIR[0] + ny * LDIR[1] + LDIR[2]) / nn - LDIR[2]) * 1.1, -0.30, 0.26)
    del gx, gy, nx, ny, nn, hs, h
    # bank band (mostly on the NW bank), light lip on the SE bank
    dg = cv2.GaussianBlur(sd, (0, 0), 2.0 * RS)
    ddx = cv2.Sobel(dg, cv2.CV_32F, 1, 0, ksize=3); ddy = cv2.Sobel(dg, cv2.CV_32F, 0, 1, ksize=3)
    side = np.clip((ddx + ddy) / 1.414 / np.maximum(np.hypot(ddx, ddy), 1e-3), -1, 1)   # on land: +1 water lies to the NW... flip below
    side = -side
    del ddx, ddy, dg
    band_w = 8.0 + 8.0 * big
    band = (1 - smoothstep(0, band_w, sd)) * (0.15 + 0.05 * big) * (1 + 0.25 * vnoise(int(25 * RS), rng)) * (sd > 0)
    band *= 1 + 0.65 * side
    halo = (1 - smoothstep(1.0, 7.0 + 4.0 * big, sd)) * 0.13 * np.clip(-side, 0, 1) * (sd > 0)
    # water colour: deeper away from the shore, faint shimmer streaks parallel to the banks (kept near the shore on open water)
    deep = smoothstep(2.0, 40.0, dw) * (0.35 + 0.4 * big)
    vn60 = vnoise(int(60 * RS), rng)
    streak = (0.5 + 0.5 * np.sin(2 * np.pi * dw / 5.5 + vnoise(int(90 * RS), rng) * 1.2)) ** 6
    shim = streak * smoothstep(0.2, 1.4, vnoise(int(70 * RS), rng)) * (0.05 + 0.18 * big) * (1 - smoothstep(30, 90, dw)) * (dw > 1.5)
    del streak
    res = None
    for y0 in range(0, img.shape[0], 256):   # hi-res test: the per-pixel composite in row strips (same maths, a fraction of the memory)
        sl = slice(y0, y0 + 256); dp, sh_, sd_ = deep[sl], shim[sl], sd[sl]
        wcol = WATER[None, None] * (1 - dp[..., None]) + WATER_DEEP[None, None] * dp[..., None]
        wcol = wcol * (1 + 0.018 * vn60[sl])[..., None]
        wcol = wcol * (1 - sh_[..., None]) + SHIMMER * sh_[..., None]
        walpha = np.clip(0.5 - sd_ * RS, 0, 1)[..., None]   # the 1-px anti-aliased water edge stays 1 image px
        g = img[sl] * (1 - band[sl][..., None]); g = g * (1 - halo[sl][..., None]) + LIGHT * halo[sl][..., None]
        out = g * (1 - walpha) + wcol * walpha
        pos = np.clip(shade[sl], 0, None)[..., None]; neg = np.clip(-shade[sl], 0, None)[..., None]
        out = out * (1 - neg) + DARK * neg
        edge = np.exp(-((sd_ - 0.4) / (1.1 + 0.6 * big[sl])) ** 2) * (0.26 + 0.14 * np.clip(side[sl], 0, 1))
        out = out * (1 - edge[..., None]) + DARK * edge[..., None]
        out = out * (1 - pos) + LIGHT * pos
        o = np.clip(out, 0, 255)
        if res is None: res = np.empty(img.shape, o.dtype)
        res[sl] = o
    return res


if __name__ == "__main__":
    m = sys.argv[1]; wt, rv = build_water(m)
    Image.fromarray((wt * 255).astype(np.uint8)).resize((1440, 810)).save(sys.argv[2] if len(sys.argv) > 2 else f"/tmp/{m}_water.png")
    print(m, "water %.1f%%" % (100 * wt.mean()), "rivers px", int(rv.sum()))
