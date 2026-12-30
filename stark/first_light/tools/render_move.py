#!/usr/bin/env python3
"""The two moving desk shots that join a still plate (V9). Our own runner for km_move.py; frames, clips and dumps stay in the kit work folder.
  render_move.py rise|pullback [--frames 0,53,107 (proof stills, no encode)] [--plan]      resumable: finished frames are skipped, run it again after a stop
rise      kmwide sheet: straight down on Kings Mountain -> the plate view of desk scene q4 at 3.6 s (plate kmwide/whole_nokey); replaces q4 frames 0..107, q4 frame 108 is next
pullback  carolinas sheet: the last plate view of desk scene s8b (plate carolinas/corner) -> back and up over the desk
Per shot: moves/<shot>_<key>/f_NNNN.png (raw), g_NNNN.png (graded exactly as the plate: same light and colour correction, with the plate's
own coefficients in the print's coordinates), <shot>_uv.json (where the print is, EVERY frame), out/<name>.mp4 + out/<name>.DONE."""
import hashlib, json, os, subprocess, sys
import numpy as np
from PIL import Image
W = os.environ.get('FIRST_LIGHT_WORK', '/home/user/kits/first-light/work_stark'); R = '/home/user/battle-maps'; FILM = os.environ.get('FILM', 'stark'); D = f'{R}/{FILM}/desk'; HERE = os.path.dirname(os.path.abspath(__file__))
os.environ.setdefault('BLENDER', next((p for p in ('/opt/blender/blender-4.4.1-linux-x64/blender', '/home/user/kits/blender-4.4.1-linux-x64/blender') if os.path.exists(p)), '/opt/blender/blender-4.4.1-linux-x64/blender'))
sys.path.insert(0, f'{D}/plate_tools'); import plate_colour as pc
SHOTS = {
 'rise': dict(sheet='kmwide', plate='kmwide/whole_nokey', n=108, join=107, out='shotA_rise', view='.715101,-741.698,-209.234', move='--from-uv .6205,.642 --cover-from .22'),
 'pullback': dict(sheet='carolinas', plate='carolinas/corner', n=210, join=0, out='shotB_pullback', view='.545,-61.286,-62.726', move='--back 1.45 --tilt-to 28 --az-to 6'),
}
if os.path.exists(f'{D}/moves.json'): SHOTS = json.load(open(f'{D}/moves.json'))['shots']      # another film's own two shots: FILM=antietam FIRST_LIGHT_WORK=... render_move.py rise
def coef(png, M, sheet):              # the same fit as desk/plate_tools/render_plates.py grade()
    im = Image.open(png).convert('RGB'); w, h = im.size; q = 8 * w // 3840; a = np.asarray(im.resize((w // q, h // q), Image.BOX)).astype(float)
    u, v, ok = where(M, a.shape[1], a.shape[0], q); ok &= (u > .01) & (u < .99) & (v > .01) & (v < .99)
    sm = np.asarray(Image.open(sheet).convert('RGB').resize((720, 405), Image.BOX)).astype(float); ref = sm[np.clip((v * 405).astype(int), 0, 404), np.clip((u * 720).astype(int), 0, 719)].mean(-1); lum = a.reshape(-1, 3).mean(-1)
    L = np.log((lum + 4) / (ref + 4)); k, *_ = np.linalg.lstsq(quad(u[ok], v[ok]), L[ok], rcond=None); return k, L[ok].mean()
quad = lambda u, v: np.stack([np.ones_like(u), u, v, u * u, u * v, v * v], 1)
def where(M, w, h, q):
    yy, xx = np.mgrid[0:h, 0:w]; U = np.linalg.inv(M) @ np.stack([(xx.ravel() + .5) * q, (yy.ravel() + .5) * q, np.ones(xx.size)]); return U[0] / U[2], U[1] / U[2], U[2] * np.sign(U[2].max()) > 0
def fit(pts, s):                      # print unit square (v down) -> picture px
    P = np.array(pts, float); src = np.c_[P[:, 0], 1 - P[:, 1]]; dst = P[:, 2:] * s; near = (np.abs(dst[:, 0] - 960 * s) < 1500 * s) & (np.abs(dst[:, 1] - 540 * s) < 900 * s); near = near if near.sum() > 12 else near | True
    import cv2; return cv2.findHomography(src[near].astype('float64'), dst[near].astype('float64'))[0]
def grade(raw, out, M, k, mean, G, c):
    im = np.asarray(Image.open(raw).convert('RGB')).astype('float32') / 255; h, w = im.shape[:2]; u, v, ok = where(M, w // 4, h // 4, 4); u = np.where(ok, np.clip(u, 0, 1), .5)
    g = np.exp(-(1 - pc.KEEP(pc.WARMTH)) * (quad(u, np.clip(v, 0, 1)) @ k - mean) + np.clip(-.10 - mean, -.1, .32)).reshape(h // 4, w // 4).astype('float32')
    x = im * np.asarray(Image.fromarray(g).resize((w, h), Image.BICUBIC))[..., None]; x = np.where(x > .8, .8 + .2 * np.tanh((x - .8) / .2), x); base = (np.clip(x, 0, 1) * 255 + .5).astype('uint8')
    uv, m = pc.uv_mask(G, w, h); Image.fromarray(pc.apply((im * 255 + .5).astype('uint8'), uv, m, c, pc.LEVEL, base=base)).save(out + '.part', 'PNG'); os.replace(out + '.part', out)      # the map in the sheet's colours, with the plate's own coefficients
def main():
    name = sys.argv[1]; s = SHOTS[name]; frames = sys.argv[sys.argv.index('--frames') + 1] if '--frames' in sys.argv else 'all'; sheet = f"{D}/sheets/{s['sheet']}/" + ('sheet_nokey.jpg' if json.load(open(f'{D}/plates.json'))['plates'][s['plate']].get('print') == 'nokey' else 'sheet.jpg')
    pa = json.load(open(f'{D}/plates.json'))['plates'][s['plate']]['args'].split(); samples = '8'; res = os.environ.get('MOVE_RES', '1920x1080'); q = int(res.split('x')[0]) / 1920      # MOVE_RES=1280x720 = a faster first pass, enlarged when it is encoded
    h = hashlib.sha256(open(sheet, 'rb').read())
    for f in (f'{HERE}/km_move.py', f'{D}/plate_tools/km_plate_aim.py'): h.update(open(f, 'rb').read())
    h.update(json.dumps([s, pa, samples] + ([res] if q != 1 else [])).encode()); d = f'{W}/moves/{name}_{h.hexdigest()[:10]}'; os.makedirs(d, exist_ok=True); uvf = f'{W}/moves/{name}_uv.json'; out = f"{W}/out/{s['out']}"
    if frames == 'all' and os.path.exists(out + '.DONE') and d in open(out + '.DONE').read(): print('already complete', out + '.mp4'); return
    print('frames folder', d, flush=True)
    r = subprocess.run(['bash', f'{W}/render_plate_aim.sh', sheet, f'{d}/base', '--sheet', 'print', '--paper', 'b9a985', '--flag-clear', '40', '--dof', 'sharp', '--grid', '65x37', '--res', res, '--threads', '0', '--no-render', *pa,
        '--move', name, '--view-crop', s['view'], '--n', str(s['n']), '--frames-dir', d, '--frames', frames, '--shot-samples', samples, '--uv', uvf, *s['move'].split(), *(['--plan-only'] if '--plan' in sys.argv else [])], env={**os.environ, 'DRIVER': f'{HERE}/km_move.py', 'PLATE_DRIVER': f'{D}/plate_tools/km_plate_aim.py'})
    if r.returncode: sys.exit('Blender stopped; run the same command again to resume')
    if '--plan' in sys.argv: return
    uv = json.load(open(uvf)); png = f"{W}/plates/{s['plate']}.png"; have = [n for n in range(s['n']) if os.path.exists(f'{d}/f_{n:04d}.png')]
    if not (os.path.exists(png) and os.path.exists(png[:-4] + '.key')): sys.exit(f"waiting for the plate {s['plate']} (it gives the grade): run again when it exists")
    pj = json.load(open(png[:-4] + '.corners.json')); k, mean = coef(png, np.array(pj['flat_mapping']['through_print_corners_flat']['matrix_print_unit_square_to_pixels']), sheet)
    c = pc.fit(np.asarray(Image.open(png).convert('RGB')), np.array(pj['print_grid']['points'], 'float32'), np.asarray(Image.open(sheet).convert('RGB')))
    for n in have: grade(f'{d}/f_{n:04d}.png', f'{d}/g_{n:04d}.png', fit(uv[str(n)], q), k, mean, np.array(uv[str(n)], 'float32')[:, 2:].reshape(21, 33, 2) * q, c)
    if frames != 'all': return
    assert len(have) == s['n']; os.makedirs(f'{W}/out', exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', '-framerate', '30', '-i', f'{d}/g_%04d.png', '-frames:v', str(s['n']), *(['-vf', 'scale=1920:1080:flags=lanczos'] if q != 1 else []), '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', out + '.w.mp4'], check=True); os.replace(out + '.w.mp4', out + '.mp4')
    open(out + '.DONE', 'w').write(json.dumps({'frames_dir': d, 'n': s['n'], 'uv': uvf})); print('DONE', out + '.mp4')
if __name__ == '__main__': main()
