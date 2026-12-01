#!/bin/bash
# Longstreet basemaps: relief + HD lift + land mask (Style W inputs), one map at a time (copy of marion/tools/bake_marion.sh).
cd /home/user/battle-maps/longstreet
bake() { n=$1; [ -f logs/$n.done ] && return; python3 tools/bake.py $n $2 $3 $4 $5 && LIFT=1 python3 tools/bake_hd.py $n \
  && cp assets/${n}_hd_lift.jpg assets/${n}_hd_lift_plain.jpg && python3 tools/make_land.py $n && touch logs/$n.done; }
mkdir -p assets/src logs
for m in "$@"; do
  case $m in
    nva)        bake nva 38.925 -77.372 10 2.0 ;;          # Northern Virginia wide: Washington, Manassas, Thoroughfare Gap, Fredericksburg, the Wilderness, Gordonsville
    manassas)   bake manassas 38.808 -77.585 13 2.0 ;;   # Second Manassas: Thoroughfare Gap .. Centreville (the dive landing, 8x inside nva)
    fredsburg)  bake fredsburg 38.300 -77.465 14 2.0 ;;  # Fredericksburg: Marye's Heights, the town, the Rappahannock crossings
    wilderness) bake wilderness 38.295 -77.735 14 2.0 ;; # the Wilderness: Plank Road, Tapp field, the unfinished railroad, Brock Road
    chicka)     bake chicka 34.905 -85.235 13 2.0 ;;     # Chickamauga: Brotherton, Dyer field, Snodgrass Hill, McFarland's / Rossville Gap
    southeast)  bake southeast 35.6 -81.6 8 2.0 ;;       # the rail journey Virginia -> the Carolinas -> Atlanta -> north Georgia
  esac
done
