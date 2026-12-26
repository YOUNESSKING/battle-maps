"""Stills of a built scene: python3 tools/snap_km.py SCENE_DIR OUT.jpg t1,t2,... [COLS=3] [W=640]  (scene seconds; label = scene s / film s)"""
import glob, json, os, shutil, subprocess, sys, tempfile
from PIL import Image, ImageDraw
d, out, ts = sys.argv[1].rstrip("/"), sys.argv[2], [float(x) for x in sys.argv[3].split(",")]; C = int(sys.argv[4]) if len(sys.argv) > 4 else 3; W = int(sys.argv[5]) if len(sys.argv) > 5 else 640; H = W * 9 // 16
tj = open(f"{d}/timing.js").read(); f0 = json.loads(tj[tj.index("=") + 1:].strip().rstrip(";"))["abs_start"]
tmp = tempfile.mkdtemp(prefix="snapkm"); r = subprocess.run(["/root/hf0104/node_modules/.bin/hyperframes", "snapshot", ".", "--no-end", "-o", tmp + "/s", "--at", ",".join(map(str, ts))], cwd=d, capture_output=True, text=True)
fs = sorted(glob.glob(tmp + "/s/frame-*.png")); assert len(fs) == len(ts), r.stdout[-1500:] + r.stderr[-1500:]
keep = os.path.splitext(out)[0] + "_png"; shutil.rmtree(keep, ignore_errors=True); os.makedirs(keep)
sh = Image.new("RGB", (W * C, (H + 18) * ((len(fs) + C - 1) // C)), (20, 20, 20)); dr = ImageDraw.Draw(sh)
for i, (f, t) in enumerate(zip(fs, ts)):
    shutil.copy(f, f"{keep}/{t:06.2f}.png"); x, y = (i % C) * W, (i // C) * (H + 18)
    sh.paste(Image.open(f).convert("RGB").resize((W, H), Image.LANCZOS), (x, y + 18)); dr.text((x + 4, y + 3), f"{os.path.basename(d)} {t:.2f}s = film {t + f0:.2f}", fill=(255, 220, 120))
sh.save(out, quality=88); shutil.rmtree(tmp); shutil.rmtree(f"{d}/.hyperframes", ignore_errors=True); print(out, len(fs), [l for l in r.stdout.splitlines() if "rror" in l][:5])
