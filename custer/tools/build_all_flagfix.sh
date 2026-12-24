#!/bin/bash
# Flag fix 2026-12-23: rebuild scenes from scenes-src with the header commands (the red-side slot gb_flag_1606.png = the First National).
# usage (from custer/): bash tools/build_all_flagfix.sh [scene ...]   (default: all). Removes the unused battle-flag copy from each built scene.
cd /home/user/battle-maps/custer
declare -A C=( [hook-a]="gwide hook-1 hook-2 --borrow --inset gettys" [hook-b]="gettys hook-4 hook-5 --borrow --inset cedar --inset appo"
 [hook-c]="gettys hook-3 hook-3 --borrow" [hook-d]="gettys hook-3b hook-3b --borrow" [m1a]="gettys m1-1 m1-2 --borrow" [m1b]="gettys m1-3 m1-3 --borrow"
 [m1c]="gettys m1-4 m1-4 --borrow" [m1d]="gettys m1-5 m1-5 --borrow" [m1e]="gettys m1-6 m1-6 --borrow" [sub]="east sub sub --borrow"
 [m2a]="cedar m2-1 m2-1 --borrow" [m2b]="cedar m2-2 m2-2 --borrow" [m2b2]="cedar m2-3 m2-3b --borrow" [m2c]="cedar m2-4 m2-5 --borrow"
 [m3a]="east m3-1 m3-1 --borrow" [m3b]="appo m3-2 m3-3 --borrow" [m3c]="appo m3-4 m3-5 --borrow" [end]="lbh end-1 end-2 --borrow" )
for s in ${@:-hook-a hook-c hook-d hook-b m1a m1b m1c m1d m1e sub m2a m2b m2b2 m2c m3a m3b m3c end}; do
  python3 kit/build_scene.py $s ${C[$s]} 2>&1 | tail -n 1
  case $s in sub|m2a|m2b|m2b2|m2c|m3a|m3b|m3c|end) python3 tools/flag_dates.py $s;; esac
  rm -f scenes/$s/assets/media/csa_battle_flag.png
done
