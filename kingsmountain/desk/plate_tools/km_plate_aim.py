# DESK KIT COPY of tools/first_light/kingsmountain/tools/km_plate.py + two options: --aim U,V --cover C (a camera on any place of the print).
# --pages FILE = our printed scans laid on the desk beside the sheet (class desk).
# Own Blender driver (not from the kit; private test): the "Atlas" desk set as a STILL PLATE with any map image as the print.
# It opens the Scene.blend that the kit's `film.py editable` built for projects/km_plate, swaps the print, removes everything
# that belongs to the kit's own story (pin, thread, raised lettering, date card, note card), frames the sheet, renders ONE still
# and exports where the print is in the picture.
#
#   blender --background --factory-startup --disable-autoexec --python-exit-code 1 -t THREADS -P km_plate.py -- \
#       --shot ".../km_plate/output/take-XXXX/01-atlas" --print FITTED.jpg --fit FITTED.json --out OUT_PREFIX
#       [--res 1920x1080] [--samples 16] [--view whole|close] [--props on|off|kit|LIST] [--no-render]
#   (normally called by ../render_plate.sh, which first fits the print into the slot with km_plate_art.py)
#
# VIEWS   whole: our own camera. Same side of the desk as the kit's camera, --tilt degrees off the vertical, turned by --azimuth,
#                the distance and the aim are solved so that the whole sheet (and the paper under it) is inside the frame with
#                --frame-margin of the frame height free on the tightest side.
#         close: the kit's own camera pose, lens and focus at source frame --close-frame (258 = the kit's still frame of this shot).
#         --mix T (0..1) is a pose between the two (0 = whole, 1 = close): position straight, rotation the short way, lens and focus
#                in between. One still per call; this is the hook for a real camera move (see README, "Plate mode").
# LIGHT   the set's lamps and window flags (shutter shadows) are untouched; they are frozen at source frame --light-frame
#         (207 = the moment with the fewest shadow bars across the sheet; 258 = the light of the kit's own still frame).
#         One change to the light rig: the shade strips are cut off 2 units above the desk (--flag-clear), see the option.
#         Plate defaults that differ from the kit film: no room haze, no floating dust, no dot screen, no colour fringing
#         (--haze 1 --dust 1 --grain 1 --fringe 1 bring them back); glow, lens reflections, vignette and the AgX grade are the kit's.
# PROPS   loupe, pencils (the red and a black one), pencil3, notes (the linen stack), card (the blank ruled card + envelope).
#         "on"  = loupe,pencils,pencil3,notes laid on the DESK beside the sheet (none of them covers the print);
#         "kit" = all five where the kit puts them (ON the map); "off" = none; or a list: loupe,pencils,notes@kit,card@kit
# OUTPUT  OUT_PREFIX.png and OUT_PREFIX.corners.json (pixels: x right, y down, (0,0) = top-left corner of the top-left pixel).
#         The corners are the print's corners on the curved sheet, projected through the scene camera with
#         bpy_extras.object_utils.world_to_camera_view (and cross-checked against our own pinhole projection).
import bpy, sys, os, json, math, time, argparse
import numpy as np
from mathutils import Vector as V, Quaternion
from bpy_extras.object_utils import world_to_camera_view

ap = argparse.ArgumentParser()
ap.add_argument('--shot', required=True); ap.add_argument('--print', dest='print_file', required=True); ap.add_argument('--fit', required=True)
ap.add_argument('--out', required=True, help='output prefix (no extension)')
ap.add_argument('--res', default='1920x1080'); ap.add_argument('--samples', type=int, default=16)
ap.add_argument('--view', default='whole', choices=['whole', 'close']); ap.add_argument('--mix', type=float, default=-1.0, help='0..1 between whole (0) and close (1)')
ap.add_argument('--props', default='on')
ap.add_argument('--tilt', type=float, default=21.0, help='whole: degrees off the vertical')
ap.add_argument('--azimuth', type=float, default=0.0, help='whole: degrees the camera is turned round the sheet (the kit close view: about 4.6)')
ap.add_argument('--bank', type=float, default=0.0, help='whole: camera roll in degrees (the kit close view: about 2.3)')
ap.add_argument('--lens', type=float, default=50.0, help='whole: focal length in mm (sensor height --sensor)')
ap.add_argument('--frame-margin', type=float, default=0.06, help='whole: free part of the frame height round the sheet on the tightest side')
ap.add_argument('--sensor', type=float, default=30.0, help='sensor height in mm (30 = our 16:9 Atlas shot; 36 = the kit portrait gate)')
ap.add_argument('--aim', default='', help='U,V = look at this point of the print (fractions, v down) instead of framing the whole sheet; needs --cover')
ap.add_argument('--cover', type=float, default=0.0, help='with --aim: how much of the print width the frame spans at the aim (0.3 = close)')
ap.add_argument('--pages', default='', help='JSON (desk/desk_pages.json): printed pages laid on the desk beside the sheet, in sheet px; the glue matrix is then taken on the desk plane')
ap.add_argument('--close-frame', type=float, default=258.0); ap.add_argument('--light-frame', type=float, default=207.0)
ap.add_argument('--dof', default='auto', help='auto (whole: sharp; close: kit) | sharp (stopped down until the sheet corners blur by under 1 px at 1080p) | kit | off | F-STOP')
ap.add_argument('--relief', type=float, default=1.0, help='1 = the kit sheet (folds, curled edges); 0 = flat sheet')
ap.add_argument('--flag-clear', type=float, default=2.0, help='cut the window flags (the invisible strips that throw the shutter shadows) off where they come closer than this to the desk: the kit strips run THROUGH the desk top left of the sheet and leave hard black wedges there. 0 = kit strips; larger = fewer, softer shadow bars')
ap.add_argument('--table', default='auto', help='auto = enlarge the desk top only if the frame would see past its edge | kit')
ap.add_argument('--haze', type=float, default=0.0, help='room air: 0 = none (clean plate, about a third faster); 1 = kit (a milky veil with light beams; in the whole view the beams end in blunt stubs, because the kit air box stops below our camera)')
ap.add_argument('--glow', type=float, default=1.0); ap.add_argument('--reflections', type=float, default=1.0)
ap.add_argument('--dust', type=float, default=0.0, help='0 = no floating specks (a still plate would freeze them over the map); 1 = kit')
ap.add_argument('--grain', type=float, default=0.0, help='0 = no fixed dot screen (add grain over the finished picture instead); 1 = kit')
ap.add_argument('--fringe', type=float, default=0.0, help='0 = no colour fringing (it would move the edges); 1 = kit')
ap.add_argument('--exposure', type=float, default=0.0, help='stops added to the kit exposure')
ap.add_argument('--denoise', type=int, default=1); ap.add_argument('--depth', default='8', choices=['8', '16'])
ap.add_argument('--grid', default='17x10', help='lattice of print points exported for a finer warp (columns x rows)')
ap.add_argument('--no-render', action='store_true', help='write corners.json only'); ap.add_argument('--save-blend', default='')
q = ap.parse_args(sys.argv[sys.argv.index('--') + 1:])
W, H = map(int, q.res.split('x')); ASPECT = W / H
fit = json.load(open(q.fit)); job = json.load(open(os.path.join(q.shot, 'job.json')))
assert job['shot']['t'] == 'atlas', 'km_plate.py needs the Atlas scene'

bpy.ops.wm.open_mainfile(filepath=os.path.join(q.shot, 'Scene.blend'), load_ui=False, use_scripts=False)
sc = next(s for s in bpy.data.scenes if s.get('Index') == job['shot']['rig']); bpy.context.window.scene = sc
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W, H, 100
sc.cycles.device = 'CPU'; sc.cycles.samples = q.samples; sc.cycles.use_denoising = bool(q.denoise)
sc.render.use_motion_blur = False; sc.render.use_persistent_data = False
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGB'; sc.render.image_settings.color_depth = q.depth
sc.render.use_compositing = True; sc.render.use_sequencer = False
sc.view_settings.exposure += q.exposure
cam = sc.camera; cd = cam.data

def named(prefix): return [o for o in sc.objects if o.name.startswith(prefix)]
def family(o):
    out = [o]
    for c in o.children: out += family(c)
    return out
removed = []
def remove(prefix, with_children=True):
    for o in named(prefix):
        for x in (family(o) if with_children else [o]):
            for c in list(x.users_collection): c.objects.unlink(x)      # unlink: the kit animates hide_render, a plain hide would be overridden
        removed.append(o.name)
def set_time(f):
    sc.frame_set(int(math.floor(f)), subframe=f - math.floor(f)); bpy.context.view_layer.update()

# ---------------------------------------------------------------- the kit's own story leaves the desk
for p in ('Pin   /   arrival', 'Route   /   red thread', 'Thread   /', 'Lettering   /', 'Hanover   /   summer card', 'Typeset   /', 'Wax underline'): remove(p)
assert not [o for o in sc.objects if o.type == 'FONT'], 'lettering left in the scene: %s' % [o.name for o in sc.objects if o.type == 'FONT']
if q.dust <= 0: remove('Dust   /   eddy')
if q.haze <= 0: remove('Air volume')
for key, v in (('Room haze', q.haze), ('Soft glow', q.glow), ('Lens reflections', q.reflections), ('Dust', q.dust), ('Screen grain', q.grain), ('Fringe', q.fringe)): cam[key] = float(v)
cam.update_tag()

# ---------------------------------------------------------------- the sheet and its print
sheet = named('New England   /   relief print')[0]; under = named('Other side of the atlas')[0]; table = named('Library table')[0]
NX, NY = 165, 111
assert len(sheet.data.vertices) == NX * NY, 'the sheet is not the 165 x 111 grid this driver knows'
for m in sheet.modifiers:
    if m.type == 'SOLIDIFY': assert m.offset <= -0.999, 'the sheet thickness no longer grows downwards: the top surface is not the base grid'
slot_w, slot_h = fit['slot']
ky = (slot_h / slot_w) / 0.75                         # 1 = the kit's 4:3 sheet; other values = sheet cut to the print's shape (--sheet print)
if abs(ky - 1) > 1e-6:
    sheet.scale.y *= ky; under.scale.y *= ky
if abs(q.relief - 1) > 1e-6:
    for o in (sheet, under):
        for v in o.data.vertices: v.co.z *= q.relief
mat = sheet.material_slots[0].material; tex = [n for n in mat.node_tree.nodes if n.type == 'TEX_IMAGE']
assert len(tex) == 1, 'the print material should have exactly one image'
img = bpy.data.images.load(os.path.abspath(q.print_file), check_existing=False); img.name = 'Plate print'
assert tuple(img.size) == (slot_w, slot_h), 'fitted print %s does not match the slot %s' % (tuple(img.size), (slot_w, slot_h))
tex[0].image = img
bpy.context.view_layer.update()
SW = sheet.matrix_world.copy(); co = np.array([v.co[:] for v in sheet.data.vertices]).reshape(NY, NX, 3)
def on_sheet(u, v):
    """World point of the sheet's top surface at sheet fraction (u right 0..1, v DOWN 0..1 from the far/top edge), on the curved grid."""
    gx = min(max(u, 0.0), 1.0) * (NX - 1); gy = (1.0 - min(max(v, 0.0), 1.0)) * (NY - 1)
    i = min(int(gx), NX - 2); j = min(int(gy), NY - 2); a = gx - i; b = gy - j
    p = co[j, i] * (1 - a) * (1 - b) + co[j, i + 1] * a * (1 - b) + co[j + 1, i] * (1 - a) * b + co[j + 1, i + 1] * a * b
    return SW @ V(p)
u0, v0, u1, v1 = fit['print_rect_uv']                 # the printed area inside the sheet (fractions of the sheet, v down)
def on_print(s, t): return on_sheet(u0 + (u1 - u0) * s, v0 + (v1 - v0) * t)
UNIT = [(0, 0), (1, 0), (1, 1), (0, 1)]               # top-left, top-right, bottom-right, bottom-left
def ring(fn, n=24):                                    # closed outline, n steps per side, starting top-left, clockwise as read
    pts = []
    for (a, b), (c, d) in zip(UNIT, UNIT[1:] + UNIT[:1]):
        pts += [fn(a + (c - a) * k / n, b + (d - b) * k / n) for k in range(n)]
    return pts
half_w, half_h = 7.5, 5.625 * ky

# ---------------------------------------------------------------- props
SETS = {'on': 'loupe,pencils,pencil3,notes', 'kit': 'loupe@kit,pencils@kit,pencil3@kit,notes@kit,card@kit', 'off': ''}
wanted = {}
for item in [i.strip() for i in SETS.get(q.props, q.props).split(',') if i.strip()]:
    name, _, where = item.partition('@'); assert name in ('loupe', 'pencils', 'pencil3', 'notes', 'card') and where in ('', 'kit', 'desk'), 'unknown prop %r' % item
    wanted[name] = where or 'desk'
TABLE_Z = table.location.z
def pencil(o, x, y, ang):
    o.location = (x, y, TABLE_Z + 0.089); o.rotation_euler[2] = math.radians(ang)
if 'loupe' not in wanted: remove('Reading glass')
elif wanted['loupe'] == 'desk':
    g = named('Reading glass')[0]; g.location = (half_w + 1.80, -0.42 * half_h, TABLE_Z + 0.004); g.rotation_euler[2] = math.radians(-66.0)
pens = sorted(named('Draughtsman pencil'), key=lambda o: o.name)          # red, black, black (the third lies apart in the kit)
if 'pencils' not in wanted:
    for o in pens[:2]: remove(o.name)
elif wanted['pencils'] == 'desk':
    pencil(pens[0], -half_w - 1.55, 0.50 * half_h, 9.0); pencil(pens[1], -half_w - 1.98, 0.42 * half_h, 3.0)
if 'pencil3' not in wanted: remove(pens[2].name)
elif wanted['pencil3'] == 'desk': pencil(pens[2], half_w + 2.05, 0.74 * half_h, -7.0)
if 'notes' not in wanted: remove('Research notes')
elif wanted['notes'] == 'desk':
    for j, o in enumerate(sorted(named('Research notes'), key=lambda o: o.name)):
        o.location = (-half_w - 2.15 + j * 0.08, -0.62 * half_h + j * 0.07, TABLE_Z + 0.012 + j * 0.021); o.rotation_euler[2] = math.radians(81 + j * 3)
if 'card' not in wanted: remove('Research   /   card')
elif wanted['card'] == 'desk':
    g = named('Research   /   card')[0]; g.location = (half_w + 2.4, 0.55 * half_h, TABLE_Z + 0.103); g.rotation_euler[2] = math.radians(84.0)

# ---------------------------------------------------------------- printed pages on the desk (our scans), placed in the sheet's own px
PAGE_Z = TABLE_Z + 0.012
def desk_at(X, Y, z=None):                               # sheet px (5760 x 3240, may lie outside the sheet) -> world, on the desk
    a, b, c = on_print(0, 0), on_print(1, 0), on_print(0, 1); s, t = X / 5760.0, Y / 3240.0
    return V((a.x + (b.x - a.x) * s, a.y + (c.y - a.y) * t, PAGE_Z if z is None else z))
if q.pages:
    J = json.load(open(q.pages)); base = [os.path.join(os.path.dirname(os.path.abspath(q.pages)), d) for d in ('assets', '../assets/media/archive')]
    for n, g in enumerate(J['pages']):
        f = next(os.path.join(d, g['img']) for d in base if os.path.exists(os.path.join(d, g['img']))); im = bpy.data.images.load(f); w = g['w']; h = w * im.size[1] / im.size[0]; cx, cy = g['left'] + w / 2, g['top'] + h / 2; a = math.radians(g.get('rot', 0)); NU, NV = 25, 41; vs = []; uv = []; fs = []
        for j in range(NV):
            for i in range(NU):
                u, v = i / (NU - 1), j / (NV - 1); x, y = (u - .5) * w, (v - .5) * h; p = desk_at(cx + x * math.cos(a) - y * math.sin(a), cy + x * math.sin(a) + y * math.cos(a), PAGE_Z + 0.007 * n)
                e = max(abs(2 * u - 1) ** 6 * abs(2 * v - 1) ** 3, 0); p.z += 0.05 * e * (1 if (i > NU / 2) == (j > NV / 2) else .35) + 0.004 * math.sin(5 * u + 3 * v + n); vs.append(p); uv.append((u, 1 - v))
        for j in range(NV - 1):
            for i in range(NU - 1): k = j * NU + i; fs.append((k + NU, k + NU + 1, k + 1, k))
        me = bpy.data.meshes.new('Our page %d' % n); me.from_pydata(vs, [], fs); lay = me.uv_layers.new(name='UVMap')
        for l in me.loops: lay.data[l.index].uv = uv[l.vertex_index]
        for pl in me.polygons: pl.use_smooth = True
        mt = bpy.data.materials.new('Our page %d' % n); mt.use_nodes = True; nt = mt.node_tree; bs = nt.nodes['Principled BSDF']; tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = im; mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 1.0; mx.inputs[7].default_value = (.80, .76, .68, 1)
        nt.links.new(tx.outputs['Color'], mx.inputs[6]); nt.links.new(mx.outputs[2], bs.inputs['Base Color']); bs.inputs['Roughness'].default_value = .82; me.materials.append(mt); o = bpy.data.objects.new('Our page %d' % n, me); sc.collection.objects.link(o)
    for o, (X, Y, r) in zip(pens[:2], J.get('pencils', [])): p = desk_at(X, Y); pencil(o, p.x, p.y, r); o.location.z += 0.02
# ---------------------------------------------------------------- camera
set_time(q.close_frame)
kit_pos = cam.matrix_world.translation.copy(); kit_rot = cam.matrix_world.to_quaternion(); kit_lens = cd.lens
kit_focus = cd.dof.focus_distance; kit_fstop = cd.dof.aperture_fstop
cam.animation_data_clear(); cd.animation_data_clear()
set_time(q.light_frame)                                                  # the lamps, the window flags and the room air stay at this moment
cam.rotation_mode = 'QUATERNION'; cd.sensor_fit = 'VERTICAL'; cd.sensor_height = q.sensor
def project(pos, rot, lens, p):                                          # our own pinhole: world point -> pixel (x right, y down)
    c = rot.inverted() @ (V(p) - pos); ty = q.sensor / 2 / lens
    return ((c.x / -c.z) / (ty * ASPECT) * 0.5 + 0.5) * W, (0.5 - (c.y / -c.z) / ty * 0.5) * H
def look(aim, dist, tilt, az, bank):
    t, a = math.radians(tilt), math.radians(az)
    pos = aim + V((math.sin(t) * math.sin(a), -math.sin(t) * math.cos(a), math.cos(t))) * dist
    rot = (aim - pos).to_track_quat('-Z', 'Y') @ Quaternion((0, 0, 1), math.radians(bank))
    return pos, rot
UW = under.matrix_world; ub = [UW @ V(c) for c in under.bound_box]
must_see = ring(on_sheet, 12) + ub                                       # the whole sheet and the paper under it
aim = V((0, 0, 0.012)); dist = 16.0
for _ in range(80):                                                      # solve distance and aim: the sheet centred, margin free on the tightest side
    pos, rot = look(aim, dist, q.tilt, q.azimuth, q.bank)
    px = [project(pos, rot, q.lens, p) for p in must_see]
    x0, x1 = min(p[0] for p in px), max(p[0] for p in px); y0, y1 = min(p[1] for p in px), max(p[1] for p in px)
    free = q.frame_margin * H
    k = max((x1 - x0) / (W - 2 * free), (y1 - y0) / (H - 2 * free))
    ty = q.sensor / 2 / q.lens; depth = (aim - pos).length
    off = rot @ V((((x0 + x1) / 2 / W - 0.5) * 2 * ty * ASPECT * depth, (0.5 - (y0 + y1) / 2 / H) * 2 * ty * depth, 0.0))
    view = rot @ V((0, 0, -1)); off -= view * (off.z / view.z)             # slide the aim along the desk
    aim += off * 0.8; dist *= 1 + (k - 1) * 0.8
if q.aim:
    au, av = map(float, q.aim.split(',')); aim = on_print(au, av)
    dist = q.cover * (on_print(1, .5) - on_print(0, .5)).length / (2 * (q.sensor / 2 / q.lens) * ASPECT)
whole_pos, whole_rot = look(aim, dist, q.tilt, q.azimuth, q.bank); whole_focus = dist
t = q.mix if q.mix >= 0 else (0.0 if q.view == 'whole' else 1.0)
assert 0.0 <= t <= 1.0
if t == 0.0: pos, rot, lens, focus = whole_pos, whole_rot, q.lens, whole_focus
elif t == 1.0: pos, rot, lens, focus = kit_pos, kit_rot, kit_lens, kit_focus
else:
    pos = whole_pos.lerp(kit_pos, t); rot = whole_rot.slerp(kit_rot, t)
    lens = 1.0 / ((1 - t) / q.lens + t / kit_lens); focus = whole_focus + (kit_focus - whole_focus) * t
cam.location = pos; cam.rotation_quaternion = rot; cd.lens = lens
# depth of field
view = rot @ V((0, 0, -1))
def blur_px(fstop, p):                                                   # blur-disc diameter in output pixels for a world point
    s = (V(p) - pos).dot(view); f = lens / 1000.0
    return (f / fstop) * f / (focus - f) * abs(s - focus) / s * 1000.0 / q.sensor * H
corners_sheet = [on_sheet(a, b) for a, b in UNIT]
mode = q.dof if q.dof != 'auto' else ('kit' if t == 1.0 else 'sharp')
if mode == 'off': cd.dof.use_dof = False; fstop = None
else:
    fstop = kit_fstop if mode == 'kit' else None
    if mode == 'sharp':                                                  # stop down until the worst sheet corner is blurred by no more than H/1080 pixel
        fstop = kit_fstop
        worst = max(blur_px(fstop, p) for p in corners_sheet)
        if worst > H / 1080.0: fstop = kit_fstop * worst / (H / 1080.0)
    elif mode != 'kit': fstop = float(mode)
    cd.dof.use_dof = True; cd.dof.focus_object = None; cd.dof.focus_distance = focus; cd.dof.aperture_fstop = fstop
dof = {'mode': mode, 'fstop': fstop, 'kit_fstop': kit_fstop, 'focus_distance': focus,
       'blur_px_at_sheet_corners': [round(blur_px(fstop, p), 2) for p in corners_sheet] if fstop else [0, 0, 0, 0],
       'kit_blur_px_at_sheet_corners': [round(blur_px(kit_fstop, p), 2) for p in corners_sheet]}
bpy.context.view_layer.update()

# the window flags (invisible strips that throw the shutter shadows) run through the desk top left of the sheet: out of the kit's frame, inside ours
flag_clear = q.flag_clear
if flag_clear > 0:
    for o in named('Strip of shade'):
        ys = [v.co.y for v in o.data.vertices]; lo, hi = min(ys), max(ys); mw = o.matrix_world
        z0 = (mw @ V((0, lo, 0))).z; z1 = (mw @ V((0, hi, 0))).z; zc = TABLE_Z + flag_clear
        if min(z0, z1) >= zc or abs(z1 - z0) < 1e-6: continue
        cut = lo + (hi - lo) * (zc - z0) / (z1 - z0)
        for v in o.data.vertices:
            if (z0 < z1 and v.co.y < cut) or (z0 > z1 and v.co.y > cut): v.co.y = cut
# the desk top: does the frame see past its edge?
def desk_hit(px, py):
    ty = q.sensor / 2 / lens
    d = rot @ V(((px / W - 0.5) * 2 * ty * ASPECT, (0.5 - py / H) * 2 * ty, -1.0))
    return pos + d * ((TABLE_Z - pos.z) / d.z)
hits = [desk_hit(x, y) for x, y in ((0, 0), (W, 0), (W, H), (0, H))]
need = max(max(abs(h.x - table.location.x) / 13.0, abs(h.y - table.location.y) / 11.5) for h in hits)
table_note = 'kit size (26 x 23); the frame stays inside it'
if need > 0.985:
    if q.table == 'auto':
        k = need * 1.04; table.scale = (k, k, 1.0)
        table_note = 'ENLARGED x%.2f (the frame would see past the edge of the kit desk top; the wood grain is that much larger)' % k
    else: table_note = 'WARNING the frame sees past the edge of the desk top (needs x%.2f): empty corners' % need
air = named('Air volume')
air_note = ''
if air:
    a = air[0]; lo = [a.location[i] - a.dimensions[i] / 2 for i in range(2)]; hi = [a.location[i] + a.dimensions[i] / 2 for i in range(2)]
    if any(h.x < lo[0] or h.x > hi[0] or h.y < lo[1] or h.y > hi[1] for h in hits):
        air_note = 'the frame reaches past the kit air volume (x %.1f..%.1f, y %.1f..%.1f): no window haze beyond it' % (lo[0], hi[0], lo[1], hi[1])
bpy.context.view_layer.update()

# ---------------------------------------------------------------- where the print is in the picture
def to_px(p):
    c = world_to_camera_view(sc, cam, V(p)); assert c.z > 0, 'a print point is behind the camera'
    x, y = c.x * W, (1.0 - c.y) * H
    mx, my = project(pos, rot, lens, p)
    assert abs(mx - x) < 0.02 and abs(my - y) < 0.02, 'the two projections disagree: %s vs %s' % ((x, y), (mx, my))
    return [round(x, 3), round(y, 3)]
print_c = [to_px(on_print(a, b)) for a, b in UNIT]; paper_c = [to_px(on_sheet(a, b)) for a, b in UNIT]
gc, gr = map(int, q.grid.split('x'))
grid = [[to_px(on_print(i / (gc - 1), j / (gr - 1))) for i in range(gc)] for j in range(gr)]
def homography(src, dst):
    A = []; b = []
    for (x, y), (u, v) in zip(src, dst):
        A.append([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.append(u); A.append([0, 0, 0, x, y, 1, -v * x, -v * y]); b.append(v)
    h = np.linalg.solve(np.array(A, float), np.array(b, float)); return np.append(h, 1.0).reshape(3, 3)
Hm = homography(UNIT, print_c)                        # exactly through the four real corners
lat = [(i / 64, j / 40) for j in range(41) for i in range(65)]; real = [to_px(on_print(a, b)) for a, b in lat]
def best_fit(src, dst):                               # least-squares flat mapping over the whole print (the curled corners no longer steer it)
    d = np.array(dst, float); mu = d.mean(axis=0); sd = d.std()
    T = np.array([[1 / sd, 0, -mu[0] / sd], [0, 1 / sd, -mu[1] / sd], [0, 0, 1]]); rows = []
    for (x, y), (u, v) in zip(src, (d - mu) / sd):
        rows.append([-x, -y, -1, 0, 0, 0, u * x, u * y, u]); rows.append([0, 0, 0, -x, -y, -1, v * x, v * y, v])
    h = np.linalg.svd(np.array(rows))[2][-1].reshape(3, 3); h = np.linalg.inv(T) @ h; return h / h[2, 2]
seen = [k for k, r in enumerate(real) if -0.1 * W <= r[0] <= 1.1 * W and -0.1 * H <= r[1] <= 1.1 * H]   # the part of the print in (or just outside) the frame
if len(seen) < 40: seen = list(range(len(lat)))
Hb = best_fit([lat[k] for k in seen], [real[k] for k in seen])
if q.pages:                                              # what is glued on lies on the desk: the matrix of the DESK plane (the lattice still says where the print really is)
    lat = [(-.55 + .6 * i / 64, -.15 + 1.25 * j / 40) for j in range(41) for i in range(65)]; real = [to_px(desk_at(a * 5760, b * 3240, PAGE_Z + 0.02)) for a, b in lat]; seen = list(range(len(lat))); Hb = best_fit(lat, real)
def through(M, s, t):
    v = M @ np.array([s, t, 1.0]); return v[0] / v[2], v[1] / v[2]
def spread(M, ks):
    e = [math.hypot(through(M, *lat[k])[0] - real[k][0], through(M, *lat[k])[1] - real[k][1]) for k in ks]
    return {'max_px': round(max(e), 2), 'mean_px': round(sum(e) / len(e), 2)}
flat_c = [[round(v, 3) for v in through(Hb, a, b)] for a, b in UNIT]
errs = spread(Hm, seen); errs_b = spread(Hb, seen)
inside = lambda p: -0.5 <= p[0] <= W + 0.5 and -0.5 <= p[1] <= H + 0.5
info = {
    'image': os.path.basename(q.out) + '.png', 'width': W, 'height': H,
    'pixels': 'x to the right, y down, in pixels of the image; (0,0) is the top-left corner of the top-left pixel (pixel centres are at .5)',
    'order': ['top_left', 'top_right', 'bottom_right', 'bottom_left'],
    'print_corners': print_c, 'paper_corners': paper_c,
    'print_inside_frame': all(inside(p) for p in print_c), 'paper_inside_frame': all(inside(p) for p in paper_c),
    'print_edge': [to_px(p) for p in ring(on_print)], 'paper_edge': [to_px(p) for p in ring(on_sheet)],
    'print_grid': {'columns': gc, 'rows': gr, 'note': 'points[row][column]; row 0 = top edge of the print, column 0 = left edge; evenly spaced over the print', 'points': grid},
    'print_corners_flat': flat_c,
    'flat_mapping': {'note': 'the sheet is slightly curved (folds, curled edges), so no flat 4-corner mapping is exact. print_corners = the real corners '
                             '(the outline sits on them). print_corners_flat = the corners of the best flat sheet through the whole print: glue overlays '
                             'with these (or with the matrix below); error_px = distance to the real surface over the part of the print that is in the frame. For less, use print_grid.',
                     'share_of_print_in_frame': round(len(seen) / len(lat), 3),
                     'through_print_corners': {'error_px': errs},
                     'through_print_corners_flat': {'error_px': errs_b, 'matrix_print_unit_square_to_pixels': [[float(v) for v in r] for r in Hb]},
                     'relief': q.relief},
    'print': fit,
    'view': {'name': 'whole' if t == 0 else 'close' if t == 1 else 'mix', 'mix': t, 'aim_uv': q.aim, 'cover': q.cover, 'tilt_deg': round(math.degrees(math.acos(max(-1.0, min(1.0, -view.z)))), 2),
             'camera_location': [round(v, 4) for v in pos], 'camera_rotation_wxyz': [round(v, 6) for v in rot], 'lens_mm': round(lens, 3), 'sensor_height_mm': q.sensor,
             'aim_on_desk': [round(v, 3) for v in aim], 'whole_distance': round(dist, 3), 'close_frame': q.close_frame, 'light_frame': q.light_frame,
             'whole_camera_location': [round(v, 4) for v in whole_pos], 'close_camera_location': [round(v, 4) for v in kit_pos], 'close_lens_mm': round(kit_lens, 3)},
    'depth_of_field': dof, 'desk_top': table_note, 'room_air': air_note, 'window_flags_cut_above_desk': flag_clear,
    'props': wanted, 'removed': sorted(set(removed)),
    'look': {'haze': q.haze, 'glow': q.glow, 'reflections': q.reflections, 'dust': q.dust, 'grain': q.grain, 'fringe': q.fringe, 'exposure_added': q.exposure},
    'render': {'samples': q.samples, 'denoise': bool(q.denoise), 'threads': sc.render.threads if sc.render.threads_mode == 'FIXED' else 'auto', 'seconds': None},
}
print('PLATE view %s (mix %.3f): camera %s, tilt %.1f deg, lens %.1f mm, distance to the aim %.2f' % (info['view']['name'], t, info['view']['camera_location'], info['view']['tilt_deg'], lens, (aim - pos).length), flush=True)
print('PLATE print corners (TL TR BR BL):', print_c, flush=True); print('PLATE paper corners (TL TR BR BL):', paper_c, flush=True)
print('PLATE whole print in frame: %s; whole paper in frame: %s' % (info['print_inside_frame'], info['paper_inside_frame']), flush=True)
print('PLATE flat 4-corner mapping against the curved sheet: through the real corners max %.2f / mean %.2f px; best flat fit (print_corners_flat) max %.2f / mean %.2f px (over the part in frame)' % (errs['max_px'], errs['mean_px'], errs_b['max_px'], errs_b['mean_px']), flush=True)
print('PLATE depth of field:', json.dumps(dof), flush=True); print('PLATE desk top:', table_note, flush=True)
if air_note: print('PLATE room air:', air_note, flush=True)
print('PLATE props:', wanted, '| removed:', len(set(removed)), 'object groups', flush=True)
os.makedirs(os.path.dirname(os.path.abspath(q.out)), exist_ok=True)
def save_info(): json.dump(info, open(q.out + '.corners.json', 'w'), indent=1)
save_info()
if q.save_blend: bpy.ops.wm.save_as_mainfile(filepath=q.save_blend, compress=True, copy=True)
if q.no_render: print('DONE (corners only)', q.out + '.corners.json', flush=True); sys.exit(0)

sc.render.filepath = q.out + '.part.png'
t0 = time.monotonic(); c0 = sum(os.times()[:2])
bpy.ops.render.render(scene=sc.name, write_still=True)
dt = time.monotonic() - t0; cpu = sum(os.times()[:2]) - c0
os.replace(q.out + '.part.png', q.out + '.png')
info['render']['seconds'] = round(dt, 1); info['render']['cpu_seconds'] = round(cpu, 1); save_info()
print('TIMING %.1f s wall, %.1f cpu-s (%.2f cores busy) for %dx%d at %d samples' % (dt, cpu, cpu / dt, W, H, q.samples), flush=True)
print('DONE', q.out + '.png', flush=True)
