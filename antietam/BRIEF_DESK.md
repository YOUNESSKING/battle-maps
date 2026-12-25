# Desk scene agent brief: Antietam: what happened to the 23,000 who fell

The home view: our painted sheet on the real 3D desk (STYLE_LOCK 2i, 2j). How to write a scene: `desk/README.md`; examples to read, never to copy: `kingsmountain/desk/scenes-src/`. Work only in `antietam/desk/scenes-src/<scene>.js`; no commits.
- Every text, pin, box and slip lands on its spoken word (0 to +2 frames; a hit up to 2 early). Nothing on screen before it is said. Times come from `audio/word_times.json`.
- At most 3 names in a shot; a name comes on its word. Boxes never touch: `node desk/box_overlap.cjs`. Nothing printed is cut by the frame.
- Readings from real pages with the marked line being the spoken line, readable at 640 px wide. Something new every 2-4 s. Date slip on every map shot.
- Commanders on poles, authentic likeness or no face. Open every flag file and look at it.
- Stills first (`python3 desk/proof.py`), read them, at most 3 rounds, then the render through `tools/desk_rq_km.sh`.
Report: per scene length, `desk/land_check.py --plates` result, proof path, what is not solved.
