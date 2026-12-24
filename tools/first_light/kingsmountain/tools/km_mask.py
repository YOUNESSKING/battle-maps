# Own Blender driver (not from the kit): for frames of the opening desk shot that are already rendered, WHERE THE MAP IS SEEN (white = our print,
# black = cards, pin, thread, lettering, desk; the lens of the reading glass is clear) with the shot's own focus blur and motion blur, and the print's
# lattice in the picture. It lets the colour grade touch the map only. It reads the scene that km_shot.py saved with --save-blend and never a frame folder.
#   blender --background --factory-startup --disable-autoexec -P km_mask.py -- SCENE.blend shot_plan.json OUT_DIR all|0,9,...
import bpy, sys, os, json, math
from bpy_extras.object_utils import world_to_camera_view
blend, planf, out, want = sys.argv[sys.argv.index('--') + 1:][:4]; bpy.ops.wm.open_mainfile(filepath=blend, load_ui=False, use_scripts=False)
sc = bpy.context.window.scene; plan = json.load(open(planf)); A = plan['anchors_output_to_source']; N = plan['frames']; os.makedirs(out, exist_ok=True); cam = sc.camera; shutter = sc.render.motion_blur_shutter
def seg(n):
    for i in range(len(A) - 1):
        if n <= A[i + 1][0] or i == len(A) - 2: return A[i], A[i + 1]
def src(n): (a, s), (b, t) = seg(n); return s + (n - a) * (t - s) / (b - a)
def rate(n): (a, s), (b, t) = seg(n); return (t - s) / (b - a)
def flat(name, v):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (v, v, v, 1); o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0]); return m
white, black = flat('m1', 1.0), flat('m0', 0.0); sheet = None
for o in list(sc.objects):
    if o.name.startswith(('Air volume', 'Dust', 'Crown glass', 'Strip of shade')) or o.type == 'LIGHT':
        for c in list(o.users_collection): c.objects.unlink(o)
        continue
    if o.type in ('MESH', 'CURVE', 'FONT'):
        mat = white if o.name.startswith('New England') else black
        if mat is white: sheet = o
        if not o.material_slots: o.data.materials.append(mat)
        for s in o.material_slots: s.material = mat
sc.world = None; sc.render.use_compositing = False; sc.render.use_sequencer = False; sc.view_settings.view_transform = 'Raw'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0; sc.view_settings.gamma = 1; sc.view_settings.use_curve_mapping = False
sc.cycles.device = 'CPU'; sc.cycles.samples = 12; sc.cycles.use_denoising = False; sc.cycles.max_bounces = 0; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'BW'; sc.render.use_persistent_data = True; sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
for n in (range(N) if want == 'all' else map(int, want.split(','))):
    f = '%s/m_%04d.png' % (out, n)
    if os.path.exists(f) and os.path.exists(f[:-4] + '.json'): continue
    t = src(n); sc.frame_set(int(math.floor(t)), subframe=t - math.floor(t)); bpy.context.view_layer.update(); sc.render.motion_blur_shutter = max(.01, shutter * rate(n))
    oe = sheet.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = sheet.data; mw = oe.matrix_world; nx, ny = 165, 111; assert len(me.vertices) == nx * ny
    G = []
    for j in range(ny - 1, -1, -5):          # far edge first = top of the print
        G.append([]) 
        for i in range(0, nx, 4): c = world_to_camera_view(sc, cam, mw @ me.vertices[j * nx + i].co); G[-1].append([round(c.x * 1920, 2), round((1 - c.y) * 1080, 2), round(c.z, 3)])
    json.dump(G, open(f[:-4] + '.json', 'w')); sc.render.filepath = f + '.part.png'; bpy.ops.render.render(scene=sc.name, write_still=True); os.replace(f + '.part.png', f); print('MASK', n, flush=True)
