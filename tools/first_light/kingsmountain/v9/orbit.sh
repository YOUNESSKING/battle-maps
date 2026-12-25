#!/bin/bash
# opening orbit title, final settings; ORBIT_RES (default from v9/orbit_res)
cd /home/user/kits/first-light/work_kingsmountain; export BLENDER=${BLENDER:-$([ -x /opt/blender/blender-4.4.1-linux-x64/blender ] && echo /opt/blender/blender-4.4.1-linux-x64/blender || echo /home/user/kits/blender-4.4.1-linux-x64/blender)}
exec nice -n 15 bash render_hero.sh orbit --dur 7.0 --land 1.02 --land-place 2.28 --land-third 5.24 --res "${ORBIT_RES:-$(cat v9/orbit_res)}" "$@"
