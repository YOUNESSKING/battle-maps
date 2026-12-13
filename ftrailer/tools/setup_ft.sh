#!/bin/bash
# Recreate the test project's untracked parts: hard-linked copies of the Stuart #25 kit, tools, engine and maps (identical look),
# the locked sound kit, the masks, then the scenes. Run from anywhere. Then: render (tools/render_ft.sh), stems, assemble (see README.md).
set -e; cd /home/user/battle-maps/ftrailer
for d in kit lib vendor assets; do [ -e $d ] || cp -al ../stuart/$d $d; done
for f in ../stuart/tools/*; do b=$(basename $f); [ -e tools/$b ] || cp -al $f tools/$b; done
[ -e assets/media/sfx ] || cp -al ../goosegreen/assets/media/sfx assets/media/sfx
[ -f assets/media/music.wav ] || ffmpeg -v error -y -f lavfi -i anullsrc=r=48000:cl=stereo -t 100 assets/media/music.wav   # the film mix needs a bed file; the test's music is added later
[ -f assets/brandy_land.png ] || python3 tools/make_land.py brandy
[ -f assets/brandy_m_water.png ] || python3 tools/make_masks_only.py brandy
for s in "m3b m3-3 m3-3" "m3c m3-4 m3-5" "m3d m3-6 m3-6"; do set -- $s; python3 kit/build_scene.py $1 brandy $2 $3 --borrow | tail -1; done
