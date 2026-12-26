#!/bin/bash
# Give a new film the map chain of Kings Mountain (THE MAP LOCK, STYLE_LOCK 2k). usage: bash tools/film_maps/new_film.sh FILMFOLDER
# Copies only the map part: the locked painter (littlebighorn/kit, byte for byte) and the Kings Mountain tools + desk pass. Never overwrites a file that is already there.
set -e; cd "$(dirname "$0")/../.."; F=$1; [ -n "$F" ] || { echo "usage: bash tools/film_maps/new_film.sh FILMFOLDER"; exit 1; }
LB=littlebighorn; KM=kingsmountain; mkdir -p $F/{kit/data,kit/lib,kit/fonts,tools,assets/src,research,build/sheets,logs,desk/{towns_2j,scenes-src,assets}}
put() { [ -e "$2" ] && { echo "kept   $2"; return; }; cp -a "$1" "$2"; }
for f in make_w make_m water swamp proj fetch_rivers fetch_areas; do put $LB/kit/$f.py $F/kit/$f.py; done
for f in fetch_rivers_ne; do put $LB/kit/$f.py $F/kit/$f.py; done
for f in fetch_rivers_gpkg smooth_rivers river_lines; do put $KM/kit/$f.py $F/kit/$f.py; done
cp -a --update=none $LB/kit/lib/. $F/kit/lib/; cp -a --update=none $LB/kit/fonts/. $F/kit/fonts/; put $LB/kit/data/tiger_counties.json $F/kit/data/tiger_counties.json
[ -e $F/kit/js ] || ln -s ../../marion/kit/js $F/kit/js; [ -e $F/kit/yt_kit.js ] || ln -s ../../marion/kit/yt_kit.js $F/kit/yt_kit.js
for f in bake_hd make_land; do put $LB/tools/$f.py $F/tools/$f.py; done; put $LB/tools/cinzel-600.ttf $F/tools/cinzel-600.ttf
for f in bake fetch_3dep_km relief_km draw_border_km; do put $KM/tools/$f.py $F/tools/$f.py; done
for f in make_sheet.py sheet2j.py build_desk.py proof.py stills.py land_check.py README.md; do put $KM/desk/$f $F/desk/$f; done; [ -e $F/desk/kit ] || cp -a $KM/desk/kit $F/desk/kit
put tools/film_maps/make_towns_2j.py $F/desk/towns_2j/make_towns_2j.py; put $KM/units.json $F/units.json
[ -e $F/desk/places_home.json ] || sed "s#@@FILM@@#$F#g" tools/film_maps/places_home_template.json > $F/desk/places_home.json     # the home sheet (STYLE_LOCK 2j recipe)
put tools/film_maps/places_template.py $F/kit/data/places.py; put tools/film_maps/maps_template.json $F/maps.json
[ -e $F/research/GEO.json ] || echo '{"points": {}, "lines": {}}' > $F/research/GEO.json
sed -i "s#battle-maps/kingsmountain#battle-maps/$F#g; s#work_kingsmountain#work_$F#g" $F/desk/*.py
grep -rl "SRC = {" $F/kit/river_lines.py >/dev/null && python3 - "$F" <<'P'
import sys                                    # the river-name lines are per film: start empty
p = f"{sys.argv[1]}/kit/river_lines.py"; s = open(p).read()
if '"broad_w"' in s: a = s.index("SRC = {"); b = s.index("HAND = {}"); open(p, "w").write(s[:a] + 'SRC = {   # key: (map, "GNIS name", lat0, lat1, lon0, lon1[, largest gap to chain, degrees])\n}\n' + s[b:])
P
echo "$F is ready: now steps 2-5 of tools/film_maps/README.md"
