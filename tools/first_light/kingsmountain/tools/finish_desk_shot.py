#!/usr/bin/env python3
"""The opening desk shot, last step: the map back to the hue and saturation of its sheet (look 2j) on the frames km_shot.py has rendered. No frame is
rendered again and no frame is changed: mask (km_mask.py, about 10 s a frame) -> graded copies -> out/shot2_atlas_2j.mp4 + .DONE. Every pixel keeps its own light;
the cards, pin, thread, lettering and brass are outside the mask.   finish_desk_shot.py [--frames 0,100,194 = proof stills only]      resumable
In opening_v9 use out/shot2_atlas_2j.mp4 instead of out/shot2_atlas.mp4."""
import cv2, glob, hashlib, json, os, subprocess, sys
import numpy as np
W = os.environ.get('FIRST_LIGHT_WORK', '/home/user/kits/first-light/work_kingsmountain'); B = (os.environ.get('BLENDER') or next((p for p in ('/opt/blender/blender-4.4.1-linux-x64/blender', '/home/user/kits/blender-4.4.1-linux-x64/blender') if os.path.exists(p)), '/opt/blender/blender-4.4.1-linux-x64/blender')); HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, '/home/user/battle-maps/kingsmountain/desk/plate_tools'); import plate_colour as pc
F = os.environ.get('DESK_FRAMES', f'{W}/frames/atlas_1920x1080_s8_30fps_6e1a612270'); M = f'{W}/v9/masks'; G = f'{W}/v9/atlas_2j'; blend = f'{W}/v9/atlas_directed.blend'; out = f'{W}/out/shot2_atlas_2j'; FIT = (0, 9, 100, 159, 194)
rd = lambda f: cv2.imread(f)[..., ::-1]; f = lambda n: f'{F}/f_{n:04d}.png'
def look(n): return np.array(json.load(open(f'{M}/m_{n:04d}.json')), 'float32')[..., :2], cv2.imread(f'{M}/m_{n:04d}.png', 0).astype('float32') / 255
def main():
    N = json.load(open(f'{F}/shot_plan.json'))['frames']; want = [int(x) for x in sys.argv[sys.argv.index('--frames') + 1].split(',')] if '--frames' in sys.argv else list(range(N)); os.makedirs(G, exist_ok=True); os.makedirs(f'{W}/out', exist_ok=True)
    gone = [n for n in sorted({*want, *FIT}) if not os.path.exists(f(n))]
    if gone: sys.exit(f'{len(gone)} frames are not rendered yet (first: {gone[0]}): run again when the queue has finished the desk shot')
    subprocess.run(['nice', '-n', '15', B, '--background', '--factory-startup', '--disable-autoexec', '--python-exit-code', '1', '-t', '2', '-P', f'{HERE}/km_mask.py', '--', blend, f'{F}/shot_plan.json', M, ','.join(map(str, sorted({*want, *FIT})))], check=True, stdout=subprocess.DEVNULL)
    pr = rd(f'{W}/First Light/projects/km_atlas/photos/map.jpg'); P = []
    for n in FIT: g, m = look(n); P.append(pc.pairs(rd(f(n)), g, pr, m, 1440, 1080))
    c = pc.solve(*[np.concatenate(x) for x in zip(*P)], simple=True)
    for n in want:
        g, m = look(n); uv, _ = pc.uv_mask(g, 1920, 1080); o = pc.apply(rd(f(n)), uv, m, c, pc.LEVEL_DESK_SHOT); cv2.imwrite(f'{G}/p_{n:04d}.png', o[..., ::-1]); os.replace(f'{G}/p_{n:04d}.png', f'{G}/g_{n:04d}.png')
    print('graded', len(want), 'frames ->', G)
    if len(want) < N: return
    subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', '-framerate', '30', '-i', f'{G}/g_%04d.png', '-frames:v', str(N), '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', out + '.w.mp4'], check=True); os.replace(out + '.w.mp4', out + '.mp4')
    open(out + '.DONE', 'w').write(json.dumps({'frames_dir': F, 'graded': G, 'n': N})); print('DONE', out + '.mp4')
if __name__ == '__main__': main()
