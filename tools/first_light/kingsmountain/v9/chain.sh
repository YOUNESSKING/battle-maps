#!/bin/bash
# V9 kit renders for Battle 30, one after the other, all resumable. Start / resume after a restart (one copy only: it holds a lock):
#   setsid nohup bash /home/user/kits/first-light/work_kingsmountain/v9/chain.sh >> /home/user/kits/first-light/work_kingsmountain/v9/chain.log 2>&1 < /dev/null &
# If memory runs out the kernel takes THESE renders first (oom_score_adj), never a scene render: they start again by themselves.
V=/home/user/kits/first-light/work_kingsmountain/v9; T=/home/user/battle-maps/tools/first_light/kingsmountain/tools; O=/home/user/kits/first-light/work_kingsmountain/out
exec 9> $V/chain.lock; flock -n 9 || { echo "chain already running"; exit 0; }
echo 1000 > /proc/self/oom_score_adj; echo $$ > $V/chain.pid
say(){ echo "[$(date -u +%FT%TZ)] $*"; }
room(){ until [ $(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo) -gt 3800 ]; do sleep 30; done; }
job(){ n=$1; shift; for i in $(seq 1 40); do room; say "$n: try $i"; "$@" 9>&- && { say "$n: finished"; return; }; say "$n: stopped, again in 60 s"; sleep 60; done; say "$n: GIVEN UP after 40 tries"; }
say "start pid $$"
job orbit-proofs bash $V/orbit.sh --frames 30,68,157
job orbit bash $V/orbit.sh
job atlas bash $V/atlas.sh
job rise nice -n 15 python3 $T/render_move.py rise
job pullback nice -n 15 python3 $T/render_move.py pullback
say "chain ended"
