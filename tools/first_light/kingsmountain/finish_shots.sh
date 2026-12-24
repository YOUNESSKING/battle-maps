#!/bin/bash
# After the render queue (v9/chain.sh in the kit work folder) has the frames: grade + encode the three moving desk shots. Safe to run again; what is not ready is named.
cd "$(dirname "$0")/tools"; r=0
nice -n 15 python3 finish_desk_shot.py || r=1
for s in rise pullback; do
  if [ -f "${FIRST_LIGHT_WORK:-/home/user/kits/first-light/work_kingsmountain}/v9/chain.pid" ] && kill -0 "$(cat "${FIRST_LIGHT_WORK:-/home/user/kits/first-light/work_kingsmountain}/v9/chain.pid")" 2>/dev/null; then echo "$s: the queue is still running and finishes this shot by itself (out/shot*_$s.mp4)"; r=1; continue; fi
  nice -n 15 python3 render_move.py $s || r=1
done
exit $r
