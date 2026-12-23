# Kings Mountain, 7 October 1780: ORBIT TITLE (private test). timing.json here is a PLACEHOLDER:
# the real duration and cue times are given to our own render driver (work_kingsmountain/render_hero.sh), not here.
# Orbit plates in Blender/assets/maps/01 of this work copy were re-baked for Kings Mountain (-81.377, 35.141), LIGHTS=0.
# Our driver re-uses the kit's "credit" line as an optional third title line and removes line1 / line2 and the gold route.
MODE = "studio"
TAIL = 20
SHOTS = [
    {"t": "orbit", "cue": 0, "land": ["Mountain", 0],
     "edit": {"year": "1780", "place": "THE CAROLINAS",
              "credit": "THE AMERICAN SOUTH", "line1": "Kings Mountain", "line2": "1780"}},
]
