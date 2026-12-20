#!/bin/bash
# Stuart #25 basemaps: relief + HD lift + land mask (Style W inputs), one map at a time (copy of wayne/tools/bake_wy.sh).
# Then: python3 kit/fetch_rivers.py <map> (NHD; or kit/fetch_rivers_tiger.py), python3 kit/fetch_areas.py <map>, python3 kit/river_lines.py,
# bash tools/make_w_all.sh <map> ..., python3 tools/map_slots.py, python3 tools/maps_proof.py
cd /home/user/battle-maps/hancock
bake() { n=$1; [ -f logs/$n.done ] && return; python3 tools/bake.py $n $2 $3 $4 $5 && LIFT=1 python3 tools/bake_hd.py $n \
  && cp assets/${n}_hd_lift.jpg assets/${n}_hd_lift_plain.jpg && python3 tools/make_land.py $n && touch logs/$n.done; }
mkdir -p assets/src logs
for m in "$@"; do
  case $m in
    penwide) bake penwide 37.51 -77.22 11 2.0 ;;   # the Peninsula wide (the dive start; centred so the rich box sits mid-frame): Hanover CH .. Richmond .. White House .. Williamsburg .. Yorktown (Fort Monroe off the SE edge)
    rich)    bake rich 37.565 -77.36 14 2.0 ;;     # Richmond close (the dive landing, 8x inside penwide): the city, the Chickahominy, Mechanicsville, Seven Pines
    ride)    bake ride 37.565 -77.21 12 2.0 ;;     # the Ride around McClellan + Yellow Tavern: Ashland/Hanover CH .. Old Church .. Tunstall's .. White House .. Forge Bridge
    chanc)   bake chanc 38.318 -77.63 14 2.0 ;;    # Chancellorsville 3 May 1863: Wilderness Church .. Hazel Grove .. Fairview .. Chancellorsville .. Zoan Church
    brandy)  bake brandy 38.50 -77.87 13 2.0 ;;    # Brandy Station 9 Jun 1863: Beverly's + Kelly's Fords, St. James Church, Fleetwood Hill, Stevensburg, Culpeper
    east)    bake east 38.75 -77.40 8 2.0 ;;       # overview VA-MD-PA 1862-64: Richmond .. Fredericksburg .. Washington .. Gettysburg .. Harrisburg
  esac
done
