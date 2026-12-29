#!/bin/bash
# Desk render queue (Battle 30): renders desk scenes (or a time range of one) one at a time, serialized with every other render on this
# machine through /tmp/render.lock; skips outputs that already exist with a .ok marker; safe to re-run after a restart.
# usage: bash tools/desk_rq_km.sh SCENE[:START-END] ...            drawn desk:  desk/scenes/SCENE   -> desk/renders/SCENE[_START-END].mp4
#        PLATES=1 bash tools/desk_rq_km.sh SCENE[:START-END] ...   3D desk:     desk/scenes_p/SCENE -> desk/renders_p/SCENE[_START-END].mp4
#        PLATES=1 first builds the scene with its plates (tools/desk_plates_build_km.sh) and renders it only when all of them are final;
#        a scene that is still waiting for a plate is skipped and named (run the command again later). DRAFT=1 renders it anyway.
cd /home/user/battle-maps/antietam
S=scenes; O=renders; [ -n "$PLATES" ] && { S=scenes_p; O=renders_p; }; mkdir -p desk/$O logs
for a in "$@"; do
  s=${a%%:*}; r=""; o=desk/$O/$s.mp4
  if [[ "$a" == *:* ]]; then rg=${a#*:}; r="--start ${rg%-*} --end ${rg#*-}"; o=desk/$O/${s}_${rg}.mp4; fi
  if [ -n "$PLATES" ]; then
    PD=${PLATES_DIR:-/home/user/kits/first-light/work_antietam/plates}; new=0; for p in $(python3 -c "import json;print(*json.load(open('desk/plates_plan.json'))['scenes'].get('$s',{}).get('plates',[]))"); do [ "$PD/$p.jpg" -nt "$o" ] && new=1; done      # a regraded plate = render the scene again
    if [ $new = 0 ] && [ -f "$o.ok" ] && [ "$o" -nt desk/$S/$s/index.html ] && [ "$o" -nt desk/scenes-src/$s.js ] && [ "$o" -nt desk/kit/plates.js ] && [ "$o" -nt desk/kit/desk.js ]; then echo "skip $o"; continue; fi
    MODE=on bash tools/desk_plates_build_km.sh $s > logs/desk_p_build_$s.log 2>&1
    grep -q "^PLATES: all final" logs/desk_p_build_$s.log || { echo "WAITING $s: $(grep -m1 -E 'PLATES MISSING|NOT FINAL|FAILED' logs/desk_p_build_$s.log)"; [ -n "$DRAFT" ] || continue; }
  fi
  [ -f "$o.ok" ] && [ "$o" -nt desk/$S/$s/index.html ] && { echo "skip $o"; continue; }
  echo "$(date -u +%H:%M:%S) render $a"; rm -f "$o.ok"; l=logs/desk_$s.log; [ -n "$PLATES" ] && l=logs/desk_p_$s.log
  flock /tmp/render.lock hyperframes render desk/$S/$s -o "$o" --workers ${WORKERS:-2} --quality looks $r > $l 2>&1 \
    && ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 "$o" > "$o.ok" && echo "$(date -u +%H:%M:%S) done $a frames $(cat $o.ok)" || echo "FAILED $a ($l)"
done
