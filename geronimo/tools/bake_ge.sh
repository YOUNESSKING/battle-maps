#!/bin/bash
# Battle 29 (Geronimo) basemaps: relief + HD lift + land mask (Style W inputs), one map at a time (copy of littlebighorn/tools/bake_lb.sh).
# NEW bakes: border (z9, dive start), skel (z12, dive landing, 8x inside border), apacheria (z7), usa (z6), gulf (z9), sill (z12).
# Then: python3 kit/fetch_rivers.py <map> (NHD, US) + python3 kit/fetch_rivers_ne.py <map> (Natural Earth 10m: Mexico + z6/z7), python3 kit/river_lines.py,
# bash tools/make_w_all.sh <map> ..., python3 tools/draw_border_ge.py <map>, python3 tools/relief_ge.py <map>, python3 tools/map_slots.py,
# python3 tools/places_md_ge.py, python3 tools/maps_proof.py
cd /home/user/battle-maps/geronimo
bake() { n=$1; [ -f logs/$n.done ] && return; python3 tools/bake.py $n $2 $3 $4 $5 && LIFT=1 python3 tools/bake_hd.py $n \
  && cp assets/${n}_hd_lift.jpg assets/${n}_hd_lift_plain.jpg && python3 tools/make_land.py $n && touch logs/$n.done; }
mkdir -p assets/src logs
for m in "$@"; do
  case $m in
    border)    bake border 31.15 -109.25 9 2.0 ;;     # the 1886 hunt borderland: Fort Bowie / Bowie Station (N) .. Skeleton Canyon .. the border .. Embudos .. Fronteras .. the Bavispe bend / Teras .. Bavispe .. Sierra Madre (S)
    skel)      bake skel 31.56 -109.08 12 2.0 ;;      # Skeleton Canyon close (dive landing, 8x inside border): the surrender bluff, canyon mouth, San Simon valley (W), Guadalupe Canyon + the border (S)
    apacheria) bake apacheria 32.3 -108.6 7 2.0 ;;    # the whole theatre 1851-1886: AZ / NM / Sonora / Chihuahua
    usa)       bake usa 34.5 -96.0 6 2.0 ;;           # the trains east and the 23 years: Arizona .. Texas .. Florida .. Alabama .. Pennsylvania .. Oklahoma
    gulf)      bake gulf 30.75 -87.65 9 2.0 ;;        # Pensacola / Fort Pickens .. Mobile Bay .. Mount Vernon Barracks
    sill)      bake sill 34.70 -98.45 12 2.0 ;;       # Fort Sill: the old post, Medicine Bluff + Cache Creeks, the Apache cemetery, the Wichita Mountains (NW)
  esac
done
