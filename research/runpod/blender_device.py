#!/usr/bin/env python3
"""Pod copies of our Blender drivers with a device switch. usage: blender_device.py DRIVER.py ... OUTDIR
In the COPY the line that puts Cycles on the CPU obeys the environment variable DEV: CPU (default) | OPTIX | CUDA. The originals are never touched (their frame folders hash them).
km_shot.py: its own `sc.cycles.device = 'CPU'` line. km_move.py: right before the samples are set (it runs km_plate_aim.py, which sets the CPU; give that file through PLATE_DRIVER)."""
import os, sys
FN = '''
def _device(sc):
    import bpy, os
    d = os.environ.get('DEV', 'CPU')
    if d == 'CPU': sc.cycles.device = 'CPU'; return
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = d; p.get_devices()
    for x in p.devices: x.use = (x.type == d)
    assert any(x.use for x in p.devices), 'no %s device' % d
    sc.cycles.device = 'GPU'; print('PLATE DEVICE', d, [x.name for x in p.devices if x.use], flush=True)
'''
SPOT = {"km_shot.py": ("sc.cycles.device = 'CPU';", "_device(sc);"), "km_move.py": ("sc.cycles.samples = m.shot_samples;", "_device(sc); sc.cycles.samples = m.shot_samples;")}
*src, out = sys.argv[1:]; os.makedirs(out, exist_ok=True)
for f in src:
    n = os.path.basename(f); s = open(f).read()
    if n in SPOT:
        old, new = SPOT[n]; assert s.count(old) == 1, f"{n}: the device line is not where it was"; s = s.replace(old, new); L = s.split("\n"); i = next(k for k, l in enumerate(L) if l.startswith("import ")); s = "\n".join(L[:i + 1]) + "\n" + FN + "\n".join(L[i + 1:])
    assert os.path.abspath(f) != os.path.abspath(f"{out}/{n}"); open(f"{out}/{n}", "w").write(s); print(n, "with DEV switch" if n in SPOT else "copied")
