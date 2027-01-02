"""One-idea Sherman thumbnail: the railway bridge behind him burned through, his blue column marching off into the dark.
usage: blender -b -P sherman/tools/thumb_cut_blender.py -- OUT.png [samples] [scale%]   (also writes OUT.json: picture positions of the burning ends)"""
import bpy, sys, math, random, json, os
src = open(os.path.join(os.getcwd(), "sherman/tools/thumb_troops_blender.py")).read().split("def block(")[0]
def swap(a, b):
    global src
    assert a in src, a; src = src.replace(a, b)
swap('def soldier(', """def rbox(loc, scale, m, rot=(0, 0, 0)):
    o = part("box", loc, scale, m, rot); bpy.ops.object.transform_apply(scale=True); b = o.modifiers.new("b", "BEVEL"); b.width = .05; b.segments = 3; bpy.ops.object.modifier_apply(modifier="b")
    for p in o.data.polygons: p.use_smooth = True
    return o
packm = cloth(mat("packm", (.050, .040, .030)), 1.1, .5)
def soldier(""")
swap('part("box", (-.24, 0, 1.25), (.085, .18, .18), leather, (0, .06, 0))', 'rbox((-.23, 0, 1.24), (.095, .17, .165), packm, (0, .08, 0)), part("box", (-.33, .07, 1.24), (.006, .012, .15), leather, (0, .08, 0)), part("box", (-.33, -.07, 1.24), (.006, .012, .15), leather, (0, .08, 0))')
swap('mat("skin", (.36, .19, .12))', 'mat("skin", (.50, .29, .19))'); swap('def cloth(M, bump=.6, var=.28)', 'def cloth(M, bump=1.0, var=.45)')
exec(src)   # the same soldiers and flag as the 3D troops thumbnail
from bpy_extras.object_utils import world_to_camera_view as wcv
pct = int(args[2]) if len(args) > 2 else 50; random.seed(7)
co.location = (0.2, -21.5, 6.9); tgt = Vector((1.9, 6, 1.15)); co.rotation_euler = (tgt - co.location).to_track_quat("-Z", "Y").to_euler(); cam.lens = 27
# --- materials
wd = cloth(mat("timber", (.13, .125, .12)), .9, .5); char = cloth(mat("char", (.012, .010, .009)), 1, .5); iron = mat("iron", (.32, .33, .35), .35, .9); rock = cloth(mat("rock", (.19, .185, .18)), 1, .5); hot = mat("hot", (.1, .02, .01)); b = hot.node_tree.nodes["Principled BSDF"]; b.inputs["Emission Color"].default_value = (1, .22, .03, 1); b.inputs["Emission Strength"].default_value = 5
def beam(a, c, w, h, m):
    a, c = Vector(a), Vector(c); off = Vector((3.0 if a.x < 0 else 0, 0, 0)); a += off; c += off; d = c - a; bpy.ops.mesh.primitive_cube_add(size=1, location=(a + c) / 2, rotation=d.to_track_quat("X", "Z").to_euler()); o = bpy.context.object; o.scale = (d.length, w, h); o.data.materials.append(m); return o
dirt = mat("dirt", (.1, .1, .1), 1); nt = dirt.node_tree; nn, LL = nt.nodes, nt.links   # worn earth and dead winter grass, in patches
g0 = nn.new("ShaderNodeTexCoord"); n1 = nn.new("ShaderNodeTexNoise"); n1.inputs["Scale"].default_value = .35; n1.inputs["Detail"].default_value = 8; n1.inputs["Roughness"].default_value = .7; LL.new(g0.outputs["Object"], n1.inputs["Vector"])
k1 = nn.new("ShaderNodeValToRGB"); k1.color_ramp.elements[0].position = .40; k1.color_ramp.elements[0].color = (.028, .027, .027, 1); k1.color_ramp.elements[1].position = .62; k1.color_ramp.elements[1].color = (.10, .094, .085, 1); LL.new(n1.outputs[0], k1.inputs[0]); LL.new(k1.outputs[0], nn["Principled BSDF"].inputs["Base Color"])
n2 = nn.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 2.2; n2.inputs["Detail"].default_value = 9; LL.new(g0.outputs["Object"], n2.inputs["Vector"]); b2 = nn.new("ShaderNodeBump"); b2.inputs["Strength"].default_value = .8; b2.inputs["Distance"].default_value = .22; LL.new(n2.outputs[0], b2.inputs["Height"]); LL.new(b2.outputs[0], nn["Principled BSDF"].inputs["Normal"])
# --- ground: a river bank on the right, a dark valley on the left
yaw = math.radians(36); ca, sa = math.cos(yaw), math.sin(yaw); O = Vector((6.9, -3.6, 0)); BEND = .002
def uv(x, y): d = (x - O.x, y - O.y); u = d[0] * ca + d[1] * sa; return u, -d[0] * sa + d[1] * ca - BEND * u * u
def land(x, y):
    e = 2.8 + 1.1 * math.sin(y * .33) + .6 * math.sin(y * .9 + 1); t = max(0, min(1, (e + .3 - x) / 7.5)); t = t * t * (3 - 2 * t)
    far = max(0, min(1, (x + 47) / 6)); u, v = uv(x, y); rd = math.exp(-((abs(v) - .95) / .22) ** 2) * (1 if u > -3 else 0); return -7.5 * t - .13 * rd + (.07 * math.sin(x * 7.1) * math.sin(y * 6.3) if abs(v) < 2.8 and u > -3 else 0) + .10 * math.sin(x * .37 + y * .21) * math.sin(y * .29 + x * .13) + (.5 * math.sin(x * 1.3 + 2 * math.sin(y * .7)) * math.sin(y * 1.1 + x * .4) + .22 * math.sin(x * 3.1 + y) * math.sin(y * 2.7 - x)) * t * (1 - t) * 4 + random.gauss(0, .025)
xs = [-6 + i * .2 for i in range(260)] + [46 + i * 1.5 for i in range(50)]; ys = [-20 + j * .22 for j in range(260)] + [37.2 + j * 1.5 for j in range(50)]; V = [(x, y, land(x, y)) for x in xs for y in ys]; n = len(ys)
me = bpy.data.meshes.new("g"); me.from_pydata(V, [], [(i * n + j, (i + 1) * n + j, (i + 1) * n + j + 1, i * n + j + 1) for i in range(len(xs) - 1) for j in range(n - 1)]); me.materials.append(dirt)
for p in me.polygons: p.use_smooth = True
S.collection.objects.link(bpy.data.objects.new("g", me))
bpy.ops.mesh.primitive_plane_add(size=400, location=(0, 0, -5.0)); wt = cloth(mat("water", (.012, .017, .024), .14, .0), .25, .2); bpy.context.object.data.materials.append(wt)
# --- the trestle, along x, deck top at z = .1; broken between x = -7.5 and the bank
BY = 1.5; L0, L1 = -60, -7.5
for x in range(-60, -7, 5):
    m = char if x > -13 else wd
    for s in (-1, 1): beam((x, BY + s * 1.3, -.7), (x, BY + s * 2.5, -8), .42, .42, m); beam((x, BY + s * .6, -.7), (x, BY + s * 1.0, -8), .36, .36, m)
    for z in (-3.6,): beam((x, BY - 1.9 - (-z) * .17, z), (x, BY + 1.9 + (-z) * .17, z), .3, .36, m)
    beam((x, BY - 2.2, -.55), (x, BY + 2.2, -.55), .5, .5, m)
    if x > -60: beam((x, BY - 2.0, -4.2), (x - 5, BY - 1.5, -.8), .22, .28, m); beam((x - 5, BY - 2.0, -4.2), (x, BY - 1.5, -.8), .22, .28, m)
for s in (-1, 1): beam((L0, BY + s * 1.0, -.25), (-9, BY + s * 1.0, -.25), .42, .5, wd)
x = L0
while x < L1 + .4: beam((x, BY - 1.75 + random.gauss(0, .06), .06), (x + random.gauss(0, .04), BY + 1.75, .06), .28, .2, char if x > -12 else wd); x += .62
def rail(pts, m=iron):
    for a, c in zip(pts, pts[1:]): beam(a, c, .11, .19, m)
for s in (-.78, .78):
    rail([(L0, BY + s, .25), (-7.6, BY + s, .25), (-6.3, BY + s * 1.1, -.35 if s < 0 else -.1), (-5.6, BY + s * 1.2, -1.5 if s < 0 else -.9)]) #; rail([(-8.2 + 3.6 * math.sin(t * .17 + (.05 if s > 0 else 0)), BY + s + t * .05 * s, .25 - 3.6 * (1 - math.cos(t * .17))) for t in range(0, 10)])   # bent down over the gap
    rail([(.4, BY + s * 1.15, -.35 if s < 0 else .05), (1.9, BY + s, .3), (7.5, BY + s + .1, .25)])
for k in range(9): beam((2.0 + k * .66, BY - 1.6 + random.gauss(0, .15), .1), (2.0 + k * .66 + random.gauss(0, .2), BY + 1.6, .1), .28, .2, char if k < 4 else wd)
for a, c in [((-7.4, BY - 1, -.4), (-4.2, BY - 1.4, -4.6)), ((-7.2, BY + 1, -.4), (-5.2, BY + .6, -6)), ((-6.9, BY, -2.4), (-3.6, BY - .5, -9.5)), ((-4, BY - 2, -12.4), (.2, BY + 1, -7)), ((-3, BY + 2, -12.6), (-1, BY - 2, -6.5)), ((-6.5, BY - 2, -12), (-1.5, BY - 1, -11))]: beam(a, c, .4, .4, char)
# --- the army, marching away from the cut
N, RK = 52, 6
for i in range(N):
    for j in range(RK):
        if i in (15, 33): continue       # gaps between the regiments
        u, v = i * 1.72 + random.gauss(0, .08), (j - (RK - 1) / 2) * 1.50 + random.gauss(0, .08); bend = BEND * u * u
        p = O + Vector((u * ca - (v + bend) * sa, u * sa + (v + bend) * ca, 0)); fb = i in (5, 30) and j == 2
        h = yaw + 2 * BEND * u; put(LIB["us"][8 if fb else random.choice((0, 2, 4, 5, 0, 2, 4, 5, 3, 6))], p, h + random.gauss(0, .13), random.uniform(1.30, 1.46))
        if fb: put(FL["us"], p + Vector((.28 * ca, .28 * sa, 3.75)), h + .9, 1.6)
# --- dead grass tufts, stones and split timber on the bank, none under the army or the rails
V2, F2 = [], []
for _ in range(9000):
    x, y = random.uniform(-.5, 48), random.uniform(-14, 60); u, v = uv(x, y)
    if (-2 < u and abs(v) < 5) or (abs(y - BY) < 2 and x < 9) or random.random() > .35 + .65 * (math.sin(x * .5) * math.sin(y * .43 + 1) > 0): continue
    z = land(x, y) - .04
    for k in range(7): an, h, le = random.uniform(0, 6.3), random.uniform(.15, .5), random.uniform(.05, .25); i0 = len(V2); px_, py_ = x + random.gauss(0, .12), y + random.gauss(0, .12); V2 += [(px_ - .018, py_, z), (px_ + .018, py_, z), (px_ + math.cos(an) * le, py_ + math.sin(an) * le, z + h)]; F2.append((i0, i0 + 1, i0 + 2))
mg = bpy.data.meshes.new("grass"); mg.from_pydata(V2, [], F2); mg.materials.append(mat("grass", (.17, .155, .12), 1)); S.collection.objects.link(bpy.data.objects.new("grass", mg))
for _ in range(0): x, y = random.uniform(0, 9), random.uniform(-9, 1 - 1); part("sph", (x, y - .5, land(x, y)), (random.uniform(.06, .3), random.uniform(.06, .25), random.uniform(.04, .15)), rock)
# --- light: cold light on the army, the fire from the left, nothing far away
def spot(loc, to, e, col, size, r):
    l = bpy.data.lights.new("l", "SPOT"); l.energy = e; l.color = col; l.spot_size = math.radians(size); l.spot_blend = 1; l.shadow_soft_size = r; o = bpy.data.objects.new("l", l); o.location = loc; o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); S.collection.objects.link(o)
spot((2, -24, 30), (17, 8, 0), 190000, (.95, .96, 1), 66, 1.5); spot((-34, -26, 24), (-14, 2, -2), 30000, (.85, .92, 1), 70, 1.5)
for loc, e in (((-4.5, BY - 1.2, 1.6), 5200), ((-2.2, BY - 1, -3), 3000), ((1.4, BY + 1.2, 2.6), 3200)):
    l = bpy.data.lights.new("f", "POINT"); l.energy = e; l.color = (1, .36, .07); l.shadow_soft_size = .8; o = bpy.data.objects.new("f", l); o.location = loc; S.collection.objects.link(o)
spot((-3, 1, 4.5), (14, 2, 0), 42000, (1, .36, .08), 80, .8)   # firelight on the men's backs
w = bpy.data.worlds.new("w"); S.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.5, .6, .8, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .035
for m in ARMY["us"][:1]:   # one strong colour: Union blue that reads on a phone
    for nd in m.node_tree.nodes:
        if nd.type == "VALTORGB": nd.color_ramp.elements[0].color = (.005, .014, .060, 1); nd.color_ramp.elements[1].color = (.012, .034, .155, 1)
S.render.engine = "CYCLES"; S.cycles.samples = spp; S.cycles.use_denoising = False; S.cycles.max_bounces = 4; S.render.film_transparent = True; S.view_settings.view_transform = "Standard"
S.render.resolution_x, S.render.resolution_y = 2560, 1440; S.render.resolution_percentage = pct; S.render.image_settings.color_mode = "RGBA"; S.render.filepath = out
bpy.context.view_layer.update(); P = lambda q: [round(v, 1) for v in (lambda c: (c.x * 1280, (1 - c.y) * 720, c.z))(wcv(S, co, Vector(q)))]
json.dump({"deckend": P((-5, BY, 0)), "deckback": P((-9.5, BY, 0)), "fallen": P((-2.9, BY, -4.6)), "hor": P((-400, 3000, -5.0)), "wat": P((-6, BY, -5.0)), "foot": P((-4, BY, -12)), "bank": P((2.6, BY, 0)), "head": P((9.5, 1, 1))}, open(out[:-4] + ".json", "w")); print(open(out[:-4] + ".json").read())
bpy.ops.render.render(write_still=True)
