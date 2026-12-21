#!/bin/bash
# full r2 build: hook-a, then the opening seam + splice (fix agent item 18), then the other 17 changed scenes
cd /home/user/battle-maps/buford
bash tools/render_local.sh renders_full hook-a
rm -rf dive/seam && DIVE_SW=6.6 python3 tools/opening_seam_hc.py dive/frames_v2 renders_full/hook-a.mp4 0 dive/seam && \
DIVE_SW=6.6 python3 tools/splice_opening.py dive/frames_v2 dive/seam renders_full/hook-a.mp4 renders_full/hook-a_open.mp4 && echo "done opening splice"
bash tools/render_local.sh renders_full hook-b hook-c hook-d m1c m1d sub m2a m2b m2e m3a m3c m3d m3e m3f m3g e1 end
echo "QUEUE R3 DONE"
