# Desk scenes: the adaptation pass for the new home-map look (STYLE_LOCK 2j) + the pilot critics' lessons

The owner approved a new look for the maps that lie on the desk ("Yes the film shoud take the new look"; STYLE_LOCK.md section 2j: read
it; reference `research/style_tests/map_six_places/out_whole_sheet_2700.jpg`). The three desk sheets are rebuilt in it
(`desk/sheets/carolinas`, `east`, `kmwide`; the old ones are in `desk/sheets_old/`): LOOK at `build/sheets/sheets_2j_proof.jpg` (old
beside new). What changed for your scenes:
- Only the important places are printed (carolinas: Sycamore Shoals, Gilbert Town, Charlotte, Bethabara, Hillsborough; kmwide: Gilbert
  Town, Charlotte; east: five orientation names: see `desk/places_east.json`). Every other place the script SPEAKS exists hidden and lands
  on its word with `D.place(key,{name:t})` in the new quiet lettering (carolinas: Camden, Ninety Six, Winnsboro, the Cowpens,
  `river_catawba`, `river_broad`, `river_watauga`, Blue Ridge; check `desk/places_<map>.json` and `desk/SHEETS.md` for the keys). A place
  the narrator never says has no name at all now (and Salem, Salisbury, Jonesborough, Yellow Mountain Gap and the fords have no symbol
  either): remove any `D.place(..., {name})` for an unspoken place; your own film tags (`D.tag`) for spoken places with no printed name
  (Kings Mountain, Biggerstaff's, Quaker Meadows if spoken...) stay. A printed name the story is not using in a shot may stay on the
  sheet now (they are few and quiet), but never more than about 6 names in a frame and none half-covered by a paper.
- Towns are painted INTO the sheet at one size (no sprites that grow): check that boxes, banners, pins and tags do not sit on a painted
  town, a road junction or a name; move them a little if they do.
- The sheet now prints a joined rut-road network, the fords, the North / South Carolina line as light dashes, a small ridge at Kings
  Mountain and a dark key plate in a corner (carolinas: bottom-left; check each sheet): keep slips, counters, the date slip, the side key
  and readings off the key plate at the home view, and do not cover it with a banner.
- Story routes are the film's own overlays on their words (the riflemen's march, Ferguson's march, the prisoners' road, Cornwallis's
  retreat): where a printed road runs the way your thread / column goes (e.g. Charlotte - Camden - Winnsboro, Gilbert Town toward
  Charlotte), let the thread and the column FOLLOW the printed road; where no road is printed (to the Cowpens, over the mountains), keep
  your own line. Nothing may contradict the sheet (a column crossing a river away from the printed ford when a ford is right there).
- The compass rose, the cream cartouche and the old scale bar are gone (the key plate replaces them): remove any scene logic that
  referred to them.
Also apply, if your scenes have not had them yet, the pilot critics' general lessons (`critics/pilot_criticA.md`, `pilot_criticB.md`;
`desk/scenes-src/d0.js` shows the fixes): boxes keep their red and navy under night and torchlight; every slip, card, counter and mark
on its spoken word (0 to +2 frames, never before; a reading's marker starts on the first spoken word of the quoted line); no slip, pin
or card covering unit boxes; a place a column has left keeps no boxes; positions true to the dated sources; source lines under readings
about 50 px; no hold over 4 s; everything readable at 640 px wide.
Rebuild each of your scenes on the new sheet (`python3 desk/build_desk.py ...` as before; the sheet is taken at build time), new proofs
with phone rows (`desk/build/<scene>_proof.jpg`), land checks clean. Keep each scene's first and last camera unless the new sheet forces
a change (then say so). Stills only: do NOT render (the orchestrator queues one re-render of everything). Report in under 150 words:
per scene what changed, and anything on the new sheet that looks wrong from inside your scenes (a road through a banner's place, a name
that cannot be landed, a key plate in the way).
