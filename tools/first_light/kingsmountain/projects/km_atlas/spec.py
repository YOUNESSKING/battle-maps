# Kings Mountain, 7 October 1780: DESK ATLAS (private test). timing.json here is a PLACEHOLDER (no audio yet):
# the real duration and landing time are given to our own render driver (work_kingsmountain/render_hero.sh), not here.
# Map print: Henry Mouzon, "An accurate map of North and South Carolina..." (London, Sayer & Bennett, 1775), Library of Congress
# item 74692513: the 5400x4050 crop given by the coordinator, unchanged; "King Mountain" sits under the kit's fixed pin (SOURCES.md).
# The two cards are our own plain props; line1 / line2 are never on screen (the shot ends before the kit's note-card beat).
MODE = "studio"
TAIL = 20
SHOTS = [
    {"t": "atlas", "cue": 0, "land": ["Mountain", 0],
     "edit": {"year": "1780", "place": "KINGS MOUNTAIN", "line1": "CAROLINA", "line2": "BORDER",
              "paper_files": {"new_england": "photos/map.jpg", "date": "photos/date.png", "subject": "photos/subject.png"}}},
]
