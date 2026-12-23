"""Cut Sitting Bull out of the D. F. Barry c.1883 photograph (public domain) with rembg isnet (copy of hancock/tools/cut_hancock_hc.py).
No repaint: the real photo pixels are kept; only the background is removed.
usage (from littlebighorn/): python3 tools/make_thumb_cut_lb.py  -> youtube/thumb/sb_barry_cut.png"""
import numpy as np, cv2
from PIL import Image
from rembg import new_session, remove
src, out = "assets/media/arch_sitting_bull_barry1883.jpg", "youtube/thumb/sb_barry_cut.png"
im = Image.open(src).convert("RGB")
r = remove(im, session=new_session("isnet-general-use"))
a = np.array(r.split()[3])
n, lab, st, _ = cv2.connectedComponentsWithStats((a > 128).astype(np.uint8)); k = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); a = np.where(lab == k, 255, 0).astype(np.uint8)
a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
ff = a.copy(); h, w = a.shape; m_ = np.zeros((h + 2, w + 2), np.uint8); cv2.floodFill(ff, m_, (0, 0), 255); a = a | cv2.bitwise_not(ff)
a = cv2.GaussianBlur(a, (0, 0), 2.5)
o = im.convert("RGBA"); o.putalpha(Image.fromarray(a)); o.save(out); print(o.size, o.getbbox())
Image.alpha_composite(Image.new("RGBA", o.size, (200, 30, 30, 255)), o).convert("RGB").resize((544, 750)).save("youtube/thumb/sb_cut_check.jpg")
