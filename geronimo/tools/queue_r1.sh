#!/bin/bash
# full render queue 1 (local SwiftShader): waits for the pilot render, then every built scene not yet rendered.
cd /home/user/battle-maps/geronimo
while [ ! -f renders_full/c3.mp4 ] || pgrep -f "render_local.sh renders_full c2 c3" >/dev/null; do sleep 30; done
for s in c5 k1a k1b k1c k1d k2a k2b k2c k3a k3b k4a k4b k4c k4d k5a k5b k5c k5d; do
  [ -f renders_full/$s.mp4 ] && continue; bash tools/render_local.sh renders_full $s >> logs/queue_r1.log 2>&1; done
echo QUEUE1 DONE >> logs/queue_r1.log
