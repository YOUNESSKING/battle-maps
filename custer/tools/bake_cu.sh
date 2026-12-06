#!/bin/bash
# Custer basemaps: relief + HD lift + land mask (Style W inputs), one map at a time (copy of longstreet/tools/bake_ls.sh).
cd /home/user/battle-maps/custer
bake() { n=$1; [ -f logs/$n.done ] && return; python3 tools/bake.py $n $2 $3 $4 $5 && LIFT=1 python3 tools/bake_hd.py $n \
  && cp assets/${n}_hd_lift.jpg assets/${n}_hd_lift_plain.jpg && python3 tools/make_land.py $n && touch logs/$n.done; }
mkdir -p assets/src logs
for m in "$@"; do
  case $m in
    gwide)  bake gwide 39.78 -77.10 11 2.0 ;;     # Gettysburg region wide (the dive start): Gettysburg, Hanover, Westminster, Frederick, Baltimore
    gettys) bake gettys 39.818 -77.200 14 2.0 ;;  # Gettysburg: the town, Cemetery Ridge, East Cavalry Field (the dive landing, 8x inside gwide)
    east)   bake east 38.55 -77.90 9 2.0 ;;       # overview: Pennsylvania - Maryland - Virginia (Gettysburg .. Winchester .. Appomattox)
    cedar)  bake cedar 39.05 -78.27 13 2.0 ;;     # Cedar Creek: Strasburg, Fisher's Hill, Belle Grove, Middletown (Winchester just off the top)
    appo)   bake appo 37.367 -78.810 14 2.0 ;;    # Appomattox Station + Appomattox Court House
    lbh)    bake lbh 45.535 -107.405 14 2.0 ;;    # Little Bighorn
  esac
done
