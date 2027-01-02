"""Sherman thumbnail "NO SUPPLY LINE" in the look of our five hits (painted aerial, blocks, one arrow, big face, red band).
Base = our own sherman-thumb-B-cut-loose.jpg: old arrows and band painted out. No paid tools.
usage (repo root): python3 sherman/tools/make_thumb_supply.py "NO SUPPLY LINE" OUT.jpg"""
import sys, math, re, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps, ImageChops
word, out = sys.argv[1], sys.argv[2]
W, H = 1280, 720; AN = "marion/tools/Anton-Regular.ttf"; SERB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
rng = np.random.default_rng(8); np.random.seed(8)
b = cv2.imread("sherman/youtube/thumb/sherman-thumb-B-cut-loose.jpg")
# paint out the two old arrows: light, colourless pixels inside their zones
z = np.zeros((H, W), np.uint8)
cv2.polylines(z, [np.array([(122, 320), (135, 400), (170, 460), (230, 500), (300, 520), (435, 530)])], False, 255, 46)
cv2.fillPoly(z, [np.array([(92, 365), (122, 300), (160, 360)])], 255)
cv2.polylines(z, [np.array([(500, 238), (560, 240), (620, 255), (665, 285), (695, 338)])], False, 255, 40)
b = cv2.inpaint(b, z, 9, cv2.INPAINT_TELEA)
g = b.astype(np.float32); n = cv2.GaussianBlur(rng.normal(0, 26, (H, W)).astype(np.float32), (0, 0), 1.6) * 2
zf = cv2.GaussianBlur(z, (0, 0), 5)[..., None] / 255.; g += n[..., None] * zf
im = Image.fromarray(np.clip(g, 0, 255).astype(np.uint8)[..., ::-1])
# calmer hair, brighter and warmer field, face left almost as it is
hsv = np.array(im.convert("HSV")).astype(np.float32); yy, xx = np.mgrid[0:H, 0:W]
hair = ((xx > 890) & (yy < 300) & (hsv[..., 1] > 130) & (hsv[..., 0] < 25)); hm = cv2.GaussianBlur(hair.astype(np.float32), (0, 0), 3)
hsv[..., 1] *= 1 - 0.42 * hm; im = Image.fromarray(hsv.astype(np.uint8), "HSV").convert("RGB")
a = np.array(im).astype(np.float32); m = np.clip((880 - xx) / 90., 0, 1)[..., None]
a2 = 255 * (a / 255) ** 0.72 * np.array([1.10, 1.0, 0.84]); a = a * (1 - m) + np.clip(a2, 0, 255) * m
im = ImageEnhance.Contrast(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))).enhance(1.12).convert("RGBA")
src = open("marion/tools/make_thumb_backdoor.py").read()           # same arrow, blocks and tags as the Marion hit
for name in ("formation", "grunge_arrow", "parchment"): exec(re.search(rf"^def {name}\(.*?(?=^\S)", src, re.S | re.M)[0])
for x, y, c, r, an in [(180, 385, 5, 3, .55), (285, 452, 5, 3, .35), (400, 490, 5, 2, .12)]: im = formation(im, (x, y), (38, 78, 168), c, r, 15, 10, 4, an)
for x, y in [(596, 203)]: im = formation(im, (x, y), (176, 34, 40), 5, 3, 13, 8, 4, .1)
im = grunge_arrow(im, [(345, 395), (480, 505), (640, 500), (862, 345)], 40, 62)
im = parchment(im, (165, 165), ["ATLANTA"], 36); im = parchment(im, (462, 312), ["TO THE SEA"], 36)
# red band over the old one
f = ImageFont.truetype(AN, 142); tw = ImageDraw.Draw(im).textlength(word, font=f); x1 = int(max(tw + 95, 862))
m = Image.new("L", (W, H), 0); J = lambda k: int(rng.integers(-k, k))
d = ImageDraw.Draw(m); top = 536 + np.cumsum(rng.normal(0, 1.3, 1300)) * .5
for y in range(534, 724, 9):   # brush strokes of uneven length with tapered ends, like the band of the hits
    e = x1 - 30 + J(22); d.polygon([(0, y - 6), (e - 40, y - 6), (e, y + J(3)), (e - 46, y + 6), (0, y + 6)], fill=255)
for x in range(0, x1 + 30): d.line([(x, 500), (x, int(top[x]))], fill=0)
im.paste((192, 24, 30, 255), (0, 0), m.filter(ImageFilter.GaussianBlur(1)))
t = Image.new("L", (W, H), 0); ImageDraw.Draw(t).text((38, 628), word, font=f, fill=255, anchor="lm")
s = Image.new("RGBA", (W, H)); s.paste((50, 0, 0, 200), (5, 7), t); im = Image.alpha_composite(im, s.filter(ImageFilter.GaussianBlur(3)))
im.paste((250, 246, 238, 255), (0, 0), t); im.convert("RGB").save(out, quality=94)
