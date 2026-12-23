"""V9 opening pictures for Kings Mountain: the dive from the globe (build/v9_dive1.mp4), the one camera move into the kit desk shot
(build/v9_move2.mp4) and the dive onto the battle (build/v9_dive2a.mp4). The work is done by the reusable block
tools/first_light/opening_v9/opening_v9.py with this film's spec tools/first_light/opening_v9/kingsmountain.json (STYLE_LOCK 2i).
Needs build/v9_atlas_uv.json: in the kit work folder, `bash render_hero.sh atlas <the render's options> --check --dump-uv <path>`.
usage (from kingsmountain_test/): python3 tools/make_open_v9_km.py"""
import subprocess, sys, os
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools", "first_light", "opening_v9")
sys.exit(subprocess.run([sys.executable, os.path.join(B, "opening_v9.py"), "pictures", os.path.join(B, "kingsmountain.json")]).returncode)
