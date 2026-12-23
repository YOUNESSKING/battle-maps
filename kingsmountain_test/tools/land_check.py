"""Land-on-the-word check sheet: for every cue of a land table, the frame 4 before the landing ("not yet") beside the landing frame.
usage (from kingsmountain_test/): python3 tools/land_check.py FILM.mp4 LAND.json OUT.jpg [id,id,...]
LAND.json = {"land": [{"id", "t", "frame", "what"}]} (v3/dump_land.cjs) ; the spoken word comes from audio/word_times.json (nearest word start)."""
import json, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont
mp4, landf, out = sys.argv[1:4]; only = sys.argv[4].split(",") if len(sys.argv) > 4 else None
L = [c for c in json.load(open(landf))["land"] if not only or c["id"] in only]
W = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "audio", "word_times.json")))
words = [(w["start"], w["w"]) for p in W["paragraphs"] for w in p["words"]]
def near(t): i = min(range(len(words)), key=lambda k: abs(words[k][0] - t)); return " ".join(w for _, w in words[i:i + 4]), words[i][0]
def grab(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{(f + 0.5) / 30:.4f}", "-i", mp4, "-vf", "scale=480:270", "-frames:v", "1", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True)
    import io; return Image.open(io.BytesIO(r.stdout)).convert("RGB")
F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 15)
cols = 3; rows = (len(L) + cols - 1) // cols; cw, ch = 980, 300
S = Image.new("RGB", (cols * cw, rows * ch), (18, 18, 18)); d = ImageDraw.Draw(S)
for k, c in enumerate(L):
    x, y = (k % cols) * cw, (k // cols) * ch; f = c["frame"]; wd, wt = near(c["t"])
    S.paste(grab(max(0, f - 4)), (x + 4, y + 26)); S.paste(grab(f), (x + 492, y + 26))
    d.text((x + 6, y + 4), f"{c['id']}  | not yet: f{f-4}  | landed: f{f} ({c['t']:.2f}s)  | spoken: \"{wd}\" @{wt:.2f}s ({(c['t']-wt)*30:+.0f}f)", font=F, fill=(240, 220, 150))
S.save(out, quality=86); print(out, len(L), "cues")
