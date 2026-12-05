"""US flag by date (brief: the 34-star until 3 Jul 1863, the 35-star from 4 Jul 1863 (1864-65), the 37-star in 1876). The locked kit draws the
BLUE side's flag (nation "us") from assets/media/us_flag_13star.png (= the US 34-star in this film) and the red side's ("gb") from
gb_flag_1606.png (= the Confederate battle flag). For later scenes this swaps the scene's own copy (unlinks the hard link first: the source
file is never touched). Run after every build_scene.py of these scenes.
usage (from custer/): python3 tools/flag_dates.py [scene ...]   (default: every 1864-76 scene)"""
import os, shutil, sys
LATE = ["sub", "m2a", "m2b", "m2b2", "m2c", "m3a", "m3b", "m3c", "end-a"]
F37 = {"end", "end-b"}
for s in (sys.argv[1:] or LATE + sorted(F37)):
    f = f"scenes/{s}/assets/media/us_flag_13star.png"
    if not os.path.exists(f): print("missing", f); continue
    src = "assets/media/us37_flag.png" if s in F37 else "assets/media/us35_flag.png"
    os.unlink(f); shutil.copyfile(src, f); print(s, "->", src)
