#!/bin/bash
# V1 opening chain (local; copy of tools/opening_chain_lb.sh for scene s1; the s1 render comes from the render queue):
# NOTE: the film has a 1.0 s lead-in before the first word; scene s1 starts at the paragraph (film 1.0 s), so the chain runs on s1_pad.mp4 (s1 with its first frame held 1.0 s: frame n = film frame n).
# dive assets -> dive frames (frames18) -> plate track -> PLQ re-render (>= SW-1.0) -> seam -> splice. usage: bash tools/opening_chain_km.sh [frames|rest]
set -e; cd /home/user/battle-maps/kingsmountain_test; export HYPERFRAMES_RENDER_DETACHED=1; export PATH=/root/hf0104/node_modules/.bin:$PATH
J=dive/films/kingsmountain_test.json
SW=$(python3 -c "import json;print(json.load(open('$J'))['sw'])"); N1=$(python3 -c "import json;print(round(json.load(open('$J'))['dur']*30))")
F0=$(python3 -c "print(round(($SW-1.0)*30))"); D=dive/frames_v2; O=renders_full; mkdir -p $D logs
if [ "${1:-frames}" = frames ]; then
  (cd dive && python3 tools/make_assets.py films/kingsmountain_test.json > ../logs/dive_assets.log 2>&1)
  (cd dive && VW=1280 VH=720 N0=0 N1=$N1 node tools/frames18.mjs . /home/user/battle-maps/kingsmountain_test/$D > ../logs/dive_frames2.log 2>&1); echo DIVE FRAMES DONE
else
  DIVE_SW=$SW python3 tools/plate_track_hc.py $D $O/s1_pad.mp4 0 dive/plate_track.json
  (cd dive && PLQ=/home/user/battle-maps/kingsmountain_test/dive/plate_track.json VW=1280 VH=720 N0=$F0 N1=$N1 node tools/frames18.mjs . /home/user/battle-maps/kingsmountain_test/$D > ../logs/dive_plq2.log 2>&1)
  rm -rf dive/seam && DIVE_SW=$SW python3 tools/opening_seam_hc.py $D $O/s1_pad.mp4 0 dive/seam
  DIVE_SW=$SW python3 tools/splice_opening.py $D dive/seam $O/s1_pad.mp4 $O/s1_open.mp4; echo OPENING DONE
fi
