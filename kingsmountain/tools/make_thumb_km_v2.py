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
    a = np.asarray(mk).astype(np.float32) / 255; a = cv2.GaussianBlur(cv2.erode(smooth(.45, .75, a), np.ones((13, 13), np.uint8)), (0, 0), 1.6)
    a[-int(8 * UP):] = a[-int(8 * UP) - 1]                                     # the frame's lower edge is not part of him
    p = np.asarray(big).astype(np.float32) / 255
    p = cv2.bilateralFilter(p, 0, .035, 5)                                     # JPEG blocks of the small file, not the brushwork
    hp = p - cv2.GaussianBlur(p, (0, 0), 4); p = np.clip(p + .55 * hp, 0, 1)     # edges back after the enlargement
    l = p @ np.array([.3, .59, .11], np.float32); lo = cv2.GaussianBlur(l, (0, 0), 40)
    g = np.clip(.5 + (l - .5) * 1.14 + (lo - .45) * .12, 0, 1) / np.maximum(l, 1e-3); p = np.clip(p * g[..., None], 0, 1)   # a little more light and shade
    l = p @ np.array([.3, .59, .11], np.float32); p = np.clip(l[..., None] + (p - l[..., None]) * 1.06, 0, 1)
    return np.dstack([p, a]), dict(cx=250 * UP, top=84 * UP, chin=262 * UP)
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
    o[..., :3] *= (1 - .70 * smooth(540, 715, yy))[..., None]; im = m.portrait(im, np.dstack([o[..., :3], al]), 8)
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
    o[..., :3] *= (1 - .6 * smooth(560, 720, yy))[..., None]; im = m.portrait(im, o, 12)
    (ax, ay), R = m.B_LOW[0], m.B_LOW[1]; t = "KINGS MOUNTAIN"; wd = ImageFont.truetype(m.AN, 1000).getlength(t) * 40 / 1000 + 24; e, lx1, ly1 = m.strip(blank(), ax - wd / 2, ay + R * .74, [(t, m.INK)], 40, pad=(12, 7))
    top = Image.new("L", (W, H)); d = ImageDraw.Draw(top); d.ellipse([(ax - R * 1.24) * K, (ay - R * 1.24) * K, (ax + R * 1.24) * K, (ay + R * 1.24) * K], fill=255); d.rectangle([(ax - wd / 2) * K, (ay + R * .74) * K, lx1 * K, ly1 * K], fill=255)
    sh = blank(); sh.paste(blank((0, 0, 0, 200)), (5 * K, 9 * K), top); im = over(im, blur(sh, 8)); o_ = old.copy(); o_.putalpha(top.filter(ImageFilter.GaussianBlur(1.5))); im = over(im, o_)   # the delivered seal and its label go back on top
    im.convert("RGB").save("youtube/thumb_v2_B_2560x1440.jpg", quality=94, subsampling=0); im.convert("RGB").resize((1280, 720), Image.LANCZOS).save("youtube/thumb_v2_B.jpg", quality=93, subsampling=0); print("saved v2 B", f)
def sheet():
    L = [("A v2 (colour painting)", "youtube/thumb_v2_A.jpg"), ("B v2 (colour painting)", "youtube/thumb_v2_B.jpg"), ("A as delivered", "youtube/thumb_A_MAIN.jpg"), ("B as delivered", "youtube/thumb_B.jpg")]
    refs = [("In The Margins: Saratoga", "youtube/thumb/refs/ref_-YuEegyN5vQ.jpg"), ("ours #29 Geronimo A", "../geronimo/youtube/thumb_A.jpg"), ("ours #27 Little Bighorn A", "../littlebighorn/youtube/thumb_A.jpg")]
    I = [(t, Image.open(p).convert("RGB").resize((1280, 720), Image.LANCZOS)) for t, p in L + refs]; F = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s)
    s = Image.new("RGB", (2640, 2080), (15, 15, 15)); d = ImageDraw.Draw(s)
    for i, (t, im) in enumerate(I[:2]): d.text((30 + i * 1300, 14), t + "  (full size 1280 x 720)", font=F(24), fill="white"); s.paste(im, (30 + i * 1300, 50))
    for i, (t, im) in enumerate(I[2:]): d.text((30 + i * 520, 800), t, font=F(18), fill=(200, 200, 200)); s.paste(im.resize((500, 281), Image.LANCZOS), (30 + i * 520, 830))
    for y, w, h in [(1150, 320, 180), (1400, 168, 94)]:
        d.text((30, y), f"feed size {w} x {h}: A v2, B v2, A and B as delivered, then the three references", font=F(20), fill=(200, 200, 200))
        for i, (_, im) in enumerate(I): s.paste(im.resize((w, h), Image.LANCZOS), (30 + i * (w + 16), y + 34))
    d.text((30, 1560), "168 x 94 enlarged 2x (the same pixels): A v2, A as delivered, B v2, B as delivered", font=F(20), fill=(200, 200, 200))
    for i, k in enumerate((0, 2, 1, 3)): s.paste(I[k][1].resize((168, 94), Image.LANCZOS).resize((336, 188), Image.NEAREST), (30 + i * 352, 1594))
    d.text((30, 1810), "faces at full size: v2, delivered", font=F(20), fill=(200, 200, 200))
    for i, k in enumerate((0, 2)): s.paste(I[k][1].crop((860, 60, 1240, 290)), (30 + i * 400, 1840))
    s.save("youtube/thumbs_v2_sheet.jpg", quality=90); print("sheet")
if __name__ == "__main__":
    for a in sys.argv[2:] or ["A", "B", "sheet"]: dict(A=make_A, B=make_B, sheet=sheet)[a]()
