# Battle 27 "After the Little Bighorn": decisions under the owner's pre-approval (brief research/START_BATTLE_27_LITTLEBIGHORN.md)

Each decision: what, why. The owner pre-approved everything; logged so the owner can overrule any of them.

## 0. Owner's confirmed plan (2026-12-19, relayed by the parent session)
- **Topic:** what happened after the Little Bighorn, In The Margins format, about 30 min, named chapters, the Black Hills award as the open
  loop (verify the facts and the current fund value).
- **Main title:** "The Lakota Won at Little Bighorn — So Why Did They Lose Everything?" (vidIQ 97, 2026-12-19: kept unchanged).
  B "Custer Lost at Little Bighorn — So What Happened to the Survivors?" (vidIQ 93); C "After Little Bighorn: What Happened to the Men Who
  Beat Custer?" (vidIQ 92). No wording tweak needed (A already scores highest).
- **Main thumbnail:** the Margins merge with a real Sitting Bull photograph on the red circle; caption THEY WON / THEN LOST IT ALL /
  "WHAT HISTORY LEFT OUT · 1876-1980". No Crazy Horse portrait (no authentic photo exists).
- Everything else in the brief stands.

## Decisions
1. **Pipeline = a copy of `hancock/`** (newest film in the locked r22 look): kit, lib, vendor, tools, dive block, hyperframes.json,
   SCENE_AGENT_BRIEF. Hancock scenes kept as patterns in `scenes-src-hancock-ref/`. Little Bighorn geo/map `lbh` from `custer/` (do not
   contradict Custer #23: ~600 men, three battalions, ~210 killed with Custer's five companies, "within a year ... the Black Hills").
2. **Research:** two Sonnet agents -> `research/FACT_NOTES.md` (part1 A-F battle/Reno Hill/news/campaign/Black Hills; part2 G-M Crazy Horse/
   Sitting Bull/Reno inquiry/battlefield/1980 award). Open loop verified: US v. Sioux Nation, 448 U.S. 371, decided 30 June 1980, 8-1
   (Blackmun; Rehnquist dissent); $17.1M + 5% simple interest since 1877 = about $105M total; "ripe and rank" = the Court of Claims (1975),
   quoted by the Court; fund $1.3B in 2011 (PBS NewsHour, 24 Aug 2011); Interior has published no current balance (ICT, Apr 2025), so the
   narration says "by the most recent public estimates ... well over a billion" (no "$2 billion").
3. **Script v1.1** (~4,500 words, target ~28-30 min): cold open (stakes -> 268 dead -> Black Hills taken -> the 1980 account as the open loop)
   + 8 chapters (THE GREASY GRASS, FORTY HOURS ON THE HILL, FIFTY-FOUR HOURS, SELL OR STARVE, THE WINTER WAR, CAMP ROBINSON, THE MEDICINE LINE,
   THE LAST STAND) + THE ACCOUNT (payoff). Subscribe asks at the start of ch2 (~4:30) and ch8 (~25 min), framed as the research promise.
   Stakes line: "In the summer of eighteen seventy-six, the Lakota and Cheyenne were about to win one of the greatest victories any Native
   people ever won over the United States Army, and within a year, lose the land they were fighting for." ("one of the greatest" per
   FACTCHECK_A and Custer #23 wording.) Wounded Knee: two sentences only. FACTCHECK_A: 2 WRONG fixed ("four words"; "almost fifty-seven
   years"), unsupported items cut (cannon disguised as wagons; Red Cloud deposed; the "impudence" quote), hedges applied.
4. **Pronunciation (PHON):** Lakota, Minneconjou, Rehnquist, Whittaker, Oglala, Anheuser-Busch.
5. **Scenes:** 33 map scenes by 5 Opus scene agents (A opening + k5d, B ch1-2, C ch3-4, D ch5-6, E ch7-8 + payoff), all `--borrow`, LOOK LOCK OK +
   lint. Native leaders as name tags only (no banners, no portraits on the map, no red-side flag); US officers as banners (custer, reno, terry,
   gibbon, crook, miles, mackenzie, sheridan). US flag = the 37-star (1876) for every scene (assets/media/us_flag_13star.png = us37).
6. **Archive:** 40+ PD photos (Wikimedia Commons, LoC, NARA, Smithsonian CC0; `assets/media/SOURCES.md`); designed headline / quote / dark cards
   (`tools/make_headline_lb.py`, `make_quote_cards_lb.py`); `archive.json` built by `tools/make_archive_lb.py` with each shot cut on its spoken cue
   (character position, min 2.6 s). Crazy Horse = a dark card "NO PHOTOGRAPH OF HIM EXISTS" (never an image). Crow Foot photo inserted on "his
   young son" (ch7-4). Commons throttled the download (429): no Gall Commons file (LoC Barry print used), no Far West photo (a period drawing).
7. **Opening:** dive `dive/films/littlebighorn.json` (lbwide -> lbh, sw 9.6, K 1.6, landing 11.0 s in the pause before "lose the land").
   Seam fix: every ECC fit from frame 322 to 335 was rejected (fit diverged on the scene's lodges/units) and the fallback copied frame 335's
   own bad fit (scale 2.2/3.2, shift -431 px) = a mirrored plaque + kaleidoscope clouds; the dive landKey already matches the 2D framing (checked
   side by side), so `tools/opening_seam_hc.py` now uses the identity for a rejected fit. Clean seam (checked frame by frame).
8. **Pipeline fixes:** `tools/make_film_audio.py` np.convolve -> scipy fftconvolve for long kernels (same result; the pilot mix went from >40 min
   to ~2 min); locked sfx hard-linked from goosegreen (SOUND LOCK OK); render page timeout 240 s (SwiftShader under load).
9. **Pilot** (c1 opening + c2 + c3 = 0-57.44 s, + k5d cannon clip, local SwiftShader, plain Kokoro voice while voice A converts): LOOK LOCK OK,
   0 dark frames, flash sync 22/22 + 2/2, SOUND LOCK OK, -14.0 LUFS. Drift sheet `build/drift_pilot.jpg`. Full render queue started in parallel.
10. **Thumbnails** A (Margins merge: night lbwide map, red route, real D. F. Barry c.1883 Sitting Bull photo on a red circle, THEY WON / THEN LOST
    IT ALL / WHAT HISTORY LEFT OUT · 1876-1980) and B (navy Grand Maneuver, same words, seal -> arrow -> Black Hills). Nothing AI-made.
11. **Pilot critics:** A LOOK 6 / REALISM 5 YES-with-fixes; B STORY+SYNC 7 / SOUND+READ 6.5 YES-with-fixes, **STAKES PASS** ("In the summer of
    eighteen seventy-six, the Lakota and Cheyenne were about to win one of the greatest victories any Native people ever won over the United
    States Army, and within a year, lose the land they were fighting for."). Fixes: painted 2e relief on lbh + lbwide (bluffs, Battle Ridge,
    Weir Point, Reno Hill, coulees; Wolf Mountains) incl. the dive art (`tools/relief_lb.py`); all lbh/lbwide scenes rebuilt (scenes hard-link the
    art at build time); c1 sw 9.6 -> 8.25 (camera moves from ~0.9 s, dive by ~6.5 s, village pins + route trace + stamp spread over 0-7 s); c2
    companies on Battle Ridge, loose warrior groups, Custer's banner on Last Stand Hill, spoken-only ledger; c3 real Black Hills outline red ->
    blue; k5d blizzard + guns on a hill + shots in pauses; THE ARMIES subs never name people before they are spoken; plaque tracker identity fix.
    Kept: no roads on the 1876 maps (none existed; critic A's "no roads" is the historical truth).
12. **c-2 re-voice (critic B #3, truth):** "In all, two hundred and sixty-eight Americans were killed. It was the worst defeat the United States
    Army ever suffered in the wars on the Great Plains." (St. Clair's defeat, 1791, was worse than the Little Bighorn, so "the Indian Wars" was
    dropped.) Fixed-slot re-voice (`tools/revoice_fixed.py`, 18.67 s in its 18.78 s slot; no other timing moved) + voice A splice of that paragraph
    only (`tools/splice_fixed_A.py`).
13. **Voice A** complete: `audio/voice_owner.wav` 1668.94 s (Chatterbox conversion of the Kokoro narration, ref test_A_chatterbox.mp3).
14. **Packaging** text + PDF guide (`youtube/`): description with chapters, sources as plain text (no links), AI-narration disclosure, music credit.
15. **Thumbnails final** (3 critic rounds + one unscored nit pass): critic 1 (references) A **8.6** / B 8.3; critic 2 (feed) A 8.0 / B **8.7**.
    A stays MAIN (the owner's choice: the Margins merge with the real Sitting Bull photo). Critic 2 recommends B as the Test & Compare default
    (it stands out most in the real feed; A's layout reads close to In The Margins: copy risk 7.5/10): flagged to the owner, not applied.
    Changes for truth: the Black Hills mound was removed from A's map (the real hills are ~300 km away); the red route now runs east-south-east
    off the map to a "TO THE BLACK HILLS" tag. A: warm painted lbwide map, big unit blocks, oxblood circle with a gold ring. B: navy, LOST IT ALL
    in heavy red Anton, 1876 seal -> gold arc -> greyed Black Hills with an 1877 seal.
16. **Full-film critics:**
    | Round | Critic A (look vs r22 / realism) | Critic B (story+sync / sound+readability) |
    |---|---|---|
    | pilot | 6 / 5 | 7 / 6.5 (STAKES PASS) |
    | 1 | 7.5 / 7.0 YES-with-fixes | 8.0 / 7.5 YES-with-fixes (STAKES PASS) |
    | 2 | 8.3 / 8.2 SHIP YES-with-fixes | 8.6 / 8.5 SHIP YES-with-fixes (STAKES PASS) |
    | 3 (final) | **8.7 / 8.6 SHIP YES-with-fixes** | **8.9 / 8.6 SHIP YES-with-fixes (STAKES PASS)** |
    Round fixes: r1 = re-voice ch5-5 (pause for the cannon, "Few men died on either side." cut) + ch7-1 (Saskatchewan), archive re-cut
    (headlines on their words, no 1876 "MASSACRED" page on screen, fewer repeats), 17 scenes (sides never touch, Camp Robinson painted post,
    Wounded Knee + Standing Rock without gunfire, payoff cues on words, red hatch, fire band). r2 = hatch redder, tan buildings, timing beats,
    ch7-3 restructured, masthead crop + editorial quote card. Post-r3 (no 4th round, max 3): Buffalo Bill / Custer 1864 framing, ch3-4 + ch7-3
    cue offsets, Reno card split, segment cache keyed on photo files (r3's ch3-2 reused a stale segment), k5e tag, p2 slow push.
    Not done (locked / owner backlog): ~0.2 s doubled "1876" plaque in the locked seam dissolve (~9.4 s); frame 0 = the locked dive fade-in;
    c1 tipi rows; no roads on the 1876 maps (none existed); no Walsh photo (Commons throttled all session); hook stamp / carved labels small on
    a phone (kit sizes); "animadversion" not re-voiced (heard correctly by critic A).
