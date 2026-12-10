"""Longstreet opening splice = the r22 splice pattern (research/style_tests/stylew_borrow/tools/splice_r22.py; LOCK.md section 3 step 6):
dive frames up to the seam (lanczos 1280x720 -> 1920x1080), the seam frames (opening_seam_r22.py), then the 2D hook-a scene.
  frames 0 .. F0-1      : DIVE_DIR/fNNNN.jpg (frames18.mjs, the second pass with PLQ= for >= F0 is in the same folder)
  frames F0 .. 257+SH   : SEAM_DIR/fNNNN.png
  frames 258+SH .. end  : the hook-a render (its frame n = film frame n)
usage: DIVE_SW=7.0 python3 longstreet/tools/splice_opening.py DIVE_DIR SEAM_DIR HOOK_A.mp4 OUT.mp4 [F0=180+SH]"""
import os, subprocess, sys, numpy as np, cv2
DT = float(os.environ.get("DIVE_SW", "7.0")) - 7.0; SH = round(DT * 30)
DV, SM, HA, OUT = sys.argv[1:5]; F0 = int(sys.argv[5]) if len(sys.argv) > 5 else 180 + SH; F1 = 257 + SH
W, H = 1920, 1080; N = W * H * 3
p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", HA, "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], stdout=subprocess.PIPE)
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", "30", "-i", "-",
                        "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", OUT], stdin=subprocess.PIPE)
f = 0; src = {"dive": 0, "seam": 0, "scene": 0}
while True:
    b = p.stdout.read(N)
    if len(b) < N: break
    a = np.frombuffer(b, np.uint8).reshape(H, W, 3)
    if f < F0: out = cv2.resize(cv2.imread(f"{DV}/f{f:04d}.jpg"), (W, H), interpolation=cv2.INTER_LANCZOS4); src["dive"] += 1
    elif f <= F1: out = cv2.imread(f"{SM}/f{f:04d}.png"); src["seam"] += 1
    else: out = a; src["scene"] += 1
    enc.stdin.write(np.ascontiguousarray(out).tobytes()); f += 1
enc.stdin.close(); enc.wait(); print("frames", f, src)
