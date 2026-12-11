"""The locked builder (marion/kit/build_scene.py, symlinked) only reads projection files named after Marion's six maps
(regex lowcountry|santee|blackriver|blackmingo|congaree|edisto). This writes those six files with OUR maps inside (the JSON `name`
field is the real map name, which is the GD.maps key the kit uses). No locked file changes. Run after bake (any time).
usage (from stuart/): python3 tools/map_slots.py"""
import json, os
SLOTS = {"lowcountry": "penwide", "santee": "rich", "blackriver": "ride", "blackmingo": "chanc", "congaree": "brandy", "edisto": "east"}   # Stuart #25
for slot, real in SLOTS.items():
    f = f"assets/{real}.json"
    if not os.path.exists(f): print("missing", real); continue
    J = json.load(open(f)); J["name"] = real; json.dump(J, open(f"assets/{slot}.json", "w"), indent=1); print(slot, "->", real)
