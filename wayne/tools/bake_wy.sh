#!/bin/bash
# Wayne basemaps: relief + HD lift + land mask (Style W inputs), one map at a time (copy of custer/tools/bake_cu.sh).
cd /home/user/battle-maps/wayne
bake() { n=$1; [ -f logs/$n.done ] && return; python3 tools/bake.py $n $2 $3 $4 $5 && LIFT=1 python3 tools/bake_hd.py $n \
  && cp assets/${n}_hd_lift.jpg assets/${n}_hd_lift_plain.jpg && python3 tools/make_land.py $n && touch logs/$n.done; }
mkdir -p assets/src logs
for m in "$@"; do
  case $m in
    hwide)  bake hwide 41.232 -73.950 12 2.0 ;;   # Hudson Highlands wide (the dive start): Tappan Zee .. Haverstraw Bay .. Stony Point .. Peekskill .. West Point
    stony)  bake stony 41.238 -73.982 15 2.0 ;;   # Stony Point close (the dive landing, 8x inside hwide): the fort, the marsh, King's Ferry, Verplanck's Point
    green)  bake green 37.227 -76.755 14 2.0 ;;   # Green Spring: the plantation, the causeway, Jamestown + the ford to Cobham, Williamsburg at the east edge
    maumee) bake maumee 41.5295 -83.678 14 2.0 ;;  # Fallen Timbers: the river bottom, Presque Isle Hill, Fort Miamis, Roche de Boeuf, Fort Deposit
    paoli)  bake paoli 40.035 -75.515 14 2.0 ;;   # Paoli: Wayne's camp, the Paoli + Warren taverns, the Lancaster road, the British approach
    east)   bake east 39.95 -78.80 8 2.0 ;;       # overview: New York - Philadelphia - Williamsburg - Pittsburgh - Cincinnati - Lake Erie
  esac
done
