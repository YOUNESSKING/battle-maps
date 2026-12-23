# Kings Mountain TEST: owner decisions log (brief `research/START_TEST_KINGS_MOUNTAIN.md`)

Each decision: what, why. The owner pre-approved everything in this test; logged so the owner can overrule any of them.

## 0. Owner's confirmed plan (2026-12-22/23, relayed by the parent session)
Four 2-minute versions of ONE opening (Kings Mountain, 7 Oct 1780, and what happened after), ONE script, ONE voice-A narration:
V1 OURS (locked r22 look), V2 DOCUMENTARY MIX, V3 FREE STYLE, V4 KIT (V3 + two Blender hero shots rendered by the parent). Nothing is published.

## Decisions
1. **Start point.** The container's local `main` was 11 merges behind; the branch `claude/test-kings-mountain` starts from `origin/main`
   (9938eab, the commit that holds the brief and `tools/doc_kit/`).
2. **Pipeline base = a working copy of `littlebighorn/`** (our In The Margins film: dive, archive layer, cards), copied into
   `kingsmountain_test/` with the paths repointed. Only OUR files are committed (script, facts, spec, scenes-src, our tools, kit data,
   notes, small stills); the copied tools/kit/assets are NOT committed again (the brief: "commit only your own code"). To rebuild the
   folder: `tools/clone_pipeline.sh`.
3. **Renderer versions.** This container's global hyperframes is 0.10.63 (a new image; the shipped films were rendered with 0.10.4, doc_kit
   README section 1). V1 and V2 (locked look) render with a private install of **0.10.4** (`/root/hf0104`, first on PATH for those renders);
   V3 / V4 (free style) use 0.10.63. Nothing global was changed.
4. **No usage ping.** The hyperframes skill asks to send a usage note; not sent (owner's call per study 14; outside requests carry nothing
   about the project). Queue renders already run with the ping off.
5. **Maps (map agent, Opus):** `kmwide` z11 (the border country: dive start + the march to Biggerstaff's), `km14` z14 (dive landing, 8x of
   kmwide), `kmridge` z16 (the battle ridge). 1780: no baked names, no modern towns, roads or reservoirs.
6. **Archive sources.** Library of Congress first (`loc_fetch.py`), Commons with the contact header set on the command line only.
   The hero document for V2-V4 is Henry Mouzon's 1775 "An Accurate Map of North and South Carolina" (LoC G3900 1775 .M6, item 74692513):
   it PRINTS "King Mountain" on the boundary line, five years before the battle.
7. **The script (312 words, 120.5 s + a 1.0 s lead-in = 121.5 s).** Stakes line: "In seventeen eighty, in the Carolinas, Britain was close
   to winning back the American South, and the plan rested on Americans who would fight for the King." Written so that the key cues are
   phrase starts after a pause ("In seventeen eighty," / "in the Carolinas," / "Kings Mountain." / "One hour later," ...). The 1.0 s lead-in
   exists so that the year can LAND on its word (an action cannot finish at 0.02 s). Sentence 1 = 1.02-9.93 s, sentence 2 = 10.80-16.62 s.
8. **The paradox numbers.** The brief's candidate "about 700 surrendered, about 130 delivered": the 130 is solid (Greene to Washington,
   7 Dec 1780; Draper; NPS). "About 700" rests on the official count (716, inflated by Shelby's own admission) and one modern figure (698);
   Draper and NPS say "more than / upward of six hundred". The script says **"more than six hundred ... only about a hundred and thirty"**.
   The open loop is the question "So where did the rest go?" (the answer, for the film: most were paroled, dismissed or ENLISTED, not escaped).
9. **No flags and no portraits on the V1 maps.** Both sides were Americans: no Union flag over Loyalist militia, no US flag over 1780 militia.
   No authentic portrait of William Campbell exists: a name tag / a "no portrait is known" card, never an invented face.
10. **Voice A** = Kokoro am_michael (speed 1.0) converted with `tts/convert_voice.py` (reference `tts/voices/test_A_chatterbox.mp3`);
    word times from the Kokoro file (same timing): 306 of 312 words heard exactly; the 6 others ("Their commander, Major Patrick", "a ... and")
    are not used as cues except "Major Patrick Ferguson", whose time comes from its phrase start.
11. **V4 inputs sent to the parent** as soon as the word times existed (about 1 h 45 min in): the two sentences, their times, the cue-phrase
    times, 1920x1080 30 fps, and the atlas print: a 5400x4050 crop of the 1775 Mouzon map with "King Mountain" at 51 % / 45 %.
12. **V3 look = THE DESK ATLAS (one look, held):** the real 1775 map on a desk under lamp light; everything else is paper, wood, brass and
    thread: paper slips for dates, numbers and names, painted wooden blocks for the two sides, a brass pin that lands on "King Mountain",
    a red thread for the prisoners' march to Hillsborough, and REAL printed pages (Allaire's diary and Draper's page 340, printed 1881,
    Internet Archive) with a marker running over the line as it is spoken. Fonts and GSAP are local files; no registry block was needed
    (the grain, the light leak and the marker are a few lines of our own CSS; the registry versions load GSAP and fonts from a CDN).
    Sound: Epidemic Sound through its connector (music "Down to Seconds", Trevor Kowalski; 3 small effects) + our Jackson flintlock shots.
13. **Biggerstaff's on the 1775 map** is placed from its real position relative to King Mountain and the rivers (the map of 1775 has no such
    name); it is an approximate position on a period map, not a period label.
14. **The dive renderer's browser.** `dive/tools/frames18.mjs` (locked) looks for hyperframes' own headless Chrome, which this container's
    image does not have; a link to the installed headless shell (Playwright's, Chromium 1243) was placed where it looks. No locked file changed.
15. **Dive timing (V1):** `sw` 14.4, so that the LANDING (sw + 1.4 s) is ON "Kings Mountain" (15.80 s); the dive camera starts moving at about
    7 s. LOCK.md suggests a swap near 7 s after the opening line; this test puts "land on the word" first (the brief), within the lock's rule
    that only `sw` is a film's choice.
