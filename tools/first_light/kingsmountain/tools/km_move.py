# Own Blender driver (not from the kit): MOVING shots on the plate desk, joined exactly to a still plate (V9: the rise back to the desk,
# the closing pull-back). It runs kingsmountain/desk/plate_tools/km_plate_aim.py unchanged (same desk, print, props and light as the
# plate, camera on the plate's pose), then moves that camera and renders one PNG per frame. Separate from km_shot.py on purpose: the
# frame folders of the opening shots hash km_shot.py. Called by render_move.py; extra options:
#   --move rise|pullback   rise: starts straight down, close on --from-uv, ENDS on the plate view; pullback: STARTS on the plate view
#   --view-crop z,x,y      the plate view as the film shows it: plate picture px (at --crop-w wide) -> screen = z * p + (x, y)
#   --n FRAMES --frames all|0,53,107 --frames-dir DIR --shot-samples 8 --cover-from .22 --back 1.5 --tilt-to 38 --az-to 8 --uv FILE --plan-only
import sys, os, json, math, time, struct, zlib, argparse
argv = sys.argv[sys.argv.index('--') + 1:]; mp = argparse.ArgumentParser(add_help=False, allow_abbrev=False)
mp.add_argument('--move', required=True, choices=['rise', 'pullback']); mp.add_argument('--view-crop', required=True); mp.add_argument('--crop-w', type=float, default=3840)
mp.add_argument('--n', type=int, required=True); mp.add_argument('--frames', default='all'); mp.add_argument('--frames-dir', required=True); mp.add_argument('--shot-samples', type=int, default=8)
mp.add_argument('--from-uv', default='.5,.5'); mp.add_argument('--cover-from', type=float, default=.22); mp.add_argument('--back', type=float, default=1.5); mp.add_argument('--tilt-to', type=float, default=38.0); mp.add_argument('--az-to', type=float, default=8.0)
mp.add_argument('--uv', default=''); mp.add_argument('--plan-only', action='store_true')
m, rest = mp.parse_known_args(argv)
sys.argv = sys.argv[:sys.argv.index('--') + 1] + rest + ['--no-render']
PLATE = os.environ.get('PLATE_DRIVER', '/home/user/battle-maps/kingsmountain/desk/plate_tools/km_plate_aim.py')
g = {'__name__': '__main__', '__file__': PLATE}
try: exec(compile(open(PLATE).read(), PLATE, 'exec'), g)
except SystemExit as e: assert not e.code, e
bpy, V, sc, cam, cd, look, on_print, table, TABLE_Z, W, H, q = (g[k] for k in ('bpy', 'V', 'sc', 'cam', 'cd', 'look', 'on_print', 'table', 'TABLE_Z', 'W', 'H', 'q'))
from bpy_extras.object_utils import world_to_camera_view
pos1, rot1, lens1, aim1, dist1 = g['pos'], g['rot'], g['lens'], g['aim'], g['dist']; N = m.n
# ---- the plate view as a camera: a crop of a picture = a longer lens + a lens shift
z, cx, cy = map(float, m.view_crop.split(',')); Z = z * m.crop_w / 1920.0; S = W / 1920.0
cd.dof.use_dof = False; cd.lens = lens1 * Z
SX, SY = (960.0 - (cx + Z * 960.0)) / 1080.0, ((cy + Z * 540.0) - 540.0) / 1080.0      # sensor_fit VERTICAL: the shift counts in picture heights
def scr(p):
    c = world_to_camera_view(sc, cam, V(p)); return c.x * W, (1 - c.y) * H, c.z
cam.location = pos1; cam.rotation_quaternion = rot1; cd.shift_x, cd.shift_y = SX, SY; bpy.context.view_layer.update()
info = g['info']; worst = 0.0
for (s, t), (px, py) in zip(((0, 0), (1, 0), (1, 1), (0, 1)), info['print_corners']):
    a = scr(on_print(s, t)); e = (px / S * Z + cx, py / S * Z + cy); worst = max(worst, abs(a[0] / S - e[0]), abs(a[1] / S - e[1]))
print('PLATE JOIN the camera with lens shift against the plate view: worst corner %.3f px' % worst, flush=True); assert worst < 0.1
# ---- the path: 0 = the plate view, 1 = the far end
tilt1, az1 = q.tilt, q.azimuth
if m.move == 'rise':
    au, av = map(float, m.from_uv.split(',')); aimF = on_print(au, av); ty = q.sensor / 2 / cd.lens
    distF = m.cover_from * (on_print(1, .5) - on_print(0, .5)).length / (2 * ty * W / H); tiltF, azF = 0.0, 0.0
    ease = lambda t: (1 - t) ** 2.3                                       # already moving when the cloud opens, settles on the plate view
else:
    aimF = aim1; distF = dist1 * m.back; tiltF, azF = m.tilt_to, m.az_to
    ease = lambda t: t * t * t * (10 + t * (6 * t - 15))
def pose(n):
    k = ease(n / (N - 1)); d = dist1 * (distF / dist1) ** k
    w = (d - dist1) / (distF - dist1) if m.move == 'rise' else k           # straight line, so the ridge slides steadily away from the centre
    a = aim1.lerp(aimF, w); p, r = look(a, d, tilt1 + (tiltF - tilt1) * k, az1 + (azF - az1) * k, q.bank)
    return p, r, SX * (1 - k), SY * (1 - k)
# the light stands still at q.light_frame: the whole move runs inside a few hundredths of a kit frame per output frame
STEP = 0.02; T0 = q.light_frame - (STEP * (N - 1) if m.move == 'rise' else 0.0); at = lambda n: T0 + STEP * n
prev = None
for n in range(-1, N + 1):
    p, r, sx, sy = pose(min(max(n, 0), N - 1))
    if prev is not None and prev.dot(r) < 0: r.negate()
    prev = r.copy(); cam.location = p; cam.rotation_quaternion = r; cd.shift_x, cd.shift_y = sx, sy
    for i, path in ((cam, 'location'), (cam, 'rotation_quaternion'), (cd, 'shift_x'), (cd, 'shift_y')): i.keyframe_insert(data_path=path, frame=at(n))
for idb in (cam, cd):
    for lay in idb.animation_data.action.layers:
        for st in lay.strips:
            for cb in st.channelbags:
                for fc in cb.fcurves:
                    for k in fc.keyframe_points: k.interpolation = 'LINEAR'
def go(n):
    f = at(n); sc.frame_set(int(math.floor(f)), subframe=f - math.floor(f)); bpy.context.view_layer.update()
# ---- does a frame see past the desk top? where is the print on every frame?
half = [13.0 * table.scale.x, 11.5 * table.scale.y]; far = 0.0; uv = {}
for n in range(N):
    go(n); mw = cam.matrix_world; o = mw.translation; fr = [mw @ c for c in cam.data.view_frame(scene=sc)]
    for c in fr:
        d = c - o; h = o + d * ((TABLE_Z - o.z) / d.z) if d.z < -1e-6 else V((99, 99, 0)); far = max(far, abs(h.x - table.location.x) / half[0], abs(h.y - table.location.y) / half[1])
    uv[n] = [[round(i / 32, 5), round(1 - j / 20, 5)] + [round(v / S, 2) for v in scr(on_print(i / 32, j / 20))[:2]] for j in range(21) for i in range(33)]
    if n in (0, N // 2, N - 1): print('PLATE f%d camera %s dist-desk %.2f corners %s' % (n, [round(v, 3) for v in o], o.z - TABLE_Z, [uv[n][k][2:] for k in (0, 32, 692, 660)]), flush=True)
print('PLATE desk top: the frame reaches %.2f of the way to its edge at worst (over 1 = empty corners); scale %.2f' % (far, table.scale.x), flush=True)
if m.uv: json.dump({'_': '{frame: [[u, v (up), x, y at 1920x1080], ...]} of our print; sheet px = u*5760, (1-v)*3240', **uv}, open(m.uv, 'w'))
if m.plan_only: sys.exit(0)
assert far < 1.0, 'the frame sees past the desk'
# ---- frames
sc.cycles.samples = m.shot_samples; sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = STEP * 0.5; sc.render.motion_blur_position = 'CENTER'; sc.render.use_persistent_data = True
def good(path):
    try: d = open(path, 'rb').read()
    except OSError: return False
    return d[:8] == b'\x89PNG\r\n\x1a\n' and d[-8:-4] == b'IEND' and struct.unpack('>II', d[16:24]) == (W, H)
os.makedirs(m.frames_dir, exist_ok=True); todo = list(range(N)) if m.frames == 'all' else [int(x) for x in m.frames.split(',')]
todo = [n for n in todo if not good('%s/f_%04d.png' % (m.frames_dir, n))]; print('PLATE frames to render: %d' % len(todo), flush=True)
for i, n in enumerate(todo):
    t0 = time.monotonic(); go(n); o = '%s/f_%04d.png' % (m.frames_dir, n); sc.render.filepath = o + '.part.png'
    bpy.ops.render.render(scene=sc.name, write_still=True); os.replace(o + '.part.png', o); print('TIMING frame %d (%d/%d) %.1f s' % (n, i + 1, len(todo), time.monotonic() - t0), flush=True)
print('DONE frames', m.frames_dir, flush=True)
