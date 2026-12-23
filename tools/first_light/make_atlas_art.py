#!/usr/bin/env python3
"""Own script (not from the kit). Makes the three 'paper_files' prints the kit's Atlas set accepts:
  map   SRC X Y OUT [SPAN]   -> 5400x4050 JPEG; source pixel (X,Y) lands 51% across / 45% down (under the kit's fixed pin); SPAN = source px shown across
  cards OUTDIR FONT_SERIF FONT_MONO -> date.png (2220x1410) and subject.png (2640x1612), centre left clear for the raised 3D letters"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
Image.MAX_IMAGE_PIXELS = None
def paper(w, h, base=(236, 224, 196)):
    import random
    random.seed(7)
    im = Image.new('RGB', (w, h), base)
    noise = Image.effect_noise((w // 4, h // 4), 18).resize((w, h)).convert('L')
    im = Image.blend(im, Image.merge('RGB', [noise] * 3), 0.06)
    return im
if sys.argv[1] == 'map':
    src, X, Y, out = sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), sys.argv[5]
    im = Image.open(src).convert('RGB')
    span = float(sys.argv[6]) if len(sys.argv) > 6 else im.width * 0.8
    W, H = 5400, 4050
    sw, sh = span, span * H / W
    left, top = X - 0.51 * sw, Y - 0.45 * sh
    edge = im.resize((1, 1)).getpixel((0, 0))
    canvas = Image.new('RGB', (int(sw), int(sh)), edge)
    canvas.paste(im, (int(-left), int(-top)))
    canvas = canvas.resize((W, H), Image.LANCZOS)
    canvas.save(out, quality=92)
    print('map plate', out, 'source window', int(left), int(top), int(sw), int(sh), 'scale', round(W / sw, 2))
else:
    outdir, serif, mono = sys.argv[2], sys.argv[3], sys.argv[4]
    d = paper(2220, 1410); g = ImageDraw.Draw(d)
    g.rectangle([60, 60, 2160, 1350], outline=(120, 96, 70), width=5); g.rectangle([84, 84, 2136, 1326], outline=(150, 126, 96), width=2)
    f1 = ImageFont.truetype(mono, 74)
    for txt, y in (('M A R Y L A N D', 150), ('S E P T E M B E R   1 7', 1180)):
        w = g.textlength(txt, font=f1); g.text(((2220 - w) / 2, y), txt, font=f1, fill=(132, 84, 60))
    d.save(outdir + '/date.png')
    s = paper(2640, 1612, (240, 232, 212)); g = ImageDraw.Draw(s)
    g.line([150, 250, 2490, 250], fill=(70, 70, 70), width=4)
    f2 = ImageFont.truetype(mono, 64); f3 = ImageFont.truetype(serif, 60)
    g.text((560, 150), 'A N T I E T A M   C R E E K', font=f2, fill=(60, 60, 60))
    g.text((2180, 1420), '1862', font=f2, fill=(160, 60, 40))
    g.ellipse([170, 150, 215, 195], fill=(40, 34, 28)); g.ellipse([290, 150, 335, 195], fill=(40, 34, 28))
    s.save(outdir + '/subject.png')
    print('cards written to', outdir)
