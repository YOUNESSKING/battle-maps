"""STYLE_LOCK 2j: the map on the desk ("only the important places"). Port of research/style_tests/map_six_places/make_map.py (the approved picture) to the film's sheets.
Called by `python3 desk/make_sheet.py <map>` when desk/places_<map>.json has "look": "2j". Same plate (5760 x 3240 = 2 x map px), same output files, so every scene's
coordinates stay valid. Everything PAINTED (roads, lanes, border, towns, ridge, key plate) goes into sheet.jpg at one size; places.json carries only the NAMES (and the
one dot marker), which follow the view. A place with no `name` in the config keeps its key (scenes list it) but has no label at all.
All px constants of the test are print px (3 per map px); here q = 2/3 turns them into plate px; `fs` = the sheet's own size factor for painted things."""
import json, math, os, shutil, sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
K = os.path.dirname(os.path.abspath(__file__)); KM = os.path.dirname(K); R = os.path.dirname(KM); L = Image.LANCZOS; W, H = 5760, 3240; Q = 2 / 3
sys.path[:0] = [f"{KM}/kit", f"{KM}/kit/data"]
from proj import ll2px, px2ll
FONT = f"{KM}/kit/fonts/eb-garamond-latin-600-normal.ttf"; TITLE = f"{K}/assets/cinzel700.ttf"
BORDER_RGB = (206, 190, 150); BORDER_A = 0.72; CREAM = (239, 227, 200, 255); INK = (43, 33, 24, 255)
E = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * max(1, int(round(r))) + 1,) * 2)
soft = lambda m, s: cv2.GaussianBlur(m.astype(np.float32), (0, 0), max(.3, s))
def chaikin(p, n=3):
    for _ in range(n):
        q = [p[0]]
        for a, b in zip(p, p[1:]): q += [(.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]), (.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1])]
        p = q + [p[-1]]
    return p
class Line:
    def __init__(s, p): s.p = np.array(p, float); d = np.hypot(*np.diff(s.p, axis=0).T); k = np.r_[True, d > 1e-9]; s.p = s.p[k]; s.c = np.r_[0, np.cumsum(np.hypot(*np.diff(s.p, axis=0).T))]; s.n = s.c[-1]
    def at(s, t): return np.array([np.interp(t, s.c, s.p[:, 0]), np.interp(t, s.c, s.p[:, 1])]).T
def paint(m, C):
    """the plate with everything that is painted on it; returns (RGB image, {town key: (half w, half h) in plate px})"""
    fs = C.get("fs", 1.0); q = Q * fs; RW = 46 * q; BW = max(5, 10 * Q)
    src = next(f"{R}/{p}" for p in C["plate"] if os.path.exists(f"{R}/{p}")); b = np.asarray(Image.open(src).convert("RGB")).astype(np.float32); assert b.shape[:2] == (H, W); mx = b.max(2)
    PX = lambda ll: tuple(2 * v for v in ll2px(m, *ll)); G = json.load(open(f"{KM}/research/GEO.json"))
    water = np.asarray(Image.open(f"{KM}/kit/data/masks_{m}/rivers_w.png").convert("L")) > 100; protect = cv2.dilate(water.astype(np.uint8), E(3))
    # ---- ground: the slow colour of the real ground + grain borrowed from a clean patch
    tree1 = cv2.dilate(cv2.morphologyEx((mx < 58).astype(np.uint8), cv2.MORPH_CLOSE, E(7)), E(2)); feat = cv2.dilate(((tree1 > 0) | water | (mx > 160)).astype(np.uint8), E(3)); sc = 4
    ws = cv2.resize(1 - feat.astype(np.float32), (W // sc, H // sc), interpolation=cv2.INTER_AREA); bs = cv2.resize(b * (1 - feat[..., None]).astype(np.float32), (W // sc, H // sc), interpolation=cv2.INTER_AREA)
    def nconv(sg): den = cv2.GaussianBlur(ws, (0, 0), sg); return cv2.GaussianBlur(bs, (0, 0), sg) / np.maximum(den, 1e-3)[..., None], den
    L1, d1 = nconv(7); L2, _ = nconv(30); a = np.clip(d1 / .3, 0, 1)[..., None]; low = cv2.resize(L1 * a + L2 * (1 - a), (W, H), interpolation=cv2.INTER_CUBIC); lowV = low.max(2)
    hp = b - cv2.GaussianBlur(b, (0, 0), 12); S = 200; ii = cv2.integral(feat); best = None
    for y in range(40, H - S - 40, 40):
        for x in range(40, W - S - 40, 40):
            if ii[y + S, x + S] - ii[y, x + S] - ii[y + S, x] + ii[y, x] == 0 and lowV[y + S // 2, x + S // 2] > 95:
                v = float(np.abs(hp[y:y + S, x:x + S]).max())
                if best is None or v < best[0]: best = (v, x, y)
    _, gx, gy = best; p = hp[gy:gy + S, gx:gx + S]; t2 = np.concatenate([p, p[::-1]], 0); t2 = np.concatenate([t2, t2[:, ::-1]], 1); GROUND = np.clip(low + np.tile(t2, (H // (2 * S) + 1, W // (2 * S) + 1, 1))[:H, :W], 0, 255); del low, hp, L1, L2
    dark = (((lowV - mx) > 20) & (cv2.dilate(water.astype(np.uint8), E(5)) == 0)).astype(np.uint8); body = cv2.morphologyEx(dark, cv2.MORPH_CLOSE, E(7)); tree = cv2.dilate(body, E(2))
    def erase(b, k): k = soft(k, 1.5)[..., None]; return b * (1 - k) + GROUND * k
    def band(ls, w_):
        im = Image.new("L", (W, H), 0); d = ImageDraw.Draw(im); w_ = max(1, int(round(w_)))
        for l in ls:
            l = [tuple(v) for v in l]; d.line(l, fill=255, width=w_, joint="curve"); [d.ellipse((u - w_ / 2, v - w_ / 2, u + w_ / 2, v + w_ / 2), fill=255) for u, v in (l[0], l[-1])]
        return (np.asarray(im.filter(ImageFilter.GaussianBlur(max(.6, w_ * .18)))) > 120).astype(np.uint8)
    # ---- roads: the sourced traces, joined; carolinas map px in the file, moved to this sheet through lat / lon
    conv = (lambda v: (2 * v[0], 2 * v[1])) if m == "carolinas" else (lambda v: PX(px2ll("carolinas", *v))); lines = []
    if C.get("roads_file"):                                                 # NEW FILM: its own traces {id: {"ll": [[lat, lon], ...], "source": ..., "acc_m": ...}}, path from the film folder
        conv = PX; RD = {k: {"map_px": v["ll"]} for k, v in json.load(open(f"{KM}/{C['roads_file']}")).items() if isinstance(v, dict) and "ll" in v}
    else: RD = json.load(open(f"{KM}/research/ROADS_carolinas_B.json")) if C.get("roads") else {}
    for r in C.get("roads", []):
        l = [tuple(v) for v in RD[r["id"]]["map_px"]]
        if r.get("cut_at"): u = RD[r["cut_at"]]["map_px"][0]; l = l[:min(range(len(l)), key=lambda i: math.dist(l[i], u)) + 1]
        if r.get("drop"): l = [v for i, v in enumerate(l) if i not in r["drop"]]
        if r.get("tail"): l = l[:-len(r["tail"])] + [tuple(v) for v in r["tail"]]                    # the end as traced, not led to the marker
        lines.append(chaikin([conv(v) for v in l]))
    road = band(lines, RW) if lines else np.zeros((H, W), np.uint8); lane = cv2.dilate(road, E(8 * q)); old = [[PX(v) for v in G["lines"][k]["ll"]] for k in C.get("erase_lines", [])]
    # ---- crossings: at the big rivers of 1780 the road stops at each bank (ford or ferry); a creek passes under
    RJ = json.load(open(f"{KM}/kit/data/rivers_{m}.json")); big = [np.array([PX(v) for v in s]) for n in C.get("big_rivers", []) for s in RJ.get(n, [])]; big = np.vstack([Line(s).at(np.arange(0, Line(s).n, 6)) for s in big if len(s) > 1]) if big else np.zeros((0, 2)); fords = []
    riv3 = cv2.dilate(water.astype(np.uint8), E(2))
    for l in lines:
        l = Line(l); t = np.arange(0, l.n, 1.5); q_ = l.at(t); on = riv3[np.clip(q_[:, 1].astype(int), 0, H - 1), np.clip(q_[:, 0].astype(int), 0, W - 1)] > 0; i = 0
        while i < len(t):
            if not on[i]: i += 1; continue
            j = i
            while j < len(t) and on[j]: j += 1
            sm, wd = (t[i] + t[j - 1]) / 2, t[j - 1] - t[i]; i = j; c = l.at(sm)
            if wd > 90 or not len(big) or np.hypot(*(big - c).T).min() > 16 or any(np.hypot(*(c - f[1])) < 30 for f in fords): continue
            tg = l.at(sm + 3) - l.at(sm - 3); fords.append((wd, c, tg / np.hypot(*tg)))
    fz = np.zeros((H, W), np.uint8); [cv2.circle(fz, tuple(int(v) for v in c), int(wd / 2 + 23 * fs), 1, -1) for wd, c, _ in fords]; keep = 1 - soft((fz > 0) & (cv2.dilate(water.astype(np.uint8), E(2)) > 0), .9)
    # ---- lanes through the woods, with an inked edge; never a whole wood
    er = lane > 0; rest = ((tree > 0) & ~er).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(rest); touch = np.unique(lab[(cv2.dilate(er.astype(np.uint8), E(3)) > 0) & (rest > 0)]); frag = [i for i in touch if i and st[i, cv2.CC_STAT_AREA] < 1150]
    er = (er | (cv2.dilate(np.isin(lab, frag).astype(np.uint8), E(3)) > 0)) & (protect == 0)
    if old: er |= (band(old, 34) > 0) & (protect == 0)                         # an earlier printed line that is not part of the new look
    b = erase(b, er | ((road > 0) & (cv2.dilate(water.astype(np.uint8), E(2)) > 0) & (fz == 0))); cut = (cv2.dilate(er.astype(np.uint8), E(1.3)) > 0) & ~er & (body > 0); cm = soft(cut, .7)[..., None] * .85; b = b * (1 - cm) + np.array([40, 35, 20], np.float32) * cm
    # ---- the Kings Mountain range: a small painted ridge, light from the north-west
    if C.get("ridge"):
        rk = C["ridge"].get("k", 1.0) * Q; ux, uy = .64, -.77; rl, rw = 340 * rk, 23 * rk; c0 = np.array(PX(G["points"][C["ridge"].get("at", "km/ridge_ne_end")]["ll"])) + 100 * rk * np.array([ux, uy]); Rr = int(260 * rk); x0, y0 = int(c0[0] - Rr), int(c0[1] - Rr); y_, x_ = np.mgrid[0:2 * Rr, 0:2 * Rr].astype(np.float32)
        u = (x_ - Rr) * ux + (y_ - Rr) * uy; v = -(x_ - Rr) * uy + (y_ - Rr) * ux; rg = np.random.default_rng(31); nn = lambda s: (lambda z: (z - z.mean()) / z.std())(cv2.GaussianBlur(rg.random((2 * Rr, 2 * Rr)).astype(np.float32), (0, 0), s * rk)); v2 = v + 9 * rk * nn(26)
        env = np.clip(1 - (np.abs(u) / (rl / 2)) ** 2.4, 0, 1) ** .9; fl = np.exp(-(v2 / (rw * 2.4)) ** 2); h = env * (np.exp(-(v2 / rw) ** 2) * (1 + .25 * nn(14)) + .34 * fl * np.clip(.5 + .8 * nn(10), 0, 1.5) + .010 * nn(3) * fl); g2, g1 = np.gradient(cv2.GaussianBlur(h * 40 * rk, (0, 0), 1.6 * rk)); nz = 1 / np.sqrt(g1 ** 2 + g2 ** 2 + 1); sd = (.61 * g1 + .61 * g2 + .5) * nz - .5
        kp = (1 - soft(protect[y0:y0 + 2 * Rr, x0:x0 + 2 * Rr], 1.5))[..., None]; lit = np.clip(np.clip(sd, 0, None) / .42, 0, 1)[..., None] * .36 * C['ridge'].get('a', 1) * kp; dk = np.clip(np.clip(-sd, 0, None) / .55, 0, 1)[..., None] * .56 * C['ridge'].get('a', 1) * kp; g = b[y0:y0 + 2 * Rr, x0:x0 + 2 * Rr]; g = g * (1 - dk) + np.array([34, 38, 24], np.float32) * dk; b[y0:y0 + 2 * Rr, x0:x0 + 2 * Rr] = g * (1 - lit) + np.array([186, 180, 134], np.float32) * lit
    # ---- the North / South Carolina line, whole, on the base's own dash rhythm (tools/draw_border_km.py: 35 px dash, 22.5 px gap, from the line's first point)
    if C.get("border"):
        B = C["border"]; N = Line([PX(v) for v in G["lines"][B["line"]]["ll"]]); og = (tree1 == 0) & (protect == 0); im = Image.new("L", (W, H), 0); ImageDraw.Draw(im).line([tuple(v) for v in N.p], fill=255, width=14, joint="curve"); b = erase(b, (np.asarray(im) > 0) & og)
        end = PX(G["points"][B["stop_at"]]["ll"]) if B.get("stop_at") else None; smax = N.n if end is None else N.c[int(np.hypot(*(N.p - np.array(end)).T).argmin())]; dm = Image.new("L", (W, H), 0); d = ImageDraw.Draw(dm); t = 0.0
        while t < smax - 20: d.line([tuple(N.at(t + e_)) for e_ in np.linspace(1, 34, 6)], fill=255, width=int(round(BW)), joint="curve"); t += 57.5
        k = np.clip(soft(np.asarray(dm) > 0, .8) * (.42 + .58 * soft(og, 1)) * soft(protect == 0, 1), 0, 1)[..., None]; s_ = np.roll(k, (2, 1), (0, 1)) * .45; b = b * (1 - s_) + np.array([30, 26, 16], np.float32) * s_; b = b * (1 - k * BORDER_A) + np.array(BORDER_RGB, np.float32) * k * BORDER_A
    # ---- the rut roads: a light bed the ground shows through, two darker ruts, a soft edge
    if lines:
        rng = np.random.default_rng(7); nz = cv2.GaussianBlur(rng.random((H // 2, W // 2)).astype(np.float32), (0, 0), 4); nz = cv2.resize((nz - nz.min()) / (nz.max() - nz.min()), (W, H)); fine = cv2.GaussianBlur(rng.random((H, W)).astype(np.float32), (0, 0), .8); fine = (fine - fine.mean()) / fine.std()
        ab = (soft(road, RW * .07) * keep * (.50 + .22 * nz))[..., None]; b = b * (1 - ab) + (np.array([166, 152, 108], np.float32) + fine[..., None] * 7) * ab
        ar = (soft(band(lines, RW * .74) - band(lines, RW * .40), RW * .045) * keep * (.34 + .50 * nz))[..., None]; b = b * (1 - ar) + np.array([82, 68, 42], np.float32) * ar
        ae = (soft(cv2.dilate(road, E(RW * .07)) - road, RW * .05) * keep * .30)[..., None]; b = b * (1 - ae) + np.array([52, 44, 26], np.float32) * ae
    im = Image.fromarray(np.clip(b, 0, 255).astype(np.uint8)).convert("RGBA"); d = ImageDraw.Draw(im); del b, GROUND
    for wd, c, tg in fords:
        for o in (-1, 1): x, y = c + tg * o * max(wd * .2, 5 * fs); r = 3.4 * fs; d.ellipse((x - r, y - r * .8, x + r, y + r * .8), fill=(198, 190, 160, 255), outline=(70, 60, 40, 255))
    print(m, "roads", len(lines), "fords", [tuple((c / 2).round().astype(int)) for _, c, _ in fords])
    # ---- towns: painted by plan, one size in every view
    half = {}
    for key, t in C.get("towns", {}).items():
        a = np.asarray(Image.open(f"{K}/towns_2j/{t['art']}.png").convert("RGBA")).astype(np.float32); hh, ww = a.shape[:2]; yy, xx = np.mgrid[0:hh, 0:ww]; al = np.clip((a[..., 3] / 255 - .42) / .5, 0, 1) * np.clip(np.minimum.reduce([xx, yy, ww - 1 - xx, hh - 1 - yy]) / (.09 * ww), 0, 1)
        k = .56 * Q * C.get("town_k", 1.0) * t.get("k", 1.0); s = Image.fromarray(np.dstack([np.clip(a[..., :3] * 1.30 + 10, 0, 255), al * 255]).astype(np.uint8), "RGBA").resize((int(ww * k), int(hh * k)), L); x, y = [2 * v for v in C["_xy"][key]]; x += t.get("dx", 0); y += t.get("dy", 0); im.alpha_composite(s, (int(x - s.width / 2), int(y - s.height / 2)))
        bb = s.getchannel("A").point(lambda v: 255 if v > 90 else 0).getbbox(); half[key] = [bb[0] - s.width / 2 + t.get("dx", 0), bb[1] - s.height / 2 + t.get("dy", 0), bb[2] - s.width / 2 + t.get("dx", 0), bb[3] - s.height / 2 + t.get("dy", 0)]
    if C.get("key"): keyplate(im, C["key"])
    return im.convert("RGB"), half
def keyplate(im, Y):
    """the key, printed in an empty corner: warm charcoal, gold hairline + left bar, ivory type; rows = the line kinds really printed, then the scale"""
    if not os.path.exists(TITLE):
        from fontTools.ttLib import TTFont
        f = TTFont(f"{KM}/kit/fonts/cinzel-latin-700-normal.woff2"); f.flavor = None; f.save(TITLE)
    k = Q * Y.get("k", 1.2); x, y = [2 * v for v in Y["xy"]]; GOLD = (188, 154, 92, 255); IV = (239, 227, 200, 255); ft = ImageFont.truetype(TITLE, int(108 * k)); fr = ImageFont.truetype(FONT, int(116 * k)); rows = Y["rows"]; bar = Y["miles"] * 1.609344 * Y["px_per_km"] * 2
    w = max(ft.getlength(Y["title"]) + 120 * k, max([336 * k + fr.getlength(t) for _, t in rows] or [0]) + 60 * k, 100 * k + bar + 34 * k + fr.getlength(f"{Y['miles']} miles") + 60 * k); h = (218 + 124 * (len(rows) + 1)) * k; sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle((x + 10 * k, y + 14 * k, x + w + 10 * k, y + h + 14 * k), fill=(0, 0, 0, 150)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(12 * k)))
    pn = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(pn); lw = max(2, round(3 * k)); d.rectangle((x, y, x + w, y + h), fill=(30, 26, 22, 240)); d.rectangle((x + 12 * k, y + 12 * k, x + w - 12 * k, y + h - 12 * k), outline=GOLD, width=lw); d.rectangle((x, y, x + 14 * k, y + h), fill=GOLD); px = x + 66 * k
    d.text((px, y + 34 * k), Y["title"], font=ft, fill=IV); d.line([(px, y + 172 * k), (x + w - 54 * k, y + 172 * k)], fill=GOLD, width=lw)
    for i, (kind, t) in enumerate(rows + [("scale", f"{Y['miles']} miles")]):
        cy = y + (256 + i * 124) * k
        if kind == "road":
            rw = 40 * k; d.rectangle((px, cy - rw / 2, px + 222 * k, cy + rw / 2), fill=(148, 136, 96, 255)); [d.rectangle((px, cy + o * rw * .28 - 3 * k, px + 222 * k, cy + o * rw * .28 + 3 * k), fill=(92, 77, 50, 255)) for o in (-1, 1)]
        elif kind == "line": [d.line([(px + j * 86.4 * k, cy), (px + (j * 86.4 + 50) * k, cy)], fill=BORDER_RGB + (255,), width=int(10 * k)) for j in range(3)]
        else: d.line([(px, cy + 8 * k), (px + bar, cy + 8 * k)], fill=IV, width=int(6 * k)); [d.line([(q, cy - 14 * k), (q, cy + 11 * k)], fill=IV, width=int(6 * k)) for q in (px, px + bar)]
        d.text((px + (270 * k if kind != "scale" else bar + 34 * k), cy - 79 * k), t, font=fr, fill=IV)
    im.alpha_composite(pn); print("key plate map px", [round(v / 2) for v in (x, y, x + w, y + h)])
def name(t, size):
    """one quiet lettering: cream, a tight dark halo (the test's); returns (image, w, ascent box) with a pad"""
    f = ImageFont.truetype(FONT, size); w = f.getlength(t); p = int(size * .22); im = Image.new("RGBA", (int(w) + 2 * p, int(size * 1.25) + 2 * p), (0, 0, 0, 0)); d = ImageDraw.Draw(im); sw = max(2, int(size * .05)); d.text((p + size * .02, p + size * .035), t, font=f, fill=(0, 0, 0, 200), stroke_width=sw, stroke_fill=(0, 0, 0, 200))
    im = im.filter(ImageFilter.GaussianBlur(max(2, size * .041))); ImageDraw.Draw(im).text((p, p), t, font=f, fill=CREAM, stroke_width=max(1, int(size * .022)), stroke_fill=(26, 24, 16, 150)); return im, w, p
def dot(r=25):
    n = int(r * 2.8) * 4; im = Image.new("RGBA", (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); c = n / 2; o = r * 4; q = o * .72; d.ellipse((c - o, c - o, c + o, c + o), fill=INK); q = o * .87; d.ellipse((c - q, c - q, c + q, c + q), fill=(246, 238, 218, 255)); return im.resize((n // 4, n // 4), L)
def nokey(m, C, md, out):
    """the same painted sheet without the key plate -> sheet_nokey.jpg; nothing else is touched"""
    C["_xy"] = {p["key"]: p.get("xy") or md[p["key"]] for p in C["places"]}; C.pop("key", None); im, _ = paint(m, C); t = f"{out}/sheet_nokey.tmp.jpg"; im.save(t, quality=93); os.replace(t, f"{out}/sheet_nokey.jpg"); print("sheet without the key:", f"{out}/sheet_nokey.jpg")
def main(m, C, md, out):
    os.makedirs(out, exist_ok=True); C["_xy"] = {p["key"]: p.get("xy") or md[p["key"]] for p in C["places"]}; im, half = paint(m, C)
    for f in os.listdir(out): os.remove(f"{out}/{f}")          # a fresh file each time: built scenes hold hard links to the old one
    im.save(f"{out}/sheet.jpg", quality=93); Image.new("RGBA", (4, 4), (0, 0, 0, 0)).save(f"{out}/pl_none.png"); dot().save(f"{out}/pl_dot.png"); P = []; gap = 14
    for p in C["places"]:
        x, y = [round(2 * v) for v in C["_xy"][p["key"]]]; mk = p.get("sym") == "dot"; e = dict(key=p["key"], x=x, y=y, sym="pl_dot.png" if mk else "pl_none.png", w=70 if mk else 4, ar=1, side="at", ldx=0, ldy=0)
        if p.get("hidden"): e["hidden"] = 1          # the name exists but starts off (desk.js placeSprite): it comes only with D.place(key, {name: t})
        if p.get("name"):
            size = p.get("size", 150); lb, w, pad = name(p["name"], size); bb = lb.getchannel("A").point(lambda v: 255 if v > 5 else 0).getbbox(); lb = lb.crop(bb); lb.save(f"{out}/lb_{p['key']}.png"); x0, y0, x1, y1 = half.get(p["key"], [0, 0, 0, 0]); s = p.get("side", "r"); mid = pad + size * .70; g = gap + (30 if mk else 0)
            # the image is trimmed to ink + halo and the anchor moves with the cut (bb), so the name stays where it was
            # `lab` = where the name hangs, plate px from the place (fixed on the map: the edge of the painted town); the name itself keeps the view's size
            lab, ax, ay = dict(r=([x1, 0], pad - g, mid), l=([x0, 0], pad + w + g, mid), t=([(x0 + x1) / 2, y0], pad + w / 2, pad + size * 1.12), b=([(x0 + x1) / 2, y1], pad + w / 2, pad + size * .16), c=([0, 0], pad + w / 2, mid))[s]
            e.update(label=f"lb_{p['key']}.png", lw=lb.width, lh=lb.height, ax=round(ax - bb[0], 1), ay=round(ay - bb[1], 1), ldx=p.get("ldx", 0), ldy=p.get("ldy", 0), lab=[round(v) for v in lab])
        P.append(e)
    for f in C.get("keep", []): shutil.copy(f"{K}/sheets_old/{m}/{f}", f"{out}/{f}")          # a drawn symbol a scene asks for by file name
    json.dump({"map": m, "places": P, "xy": md}, open(f"{out}/places.json", "w"), indent=1); print("2j sheet", out, "|", [p["name"] for p in C["places"] if p.get("name")])
