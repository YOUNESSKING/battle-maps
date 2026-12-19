"""e1 (full r2 A4): the baked carved 'Harrisburg' on the `east` map runs off the frame's right/top edge in the e1 push to Hanover/Carlisle/
Gettysburg. Paint it out of the close art (grass texture from just below, colour-matched, feathered) and carve it again smaller, east of the town
and pulled inward (ends ~1745 map px instead of 1830), with the bake's own label renderer. Writes assets/media/e1_harr_clean.png (the painted-out
ground, static) + assets/media/e1_harr_label.png (the new carved name, fades with the scene) and prints their map placement."""
import sys, json
sys.path.insert(0, '/home/user/battle-maps/research/style_tests/roads_towns/towns')
import numpy as np, cv2
from PIL import Image
from label import render_label_curve
S = '/home/user/battle-maps/hancock'
rel = np.asarray(Image.open(f'{S}/assets/east_m_close.jpg').convert('RGB')).astype(np.float32)
X0, Y0, X1, Y1 = 1538 * 2, 392 * 2, 1850 * 2, 482 * 2            # image px (map x2): the word (the town at its west end is kept out of the mask)
crop = rel[Y0:Y1, X0:X1]
hsv = cv2.cvtColor(crop.astype(np.uint8), cv2.COLOR_RGB2HSV)
face = (crop.mean(2) > 150) & (hsv[..., 1] < 120)
yy, xx = np.mgrid[Y0:Y1, X0:X1]; face &= ~((xx < 1578 * 2) & (yy > 441 * 2))   # not the town
m = cv2.dilate(face.astype(np.uint8), np.ones((15, 15), np.uint8)).astype(np.float32)
m = np.clip(cv2.GaussianBlur(m, (0, 0), 4) * 1.6, 0, 1)
# fill = open grass NE of the word (map 1820-2132 x 280-370), matched to the local mean colour
fill = rel[Y0 - 260:Y1 - 260, X0 + 520:X1 + 520].copy()
ok = (m < 0.05).astype(np.float32); gm = crop[ok > 0].mean(0)
num = cv2.GaussianBlur(crop * ok[..., None], (0, 0), 40); den = cv2.GaussianBlur(ok, (0, 0), 40)[..., None]
loc = np.where(den > 0.15, num / np.maximum(den, 1e-3), gm)
loc = cv2.GaussianBlur(loc, (0, 0), 12)
fill = fill - cv2.GaussianBlur(fill, (0, 0), 30) + loc
clean = np.clip(crop * (1 - m[..., None]) + fill * m[..., None], 0, 255)
rgba = np.dstack([clean, m * 255]).round().astype(np.uint8)
Image.fromarray(rgba).save(f'{S}/assets/media/e1_harr_clean.png', optimize=True)
# the new carved name: same renderer/look as the bake (garamond600, tracking 0.3, shadow 0.62), ~70 % size, east of the town, gentle rise
US = 2.0 / 0.8; size = 33 * 0.7
from label import FONTS
from PIL import ImageFont
f = ImageFont.truetype(FONTS['garamond600'], 100); Lt = (f.getlength('Harrisburg') / 100 + 0.3 * 9) * size + 12   # as kit/make_m.py labels_layer
curve = [(10, 6), (10 + Lt / 3, -0.09 * Lt), (10 + 2 * Lt / 3, -0.09 * Lt), (10 + Lt, 0)]
li, (ax, ay) = render_label_curve("Harrisburg", curve, size=size, ppu=US, tracking=0.3, seed=7, shadow=0.62)
li = li.crop(li.getbbox()); bb = li.getbbox()
town = (1552 * 2, 448 * 2)                                         # image px, the town's east edge
x0, y0 = town[0] + 8, town[1] - li.height + 6
li.save(f'{S}/assets/media/e1_harr_label.png', optimize=True)
print(json.dumps(dict(clean=[X0 / 2, Y0 / 2, (X1 - X0) / 2, (Y1 - Y0) / 2], label=[x0 / 2, y0 / 2, li.width / 2, li.height / 2])))
prev = rel.copy(); prev[Y0:Y1, X0:X1] = clean
p = Image.fromarray(prev.astype(np.uint8)); p.alpha_composite if False else None
p = p.convert('RGBA'); p.alpha_composite(li, (x0, y0))
p.crop((1480 * 2, 370 * 2, 1880 * 2, 520 * 2)).convert('RGB').save('/tmp/claude-0/s/341699033904/scratchpad/harr/prev.jpg', quality=90)
