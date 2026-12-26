#!/bin/bash
# the opening's atlas shot with the settings of build/v9_spec.json (block "kit"); extra options are passed on (--frames 30,68 = proof stills, --proof 640x360 = a small proof)
exec python3 /home/user/battle-maps/tools/first_light/opening_v9/opening_kit.py render /home/user/battle-maps/antietam/build/v9_spec.json atlas "$@"
