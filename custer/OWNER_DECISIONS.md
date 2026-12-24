# Custer #23: decisions taken under the owner's pre-approval (brief research/START_BATTLE_23_CUSTER.md)

Each decision: what, why. The owner pre-approved everything ("Give my approval ... continue till it finish it"); these are logged so he can
overrule any of them.

1. **Hook = East Cavalry Field (move 1's story).** Stakes: Pickett's Charge goes at the Union centre while Stuart's cavalry rides for the
   Union rear, three miles east of the town (Stuart's aim hedged in FACT_NOTES: "historians debate the plan"). The promise as a result by ~15 s
   ("threw Jeb Stuart back, and he never reached the Union rear"); back into the danger (the great mounted column at ~3 PM); the turn = a general
   who had worn his star for four days; ONE human detail = last in his West Point class (34th of 34, [V]). Never "Last Stand" in hook or title.
2. **Move names:** 1 THE COUNTERCHARGE (East Cavalry Field, 3 Jul 1863), 2 THE SWEEP (Cedar Creek, 19 Oct 1864), 3 THE LAST ROAD
   (Appomattox Station, 8-9 Apr 1865). Method card THE CUSTER METHOD: STRIKE TOGETHER · HIT THE REAR · GET THERE FIRST. The Little Bighorn
   ending is told as the opposite of all three (split his force, rode at a village he had not measured, raced ahead where no help could reach him).
3. **Move 2 = Cedar Creek, not Third Winchester** (FACTCHECK_B: Winchester was a whole-army day; Custer's brigade was one part). Custer's role is
   worded exactly as the NPS "Union counterattack" page has it: his cavalry "came sweeping in beyond the Confederate left and turned that retreat
   into a panic". Sheridan's ride is one supporting beat; no "twenty miles"; no "lifted Sheridan" story (unverified). Winchester gets one line in
   the bridge. Tom's Brook (Rosser, the West Point friend) is the set-up; Rosser across from Custer again at dawn is the pay-off.
4. **Sides / flags (the red-side flag was changed to the First National on 2026-12-23, decision 27):** Union (Custer) BLUE = kit side "allies", nation "us"; Confederates RED = "british", nation "gb". The kit draws the "us" flag
   from `assets/media/us_flag_13star.png` (here: US 34-star; `tools/flag_dates.py` swaps a scene's copy to the 35-star for 1864-65 and the 37-star
   for 1876) and the "gb" flag from `gb_flag_1606.png` (here: the Confederate battle flag, drawn by us, `csa_battle_flag.png`), as the brief
   asks. At the Little Bighorn: 7th Cavalry BLUE, Lakota / Cheyenne / Arapaho RED, named in THE ARMIES; no flag and no portrait for the Native
   side (no period photographs of Crazy Horse exist; no national flag).
5. **Maps:** `gwide` (z11 wide, the dive start), `gettys` (z14: town, Cemetery Ridge and East Cavalry Field on one map, the dive landing 8x
   inside gwide), `east` (z9 overview PA-MD-VA), `cedar` (z13), `appo` (z14), `lbh` (z14). The locked builder only knows Marion's six slot names:
   `tools/map_slots.py` writes them (as Longstreet did): lowcountry = gwide, santee = gettys, blackriver = cedar, blackmingo = appo,
   congaree = lbh, edisto = east.
6. **Length:** ~1,850 words (~12 min of narration + the end tail). The brief asked 1,900-2,000; the fact-checked material did not support
   padding (several tempting numbers are unverified: Michigan Brigade strength, the "111 guns / 65 flags", Sheridan's table note).
7. **Unverified, not used:** "the youngest general" (we say "one of the youngest"), the Sheridan-to-Libbie note quote, the "111 guns / 65
   flags" claim, Custer hitting "Gordon's flank" at Cedar Creek, the salute before Tom's Brook, Spangler's Mill.
8. **Cedar Creek fog is spoken, not drawn.** The kit has no fog asset for a new map and a white veil is a look change (lock), so m2b shows
   dawn light only while the narration says "out of a thick fog" (fog confirmed by NPS).
9. **K = 1.2 in the dive film file** (Longstreet 2.9): at higher K the v6 camera showed empty void above gwide's top edge (Gettysburg sits
   ~410 px below it). Content value of the film file; lint-dive OK. gradeMatch measured on the first dive pass (landed frame 252 vs hook-a 252).
10. **Gold slam text "GEORGE A. CUSTER"** (16 letters, like JAMES LONGSTREET): the full name clipped in the locked title's fit-to-width.
11. **hook-c cannon moved to the pause after "afternoon,"** so its cloud lives ~3 s on screen (the r22 golden compares +1 / +3 s).
12. **Walker's artillery park drawn NE of the station by the station road** (GEO point unverified; script "right beside the station").
13. Pilot = hook-a (dive + seam) + hook-c (cannon) + hook-d (volleys), 0-43.66 s. RunPod: one A5000 community pod ($0.16/h), terminated.
14. **Pilot round 1: critic A 6.5 / 5.5 NO, critic B 7 / 7 YES-with-fixes** (`critics/pilot_critic*.md`). Fixes for pilot 2: gwide re-baked with
    its centre moved north (39.78,-77.10) so the dive's K goes back to ~2.9 (no giant "Gettysburg"); plate track re-made smooth; hook volleys
    with the target ~70-90 px from the line + 18-22 shots (smoke at r22 size); one basemap look across hook-a -> hook-c -> hook-d; hook-c with
    NO impact boom (it landed on "it looked"; Longstreet's hook-c had none); the gun on open ground; the fresh regiment marches in, the "?" banner
    on "a general"; plaque on "eighteen sixty-three". The same volley-distance / cut-continuity audit on every body scene.
15. **Volley level gate (first ripple +2.9 vs +4.7 +-1.5; later ripple +2.0 vs -0.2 +-1.5):** our volleys fire in voice pauses, so the locked
    voice-duck does not act; the mix is locked and unchanged. Critic B by ear: right level, no word masked. Shot counts per volley come down
    (content), which moves both numbers toward r22.
16. **Body-scene audit after pilot round 1 (11 scenes changed):** muzzle-to-target ~65-85 px (was 117-154), K = 1/scale at each volley,
    same-map cuts now continue frame to frame, m1d column widened into twos, impact booms that landed on words dropped (fire cues stay in pauses).
17. **Lock limit, owner backlog:** the locked engine's burst ray-march stops a burst only at RED boxes, so a Confederate (red) volley at blue
    boxes always throws the full 60-90 px burst however close the target is (m1b, m2b, m2c, m3c red volleys). r22 only had blue firing at red.
    Fixing it changes a locked file, so it is NOT done (backlog for the owner); the red volleys are kept short.
18. **Pilot 2 hook fixes:** dive K = 2.0 (the re-baked gwide still showed void above the frame at 2.1-2.9; at 2.0 the baked "Gettysburg" is
    ~75 px tall, was 270), closeBox/target/landKey re-derived, gradeMatch re-measured; plaque "July 1863" on "eighteen sixty-three"; Stuart's
    ride shown as three timed red pins + a trace that ends before the clouds. hook-a: the close gettys look after the landing (one woods style
    into hook-c/hook-d), red boxes halt ~80 screen px from the Michigan line, 22 + 18 shots; the volley ripple is the locked 4-clump ripple
    with the per-shot spread scaled to this map's camera (a scene-side wrapper of BW.musketShot calls, content positions only; lint OK).
    hook-c: no impact boom; gun on open ground east of the line. hook-d continues hook-c's last frame; Stuart's banner stays on Cress Ridge.
19. **Dive close ground = the gettys close-look art** (`marion/assets/gettys_m2.jpg` = a copy of `custer/assets/gettys_m_close.jpg`; the locked
    make_assets.py takes the highest map version): the 2D hook-a lands on the close look, and with the ink art underneath the seam's ECC fit
    drifted ~50-75 px and the plaque doubled. With matching art the plaque reads once through the seam (a faint sliver at the top edge for
    ~0.3 s). The dive is rendered locally with frames18.mjs (SwiftShader, as r22's own dive frames), ~6 min for 276 frames.
20. Body scenes (14) rendered on RunPod (WORKERS=1, A4000/A5000), dark-frame scan: the only hits are the kit's dark card panels (method,
    guns, ledger cards), checked by eye.
21. **Pilot round 2: critic A 7.5 / 6.5 YES, critic B 8 / 8 YES** (`critics/pilot2_critic*.md`). Full render go. Remaining content fixes go into
    one hook polish pass (hook-a/c/d + the dive film's ride pins), re-rendered before final assembly without a third pilot (critic A's advice).
    Frame 0 is the locked dive's dark fade-in frame: r22's frame 0 is the same (mean 23 vs ours 26), so it is the reference, not a defect.
    Owner backlog (critic A): LOCK section 3 could tell films to cut the wide map so the dive K stays at 2-3 (a low K enlarges anchor houses).
22. **Full film round 1: critic A 7.8 / 7.3 NO, critic B 8.0 / 8.0 NO** (`critics/full_r1_critic*.md`, drift sheet `build/drift_full_r1.jpg`).
    Gate: LOOK LOCK OK, flash 217/224, dark hits = card panels / intended night. Round-1 fixes in three agents (hook-c/d/b; move 1; moves 2-3 +
    ending) + archive fixes (Custer's face framed in the Brady photo, caption without Libbie's name (she is first named in move 3); the Waud
    sketch captioned as Falling Waters). Cards say "ABOUT" instead of "~" (the tilde reads as a minus on a phone). The m1b "battery duel" is
    shown as visible guns + an exchange pulse, not fired (m1b carries the musket preset; one smoke preset per scene).
23. **Cannon cloud size in m1d / m3b kept at the lock's K = 1 / camera scale.** A fix agent set m1d's K to 1/4.4 to shrink the clouds to hook-c's
    size; that is tuning the look (forbidden), so it was reverted. The clouds are bigger than hook-c's because they live 6-10 s on screen (hook-c
    cuts at ~3 s), which is the locked cloud's growth. Owner backlog if the owner wants shorter-lived cannon clouds in a film.
24. **Full film round 2 build:** all 17 changed scenes re-rendered on RunPod (WORKERS=1; two A4000/A5000 pods in parallel for moves 2-3,
    terminated, pod list empty; balance $2.74, ~$1.16 spent so far). Gate: LOOK LOCK OK, **flash sync 225 / 225** (round 1: 217 / 224), SOUND LOCK
    OK, -14.2 LUFS, TP -2.6 dBTP. The dark-frame detector's 16 hits are the kit's card panels and hook-b's intended dark "died / won" hold
    (checked by eye), so the gate's MP4 FAIL line is that known false positive (as Longstreet). Drift sheet `build/drift_full_r2.jpg`.
    The m3b ledger reads "NEARLY 1,000 PRISONERS" (the spoken word) instead of "ABOUT". hook-c keeps mpu 8 (pilot-approved).
25. **Round-2 fixes and round 3 (the last critic round): critic A 8.6 / 8.5 YES, critic B 8.8 / 8.7 YES.** Fixes: archive shot 4 = a
    Custer-only crop of the New York 1864 portrait (pull-out from his face, label "CUSTER IN NEW YORK · 1864", Libbie not shown before move 3);
    hook-d flank holds the Hanover Road line until "straight at the Union guns"; m1a no black flash; m2a Tom's Brook chase; m2c Dusk watch, bigger
    bridge break, trapped wagons grey, "running" arrow on its word, lower-third cards; m3b lower-third card, trains roll out; m3c ledger alone ~4 s.
    Gate: LOOK LOCK OK, flash 225 / 225, SOUND LOCK OK, -14.2 LUFS, TP -2.5 dBTP; dark hits = card panels + hook-b dark hold. Drift sheet
    `build/drift_full_r3.jpg`. RunPod total about $1.32 (balance $2.58), pod list empty.
    **Open polish (not blocking, owner's call for a v2):** Tom's Brook still reads as two columns side by side (A1); near-empty scene openings at
    2:10, 8:40, 10:30 (A2/B N4); the archive close crop is soft (894 px source, A3/B N5); APRIL 1865 plaque ~5 s over the Cedar Creek map before
    Move 3 (A4); the Appomattox artillery park reads as an L, not an arc (A5); the Cedar Creek Confederate casualty line ~1.2 s (B N1); the
    19 October roll ~1 s over the Tom's Brook boxes (B N2); the baked "Washington" label beside the Valley banners (B N3).
26. **v2 opening (owner 2026-12-06: the hook had NO STAKES; STYLE_LOCK 1a STAKES TEST, research/HOOK_STAKES_AUDIT.md).** hook-1 re-voiced in
    voice A: "In July eighteen sixty-three, the Union army could be broken at Gettysburg: Pickett's Charge hit its front, Lee's cavalry rode for
    its back, three miles east of the town." (Kokoro am_michael, atempo 1.06 -> 11.05 s, converted to voice A, spliced into 0-11.63 s; hook-2
    unchanged). Stakes test (self-check): PASS: the main clause of the first sentence names what could be lost (the Union army at Gettysburg);
    swap test: only this story has Pickett's front + the cavalry at the back. Dive (films/custer.json): the PICKETT'S CHARGE drop + stamp on its
    words (5.32 s, stamp to 7.0); the red cavalry pins + RIDE trace (5.4-6.45 s) DROPPED (they came ~1.5 s before "Lee's cavalry rode for its
    back" at 7.18 s, after the swap); the ride is shown by hook-a's red arrow after the landing. The optional blue-box pulse on "could be broken"
    is not done (the dive pins have no pulse; the Union boxes are on screen from frame 0). Plate track reused (camera and landing unchanged);
    the seam matches v1 frame for frame. hook-a re-rendered on one pod (A4000, WORKERS=1, ~$0.05, terminated); dive rendered locally.
    Audio: the full film mix rebuilt (same loudness gain +8.2 dB as v1; only 0-20 s differs, the voice-keyed ducking around the new line).
    Gate v2: LOOK LOCK OK, flash 225 / 225, SOUND LOCK OK, -14.2 LUFS, TP -2.5 dBTP; dark = the same card panels as v1.
27. **FLAG FIX v2-flagfix (owner rule, restated 2026-12-23: the Confederate flag is the First National only; brief
    `research/START_FLAG_FIX_2026-12-23.md`).** The red-side slot `assets/media/gb_flag_1606.png` held the battle flag (decision 4); it now
    holds the First National (`csa1_13_flag.png`, md5 db3deb95...). `csa_battle_flag.png` stays in the repo unused and is removed from every
    built scene. It showed in 22 places: the pennant under 19 Confederate generals' banners in 15 scenes (hook-a, hook-b x2, hook-c, hook-d,
    m1a x3, m1b, m1d, m1e, m2a x2, m2b, m2b2, m2c, m3a, m3c, sub), the red side flag in hook-a (x2) and the red flag pin of the opening dive.
    Thumbnails A/B, the thumbnail sheet and the guide PDF show no flag: not rebuilt. Nothing else changed (script, timing, look, packaging).
    Gofile's download side was unreachable from the build machine (5 tries over 20 min), so the film was rebuilt from the repo instead of
    spliced: maps re-baked (byte-identical where a committed copy exists; Gettysburg from the delivered copies in `marion/assets`), Kokoro
    narration regenerated (every paragraph within 0.01 s of `audio/timing.json`, hook-1 at atempo 1.06 as in v2) and converted to voice A
    again, all 18 scenes rendered locally (`tools/build_all_flagfix.sh`, render queue), the dive re-rendered with the committed plate track,
    same seam, same mix chain. Result: 21351 frames / 711.72 s, identical to v2 to the frame. Gate (`build/gate_flagfix.log`): LOOK LOCK OK,
    flash 225 / 225, dark = the same card panels as v2, SOUND LOCK OK, -14.1 LUFS (gain +8.1 dB; v2 +8.2), qa_gates = only the designed
    dark cut-ins and the end-screen hold, no battle-flag file in any built scene. Before/after sheet of every banner: `build/sheet-flagfix.jpg`
    (`tools/flagfix/` at the repo root; two "before" stills, m2b and m3c, could not be made, the scenes are too heavy for a single still).
    NOT identical to v2: the voice A conversion is a new run (same words and timing, not the same samples; true peak -1.2 dBTP, v2 -2.5),
    and the scenes were rendered locally (hyperframes 0.10.65, chrome 159) instead of partly on RunPod.
28. **Thumbnails remade in the film's look (owner 2026-12-24: "I don't like the thumbnails, remake them, use the film's look ... run it through the critics").** "The 3 one" was read as all three variants. C = MAIN (both critics' pick), A + B = Test & Compare. Same word HE CORNERED LEE. No AI images. Four critic rounds: C 7.8 / 7.9 in the last scored round (target 8.5 not reached); small fixes after it not re-scored. `youtube/THUMB_FILM_NOTES.md`.
