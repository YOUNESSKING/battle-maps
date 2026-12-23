# DESK PLATE (private test): the Atlas desk set as a still background plate. Copy of km_atlas with a NEUTRAL placeholder print
# (photos/map.jpg = plain paper tone): our own driver work_kingsmountain/tools/km_plate.py swaps in any map print at render time,
# removes the pin, the thread, the raised lettering and the cards, and frames the whole sheet (see work_kingsmountain/README.md,
# "Plate mode"). timing.json is a PLACEHOLDER; year / place / line1 / line2 are never on screen in plate mode.
MODE = "studio"
TAIL = 20
SHOTS = [
    {"t": "atlas", "cue": 0, "land": ["Mountain", 0],
     "edit": {"year": "1780", "place": "PLATE", "line1": "PLATE", "line2": "MODE",
              "paper_files": {"new_england": "photos/map.jpg", "date": "photos/date.png", "subject": "photos/subject.png"}}},
]
