"""Land-on-the-word check of a BUILT scene. usage: python3 desk/land_check.py SCENE [--mp4 FILE] [--only id,id] [--no-sheet]
1. machine check of every landing: EARLY = its text is visible 5 frames before it lands; LATE = not readable on the landing frame; OFFWORD = the
   landing is not 0..+2 frames from a word start (hits: -2..+2); OFFFRAME = part of a paper is outside the frame when it lands.
2. desk/build/<SCENE>_land.jpg: the frame 4 before each landing beside the landing frame, with the spoken words (stills from the page, or --mp4)."""
import argparse, io, json, os, subprocess
from stills import stills
from PIL import Image, ImageDraw, ImageFont
K = os.path.dirname(os.path.abspath(__file__)); a = argparse.ArgumentParser(); a.add_argument("scene"); a.add_argument("--mp4"); a.add_argument("--only"); a.add_argument("--no-sheet", action="store_true"); a.add_argument("--plates", action="store_true"); a = a.parse_args(); d0 = f"{K}/{'scenes_p' if a.plates else 'scenes'}/{a.scene}"
if subprocess.run(["node", f"{K}/kit/probe.cjs", d0]).returncode: raise SystemExit("probe failed")
L = json.load(open(f"{d0}/land.json"))["land"]; S = json.load(open(f"{d0}/scene.json")); words = [(w[2], w[1]) for w in S["words"]]; n = S["frames"]
if a.only: L = [c for c in L if c["id"] in a.only.split(",")]
def near(t): i = min(range(len(words)), key=lambda k: abs(words[k][0] - t)); return " ".join(w for _, w in words[i:i + 4]), words[i][0]
bad = 0
for c in L:
    c["say"], c["wt"] = near(c["t"]); c["off"] = round((c["t"] - c["wt"]) * 30); f = []
    if c["text"] and c["before"] > .05: f.append(f"count-up, {c['lead']} s lead (expected)" if c["lead"] else f"EARLY: opacity {c['before']} 5 frames before")
    if c["text"] and c["at"] < .9: f.append(f"LATE: opacity {c['at']} on the landing frame")
    if not (0 if c["text"] else -2) <= c["off"] <= 2: f.append(f"OFFWORD {c['off']:+d} frames")
    if c["text"] and c["slip"] and (c["box"][0] < -2 or c["box"][1] < -2 or c["box"][2] > 1922 or c["box"][3] > 1082): f.append(f"OFFFRAME {c['box']}")
    if f and not all("expected" in x for x in f): bad += 1
    print(f"{'  ' if not f else '! '}{c['t']:8.3f} f{c['frame']:<5d} {c['id'][:38]:38s} \"{c['say']}\" {c['off']:+d}f  {'; '.join(f)}")
print(f"{len(L)} landings, {bad} to look at")
if not a.no_sheet:
    fr = sorted({f for c in L for f in (max(0, c["frame"] - 4), min(n - 1, c["frame"]))}); im = {}
    if a.mp4:
        for f in fr: im[f] = Image.open(io.BytesIO(subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{(f + .5) / 30:.4f}", "-i", a.mp4, "-frames:v", "1", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout)).convert("RGB")
    else:
        q = {f: f"{f / 30 + .001:.4f}" for f in fr}; g = stills(d0, list(q.values())); im = {f: g[q[f]] for f in fr}
    F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 15); cw, ch = 980, 300; SH = Image.new("RGB", (3 * cw, (len(L) + 2) // 3 * ch), (18, 18, 18)); d = ImageDraw.Draw(SH)
    for k, c in enumerate(L):
        x, y = k % 3 * cw, k // 3 * ch; f = min(n - 1, c["frame"]); SH.paste(im[max(0, c["frame"] - 4)].resize((480, 270)), (x + 4, y + 26)); SH.paste(im[f].resize((480, 270)), (x + 492, y + 26)); d.text((x + 6, y + 4), f"{c['id'][:30]} | f{f - 4} -> f{f} ({c['t']:.2f}s) | \"{c['say']}\" ({c['off']:+d}f)", font=F, fill=(240, 220, 150))
    os.makedirs(f"{K}/build", exist_ok=True); SH.save(f"{K}/build/{a.scene}{"_p" if a.plates else ""}_land.jpg", quality=86); print("sheet", f"{K}/build/{a.scene}{"_p" if a.plates else ""}_land.jpg")
