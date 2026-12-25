"""Kings Mountain #30 thumbnails, version 2 (2026-12-25): the same two thumbnails with a REAL-COLOUR face.
The delivered A and B (tools/make_thumb_km.py) used a 1917 halftone book plate of Jouett's Shelby, toned sepia: both critics called
the face the ceiling. Here the face is a colour photograph of Jouett's painted portrait of Isaac Shelby (about 1820, the copy in the
Hall of Governors, Kentucky Historical Society; file from explorekyhistory.ky.gov/files/show/2611, 518 x 603). Nothing is redrawn and
nothing is AI-made: the photograph is cut out (rembg isnet), enlarged (Lanczos) and lightly graded.
The map, units, words, seal and slip are the delivered pixels: only the disc/portrait area (A) and the left third (B) are rebuilt,
so the map bakes of archive KM30_01 are not needed.
usage (from kingsmountain/): python3 tools/make_thumb_km_v2.py SRC.jpg [A|B|sheet ...]  -> youtube/thumb_v2_A.jpg, thumb_v2_B.jpg, thumbs_v2_sheet.jpg"""
import sys, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
sys.path.insert(0, "tools"); import make_thumb_km as m
K, W, H, xx, yy = m.K, m.W, m.H, m.xx, m.yy; blank, blur, over, img, smooth = m.blank, m.blur, m.over, m.img, m.smooth
SRC = sys.argv[1]; BOX = (30, 28, 488, 578); UP = 6                          # inside the gilt frame; working enlargement
def shelby_colour():
    from rembg import remove, new_session
    c = Image.open(SRC).convert("RGB").crop(BOX); big = c.resize((c.width * UP, c.height * UP), Image.LANCZOS)
    mk = remove(c.resize((c.width * 4, c.height * 4), Image.LANCZOS), session=new_session("isnet-general-use"), only_mask=True).resize(big.size, Image.LANCZOS)
    a = np.asarray(mk).astype(np.float32) / 255; a = cv2.GaussianBlur(cv2.erode(smooth(.45, .75, a), np.ones((25, 25), np.uint8)), (0, 0), 1.6)
    a[-int(8 * UP):] = a[-int(8 * UP) - 1]                                     # the frame's lower edge is not part of him
    p = np.asarray(big).astype(np.float32) / 255
    p = cv2.bilateralFilter(p, 0, .035, 5)                                     # JPEG blocks of the small file, not the brushwork
    hp = p - cv2.GaussianBlur(p, (0, 0), 4); p = np.clip(p + .55 * hp, 0, 1)     # edges back after the enlargement
    l = p @ np.array([.3, .59, .11], np.float32); lo = cv2.GaussianBlur(l, (0, 0), 40)
    g = np.clip(.5 + (l - .5) * 1.14 + (lo - .45) * .12, 0, 1) / np.maximum(l, 1e-3); p = np.clip(p * g[..., None], 0, 1)   # a little more light and shade
    l = p @ np.array([.3, .59, .11], np.float32); p = np.clip(l[..., None] + (p - l[..., None]) * 1.06, 0, 1)
    p = p * (.45 + .55 * smooth(.0, 1., cv2.GaussianBlur(cv2.erode(a, np.ones((19, 19), np.uint8)), (0, 0), 6)))[..., None]   # the cut edge turns away into shade: no pale fringe (critic, round 1)
    return np.dstack([p, a]), dict(cx=250 * UP, top=84 * UP, chin=262 * UP)
def port2(im, o, dx):
    """the portrait with its drop shadow only: the delivered warm rim read as a halo on a colour face"""
    lay = img(o); sh = blank(); sh.paste(blank((12, 0, 0, 215)), (dx * K, 9 * K), lay.split()[3]); return over(over(im, blur(sh, 11)), lay)
def disc(im, CX, CY, CR):
    g = blank(); ImageDraw.Draw(g).ellipse([(CX - CR) * K, (CY - CR + 10) * K, (CX + CR) * K, (CY + CR + 10) * K], fill=(0, 0, 0, 220)); im = over(im, blur(g, 20))
    S = 2; D = Image.new("RGBA", (W * S, H * S)); dd = ImageDraw.Draw(D); el = lambda r, c: dd.ellipse([(CX - r) * K * S, (CY - r) * K * S, (CX + r) * K * S, (CY + r) * K * S], fill=c)
    el(CR + 9, (222, 176, 78, 255)); el(CR + 1, (90, 10, 12, 255)); el(CR - 1, (158, 14, 18, 255)); im = over(im, D.resize((W, H), Image.LANCZOS))
    g = blank((236, 44, 36, 0)); ImageDraw.Draw(g).ellipse([(CX - CR * .9) * K, (CY - CR * .9) * K, (CX + CR * .5) * K, (CY + CR * .2) * K], fill=(236, 44, 36, 150))
    g.putalpha(ImageChops.multiply(blur(g, 50).split()[3], img(((xx - CX) ** 2 + (yy - CY) ** 2 < (CR - 2) ** 2).astype(np.float32)))); return over(im, g)
def strip_rects():
    """the three caption strips of A, measured with the delivered code on an empty frame"""
    x, WD = 22, 796; e = blank(); R = []
    e, r1, y1 = m.strip(e, x, m.CAP_Y, m.L1, m.size_for("THEY WON IN ONE HOUR", WD - 30)); R.append((x, m.CAP_Y, r1, y1))
    e, r2, y2 = m.strip(e, x, y1 + 6, m.L2, m.size_for("THEN HANGED 9 PRISONERS", WD - 30)); R.append((x, y1 + 6, r2, y2))
    e, r3, y3 = m.strip(e, x, y2 + 6, [(m.T3, (250, 246, 236))], 29, pad=(12, 6), bg=(10, 8, 8), track=1.2); R.append((x, y2 + 6, r3, y3)); return R
A_FACE = (326, 1018, 90)
def make_A():
    old = Image.open("youtube/thumb_A_MAIN_2560x1440.jpg").convert("RGBA"); im = old.copy(); CX, CY, CR = m.A_DISC
    cl = img(smooth(920, 960, xx) * smooth(150, 120, yy)); dk = blank((19, 18, 16, 255)); dk.putalpha(cl); im = over(im, dk)          # the old head above the disc
    im = disc(im, CX, CY, CR); o, f = m.place(shelby_colour(), *A_FACE); al = o[..., 3]
    ins = smooth(1.5, -1.5, np.sqrt((xx - CX) ** 2 + (yy - CY) ** 2) - (CR - 1)); al = al * np.where(yy < CY - 20, 1, np.maximum(ins, smooth(CY + 20, CY - 20, yy)))
    o[..., :3] *= (1 - .70 * smooth(540, 715, yy))[..., None]; im = port2(im, np.dstack([o[..., :3], al]), 8)
    R = strip_rects(); s = blank(); d = ImageDraw.Draw(s)
    for x0, y0, x1, y1 in R: d.rectangle([(x0 + 4) * K, (y0 + 7) * K, x1 * K + 5 * K, y1 * K + 7 * K], fill=(0, 0, 0, 200))
    im = over(im, blur(s, 6))
    for x0, y0, x1, y1 in R: b = (int(x0 * K), int(y0 * K), int(round(x1 * K)) + 1, int(round(y1 * K)) + 1); im.paste(old.crop(b), b[:2])
    im.convert("RGB").save("youtube/thumb_v2_A_2560x1440.jpg", quality=94, subsampling=0); im.convert("RGB").resize((1280, 720), Image.LANCZOS).save("youtube/thumb_v2_A.jpg", quality=93, subsampling=0); print("saved v2 A", f)
B_FACE = (404, 286, 104)
def make_B():
    old = Image.open("youtube/thumb_B_2560x1440.jpg").convert("RGBA")
    t = np.asarray(Image.open("../marion/assets/carolinas_m.jpg").convert("L").resize((W, H), Image.LANCZOS)).astype(np.float32) / 255; t = t - cv2.GaussianBlur(t, (0, 0), 30); t = np.clip(t / (t.std() + 1e-6), -2, 2)
    base = np.array([17, 36, 80], np.float32) / 255 * (1 + .10 * t[..., None]); vig = 1.12 - .55 * np.clip(((xx - 820) / 900) ** 2 + ((yy - 330) / 560) ** 2, 0, 1)
    bg = img(base * vig[..., None]).convert("RGBA"); g = blank((110, 145, 215, 0)); ImageDraw.Draw(g).ellipse([-120 * K, 20 * K, 560 * K, 700 * K], fill=(110, 145, 215, 110)); bg = over(bg, blur(g, 70))
    keep = img(smooth(575, 620, xx))                                                                        # delivered pixels from the words rightwards
    im = bg.copy(); o_ = old.copy(); o_.putalpha(keep); im = over(im, o_)
    a_, q_ = shelby_colour(); o, f = m.place((a_[:, ::-1], dict(q_, cx=a_.shape[1] - q_["cx"])), *B_FACE)   # mirrored, as in the delivered B, so that he faces the words
    o[..., :3] *= (1 - .6 * smooth(560, 720, yy))[..., None]; im = port2(im, o, 12)
    (ax, ay), R = m.B_LOW[0], m.B_LOW[1]; t = "KINGS MOUNTAIN"; wd = ImageFont.truetype(m.AN, 1000).getlength(t) * 40 / 1000 + 24; e, lx1, ly1 = m.strip(blank(), ax - wd / 2, ay + R * .74, [(t, m.INK)], 40, pad=(12, 7))
    top = Image.new("L", (W, H)); d = ImageDraw.Draw(top); d.ellipse([(ax - R * 1.24) * K, (ay - R * 1.24) * K, (ax + R * 1.24) * K, (ay + R * 1.24) * K], fill=255); d.rectangle([(ax - wd / 2) * K, (ay + R * .74) * K, lx1 * K, ly1 * K], fill=255)
    sh = blank(); sh.paste(blank((0, 0, 0, 200)), (5 * K, 9 * K), top); im = over(im, blur(sh, 8)); o_ = old.copy(); o_.putalpha(top.filter(ImageFilter.GaussianBlur(1.5))); im = over(im, o_)   # the delivered seal and its label go back on top
    im.convert("RGB").save("youtube/thumb_v2_B_2560x1440.jpg", quality=94, subsampling=0); im.convert("RGB").resize((1280, 720), Image.LANCZOS).save("youtube/thumb_v2_B.jpg", quality=93, subsampling=0); print("saved v2 B", f)
def make_C(BG="/mnt/project-files/thumbnails/src/bg_aerial_km_AI_r2.jpg"):
    """C, the Back Door look (PACKAGING_GUIDE 0c, variant A recipe): a painted bird's-eye view of the ridge (AI image, vidIQ, no people; round 2: a low wooded hill, the first painting had cliffs the real hill does not have), OUR unit
    blocks, one sweep arrow, two torn tags, the portrait on dark at the right, the red band. Helpers: custer/tools/make_thumbs_new_cu.py."""
    import importlib.util, math
    av = sys.argv; sys.argv = ["x", "/tmp"]; sp = importlib.util.spec_from_file_location("cu", "../custer/tools/make_thumbs_new_cu.py"); cu = importlib.util.module_from_spec(sp); sp.loader.exec_module(cu); sys.argv = av
    cu.AN, cu.OS_, cu.CIN = "../marion/tools/Anton-Regular.ttf", "../marion/tools/oswald-latin-700-normal.ttf", "../marion/tools/cinzel-600.ttf"
    w, h = 1280, 720; Y, X = np.mgrid[0:h, 0:w].astype(np.float32)
    bg = Image.open(BG).convert("RGB").resize((w, h), Image.LANCZOS); a = np.asarray(bg).astype(np.float32); l = a @ np.array([.3, .59, .11], np.float32)
    a = l[..., None] + (a - l[..., None]) * .80; a = np.clip((a - 12) * 1.16, 0, 255)                                   # slightly desaturated, a little more light
    dark = np.clip((X - 760) / 380, 0, 1) ** 1.25 * .90; a = a * (1 - dark)[..., None] + np.array([14, 9, 6], np.float32) * dark[..., None]; a *= (1 - np.clip((Y - 520) / 240, 0, 1) * .35)[..., None]
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert("RGBA")
    RG = 24                                                                                                               # the ridge top runs up to the right on screen
    for (x, y), s_ in [((338, 292), 1.16), ((462, 234), 1.0), ((578, 184), .86)]: im = cu.block(im, (x, y), cu.RED, 58 * s_, 36 * s_, RG)        # Ferguson's Loyalists on the bare top
    for (x, y), s_ in [((176, 236), 1.0), ((318, 166), .88), ((612, 150), .76), ((412, 424), 1.16), ((610, 338), 1.0), ((722, 232), .84)]: im = cu.block(im, (x, y), cu.NAVY, 58 * s_, 36 * s_, RG)   # the riflemen all round its foot
    im = cu.sweep(im, cu.bez((640, 600), (560, 430), (486, 300), 80), 50, 30, grunge="light")                           # up the slope
    im = cu.tag(im, (650, 96), "FERGUSON'S CAMP", 30, -3); im = cu.tag(im, (236, 92), "KINGS MOUNTAIN \u00b7 7 OCT 1780", 34, 2)
    p_, q = shelby_colour(); f = 372 / (q["chin"] - q["top"]); P = Image.fromarray((np.clip(p_, 0, 1) * 255).astype(np.uint8), "RGBA"); P = P.resize((int(P.width * f), int(P.height * f)), Image.LANCZOS)
    pl = Image.new("RGBA", (w, h)); pl.alpha_composite(P, (int(1040 - q["cx"] * f), int(34 - q["top"] * f))); al = np.asarray(pl.split()[3]).astype(np.float32) * np.clip((h - 4 - Y) / 90, 0, 1); pl.putalpha(Image.fromarray(al.astype(np.uint8)))
    e = ImageChops.subtract(pl.split()[3], pl.split()[3].filter(ImageFilter.GaussianBlur(5))); rim = Image.new("RGBA", (w, h), (255, 196, 130, 0)); rim.putalpha(e.point(lambda v: int(min(255, v * .7)))); cu.put(im, pl, off=(-12, 8), r=14, a=.7)
    rng = np.random.default_rng(11); band = Image.new("RGBA", (w, h)); db = ImageDraw.Draw(band); x1 = 800; y_t, y_b = 496, 700
    top = [(i * x1 / 40, y_t + rng.uniform(-2, 2)) for i in range(41)]; right = [(x1 + rng.uniform(-14, 16), y_t + j * (y_b - y_t) / 12) for j in range(13)]; bot = [(i * x1 / 40, y_b + rng.uniform(-6, 6)) for i in range(40, -1, -1)]
    db.polygon([(0, y_t)] + top + right + bot + [(0, y_b)], fill=(186, 26, 30, 255)); cu.put(im, band, off=(4, 8), r=8, a=.7)
    d = ImageDraw.Draw(im); FS = lambda t, wd: ImageFont.truetype(cu.AN, int(wd / ImageFont.truetype(cu.AN, 1000).getlength(t) * 1000))
    def line(y, parts, wd):
        f_ = FS("".join(t for t, _ in parts), wd); x = 30
        for t, c in parts: d.text((x + 4, y + 5), t, font=f_, fill=(60, 6, 8, 255)); d.text((x, y), t, font=f_, fill=c + (255,)); x += d.textlength(t, font=f_)
    line(500, [("THEY WON IN ONE HOUR", cu.CREAM)], 560); line(578, [("THEN ", cu.CREAM), ("HANGED", (255, 208, 70)), (" 9 PRISONERS", cu.CREAM)], 744)
    im.convert("RGB").save("youtube/thumb_v2_C.jpg", quality=93, subsampling=0); print("saved v2 C")
def sheet():
    N = [("A v2 (In The Margins merge)", "youtube/thumb_v2_A.jpg"), ("B v2 (navy)", "youtube/thumb_v2_B.jpg"), ("C new (Back Door; the landscape is an AI painting)", "youtube/thumb_v2_C.jpg")]
    O = [("A as delivered", "youtube/thumb_A_MAIN.jpg"), ("B as delivered", "youtube/thumb_B.jpg"), ("In The Margins: Saratoga", "youtube/thumb/refs/ref_-YuEegyN5vQ.jpg"), ("ours, published: Grant Back Door", "../reference/thumbnails/ref-A-backdoor-PUBLISHED-grant.jpg"), ("ours #29 Geronimo A", "../geronimo/youtube/thumb_A.jpg"), ("ours #27 Little Bighorn A", "../littlebighorn/youtube/thumb_A.jpg")]
    I = [(t, Image.open(p).convert("RGB").resize((1280, 720), Image.LANCZOS)) for t, p in N + O]; F = lambda z: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", z)
    s = Image.new("RGB", (3960, 1900), (15, 15, 15)); d = ImageDraw.Draw(s)
    for i, (t, im) in enumerate(I[:3]): d.text((30 + i * 1310, 14), t + "  (full size 1280 x 720)", font=F(24), fill="white"); s.paste(im, (30 + i * 1310, 50))
    for i, (t, im) in enumerate(I[3:]): d.text((30 + i * 650, 800), t, font=F(18), fill=(200, 200, 200)); s.paste(im.resize((630, 354), Image.LANCZOS), (30 + i * 650, 830))
    for y, w, h in [(1220, 320, 180), (1470, 168, 94)]:
        d.text((30, y), f"feed size {w} x {h}: A v2, B v2, C, A and B as delivered, then the four references", font=F(20), fill=(200, 200, 200))
        for i, (_, im) in enumerate(I): s.paste(im.resize((w, h), Image.LANCZOS), (30 + i * (w + 16), y + 34))
    d.text((30, 1630), "168 x 94 enlarged 2x (the same pixels): A v2, B v2, C, A delivered, B delivered", font=F(20), fill=(200, 200, 200))
    for i in range(5): s.paste(I[i][1].resize((168, 94), Image.LANCZOS).resize((336, 188), Image.NEAREST), (30 + i * 352, 1664))
    s.save("youtube/thumbs_v2_sheet.jpg", quality=90); print("sheet")
if __name__ == "__main__":
    for a in sys.argv[2:] or ["A", "B", "sheet"]: dict(A=make_A, B=make_B, C=make_C, sheet=sheet)[a]()
