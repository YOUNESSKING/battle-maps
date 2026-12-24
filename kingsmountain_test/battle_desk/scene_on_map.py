"""Kings Mountain test: a still of the film's own battle scene (the real engine: 2h boxes, the approved gun smoke, unchanged) played on the new painted map.
The scene copy gets ONE extra picture: the new map laid over the old battle art at its place (kmridge map px 960,470, 960 x 540). Nothing else is touched.
usage (from kingsmountain_test/): python3 battle_desk/scene_on_map.py s2 MAP.jpg OUTDIR t1,t2,...   (t in scene seconds) -> OUTDIR/*.png"""
import os, shutil, subprocess, sys
sc, mp, out, ts = sys.argv[1:5]; src = f"scenes_v5/{sc}"; dst = f"battle_desk/build/scene_{sc}"
shutil.rmtree(dst, ignore_errors=True); shutil.copytree(src, dst, symlinks=True); shutil.rmtree(f"{dst}/renders", ignore_errors=True); shutil.rmtree(f"{dst}/snapshots", ignore_errors=True)
from PIL import Image
Image.open(mp).convert("RGB").save(f"{dst}/assets/battle_map_new.jpg", quality=92)
h = open(f"{dst}/index.html").read(); a = '<img id="relief2" src="assets/relief_close.jpg" alt="" style="position:absolute;left:0;top:0;width:2880px;height:1620px;opacity:0" />'; assert a in h
h = h.replace(a, a + '\n          <img id="newmap" src="assets/battle_map_new.jpg" alt="" style="position:absolute;left:960px;top:470px;width:960px;height:540px" />')
open(f"{dst}/index.html", "w").write(h); os.makedirs(out, exist_ok=True)
subprocess.run(["hyperframes", "snapshot", dst, "-o", out, "--no-end", "--at", ts], check=True, timeout=1500); print(sorted(os.listdir(out)))
