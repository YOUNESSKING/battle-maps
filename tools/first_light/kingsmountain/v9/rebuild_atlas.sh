set -e; cd /home/user/kits/first-light/work_kingsmountain; F="$PWD/First Light"; export BLENDER=${BLENDER:-$([ -x /opt/blender/blender-4.4.1-linux-x64/blender ] && echo /opt/blender/blender-4.4.1-linux-x64/blender || echo /home/user/kits/blender-4.4.1-linux-x64/blender)}
python3 /home/user/battle-maps/kingsmountain/desk/plate_tools/make_atlas_print.py "$F/projects/km_atlas/photos/map.jpg" "$1"
KIT="$F" nice -n 15 python3 -I ../tools/fl.py editable km_atlas | tail -1; ls -d "$F"/projects/km_atlas/output/take-*/
