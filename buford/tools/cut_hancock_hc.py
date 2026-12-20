"""Cut Hancock out of a portrait with rembg (isnet-general-use). usage (from hancock/): python3 tools/cut_hancock_hc.py <in.jpg> <out.png>
photo: LoC carte-de-visite oval; the oval is cropped off with a hand ellipse so only the man remains."""
import sys, numpy as np, cv2
from PIL import Image
from rembg import new_session, remove
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
r = remove(im, session=new_session("isnet-general-use"))
a = np.array(r.split()[3])
n, lab, st, _ = cv2.connectedComponentsWithStats((a > 128).astype(np.uint8)); k = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); a = np.where(lab == k, 255, 0).astype(np.uint8)
a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
ff = a.copy(); h, w = a.shape; m_ = np.zeros((h + 2, w + 2), np.uint8); cv2.floodFill(ff, m_, (0, 0), 255); a = a | cv2.bitwise_not(ff)   # fill interior holes
a = cv2.GaussianBlur(a, (0, 0), 5); a = np.where(a > 127, 255, 0).astype(np.uint8)   # smooth the matte (no stair-steps / notches in the beard)
o = im.convert("RGBA"); o.putalpha(Image.fromarray(a)); o.save(out); print(o.size, o.getbbox())
