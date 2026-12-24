"""Joins of the V9 opening as groups of consecutive frames. usage: python3 tools/v9_sheet_km.py FILM.mp4 OUT.jpg [name:f0:f1:step ...]"""
import subprocess, sys
import cv2, numpy as np
F, out = sys.argv[1:3]; G = [a.split(":") for a in sys.argv[3:]] or [("globe to map", 164, 220, 4), ("swing to the desk shot", 308, 327, 1), ("dive onto the ridge", 508, 584, 4), ("closed cloud, the clouds part", 546, 570, 2)]; W, H, C = 384, 216, 7; rows = []
for n, a, b, s in G:
    a, b, s = int(a), int(b), int(s); r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{max(0, (a - .5) / 30):.4f}", "-i", F, "-frames:v", str((b - a) // s + 1), "-vf", f"select='lte(n,{b - a})*not(mod(n,{s}))',scale={W}:{H},format=bgr24", "-fps_mode", "passthrough", "-f", "rawvideo", "-"], capture_output=True).stdout
    I = [np.frombuffer(r, np.uint8, W * H * 3, k * W * H * 3).reshape(H, W, 3).copy() for k in range(len(r) // (W * H * 3))]; bar = np.full((26, W * C, 3), 24, np.uint8); cv2.putText(bar, f"{n}: film frames {a}-{b}, every {s}", (8, 18), 0, .55, (150, 220, 240), 1, cv2.LINE_AA); rows.append(bar)
    for k, im in enumerate(I): cv2.putText(im, str(a + k * s), (W - 52, H - 8), 0, .5, (255, 255, 255), 2, cv2.LINE_AA)
    while len(I) % C: I.append(np.zeros((H, W, 3), np.uint8))
    rows += [np.hstack(I[i:i + C]) for i in range(0, len(I), C)]
cv2.imwrite(out, np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 86]); print(out)
