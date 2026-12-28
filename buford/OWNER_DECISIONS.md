# Buford #28: decisions taken under the owner's pre-approval (brief research/START_BATTLE_28_BUFORD.md)

Each decision: what, why. The owner pre-approved everything; these are logged so he can overrule any of them.

1. **Pipeline = a copy of `hancock/`** (the newest Top 3 film in the locked look; itself stuart -> wayne -> custer -> longstreet): tools (paths
   repointed to buford/; `finalize_bf.sh`), kit (`kit/js` + `kit/yt_kit.js` symlinks to marion's LOCKED files), lib, vendor, dive block. Hancock's
   scenes kept as patterns in `scenes-src-hancock-ref/`.
2. **Sides and flags (Custer/Hancock pattern):** Buford and the Union BLUE = kit side `"allies"`, nation `"us"` (US 34-star; every scene is before
   4 Jul 1863, so no 35-star swap); Confederates RED = `"british"`, nation `"gb"` (the Confederate battle flag). THE ARMIES names both.
3. **Moves:** 1 THE WARNING (Second Manassas, 29-30 Aug 1862: the Gainesville count "seventeen regiments, one battery, five hundred cavalry", the note
   that stopped with McDowell (Pope saw it ~7 pm; NOT "Pope ignored it"), plus the Lewis Ford rearguard (sourced: outnumbered by Robertson, driven
   across, the pursuit not pressed)); 2 THE FORD (Brandy Station, 9 Jun 1863: Beverly's Ford at ~4:30 in the fog, Davis, St. James Church, Yew Ridge vs
   Rooney Lee; figures = Stuart #25); 3 THE RIDGES (Gettysburg 30 Jun - 1 Jul 1863: ~2,700 dismounted troopers, layers Marsh Creek / Herr Ridge /
   McPherson's Ridge, ~2 hours until Reynolds's I Corps). Method card THE BUFORD METHOD: COUNT, DON'T GUESS · HIT THEM IN CAMP · TRADE GROUND FOR TIME.
   Ending: one short beat (typhoid, Lincoln's promotion dated 1 Jul, "Does he mean it?", 16 Dec 1863 at 37, the statue among Calef's guns).
4. **Set-up -> pay-off:** move 1's warning "stopped on the way up" -> move 3 "this time it had gone straight to a general who would act on it"
   (Reynolds). Second set-up: Ash Hollow 1855 with Henry Heth (background) -> Heth's division on 1 July (move 3).
5. **Phrasing (FACTS_B / FACTCHECK_C):** "he held the roads long enough for Reynolds to decide" (never "Buford picked Cemetery Hill"; his reports never
   mention it); "The devil's to pay" NOT used (memoir); Devin's "booming, skirmishers three deep" attributed to the 6th NY Cavalry history; "by
   tradition" for the first shot; "about twenty-seven hundred" (NPS wayside); morning losses not dramatised (fewer than 150 all day).
   FACTCHECK_C fixes applied: "right" (not "right to the regiment"), "the best in the war" (not "rings around"), "asked leave", "in the South",
   "That day, Buford was also hit", "Most of a Confederate corps", "His battery's six guns", "few would have blamed him".
6. **Stakes line (v1.2, after the first voice timing put the promise at ~27 s):** "In eighteen sixty-three, whoever held the ten roads of one small
   town would hold the ground for the biggest battle of the war: Gettysburg." Then "There, on the first of July, about twenty-seven hundred Union
   cavalrymen got off their horses, and fought on foot, against a Confederate infantry division of about seven thousand men." (promise ~15 s).
   Sources: NPS seminar "Ten roads met there, like the spokes on a wheel"; Gettysburg = the largest battle of the war. Not the Hancock or Meade line.
7. **Maps:** all six reused (no bake): gwide + gettys (Hancock/Custer), manassas + nva (Longstreet), brandy (Stuart), east. Caveat: the Chambersburg
   Pike baked on gettys runs 300-600 m south of the real one west of the Seminary; scenes march along the visible baked road and draw the ridges as
   live lines across it (self-consistent picture; the offset is invisible at film scale). Map proof `build/maps_proof.jpg`.
8. **Archive (LoC, PD):** Brady portrait of Buford (cleaned), Heth (scan was mirror-reversed: flipped), Lutheran Seminary 1863, McPherson's woods 1863,
   Forbes's Second Bull Run sketch (30 Aug 1862), Waud's Brandy Station sketch (the village, ~June 1863; labelled as such), Waud's Pope's army (from
   Longstreet #22). No PD photo of Buford with his staff and no period sketch of the 9 Jun fight exist on LoC. Headline card JUNE 1863 / THE ROAD TO
   GETTYSBURG. The background paragraph runs 33.8 s (brief: ~20 s): kept, because it carries the Heth set-up and the Pope link into move 1.
9. **Narration:** 774.6 s (12:55) + 16 s tail. Voice A = Chatterbox conversion (`tts/convert_voice.py`, ref `tts/voices/test_A_chatterbox.mp3`).
   Pronunciation (PHON, `tools/tts_names.py`): Heth = HEETH, Pleasonton = PLEZ-en-ton, cupola = KYOO-puh-luh, Carlisle = car-LILE.
10. **Rendering:** local SwiftShader by default (RunPod balance ~$0.50).
11. **Thumbnails:** word HE DISMOUNTED. on both. A tag "2,700 ON FOOT" kept (the whole division dismounted; the 1 in 4 horse-holders were on foot too, just behind the line), B twist "AND HELD OFF 7,000 INFANTRY", B arrow note "2 HOURS" (conservative: ~7:30 first shot to ~10:15 Reynolds). B icon labelled "THE SEMINARY" (not "HELD GETTYSBURG": the town fell that afternoon). Art = vidIQ image generation -> AI disclosure. Critic rounds in youtube/THUMB_NOTES.md.
12. **Thumbnail result:** 4 builds, 4 fresh critics; final A 7.5 (MAIN), B 6.5 (Test & Compare). Below the 8.5 target: logged as an open issue (critics contradicted each other between rounds).
13. **Dive gradeMatch:** kept Hancock's values after measuring: landed 3D frame (f0240, centre 900x600 at 1080p) mean RGB 106.4/110.1/59.2 vs the 2D hook-a frame at 8.0 s 106.2/110.3/60.9 (sd 3D 10.5/10.3/8.6, 2D 14.5/12.7/16.9 = map detail). make_assets.py now reads buford/assets (marion's gettys_m.jpg is a different map).
14. **Opening seam fix:** opening_seam_hc.py and plate_track_hc.py never checked the LAST ECC fit (frame SW+1.17 s); for Buford it was bad (shift -454/-409 px), so every rejected fit copied it -> mirrored edges, a doubled plaque, the plaque pushed off screen. Patched (film-local): a bad last fit falls back to the nearest good fit or identity. The landed 3D and 2D frames already match within ~1-2 % so identity is right here.
15. **Pilot fix (critic B):** hook-4 'But the night before, it looked hopeless.' read cold as 2 July after the 3 July flash-forward -> 'But on the thirtieth of June, it looked hopeless.' Re-voiced that sentence only (Kokoro am_michael -> voice A conversion), spliced at 37.20-39.73 s inside the old pause, so no later timing moves (backup audio/voice_owner_v1.wav). Basemap NOT re-baked for relief/woods (critic A#3): every rendered gettys scene depends on it; ridges shown as live ink lines + carved labels instead.
16. **Thumbnails (final, fixed-brief):** after the parent's check, one fixed critic brief (youtube/CRITIC_BRIEF_THUMBS.md) given unchanged to the same 2 critics for 3 rounds over A/B/C. Final A 8.2/8.1 (MAIN for both critics), B 7.8/7.4, C (Margins merge, real Brady photo, blue disc: red disc read Confederate) 7.5/7.6. Under the 8.5 target by ~0.3; logged open. Both critics' last shared fix (A arrow outline) applied without re-scoring. Captions kept true: no 'HELD GETTYSBURG' (the town fell that afternoon); B payoff 'HELD 2 HOURS'; C line 3 'GETTYSBURG · 1 JULY 1863' (not the Margins 'what history left out' line: this is a Top 3 film).
17. FULL BUILD r1 (2026-12-21): the 8 post-pilot scenes re-rendered locally (all rc=0); finalize_bf.sh now links the spliced opening
    (hook-a_open) as hook-a. Master 13:10.6 (790.6 s incl. 16 s tail). True-peak limiter on the master audio (4x oversampled, video
    stream-copied): -14.2 LUFS, TP -2.3 dBTP. LOOK LOCK OK; SOUND LOCK OK; drift_full_r1.jpg matches r22; flash sync 240/246 (fails m1d
    6528/6957/7039, m3e 19223/19294/19302: to check in critic round 1); dark hits 13 = the method-card panels (checked by eye, as Hancock).
    Chapters written from timing.json (assemble_full writes them only without VIDEO_ONLY).
18. FULL r1 critic fixes (2026-12-21, scene-fix agent; critics full_r1_criticA/B). Changed:
    - Seam (A1): tools/opening_seam_hc.py BF_PLATE_CUT (default on): the 2D plate replaces the tracked dive plate on ONE frame (SW+1.0) instead of the
      0.3 s dissolve (the two "1863" texts sat ~20 px apart: doubled for ~3 frames; checked on a scratch seam run: clean). hook-a: the blue boxes (the locked
      dive cannot draw blue pins) now arrive cleanly after the crossfade (SW+1.62, 0.45 s fade + settle) instead of ghosting in through it.
    - Archive (A2/A6): para 5 item 5 = John Pope's LoC Brady portrait (arch_pope.jpg, from jackson/, LoC 2018666476) on "John Pope gave him a general's
      star" (no third Buford); Buford items 2-3 focus/start y 0.35/0.34 (chin in frame); the 9.1 s Pope-retreat sketch split into two moves. m2-8 insert =
      arch_brandy_lift.jpg (paper flattened + levels, sepia), opening on the village. Both logged in assets/media/SOURCES.md.
    - Contact gaps (A3): NOT closed: critic A asked the opposite (the sides read as melee; pull Heth back ~1 box, as m3e at 645 s). Heth's line ~30 map px
      (~1 box) further W in m3d (end) + m3g, ~12 px in hook-c + hook-b cut 3 (on the creek bank). m3g: rc6 re-routed N of rc4, rc7 waits on the Pike (both
      crossed other boxes in their last-0.6 s dashes; m3e's archive photo covers the hand-off).
    - m2b (A4 / B1): the round white blob -> three thin soft haze bands laid along the Rappahannock through the ford (<= 42 %, off the boxes, gone on "out of
      the fog"); the 371.5 s gun (mid-sentence, over "stopped Buford") dropped, the 374.17 one kept in the real pause after "fields.".
    - end (A5): units + banner dim to 22 % while the question cards are up; THE ARMIES leaves 0.6 s before the cut (no key on the end screen).
    - Ripples (B2), each into a >= 0.6 s pause or off the words: hook-c 3 July volley 33.54 -> 36.50 (after "hills."; the charge now breaks on it); m3d V1
      (585.70) dropped (carbines open on "breech-loading carbines"), V4 595.26 -> 599.18; m3e red volley 640.74 -> 637.02 (after "act on it."); m3f Heth's
      volley 668.10 -> 664.15 (after "needed help now."); Ewell's 668.00 kept on its words (the only 0.41 s gap that carries its meaning), span 0.12.
    - m3g (B3): the impact boom on the first Union cannon shot dropped (its tail sat under "Then his troopers"); the flash, smoke and visible impact stay.
    - hook-b (B4/B7): snap cuts 65.34/69.46/76.49 -> 65.05/69.15/76.20 (hit inside the silent hole, before "At/At/And"); the Brandy cut drifts onto the
      ford then pushes into the camps on the charge, the rest of the column rides into the camp ground. hook-d (B7 + A nice 2): push-in + shrink-pulse on
      "it looked hopeless"; Buford's HQ box + backlit banner moved among his brigades NW of the town (was S of it), a real push onto it for the slam (hook-b
      frame 0 matched); the Union march arrows wider.
    - Readability (B8, non-locked only): CEMETERY HILL carved in hook-c on "the hills south of Gettysburg"; Herr / McPherson's Ridge labels 26 -> 34 px;
      RICKETTS / ROBERTSON / DEVIN tags x1.35-1.4.
    - e1 (B9): a 3-frame black cut on "Today" to the gettys map on McPherson's Ridge at the Pike (statue ring + four gun ticks there); plaque rolls to "Today".
      Build now: python3 kit/build_scene.py e1 east e-1 e-1 --borrow --inset gettys.
    - m1c: anchors re-timed to the re-voiced m1-4 (Porter 5.94, held 7.48 scene s) + the "But instead" beat (the note's road on to Pope draws and stops
      short, the note gives a halt pulse).
    - Nice-to-haves done: m1d units/hatch out BEFORE the Lewis Ford slide (slide starts T7+0.2) and no key gap (A3); plaque two-line "1863 / June" in m2a/m2b/
      m2e/m3a (A4); the bridge keeps 1862 until "In June eighteen sixty-three" (B).
    Declined: ledger rows / THE ARMIES / pocket-watch sub-lines 1.5x (locked HUD styling); Herbst Woods + Seminary overlays (new art; basemap not re-baked);
    gold-title plaque (harmless, our choice); m3f evening boxes NE of town (mid-fall-back at 676 s); promise at 16 s / hook-end silence / tail length (voice +
    audio timing, not scene work); dive white frame (locked v6 block).

19. **Full build r2 (2026-12-21).** 18 scenes re-rendered locally with the round-1 fixes, opening re-spliced (one-frame plate swap), film rebuilt:
    13:10.6, -14.1 LUFS, true peak -2.1 dBTP (4x-oversampled limiter after the mix). SOUND LOCK OK; LOOK LOCK OK; drift_full_r2 matches r22.
    Gate: 13 dark frames = method-card panels (checked by eye, known false positive); flash sync 226/236, the misses are the one-frame-early m1d/m3e
    volleys (sound now shifted 1 frame earlier to meet them) and the m3f volley whose first shots fire under the bottom edge of the dispatch card.
    Fix: the 1-frame SFX shift pushed a t=0 cue negative and crashed the mix; cue times are now clamped at 0 (`make_film_audio.py`).
    Critic round 2 launched (A look/realism vs r22, B stakes/story/sync/sound/readability).

20. **FULL r2 critic fixes (2026-12-21, scene-fix agent round 3; critics full_r2_criticA/B).** Changed:
    - Seam (A1, "Ggettysbuurg" 7.98-8.12 s): the 3D and 2D maps sit 5-12 px apart around the town (perspective, not an affine: every ECC fit is rejected,
      the warp is identity), so the SW+1.4..+1.63 crossfade doubled the label, the town and the roads. tools/opening_seam_hc.py BF_FLOW_ALIGN (default on):
      one smooth DIS optical-flow field (median of the crossfade frames, weighted on the 2D map's edges, limited to the town/label/road region lower right,
      |v| <= 14 px) bends the dive onto the 2D map, eased in over SW+0.8..+1.4; the crossfade then dissolves aligned art (checked on a scratch seam run:
      single label/town/roads on every frame 238-245; the dive block itself is untouched). Needs only the seam + splice re-run (no hook-a render).
    - Archive (A2): para 5 re-cut to the words. Buford: push-in (5.6 s), then a punch-in + slow push to the eyes (5.3 s, was a 6.1 s pull-out that read
      static); Heth on "Henry" (97.66, was 98.46) opening on his eyes (start y 0.26); the Waud sketch moved onto "The war split his own family..." as two
      moves (push onto the officer and smoke, then a wide pan right across the burning line), label "SECOND MANASSAS, 30 AUGUST 1862 · SKETCHED BY A. WAUD"
      (Pope's portrait sat on the half-brother line 12 s before his name and could read as the half-brother); Pope's portrait from 112.06 ("an old friend
      from the regular army"), its label waits for "John Pope" (label_at). tools/archive_shots.py: optional "zoom" ([z0, z1] or a pan zoom) and
      "label_at" keys; defaults unchanged. Total = the paragraph (35.19 s), no gaps.
    - m3f (A3): Devin's three boxes no longer fire at Early from the NE edge (that volley + smoke dropped; a pulse on "covered their flanks") and on "fell back
      with them" ride round the east and south of Cemetery Hill to the Union left beside Gamble (SW of the hill), where the division was that evening.
      (A4): the dispatch card moved to the lower right over the empty ground SE of the town (right 90, top 700): no box under it, Heth's volley visible.
    - m3d (B1): the 590.27 ripple (0.35 s gap, under "quick to reload") dropped; its hit on the red lead merges into the 591.47 volley.
    - m1c (re-voice "But instead of sending it on to Pope, McDowell held on to it."): Porter's banner + box and the Porter anchor removed (no longer spoken);
      W_.inst 3.88, held 6.56; the gold road toward Pope now draws on "of sending it on to Pope" and stops on "Pope", fades, the note's halt pulse on
      "McDowell held on to it", the note greys on "held on to it".
    - m3a: comment only ("Ten roads met at Gettysburg"; the anchor "Ten roads met" is unchanged): no re-render needed for the scene picture.
    - Nice-to-haves done: THE ARMIES out 2 s before the end cut (the r2 tail still showed it half faded); m3e framed up to ~70 map px higher (the top red box ~40-75 px inside the frame at 632-637 s, was clipped) through
      the Seminary / Hill beat (the red line was cut by the top edge at 637 s) and its "Buford + Reynolds's corps" key now arrives with the I Corps boxes
      (T_REY + 0.9, was ~7 s before them); e1 statue: a real slow push (1.75 -> 2.4) and the McPherson's Ridge label ~30 px higher off the gun ticks.
    Declined: hook-c legend "infantry division" over X boxes (one word, but a full hook-c re-render for a nice-to-have); m3e 19125 2-frame SFX nudge (audio
    timing, not scene work); Gettysburg 2D tree overlays (new art); hook-d sweep arrows; banner name tags 1.4x / hook-5 tags (locked banner kit); audio
    nice-to-haves (609.73 tail fade, 612 cue -4 dB, 675.87 ripple, promise/hook-end pauses: voice/audio work for the coordinator).
    LOOK LOCK OK; lint ok on every scene + the dive film.

21. **Full build r3 + critic round 3 (the last round) + final fixes.** r3 build (round-3 voice + scene fixes): 13:10.6 (790.57 s), -14.2 LUFS,
    TP -2.5 dBTP, LRA 2.7; SOUND LOCK OK; LOOK LOCK OK + lint; seam 7.3-8.5 s: one Gettysburg label / town / roads (flow align p99 14 px).
    Gate MP4: 13 dark frames = the method-card panels (checked by eye, as r2); flash sync 6 fails (m1d 6528/6957/7039, m3e 19111/19294/19302;
    r2 had 10), all audibly in sync per critic B r2/r3 = camera-pan / smoke false positives.
    Critics r3: A LOOK 8.6, REALISM 8.7, COOL 8.4, OVERALL **8.5**; B STAKES PASS, STORY+SYNC 8.8, SOUND 8.7, READABILITY 8.4, OVERALL **8.7**.
    Both at or above the 8.5 target. Applied after r3 (quick, one scene): m1c gold road to Pope rerouted east of McDowell's banner and north to the
    frame edge toward Pope (critic A #1: it speared the portrait); the courier's grey tween is a fromTo (critic B: one black frame at 190.23 s).
    m1c re-rendered, final finalize + limiter + 720p (`tools/queue_r5.sh`).
    Declined: gold ring over "urg" at 8.1-8.5 s (hook-c re-render for a nice-to-have); THE ARMIES on the clean end map 771-773 s (by design: the key
    is shown only on the clean map after the cards and leaves 2 s before the cut); promise at 16.06 s (1 s late, re-voice of the hook).

22. **Final build + delivery.** m1c re-rendered with the r3 fixes (road clear of the portrait, courier greys without a black frame; checked by eye);
    final 13:10.6, -14.2 LUFS, TP -2.5 dBTP, SOUND LOCK OK. Gofile https://gofile.io/d/eCpQuI4w (every md5 verified against the server).
    Chapters / film_length / PDF unchanged (length identical to r2/r3).

23. **Thumbnails remade fully AI-made (owner 2026-12-28, explicit request, not pre-approval):** the hand-built A/B/C were rejected ("the background
    should be AI generated, and overlays too"). Two rounds of complete vidIQ thumbnails with two critics; the owner said "Keep round two". New
    thumb_A/B/C.jpg; old kept as thumb_*_v1_handmade.jpg; details and open issues (B's two stars) in youtube/THUMB_NOTES.md. Metadata AI disclosure
    updated. The Gofile package (eCpQuI4w / wqWl2kDy) still holds the OLD thumbnails.
