"""3D soldiers in ranks for the Sherman thumbnail, lit from the left, on a shadow catcher, camera matched to the painting's horizon (y=78).
usage: blender -b -P sherman/tools/thumb_troops_blender.py -- OUT.png [samples]   (transparent PNG, 2560x1440)"""
import bpy, sys, math, random
from mathutils import Vector
args = sys.argv[sys.argv.index("--") + 1:]; out = args[0]; spp = int(args[1]) if len(args) > 1 else 48
random.seed(4); bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
F, HOR, CH = 700., 78., 9.0                       # focal px, horizon row, camera height (m)
pitch = math.atan((360 - HOR) / F)
cam = bpy.data.cameras.new("c"); cam.sensor_width = 36; cam.lens = 36 * F / 1280; co = bpy.data.objects.new("c", cam); S.collection.objects.link(co)
co.location = (0, 0, CH); co.rotation_euler = (math.pi / 2 - pitch, 0, 0); S.camera = co
def ground(px, py):
    v = Vector(((px - 640) / F, (360 - py) / F, -1)); v.rotate(co.rotation_euler); t = -CH / v.z; return Vector((v.x * t, v.y * t, 0))
def mat(n, c, r=.8, m=0., img=None):
    M = bpy.data.materials.new(n); M.use_nodes = True; b = M.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = r; b.inputs["Metallic"].default_value = m
    if img:
        t = M.node_tree.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(img); h = M.node_tree.nodes.new("ShaderNodeHueSaturation"); h.inputs["Value"].default_value = .55; h.inputs["Saturation"].default_value = 1.05   # a worn flag, not a new one
        M.node_tree.links.new(t.outputs[0], h.inputs["Color"]); M.node_tree.links.new(h.outputs[0], b.inputs["Base Color"])
    return M
def cloth(M, bump=.6, var=.28):
    n, L = M.node_tree.nodes, M.node_tree.links; b = n["Principled BSDF"]; c = tuple(b.inputs["Base Color"].default_value)[:3]
    t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = 7; t.inputs["Detail"].default_value = 5; g = n.new("ShaderNodeTexCoord"); L.new(g.outputs["Object"], t.inputs["Vector"])
    bm = n.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = bump; bm.inputs["Distance"].default_value = .14; L.new(t.outputs[0], bm.inputs["Height"]); L.new(bm.outputs[0], b.inputs["Normal"])
    o = n.new("ShaderNodeObjectInfo"); a = n.new("ShaderNodeMath"); a.operation = "MULTIPLY"; L.new(o.outputs["Random"], a.inputs[0]); L.new(t.outputs[0], a.inputs[1])
    k = n.new("ShaderNodeValToRGB"); L.new(a.outputs[0], k.inputs[0]); k.color_ramp.elements[0].color = (*[v * (1 - var) for v in c], 1); k.color_ramp.elements[1].color = (*[v * (1 + 2 * var) + .012 for v in c], 1); k.color_ramp.elements[1].position = .6
    L.new(k.outputs[0], b.inputs["Base Color"]); return M
skin, wood, steel, leather, blanket = mat("skin", (.36, .19, .12)), mat("wood", (.16, .07, .03)), mat("steel", (.75, .78, .82), .25, .9), mat("lea", (.02, .015, .012), .5), mat("bl", (.15, .135, .12))
ARMY = {"us": (cloth(mat("usc", (.010, .022, .066))), cloth(mat("ust", (.095, .12, .165))), mat("usk", (.008, .018, .055))), "cs": (mat("csc", (.27, .25, .22)), mat("cst", (.24, .16, .09)), mat("csk", (.22, .20, .17)))}
def part(kind, loc, scale, m, rot=(0, 0, 0), r2=None):
    if kind == "cyl": bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=1, radius2=r2 if r2 is not None else 1, depth=2, location=loc, rotation=rot)
    elif kind == "sph": bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=1, location=loc, rotation=rot)
    else: bpy.ops.mesh.primitive_cube_add(size=2, location=loc, rotation=rot)
    o = bpy.context.object; o.scale = scale; o.data.materials.append(m); 
    for p in o.data.polygons: p.use_smooth = kind != "box"
    return o
felt, tin, canvas = cloth(mat("felt", (.035, .028, .022))), mat("tin", (.16, .17, .18), .6, .6), cloth(mat("canvas", (.30, .25, .17))); cloth(blanket)
def limb(a, b, r1, r2, m):
    a, b = Vector(a), Vector(b); d = b - a; bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=r1, radius2=r2, depth=d.length, location=(a + b) / 2, rotation=d.to_track_quat("Z", "Y").to_euler())
    o = bpy.context.object; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    return o
def soldier(army, k, flag=False):
    """faces +x, 1.8 m; k picks stride, arm swing, hat (kepi or the western slouch hat), load (pack or blanket roll) and rifle angle"""
    coat, trou, kepi = ARMY[army]; st = [.48, .30, -.40, .12, -.22, -.50, .40, -.10][k]; rf = [.62, .80, .50, .72, .95, .58, .70, .86][k]; lean = .05; P = []
    for s, y in ((st, .11), (-st, -.11)):
        hip, knee = (0, y, .93), (math.sin(s) * .46 + .07, y, .50); foot = (knee[0] + math.sin(s * 1.25 - .15) * .44, y, .08 + (.10 if s < -.25 else 0))
        P += [limb(hip, knee, .125, .095, trou), limb(knee, foot, .095, .075, trou), part("sph", (foot[0] + .08, y, foot[2] - .01), (.15, .065, .06), leather)]
    P += [limb((0, 0, .72), (0, 0, 1.0), .25, .20, coat), limb((0, 0, .98), (lean, 0, 1.45), .205, .225, coat), part("sph", (lean, 0, 1.45), (.17, .25, .10), coat), part("cyl", (.0, 0, .99), (.215, .215, .028), leather),
          part("box", (-.03, -.20, .93), (.09, .05, .07), leather), part("cyl", (lean, 0, 1.55), (.075, .078, .05), coat), part("sph", (lean + .03, 0, 1.68), (.10, .088, .125), skin), part("sph", (lean - .015, 0, 1.70), (.10, .098, .115), leather)]
    if k % 2: P += [part("sph", (lean + .07, 0, 1.61), (.065, .07, .07), leather)]                       # beard
    if k in (1, 3, 6, 7) and not flag: P += [part("cyl", (lean + .01, 0, 1.755), (.20, .18, .010), felt, (0, .10, 0)), part("sph", (lean, 0, 1.79), (.11, .10, .085), felt)]
    else: P += [part("cyl", (lean - .01, 0, 1.80), (.118, .112, .06), kepi, (0, .28, 0), .80), part("box", (lean + .135, 0, 1.745), (.055, .075, .007), leather, (0, .35, 0))]
    if k in (0, 2, 4, 5): P += [part("box", (-.24, 0, 1.25), (.085, .18, .18), leather, (0, .06, 0)), part("cyl", (-.24, 0, 1.49), (.08, .08, .21), blanket, (math.pi / 2, 0, 0))]
    else:                                                                                              # blanket roll over the shoulder
        bpy.ops.mesh.primitive_torus_add(major_radius=.34, minor_radius=.062, major_segments=20, minor_segments=8, location=(lean * .5, 0, 1.20), rotation=(0, math.pi / 2, 0)); o = bpy.context.object; o.scale = (1.12, .80, 1.25); o.rotation_euler = (.55, math.pi / 2, 0); o.data.materials.append(blanket); P.append(o)
    P += [part("box", (-.06, -.25, .86), (.13, .045, .12), canvas, (0, .1, 0))]                          # haversack, canteen
    if k != 3: P += [part("cyl", (-.20, -.27, .92), (.085, .085, .03), tin, (math.pi / 2, 0, 0))]
    sh = (lean, .27, 1.42); el = (.02, .36, 1.14); ha = (.26, .24, 1.16)                                  # far arm holds the rifle butt
    P += [limb(sh, el, .075, .065, coat), limb(el, ha, .065, .05, coat), part("box", ha, (.04, .025, .045), skin, (.3, .5, .2))]
    w = -st * .55; sh = (lean, -.28, 1.42); el = (lean + math.sin(w) * .3 - .03, -.34, 1.15); ha = (el[0] + .10 + math.sin(w) * .22, -.33, .92)
    P += [limb(sh, el, .078, .066, coat), limb(el, ha, .066, .052, coat), part("box", ha, (.03, .025, .055), skin, (0, .3, 0))]
    if flag: P.append(limb((.28, .22, .9), (.28, .22, 3.9), .028, .022, wood))
    else:
        d = Vector((-math.sin(rf), 0, math.cos(rf))); a0 = Vector((.28, .22, 1.10)); P += [limb(a0, a0 + d * .38, .045, .030, wood), limb(a0 + d * .36, a0 + d * 1.12, .026, .020, wood), limb(a0 + d * .5, a0 + d * 1.42, .013, .012, steel), limb(a0 + d * 1.40, a0 + d * 1.85, .012, .004, steel)]
    bpy.ops.object.select_all(action="DESELECT")
    for o in P: o.select_set(True)
    bpy.context.view_layer.objects.active = P[0]; bpy.ops.object.join(); o = bpy.context.object; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    me = o.data; bpy.data.objects.remove(o); return me
LIB = {a: [soldier(a, k) for k in range(8)] + [soldier(a, 0, True)] for a in ['us']}
def put(me, p, yaw, s=1.):
    o = bpy.data.objects.new("s", me); o.location = p; o.rotation_euler = (0, 0, yaw); o.scale = (s, s, s); S.collection.objects.link(o); return o
def flagmesh(img):
    nx, nz = 14, 8; W, H = 1.9, 1.15; v, f = [], []
    for i in range(nx + 1):
        for j in range(nz + 1): u = i / nx; v.append((-u * W, .17 * math.sin(u * 7.5 + j * .15) * (.3 + u), j / nz * H - .18 * u))
    for i in range(nx):
        for j in range(nz): a = i * (nz + 1) + j; f.append((a, a + nz + 1, a + nz + 2, a + 1))
    me = bpy.data.meshes.new("f"); me.from_pydata(v, [], f); uv = me.uv_layers.new()
    for L in me.loops: i, j = divmod(L.vertex_index, nz + 1); uv.data[L.index].uv = (i / nx, j / nz)
    for p in me.polygons: p.use_smooth = True
    me.materials.append(mat("fl", (1, 1, 1), .95, 0, img)); return me
import os
R = os.getcwd() + "/sherman/assets/"; import glob
find = lambda n: glob.glob(R + "**/" + n, recursive=True)[0]
FL = {"us": flagmesh(find("us35_flag.png")), "cs": flagmesh(find("csa1_13_flag.png"))}
def block(px, py, army, files, ranks, yaw, flags=1, gap=(1.20, 1.22)):
    """files = length along the march, ranks = width; (px, py) = centre on the 1280 x 720 picture"""
    c = ground(px, py); ca, sa = math.cos(yaw), math.sin(yaw); fi = files // 2
    for i in range(files):
        for j in range(ranks):
            u, v = (i - (files - 1) / 2) * gap[0] + random.gauss(0, .09), (j - (ranks - 1) / 2) * gap[1] + random.gauss(0, .09)
            fb = flags and i == files - 1 and j == ranks // 2
            p = c + Vector((u * ca - v * sa, u * sa + v * ca, 0)); put(LIB[army][8 if fb else random.randrange(8)], p, yaw + random.gauss(0, .09), random.uniform(.94, 1.06))
            if fb: q = p + Vector((.28 * ca - .22 * sa, .28 * sa + .22 * ca, 2.65)); put(FL[army], q, yaw + .15, 1.05)
for b in eval(os.environ.get("BLOCKS", "[(222,516,'us',9,3,-.04),(112,384,'us',7,3,-.08,0)]")): block(*b)
bpy.ops.mesh.primitive_plane_add(size=900); bpy.context.object.is_shadow_catcher = True
sun = bpy.data.lights.new("s", "SUN"); sun.energy = 6.8; sun.angle = .03; sun.color = (1, .88, .70); so = bpy.data.objects.new("s", sun); so.rotation_euler = (math.radians(40), math.radians(34), 0); S.collection.objects.link(so)
fl = bpy.data.lights.new("fire", "AREA"); fl.energy = 42000; fl.color = (1, .42, .12); fl.size = 14; fo = bpy.data.objects.new("fire", fl); fo.location = (-4, 48, 9); fo.rotation_euler = (math.radians(-80), 0, 0); S.collection.objects.link(fo)   # the burning town behind them
w = bpy.data.worlds.new("w"); S.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.62, .70, .82, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .30
S.render.engine = "CYCLES"; S.cycles.samples = spp; S.cycles.use_denoising = False; S.render.film_transparent = True; S.view_settings.view_transform = "Standard"
S.render.resolution_x, S.render.resolution_y = 2560, 1440; S.render.image_settings.color_mode = "RGBA"; S.render.filepath = out; bpy.ops.render.render(write_still=True)
