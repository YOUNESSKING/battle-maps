"""The vidIQ fort icon painted the post-1801 Union flag (red St Patrick saltire). In 1779 the fort flew the 1606 Union flag:
erase the painted flag (inpaint the sky) and lay our 1606 flag (assets/media/gb_flag_1606.png) back on the pole, waved, folded and
torch-lit to match the painting.  usage (from wayne/): python3 tools/fix_flag_1606_wy.py  -> youtube/thumb/icon_fort_1606.jpg
EXT fix (2026-12-10): `python3 tools/fix_flag_1606_wy.py earthwork` puts the same flag on the bare pole of the new vidIQ earthwork-redoubt
painting (icon_earthwork_raw.jpg: earthen parapet, two rows of abatis, rocky point, no flag drawn) -> youtube/thumb/icon_earthwork_1606.jpg"""
import sys, numpy as np, cv2
from PIL import Image, ImageFilter
EW = len(sys.argv) > 1 and sys.argv[1] == "earthwork"
im = cv2.imread("youtube/thumb/icon_earthwork_raw.jpg" if EW else "youtube/thumb/icon_fort_raw.jpg"); H, W = im.shape[:2]
quad = np.array([(884, 84), (1200, 160), (1222, 330), (888, 292)], np.int32)     # painted flag (hoist top, fly top, fly bottom, hoist bottom)
m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [quad], 255); m = cv2.dilate(m, np.ones((15, 15), np.uint8))
m[:, :878] = 0                                                                       # keep the pole
if EW: clean = im.copy()   # the earthwork painting has a bare pole: nothing to erase
else:
    clean = cv2.inpaint(im, m, 9, cv2.INPAINT_TELEA)
    sky = cv2.GaussianBlur(clean, (0, 0), 6); clean = np.where(m[..., None] > 0, (0.6 * sky + 0.4 * clean).astype(np.uint8), clean)
# --- flag: 1606, waved (mesh), folds shaded, painterly
fl = np.array(Image.open("assets/media/gb_flag_1606.png").convert("RGB").resize((600, 360))).astype(np.float32)
fl = fl * 0.86 + np.array([12, 8, 4])                                                   # aged, warm
fw, fh = 330, 270; S = 2; ow, oh = fw * S, fh * S
yy, xx = np.mgrid[0:oh, 0:ow].astype(np.float32); u = xx / ow; v = yy / oh
wave = np.sin(u * 2 * np.pi * 1.6 - 0.6) * 16 * S * u ** 0.8                                     # vertical displacement grows toward the fly
droop = 30 * S * u ** 1.4 + 10 * S * np.sin(v * np.pi) * u                                                               # fly droops
sx = (u * 599).astype(np.float32); top = wave + droop; hgt = 200 * S * (1 - 0.14 * u) + 8 * S * np.sin(u * 2 * np.pi * 1.6 + 0.9)   # fly a little shorter (perspective) + edge wave
sy = ((yy - top) / hgt * 359).astype(np.float32)
flag = cv2.remap(fl, sx, sy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0))
rag = 1 - 0.07 * (0.5 + 0.5 * np.sin(v * 37) * np.sin(v * 11 + 1))   # frayed fly edge
alpha = ((sy >= 0) & (sy <= 359) & (u < rag)).astype(np.float32)
dw = np.cos(u * 2 * np.pi * 1.6 - 0.6)                                                  # slope of the wave -> light
shade = 0.62 + 0.36 * dw - 0.2 * u                                                    # brighter at the hoist (torch side)
torch = 1 + 0.25 * np.exp(-((u - 0.0) ** 2 + (v - 1.0) ** 2) / 0.25)                   # warm light from below-left
flag = flag * shade[..., None] * torch[..., None]; flag[..., 0] *= 1.04; flag[..., 2] *= 0.94   # RGB: warm
nz = cv2.GaussianBlur(np.random.default_rng(3).normal(0, 1, (oh, ow)).astype(np.float32), (0, 0), 2.2) * 22
flag = np.clip(flag + nz[..., None], 0, 255)
flag = cv2.resize(flag, (fw, fh), interpolation=cv2.INTER_AREA); alpha = cv2.resize(alpha, (fw, fh), interpolation=cv2.INTER_AREA)
fpil = Image.fromarray(flag.astype(np.uint8)).filter(ImageFilter.ModeFilter(3)).filter(ImageFilter.SMOOTH)   # brushy
flag = np.array(fpil)[..., ::-1].copy()
flag = cv2.edgePreservingFilter(flag, flags=1, sigma_s=20, sigma_r=0.3).astype(np.float32)   # soft paint look
flag = flag * 0.86 + np.array([60, 30, 14], np.float32) * 0.14                      # night ambient (BGR navy) so it sits in the painting
alpha = cv2.GaussianBlur(alpha, (3, 3), 0)
px, py = (1036, 70) if EW else (888, 88)
roi = clean[py:py + fh, px:px + fw].astype(np.float32); a = alpha[..., None]
clean[py:py + fh, px:px + fw] = np.clip(roi * (1 - a) + flag * a, 0, 255).astype(np.uint8)
cv2.imwrite("youtube/thumb/icon_earthwork_1606.jpg" if EW else "youtube/thumb/icon_fort_1606.jpg", clean, [cv2.IMWRITE_JPEG_QUALITY, 95]); print("ok")
