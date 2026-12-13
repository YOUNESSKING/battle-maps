#!/bin/bash
# usage (from cinetest/): bash tools_ct/build_ct.sh SCENE FIRST LAST  -> scenes/SCENE (common helpers + scenes-src/SCENE.js, Style W borrow look, map brandy)
set -e; cd /home/user/battle-maps/cinetest
cat scenes-src/_common.js scenes-src/$1.js > scenes-src/_b_$1.js
python3 kit/build_scene.py $1 brandy $2 $3 --borrow --src _b_$1
