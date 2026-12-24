"""V9: the battle's date slip is the desk part's OWN slip, cut out of the rendered composition (same design, same place), so nothing
changes on the slip when the film rises from the battle back to the desk. -> build/v8furn/d7oct_c.png (full-frame RGBA overlay).
usage: python3 tools/make_slip_v9_km.py"""
import cv2, numpy as np, subprocess
C = "renders_v5/v5_77-121.5.mp4"; W, H = 1920, 1080
raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", "3.0", "-i", C, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], capture_output=True, check=True).stdout
f = np.frombuffer(raw, np.uint8).reshape(H, W, 3)
reg = f[:330, :560]; cream = ((reg.min(2) > 150) & (reg[..., 2].astype(int) - reg[..., 0] > 5)).astype(np.uint8) * 255
cream = cv2.morphologyEx(cream, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(cream); k = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
hull = cv2.convexHull(np.argwhere(lab == k)[:, ::-1].astype(np.int32)); m = np.zeros((H, W), np.uint8); cv2.fillConvexPoly(m, hull, 255)
m = cv2.dilate(m, np.ones((3, 3), np.uint8)); a = cv2.GaussianBlur(m, (0, 0), 0.8).astype(np.float32) / 255
sh = cv2.GaussianBlur(np.roll(np.roll(m, 5, 0), 3, 1), (0, 0), 7).astype(np.float32) / 255 * 0.38       # a soft shadow on the battle map
alpha = a + sh * (1 - a); rgb = f.astype(np.float32) * a[..., None] / np.maximum(alpha, 1e-3)[..., None]
out = np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype(np.uint8); cv2.imwrite("build/v8furn/d7oct_c.png", out)
x, y, w, h = cv2.boundingRect(hull); print("slip cut from the composition: x %d-%d, y %d-%d" % (x, x + w, y, y + h))
