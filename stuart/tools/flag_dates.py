"""Union flag by date (brief: the 34-star until 3 Jul 1863, the 35-star from 4 Jul 1863). The locked kit draws the red side's flag from
assets/media/gb_flag_1606.png (= the US 34-star in this film). For the scenes dated after 4 Jul 1863 this swaps the scene's own copy for the
35-star (unlinks the hard link first: the source file is never touched). Run after every build_scene.py of these scenes.
usage (from longstreet/): python3 tools/flag_dates.py [scene ...]   (default: every 1863-64 scene)"""
import os, shutil, sys
LATE = ["sub", "m2a", "m2b", "m2c", "m3a", "m3b", "m3c", "m3d", "end"]
for s in (sys.argv[1:] or LATE):
    for d in (f"scenes/{s}/assets/media",):
        f = f"{d}/gb_flag_1606.png"
        if not os.path.exists(f): print("missing", f); continue
        os.unlink(f); shutil.copyfile("assets/media/us35_flag.png", f); print(s, "-> US 35-star")
