#!/usr/bin/env python3
"""Own helper for plate mode (not from the kit). Run with `python3 -I`.

  fit SRC OUT.jpg OUT.json [--fit pad|crop] [--margin 0.03] [--sheet 4:3|print] [--paper dccba2]
      Puts any map image into the kit's print slot (5400 x 4050, 4:3). A paper margin of --margin x the sheet width stays free
      on every side (0 = print to the edge of the sheet).
        pad  (default): the WHOLE image, as large as it fits inside the margins, centred; the rest of the sheet is blank paper.
        crop: the image is cut (centred) to the shape of the sheet inside the margins and fills it.
      --sheet print: not the kit's 4:3 sheet; the slot gets the shape of the image plus the margin (the driver then shortens the sheet
      to match). The image is never stretched in any mode. OUT.json records the slot, the printed rectangle and what was cut.
  check PLATE.png CORNERS.json OUT.check.jpg [OUT.zoom.jpg]
      The still with the exported outline (print edge, paper edge) and the corner points drawn on it; optional sheet of the
      eight corners enlarged 8 times.
  calib OUT.png [--size 5760x3240] [--grid 17x10]
      A test print: dark field with white dots on the inner points of the export lattice.
  measure PLATE.png CORNERS.json
      For a plate rendered from the test print: how far (pixels) the exported lattice points are from the rendered dots, and how
      far the exported print outline is from the rendered edge of the print."""
import sys, json, math, argparse
import numpy as np
from PIL import Image, ImageDraw
Image.MAX_IMAGE_PIXELS = None

def paper(w, h, base):
    im = Image.new('RGB', (w, h), base)
    noise = Image.effect_noise((w // 4, h // 4), 14).resize((w, h)).convert('L')
    return Image.blend(im, Image.merge('RGB', [noise] * 3), 0.04)

def cmd_fit(a):
    p = argparse.ArgumentParser(); p.add_argument('src'); p.add_argument('out'); p.add_argument('info')
    p.add_argument('--fit', default='pad', choices=['pad', 'crop']); p.add_argument('--margin', type=float, default=0.03)
    p.add_argument('--sheet', default='4:3', choices=['4:3', 'print']); p.add_argument('--paper', default='dccba2')
    q = p.parse_args(a)
    assert 0 <= q.margin < 0.2, 'margin is a fraction of the sheet width (0 .. 0.2)'
    im = Image.open(q.src).convert('RGB'); sw, sh = im.size
    W = 5400; m = int(round(q.margin * W)); inner_w = W - 2 * m
    if q.sheet == 'print':
        H = int(round(inner_w * sh / sw)) + 2 * m
        assert H <= 4050, 'the image is taller than 4:3: a longer sheet would not fit the desk; use --sheet 4:3'
        assert H >= 2000, 'the image is too wide for a sheet (more than about 2.9:1)'
    else: H = 4050
    inner_h = H - 2 * m; box = [0, 0, sw, sh]
    if q.fit == 'crop':
        want = inner_w / inner_h
        if sw / sh > want: cw = int(round(sh * want)); box = [(sw - cw) // 2, 0, (sw - cw) // 2 + cw, sh]
        else: ch = int(round(sw / want)); box = [0, (sh - ch) // 2, sw, (sh - ch) // 2 + ch]
        pw, ph = inner_w, inner_h
    else:
        k = min(inner_w / sw, inner_h / sh); pw, ph = int(round(sw * k)), int(round(sh * k))
    x0 = (W - pw) // 2; y0 = (H - ph) // 2
    sheet = paper(W, H, tuple(bytes.fromhex(q.paper)))
    sheet.paste(im.crop(box).resize((pw, ph), Image.LANCZOS), (x0, y0)); sheet.save(q.out, quality=95, subsampling=0)
    scale = pw / (box[2] - box[0])
    info = {'source': q.src, 'source_size': [sw, sh], 'fit': q.fit, 'sheet': q.sheet, 'margin': q.margin, 'slot': [W, H],
            'slot_note': 'kit print slot 5400 x 4050 (4:3)' if H == 4050 else 'sheet cut to the print (not the kit 4:3 sheet)',
            'print_rect_px': [x0, y0, x0 + pw, y0 + ph], 'print_rect_uv': [x0 / W, y0 / H, (x0 + pw) / W, (y0 + ph) / H],
            'source_window': box, 'source_cut': box != [0, 0, sw, sh], 'scale_source_to_slot': round(scale, 4),
            'paper_free_px': {'left': x0, 'right': W - x0 - pw, 'top': y0, 'bottom': H - y0 - ph}, 'stretched': False}
    json.dump(info, open(q.info, 'w'), indent=1)
    print('FIT %s %dx%d -> slot %dx%d, printed area %dx%d at (%d,%d), source window %s%s, scale x%.3f' % (
        q.fit, sw, sh, W, H, pw, ph, x0, y0, box, ' (CUT)' if info['source_cut'] else ' (whole image)', scale))

def load(path): return Image.open(path).convert('RGB')

def cmd_check(a):
    plate, cj, out = a[0], a[1], a[2]; zoom_out = a[3] if len(a) > 3 else None
    c = json.load(open(cj)); im = load(plate); W, H = im.size
    assert [W, H] == [c['width'], c['height']], 'the still and corners.json do not have the same size'
    S = 3; big = im.resize((W * S, H * S), Image.BICUBIC); g = ImageDraw.Draw(big); k = max(1.0, W / 1920.0)
    def poly(pts, colour, width):
        pts = [(x * S, y * S) for x, y in pts]; g.line(pts + [pts[0]], fill=colour, width=max(1, int(round(width * S * k))))
    poly(c['paper_edge'], (0, 220, 255), 1.0); poly(c['print_edge'], (255, 60, 200), 1.0)
    for name, pts, colour in (('paper', c['paper_corners'], (0, 220, 255)), ('print', c['print_corners'], (255, 235, 0))):
        for (x, y), tag in zip(pts, ('TL', 'TR', 'BR', 'BL')):
            r = 5 * S * k; g.ellipse([x * S - r, y * S - r, x * S + r, y * S + r], outline=colour, width=int(2 * S * k))
            g.line([x * S - 2 * r, y * S, x * S + 2 * r, y * S], fill=colour, width=int(S * k)); g.line([x * S, y * S - 2 * r, x * S, y * S + 2 * r], fill=colour, width=int(S * k))
            if name == 'print':
                dx = 14 * S * k * (1 if tag in ('TL', 'BL') else -3.2); dy = 12 * S * k * (1 if tag in ('TL', 'TR') else -2.6)
                g.text((x * S + dx, y * S + dy), tag, fill=colour, font_size=int(22 * S * k))
    big.resize((W, H), Image.LANCZOS).save(out, quality=92)
    if zoom_out:
        Z = 8; half = int(round(20 * k)); tiles = []
        for name, pts, edge, colour in (('print', c['print_corners'], c['print_edge'], (255, 60, 200)), ('paper', c['paper_corners'], c['paper_edge'], (0, 220, 255))):
            for (x, y), tag in zip(pts, ('TL', 'TR', 'BR', 'BL')):
                cx, cy = int(round(x)), int(round(y))
                tile = Image.new('RGB', (2 * half, 2 * half), (40, 40, 40)); tile.paste(im.crop((cx - half, cy - half, cx + half, cy + half)), (0, 0))
                tile = tile.resize((2 * half * Z, 2 * half * Z), Image.NEAREST); d = ImageDraw.Draw(tile)
                line = [((px - cx + half) * Z, (py - cy + half) * Z) for px, py in edge + edge[:1]]; d.line(line, fill=colour, width=1)
                d.text((6, 4), '%s %s  (%.1f, %.1f)' % (name, tag, x, y), fill=(255, 255, 255), font_size=18); tiles.append(tile)
        tw = tiles[0].width; sheet = Image.new('RGB', (4 * tw + 30, 2 * tw + 10), (20, 20, 20))
        for i, t in enumerate(tiles): sheet.paste(t, ((i % 4) * (tw + 10), (i // 4) * (tw + 10)))
        sheet.save(zoom_out, quality=90)
    print('CHECK image', out, '(print edge magenta, paper edge cyan, print corners yellow)' + (' + ' + zoom_out if zoom_out else ''))

def cmd_calib(a):
    p = argparse.ArgumentParser(); p.add_argument('out'); p.add_argument('--size', default='5760x3240'); p.add_argument('--grid', default='17x10')
    q = p.parse_args(a); W, H = map(int, q.size.split('x')); gc, gr = map(int, q.grid.split('x'))
    im = Image.new('RGB', (W, H), (58, 58, 58)); g = ImageDraw.Draw(im); r = W / 230.0
    for j in range(1, gr - 1):
        for i in range(1, gc - 1):
            x, y = i / (gc - 1) * W, j / (gr - 1) * H; g.ellipse([x - r, y - r, x + r, y + r], fill=(250, 250, 250))
    im.save(q.out); print('CALIB', q.out, '%dx%d, dots on the inner points of a %dx%d lattice' % (W, H, gc, gr))

def bilinear(img, x, y):
    h, w = img.shape; x = np.clip(x, 0, w - 1.001); y = np.clip(y, 0, h - 1.001); i = np.floor(x).astype(int); j = np.floor(y).astype(int); a = x - i; b = y - j
    return img[j, i] * (1 - a) * (1 - b) + img[j, i + 1] * a * (1 - b) + img[j + 1, i] * (1 - a) * b + img[j + 1, i + 1] * a * b

def cmd_measure(a):
    plate, cj = a[0], a[1]; c = json.load(open(cj)); img = np.asarray(load(plate).convert('L'), float); H, W = img.shape; k = W / 1920.0
    # 1. dots: pixel (i, j) covers [i, i+1): its centre is at i + .5
    grid = c['print_grid']; pts = grid['points']; R = int(round(11 * k)); errs = []
    for j in range(1, grid['rows'] - 1):
        for i in range(1, grid['columns'] - 1):
            ex, ey = pts[j][i]; cx, cy = int(round(ex - .5)), int(round(ey - .5))
            if cx - R < 0 or cy - R < 0 or cx + R >= W or cy + R >= H: continue
            win = img[cy - R:cy + R + 1, cx - R:cx + R + 1]; base = np.percentile(win, 30); top = win.max()
            if top - base < 25: continue
            w = np.clip(win - (base + 0.25 * (top - base)), 0, None); ys, xs = np.mgrid[cy - R:cy + R + 1, cx - R:cx + R + 1]
            mx = (w * (xs + .5)).sum() / w.sum(); my = (w * (ys + .5)).sum() / w.sum(); errs.append((mx - ex, my - ey))
    e = np.array(errs); d = np.hypot(e[:, 0], e[:, 1])
    print('DOTS %d found: exported lattice point against the rendered dot centre: mean %.2f px, max %.2f px (mean offset x %+.2f, y %+.2f)' % (len(d), d.mean(), d.max(), e[:, 0].mean(), e[:, 1].mean()))
    # 2. edge of the print: 50 % crossing between the dark print and the light paper, along the outward normal of the exported outline
    edge = np.array(c['print_edge']); n = len(edge); per = n // 4; centre = edge.mean(axis=0); res = {}
    for s, name in enumerate(('top', 'right', 'bottom', 'left')):
        offs = []
        for t in range(2, per - 1):
            idx = s * per + t; p = edge[idx]
            if not (12 * k < p[0] < W - 12 * k and 12 * k < p[1] < H - 12 * k): continue
            tang = edge[(idx + 1) % n] - edge[idx - 1]; nrm = np.array([tang[1], -tang[0]]); nrm /= np.hypot(*nrm)
            if np.dot(nrm, p - centre) < 0: nrm = -nrm
            ts = np.arange(-9 * k, 9 * k + 1e-6, 0.25); prof = bilinear(img, p[0] + nrm[0] * ts - .5, p[1] + nrm[1] * ts - .5)
            lo = prof[ts < -5 * k].mean(); hi = prof[ts > 5 * k].mean()
            if hi - lo < 20: continue
            mid = (lo + hi) / 2; cross = np.where((prof[:-1] < mid) & (prof[1:] >= mid))[0]
            if not len(cross): continue
            i0 = cross[np.argmin(np.abs(ts[cross]))]; offs.append(ts[i0] + 0.25 * (mid - prof[i0]) / (prof[i0 + 1] - prof[i0]))
        o = np.array(offs); res[name] = o
        if not len(o): print('EDGE %-6s outside the frame' % name); continue
        print('EDGE %-6s %2d points: rendered edge minus exported outline (+ = outside): mean %+.2f px, worst %.2f px' % (name, len(o), o.mean(), np.abs(o).max()))
    allo = np.concatenate(list(res.values()))
    print('EDGE all: mean |offset| %.2f px, worst %.2f px at %dx%d' % (np.abs(allo).mean(), np.abs(allo).max(), W, H))

if __name__ == '__main__':
    {'fit': cmd_fit, 'check': cmd_check, 'calib': cmd_calib, 'measure': cmd_measure}[sys.argv[1]](sys.argv[2:])
