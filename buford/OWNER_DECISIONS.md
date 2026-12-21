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
