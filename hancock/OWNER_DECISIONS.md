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
