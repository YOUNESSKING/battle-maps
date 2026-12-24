#!/bin/bash
# Build the desk scenes on the 3D desk (desk/scenes_p/<scene>); a scene with a missing plate gets the drawn desk there and says so.
# usage: bash tools/desk_plates_build_km.sh [SCENE ...]     (default: all 15; paragraph ranges below = the ranges of desk/scenes)   MODE=partial = with the plates that exist
cd "$(dirname "$0")/.."; MODE=${MODE:-on}
T="d0 kmwide k-1 k-7 --pre 1.0
f1 carolinas f-1 f-4
f2 carolinas f-5 f-8
q4 kmwide q-4 q-6
r1 kmwide r-1 r-4
r2 kmwide r-5 r-6
r3 carolinas r-7 r-7
p1 carolinas p-1 p-4
p2 carolinas p-5 p-7
c1 carolinas c-1 c-3
c2 east c-4 c-5
m1 east m-1 m-4 --post 0.55
m2 carolinas m-5 m-5
s8a kmwide s-1 s-3 --post 1.95
s8b carolinas s-4 s-5"
while read -r s sh a b x; do
  [ $# -gt 0 ] && [[ " $* " != *" $s "* ]] && continue
  [ "$s" = d0 ] || { a="DESK: $a"; b="DESK: $b"; }
  python3 desk/build_desk.py "$s" "$sh" "$a" "$b" $x --plates $MODE $LINT || echo "FAILED $s"
done <<< "$T"
