# Own render script. Opens the kit .blend with scripts disabled, renders chosen frames of one scene on CPU.
import bpy, sys, time, argparse, json, os
ap = argparse.ArgumentParser()
ap.add_argument('--blend'); ap.add_argument('--index', type=int); ap.add_argument('--frames', default='38')
ap.add_argument('--res', default='1280x720'); ap.add_argument('--samples', type=int, default=48)
ap.add_argument('--sensor', type=float, default=0.0, help='sensor_height override (36 = kit portrait framing)')
ap.add_argument('--blur', type=int, default=1); ap.add_argument('--out'); ap.add_argument('--tag', default='')
ap.add_argument('--threshold', type=float, default=-1); ap.add_argument('--volumes', type=int, default=1)
ap.add_argument('--persistent', type=int, default=0)
ap.add_argument('--hide', default='', help='comma list of object-name prefixes to hide')
q = ap.parse_args(sys.argv[sys.argv.index('--')+1:])
bpy.ops.wm.open_mainfile(filepath=q.blend, load_ui=False, use_scripts=False)
sc = next(s for s in bpy.data.scenes if s.get('Index') == q.index)
bpy.context.window.scene = sc
w, h = map(int, q.res.split('x'))
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100
sc.cycles.device = 'CPU'; sc.cycles.samples = q.samples
if q.threshold >= 0: sc.cycles.adaptive_threshold = q.threshold
sc.render.use_motion_blur = bool(q.blur)
sc.render.use_persistent_data = bool(q.persistent)
sc.render.threads_mode = 'AUTO'
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGB'; sc.render.image_settings.color_depth = '8'
sc.render.use_compositing = True; sc.render.use_sequencer = False
cam = sc.camera.data
if q.sensor > 0: cam.sensor_height = q.sensor
if not q.volumes:
    for o in sc.objects:
        if o.name.startswith('Air volume'): o.hide_render = True
for pre in [x for x in q.hide.split(',') if x]:
    for o in list(sc.objects):
        if o.name.startswith(pre):
            print('HIDDEN', o.name)
            for c in list(o.users_collection): c.objects.unlink(o)
print('SETUP', sc.name, 'engine', sc.render.engine, 'res', w, h, 'samples', sc.cycles.samples, 'adaptive', sc.cycles.adaptive_threshold,
      'denoiser', sc.cycles.denoiser, 'sensor_fit', cam.sensor_fit, cam.sensor_height, 'threads', sc.render.threads, flush=True)
res = []
for f in [int(x) for x in q.frames.split(',')]:
    sc.frame_set(f)
    out = os.path.join(q.out, f'{q.tag}_f{f:04d}_{w}x{h}_s{q.samples}.png')
    sc.render.filepath = out
    t = time.monotonic(); c0 = sum(os.times()[:2])
    bpy.ops.render.render(scene=sc.name, write_still=True)
    dt = time.monotonic() - t; cpu = sum(os.times()[:2]) - c0
    res.append((f, round(dt, 1), out))
    print('TIMING', f, '%.1f s wall' % dt, '%.1f cpu-s' % cpu, '(%.2f cores used; idle 4-core estimate %.1f s)' % (cpu/dt, cpu/3.8), out, flush=True)
import resource
print('PEAK_RSS_MB', round(resource.getrusage(resource.RUSAGE_SELF).ru_maxrss/1024))
print('RESULT', json.dumps(res))
