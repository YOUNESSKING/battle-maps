#!/bin/bash
# Battle 27 (After the Little Bighorn) basemaps: relief + HD lift + land mask (Style W inputs), one map at a time (copy of hancock/tools/bake_hc.sh).
# NEW bakes: lbwide (z11, dive start), plains (z7), hills (z9), usa (z6). lbh (z14) is Custer #23's bake REUSED: its relief + json are copied from
# custer/assets (never re-baked); only the HD lift + land mask (gitignored there) are rebuilt from the same tiles.
# Then: python3 kit/fetch_rivers.py <map> (NHD) + python3 kit/fetch_rivers_ne.py <map> (Natural Earth 10m, plains/usa), python3 kit/river_lines.py,
# bash tools/make_w_all.sh <map> ..., python3 tools/draw_border.py plains, python3 tools/map_slots.py, python3 tools/maps_proof.py
cd /home/user/battle-maps/littlebighorn
bake() { n=$1; [ -f logs/$n.done ] && return; python3 tools/bake.py $n $2 $3 $4 $5 && LIFT=1 python3 tools/bake_hd.py $n \
  && cp assets/${n}_hd_lift.jpg assets/${n}_hd_lift_plain.jpg && python3 tools/make_land.py $n && touch logs/$n.done; }
mkdir -p assets/src logs
for m in "$@"; do
  case $m in
    lbwide) bake lbwide 45.40 -107.25 11 2.0 ;;   # the Little Bighorn valley in its region: LBH mouth (N) .. the battlefield .. Wolf Mountains / Crow's Nest .. Rosebud battlefield (SE)
    plains) bake plains 45.6 -104.0 7 2.0 ;;      # Great Sioux War theatre 1876-81: Fort Walsh / Wood Mountain (N) .. the Yellowstone .. Black Hills .. Fort Robinson .. Fort Randall
    hills)  bake hills 43.75 -103.45 9 2.0 ;;     # the Black Hills close + Camp Robinson / Red Cloud + Spotted Tail Agencies (S), Bear Butte (NE)
    usa)    bake usa 42.0 -91.0 6 2.0 ;;          # the news chapter: Montana / Dakota .. St. Paul .. Chicago .. Washington / Philadelphia / New York
    lbh)    [ -f logs/lbh.done ] || { cp ../custer/assets/lbh.jpg ../custer/assets/lbh.json assets/ && LIFT=1 python3 tools/bake_hd.py lbh \
              && cp assets/lbh_hd_lift.jpg assets/lbh_hd_lift_plain.jpg && python3 tools/make_land.py lbh && touch logs/lbh.done; } ;;   # Custer #23's lbh (45.535, -107.405, z14)
  esac
done
