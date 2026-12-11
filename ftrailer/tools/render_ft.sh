#!/bin/bash
# local SwiftShader renders for the test (same as stuart/tools/render_local.sh), detached-safe
cd /home/user/battle-maps/ftrailer; OUT=/home/user/battle-maps/ftrailer/renders
(cd scenes/m3b && hyperframes render . -o $OUT/m3b.mp4 --workers 2 --quality looks > ../../logs/r_m3b.log 2>&1); echo "m3b $?" >> logs/render.status
(cd scenes/m3c && hyperframes render . -o $OUT/m3c.mp4 --workers 2 --quality looks --end 24.0 > ../../logs/r_m3c.log 2>&1); echo "m3c $?" >> logs/render.status
(cd scenes/m3d && hyperframes render . -o $OUT/m3d.mp4 --workers 2 --quality looks > ../../logs/r_m3d.log 2>&1); echo "m3d $?" >> logs/render.status
touch logs/render.done
