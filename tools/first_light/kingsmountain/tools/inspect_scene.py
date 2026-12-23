# Own inspection script (not from the kit): lists the objects of a built Scene.blend with their animation ranges.
import bpy, sys
blend = sys.argv[sys.argv.index('--') + 1]
bpy.ops.wm.open_mainfile(filepath=blend, load_ui=False, use_scripts=False)
for sc in bpy.data.scenes:
    print('SCENE', sc.name, sc.frame_start, sc.frame_end, 'fps', sc.render.fps, 'shutter', sc.render.motion_blur_shutter, 'denoise', sc.cycles.use_denoising, sc.cycles.denoiser,
          'adaptive', sc.cycles.use_adaptive_sampling, sc.cycles.adaptive_threshold, 'cam', sc.camera.name, dict(sc.camera.items()))
    for o in sc.objects:
        ad = o.animation_data; rng = ''
        if ad and ad.action:
            fr = [k.co.x for fc in ad.action.fcurves for k in fc.keyframe_points]
            rng = 'keys %g..%g on %s' % (min(fr), max(fr), sorted({fc.data_path for fc in ad.action.fcurves}))
        extra = ''
        if o.type == 'FONT': extra = 'BODY=%r size=%.3f scale=%s' % (o.data.body, o.data.size, tuple(round(v, 3) for v in o.scale))
        print(' ', o.type, repr(o.name), 'parent=%r' % (o.parent.name if o.parent else None), 'loc', tuple(round(v, 3) for v in o.location), rng, extra)
