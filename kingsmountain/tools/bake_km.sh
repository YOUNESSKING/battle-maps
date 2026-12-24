#!/bin/bash
# THE WHOLE CHAIN IN ORDER, with the bake record: python3 tools/film_maps/make_maps.py kingsmountain (repo root; STYLE_LOCK 2k). This script is its first step only.
# Kings Mountain basemaps (the test's three + the full film's two overview sheets) (copy of tools/bake_lb.sh): relief + HD lift + land mask, one map at a time.
# Then: python3 kit/fetch_rivers.py <map>; python3 kit/river_lines.py; bash tools/make_w_all.sh <map> ...; python3 tools/draw_border_km.py kmwide|carolinas; (east: fetch_rivers_ne.py after fetch_rivers.py)
# python3 tools/relief_km.py <map>; python3 tools/map_slots.py; python3 tools/places_md_km.py; python3 tools/maps_proof.py
# 2026-12-23: the NHD MapServer was down, rivers come from the USGS bulk files (kit/fetch_rivers_gpkg.py CACHE get <HU4 ...>, then CACHE map <map>;
# carolinas / east then kit/smooth_rivers.py <map> 2.2 / 1.4). The river vertices differ by < 1 map px from the test's, which reshuffles the random trees, so
# assets/kmwide_m*.jpg and assets/km14_m*.jpg are COPIES of the committed dive art (= the test's own maps, same file); do not re-run relief_km.py on them.
cd /home/user/battle-maps/kingsmountain
bake() { n=$1; [ -f logs/$n.done ] && return; python3 tools/bake.py $n $2 $3 $4 $5 && LIFT=1 python3 tools/bake_hd.py $n \
  && cp assets/${n}_hd_lift.jpg assets/${n}_hd_lift_plain.jpg && python3 tools/make_land.py $n && touch logs/$n.done; }
mkdir -p assets/src logs
for m in "$@"; do
  case $m in
    kmwide)  bake kmwide 35.27 -81.62 11 2.0 ;;        # the Carolina border country
    km14)    bake km14 35.1415 -81.3818 14 2.0 ;;      # the battlefield country (dive landing)
    kmridge) bake kmridge 35.1415 -81.3818 16 2.0 && python3 tools/fetch_3dep_km.py kmridge ;;   # the battle ridge (terrain tiles end at z15: 3DEP DEM)
    carolinas) bake carolinas 35.25 -80.75 9 2.0 ;;    # FULL FILM overview: Sycamore Shoals .. Hillsborough .. Camden .. Ninety Six
    east)    bake east 38.3 -81.3 7 2.0 ;;             # FULL FILM last chapters: Nashville .. Yorktown .. the Thames
  esac
done
