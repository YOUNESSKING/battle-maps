"""Dark-frame scan of a rendered scene (Longstreet lesson 1): a frame is bad when > 15 % of its centre 960x540 pixels are within 4 of (26,20,16)
(the Chrome compositor checkerboard / black-oval fault). usage: python3 tools/dark_scan.py FILE.mp4 [...]"""
import subprocess, sys, numpy as np
for f in sys.argv[1:]:
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", f, "-vf", "crop=960:540:480:270,scale=480:270", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    n, bad = 0, []
    while True:
        b = p.stdout.read(480 * 270 * 3)
        if len(b) < 480 * 270 * 3: break
        a = np.frombuffer(b, np.uint8).reshape(270, 480, 3).astype(int)
        m = (np.abs(a - [26, 20, 16]).max(2) <= 4).mean()
        if m > 0.15: bad.append((n, round(m, 2)))
        n += 1
    print(f, "frames", n, "dark", len(bad), bad[:12])
