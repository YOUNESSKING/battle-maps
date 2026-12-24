# Desk scene agent brief (Battle 30, Kings Mountain: the MIX look)

You write DESK scenes for a ~23 minute documentary, "Kings Mountain: what happened to both armies after" (In The Margins format:
documentary narrator, named chapters, readings from real printed pages). Work ONLY in `/home/user/battle-maps/kingsmountain/desk/`
(your own `scenes-src/<scene>.js` and, if your scenes need a new sheet config, `places_<map>.json`). Never edit `desk/kit/*` (if the kit
lacks something, write a local helper in your scene and say so in the report), `script.md`, `audio/`, other agents' scenes, `marion/`,
`research/`, other films. Do not git commit or push.

## Read first (in this order)
1. `research/START_BATTLE_30_KINGS_MOUNTAIN.md` section 0 (the owner's binding decisions: THE MIX) and section 2.
2. `kingsmountain/desk/README.md` (the kit API: every call, conventions, checks) and `desk/scenes-src/demo.js` (worked example).
3. `kingsmountain_test/build/sheets/v6_proof.jpg`, `v7_proof.jpg` and `kingsmountain/build/sheets/deskkit_proof.jpg` (LOOK at them: this
   is the approved look; match it, do not restyle).
4. `kingsmountain/script.md`: the `[DESK: id | sheet | notes]` tag of each of your paragraphs is the visual brief; the text under it is
   the narration (already recorded: `audio/timing.json`, `audio/word_times.json`). Facts: `research/FACT_NOTES_part1.md`, `part2.md`,
   `kingsmountain_test/FACT_NOTES.md`; decisions `OWNER_DECISIONS.md`. Places and px: `kit/PLACES.md`, `research/GEO.json`.
5. `assets/media/archive/SOURCES.md` and `pages.json` (the real page scans with the measured line rectangles; portraits; pictures).
6. `STYLE_LOCK.md` 1c (on-screen text rules) and 2f items 1-3.

## The rules of this look (the owner's words and the test's lessons)
- HOME is the painted sheet on the desk. The camera TRAVELS across it to the people and places as they are named, and comes back to a
  wider view between places. Never a static shot: after every move a slow drift (`D.drift`); something new on screen every 2-4 s
  (a pin, a slip, a box moving, a marker, a counter, a date change). The build prints a KIT WARNING for > 4.5 s with nothing new: fix all.
- NOTHING on screen before the narrator says it: every slip, name, number, pin, banner, date lands ON its spoken word (0 to +2 frames;
  hits 2 frames early). Use `D.P` / `D.W` for every time; never type seconds by hand. Run `desk/land_check.py` and clear every EARLY /
  OFFWORD flag. Printed map names on the sheet are part of the map and may be there from the start, but a place the story has not
  reached yet and that would give something away arrives with `D.place(key,{t})` on its word.
- ONE big paper at a time. A reading (`D.doc`) covers the lower half: move slips, key and counters out of its way; when a new card comes
  the old one leaves. The date slip never disappears (it changes on each spoken date; year only until a day is spoken).
- Everything must read on a PHONE (the 640 px row of the proof): names, numbers, the marked line of a reading (leave `scale` out of
  `D.doc`), banner names (`k:1.3` or more; add a `D.tag` if needed). Carved place lettering large.
- READINGS are the heart of this film: the REAL printed page, the marked line highlighted as it is spoken, with a caption that says
  exactly what it is (whose words, the date, the book and its year: the Draper scan is the 1929 reprint of the 1881 book, so write
  "L. C. Draper, King's Mountain and Its Heroes (1881)" and never "as printed in 1881" for the scan itself). Open every page image and
  check that the marked rectangle sits on the quoted words (look at a proof still at full size). If a page is missing from
  `pages.json`, use `D.quote` with a full attribution instead and list it in your report. Never show text that is not in the source.
- UNITS are the 2h boxes (kit default from `units.json`): Patriot militia BLUE, Loyalist militia RED; a prisoner column = red boxes
  between blue ones; no idle unit in an action shot; boxes never sit on a painted town or a name.
- COMMANDERS = `D.banner` (the V7 banner on a pole) when the narrator names them, placed where the man really was, large enough to read
  the face on a phone, off the action and >= 20 px from town symbols and names. ONLY the portraits listed as authentic in SOURCES.md.
  William Campbell: `portrait:null` (no likeness exists) + a small slip NO LIKENESS OF HIM IS KNOWN the first time. If a portrait file
  is not cleared in SOURCES.md, use `portrait:null`. No invented or AI faces, ever. Pennants: none on Patriot banners in the desk scenes
  unless V7's proof shows one; Ferguson may carry the 1606 Union flag pennant as in V7.
- PICTURES (`D.picture`): only items in SOURCES.md, with what it is, its date and the source; a later artist's imagining is labelled so
  (e.g. ENGRAVING, 1863 · AN ARTIST'S IMAGINING). Photographs of monuments carry their year.
- WEATHER, night, torches only where the script / FACT_NOTES say so (rain on 6-7 Oct night ride, 14-15 Oct; snow at the gap 27 Sept).
- Respect: both sides were Americans; no villain, no gloating; hangings and killings shown as tally marks, never as figures.
- No flags on unit boxes. No camps, farms or fields drawn. No arrows (threads and columns instead).
- CHAPTER CARDS: the scene that ENDS a chapter shows the NEXT chapter's card with `D.chapter` in the silent gap after its last word
  (the gap between chapters is about 3.4 s + 0.6 s; the card: kicker CHAPTER TWO, title ONE HOUR, etc.), fully up about 0.5 s after the
  last word and held to the scene end. Your scene list below says which card.
- Scene boundaries: your scene must END on the camera/view given in your scene list, and START on the view the previous scene ends on
  (so cuts between scenes are invisible): use exactly the hand-over camera values listed there.

## Workflow per scene
1. `python3 desk/make_sheet.py <map>` if the sheet's places changed (the sheet configs `places_carolinas.json`, `places_east.json`,
   `places_kmwide.json` are shared: if you need another place on a sheet, tell the orchestrator in your report instead of editing a
   shared config while others render; a scene-local `D.tag` + small symbol is fine).
2. Write `desk/scenes-src/<scene>.js`; `python3 desk/build_desk.py <scene> <sheet> <first> <last>`; fix lint + KIT WARNINGs.
3. `python3 desk/proof.py <scene> ...` with about one still per 5 s + every reading and banner, and a `--phone` row; READ the proof
   image; fix overlaps, covered names, small text, empty stretches. At most 4 rounds. Keep the final proof as `desk/build/<scene>_proof.jpg`.
4. `python3 desk/land_check.py <scene>`; fix flags; keep `desk/build/<scene>_land.jpg`.
5. Do NOT render the scene (the orchestrator queues renders; this 4-core machine is shared). You may render at most ONE 8 s test piece
   if you must see motion.

## Report (under 250 words)
Per scene: duration, sheet, start/end camera, readings used (page, rect checked yes/no), portraits used, anything from the script notes
you could not do or changed and why, kit gaps, open flags.
