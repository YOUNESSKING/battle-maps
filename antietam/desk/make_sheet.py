"""Bake a desk sheet from desk/places_<MAP>.json: python3 desk/make_sheet.py MAP [--no-key]
--no-key (look 2j) writes ONLY sheet_nokey.jpg = the same sheet without the key plate, for the desk plates where the frame would cut the key; run it after
a normal bake (that one empties the folder).
Writes desk/sheets/<MAP>/: sheet.jpg (plate + compass + scale bar + optional title cartouche), places.json, pl_*.png (symbols), lb_*.png (carved
names). Generalised from tools/make_sheet_km.py (V6). Coordinates in the config = MAP px (kit/PLACES.md); the plate is 5760 x 3240 = 2 x map px.
Config: plate (path or list, first that exists, relative to the repo), places [{key, xy?, sym, name?, side?, size?, w?, angle?, ldx?, ldy?}],
compass {xy, r}, scale {xy, miles, px_per_km}, title {text, sub?, xy, size?}. A place without `name` gets its name in the scene (D.tag).
Wider sheets (carolinas, east) may also use, all optional: sym `gap` (mountain pass), `battle` (crossed swords), `none` (name only); place `tracking`, `arc`, `rot`,
`colour` [r,g,b], "\\n" in a name (two lines), `curve` [[x,y] x3-4] = engraved on a curve (range, river; map px relative to xy, side "at"), `sdx/sdy` (map px: shifts
the symbol only, the key stays on the true spot; for neighbours that would cover each other); scale `font`, `mid`:false; title `sub_k` (size of the second line), place `lift` (1.2 = a lighter
symbol, so a small town does not read as a dark spot)."""
import json, math, os, re, sys
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont
K = os.path.dirname(os.path.abspath(__file__)); KM = os.path.dirname(K); R = os.path.dirname(KM); T = f"{R}/research/style_tests/roads_towns/towns"
sys.path.insert(0, T)
from label import render_label, render_label_curve
FONT = f"{KM}/kit/fonts/eb-garamond-latin-600-normal.ttf"; L = Image.LANCZOS
ZERO = (0, 0, 0, 0)
def soft(im, r): im.putalpha(im.getchannel("A").filter(ImageFilter.GaussianBlur(r))); return im
def places_md(m):
    """key -> map px from the section '## <map>' of kit/PLACES.md"""
    out, on = {}, False
    for l in open(f"{KM}/kit/PLACES.md"):
        if l.startswith("## "): on = l[3:].strip().split()[0] == m if l[3:].strip() else False
        g = re.match(r"\|\s*`(\w+)`\s*\|[^|]*\|\s*(-?[\d.]+),\s*(-?[\d.]+)\s*\|", l)
        if on and g: out[g[1]] = [float(g[2]), float(g[3])]
    return out
town = Image.open(f"{T}/edwards.png").convert("RGBA")
def crop_yard(box, size, blur=3):
    c = town.crop(box).copy(); m = Image.new("L", c.size, 0); ImageDraw.Draw(m).ellipse((6, 6, c.width - 6, c.height - 6), fill=255)
    c.putalpha(Image.composite(c.getchannel("A"), Image.new("L", c.size, 0), m)); return soft(c.resize(size, L), blur)
def yard(w, h):   # worn ground under a drawn building
    im = Image.new("RGBA", (w, h), ZERO); ImageDraw.Draw(im).ellipse((w * .06, h * .12, w * .94, h * .92), fill=(118, 98, 66, 165)); return im.filter(ImageFilter.GaussianBlur(9))
INK = (36, 28, 20, 255)
def roof(d, x, y, w, h, light=(150, 112, 84), dark=(96, 70, 54)):   # a gabled roof seen from above, ridge along its length, as in the painted town
    d.polygon([(x + 9, y + h + 9), (x + w + 9, y + h + 9), (x + w + 9, y + 9), (x + w, y), (x, y + h)], fill=(18, 14, 8, 120))
    d.rectangle((x, y, x + w, y + h / 2), fill=dark + (255,)); d.rectangle((x, y + h / 2, x + w, y + h), fill=light + (255,))
    for k in range(1, int(w // 9)): d.line((x + k * 9, y + 2, x + k * 9, y + h - 2), fill=(60, 44, 34, 90), width=1)
    d.line((x, y + h / 2, x + w, y + h / 2), fill=(196, 160, 126, 255), width=3); d.rectangle((x, y, x + w, y + h), outline=INK, width=3)
def sym(kind, ang=0):
    if kind == "town": return town.resize((town.width * 2, town.height * 2), L), 520
    if kind == "home": return crop_yard((28, 60, 128, 140), (150, 120)).resize((300, 240), L), 250
    if kind == "ford":
        im = Image.new("RGBA", (150, 150), ZERO); d = ImageDraw.Draw(im); d.ellipse((35, 55, 115, 95), fill=(150, 128, 92, 150))
        for k in range(-2, 3): d.ellipse((75 + k * 17 - 6, 69, 75 + k * 17 + 6, 81), fill=(226, 214, 180, 255), outline=(52, 42, 28, 255), width=2)
        return soft(im.filter(ImageFilter.GaussianBlur(0.6)), 1).rotate(ang, resample=Image.BICUBIC).resize((300, 300), L), 380
    if kind == "none": return Image.new("RGBA", (4, 4), ZERO), 4
    if kind == "gap": return gap_mark(), 230
    if kind == "battle": return battle_mark(), 190
    im = yard(360, 300); d = ImageDraw.Draw(im)
    if kind == "fort":       # a log palisade with corner blockhouses round two roofs
        pts = [(64, 60), (296, 60), (296, 244), (64, 244)]
        for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]):
            n = int(math.hypot(x1 - x0, y1 - y0) // 11)
            for k in range(n + 1): x, y = x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n; d.ellipse((x - 2, y - 1, x + 11, y + 12), fill=(18, 14, 8, 110)); d.ellipse((x - 6, y - 6, x + 6, y + 6), fill=(158, 128, 88, 255), outline=INK, width=2)
        for x, y in pts: roof(d, x - 24, y - 22, 48, 44, (132, 104, 74), (92, 70, 50))
        roof(d, 120, 100, 110, 46); roof(d, 150, 176, 84, 40)
    elif kind == "court": roof(d, 86, 96, 190, 104, (158, 92, 72), (108, 58, 46)); d.rectangle((160, 126, 202, 168), fill=(222, 210, 182, 255), outline=INK, width=3); d.ellipse((172, 138, 190, 156), fill=(120, 96, 60, 255), outline=INK, width=2)
    elif kind == "mill":
        d.line([(20, 262), (120, 226), (236, 232), (344, 196)], fill=(92, 128, 138, 255), width=20, joint="curve"); roof(d, 96, 96, 132, 84)
        d.ellipse((206, 158, 288, 240), fill=(86, 64, 42, 255), outline=INK, width=4); d.ellipse((222, 174, 272, 224), fill=(92, 128, 138, 255), outline=INK, width=3)
        for a in range(0, 180, 30): c, s = 40 * math.cos(math.radians(a)), 40 * math.sin(math.radians(a)); d.line((247 - c, 199 - s, 247 + c, 199 + s), fill=(196, 160, 116, 255), width=4)
    else: raise SystemExit(f"unknown symbol {kind}")
    im = im.filter(ImageFilter.GaussianBlur(1.1)); a = np.asarray(im).astype(float); g = np.random.default_rng(7).normal(0, 9, a.shape[:2])   # muted + grained to sit in the painting
    a[..., :3] = np.clip((a[..., :3] * .55 + a[..., :3].mean(-1, keepdims=True) * .27) + g[..., None], 0, 255); return soft(Image.fromarray(a.astype("uint8"), "RGBA"), .8), 290
def muted(im, seed):   # same finish as the drawn buildings below: muted + grained
    im = im.filter(ImageFilter.GaussianBlur(.9)); a = np.asarray(im).astype(float); g = np.random.default_rng(seed).normal(0, 8, a.shape[:2])
    a[..., :3] = np.clip(a[..., :3] * .72 + a[..., :3].mean(-1, keepdims=True) * .2 + g[..., None], 0, 255); return soft(Image.fromarray(a.astype("uint8"), "RGBA"), .8)
def gap_mark():   # two painted shoulders of a ridge and the trail through the notch between them
    im = Image.new("RGBA", (360, 260), ZERO); d = ImageDraw.Draw(im)
    for (x0, xp, x1, yp) in ((18, 104, 196, 40), (168, 262, 344, 58)):
        d.polygon([(x0 + 8, 216), (xp + 12, yp + 12), (x1 + 14, 216)], fill=(16, 14, 8, 120)); d.polygon([(x0, 206), (xp, yp), (x1, 206)], fill=(150, 138, 104, 255)); d.polygon([(xp, yp), (x1, 206), (xp + 6, 206), (xp - 10, yp + 74)], fill=(86, 76, 54, 255))
        for k in range(1, 5): d.line((xp + (x1 - xp) * k * .2, yp + (206 - yp) * k * .2 + 8, xp + (x1 - xp) * k * .2 - 12, 200), fill=(48, 40, 28, 170), width=3)
        d.line([(x0, 206), (xp, yp), (x1, 206)], fill=INK, width=5, joint="curve")
    for k, (x, y) in enumerate(((150, 240), (166, 214), (180, 188), (182, 160), (178, 134))): r = 8 - k; d.ellipse((x - r, y - r * .8, x + r, y + r * .8), fill=(236, 224, 186, 255), outline=INK, width=2)
    return muted(im, 5)
def battle_mark():   # two crossed swords, the period map's mark for a fight
    im = Image.new("RGBA", (300, 300), ZERO)
    for a in (-42, 42):
        s = Image.new("RGBA", (300, 300), ZERO); d = ImageDraw.Draw(s)
        d.polygon([(142, 206), (142, 44), (150, 18), (158, 44), (158, 206)], fill=(226, 220, 200, 255), outline=INK); d.line([(142, 206), (142, 44), (150, 18), (158, 44), (158, 206)], fill=INK, width=6); d.line((151, 46, 151, 200), fill=(140, 132, 112, 255), width=3)
        d.rounded_rectangle((112, 204, 188, 218), 6, fill=(176, 140, 66, 255), outline=INK, width=4); d.rectangle((143, 218, 157, 262), fill=(74, 50, 32, 255), outline=INK, width=3); d.ellipse((138, 256, 162, 280), fill=(176, 140, 66, 255), outline=INK, width=4)
        im.alpha_composite(s.rotate(a, resample=Image.BICUBIC, center=(150, 160)))
    sh = Image.new("RGBA", im.size, (14, 12, 6, 0)); sh.putalpha(im.getchannel("A").filter(ImageFilter.GaussianBlur(5)).point(lambda v: int(v * .7))); o = Image.new("RGBA", im.size, ZERO); o.alpha_composite(sh, (7, 9)); o.alpha_composite(muted(im, 9)); return o
def edged(im, pad=14):
    b = Image.new("RGBA", (im.width + 2 * pad, im.height + 2 * pad), ZERO); b.alpha_composite(im, (pad, pad))
    edge = b.getchannel("A").filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2.2)).point(lambda v: min(255, int(v * 1.5)))
    out = Image.new("RGBA", b.size, (24, 22, 10, 0)); out.putalpha(edge); out.alpha_composite(b); return out
def carved_x(p, size):   # the optional lettering of the wider sheets
    col = tuple(p.get("colour", (246, 238, 204))); tr = p.get("tracking", .22)
    if p.get("curve"):
        im, (ax, ay) = render_label_curve(p["name"], [tuple(q) for q in p["curve"]], size=size, ppu=2.0, tracking=tr, colour=col, jitter=.4, shadow=.6); return edged(im), (ax + 14, ay + 14)
    L_ = [render_label(t, size=size, ppu=2.0, font="garamond", tracking=tr, arc=p.get("arc", 6), rotate=p.get("rot", -3), colour=col) for t in p["name"].split("\n")]
    step = size * 2 * 1.02; x0 = min(-a[0] for _, a in L_); y0 = min(k * step - a[1] for k, (_, a) in enumerate(L_)); x1 = max(i.width - a[0] for i, a in L_); y1 = max(k * step + i.height - a[1] for k, (i, a) in enumerate(L_))
    c = Image.new("RGBA", (int(x1 - x0) + 2, int(y1 - y0) + 2), ZERO)
    for k, (i, a) in enumerate(L_): c.alpha_composite(i, (int(-a[0] - x0), int(k * step - a[1] - y0)))
    return edged(c), (-x0 + 14, -y0 + (len(L_) - 1) * step / 2 + 14 - (size * .6 if len(L_) > 1 else 0))
def carved(text, size):   # cream lettering with a dark carved edge (V6)
    im, (ax, ay) = render_label(text, size=size, ppu=2.0, font="garamond", tracking=0.22, arc=6, rotate=-3, colour=(246, 238, 204))
    pad = 14; b = Image.new("RGBA", (im.width + 2 * pad, im.height + 2 * pad), ZERO); b.alpha_composite(im, (pad, pad))
    edge = b.getchannel("A").filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2.2)).point(lambda v: min(255, int(v * 1.5)))
    out = Image.new("RGBA", b.size, (24, 22, 10, 0)); out.putalpha(edge); out.alpha_composite(b); return out, (ax + pad, ay + pad)
def main(m, nokey=False):
    C = json.load(open(f"{K}/places_{m}.json")); out = f"{K}/sheets/{m}"; os.makedirs(out, exist_ok=True)
    if C.get("look") == "2j" and nokey: import sheet2j; return sheet2j.nokey(m, C, places_md(m), out)
    if C.get("look") == "2j": import sheet2j; return sheet2j.main(m, C, places_md(m), out)      # STYLE_LOCK 2j
    for f in os.listdir(out): os.remove(f"{out}/{f}")
    pl = C["plate"] if isinstance(C["plate"], list) else [C["plate"]]; src = next((f"{R}/{p}" for p in pl if os.path.exists(f"{R}/{p}")), None)
    if not src: raise SystemExit(f"no plate found: {pl}")
    plate = Image.open(src).convert("RGBA")
    if plate.size != (5760, 3240): print("plate", plate.size, "-> 5760x3240"); plate = plate.resize((5760, 3240), L)
    md = places_md(m); P = []
    for p in C["places"]:
        xy = p.get("xy") or md.get(p["key"])
        if not xy: raise SystemExit(f"{p['key']}: no xy and not in kit/PLACES.md ## {m}")
        if p["key"] in md and math.dist(xy, md[p["key"]]) > 3: print(f"WARNING {p['key']}: xy {xy} but kit/PLACES.md says {md[p['key']]}")
        im, w = sym(p["sym"], p.get("angle", 0)); fn = f"pl_{p['sym']}{'_%d' % p['angle'] if p.get('angle') else ''}.png"
        if p.get("lift"): al = im.getchannel("A"); im = ImageEnhance.Brightness(im.convert("RGB")).enhance(p["lift"]); im.putalpha(al); fn = fn[:-4] + f"_l{round(p['lift'] * 100)}.png"
        if p.get("sdx") or p.get("sdy"):   # shift the drawing inside a bigger transparent picture: the anchor (its centre) stays on the true spot
            q = im.width / p.get("w", w); ox, oy = round(2 * p.get("sdx", 0) * q), round(2 * p.get("sdy", 0) * q); b = Image.new("RGBA", (im.width + 2 * abs(ox), im.height + 2 * abs(oy)), ZERO); b.alpha_composite(im, (abs(ox) + ox, abs(oy) + oy)); p["w"] = round(b.width / q); im = b; fn = f"pl_{p['sym']}_{p['key']}.png"
        im.save(f"{out}/{fn}")
        e = dict(key=p["key"], x=round(2 * xy[0]), y=round(2 * xy[1]), sym=fn, w=p.get("w", w), ar=round(im.height / im.width, 4), side=p.get("side", "below"), ldx=p.get("ldx", 0), ldy=p.get("ldy", 0))
        if p.get("name"): sz = p.get("size", 92 if p["sym"] == "town" else 72); lb, (ax, ay) = carved_x(p, sz) if any(k in p for k in ("tracking", "arc", "rot", "colour", "curve")) or "\n" in p["name"] else carved(p["name"], sz); lb.save(f"{out}/lb_{p['key']}.png"); e.update(label=f"lb_{p['key']}.png", lw=lb.width, lh=lb.height, ax=round(ax, 1), ay=round(ay, 1))
        P.append(e)
    json.dump({"map": m, "places": P, "xy": md}, open(f"{out}/places.json", "w"), indent=1)
    ink = (236, 226, 190, 205); fx = Image.new("RGBA", plate.size, ZERO); d = ImageDraw.Draw(fx)
    if C.get("compass"):
        cx, cy = [2 * v for v in C["compass"]["xy"]]; r = 2 * C["compass"].get("r", 105)
        d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=ink, width=4); d.ellipse((cx - r * .78, cy - r * .78, cx + r * .78, cy + r * .78), outline=ink, width=2)
        for k in range(8):
            a = math.radians(k * 45 - 90); q = r * (1.0 if k % 2 == 0 else 0.62); w = r * 0.13; tip = (cx + q * math.cos(a), cy + q * math.sin(a))
            l = (cx + w * math.cos(a + math.pi / 2), cy + w * math.sin(a + math.pi / 2)); rr = (cx - w * math.cos(a + math.pi / 2), cy - w * math.sin(a + math.pi / 2)); d.polygon([tip, l, (cx, cy)], fill=ink); d.polygon([tip, rr, (cx, cy)], outline=ink)
        d.text((cx, cy - r - 62), "N", font=ImageFont.truetype(FONT, 84), fill=ink, anchor="mm")
    if C.get("scale"):
        s = C["scale"]; x0, y0 = [2 * v for v in s["xy"]]; n = s.get("miles", 10); LL = n * 1.609344 * s["px_per_km"] * 2; fs = s.get("font", 56); f = ImageFont.truetype(FONT, fs)
        for i in range(2): d.rectangle((x0 + i * LL / 2, y0, x0 + (i + 1) * LL / 2, y0 + 16), fill=ink if i == 0 else None, outline=ink, width=3)
        for i, t in enumerate(("0", f"{n / 2:g}" if s.get("mid", True) else "", f"{n:g} miles")): d.text((x0 + i * LL / 2, y0 - 44 * fs / 56), t, font=f, fill=ink, anchor="lm" if i == 2 else "mm")
    if C.get("title"):
        t = C["title"]; cx, cy = [2 * v for v in t["xy"]]; F1 = ImageFont.truetype(f"{KM}/tools/cinzel-600.ttf", t.get("size", 120)); F2 = ImageFont.truetype(FONT, int(t.get("size", 120) * t.get("sub_k", .56))); w = max(d.textlength(t["text"], F1), d.textlength(t.get("sub", ""), F2)) / 2 + 90; h = t.get("size", 120) * (1.25 if t.get("sub") else .85)
        d.rectangle((cx - w, cy - h, cx + w, cy + h), fill=(28, 26, 12, 120), outline=ink, width=6); d.rectangle((cx - w + 16, cy - h + 16, cx + w - 16, cy + h - 16), outline=ink, width=2)
        d.text((cx, cy - (h * .30 if t.get("sub") else 0)), t["text"], font=F1, fill=(244, 236, 206, 240), anchor="mm")
        if t.get("sub"): d.text((cx, cy + h * .48), t["sub"], font=F2, fill=ink, anchor="mm")
    sh = fx.filter(ImageFilter.GaussianBlur(3)); dark = Image.new("RGBA", plate.size, (20, 22, 8, 0)); dark.putalpha(sh.getchannel("A").point(lambda v: int(v * 0.6)))
    plate.alpha_composite(dark, (3, 4)); plate.alpha_composite(fx); plate.convert("RGB").save(f"{out}/sheet.jpg", quality=93); print("sheet", out, "| plate", os.path.relpath(src, R), "|", len(P), "places,", len(md), "keys of PLACES.md")
if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if x != "--no-key"]
    if len(a) != 1: raise SystemExit(__doc__)
    main(a[0], "--no-key" in sys.argv)
