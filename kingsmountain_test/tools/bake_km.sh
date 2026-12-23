#!/bin/bash
# Kings Mountain TEST basemaps (copy of tools/bake_lb.sh): relief + HD lift + land mask, one map at a time.
# Then: python3 kit/fetch_rivers.py <map>; python3 kit/river_lines.py; bash tools/make_w_all.sh <map> ...; python3 tools/draw_border_km.py kmwide;
# python3 tools/relief_km.py <map>; python3 tools/map_slots.py; python3 tools/places_md_km.py; python3 tools/maps_proof.py
cd /home/user/battle-maps/kingsmountain_test
bake() { n=$1; [ -f logs/$n.done ] && return; python3 tools/bake.py $n $2 $3 $4 $5 && LIFT=1 python3 tools/bake_hd.py $n \
  && cp assets/${n}_hd_lift.jpg assets/${n}_hd_lift_plain.jpg && python3 tools/make_land.py $n && touch logs/$n.done; }
mkdir -p assets/src logs
for m in "$@"; do
  case $m in
    kmwide)  bake kmwide 35.27 -81.62 11 2.0 ;;        # the Carolina border country
    km14)    bake km14 35.1415 -81.3818 14 2.0 ;;      # the battlefield country (dive landing)
    kmridge) bake kmridge 35.1415 -81.3818 16 2.0 && python3 tools/fetch_3dep_km.py kmridge ;;   # the battle ridge (terrain tiles end at z15: 3DEP DEM)
  esac
done
