#!/bin/bash
# opening desk shot, final settings; extra args are passed on (--frames 0,9 = proof stills)
cd /home/user/kits/first-light/work_kingsmountain; export BLENDER=${BLENDER:-$([ -x /opt/blender/blender-4.4.1-linux-x64/blender ] && echo /opt/blender/blender-4.4.1-linux-x64/blender || echo /home/user/kits/blender-4.4.1-linux-x64/blender)}
exec nice -n 15 bash render_hero.sh atlas --res 1920x1080 --name-color 0.93,0.87,0.70 --hide "Typeset,Wax underline,Draughtsman pencil" --loupe 2.3,-1.3 "$@"
