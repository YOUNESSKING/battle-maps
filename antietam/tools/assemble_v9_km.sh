#!/bin/bash
# The opening's assembly: every frame number comes from build/v9_spec.json (tools/first_light/opening_v9/opening_kit.py).
cd /home/user/battle-maps/antietam && exec python3 ../tools/first_light/opening_v9/opening_kit.py assemble build/v9_spec.json "$@"
