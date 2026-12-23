#!/bin/bash
# Desk render queue (Battle 30): renders desk scenes (or a time range of one) one at a time, serialized with every other render on this
# machine through /tmp/render.lock; skips outputs that already exist with a .ok marker; safe to re-run after a restart.
# usage: bash tools/desk_rq_km.sh SCENE[:START-END] ...     -> desk/renders/SCENE[_START-END].mp4
cd /home/user/battle-maps/kingsmountain
for a in "$@"; do
  s=${a%%:*}; r=""; o=desk/renders/$s.mp4
  if [[ "$a" == *:* ]]; then rg=${a#*:}; r="--start ${rg%-*} --end ${rg#*-}"; o=desk/renders/${s}_${rg}.mp4; fi
  [ -f "$o.ok" ] && [ "$o" -nt desk/scenes/$s/index.html ] && { echo "skip $o"; continue; }
  echo "$(date -u +%H:%M:%S) render $a"; rm -f "$o.ok"
  flock /tmp/render.lock hyperframes render desk/scenes/$s -o "$o" --workers 2 --quality looks $r > logs/desk_$s.log 2>&1 \
    && ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 "$o" > "$o.ok" && echo "$(date -u +%H:%M:%S) done $a frames $(cat $o.ok)" || echo "FAILED $a (logs/desk_$s.log)"
done
