# Desk scene agent brief: John Stark's Top 3 Legendary Tactical Moves

The home view: our painted sheet on the real 3D desk (STYLE_LOCK 2i, 2j). How to write a scene: `desk/README.md`; start each scene from the first film's scene that does the same job, then change all its content: `skeletons/README.md`. Work only in `stark/desk/scenes-src/<scene>.js`; no commits.
**Must have, as in the first film (`research/first_film/MUST_HAVE.md`; pictures beside it: `1_armies.jpg`, `4_rise.jpg`):**
- The camera pulls back to the whole map on the desk in most scenes; no scene stays in close-up from start to end.
- Before a battle the armies are SEEN marching to it, boxes moving along their roads with their commanders' banners. Boxes that only appear or stand still do not count, nor do wagons and grave markers.
- About one second in four of the desk has an army on the move; 6 or 7 camera moves a minute; at most about 8 text slips a minute. If a scene is mostly slips, make it move instead.
**How:**
- Every text, pin, box and slip lands on its spoken word (0 to +2 frames; a hit up to 2 early). Nothing on screen before it is said. Times come from `audio/word_times.json`.
- At most 3 names in a shot; a name comes on its word. Boxes never touch: `node desk/box_overlap.cjs`. Nothing printed is cut by the frame.
- Readings from real pages with the marked line being the spoken line, readable at 640 px wide. Something new every 2-4 s. Date slip on every map shot.
- Commanders on poles, authentic likeness or no face. Open every flag file and look at it.
- Stills first (`python3 desk/proof.py`), read them, at most 3 rounds, then the render through `tools/desk_rq_km.sh`.
Report: per scene length, `desk/land_check.py --plates` result, proof path, what is not solved. Then `python3 tools/check_first_film.py stark` (root), its lines for your scenes.
