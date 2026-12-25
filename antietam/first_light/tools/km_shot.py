# Own Blender driver for the two Kings Mountain hero shots (not from the kit; private test).
# It opens a Scene.blend that the kit's `film.py editable` built (folder with job.json + Scene.blend), adds OUR direction on top,
# and renders one PNG per OUTPUT frame, at any frame rate / size, so that the landing falls exactly on a given output frame.
#
#   blender --background --factory-startup --disable-autoexec --python-exit-code 1 -P km_shot.py -- \
#       --shot ".../take-XXXX/01-orbit" --out FRAMES_DIR --dur 8.0 --land 3.5 [--fps 30] [--res 1280x720] [--samples 8]
#       [--frames all | 0,45,105 | 90-120] [--blur 1] [--denoise 1] [--sensor MM] [--list] [--check] [--land-place S --land-third S (orbit)] [--land-name S (atlas)]
#
# TIME: nothing is converted afterwards. Every output frame n (at --fps) is rendered at its own exact source time src(n) of the kit's
# 24 fps animation (Blender sub-frame), i.e. the keyframes are retimed, not the video. A cue at T seconds lands on frame floor(T * fps):
# the frame that is on screen at that moment shows the finished state.
#   orbit: the camera drift (kit source frames 0..62: dawn, the sun coming over the limb) runs evenly over the whole shot. The title is
#          keyed by this script on the OUTPUT clock: the year rises from behind the Earth and has landed on --land; the place line
#          stands up and is upright on --land-place (the marker ring closes on the same frame, then one pulse); an optional third
#          line is upright on --land-third. Nothing new starts after the last cue.
#   atlas: the kit's own time map (shot start -> pin contact at source 233 -> end, straight pieces), so the camera arrives with the pin.
#          The pin fall, the thread and the raised name are keyed on the OUTPUT clock at their natural speed: the pin touches the paper
#          and the thread is complete on --land; the raised name starts to drop on that frame and is down on --land-name (default 0.30 s later).
# Output: f_0000.png ... (numbered from the START OF THE SHOT), existing complete PNGs of the right size are skipped (resume),
#         shot_plan.json (the frame plan + the landing check in numbers).
import bpy, sys, os, json, math, time, argparse, struct, zlib
from mathutils import Vector as V, Quaternion

ap = argparse.ArgumentParser()
ap.add_argument('--shot', required=True); ap.add_argument('--out', required=True)
ap.add_argument('--dur', type=float, required=True, help='shot length in seconds')
ap.add_argument('--land', type=float, required=True, help='MAIN landing, seconds from the shot start (orbit: the year has landed; atlas: the pin touches the paper)')
ap.add_argument('--fps', type=float, default=30.0); ap.add_argument('--res', default='1280x720'); ap.add_argument('--samples', type=int, default=8)
ap.add_argument('--blur', type=int, default=1); ap.add_argument('--denoise', type=int, default=1)
ap.add_argument('--sensor', type=float, default=0.0, help='camera sensor height (36 = kit portrait gate); 0 = our default per shot')
ap.add_argument('--frames', default='all'); ap.add_argument('--list', action='store_true'); ap.add_argument('--check', action='store_true', help='landing check in numbers, no render')
ap.add_argument('--src-out', type=float, default=-1.0, help='last kit source frame used (orbit default 62; atlas default: kit speed after the landing)')
# orbit title
ap.add_argument('--land-place', type=float, default=-1.0, help='orbit: the place line has landed (default: with the year)')
ap.add_argument('--land-third', type=float, default=-1.0, help='orbit: the optional third line has landed (omit = no third line)')
ap.add_argument('--place', default='', help='orbit: place line text (default: the text built by the spec)')
ap.add_argument('--third', default='', help='orbit: third line text (default: the spec credit text)')
ap.add_argument('--rise', type=float, default=1.7, help='orbit: seconds the year takes to rise from behind the Earth (shortened if the landing is earlier)')
ap.add_argument('--flip', type=float, default=0.45, help='orbit: seconds a small line takes to stand up')
ap.add_argument('--title-scale', type=float, default=1.22); ap.add_argument('--title-lift', type=float, default=90.0, help='gate pixels the title stands higher than in the kit')
ap.add_argument('--title-x', type=float, default=-85.0, help='gate pixels the title is moved sideways (keeps the sun beside the last digit)')
ap.add_argument('--place-height', type=float, default=50.0); ap.add_argument('--third-height', type=float, default=38.0)
# atlas
ap.add_argument('--land-name', type=float, default=-1.0, help='atlas: the raised place name is down (default: 0.30 s after the pin, so it first shows on the pin frame)')
ap.add_argument('--loupe', default='keep', help='atlas: keep | off | X,Y[,ROT] (move the reading glass; desk coordinates)')
ap.add_argument('--pin-rot', default='', help='atlas: RX,RY,RZ degrees, the lean of the pin (kit: -12,7,-16)')
ap.add_argument('--thread-sag', type=float, default=-1.0, help='atlas: how far the thread hangs below the straight line (kit 0.115)')
ap.add_argument('--move', default='', help='atlas: "name prefix:dx:dy[:drot]" ; ... (shift desk props; desk units, degrees)')
ap.add_argument('--hide', default='', help='comma list of object-name prefixes to remove')
ap.add_argument('--name-color', default='', help='atlas: R,G,B (0-1) of the raised place name; default = the kit\'s dark enamel (use a pale colour on a dark print, e.g. 0.93,0.87,0.70)')
ap.add_argument('--dump-uv', default='', help='atlas: write {frame: [[u, v, x, y], ...]} (sheet UV -> picture px at 1920x1080) for output frames 0 and last; used to join our own shots to this one')
ap.add_argument('--dump-frames', default='', help='with --dump-uv: more output frames to dump, e.g. 9')
ap.add_argument('--save-blend', default='', help='also save the directed scene here')
q = ap.parse_args(sys.argv[sys.argv.index('--') + 1:])

def on_frame(seconds): return int(math.floor(round(seconds * q.fps, 6)))      # the frame that is on screen at that time
job = json.load(open(os.path.join(q.shot, 'job.json'))); shot = job['shot']; kind = shot['t']
N = int(round(q.dur * q.fps)); L = on_frame(q.land)
assert N >= 3 and 0 < L < N - 1, 'the landing must fall inside the shot: 0 < land < dur (L=%d, N=%d)' % (L, N)
W, H = map(int, q.res.split('x'))
SRC_FPS = 24.0

# ---------------------------------------------------------------- time map (output frame -> kit source frame)
if kind == 'orbit':
    s_in, s_out = 0.0, (q.src_out if q.src_out > 0 else 62.0)
    anchors = [(0, s_in), (N - 1, s_out)]
    land_src = s_in + (s_out - s_in) * L / (N - 1)
elif kind == 'atlas':
    s_in, contact = 169.0, 233.0
    s_out = q.src_out if q.src_out > 0 else min(355.0, contact + (N - 1 - L) * SRC_FPS / q.fps)      # kit speed after the landing
    anchors = [(0, s_in), (L, contact), (N - 1, s_out)]
    land_src = contact
else:
    raise SystemExit('this driver knows the orbit and atlas shots only')
def seg(n):
    for i in range(len(anchors) - 1):
        if n <= anchors[i + 1][0] or i == len(anchors) - 2: return anchors[i], anchors[i + 1]
def src(n):
    (n0, s0), (n1, s1) = seg(n); return s0 + (n - n0) * (s1 - s0) / (n1 - n0)
def rate(n):                    # source frames per output frame around n (mean of both sides at an anchor)
    (n0, s0), (n1, s1) = seg(n - 1e-6); a = (s1 - s0) / (n1 - n0)
    (n0, s0), (n1, s1) = seg(n + 1e-6); b = (s1 - s0) / (n1 - n0)
    return (a + b) / 2
speeds = [((s1 - s0) / SRC_FPS) / ((n1 - n0) / q.fps) for (n0, s0), (n1, s1) in zip(anchors, anchors[1:])]
plan = {'shot': kind, 'frames': N, 'fps': q.fps, 'seconds': N / q.fps, 'landing_frame': L, 'landing_seconds': L / q.fps, 'landing_source_frame': land_src,
        'anchors_output_to_source': anchors, 'speed_vs_kit': [round(s, 3) for s in speeds], 'res': [W, H], 'samples': q.samples}
print('PLAN %s: %d frames at %g fps (%.3f s); landing on output frame %d (%.3f s); source %s; speed against the kit %s' % (
    kind, N, q.fps, N / q.fps, L, L / q.fps, anchors, ' / '.join('%.2fx' % s for s in speeds)), flush=True)
if max(speeds) > 2.5 or min(speeds) < 0.4:
    if kind == 'atlas': print('WARNING large retime (the kit warns outside 0.4x..2.5x): the pin drop or the camera move will look slow or rushed', flush=True)
if q.list: sys.exit(0)

# ---------------------------------------------------------------- scene
bpy.ops.wm.open_mainfile(filepath=os.path.join(q.shot, 'Scene.blend'), load_ui=False, use_scripts=False)
sc = next(s for s in bpy.data.scenes if s.get('Index') == shot['rig']); bpy.context.window.scene = sc
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W, H, 100
sc.cycles.device = 'CPU'; sc.cycles.samples = q.samples; sc.cycles.use_denoising = bool(q.denoise)
sc.render.use_motion_blur = bool(q.blur); sc.render.use_persistent_data = True
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGB'; sc.render.image_settings.color_depth = '8'
sc.render.use_compositing = True; sc.render.use_sequencer = False
KIT_SHUTTER = sc.render.motion_blur_shutter
cam = sc.camera
cam.data.sensor_height = q.sensor if q.sensor > 0 else {'orbit': 26.0, 'atlas': 30.0}[kind]

def named(prefix): return [o for o in sc.objects if o.name.startswith(prefix)]
def remove(prefix):
    for o in named(prefix):
        for x in [o] + list(o.children_recursive):                 # a prop is often an EMPTY with its meshes as children: take them all
            for c in list(x.users_collection): c.objects.unlink(x)     # unlink: the kit animates hide_render, a plain hide would be overridden
        print('REMOVED', o.name, flush=True)
def bag(idb):
    """Blender 4.4 keeps an object and its data in ONE action with a slot each: read the curves of this ID's own slot."""
    a = idb.animation_data
    if not (a and a.action and a.action_slot): return None
    for lay in a.action.layers:
        for st in lay.strips:
            cb = st.channelbag(a.action_slot)
            if cb: return cb
    return None
def fcurves(idb):
    cb = bag(idb)
    return list(cb.fcurves) if cb else []
def drop_curves(idb, path):
    cb = bag(idb)
    if cb:
        for fc in [f for f in cb.fcurves if f.data_path == path]: cb.fcurves.remove(fc)
def rekey(idb, path, pairs, mode='BEZIER'):
    """Replace the animation of one property by our own keys (frames are SOURCE frames, fractional allowed)."""
    drop_curves(idb, path)
    for f, v in pairs:
        target, prop = (idb, path)
        if '.' in path and not path.startswith('nodes['):
            head, prop = path.rsplit('.', 1); target = idb.path_resolve(head)
        if path.startswith('nodes['):
            head, prop = path.rsplit('.', 1); target = idb.path_resolve(head)
        setattr(target, prop, v); idb.keyframe_insert(data_path=path, frame=f)
    for fc in fcurves(idb):
        if fc.data_path == path:
            for k in fc.keyframe_points:
                k.interpolation = mode
                if mode == 'BEZIER': k.handle_left_type = k.handle_right_type = 'AUTO_CLAMPED'
            fc.update()
def out_s(seconds_from_landing):            # source frame of (landing + t seconds) on the output clock
    return src(L + seconds_from_landing * q.fps)
def slow(a, b, f):
    t = min(1.0, max(0.0, (f - a) / (b - a))); return t * t * t * (10 + t * (6 * t - 15))

checks = {}
# ---------------------------------------------------------------- ORBIT: our title direction
if kind == 'orbit':
    Lp = on_frame(q.land_place) if q.land_place > 0 else L           # the place line has landed
    Lt = on_frame(q.land_third) if q.land_third > 0 else None         # the optional third line has landed
    assert L <= Lp < N and (Lt is None or Lp < Lt < N), 'cue order: year <= place < third, all inside the shot'
    for p in ('Westward', 'Question'): remove(p)                      # the kit's second slate and its gold route are not used
    mon = named('Monument')[0]; year = next(o for o in mon.children if o.name.startswith('Date')); site = next(o for o in mon.children if o.name.startswith('Site'))
    third = named('Credit')[0]
    if Lt is None: remove('Credit'); third = None
    for o in [o for o in (mon, year, site, third) if o]: o.animation_data_clear()
    old_root = named('Horizon')
    def small_line(o, text, height, base_y, kit_height):
        """One small line above the year: natural letter proportions (the kit stretches a line to a fixed width), standing on a pivot
        at its baseline so that it can 'stand up'. Returns the pivot."""
        if text: o.data.body = text
        bpy.context.view_layer.update()
        xs = [c[0] for c in o.bound_box]; ys = [c[1] for c in o.bound_box]
        k = height / (max(ys) - min(ys))
        piv = bpy.data.objects.new('Pivot   /   ' + o.data.body, None); mon.users_collection[0].objects.link(piv)
        piv.parent = mon; piv.location = (0, base_y, 0); piv.rotation_mode = 'XYZ'
        o.parent = piv; o.matrix_parent_inverse.identity(); o.rotation_euler = (0, 0, 0)
        o.scale = (k, k, height / kit_height)
        o.location = (-(min(xs) + max(xs)) / 2 * k, -min(ys) * k, 0)
        o.hide_render = False
        print('LINE %r height %.0f width %.0f baseline y %.0f' % (o.data.body, height, (max(xs) - min(xs)) * k, base_y), flush=True)
        return piv
    yb = [c[1] for c in year.bound_box]; year_top = year.location.y + max(yb) * year.scale.y
    base_p = year_top + 46.0; piv_p = small_line(site, q.place, q.place_height, base_p, 37.0)
    piv_t = small_line(third, q.third, q.third_height, base_p + q.place_height + 34.0, 40.0) if third else None
    for o in old_root:
        if not o.children: remove('Horizon')
    # camera pose straight from its keyed curves
    cf = {(f.data_path, f.array_index): f for f in fcurves(cam)}; lf = next(f for f in fcurves(cam.data) if f.data_path == 'lens')
    def pose(f):
        p = V([cf[('location', i)].evaluate(f) for i in range(3)])
        r = Quaternion([cf[('rotation_quaternion', i)].evaluate(f) for i in range(4)]); r.normalize()
        return p, r, lf.evaluate(f)
    R = 10.0; C = V((0, 0, -R))
    rise_n = max(1.0, min(q.rise * q.fps, L)); n_start = L - rise_n
    DROP = 520.0 * q.title_scale                      # gate pixels below the landed place: the whole year is behind the Earth
    def drop(n):
        if n >= L: return 0.0
        if n <= n_start: return DROP
        return DROP * (1.0 - slow(n_start, L, n))            # slow start, soft landing (the kit's own easing)
    mon.rotation_mode = 'QUATERNION'; prev = None
    for n in range(-3, N + 3):
        f = src(n)
        if f < -1 or f > 169: continue
        p, r, lens = pose(f)
        tangent = math.sqrt(max(0.0, (p - C).length ** 2 - R * R)); dist = max(10.0, tangent + 3.9)
        u = slow(-8, 28, f)
        x = 565 - .98 * f + q.title_x; y = 918 - 9 * u - q.title_lift + drop(n); size = (.945 + .00194 * f) * q.title_scale    # the kit's own placement, plus ours
        pitch, yaw, roll = -6.0, 19.4 - .159 * f, 4.32 - .061 * f
        unit = 36 * dist / (1920 * lens)
        d = p + r @ V(((x - 540) * unit, (960 - y) * unit, -dist))
        rq = r @ Quaternion((0, 0, 1), math.radians(roll)) @ Quaternion((0, 1, 0), math.radians(yaw)) @ Quaternion((1, 0, 0), math.radians(pitch))
        if prev is not None and prev.dot(rq) < 0: rq.negate()
        prev = rq.copy()
        mon.location = d; mon.rotation_quaternion = rq; mon.scale = (unit * size,) * 3
        for path in ('location', 'rotation_quaternion', 'scale'): mon.keyframe_insert(data_path=path, frame=f)
    for fc in fcurves(mon):
        for k in fc.keyframe_points: k.interpolation = 'LINEAR'
    year.hide_render = year.hide_viewport = False                     # (the kit's own on/off keys were cleared above)
    if n_start > 0: rekey(year, 'hide_render', [(src(-3), True), (src(n_start), False)], 'CONSTANT')
    # the small lines stand up from lying flat and are upright ON their landing frame
    def stand_up(piv, o, land_n):
        n0 = land_n - max(2.0, q.flip * q.fps); keys_r = []; keys_l = []
        for n in range(int(math.floor(n0)), land_n + 1):
            t = min(1.0, max(0.0, (n - n0) / (land_n - n0))); u = t * t * (3 - 2 * t)
            keys_r.append((src(n), (math.radians(-90.0 * (1 - u)), 0.0, 0.0))); keys_l.append((src(n), (0.0, piv.location.y - 26.0 * (1 - u), 0.0)))
        base = piv.location.y
        keys_r.append((src(N + 2), (0.0, 0.0, 0.0))); keys_l.append((src(N + 2), (0.0, base, 0.0)))
        rekey(piv, 'rotation_euler', keys_r, 'LINEAR'); rekey(piv, 'location', keys_l, 'LINEAR')
        rekey(o, 'hide_render', [(src(-3), True), (src(n0 + 1), False)], 'CONSTANT')
        return n0
    p0 = stand_up(piv_p, site, Lp)
    t0 = stand_up(piv_t, third, Lt) if third else None
    # a pass of light over the year as it lands
    for m in [s.material for s in year.material_slots if s.material]:
        for fc in fcurves(m.node_tree):
            if 'Pass of light' in fc.data_path: rekey(m.node_tree, fc.data_path, [(out_s(-0.35), -.19), (out_s(1.45), 1.22)], 'LINEAR')
    # the marker: light and ring close in over the last 0.6 s before the PLACE line lands and are complete on that frame; the pulse starts there
    def pl_s(t): return src(Lp + t * q.fps)
    ring = named('Fix   /   1')[0]; pulse = named('Fix   /   2')[0]
    rekey(ring, 'scale', [(pl_s(-0.60), (.012,) * 3), (pl_s(0.0), (.097,) * 3), (pl_s(1.0), (.098,) * 3), (src(N + 2), (.098,) * 3)])
    for path in ('hide_render', 'hide_viewport'): rekey(ring, path, [(src(-3), True), (pl_s(-0.60), False)], 'CONSTANT')
    for o in [o for o in sc.objects if 'light' in o.name and o.type == 'MESH' and not o.name.startswith('Lens')]:
        fx = max(k.co.y for fc in fcurves(o) if fc.data_path == 'scale' and fc.array_index == 0 for k in fc.keyframe_points)
        fz = max(k.co.y for fc in fcurves(o) if fc.data_path == 'scale' and fc.array_index == 2 for k in fc.keyframe_points)
        rekey(o, 'scale', [(pl_s(-0.60), (fx * .0001, fx * .0001, fz * .0001)), (pl_s(-0.25), (fx, fx, fz)), (src(N + 2), (fx, fx, fz))])
        for path in ('hide_render', 'hide_viewport'): rekey(o, path, [(src(-3), True), (pl_s(-0.60), False)], 'CONSTANT')
    rekey(pulse, 'scale', [(pl_s(0.0), (.008,) * 3), (pl_s(0.95), (.162,) * 3), (pl_s(1.25), (.184,) * 3)])
    drop_curves(pulse, 'hide_viewport'); pulse.hide_viewport = False
    for m in [s.material for s in pulse.material_slots if s.material]:
        for fc in fcurves(m.node_tree):
            if 'Density' in fc.data_path: rekey(m.node_tree, fc.data_path, [(src(-3), 0.0), (pl_s(0.0), 0.0), (pl_s(0.16), 1.0), (pl_s(0.55), 1.0), (pl_s(1.3), 0.0)], 'LINEAR')
    last_event = max(Lp + 1.3 * q.fps, L + 1.45 * q.fps, Lt or 0)
    checks = {'year': year.data.body, 'year_landed_on_frame': L, 'year_drop_px_on_that_frame': drop(L), 'year_drop_px_one_frame_before': round(drop(L - 1), 3), 'year_drop_px_at_frame_0': round(drop(0), 1),
              'place_line': site.data.body, 'place_upright_on_frame': Lp, 'place_starts_on_frame': round(p0 + 1, 1),
              'third_line': third.data.body if third else None, 'third_upright_on_frame': Lt, 'third_starts_on_frame': round(t0 + 1, 1) if third else None,
              'ring_complete_on_frame': Lp, 'last_new_motion_ends_on_frame': round(last_event, 1), 'last_new_motion_ends_seconds': round(last_event / q.fps, 2)}
    plan.update({'cues_frames': {'year': L, 'place': Lp, 'third': Lt}})

# ---------------------------------------------------------------- ATLAS: pin, thread, name, props
if kind == 'atlas':
    Ln = on_frame(q.land_name) if q.land_name > 0 else L + int(round(0.30 * q.fps))        # the raised name has landed
    assert L <= Ln < N, 'the name must land inside the shot'
    def at(t): return src(L + t * q.fps)                 # source frame of (pin contact + t seconds) on the output clock
    if q.loupe == 'off':
        for p in ('Loupe', 'Ferrule', 'Ebonite handle', 'Turned grip', 'End cap', 'Crown glass', 'Reading glass'): remove(p)
    elif q.loupe != 'keep':
        v = [float(t) for t in q.loupe.split(',')]; g = named('Reading glass')[0]
        g.location.x, g.location.y = v[0], v[1]
        if len(v) > 2: g.rotation_euler[2] = math.radians(v[2])
        print('LOUPE moved to', tuple(round(t, 3) for t in g.location), 'rot', round(math.degrees(g.rotation_euler[2]), 1), flush=True)
    for item in [i for i in q.move.split(';') if i.strip()]:
        parts = item.split(':'); hits = [o for o in named(parts[0].strip()) if o.parent is None]
        assert hits, 'nothing to move for %r' % parts[0]
        for o in hits:
            o.location.x += float(parts[1]); o.location.y += float(parts[2])
            if len(parts) > 3: o.rotation_euler[2] += math.radians(float(parts[3]))
            print('MOVED', o.name, tuple(round(t, 3) for t in o.location), flush=True)
    # the pin falls at its natural (kit) speed whatever the camera timing is, and touches the paper ON the landing frame
    pin = named('Pin   /   arrival')[0]
    if q.pin_rot: pin.rotation_euler = tuple(math.radians(float(t)) for t in q.pin_rot.split(','))
    tip = (.15, .55, .032)
    # (in 16:9 the kit's waiting place above the map is inside the frame: the pin now comes in from outside the frame, and is not drawn before that)
    rekey(pin, 'location', [(at(-2.10), (.12, .58, 7.0)), (at(-37 / 24), (.12, .58, 2.21)), (at(-14 / 24), (.13, .57, .58)), (at(0.0), tip), (at(3 / 24), (.15, .55, .054)), (at(8 / 24), tip)])
    for o in pin.children:
        for path in ('hide_render', 'hide_viewport'): rekey(o, path, [(src(-3), True), (at(-2.10), False)], 'CONSTANT')
    # the thread draws at kit speed and is complete (taut round the pin) ON the landing frame
    thread = named('Route   /   red thread')[0]
    if q.thread_sag >= 0:
        sp = thread.data.splines[0]; n_run = 161
        for j in range(n_run):
            u = j / 160
            sp.points[j].co = (-2.06 + 2.149 * u, 1.08 - .53 * u - q.thread_sag * math.sin(math.pi * u), .174 - .108 * u + .036 * math.sin(math.pi * u), 1.0)
    rekey(thread.data, 'bevel_factor_end', [(at(-39 / 24), .005), (at(-11 / 24), .62), (at(0.0), 1.0)])
    for path in ('hide_render', 'hide_viewport'): rekey(thread, path, [(src(-3), True), (at(-39 / 24), False)], 'CONSTANT')
    # the raised place name drops onto the map and is down ON its landing frame (hidden before: in 16:9 it would be in view from the first frame)
    label = named('Lettering')[0]; name = next(o for o in label.children if o.type == 'FONT'); rest = tuple(label.location)
    def nm(t): return src(Ln + t * q.fps)
    fall = 0.30; keys_n = []
    for i in range(0, int(round(fall * q.fps)) + 1):
        t = i / (fall * q.fps); keys_n.append((src(Ln - fall * q.fps + i), (rest[0], rest[1], rest[2] + 1.15 * (1 - t * t))))
    keys_n += [(nm(0.07), (rest[0], rest[1], rest[2] + .013)), (nm(0.17), rest), (src(N + 2), rest)]
    rekey(label, 'location', keys_n, 'LINEAR')
    rekey(name, 'hide_render', [(src(-3), True), (src(Ln - fall * q.fps), False)], 'CONSTANT')
    # ... and it fades in over its first three frames in the air (its own copy of the enamel, so the date numerals keep theirs)
    m = name.material_slots[0].material.copy(); m.name = 'Type   /   place name (arrival)'; name.material_slots[0].material = m
    nt = m.node_tree; outn = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'); surf = outn.inputs['Surface'].links[0].from_socket
    if q.name_color:        # our painted sheet is dark green: the kit's dark enamel disappears on it, a pale enamel reads
        rgb = [float(v) for v in q.name_color.split(',')]
        for nd in nt.nodes:
            if nd.type == 'BSDF_PRINCIPLED':
                bc = nd.inputs['Base Color']
                for l in list(bc.links): nt.links.remove(l)
                bc.default_value = (rgb[0], rgb[1], rgb[2], 1.0)
                if 'Metallic' in nd.inputs and not nd.inputs['Metallic'].links: nd.inputs['Metallic'].default_value = 0.0
                if 'Roughness' in nd.inputs and not nd.inputs['Roughness'].links: nd.inputs['Roughness'].default_value = 0.55
    mixn = nt.nodes.new('ShaderNodeMixShader'); clear = nt.nodes.new('ShaderNodeBsdfTransparent'); val = nt.nodes.new('ShaderNodeValue'); val.name = val.label = 'Arrival'
    nt.links.new(val.outputs[0], mixn.inputs[0]); nt.links.new(clear.outputs[0], mixn.inputs[1]); nt.links.new(surf, mixn.inputs[2]); nt.links.new(mixn.outputs[0], outn.inputs['Surface'])
    n_first = Ln - fall * q.fps
    rekey(nt, 'nodes["Arrival"].outputs[0].default_value', [(src(-3), 0.0), (src(n_first), 0.0), (src(n_first + 3), 1.0), (src(N + 2), 1.0)], 'LINEAR')
    zc = next(f for f in fcurves(pin) if f.data_path == 'location' and f.array_index == 2)
    tf = next(f for f in fcurves(thread.data) if f.data_path == 'bevel_factor_end')
    lz = next(f for f in fcurves(label) if f.data_path == 'location' and f.array_index == 2)
    checks = {'pin_touches_on_frame': L, 'pin_height_on_that_frame': round(zc.evaluate(src(L)), 4), 'pin_height_one_frame_before': round(zc.evaluate(src(L - 1)), 4), 'pin_rest_height': 0.032,
              'pin_height_at_frame_0': round(zc.evaluate(src(0)), 3), 'thread_drawn_on_landing_frame': round(tf.evaluate(src(L)), 3), 'thread_drawn_one_frame_before': round(tf.evaluate(src(L - 1)), 3),
              'name': name.data.body, 'name_down_on_frame': Ln, 'name_height_above_rest_on_that_frame': round(lz.evaluate(src(Ln)) - rest[2], 4),
              'name_height_one_frame_before': round(lz.evaluate(src(Ln - 1)) - rest[2], 4), 'name_starts_to_show_on_frame': Ln - int(round(fall * q.fps)) + 1}
    assert abs(checks['pin_height_on_that_frame'] - 0.032) < 1e-3 and checks['thread_drawn_on_landing_frame'] > .999, 'the pin does not touch / the thread is not complete on the landing frame'
    plan.update({'cues_frames': {'pin': L, 'name': Ln}})
for p in [p for p in q.hide.split(',') if p]: remove(p)

plan['landing_check'] = checks
print('LANDING CHECK', json.dumps(checks), flush=True)
os.makedirs(q.out, exist_ok=True)
json.dump(plan, open(os.path.join(q.out, 'shot_plan.json'), 'w'), indent=1)
if q.save_blend: bpy.ops.wm.save_as_mainfile(filepath=q.save_blend, compress=True, copy=True)
if q.dump_uv:
    from bpy_extras.object_utils import world_to_camera_view
    o = named('New England')[0]; res = {}
    for n in sorted({0, N - 1} | {int(x) for x in q.dump_frames.split(',') if x}):
        st = src(n); sc.frame_set(int(math.floor(st)), subframe=st - math.floor(st)); bpy.context.view_layer.update()
        oe = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = oe.to_mesh(); uv = me.uv_layers.active.data; pts = []
        for poly in me.polygons:
            for li in poly.loop_indices:
                c = world_to_camera_view(sc, cam, oe.matrix_world @ me.vertices[me.loops[li].vertex_index].co)
                if c.z > 0: pts.append([round(uv[li].uv.x, 5), round(uv[li].uv.y, 5), round(c.x * 1920, 2), round((1 - c.y) * 1080, 2)])
        res[n] = pts[::max(1, len(pts) // 3000)]; oe.to_mesh_clear()
    json.dump(res, open(q.dump_uv, 'w')); print('UV dump', q.dump_uv, {k: len(v) for k, v in res.items()}, flush=True)
if q.check: sys.exit(0)

# ---------------------------------------------------------------- frames (resume: complete PNGs of the right size are kept)
def good_png(path):
    try:
        with open(path, 'rb') as f:
            if f.read(8) != b'\x89PNG\r\n\x1a\n': return False
            seen = False
            while True:
                head = f.read(8)
                if len(head) != 8: return False
                size, typ = struct.unpack('>I4s', head); data = f.read(size); crc = f.read(4)
                if len(data) != size or len(crc) != 4 or struct.pack('>I', zlib.crc32(typ + data) & 0xffffffff) != crc: return False
                if typ == b'IHDR' and struct.unpack('>II', data[:8]) != (W, H): return False
                if typ == b'IDAT': seen = True
                if typ == b'IEND': return seen
    except OSError: return False
if q.frames == 'all': todo = list(range(N))
else:
    todo = []
    for part in q.frames.split(','):
        a, _, b = part.partition('-'); todo += list(range(int(a), int(b or a) + 1))
    todo = sorted({n for n in todo if 0 <= n < N})
missing = [n for n in todo if not good_png(os.path.join(q.out, 'f_%04d.png' % n))]
print('FRAMES wanted %d, already done %d, to render %d' % (len(todo), len(todo) - len(missing), len(missing)), flush=True)
t_all = time.monotonic()
for i, n in enumerate(missing):
    dest = os.path.join(q.out, 'f_%04d.png' % n); st = src(n)
    sc.render.motion_blur_shutter = max(0.01, min(1.0, KIT_SHUTTER * rate(n)))      # the kit's shutter, kept in proportion to the OUTPUT frame
    sc.frame_set(int(math.floor(st)), subframe=st - math.floor(st))
    sc.render.filepath = dest + '.part.png'
    t = time.monotonic(); bpy.ops.render.render(scene=sc.name, write_still=True); os.replace(dest + '.part.png', dest)
    dt = time.monotonic() - t; done = i + 1; left = (time.monotonic() - t_all) / done * (len(missing) - done)
    print('FRAME %d (%d/%d) source %.3f  %.1f s  left about %.0f min' % (n, done, len(missing), st, dt, left / 60), flush=True)
print('DONE', q.out, flush=True)
