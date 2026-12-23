"""Cut Geronimo out of the A. F. Randall 1886 studio portrait (kneeling with rifle; public domain; assets/media/arch_geronimo_1886.jpg)
with rembg isnet (after tools/make_thumb_cut_lb.py). No repaint: the real photo pixels are kept; only the background is removed.
Only the upper body is cut (crop x 600-2600, y 1150-3150 of the original) to keep CPU light and the matte tight.
usage (from geronimo/): python3 tools/make_thumb_cut_ge.py  -> youtube/thumb/ge_randall_cut.png (crop coordinates; face: hairline y~360, chin y~750, centre x~840)"""
import numpy as np, cv2
from PIL import Image
from rembg import new_session, remove
src, out = "assets/media/arch_geronimo_1886.jpg", "youtube/thumb/ge_randall_cut.png"
im = Image.open(src).convert("RGB").crop((600, 1150, 2600, 3150))
r = remove(im, session=new_session("isnet-general-use"))
a = np.array(r.split()[3])
n, lab, st, _ = cv2.connectedComponentsWithStats((a > 128).astype(np.uint8)); k = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); a = np.where(lab == k, 255, 0).astype(np.uint8)
a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
ff = a.copy(); h, w = a.shape; m_ = np.zeros((h + 2, w + 2), np.uint8); cv2.floodFill(ff, m_, (0, 0), 255); a = a | cv2.bitwise_not(ff)
a = cv2.GaussianBlur(a, (0, 0), 2.0)
o = im.convert("RGBA"); o.putalpha(Image.fromarray(a)); o.save(out); print(o.size, o.getbbox())
Image.alpha_composite(Image.new("RGBA", o.size, (140, 14, 18, 255)), o).convert("RGB").resize((600, 600)).save("youtube/thumb/ge_cut_check.jpg")
