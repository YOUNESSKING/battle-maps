"""Kings Mountain TEST: the owner's sheet for "the battle on our painted map" (no desk, no animation). THE MAP IS ONE FILE: battle_desk/sheet.json "map"
(5760 x 3240, the kmridge window 960,470,960x540); swap it and run again, every panel follows.
Panels: A the map wide; B the two closest framings; C six moments with the 2h boxes (mock-up: boxes composed on the still map at the film's own positions)
plus the approved smoke unchanged (a still from the film's real engine on this map); the two box options and two framings; D the mechanics, one small panel
each; E the dive's end frame beside the map; F the critics' scores per round.
usage (from kingsmountain_test/): python3 battle_desk/make_sheet.py  ->  battle_desk/sheet/battle_map_sheet.jpg (+ the panels as separate files)"""
import json, math, os, subprocess, sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import stage
K = stage.K; T = stage.T; CFG = json.load(open(f"{K}/sheet.json")); mp = Image.open(f"{K}/{CFG['map']}").convert("RGB"); M = json.load(open(f"{K}/moments.json")); MO = {m["id"]: m for m in M["moments"]}
OUT = f"{K}/sheet"; os.makedirs(OUT, exist_ok=True); F = lambda s: ImageFont.truetype(stage.GAR, s); FC = lambda s: ImageFont.truetype(stage.CIN, s)
INK = (52, 40, 26); CREAM = (236, 226, 196); GOLD = (240, 200, 120); rng = np.random.default_rng(7)
CEN = (1445, 815); WM = 560                                                           # the battle's framing: centre and width in kmridge map px

def ink_line(d, pts, w=5, col=(40, 28, 16, 250), wob=1.6):
    """a line drawn by hand in ink: a little wander, the pressure swelling and thinning"""
    p = np.array(pts, float); t = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; n = max(8, int(t[-1] / 7)); u = np.linspace(0, t[-1], n); q = np.c_[np.interp(u, t, p[:, 0]), np.interp(u, t, p[:, 1])] + rng.normal(0, wob, (n, 2)) * np.clip(np.minimum(u, u[::-1]) / 20, 0, 1)[:, None]
    for i in range(n - 1): d.line([tuple(q[i]), tuple(q[i + 1])], fill=col, width=max(2, int(round(w * (.7 + .45 * math.sin(i * .55 + p[0][0]))))))
    return q
def ink_arrow(L, a, b, w=5, stop=False, bend=.16):
    """the arrow of a charge, drawn live in ink (curved a little); with stop=True, a short bar where it was stopped"""
    d = ImageDraw.Draw(L); a, b = np.array(a, float), np.array(b, float); m = (a + b) / 2 + np.array([-(b - a)[1], (b - a)[0]]) * bend; ts = np.linspace(0, 1, 14); pts = [tuple((1 - t) ** 2 * a + 2 * t * (1 - t) * m + t * t * b) for t in ts]
    q = ink_line(d, pts, w); v = q[-1] - q[-4]; v /= np.hypot(*v) + 1e-6; nrm = np.array([-v[1], v[0]]); hl = 20 + w * 2
    for sg in (1, -1): ink_line(d, [tuple(q[-1]), tuple(q[-1] - v * hl + nrm * sg * hl * .5)], w, wob=.6)
    if stop: e = q[-1] + v * 13; ink_line(d, [tuple(e + nrm * 26), tuple(e - nrm * 26)], w + 1, wob=.8)
def frame(mid, wm=WM, cen=CEN, names=True, style="desk", under=None, over=None):
    stage.STYLE = style; fr = stage.Frame(mp, cen[0], cen[1], wm); return stage.moment(fr, MO[mid], names=M["names"] if names else None, extra_under=under, extra_over=over), fr
def cap(im, text, w=None, size=26, sub=None):
    w = w or im.width; im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if im.width != w else im; h = 44 + (30 if sub else 0); o = Image.new("RGB", (w, im.height + h), (16, 16, 16)); o.paste(im, (0, 0)); d = ImageDraw.Draw(o)
    d.text((6, im.height + 6), text, font=F(size), fill=GOLD)
    if sub: d.text((6, im.height + 38), sub, font=F(size - 5), fill=(190, 184, 166))
    return o
def grid(tiles, cols, gap=16):
    w = tiles[0].width; hs = [max(t.height for t in tiles[r * cols:(r + 1) * cols]) for r in range((len(tiles) + cols - 1) // cols)]; o = Image.new("RGB", (cols * w + (cols - 1) * gap, sum(hs) + gap * (len(hs) - 1)), (16, 16, 16))
    for i, t in enumerate(tiles): o.paste(t, ((i % cols) * (w + gap), sum(hs[:i // cols]) + gap * (i // cols)))
    return o
def crop_map(cx, cy, wmap):
    k = stage.S; w = wmap * k; h = w * 9 / 16; x0, y0 = (cx - 960) * k - w / 2, (cy - 470) * k - h / 2; return mp.crop((int(x0), int(y0), int(x0 + w), int(y0 + h))).resize((1920, 1080), Image.LANCZOS)

# ---------------- A, B: the map
A = cap(mp.resize((1920, 1080), Image.LANCZOS), "A. THE MAP, whole sheet = the battle's wide view (where the dive lands)", 1500)
B1 = cap(crop_map(1473, 786, 320), "B1. Closest framing, the camp end (print pixels 1:1)", 742); B2 = cap(crop_map(1347, 866, 320), "B2. Closest framing, the south-west end (print pixels 1:1)", 742)

# ---------------- C: six moments (the film's own positions), option 1 boxes
def over_up(L, fr):
    for k_, a, b in MO["up"].get("arrows", []): a, b = np.array(a, float), np.array(b, float); ink_arrow(L, fr.xy(a + (a - b) * 2.2), fr.xy(b + (b - a) * 1.2), 7)      # the film's short push arrows, drawn longer in ink
def over_charge(L, fr):
    for k_, a, b in MO["charge"]["charge"]: ink_arrow(L, fr.xy(a), fr.xy(b), 8, stop=True)
def over_fg(L, fr):
    m = MO["ferguson"]
    if m.get("fg_from"): ink_arrow(L, fr.xy(m["fg_from"]), fr.xy(m["fg"]), 4, stop=True, bend=.1)
C = []
for mid, ov in (("ring", None), ("up", over_up), ("charge", over_charge), ("back", None), ("ferguson", over_fg), ("flags", None)):
    im, _ = frame(mid, over=ov); im.save(f"{OUT}/moment_{mid}.jpg", quality=90); C.append(cap(im, "C. " + MO[mid]["title"], 742, 24, sub="film " + str(MO[mid]["film_s"]) + " s: \"" + MO[mid]["words"][:74] + ("..." if len(MO[mid]["words"]) > 74 else "") + "\""))
# the approved smoke, unchanged: a still of the film's real engine on this map (battle_desk/scene_on_map.py)
eng = sorted(f for f in os.listdir(f"{K}/build/engine_stills") if f.startswith("frame-")) if os.path.isdir(f"{K}/build/engine_stills") else []
SMK = [cap(Image.open(f"{K}/build/engine_stills/{f}").convert("RGB"), "C. THE SMOKE YOU APPROVED, UNCHANGED (real engine, still " + str(i + 1) + ")", 742, 24, sub="the film's own battle scene played on this map: not a mock-up") for i, f in enumerate(eng[:2])]

# ---------------- boxes: two options, two framings, phone size
def tilt(style, mid="charge"):
    stage.STYLE = style; stage.FW, stage.FH, stage.BOXK = 2600, 1900, 1.5; im = stage.moment(stage.Frame(mp, 1445, 752, 650), MO[mid], names=None); stage.FW, stage.FH, stage.BOXK = 1920, 1080, 1.0
    return Image.fromarray(cv2.warpPerspective(np.asarray(im), cv2.getPerspectiveTransform(np.float32([[330, 80], [2270, 80], [2600, 1900], [0, 1900]]), np.float32([[0, 0], [1920, 0], [1920, 1080], [0, 1080]])), (1920, 1080), flags=cv2.INTER_AREA))
bx = [("BOXES option 1, straight down: the desk scenes' box", frame("charge", style="desk")[0]), ("BOXES option 2, straight down: the same box as a thin counter", frame("charge", style="counter")[0]), ("BOXES option 1, slight tilt (boxes lie on the ground)", tilt("desk")), ("BOXES option 2, slight tilt", tilt("counter"))]
BX = [cap(im, t, 742, 24) for t, im in bx]; PH = [cap(im.resize((640, 360), Image.LANCZOS), "phone size (640 px): " + t.split(":")[0].replace("BOXES ", ""), 366, 19) for t, im in bx]
def one_box(style):
    o = Image.new("RGB", (420, 240), (104, 106, 58)); o.paste(crop_map(1440, 811, 70).resize((420, 240), Image.LANCZOS)); stage.STYLE = style
    for i, (sd, kd) in enumerate((("red", "inf"), ("blue", "inf"))): b = stage.box_png(sd, kd, k=2.2); o.paste(b, (30 + i * 190, 120 - b.height // 2), b)
    return o
BIG = [cap(one_box("desk"), "option 1 at 2.2x", 366, 19), cap(one_box("counter"), "option 2 at 2.2x: thickness, pressed cross", 366, 19)]

# ---------------- D: mechanics, one small panel each (mock-ups on the still map)
def small(im, text, sub=None): return cap(im.resize((960, 540), Image.LANCZOS), text, 490, 20, sub=sub)
D = []
im, _ = frame("charge", wm=380, cen=(1380, 860), over=over_charge); D.append(small(im, "D1. INK DRAWN LIVE: each charge's arrow,", "and a bar where it was stopped"))
def over_whistle(L, fr):
    d = ImageDraw.Draw(L); x, y = fr.xy(MO["back"]["red"]["fg"])
    for i, r in enumerate((52, 84, 120, 160)): d.arc((x - r, y - r * .62, x + r, y + r * .62), 200, 340, fill=(246, 238, 218, 210 - i * 45), width=4 - (i > 1)); d.arc((x - r, y - r * .62, x + r, y + r * .62), 20, 160, fill=(246, 238, 218, 210 - i * 45), width=4 - (i > 1))
im, _ = frame("back", wm=380, cen=(1500, 760), over=over_whistle); D.append(small(im, "D2. FERGUSON'S WHISTLE as a ripple", "sourced: he rallied his men with a whistle (Draper 1881)"))
im, _ = frame("flags", wm=380, cen=(1500, 760)); D.append(small(im, "D3. WHITE PENNANTS at the surrender", "on the boxes that gave up; grey boxes = men out of the fight"))
def slip(lines, w=560, title=None):
    h = 70 + 54 * len(lines) + (50 if title else 0); o = Image.new("RGB", (w, h), (238, 228, 198)); a = np.asarray(o).astype(np.float32) + rng.normal(0, 3.5, (h, w, 1)); o = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(o); y = 28
    if title: d.text((w / 2, y + 8), title, font=FC(28), fill=INK, anchor="mm"); d.line((40, y + 34, w - 40, y + 34), fill=INK, width=2); y += 58
    for lab, n, tal in lines:
        d.text((34, y), lab, font=F(30), fill=INK); d.text((w - 34, y), n, font=F(34), fill=(140, 44, 28), anchor="ra")
        x = 34
        for i in range(tal):
            if i % 5 == 4: d.line((x - 44, y + 50, x - 4, y + 38), fill=INK, width=3)
            else: d.line((x + rng.normal(0, .8), y + 37, x + rng.normal(0, .8), y + 51), fill=INK, width=3); x += 11
            if i % 5 == 4: x += 9
        y += 54
    d.rectangle((6, 6, w - 7, h - 7), outline=INK, width=2); return o
def with_slip(im, s, at=(1240, 90)):
    im = im.copy().convert("RGBA"); sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle((at[0] + 10, at[1] + 12, at[0] + s.width + 10, at[1] + s.height + 12), fill=(0, 0, 0, 120)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(9))); im.paste(s, at); return im.convert("RGB")
im, _ = frame("flags", wm=WM, names=False); led = slip([("Loyalists killed", "about 160", 16), ("badly wounded", "about 160", 16), ("prisoners", "over 600", 0), ("Patriots killed", "28", 3), ("wounded", "62", 6)], title="THE COST, 7 OCTOBER 1780")
led = led.resize((int(led.width * 1.75), int(led.height * 1.75)), Image.LANCZOS); D.append(small(with_slip(im, led, (900, 60)), "D4. THE LOSSES as an inked ledger slip", "one tally stroke = ten men; numbers from the film's own sources"))
# the time slip the film's way: the real slips of the finished test film (a crop of its own frame)
film = f"{T}/build/KingsMountain_V9_kit.mp4"; tf = f"{OUT}/_film_32.png"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "32", "-i", film, "-frames:v", "1", tf], check=True); f32 = Image.open(tf).convert("RGB")
im, _ = frame("ring", wm=WM, names=False); sl = f32.crop((0, 0, int(f32.width * .30), int(f32.height * .30))); sl = sl.resize((int(1920 * .30), int(1080 * .30)), Image.LANCZOS); msk = Image.new("L", sl.size, 0); ImageDraw.Draw(msk).rectangle((40, 30, sl.width - 20, sl.height - 30), fill=255)
im2 = im.copy(); im2.paste(sl, (0, 0), msk.filter(ImageFilter.GaussianBlur(14))); D.append(small(im2, "D5. THE TIME, the film's way: the date slip", "and the hour slip (cut from the finished test film's own frame)"))
def light(im, c, r):
    a = np.asarray(im).astype(np.float32); yy, xx = np.mgrid[0:1080, 0:1920]; dd = np.hypot((xx - c[0]) / 1.25, yy - c[1]); m = np.clip((dd - r) / (r * .9), 0, 1) ** 1.3; return Image.fromarray(np.clip(a * (1 - .52 * m[..., None]) + np.float32([10, 8, 2]) * (1 - m[..., None]) * .0, 0, 255).astype(np.uint8))
im, fr = frame("ferguson", wm=WM, names=False, over=over_fg); c = fr.xy(MO["ferguson"]["fg"]); x0 = int(np.clip(c[0] - 480, 0, 960)); two = Image.new("RGB", (1920, 1080)); two.paste(light(im, c, 560).crop((x0, 0, x0 + 956, 1080)), (0, 0)); two.paste(light(im, c, 240).crop((x0, 0, x0 + 956, 1080)), (964, 0))
D.append(small(two, "D6. THE LIGHT CIRCLE tightens on the action", "left: wide; right: closed on Ferguson as he falls"))

# ---------------- E: the dive's end frame beside the map at the same framing
te = f"{OUT}/_film_22.png"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "22", "-i", film, "-frames:v", "1", te], check=True)
E1 = cap(Image.open(te).convert("RGB"), "E. THE DIVE'S END FRAME NOW (test film, 22 s)", 742, 24); im, _ = frame("ring", wm=960, cen=(1440, 740), names=False)
E2 = cap(im, "E. THE SAME FRAMING ON THE NEW MAP", 742, 24, sub="the dive's last frames must be re-made on this map for a seamless join")

# ---------------- F: scores
SC = CFG.get("scores", [])
def table(rows, w=1500):
    o = Image.new("RGB", (w, 60 + 40 * len(rows)), (16, 16, 16)); d = ImageDraw.Draw(o); d.text((6, 6), "F. THE MAP'S ROUNDS AND THE CRITICS' SCORES (out of 10)", font=F(28), fill=GOLD)
    for i, r in enumerate(rows):
        for j, (t, x) in enumerate(zip(r, (10, 150, 330, 510))): d.text((x, 54 + 40 * i), str(t), font=F(24), fill=CREAM if i else (190, 184, 166))
    return o
Ft = table([("round", "craft critic", "viewer-historian", "what it was")] + SC)

# ---------------- the sheet
head = Image.new("RGB", (1500, 150), (16, 16, 16)); d = ImageDraw.Draw(head); d.text((6, 6), "KINGS MOUNTAIN TEST: THE BATTLE ON OUR PAINTED MAP (a sheet first: no animation, no desk)", font=F(36), fill=CREAM)
d.text((6, 56), "Map shown: " + CFG.get("map_note", CFG["map"]) + ". Everything below follows the map file: swap one file, run again.", font=F(24), fill=(190, 184, 166))
d.text((6, 90), "REAL: the map; the smoke stills (the film's engine); the time slips; the dive frame.   MOCK-UP: boxes, ink, whistle, pennants, ledger, light circle (drawn on stills).", font=F(22), fill=(190, 184, 166))
vt = Image.new("RGB", (1500, 150), (16, 16, 16)); d = ImageDraw.Draw(vt); d.text((6, 6), "G. THE VOICE, version A with real pauses (sound, not on this sheet)", font=F(28), fill=GOLD)
d.text((6, 48), "The battle passage in our locked voice, each phrase spoken on its own and joined with marked silences: 78.7 s against 66.6 s now;", font=F(23), fill=CREAM)
d.text((6, 80), "pauses of 0.3 s or more: 34 (23.8 s in all) against 17 (8.6 s). Same loudness. Nobody has listened to it yet. Files: battle_desk/voice_test/ (the .wav files are not in git).", font=F(23), fill=CREAM)
parts = [head, A, grid([B1, B2], 2), grid(C + SMK, 2), grid(BX, 2), grid(PH + BIG[:0], 4), grid(BIG, 4) if False else grid(BIG + [Image.new("RGB", (366, 10), (16, 16, 16))] * 2, 4), grid(D, 3), grid([E1, E2], 2), Ft, vt]
H_ = sum(p.height for p in parts) + 28 * (len(parts) - 1); S = Image.new("RGB", (1500, H_), (16, 16, 16)); y = 0
for p in parts: S.paste(p, (0, y)); y += p.height + 28
S.save(f"{OUT}/battle_map_sheet.jpg", quality=88); grid(BX, 2).save(f"{OUT}/panel_boxes.jpg", quality=90); grid(D, 3).save(f"{OUT}/panel_mechanics.jpg", quality=90); grid(C + SMK, 2).save(f"{OUT}/panel_moments.jpg", quality=90)
for f_ in (tf, te): os.remove(f_)
print("sheet ->", f"{OUT}/battle_map_sheet.jpg", S.size, "engine stills:", len(SMK))
