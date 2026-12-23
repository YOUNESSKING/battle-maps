#!/bin/bash
# Hancock #26 basemaps: relief + HD lift + land mask (Style W inputs), one map at a time (copy of stuart/tools/bake_st.sh).
# Only gburg + wburg are NEW bakes; gwide / gettys (Custer #23) and penwide / east (Stuart #25) are REUSED (copied, never re-baked here).
# Then: python3 kit/fetch_rivers.py <map> (NHD; or kit/fetch_rivers_tiger.py), python3 kit/fetch_areas.py <map>, python3 kit/river_lines.py,
# bash tools/make_w_all.sh <map> ..., python3 tools/map_slots.py, python3 tools/maps_proof.py
cd /home/user/battle-maps/hancock
bake() { n=$1; [ -f logs/$n.done ] && return; python3 tools/bake.py $n $2 $3 $4 $5 && LIFT=1 python3 tools/bake_hd.py $n \
  && cp assets/${n}_hd_lift.jpg assets/${n}_hd_lift_plain.jpg && python3 tools/make_land.py $n && touch logs/$n.done; }
mkdir -p assets/src logs
for m in "$@"; do
  case $m in
    gburg) bake gburg 39.809 -77.238 15 2.0 ;;    # Gettysburg field close: the town (top) .. Cemetery Hill / Culp's Hill .. Cemetery + Seminary Ridges .. the Round Tops (bottom)
    wburg) bake wburg 37.262 -76.675 14 2.0 ;;    # Williamsburg 5 May 1862: the town, Fort Magruder + the redoubt line, Cub Dam Creek (NE), Queens / College Creeks
  esac
done
