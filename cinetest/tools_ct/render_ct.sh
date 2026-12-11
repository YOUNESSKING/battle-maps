#!/bin/bash
# local SwiftShader render (as stuart/tools/render_local.sh): bash tools_ct/render_ct.sh scene ...  -> renders/<scene>.mp4
cd /home/user/battle-maps/cinetest; mkdir -p renders logs
for s in "$@"; do t0=$(date +%s); (cd scenes/$s && hyperframes render . -o /home/user/battle-maps/cinetest/renders/$s.mp4 --workers 2 --quality looks > /home/user/battle-maps/cinetest/logs/render_$s.log 2>&1); echo "done $s rc=$? $(( $(date +%s) - t0 )) s" >> logs/render.log; done
echo ALLDONE >> logs/render.log
