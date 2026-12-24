# Kings Mountain test, "the battle on the desk". Our own Blender code, run inside the desk plate driver just before it renders
# (make_block_driver.py inserts the call). It reads the JSON named by the environment variable KM_HOOK and can
#   - stand small painted WOODEN BLOCKS on the print ("blocks": [{u, v, w, h, z, face, side, rot, tip}]: centre in print fractions,
#     size in print px of the 5760 px sheet, height in the same px, a PNG for the top face, a side colour, a turn in degrees; a fallen unit = a low block, turned),
#   - list the set's lights ("list_lights": true) and tighten or dim them ("lights": {name: {"energy": k, "spot": k, "size": k}}).
# Nothing here comes from the kit; no kit file is written.
import bpy, json, math, os
from mathutils import Vector as _V, Matrix as _M
_J = json.load(open(os.environ['KM_HOOK']))
if _J.get('list_lights'):
    for o in sc.objects:
        if o.type == 'LIGHT':
            d = o.data; print('PLATE light %r type %s energy %.1f color %s size %s spot %s loc %s hide %s' % (o.name, d.type, d.energy, tuple(round(c, 2) for c in d.color), getattr(d, 'size', None) if d.type == 'AREA' else getattr(d, 'shadow_soft_size', None), getattr(d, 'spot_size', None), tuple(round(v, 2) for v in o.matrix_world.translation), o.hide_render))
    w = sc.world
    if w and w.node_tree:
        for n in w.node_tree.nodes: print('PLATE world node', n.type, [(i.name, tuple(i.default_value) if hasattr(i.default_value, '__len__') else i.default_value) for i in n.inputs if hasattr(i, 'default_value')][:4])
for name, ch in _J.get('lights', {}).items():
    for o in sc.objects:
        if o.type == 'LIGHT' and (o.name == name or (name.endswith('*') and o.name.startswith(name[:-1]))):
            d = o.data
            if 'energy' in ch: d.energy *= ch['energy']
            if 'spot' in ch and d.type == 'SPOT': d.spot_size *= ch['spot']
            if 'blend' in ch and d.type == 'SPOT': d.spot_blend = ch['blend']
            if 'size' in ch and d.type == 'AREA': d.size *= ch['size']; d.size_y *= ch['size'] if d.shape in ('RECTANGLE', 'ELLIPSE') else 1
            if 'aim_uv' in ch:
                t = on_print(*ch['aim_uv']); o.rotation_euler = (t - o.matrix_world.translation).to_track_quat('-Z', 'Y').to_euler()
            print('PLATE light changed', o.name, ch)
if _J.get('spot'):                                         # our own lamp: a soft spot from above the desk, aimed at a place of the print
    s = _J['spot']; ld = bpy.data.lights.new('Our lamp', 'SPOT'); ld.energy = s.get('energy', 3000); ld.color = s.get('color', (1.0, .78, .5)); ld.spot_size = math.radians(s.get('cone', 30)); ld.spot_blend = s.get('blend', .6); ld.shadow_soft_size = s.get('soft', .6)
    lo = bpy.data.objects.new('Our lamp', ld); sc.collection.objects.link(lo); t = on_print(*s['aim_uv']); lo.location = t + _V(s.get('from', (-6, -4, 14))); lo.rotation_euler = (t - lo.location).to_track_quat('-Z', 'Y').to_euler()
_px = (on_print(1, .5) - on_print(0, .5)).length / 5760.0  # world units per print px
_ux = (on_print(1, .5) - on_print(0, .5)).normalized(); _uy = (on_print(.5, 1) - on_print(.5, 0)).normalized(); _uz = _ux.cross(_uy); _uz = _uz if _uz.z > 0 else -_uz
_imgs = {}
def _mat(name, face=None, col=(.5, .1, .1), rough=.55):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough
    if face:
        if face not in _imgs: _imgs[face] = bpy.data.images.load(face)
        t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = _imgs[face]; t.extension = 'EXTEND'; m.node_tree.links.new(t.outputs['Color'], b.inputs['Base Color'])
    else: b.inputs['Base Color'].default_value = (*[c ** 2.2 for c in col], 1)
    return m
for n, B in enumerate(_J.get('blocks', [])):
    c = on_print(B['u'], B['v']); w, h, z = B['w'] * _px, B['h'] * _px, B.get('z', 40) * _px; a = math.radians(B.get('rot', 0))
    ex = (_ux * math.cos(a) + _uy * math.sin(a)) * (w / 2); ey = (-_ux * math.sin(a) + _uy * math.cos(a)) * (h / 2)
    c0 = c + _uz * (0.004 + z / 2); ez = _uz * (z / 2); P8 = [c0 + sx * ex + sy * ey + sz * ez for sz in (-1, 1) for sy in (-1, 1) for sx in (-1, 1)]
    # vertices: index = sx + 2 sy + 4 sz (bits: 0 = -1, 1 = +1); top face = sz +1: 4,5,7,6 ; "sy -1" side = the face turned to the top of the print
    F = [(4, 5, 7, 6), (0, 2, 3, 1), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
    me = bpy.data.meshes.new('Our block %d' % n); me.from_pydata(P8, [], F); lay = me.uv_layers.new(name='UVMap')
    faceuv = [(0, 1), (1, 1), (1, 0), (0, 0)]
    for pl in me.polygons:
        for k, li in enumerate(pl.loop_indices): lay.data[li].uv = faceuv[k] if pl.index in (0, 3) else (.5, .5)
    me.materials.append(_mat('Our block face %d' % n, face=B['face'])); me.materials.append(_mat('Our block side %d' % n, col=B.get('side', (.5, .1, .1)), rough=.6))
    for pl in me.polygons: pl.material_index = 0 if pl.index == 0 else 1
    o = bpy.data.objects.new('Our block %d' % n, me); sc.collection.objects.link(o)
    bv = o.modifiers.new('bevel', 'BEVEL'); bv.width = min(w, h, z) * .06; bv.segments = 2
print('PLATE hook: %d blocks' % len(_J.get('blocks', [])))
