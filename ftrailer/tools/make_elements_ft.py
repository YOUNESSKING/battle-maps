"""Test elements: (1) the tight Stuart portrait shot (scale change), (2) the silent black card, (3) Howell subtitle + name-tag overlays,
(4) the cleaned Howell excerpt. Writes build/el/*. Run from ftrailer/."""
import os, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
B = "build/el"; os.makedirs(B, exist_ok=True); FPS = 30; W, H = 1920, 1080
CINZEL = "tools/cinzel-600.ttf"; GARA = "kit/fonts/eb-garamond-latin-600-normal.ttf"
rng = np.random.default_rng(7)

def enc(frames_dir, out, n):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", str(FPS), "-i", f"{frames_dir}/%04d.png", "-frames:v", str(n),
                    "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", out], check=True)

# 1) PORTRAIT: hard cut from the wide map to a tight face crop, slow push-in 1.00 -> 1.08 (3.70 s = st-port + gap)
src = Image.open("assets/media/arch_stuart_1863.jpg").convert("RGB")
g = np.asarray(src).astype(np.float32) / 255
lum = g.mean(2, keepdims=True); g = np.clip((lum - 0.5) * 1.18 + 0.5, 0, 1) * np.array([1.04, 0.97, 0.86]) + g * 0  # raised contrast, warm sepia
src = Image.fromarray((np.clip(g, 0, 1) * 255).astype(np.uint8))
cx, cy, w0 = 742, 545, 860                     # eyes / beard centre; crop width at zoom 1.0
vig = Image.new("L", (W, H), 0); ImageDraw.Draw(vig).ellipse([-260, -220, W + 260, H + 220], fill=255); vig = vig.filter(ImageFilter.GaussianBlur(160))
vg = np.asarray(vig).astype(np.float32)[..., None] / 255
n = round(3.70 * FPS); d = f"{B}/port"; os.makedirs(d, exist_ok=True)
for i in range(n):
    z = 1.0 + 0.08 * (i / (n - 1)); w = w0 / z; h = w * 9 / 16
    im = src.transform((W, H), Image.EXTENT, (cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2), Image.BICUBIC)
    im = im.filter(ImageFilter.UnsharpMask(2, 60, 2))
    a = np.asarray(im).astype(np.float32) * (0.35 + 0.65 * vg) + rng.normal(0, 7, (H, W, 1))
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(f"{d}/{i:04d}.png")
enc(d, f"{B}/portrait.mp4", n)

# 2) SILENT BLACK CARD: 0.6 s pure black (total silence), then white Cinzel text fades in 0.35 s with a slow 1.00->1.04 push; hard cut out. 3.6 s
f = ImageFont.truetype(CINZEL, 66); lines = ["STUART TURNED", "HIS BRIGADES AROUND"]
txt = Image.new("L", (W, H), 0); dr = ImageDraw.Draw(txt)
for k, ln in enumerate(lines):
    tw = dr.textlength(ln, font=f); dr.text(((W - tw) / 2, 455 + k * 96), ln, font=f, fill=255)
n = round(3.6 * FPS); d = f"{B}/card"; os.makedirs(d, exist_ok=True)
T = np.asarray(txt).astype(np.float32)
for i in range(n):
    t = i / FPS; a = 0 if t < 0.6 else min(1, (t - 0.6) / 0.35); z = 1.0 + 0.04 * max(0.0, t - 0.6) / 3.0
    tz = txt.resize((round(W * z), round(H * z)), Image.LANCZOS); ox, oy = (tz.width - W) // 2, (tz.height - H) // 2
    Tz = np.asarray(tz.crop((ox, oy, ox + W, oy + H))).astype(np.float32)
    Image.fromarray(np.repeat((Tz * a * 0.96)[..., None], 3, 2).astype(np.uint8)).save(f"{d}/{i:04d}.png")
enc(d, f"{B}/card.mp4", n)

# 3) OVERLAYS (RGBA PNGs) for the Howell window: subtitles in his own words, name tag (on his first word, <= 3.5 s)
def plate(lines_, font, y, size=(W, H), shadow=6):
    im = Image.new("RGBA", size, (0, 0, 0, 0)); sh = Image.new("RGBA", size, (0, 0, 0, 0)); d1, d2 = ImageDraw.Draw(im), ImageDraw.Draw(sh)
    for k, (ln, fn, col) in enumerate(lines_):
        tw = d1.textlength(ln, font=fn); x = (W - tw) / 2; yy = y + k * (fn.size + 14)
        d2.text((x + 2, yy + 3), ln, font=fn, fill=(0, 0, 0, 235)); d1.text((x, yy), ln, font=fn, fill=col)
    return Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(shadow)), Image.alpha_composite(sh, im))
sub = ImageFont.truetype(GARA, 52)
plate([("“…came to an opening, and there was", sub, (255, 255, 255, 255)), ("a line of blue [Union] boys…”", sub, (255, 255, 255, 255))], sub, 880).save(f"{B}/sub1.png")
plate([("“…and some artillery.", sub, (255, 255, 255, 255)), ("And we charged them.”", sub, (255, 255, 255, 255))], sub, 880).save(f"{B}/sub2.png")
# name tag: date-plate language (warm charcoal plate, gold hairline + left bar, ivory Cinzel), lower left just above THE ARMIES key
tag = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dt = ImageDraw.Draw(tag)
f1, f2 = ImageFont.truetype(CINZEL, 36), ImageFont.truetype(CINZEL, 24)
l1, l2 = "JULIUS HOWELL \u00b7 CONFEDERATE VETERAN", "24TH VIRGINIA CAVALRY \u00b7 NOT AT BRANDY STATION \u00b7 RECORDED 1947"
pw = int(max(dt.textlength(l1, font=f1), dt.textlength(l2, font=f2)) + 66); x0, y0 = 72, 770
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle([x0 + 4, y0 + 8, x0 + pw + 4, y0 + 104], fill=(0, 0, 0, 150))
tag = Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10)), tag); dt = ImageDraw.Draw(tag)
dt.rectangle([x0, y0, x0 + pw, y0 + 96], fill=(30, 26, 22, 238)); dt.rectangle([x0 + 6, y0 + 6, x0 + pw - 6, y0 + 90], outline=(196, 160, 82, 255), width=1)
dt.rectangle([x0, y0, x0 + 7, y0 + 96], fill=(196, 160, 82, 255))
dt.text((x0 + 34, y0 + 12), l1, font=f1, fill=(236, 226, 200, 255)); dt.text((x0 + 34, y0 + 60), l2, font=f2, fill=(205, 190, 150, 255))
tag.save(f"{B}/tag.png")

# 4) HOWELL EXCERPT 434.62-444.25 s ("...came to an opening, and there was a line of blue boys and some artillery. And we charged them,"):
#    gentle restoration only (rumble + hiss cut, light denoise), 0.04 s fades
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "434.62", "-t", "9.63", "-i", "/tmp/claude-0/s/915990692025/scratchpad/pd/howell/howell.mp4", "-vn",
                "-af", "highpass=f=110,lowpass=f=6500,afftdn=nf=-28,afade=t=in:d=0.04,afade=t=out:st=9.55:d=0.08,aresample=48000",
                "-ac", "1", f"{B}/howell.wav"], check=True)
print("ok")
