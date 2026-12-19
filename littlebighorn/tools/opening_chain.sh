#!/bin/bash
# Opening chain (local): hook-a render -> dive frames (frames18) -> plate track -> PLQ re-render (>= SW-1.0) -> seam -> splice. SW from the dive json.
set -e; cd /home/user/battle-maps/littlebighorn; export HYPERFRAMES_RENDER_DETACHED=1
SW=$(python3 -c "import json;print(json.load(open('dive/films/hancock.json'))['sw'])"); N1=$(python3 -c "import json;print(round(json.load(open('dive/films/hancock.json'))['dur']*30))")
F0=$(python3 -c "print(round(($SW-1.0)*30))"); D=dive/frames_v2; T=../research/style_tests/stylew_borrow/tools; O=renders_full
(cd dive && VW=1280 VH=720 N0=0 N1=$N1 node tools/frames18.mjs . /home/user/battle-maps/littlebighorn/$D > ../logs/dive_frames2.log 2>&1)
bash tools/render_local.sh $O hook-a
DIVE_SW=$SW python3 tools/plate_track_hc.py $D $O/hook-a.mp4 0 dive/plate_track.json
(cd dive && PLQ=/home/user/battle-maps/littlebighorn/dive/plate_track.json VW=1280 VH=720 N0=$F0 N1=$N1 node tools/frames18.mjs . /home/user/battle-maps/littlebighorn/$D > ../logs/dive_plq2.log 2>&1)
rm -rf dive/seam && DIVE_SW=$SW python3 tools/opening_seam_hc.py $D $O/hook-a.mp4 0 dive/seam
DIVE_SW=$SW python3 tools/splice_opening.py $D dive/seam $O/hook-a.mp4 $O/hook-a_open.mp4
echo OPENING DONE
