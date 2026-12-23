# Kings Mountain TEST: notes (four 2-minute versions of ONE opening)

One script (312 words), one voice-A narration (121.5 s with a 1.0 s lead-in), four looks. Nothing here is published.
Brief: `research/START_TEST_KINGS_MOUNTAIN.md`. Decisions: `OWNER_DECISIONS.md`. Facts: `FACT_NOTES.md`. Critics: `critics/`.
The files are in the Gofile folder sent to the parent session (links are never written in the repository).

**Stakes line (critic B: PASS in every version):** "In seventeen eighty, in the Carolinas, Britain was close to winning back the American
South, and the plan rested on Americans who would fight for the King."

**The numbers (verified):** about 900 riflemen · about 1,000 Loyalists on the ridge · about 3 in the afternoon · 65 minutes ("an hour and five
minutes") · Ferguson hit by at least six bullets · more than 600 prisoners · only about 130 left two months later (Greene, 7 Dec 1780) ·
14 October 1780 = one week later · more than thirty condemned (30 / 32 / 36 in the sources) · nine hanged, three at a time.
The brief's "about 700 surrendered" was NOT used: the sources that are not inflated say "more than / upward of six hundred".

## What each version is

| | V1 OURS | V2 DOCUMENTARY MIX | V3 FREE STYLE | V4 KIT |
|---|---|---|---|---|
| Look | the locked r22 Style W look, untouched (`--borrow`, LOOK LOCK OK): v6 cloud dive, painted maps, engine smoke + auto-aim, pocket-watch plaque, THE ARMIES | V1's dive and battle maps + archive-led blocks cut in on spoken cues: the real printed diary page with a marker on the spoken line, the 1775 map, the 1881 engraving, charcoal cards | "the desk atlas": the real 1775 Mouzon map on a desk, paper slips, wooden blocks, a brass pin, red thread, the real diary pages laid on the map | V3 with two Blender hero shots (orbit title, desk atlas) rendered by the parent session over sentences 1 and 2 |
| Built with | `marion/kit/build_scene.py --borrow` (7 scenes), the dive block, hyperframes 0.10.4 | `tools/assemble_v2.py` (our archive tools `archive_shots.py` + a new document shot) over the V1 picture | one hand-written hyperframes composition (`v3/src/index.tpl.html`, GSAP + local fonts), hyperframes 0.10.63 | `tools/splice_v4_km.sh` |
| Sound | the locked r22 mix (-14 LUFS, SOUND LOCK OK): voice A, the approved music bed, flintlock shots on each flash | the same locked mix, with no map effects under the archive blocks | free: Epidemic Sound bed ("Down to Seconds", Trevor Kowalski) + 3 small effects + our flintlock shots, -14 LUFS | as V3 |
| Land on the word | measured onsets from `word_times.py` in every scene (`SPEC_V1.md`) | every cut and every marker starts on a phrase start (`build/v2_land.json`) | 46 cues, each action FINISHES on its word (`SPEC_V3.md`, `v3/land.json`) | the parent's two shots land the year, the place and the pin |

## Land on the word: what we learned
- `tools/doc_kit/word_times.py` did its job: 306 of 312 words heard exactly; the cues are phrase starts after a pause. The script was written
  for it ("In seventeen eighty," / "in the Carolinas," / "Kings Mountain." / "One hour later," ...).
- A film needs a short LEAD-IN before the first word if anything is to land on that word (an action cannot finish at 0.02 s). Our pipeline
  starts every film on the first paragraph: here the narration got a 1.0 s lead-in, and the V1 opening had to be built on a scene padded by
  that second (`tools/opening_chain_km.sh`, `tools/finalize_km.sh`). The first V1 opening landed the dive 1 s late because of this.
- "Finishes on the word" must be checked on FRAMES, not on the spec: in V3 six paper slips were readable 4 to 9 frames before their word
  (a 0.3 s fade ending on the cue) and two labels 7 to 11 frames after (a fade STARTING on the cue). The rule that worked: a fade of 4 frames
  or less that ENDS on the cue; hits (a pin, a block) end 2 frames before it. `tools/land_check.py` makes the check sheet (the frame 4
  before the landing beside the landing frame, with the spoken words).
- The locked dive cannot land on a word that comes late: its camera move is fixed (about 7 s) and its start cannot be held without a static
  opening. With "Kings Mountain" at 15.8 s the first V1 cut was static for 12 s (both critics: MUST). V1 now dives early and lands on the
  ridge at 11.8 s; the carved NAME lands on its word. In a film, write the place name by about 8-10 s if the dive is to land on it.

## What would scale to a 20-minute film, and what would not
- **V1 (ours):** scales as it always has (it is the film pipeline). Cost here: 7 scenes, about 25 min of rendering + the dive chain.
- **V2 (documentary mix):** scales WELL and cheaply. The document shot (a real printed page, the marker on the spoken line) is the find of this
  test: it renders in seconds per shot (no browser), every cut is data (a cue phrase), and the page IS the source, so it cannot be wrong.
  A 20-minute film needs about 25-40 documents; the Internet Archive answered every request (Draper 1881 scans, full pages at 2736 px).
  What does not scale: stretches of cards. The first cut had 39 s without a map (critic A 5.5); the rule now is: never more than about 15 s
  of archive without returning to the map.
- **V3 (free style):** the LOOK scales (one map, one desk, slips, blocks, pages); the METHOD is half-way: one 300-line hand-written
  composition for 2 minutes. For 20 minutes it needs a small kit (slip, number, page + marker, pin, thread, blocks, camera) and one composition
  per chapter. It needs a period map for every theatre (the Mouzon sheet covers both Carolinas, which is this whole film). Render: 12 to
  33 min per 2 minutes on this machine (one worker pair, software rendering), so about 2-5 h for 20 minutes.
  The enlargement limit is real: the map goes soft beyond about 1.6x of the Library of Congress scan, so close battle shots stay schematic.
- **V4 (kit):** two hero shots cost the parent session hours of CPU for 17 s; the sets carry no licence. As an opening signature only.

## Licences of everything used
| Item | Source | Licence / status |
|---|---|---|
| Mouzon, "An Accurate Map of North and South Carolina", London 1775 | Library of Congress, G3900 1775 .M6, item 74692513 (IIIF crops) | published 1775: public domain; LoC Geography and Map Division: free to use and reuse |
| Draper, *King's Mountain and Its Heroes* (1881): pp. 340, 510, 511 (Allaire's diary) and the monument plate | Internet Archive `kingsmountainits00drap` (University of Illinois copy) | published 1881 in the US: public domain |
| Narration | Kokoro (Apache-2.0) am_michael, converted to voice A with Chatterbox VC (MIT) | ours |
| V1 / V2 music | the approved bed (four Kevin MacLeod tracks) | CC BY 4.0 (credit in the description, as in every film) |
| V1 / V2 / V3 musket shots | the Jackson flintlock set, `ajackson/sound/SOURCES.md` | as recorded there |
| V3 / V4 music: "Down to Seconds", Trevor Kowalski; effects: "Tap On Paper On Wood", "Greeting Card, Place Down On Wooden Surface 01", "Playing Card, Single, Place Down On Table 04" | Epidemic Sound, through its connector | **CLEARANCE OPEN:** usable on YouTube only with an active Epidemic Sound subscription that covers the channel; check the owner's plan before any publication. Test use only. |
| Fonts: Cinzel, EB Garamond (V3); Cinzel, Oswald, Liberation Serif (cards) | local files | SIL OFL / Liberation licence |
| GSAP 3 (V3) | vendored in the repo | GSAP standard licence (free for this use) |
| Desk wood, grain, wooden blocks, pin, thread, slips (V3) | drawn by our own code | ours |
| V1 maps | our bakes (USGS 3DEP elevation, NHD rivers, NPS historic route), `MAP_BRIEF.md`, `research/GEO.json` | US government data: public domain |
| V4 hero shots | the First Light kit (parent session) | **NOT CLEARED** (the kit's 3D sets carry no licence): private test only, never published, never committed |

## Blocked / not done
- **Wikimedia Commons image host** refused every image request (HTTP 429, with the contact header set as asked), three attempts over three
  hours: no Ferguson miniature, no Chappel engraving (1863), no Sevier portrait. No face appears in any version: Ferguson is shown through
  Lt Allaire's own words about him (V2) and a name slip (V1, V3); Campbell has no known portrait at all (said on screen).
- **Library of Congress** answered 3 requests, then HTTP 429 for an hour; its print search found nothing for the battle.
- Greene's letter of 7 December 1780 (the "about 130") is quoted from print; no scan was fetched. For the film it is the document to get.
- The diagram of the battle in Draper (1881) was not located among the plates in the time box.

## Hours and render time (wall clock, one 4-core machine, local software rendering; total about 5 h for V1-V3)
| | V1 OURS | V2 DOCUMENTARY MIX | V3 FREE STYLE | V4 KIT |
|---|---|---|---|---|
| Length | 121.5 s | 121.5 s | 121.5 s | 121.5 s |
| Work | about 2.5 h: maps 1 h (map agent, 3 new bakes), scenes 1.2 h (scene agent, 7 scenes, 2 rounds), assembly and gates 0.3 h | about 1 h on top of V1: fetch the pages, the assembler, two rounds of fixes | about 2 h: one composition, three passes | splice only (the two shots are the parent's work: hours of CPU) |
| Rendering | 2 passes x about 28 min (7 scenes, 3,645 frames, 1 to 4.5 frames/s) + the dive chain 2 x 13 min | about 6 min per build (archive shots are drawn by Python, no browser) | 3 passes: 13, 13 and 33 min (the last one shared the machine) | none here |
| Critics, one round (before the fixes) | A 6 / B 7 | A 5.5 / B 7.5 | A 6.5 / B 7 | not run |
| Gates on the final cut | LOOK LOCK OK, flash sync 96/96, 0 dark frames, SOUND LOCK OK, -14.0 LUFS, qa_gates clean | qa_gates clean, -14.0 LUFS | qa_gates clean, -14.1 LUFS, true peak -1.9 dBTP | qa_gates |
Shared, once: research and fact check 0.7 h, script + voice + word times 0.4 h.

## My ranking (for the full film)
1. **V2's document shots inside V1's map film.** The printed diary page with the marker on the spoken line is the strongest new thing here:
   it is evidence, it lands on the word by construction, and it costs seconds. Keep the dive, the battle maps and the locked sound from V1.
2. **V3's desk atlas as the look of the OPENING and of the chapter cards** (the 1775 map that already prints "King Mountain", the 1780 title,
   the pin, the 600+ / 130 slips with the red ring). It holds one look and reads as a documentary; as a whole-film look it needs a kit first.
3. **V1 alone** is our safe film; it is the weakest of the three as an OPENING for this story, because the story's best material
   (the numbers, the diary, the hangings) is paper, not manoeuvre.
Carry into the full film: land-on-the-word with `word_times.py` and the frame check sheet; a 1 s lead-in; document shots; the charcoal card
family; the 1775 map as a recurring object; "more than six hundred ... only about a hundred and thirty" as the open loop.
