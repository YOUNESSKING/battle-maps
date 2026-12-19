# Hancock FULL r2: CRITIC B (story + sync / sound + readability incl. phone)

Film: `hancock/build/hancock_r2a.mp4` (1080p30, 730.4 s = voice 714.4 s + 16 s tail). Method: faster-whisper base.en word times on
`audio/voice.wav` AND on the film mix (masking check); 1 fps contact sheets of the whole film (12 sheets); 0.5 s strips at 48.5-58 and
616-636; full-res stills (42 frames: hook, archive, m2-1, m2-2/3, m3-7, ending); a 640x360 phone sheet of 12 key frames; 100 ms RMS of
the mix vs voice.wav at every section gap, snap cut, the tail and all 19 cannon clusters in `build/full_shots.json`; per-paragraph
active voice level (splice check); ebur128. Scratch: `/tmp/claude-0/critB_hc_r2/`.

## STAKES TEST
First spoken sentence (0.00-7.48 s): **"On the first of July, eighteen sixty-three, the Union army was one hill away from losing the battle of
Gettysburg."** **PASS.** It states what was about to be lost (the battle, hanging on one hill), is written for this story (Custer #23 opens on
Pickett's Charge + the cavalry in the rear, Stuart #25 on a different stake), and ends on the place name. Unchanged flaw: the 1.06 s pause
after "1863" (2.28-3.36) before the stake arrives.

## Loudness / splice
-14.1 LUFS integrated, TP -1.8 dBTP, LRA 4.8 (r1 -14.2 / -2.1 / 4.9). The six re-voiced paragraphs sit at -22.6..-23.6 dB active level like
every other paragraph (-22.5..-23.6): no level jump, no audible seam. Whisper on the **mix** transcribes every re-voiced line and every word next
to a gun correctly ("turned to their colonel", "about 8 out of every 10", "on ground he had never seen", the Grant wording, the CTA).

## r1 fix status

| # | r1 fix | Status in r2 |
|---|---|---|
| 1 | Audio holes at cuts, gaps, tail | **NOT FIXED (locked, owner decision 20)**. Unchanged: hook flash 13.3-13.7 -41..-45 dB; snap cut 1 **62.2-62.4 -57..-60 dB**; snap 2 70.6 -49; snap 3 73.7 -48; hook->archive 80.6-82.0 -42..-51; archive->m1 -45; m2->m3 492.4-493.7 -45; m3->end 656.1-657.4 -47; tail 714.5-730 **-45..-49 dB for 16 s**. Median mix in voice pauses -42.4 dB (r1 -43). Gap-trim alternative below (fix 4). |
| 2 | m2-1 stakes line over the gatehouse photo | **FIXED** (photo 332.9-339.6 on "Lee wanted .. arrived."; "In other words" 339.86 on the map). But see new issue N2: the map under it never marks Cemetery Hill. Known: photo start to move +1.7 s for the volley. |
| 3 | hook-3b static 49-53, line late, card ~1 s | **PARTLY.** Rally now moves: banner climbs 48.5-50, boxes highlight/form one by one 51.5-52.5 ("rallied" 50.80: ~0.7 s late, acceptable), pull-back + fish-hook trace 53.0. "COULD FIGHT HERE" still readable only 56.0-~57.0 (voice-bound: "His name was" 57.13). |
| 4 | End CTA over-promises Longstreet | **FIXED.** "If you want to meet the general who, by his own account, argued against Pickett's Charge, watch our film on James Longstreet next" (704.96-712.2); NEXT JAMES LONGSTREET on 711.5. Honest: Longstreet #22 l.76 says "by his own account, he urged Lee to swing around the Union flank... Lee chose to attack" (it frames it as the whole battle, not 3 July only, but no contradiction). |
| 5 | Background archive (headline, timing, faces) | **PARTLY.** (a) FIXED: headline "JUNE 1861 · LOS ANGELES / ARMY OFFICERS RESIGN TO GO SOUTH". (b) FIXED: LA lithograph ~89.6-96.9, Armistead + label on "Armistead" (97.70). (c) **NOT FIXED for Armistead**: 97.8-100.6 the frame shows beard, collar and chest, the eyes are cut off at the top for ~3 s while the label names him (full-res 97.8, 100.5). Hancock 84.0: eyes at the very top edge, forehead cut (borderline). Focus [0.5,0.2] does not frame the eyes on this photo. Block still 25.7 s. |
| 6 | m3-7 Armistead insert 16 s | **PARTLY / new hole.** Insert now 617.1-~623.8 (6.7 s, eyes cut 617-619 again, same as 5c). But the "WOULD ALWAYS REGRET" note that OWNER_DECISIONS 20 says "carries the rest" **does not exist**: `scenes-src/m3e.js` still says "no cards... in that window" and was not re-rendered. See N1. |
| 7 | Clock plaque 1:00 pm through the charge | **FIXED** (clock plaque 522-546, date-only "3 July" from "Then the guns stopped" 545.7 on). Move 1 "11:00 IN THE MORNING" still shown under "Hancock held on, for hours, in drenching rain" (231-241) until the 5:10 roll: minor, as in r1. |
| 8 | Hook pacing (promise 17.8 s, hook 82 s) | **NOT FIXED.** Hook voice untouched: 1.06 s pause after "1863", 0.66 s after "Gettysburg."; "broke Pickett's Charge" 17.76; title out ~81, move 1 at 107.7 (1:48). |
| 9 | Phone readability | **PARTLY.** Better at 640x360: 1ST MINNESOTA, VERMONT, 262 MEN, NAMED AFTER WINFIELD SCOTT, MILES AWAY, COULD FIGHT HERE, NEXT JAMES LONGSTREET read cleanly; Grant quote now two balanced lines. Still failing: **carved "Cemetery Hill" (12.3) thin and faint** (the stake's place); all banner name plates (GEORGE MEADE, OLIVER O. HOWARD, WINFIELD SCOTT HANCOCK, ROBERT E. LEE, GEORGE PICKETT) ~5 px on a phone; Grant quote still light italic at roughly 26-28 px with a ~12 px attribution (689); ONE HILL AWAY (5.0) small. New: at 512 the PETTIGREW / TRIMBLE tags are half-covered by red boxes ("PETTIGR", "TRIMBL"). |
| 10 | Gun tails under words | **FIXED (mostly).** 406.13 shot dropped (404.6 only; "Longstreet's" +2.2 s); every cannon now >= 0.38 s before the next word (closest: 543.8 -> "He kept riding" +0.38, 560.8 -> "they" +0.40, 526.5 -> "For" +0.42, 198.2 -> "and" +0.42). Whisper on the mix hears every one of those words. |
| 11 | Move 2 re-tells the hook | **PARTLY.** Second "could fight here" quote card gone; the note is now the new 5:25 pm dispatch "COULD NOT EASILY BE TAKEN" (380.5, on its word). m2-2/m2-3 still re-walk "rode onto the hill / stopped running men / fish-hook / fight here" (~30 s), but there is now one new fact per beat. Acceptable. |
| 12 | Voice ambiguities | **FIXED.** "turned to their colonel" (447.7), "about eight out of every ten" (477.1); both transcribed right on the mix. Small new one: "Then the guns stopped" (545.7) is heard as "Then the **gun** stopped" on voice AND mix (s swallowed by "stopped"). |
| 13 | First Minnesota odds | **FIXED (mostly).** One blue box with a 1.4x 1ST MINNESOTA tag vs six red boxes (442), 262 MEN / ABOUT 1,600 ALABAMIANS on their words, the charge with smoke 458-463, FIVE MINUTES on its word. Red boxes are still the same size as the blue one. |
| 14 | Drenching rain on a dry map | **PARTLY.** Faint rain streaks are present at full-res (240), invisible at phone size; no grey light. |
| 15 | Opening 0-4 static, no day on plaque | **NOT FIXED** (hook-a not re-rendered): boxes still at rest 0-4.2, first text ONE HILL AWAY 4.8, plaque "July 1863" without the day under "first of July" until ~13.8. |
| 16 | Grant quote voice vs card | **FIXED** (voice now says the Memoirs wording; card matches, in ~687.5, out 692.7). |
| 17 | "But... instead" in moves 2/3 | **PARTLY.** Move 2 FIXED ("But there was no time to bring them up. Instead, he found one regiment", 436-438). Move 3 still none (low). |
| 18 | House phrase "on a field he had never seen" | **FIXED** ("on ground he had never seen", 301.8). |

## New issues (r2)

- **N1 (story, high). 623.8-634.6: an 11 s dead, static map over the most emotional line of the film.** With the insert shortened, "with a
  message, as the officer later remembered it: that he had done Hancock, and all of them, a grievous injury, which he would always regret.
  Armistead died two days later." plays over a frozen close-up (camera drift only; no card, no beat; strip 616-636). The planned
  WOULD ALWAYS REGRET note was never built (m3e still assumes the photo covers 20.4-34.5 s scene time). Fix: re-render m3e with the parchment
  note "A GRIEVOUS INJURY · WHICH HE WOULD ALWAYS REGRET" (attribution "ARMISTEAD'S MESSAGE, AS BINGHAM REMEMBERED IT") in on "grievous"
  (628.74 film = scene 31.99) and the Armistead banner greying/lowering on "Armistead died" (631.84 = scene 35.09). Cheaper stop-gap:
  re-assembly only, extend the insert back to "would always regret." (630.7) and fix the face crop (fix 5c) so the 13 s are worth looking at.
- **N2 (story, medium). 339.9-344.9: the move-2 stakes line now plays on the map, but nothing marks Cemetery Hill.** Full-res 340.5 and
  343.0: town, Lee banner, blue boxes, no ring, no carved label, no focus circle (the scene was written for the photo to cover it). "Whoever held
  Cemetery Hill by nightfall" points at an unmarked bump. Re-render m2a: ring + carved CEMETERY HILL on "Cemetery Hill" (341.62), focus circle on
  "In other words" (339.86).
- **N3 (readability, low). 512: PETTIGREW and TRIMBLE tags half-hidden under red boxes.** Offset the tags or raise their z-order. Re-render m3a.
- **N4 (voice, low). 545.7 "Then the guns stopped" heard as "gun".** Low; only if m3 is re-voiced anyway.
- **N5 (sound, low). 16 s tail 714.4-730.4: a still map under a -45..-49 dB bed**, no end-screen placeholders burned in. Fine if the YouTube
  end screen covers all 16 s and the elements are set; otherwise trim the tail to the 10-12 s the end screen actually uses (fix 4).

## Scores
- **STORY + SYNC: 8.1/10** (r1 7.5). The r1 story fixes landed: the move-2 stakes line is on the map, the CTA is honest and matches Longstreet #22,
  the archive tells June 1861 under a June 1861 headline, the plaque no longer puts the charge at 1 pm, move 2 has its twist line, the Grant quote
  is the true wording, and every text item still arrives 0-1 s after its word. Held back by N1 (11 s static over the Armistead payoff, a promised
  card missing), N2 (the stakes line has no place on screen), the unchanged hook head (static 0-4 s, promise 17.8 s) and the faces cropped on
  both Armistead shots.
- **SOUND + READABILITY: 7.6/10** (r1 7.0). Gun tails no longer bury words, the splices are invisible, phone reading of tags/captions is
  clearly better. Held back by the untouched gap/cut holes (-45..-60 dB, locked), the faint carved Cemetery Hill and unreadable banner name plates
  at phone size, and a still-small Grant card.

## Verdict: **YES-with-fixes**, not yet 8.5 on either axis. Fixes 1-3 lift STORY+SYNC to ~8.6; fixes 4-6 lift SOUND+READABILITY to ~8.3-8.5
(the locked bed caps it unless the gaps are trimmed).

## Top fixes, ranked by gain per effort
1. **N1, the 11 s dead Armistead stretch (623.8-634.6).** Re-assembly stop-gap: m3-7 insert `to` back to "which he would always regret." +
   archive crop fix (2). Proper fix: **scene re-render m3e** with the REGRET note on "grievous" and the banner greying on "Armistead died".
2. **Armistead/Hancock face crops (97.8-100.6, 617.1-619.5, 84.0).** In `archive.json` / `archive_inserts.json` start with the eyes in frame
   (focus y ~0.05-0.1 or smaller start zoom, or move "out"). **Re-assembly only.**
3. **N2, mark Cemetery Hill under the m2-1 stakes line (339.9-344.9)**, together with the known +1.7 s photo shift. **Scene re-render m2a.**
4. **Gaps without raising the music (locked):** trim dead air instead. Snap cut 1 hole 62.2-62.4 (-60 dB, 0.3 s) cut to 0.05 s; section gaps
   80.6-82.0, 106.9-108.2, 492.4-493.7, 656.1-657.4 from ~1.3-1.4 s to ~0.6 s; the 0.66 s gap after "Gettysburg." (7.48-8.14). Saves ~4 s,
   pulls the promise to ~17.1 s and move 1 to ~1:46. **Voice-timing trim (no new TTS) + re-assembly with shifted offsets**; the hook scenes
   need their offsets shifted (re-render hook-a/hook-c only if a beat drifts).
5. **Phone: heavier carve/halo on "Cemetery Hill" (hook-a 10-14 s) and banner name plates ~1.5x; Grant card ~36-40 px roman, attribution
   ~20 px; un-hide PETTIGREW/TRIMBLE.** **Re-render hook-a (+ fix 15: red columns moving from frame 0, plaque "1 July 1863" on "July"),
   e1, m3a**; banner plates are a kit change (all scenes) — do it for the next film if a full re-render is not planned.
6. Low: move-3 "But... instead" line, "guns stopped" re-voice, grey light for the Williamsburg rain (m1d), hide the 11:00 time on "for hours".
   **Re-voice / re-render**, only if those scenes are touched anyway.
