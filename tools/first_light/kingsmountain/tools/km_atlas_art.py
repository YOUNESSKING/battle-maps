#!/usr/bin/env python3
"""Own script (not from the kit): the three 'paper_files' prints for the kit's Atlas set, for Kings Mountain.
  map   SRC X Y OUT SPAN    -> 5400x4050 JPEG of a period map; source pixel (X,Y) lands 51% across / 45% down = under the kit's fixed pin;
                               SPAN = source pixels shown across the sheet. Nothing is drawn on the map.
  cards OUTDIR FONT_DIR [DATE LINE] -> date.png (2220x1410) and subject.png (2640x1612): OUR OWN plain props (not documents):
                               '7 OCTOBER' above the raised year 1780, and a ruled card without text.
The centre of both cards stays empty: the kit puts its raised 3D letters there."""
import sys, os
from PIL import Image, ImageDraw, ImageFont
Image.MAX_IMAGE_PIXELS = None
def paper(w, h, base):
    im = Image.new('RGB', (w, h), base)
    noise = Image.effect_noise((w // 4, h // 4), 18).resize((w, h)).convert('L')
    return Image.blend(im, Image.merge('RGB', [noise] * 3), 0.05)
def spaced(g, xy, txt, font, fill, track, anchor_centre_x=None):
    widths = [g.textlength(c, font=font) for c in txt]; total = sum(widths) + track * (len(txt) - 1)
    x = (anchor_centre_x - total / 2) if anchor_centre_x is not None else xy[0]
    for c, w in zip(txt, widths): g.text((x, xy[1]), c, font=font, fill=fill); x += w + track
    return total
if sys.argv[1] == 'map':
    src, X, Y, out, span = sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), sys.argv[5], float(sys.argv[6])
    im = Image.open(src).convert('RGB'); W, H = 5400, 4050
    sw, sh = span, span * H / W
    left, top = X - 0.51 * sw, Y - 0.45 * sh
    box = (int(round(left)), int(round(top)), int(round(left + sw)), int(round(top + sh)))
    assert box[0] >= 0 and box[1] >= 0 and box[2] <= im.width and box[3] <= im.height, 'the window leaves the scan: %s of %s' % (box, im.size)
    im.crop(box).resize((W, H), Image.LANCZOS).save(out, quality=93)
    print('map plate', out, 'source window', box, 'enlarged x%.2f' % (W / sw))
else:
    outdir, fonts = sys.argv[2], sys.argv[3]; DATE = sys.argv[4] if len(sys.argv) > 4 else '7 OCTOBER'      # the date card's line (the film's opening config: kit.atlas.date_card)
    press = os.path.join(fonts, 'Press.ttf'); mono = os.path.join(fonts, 'Mono.ttf')
    ink, red, line = (52, 44, 38), (150, 52, 36), (120, 98, 74)
    # date card: 3.70 x 2.35 units; the raised year covers x 340..1880, y 388..1021. Reads "7 OCTOBER" / (raised) "1780".
    d = paper(2220, 1410, (238, 227, 201)); g = ImageDraw.Draw(d)
    g.rectangle([58, 58, 2162, 1352], outline=line, width=6); g.rectangle([86, 86, 2134, 1324], outline=line, width=2)
    spaced(g, (0, 128), DATE, ImageFont.truetype(press, 212 if len(DATE) <= 10 else int(212 * 10 / len(DATE))), ink, 36, anchor_centre_x=1110)
    g.line([330, 1190, 1890, 1190], fill=red, width=5)
    d.save(os.path.join(outdir, 'date.png'))
    # note card: 4.60 x 2.81 units; a plain ruled card, no text (no cue was given for a note; eyelets at (196,176) and (321,176))
    s = paper(2640, 1612, (241, 233, 213)); g = ImageDraw.Draw(s)
    g.line([150, 262, 2490, 262], fill=ink, width=5); g.line([150, 282, 2490, 282], fill=ink, width=2)
    g.line([150, 1420, 2490, 1420], fill=ink, width=3)
    for i in range(0, 118):
        x = 150 + i * 20; g.line([x, 1420, x, 1420 + (44 if i % 5 == 0 else 24)], fill=ink, width=2)
    s.save(os.path.join(outdir, 'subject.png'))
    print('cards written to', outdir)
