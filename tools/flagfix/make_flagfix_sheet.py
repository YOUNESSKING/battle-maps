"""Flag fix 2026-12-23: before/after sheet with a crop of every Confederate banner of a film.
usage: python3 tools/flagfix/make_flagfix_sheet.py FILM DETECT_DIR WORK_DIR [DIVE_FRAMES]   -> FILM/build/sheet-flagfix.jpg
 DETECT_DIR holds <film>_<scene>.json = [[frame, score, x, y, w, h], ...] (First National pennant found in FILM/renders_full/<scene>.mp4, every 15th frame).
 AFTER = the delivered render; BEFORE = a still of the same scene at the same instant built in WORK_DIR (outside the repo) with the old
 battle-flag file in the red-side slot (hyperframes snapshot). Frames of hook-a before DIVE_FRAMES (the 3D dive + seam) have no 2D 'before'."""
import cv2, glob, json, os, shutil, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
film, det, work = sys.argv[1].rstrip("/"), sys.argv[2], sys.argv[3]; dive = int(sys.argv[4]) if len(sys.argv) > 4 else 258
name = os.path.basename(film); R = "/home/user/battle-maps"
picks = []
for f in sorted(glob.glob(f"{det}/{name}_*.json")):
    sc = os.path.basename(f)[len(name) + 1:-5]; tr = []
    for h in json.load(open(f)):
        for t in tr:
            if 0 < h[0] - t[-1][0] <= 45 and abs(h[2] - t[-1][2]) < 250 and abs(h[3] - t[-1][3]) < 250: t.append(h); break
        else: tr.append([h])
    for t in tr:
        if len(t) >= 2: picks.append((sc, max(t, key=lambda h: h[1]), t[0][0], t[-1][0]))
CW, CH, Z = 300, 220, 2
def crop(im, h):
    x, y = int(h[2] + h[4] / 2), int(h[3] - 40); x0 = min(max(x - CW // 2, 0), im.width - CW); y0 = min(max(y - CH // 2, 0), im.height - CH)
    return im.crop((x0, y0, x0 + CW, y0 + CH)).resize((CW * Z, CH * Z), Image.LANCZOS)
by = {}
for p in picks: by.setdefault(p[0], []).append(p)
tiles = []
for sc, ps in by.items():
    cap = cv2.VideoCapture(f"{film}/renders_full/{sc}.mp4"); d = f"{work}/{sc}"; out = f"{work}/out-{sc}"
    need = [p for p in ps if not (sc == "hook-a" and p[1][0] < dive)]
    if need and len(glob.glob(f"{out}/frame-*.png")) != len(need):
        shutil.rmtree(d, ignore_errors=True); subprocess.run(["cp", "-rL", f"{film}/scenes/{sc}", d], check=True)
        shutil.copy(f"{film}/assets/media/csa_battle_flag.png", f"{d}/assets/media/gb_flag_1606.png")
        subprocess.run(["hyperframes", "snapshot", ".", "--at", ",".join(f"{p[1][0] / 30:.4f}" for p in need), "--no-end", "-o", out, "--timeout", "170000"], cwd=d, capture_output=True)
        shutil.rmtree(d, ignore_errors=True)
    snaps = sorted(glob.glob(f"{out}/frame-*.png"))
    for p in ps:
        h = p[1]; cap.set(1, h[0]); ok, im = cap.read(); a = crop(Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB)), h)
        b = crop(Image.open(snaps[need.index(p)]).convert("RGB").resize((1920, 1080)), h) if p in need and len(snaps) == len(need) else None
        tiles.append((f"{sc}  {h[0] / 30:.1f} s  (on screen {p[2] / 30:.0f}-{p[3] / 30:.0f} s)" + ("" if b else "   [3D dive pin: no 2D before; old look on build/sheet-dive.jpg]" if p not in need else "   [no before still: this scene is too heavy for a single still here; same banner as the neighbouring scenes]"), b, a))
F = f"{R}/custer/tools/oswald-latin-700-normal.ttf"; f1, f2 = ImageFont.truetype(F, 34), ImageFont.truetype(F, 20)
C = 3; TW, TH = CW * Z * 2 + 10, CH * Z + 34; rows = (len(tiles) + C - 1) // C
S = Image.new("RGB", (C * (TW + 20) + 20, 90 + rows * (TH + 16)), (24, 22, 18)); D = ImageDraw.Draw(S)
D.text((20, 14), f"{name}: flag fix. Every Confederate banner, BEFORE (battle flag, left) / AFTER (First National, right)", font=f1, fill=(247, 243, 234))
for i, (lab, b, a) in enumerate(tiles):
    x, y = 20 + (i % C) * (TW + 20), 90 + (i // C) * (TH + 16); D.text((x, y), lab, font=f2, fill=(201, 180, 138))
    if b: S.paste(b, (x, y + 30))
    S.paste(a, (x + CW * Z + 10, y + 30))
S.save(f"{film}/build/sheet-flagfix.jpg", quality=88); print(len(tiles), "banners", S.size)
