"""r22 share = the r21 share (frame-exact, 30 fps; its audio stream-copied = r18's) with
  share 180-257  = the opening seam frames (180-209 eased onto r21's levels at 180) (opening_seam_r22.py: OPENDIR/fNNNN.png; the dive re-rendered from 6.0 s)
  share 258-299  = the new hook-a render 8.0-10.0 s (hook frame = share frame - 240): the wagons side by side, gone before the frame edge
  share 740-1171 = the new m3d (lobed cannon cloud) xfaded into m3f 3.26-3.6 s (PODDIR/DC.mp4: share frame - 732; 1170-1171 = pure m3f, a check)
usage: python3 splice_r22.py R21.mp4 PODDIR OPENDIR OUT.mp4"""
import subprocess, sys, numpy as np
from PIL import Image
R21, PD, OPD, OUT = sys.argv[1:5]; W, H = 1920, 1080; N = W * H * 3
def rd(f): return subprocess.Popen(["ffmpeg", "-v", "error", "-i", f, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
def nxt(p): b = p.stdout.read(N); return np.frombuffer(b, np.uint8).reshape(H, W, 3) if len(b) == N else None
r, ha, dc = rd(R21), rd(f"{PD}/test-bw-hook-a.mp4"), rd(f"{PD}/DC.mp4")
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30", "-i", "-", "-i", R21, "-map", "0:v", "-map", "1:a",
                        "-c:v", "libx264", "-preset", "slow", "-crf", "22", "-maxrate", "3200k", "-bufsize", "6400k", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)
f = 0; dif = {}
while True:
    a = nxt(r)
    if a is None: break
    if 240 <= f <= 299: b = nxt(ha)
    if 732 <= f <= 1171: c = nxt(dc)
    if 180 <= f <= 257: out = np.asarray(Image.open(f"{OPD}/f{f:04d}.png").convert("RGB"))
    elif 258 <= f <= 299: out = b
    elif 740 <= f <= 1169: out = c
    else: out = a
    if f == 180: G = a.reshape(-1, 3).mean(0) / np.maximum(1, out.reshape(-1, 3).mean(0))   # the r18 frames (<= 179) were graded ~2-3 levels darker than the local dive render
    if 180 <= f <= 209: out = np.clip(out * (1 + (G - 1) * (209 - f) / 29), 0, 255).astype(np.uint8)   # eased out by 209 (r21's own r18 -> local join was at 209 / 210)
    if f in (180, 181, 299, 1170, 1171): cand = b if f == 299 else c if f >= 1170 else out; dif[f] = round(float(np.abs(cand.astype(int) - a.astype(int)).mean()), 2)   # the joins: new vs r21 (should be ~0 where nothing changed)
    enc.stdin.write(np.ascontiguousarray(out).tobytes()); f += 1
enc.stdin.close(); enc.wait(); print("frames", f, "mean |new - r21| at the joins", dif)
