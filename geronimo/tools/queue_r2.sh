#!/bin/bash
cd /home/user/battle-maps/geronimo
while ! grep -q "QUEUE1 DONE" logs/queue_r1.log 2>/dev/null; do sleep 60; done
for s in k6a k6b k6c k6d k7a k7b k7c k7d k8a k8b k8c p1; do
  [ -f renders_full/$s.mp4 ] && continue; bash tools/render_local.sh renders_full $s >> logs/queue_r2.log 2>&1; done
echo QUEUE2 DONE >> logs/queue_r2.log
