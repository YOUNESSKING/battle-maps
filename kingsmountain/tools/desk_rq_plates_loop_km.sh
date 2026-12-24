#!/bin/bash
# Renders the plate-mode desk scenes as their final 3D desk plates arrive: every 15 min it runs the plate queue for every scene that has
# no finished plate render yet (the queue itself skips a scene still waiting for a plate). Stops when all are rendered. d0 is left out:
# its first 17 s wait for the locked opening block.
cd /home/user/battle-maps/kingsmountain
ALL="q4 r1 r2 s8a f1 f2 r3 p1 p2 c1 m2 s8b c2 m1"
while :; do
  todo=""; for s in $ALL; do [ -f desk/renders_p/$s.mp4.ok ] || todo="$todo $s"; done
  [ -z "$todo" ] && { echo "$(date -u +%H:%M) all plate scenes rendered"; break; }
  echo "$(date -u +%H:%M) try:$todo"; PLATES=1 bash tools/desk_rq_km.sh $todo
  sleep 900
done
