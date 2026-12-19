# Hancock #26: decisions taken under the owner's pre-approval (brief research/START_BATTLE_26_HANCOCK.md)

Each decision: what, why. The owner pre-approved everything ("start creating, control the quality, and give it all the approval. I want a ready
video."); these are logged so he can overrule any of them.

1. **Pipeline = a copy of `stuart/`** (the newest film in the locked look; itself wayne -> custer -> longstreet): tools (paths repointed to
   hancock/; `finalize_hc.sh`, `render_hc.sh`), kit (`kit/js` + `kit/yt_kit.js` symlinks to marion's LOCKED files), lib, vendor, dive block.
   Stuart's scenes kept as patterns in `scenes-src-stuart-ref/`. Portraits copied from meade/ (hancock, meade, armistead, pickett, early, longstreet,
   gibbon, hunt, pettigrew, trimble, reynolds) and jackson/ (howard); lee, mcclellan, sickles, jackson from stuart.
2. **Sides and flags (Custer #23 pattern):** Hancock and the Union BLUE = kit side `"allies"`, nation `"us"` (the kit reads
   `us_flag_13star.png` = the US 34-star; `tools/flag_dates.py` swaps the 35-star into any 1864+ scene); Confederates RED = side `"british"`, nation
   `"gb"` (`gb_flag_1606.png` = the Confederate battle flag). THE ARMIES names both: "Union" blue, "Confederates" red.
3. **Move 3 = Pickett's Charge, 3 Jul 1863** (the brief's default; it is the searched topic and keeps moves 2-3 on one battlefield map). The
   Spotsylvania Mule Shoe (12 May 1864) gets one line in the ending.
4. **Maps (six slots of the locked builder):** lowcountry = `gwide` (Custer's z11, the dive start), santee = `gettys` (Custer's z14, the dive
   landing on Cemetery Hill), blackriver = `gburg` (NEW z15 battlefield close: Cemetery Hill to the Round Tops, Seminary Ridge), blackmingo = `wburg`
   (NEW z14 Williamsburg), congaree = `penwide` (Stuart's z11 Peninsula), edisto = `east` (Stuart's z8 overview). Brief: `MAP_BRIEF.md`.
   Reusing Custer's Gettysburg dive maps (already in marion/assets) keeps the Gettysburg look consistent with Custer #23 and saves a bake.
5. **Rendering:** local SwiftShader by default (brief: RunPod balance ~$0.50).
6. **Script v1.1** after FACTCHECK_C (1 WRONG fixed: Birney, not Hancock, took the III Corps -> "Meade put Hancock in charge of that end of the
   line"; ~20 HEDGE applied: Pickett's losses "about half" (= Longstreet #22), "about eight in ten" for the 1st Minnesota, "a battery" not six guns,
   "one of the most famous charges", no feigned retreat, no "Gentlemen, charge", Bingham's message hedged "as the officer later remembered it").
   Stakes line kept: "On the first of July, eighteen sixty-three, the Union army was one hill away from losing the battle of Gettysburg." (FACT_NOTES:
   NPS seminar paper: if Cemetery Hill fell, the rest of the Union line went with it; Howard: "the only tenable position"; Lee asked Ewell to take
   it "if practicable".) Move names 1 THE DAM, 2 THE FIVE MINUTES, 3 THE WALL; method card THE HANCOCK METHOD: TAKE WHAT THEY LEAVE · BUY THE
   MINUTES · STAND WHERE IT HITS. Human detail at the name slam: named after Winfield Scott. Set-up/pay-off: Armistead's farewell (background) ->
   the Angle (move 3).
7. **Narration:** 708.55 s (11:49) + 16 s tail = ~12:05. Voice A = Chatterbox conversion (`tts/convert_voice.py`, ref `tts/voices/test_A_chatterbox.mp3`,
   as earlier films; `owner_ref.wav` is not in the repo). Pronunciation: Magruder (PHON). Hook: stakes 0-13.2 s, promise "the same army broke
   Pickett's Charge" at ~14-18 s, name slam 57 s, move 1 at 1:48.
8. **Archive inserts** placed on still moments only (m1-10 lithograph "Hancock's charge, Williamsburg" c.1893, labelled as a lithograph; m2-1 end the
   Evergreen Cemetery gatehouse 1863; m3-7 Armistead; e-1 the 1880 poster) so no ledger or key beat is hidden. No PD 1st Minnesota image found.
9. **Opening:** dive file `dive/films/hancock.json` (gwide -> gettys, target Cemetery Hill, SW 8.0, K 2.0, landing 9.4 s, stamp ONE HILL AWAY on its
   words, no flag pins (flag pins cannot take a start time: Longstreet backlog avoided)). Dive frames + PLQ pass + seam + splice LOCAL (frames18 ~6 min).
   Known: ~0.3 s plaque/label ghost at the hand-off (locked seam code, = Stuart/Wayne backlog).
10. **Local renders:** `hyperframes render` must run with HYPERFRAMES_RENDER_DETACHED=1 (+ setsid) or it is cancelled when its launching shell
    exits (lesson). Masks `*_m_{water,land,swamp}.png` for gettys/gwide/penwide/east were not in git (gitignored): rebuilt approximately from the
    basemap colours by the scene agents. Locked sounds hard-linked from goosegreen (SOUND LOCK OK).
11. **Pilot** (hook-a..hook-b, 0-82.05 s, local SwiftShader): LOOK LOCK OK, 0 dark frames, flash sync 24/24, SOUND LOCK OK, -14.0 LUFS.
    Drift sheet `build/drift_pilot.jpg`.
12. **Pilot critics:** A LOOK 6.5 / REALISM 4.5 YES-with-fixes; B 6 / 6 YES-with-fixes, **stakes line PASS** ("On the first of July, eighteen
    sixty-three, the Union army was one hill away from losing the battle of Gettysburg."). Fixes applied to hook-a/b/c/d (gold name no longer clipped:
    letter-spacing pad; Pickett's line crosses the fields and breaks at the wall; Meade at the map edge "miles away"; "?" rider ends on Cemetery Hill;
    the fish-hook a real curve; note card "COULD FIGHT HERE" on its words; snap-cut captions = spoken words WILLIAMSBURG / GETTYSBURG / PICKETT'S
    CHARGE) and, pre-render, to the body (boxes no longer interleave in m1e, m2d, m3c-m3e; no "Copse of Trees" label (unspoken: a ring on "clump of
    trees"); note cards in the narrator's words). Not changed: painted relief on Custer's reused gettys/gwide (critic A #3: a re-bake + dive re-render;
    owner backlog, = Custer #23's look); the ~0.3 s plaque/label ghost at the seam (locked seam code). Audio unchanged (no long pauses measured;
    promise at ~17 s, as Stuart passed at 25-32 s).
13. **e1 Grant card** keeps Grant's exact words ("committed in battle a blunder") while the narration paraphrases them: quoting him wrongly on screen
    would be worse than a near-verbatim paraphrase.
14. **Thumbnail word HE CHOSE IT.** kept after critic 1 (support logged in FACT_NOTES: Meade's order gave Hancock the choice; Jordan/Tagg: "responsible
    for the decision to stand and fight at Gettysburg"). Titles A 89 / B 91 / C 93 (`youtube/TITLES.md`).
15. **Competitor found (thumbnail critic 2):** a "Winfield Hancock's 3 Greatest Tactical Moves | The General Who Broke Pickett's Charge" video
    (Gabriel Moulin, Nov 2026, ~12.5k views) exists, with a tan map + red band "HE HELD" thumbnail (the brief's "no Top 3 video on him" is out of
    date). Title A changed to "... | The Ridge Where Pickett's Charge Died" (vidIQ 88); thumbnail A pushed darker/cooler with a different layout so
    it does not read as a copy; B (navy) is the most distinct tile in the feed.
16. **Thumbnails** (A Back Door, B Grand Maneuver; backdrops + portrait repaints AI-made with vidIQ image generation, disclosed): critic 1 (vs
    references) r1 A 6.6 / B 6.8 -> r2 7.5 / 8.0 -> final 8.1 / **8.6**; critic 2 (vs the feed) r2 6.0 / 7.8 -> final 6.6 / **8.3** (A reads like the
    competitor tile at 168 px). One last unscored pass after the finals (A: painted troop clusters, one long arrow, cooler ground; B: flat arc, II
    Corps trefoil seal instead of sabres, labels off the timestamp corner). **Recommendation: B as MAIN** for Test & Compare (owner picks; 0c
    names A main by default). Publish: Sun 2026-12-27 14:00 UTC if the previous films did not flop.
17. **Container restart** mid-render (lost the queue; hook-c, hook-d, m1a, the spliced opening survived): restarted the other 21 scenes in two detached local queues (Stuart lesson 4).
18. Second container restart (00:00 UTC 19 Dec): 12/25 scenes done; the other 13 restarted in two queues.
19. FULL FILM r1 (2026-12-19): all 25 scenes rendered LOCALLY (SwiftShader, 2 workers; RunPod not used, no pods started). finalize_hc.sh ->
    build/hancock.mp4 724.5 s (12:04.5). True peak was -1.3 dBTP -> limiter on the audio only (alimiter 0.76, video stream-copied): -14.2 LUFS,
    TP -2.1 dBTP. LOOK LOCK OK; SOUND LOCK OK; dark hits 9 = method-card panels (checked by eye); flash sync 164/170: the 6 fails (m2d 12127,
    m3b 15792/15895/16208/16246/16251) are camera-pan false positives: the flash lands on its frame, the "frame before" warm pixels are the
    cream place label and box edges moving (checked by eye, build crops). Drift sheet build/drift_full_r1.jpg matches r22. Critics r1 launched.
20. ROUND 1 FIXES (critics r1: A LOOK 7.4 / REALISM 6.8; B STORY 7.5 / SOUND 7.0, STAKES PASS):
    - Script v1.3, partial re-voice (voice A splice, 6 paragraphs, film 714.4 s): m1-10 "on ground he had never seen" (Longstreet #22 phrase),
      m2-3 no second "could fight here" (card COULD NOT EASILY BE TAKEN = Hancock's 5:25 pm dispatch), m2-6 "But there was no time to bring them
      up. Instead, he found one regiment" (1d twist) + "turned to their colonel" ("rode" heard as "wrote"), m2-8 "eight out of every ten",
      e-1 Grant's true Memoirs wording, end CTA "the general who, by his own account, argued against Pickett's Charge" (= Longstreet #22 l.76).
    - Maps (map agent): gburg re-baked with only the 1863 woodlots in the gettys canopy style (open Pickett field), painted 2e relief (Cemetery
      Hill, Culp's, Cemetery Ridge, Round Tops, Seminary Ridge) on gburg + gettys, Plum Run / Stevens Run cut at the Angle. The agent also wrote
      the new art into marion/assets/gettys_m2.jpg (shared with Custer #23): RESTORED to the original; the new art was swapped in only while
      hancock/dive/tools/make_assets.py built hancock/dive/assets/ground_close.jpg.
    - Seam: the locked opening_seam_r22 / plate_track_r22 ECC fits failed on frames 274-285 (y-scale 1.6, shift -440 px -> mirrored plaque +
      double labels). Film-local copies tools/opening_seam_hc.py / plate_track_hc.py: identical except a failed fit falls back to the nearest
      later good fit (as the locked tool already does before FIT0). Look unchanged.
    - Scenes (2 agents): m1f dusk (no black units), card collisions (m1c, m1f, m2c Meade), m1d rain (kit RAIN, sourced), m2a plaque + volley
      band, m2d/m2e hatching (salient lost, pulled back at Plum Run), m2e odds (6 red vs 1 blue) + band volley + no trails, m3b-m3f date-only
      plaque after "Then the guns stopped" (no 1 pm through the charge), m3c one-front charge + "a mile wide" bracket + fences, guns moved out of
      words (m1c, m2d, m3c), tags 1.4x, e1 Grant card 42 px, hook-c trace/dust, hook-d rally one by one, hit-state carry-over (no flash at cuts).
    - Archive: headline JUNE 1861 · LOS ANGELES (was MAY 1862 Peninsula), LA 7.4 s, Armistead on his name, faces in frame (focus 0.2); m2-1 insert
      moved off the stakes line ("Lee wanted the high ground" .. "arrived."); m3-7 insert ends at "back to Hancock," (the map + REGRET note carry the rest).
    - Not changed (locked): the music bed level in voice gaps / tail (critic B fix 1: SOUND LOCK; music level is locked), the engine cannon cloud.
21. R2 BUILD (2026-12-19): the 17 changed scenes re-rendered locally (all rc=0; dark-scan hits = method-card panels, checked by eye).
    - Opening chain re-run with the new gburg/dive art. The seam's plate box (cream pixels top-left of the scene frame at SW+1.6 s) caught the
      cream "Gettysburg" label in r2 -> a dark box under the plaque + a stray "G" at ~9.2 s. opening_seam_hc.py now keeps only the largest
      cream component (the plaque). Fixed (seam re-run, no re-render). Left as is: a ~0.2 s ghost of the plaque text and a doubled
      "Gettysburg" during the locked 8.4-8.6 (+1 s SW) crossfade (the locked dissolve itself, as in r22).
    - R2 gate: LOOK LOCK OK, SOUND LOCK OK, -14.1 LUFS / TP -1.8 dBTP (limiter as r1), drift sheet matches r22 (build/drift_full_r2.jpg).
      The m2a red volley ripple (frames 9979-9983) fell under the m2-1 archive photo -> the insert now starts at "south of the town"
      (+1.7 s: the volley, the blue fall-back and the gold ring on the hill finish on the map). Re-assembled. Other flash-sync fails = the r1
      camera-pan false positives (m2d 12139, m3b 15897..16356); dark frames = method-card panels (checked by eye).
22. CRITICS ROUND 2 (on build/hancock_r2a.mp4): A LOOK 8.1 / REALISM 8.2 (r1 7.4 / 6.8), YES-with-fixes; B STORY+SYNC 8.1 / SOUND+READ
    7.6 (r1 7.5 / 7.0), YES-with-fixes, STAKES PASS. Reports critics/full_r2_criticA.md, full_r2_criticB.md.
    ROUND 3 FIXES (12 scenes re-rendered locally + re-assembly):
    - m1c-m1f: CLOCK0 showed the date plate instead of the pocket watch (113 s with no watch): now finds the watch via .hh (as m2e).
    - m3e: the missing REGRET note built (parchment "ARMISTEAD'S MESSAGE · AS REMEMBERED / a grievous injury, which he would always regret",
      the spoken words) on "a grievous injury", out before "Armistead died two days later"; the red trail off.
    - m2a: Cemetery Hill (now spoken on the map) gets the gold ring again + the carved label on its word.
    - m3b/m3c: PETTIGREW / TRIMBLE tags above the neighbouring boxes, nudged west. m3a/m3f: no lingering red trails (dust kept).
    - m2e: Hancock's order note 120 px west (clear of his banner); m2c: Meade's banner ~30 px SE (clear of Hancock's).
    - Archive: tools/archive_shots.py takes an optional "start" point (default = centre, unchanged); Hancock 1862 and Armistead portraits now
      open and end on the face (were chest / chin crops).
    Not done (time / locked / voice): music bed in gaps (SOUND LOCK); gap trims (voice timing); move 3 "But... instead" (re-voice);
    banner name plates (kit, every scene); Emmitsburg Road position + a longer charge advance (map + m3c rework); hook-a static 0-4 s.

## 23. Round-3 build + gate (2026-12-19)
- All 12 round-3 scenes re-rendered locally (rc=0); finalize OK; TP limiter (-1.3 -> -1.8 dBTP), -14.1 LUFS. Copy: build/hancock_r3.mp4.
- Gate: LOOK LOCK OK; SOUND LOCK OK; drift_full_r3.jpg matches r22; flash sync 161/167 (r2 156): the m2a volley now plays on the map. Remaining fails = the known m2d/m3b camera-pan false positives. The 11 "dark" frames are all method-card panels (checked by eye, same as r2).
- Critics A + B round 3 (final) launched on hancock_r3.mp4.

## 24. Critics round 3 (final) + last fixes (2026-12-19)
- Critic A r3: LOOK 8.5 / REALISM 8.3, SHIP YES-with-fixes. Critic B r3: STORY+SYNC 8.6 / SOUND+READ 7.9, SHIP YES, STAKES PASS.
- Fixed after r3 (no 4th critic round; max 3): m3a PETTIGREW / TRIMBLE tags (same offsets as m3b/m3c; both critics' #1) and m2a trail rays
  (trail false, dust only; critic A #2). Re-rendered m3a + m2a locally, then a final assembly + gate.
- Not done (logged in README open issues): m2a conifer map swap (map re-bake risk), m2c tag W, salient markers, m1f clock "That night",
  m3e static 4.7 s, hook pacing, re-voice items, kit name-plate size, locked audio holes.

## 25. Shipped (2026-12-19)
- Final gate: LOOK LOCK OK, SOUND LOCK OK, -14.1 LUFS / TP -1.8, flash 161/167 (known pan false positives), dark hits = method-card panels.
- Gofile https://gofile.io/d/QDtDW5jl (all md5 OK). PR #181 merged to main. RunPod unused.
