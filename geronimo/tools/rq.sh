#!/bin/bash
# render queue (serialized with flock): bash tools/rq.sh OUTDIR scene ...   (detached via setsid by the caller)
cd /home/user/battle-maps/geronimo; OUT=$1; shift
exec 9>logs/render.lock; flock 9
for s in "$@"; do
  if [ "$s" = "OPENING" ]; then bash tools/opening_chain_ge.sh > logs/opening_chain_r2.log 2>&1; continue; fi
  bash tools/render_local.sh $OUT $s >> logs/rq.log 2>&1; done
echo "RQ DONE $*" >> logs/rq.log
