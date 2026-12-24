"""Writes a copy of the desk plate driver (kingsmountain/desk/plate_tools/km_plate_aim.py, our own code) that runs battle_desk/blender_hook.py
just before the render when the environment variable KM_HOOK is set. usage: python3 battle_desk/make_block_driver.py OUT.py"""
import os, sys
K = os.path.dirname(os.path.abspath(__file__)); src = open(f"{K}/../../kingsmountain/desk/plate_tools/km_plate_aim.py").read()
a = "bpy.ops.render.render(scene=sc.name, write_still=True)"; assert src.count(a) == 1
hook = "if os.environ.get('KM_HOOK'): exec(compile(open(%r).read(), 'blender_hook.py', 'exec'))\n" % f"{K}/blender_hook.py"
i = src.index(a); j = src.rfind("\n", 0, i) + 1; ind = src[j:i]
open(sys.argv[1], "w").write(src[:j] + ind + hook + src[j:]); print("driver with the hook ->", sys.argv[1])
