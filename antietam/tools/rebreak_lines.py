#!/usr/bin/env python3
"""Page readings for a phone screen: whole phrases of a printed page, cut out of the scan at word gaps and set under each other (no word is changed, left out inside a phrase, or drawn again).
usage (antietam/):  python3 tools/rebreak_lines.py      reads and writes assets/media/archive/; prints the size and where each piece landed (for the marks in desk/scenes-src)."""
import cv2, numpy as np
A = "assets/media/archive/"; PAD = 34
# name: (page, line pitch, half height, rows of [centre y, x0, x1] pieces)
SETS = {
 "doc_go139_lines": ("doc_go139_p1.jpg", 58, 27, [[[1862, 722, 1490]], [[1917, 112, 802]], [[1917, 804, 1490]], [[1972, 112, 822]], [[1972, 822, 1490]], [[2027, 112, 374]]]),
 "doc_mitchell_lines": ("doc_mitchell_p691.jpg", 62, 30, [[[1776, 938, 1902]], [[1837, 72, 866]], [[1837, 874, 1902]]]),
 "doc_walpole_p351_lines": ("doc_walpole_p351.jpg", 96, 45, [[[1773, 280, 1592]], [[1773, 1602, 2432]], [[1773, 2496, 2606], [1866, 280, 1424]]]),
}
for name, (pg, pitch, hh, rows) in SETS.items():
    im = cv2.imread(A + pg); bg = np.median(im[rows[0][0][0] - hh:rows[0][0][0] + hh, rows[0][0][1]:rows[0][0][2]].reshape(-1, 3), 0)
    W = max(sum(x1 - x0 for _, x0, x1 in r) + 24 * (len(r) - 1) for r in rows) + 2 * PAD; out = np.full((pitch * len(rows) + 16, W, 3), bg, np.float32)
    for i, r in enumerate(rows):
        x = PAD
        for cy, x0, x1 in r:
            c = im[cy - hh:cy + hh, x0:x1].astype(np.float32); w = np.ones(c.shape[:2], np.float32); n = 7                       # the paper of the piece runs into the paper of the sheet
            for k in range(n): v = (k + 1) / (n + 1); w[k] = np.minimum(w[k], v); w[-1 - k] = np.minimum(w[-1 - k], v); w[:, k] = np.minimum(w[:, k], v); w[:, -1 - k] = np.minimum(w[:, -1 - k], v)
            y = 8 + i * pitch + (pitch - 2 * hh) // 2; s = out[y:y + 2 * hh, x:x + x1 - x0]; s[:] = s * (1 - w[..., None]) + c * w[..., None]; print(f"{name} row {i}: page ({x0},{cy}) -> x {x} y {y}..{y + 2 * hh}  shift {x - x0:+d}"); x += x1 - x0 + 24
    cv2.imwrite(A + name + ".jpg", out.clip(0, 255).astype(np.uint8), [1, 95]); print(name, out.shape[1], out.shape[0])
