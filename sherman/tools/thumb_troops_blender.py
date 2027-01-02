"""3D soldiers in ranks for the Sherman thumbnail, lit from the left, on a shadow catcher, camera matched to the painting's horizon (y=78).
usage: blender -b -P sherman/tools/thumb_troops_blender.py -- OUT.png [samples]   (transparent PNG, 2560x1440)"""
import bpy, sys, math, random
from mathutils import Vector
args = sys.argv[sys.argv.index("--") + 1:]; out = args[0]; spp = int(args[1]) if len(args) > 1 else 48
random.seed(4); bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
F, HOR, CH = 700., 78., 14.5                       # focal px, horizon row, camera height (m)
pitch = math.atan((360 - HOR) / F)
cam = bpy.data.cameras.new("c"); cam.sensor_width = 36; cam.lens = 36 * F / 1280; co = bpy.data.objects.new("c", cam); S.collection.objects.link(co)
co.location = (0, 0, CH); co.rotation_euler = (math.pi / 2 - pitch, 0, 0); S.camera = co
def ground(px, py):
    v = Vector(((px - 640) / F, (360 - py) / F, -1)); v.rotate(co.rotation_euler); t = -CH / v.z; return Vector((v.x * t, v.y * t, 0))
def mat(n, c, r=.8, m=0., img=None):
    M = bpy.data.materials.new(n); M.use_nodes = True; b = M.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = r; b.inputs["Metallic"].default_value = m
    if img:
        t = M.node_tree.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(img); M.node_tree.links.new(t.outputs[0], b.inputs["Base Color"])
    return M
skin, wood, steel, leather, blanket = mat("skin", (.55, .30, .19)), mat("wood", (.16, .07, .03)), mat("steel", (.75, .78, .82), .25, .9), mat("lea", (.02, .015, .012), .5), mat("bl", (.35, .33, .30))
ARMY = {"us": (mat("usc", (.012, .048, .25)), mat("ust", (.10, .19, .38)), mat("usk", (.010, .032, .17))), "cs": (mat("csc", (.27, .25, .22)), mat("cst", (.24, .16, .09)), mat("csk", (.22, .20, .17)))}
def part(kind, loc, scale, m, rot=(0, 0, 0), r2=None):
    if kind == "cyl": bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=1, radius2=r2 if r2 is not None else 1, depth=2, location=loc, rotation=rot)
    elif kind == "sph": bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=1, location=loc, rotation=rot)
    else: bpy.ops.mesh.primitive_cube_add(size=2, location=loc, rotation=rot)
    o = bpy.context.object; o.scale = scale; o.data.materials.append(m); 
    for p in o.data.polygons: p.use_smooth = kind != "box"
    return o
def soldier(army, k, flag=False):
    """faces +x, 1.8 m"""
    coat, trou, kepi = ARMY[army]; st = [.42, .30, -.36][k]; P = []
    for s, y in ((st, .10), (-st, -.10)):
        P.append(part("cyl", (math.sin(s) * .42, y, .46), (.095, .095, .46), trou, (0, -s, 0), .95)); P.append(part("box", (math.sin(s) * .86 + .05, y, .05), (.14, .055, .05), leather))
    P += [part("cyl", (0, 0, 1.13), (.235, .27, .36), coat, r2=.80), part("sph", (0, 0, 1.44), (.18, .26, .12), coat), part("cyl", (0, 0, .96), (.215, .25, .03), leather),
          part("sph", (.02, 0, 1.66), (.105, .095, .125), skin), part("cyl", (.0, 0, 1.77), (.115, .11, .065), kepi, (0, .22, 0), .82), part("box", (.13, 0, 1.73), (.06, .08, .008), leather, (0, .25, 0)),
          part("box", (-.24, 0, 1.22), (.08, .17, .18), leather), part("cyl", (-.24, 0, 1.45), (.075, .075, .2), blanket, (math.pi / 2, 0, 0)),
          part("cyl", (.10, .29, 1.22), (.065, .065, .22), coat, (0, .5, 0)), part("cyl", (.22, .24, 1.10), (.055, .055, .16), coat, (0, 1.5, 0)),
          part("cyl", (-.04 - .1 * k / 3, -.29, 1.15), (.065, .065, .30), coat, (0, .25, 0))]
    if flag: P.append(part("cyl", (.22, .2, 2.1), (.025, .025, 1.5), wood))
    else: P += [part("cyl", (.0, .2, 1.72), (.022, .022, .62), wood, (0, -.42, 0)), part("cyl", (-.36, .2, 2.5), (.012, .012, .26), steel, (0, -.42, 0))]
    bpy.ops.object.select_all(action="DESELECT")
    for o in P: o.select_set(True)
    bpy.context.view_layer.objects.active = P[0]; bpy.ops.object.join(); o = bpy.context.object; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    me = o.data; bpy.data.objects.remove(o); return me
LIB = {a: [soldier(a, k) for k in range(3)] + [soldier(a, 0, True)] for a in ARMY}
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
def block(px, py, army, files, ranks, yaw, flags=1, gap=(1.05, .92)):
    """files = length along the march, ranks = width; (px, py) = centre on the 1280 x 720 picture"""
    c = ground(px, py); ca, sa = math.cos(yaw), math.sin(yaw); fi = files // 2
    for i in range(files):
        for j in range(ranks):
            u, v = (i - (files - 1) / 2) * gap[0] + random.gauss(0, .05), (j - (ranks - 1) / 2) * gap[1] + random.gauss(0, .05)
            fb = flags and i == files - 1 and j == ranks // 2
            p = c + Vector((u * ca - v * sa, u * sa + v * ca, 0)); put(LIB[army][3 if fb else random.choice((0, 0, 1, 2))], p, yaw + random.gauss(0, .05), random.uniform(.96, 1.05))
            if fb: q = p + Vector((.22 * ca - .2 * sa, .22 * sa + .2 * ca, 2.35)); put(FL[army], q, yaw + .25, 1.25)
for b in eval(os.environ.get("BLOCKS", "[(62,500,'us',5,5,-.10),(222,506,'us',5,5,-.06),(380,510,'us',5,5,0.,0),(40,412,'us',6,4,-.15,0),(198,420,'us',6,4,-.12),(632,232,'cs',8,4,2.95)]")): block(*b)
bpy.ops.mesh.primitive_plane_add(size=900); bpy.context.object.is_shadow_catcher = True
sun = bpy.data.lights.new("s", "SUN"); sun.energy = 5.6; sun.angle = .03; sun.color = (1, .88, .70); so = bpy.data.objects.new("s", sun); so.rotation_euler = (math.radians(38), math.radians(-42), 0); S.collection.objects.link(so)
w = bpy.data.worlds.new("w"); S.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.62, .70, .82, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .42
S.render.engine = "CYCLES"; S.cycles.samples = spp; S.cycles.use_denoising = False; S.render.film_transparent = True; S.view_settings.view_transform = "Standard"
S.render.resolution_x, S.render.resolution_y = 2560, 1440; S.render.image_settings.color_mode = "RGBA"; S.render.filepath = out; bpy.ops.render.render(write_still=True)
