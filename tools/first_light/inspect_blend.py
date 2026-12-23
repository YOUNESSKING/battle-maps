# Own inspection script: lists text blocks, drivers, libraries, scenes, packed data. Run with --disable-autoexec.
import bpy, sys, json
path = sys.argv[sys.argv.index('--')+1]
bpy.ops.wm.open_mainfile(filepath=path, load_ui=False, use_scripts=False)
print('FILE', path)
print('AUTOEXEC pref use_scripts_auto_execute =', bpy.context.preferences.filepaths.use_scripts_auto_execute)
print('TEXTS', [(t.name, t.use_module, len(t.as_string())) for t in bpy.data.texts])
for t in bpy.data.texts:
    s = t.as_string()
    print('--- text block', repr(t.name), 'first 300 chars:'); print(s[:300])
print('LIBRARIES', [(l.name, l.filepath) for l in bpy.data.libraries])
print('SCENES')
for s in bpy.data.scenes:
    c = s.cycles
    print('  ', repr(s.name), 'lib=', bool(s.library), 'engine', s.render.engine, 'frames', s.frame_start, s.frame_end, 'res', s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage,
          'samples', c.samples, 'adaptive', c.use_adaptive_sampling, c.adaptive_threshold, 'denoise', c.use_denoising, getattr(c,'denoiser',None), 'device', c.device,
          'mblur', s.render.use_motion_blur, 'objects', len(s.objects), 'compositor', s.use_nodes, 'view', s.view_settings.view_transform, s.view_settings.look)
# drivers
drv = []
def collect(idblock, kind):
    ad = getattr(idblock, 'animation_data', None)
    if ad:
        for fc in ad.drivers:
            d = fc.driver
            drv.append((kind, idblock.name, fc.data_path, d.type, d.expression, d.use_self, d.is_simple_expression, d.is_valid))
for coll, kind in [(bpy.data.objects,'object'),(bpy.data.materials,'material'),(bpy.data.scenes,'scene'),(bpy.data.worlds,'world'),(bpy.data.cameras,'camera'),(bpy.data.lights,'light'),(bpy.data.curves,'curve'),(bpy.data.meshes,'mesh')]:
    for b in coll:
        collect(b, kind)
        nt = getattr(b, 'node_tree', None)
        if nt: collect(nt, kind+'.node_tree')
for ng in bpy.data.node_groups: collect(ng, 'node_group')
print('DRIVERS total', len(drv))
from collections import Counter
print('  by type', Counter(d[3] for d in drv))
print('  simple-expression', Counter(d[6] for d in drv), 'valid', Counter(d[7] for d in drv))
exprs = Counter(__import__('re').sub(r'[0-9.]+','N',d[4]) for d in drv)
for e,n in exprs.most_common(12): print('   ', n, 'x', e)
print('  non-simple examples', [d for d in drv if not d[6]][:5])
# packed / external
ext = []
for coll in (bpy.data.images, bpy.data.fonts, bpy.data.sounds, bpy.data.movieclips, bpy.data.volumes, bpy.data.cache_files):
    for r in coll:
        fp = getattr(r, 'filepath', '')
        packed = bool(getattr(r, 'packed_file', None))
        if fp and fp != '<builtin>' and not packed: ext.append((type(r).__name__, r.name, fp))
print('EXTERNAL (unpacked) files', ext)
print('IMAGES', [(i.name, tuple(i.size), bool(i.packed_file)) for i in bpy.data.images])
print('FONTS', [(f.name, f.filepath, bool(f.packed_file)) for f in bpy.data.fonts])
print('SOUNDS', [(f.name, f.filepath, bool(f.packed_file)) for f in bpy.data.sounds])
print('NODE GROUPS', [n.name for n in bpy.data.node_groups])
print('HANDLERS', {k: len(getattr(bpy.app.handlers,k)) for k in ('frame_change_pre','frame_change_post','load_post','render_pre','depsgraph_update_post')})
# geometry nodes / python-ish modifiers
mods = Counter(m.type for o in bpy.data.objects for m in o.modifiers)
print('MODIFIERS', dict(mods))
print('OBJECT custom props w/ scripts?', [o.name for o in bpy.data.objects if any(isinstance(v,str) and ('import ' in v or 'exec' in v) for v in o.values())][:5])
