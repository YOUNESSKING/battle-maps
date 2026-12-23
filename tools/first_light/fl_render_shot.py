# Own Blender driver (not from the kit). Renders ONE studio shot that `film.py editable NAME` built (folder with job.json + Scene.blend)
# in any frame size and frame rate, keeping the kit's rule that the contact lands on the spec's `land` frame.
#   blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P fl_render_shot.py -- --shot ".../take-XXXX/02-atlas" --out DIR
#       [--fps 30] [--res 1280x720] [--samples 8] [--blur 1] [--sensor 36] [--hide "Westward,..."] [--range A-B] [--step 1]
# Output frames f_0000.png ... are numbered at --fps from the START OF THE SHOT (not of the film). Existing complete PNGs are skipped (resume).
# Time map = the kit's source_time(): shot start -> contact and contact -> shot end are two straight pieces; frames are set with a sub-frame.
import bpy, sys, os, json, math, time, argparse
ap = argparse.ArgumentParser()
ap.add_argument('--shot'); ap.add_argument('--out'); ap.add_argument('--fps', type=float, default=30.0)
ap.add_argument('--res', default='1280x720'); ap.add_argument('--samples', type=int, default=8); ap.add_argument('--blur', type=int, default=1)
ap.add_argument('--sensor', type=float, default=36.0, help='camera sensor height; 36 = the kit framing (portrait gate in the middle of a wide frame), smaller = closer')
ap.add_argument('--hide', default=''); ap.add_argument('--range', default=''); ap.add_argument('--step', type=int, default=1)
ap.add_argument('--list', action='store_true', help='print the frame plan and stop')
q = ap.parse_args(sys.argv[sys.argv.index('--') + 1:])
job = json.load(open(os.path.join(q.shot, 'job.json'))); shot = job['shot']
a, m, b = shot['first'], shot['land'], shot['stop'] - 1          # output frames at the kit's 24 fps (film clock)
x, k, y = shot['source']                                         # source clock: in, contact, out
def source_time(f24):
    f24 = min(max(f24, a), b)
    return x + (f24 - a) * (k - x) / (m - a) if f24 <= m else k + (f24 - m) * (y - k) / (b - m)
n_out = int(math.floor((b - a) / 24.0 * q.fps)) + 1
land_out = (m - a) / 24.0 * q.fps
print('PLAN shot %s: %d frames at %g fps (%.2f s); contact at output frame %.1f (%.3f s into the shot); source %s' % (shot['t'], n_out, q.fps, n_out / q.fps, land_out, land_out / q.fps, shot['source']), flush=True)
if q.list: sys.exit(0)
bpy.ops.wm.open_mainfile(filepath=os.path.join(q.shot, 'Scene.blend'), load_ui=False, use_scripts=False)
sc = next(s for s in bpy.data.scenes if s.get('Index') == shot['rig']); bpy.context.window.scene = sc
w, h = map(int, q.res.split('x'))
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100
sc.cycles.device = 'CPU'; sc.cycles.samples = q.samples; sc.render.use_motion_blur = bool(q.blur); sc.render.use_persistent_data = True
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGB'; sc.render.image_settings.color_depth = '8'
sc.render.use_compositing = True; sc.render.use_sequencer = False
sc.camera.data.sensor_height = q.sensor
for pre in [p for p in q.hide.split(',') if p]:
    for o in list(sc.objects):
        if o.name.startswith(pre):
            for c in list(o.users_collection): c.objects.unlink(o)      # unlink: the kit animates hide_render, so a plain hide is overridden
lo, hi = (map(int, q.range.split('-')) if q.range else (0, n_out - 1))
os.makedirs(q.out, exist_ok=True)
for n in range(lo, min(hi, n_out - 1) + 1, q.step):
    dest = os.path.join(q.out, 'f_%04d.png' % n)
    if os.path.exists(dest) and os.path.getsize(dest) > 10000: continue
    st = source_time(a + n * 24.0 / q.fps)
    sc.frame_set(int(math.floor(st)), subframe=st - math.floor(st))
    sc.render.filepath = dest + '.part.png'
    t = time.monotonic(); bpy.ops.render.render(scene=sc.name, write_still=True); os.replace(dest + '.part.png', dest)
    print('FRAME %d/%d source %.2f  %.1f s' % (n, n_out - 1, st, time.monotonic() - t), flush=True)
print('DONE', q.out)
