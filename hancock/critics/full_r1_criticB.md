# Hancock FULL r1: CRITIC B (story + sync / sound + readability incl. phone)

Film: `hancock/build/hancock.mp4` (1080p30, 724.5 s). Method: faster-whisper base.en word times on `audio/voice.wav` (film timeline =
voice timeline); 1 fps contact sheets of the whole film; 0.5-0.8 s strips at 0-7, 16-30, 48.5-58, 231-235, 450-458; full-res stills
(56.3, 58.8, 79.5, ledgers, Grant quote); a 640x360 phone sheet of 24 key frames; 50 ms RMS of the mix vs voice.wav at all 37 shot
clusters in `build/full_shots.json`; mix level across every cut and section gap; ffmpeg ebur128. Scratch: `/tmp/claude-0/critB_hc_r1/`.

## STAKES TEST
First spoken sentence (0.00-7.48 s): **"On the first of July, eighteen sixty-three, the Union army was one hill away from losing the battle of Gettysburg."**
**PASS.** It names what is about to be lost (the battle of Gettysburg, and with it the hill) and lands on the place name. It is fresh
(no other film opens on it; Custer #23 opens on "the Union army could be broken at Gettysburg: Pickett's Charge hit its front..."
— different stake, different day). Remaining flaw: a 1.06 s pause after "1863" (2.30-3.36) before the stake arrives.

## Scores
- **STORY + SYNC: 7.5/10.** The spine is strong and honest: stakes -> flash-forward payoff (Pickett's Charge now really crosses and breaks)
  -> back into the danger -> "one general" as the turn (40.9) -> one human detail -> name slam on "Winfield" (58.0). Move 1 lands at 1:49.
  Every move has enemy plan + "In other words", a ledger and a method row; cliffhangers at the ends of moves 1 and 2; the Armistead set-up
  (LA, 97.7) pays off at the Angle (600.8). No film/novel lines, no Lost Cause framing, numbers match Longstreet #22 ("about half of the
  twelve and a half thousand"). Text almost never comes before its word (checked ~60 cards/tags; all within 0-1 s after the word).
  Held back by: the move-2 stakes line spoken over an archive photo, a hook-3b dead stretch, the end CTA over-promising the Longstreet film,
  a background archive block that tells 1861 under a "May 1862 Peninsula" headline, a 16 s Armistead still, a clock plaque that says
  1:00 pm all through Pickett's Charge (Custer #23 says ~3 pm), and move 2 re-telling the hook for ~45 s.
- **SOUND + READABILITY: 7.0/10.** -14.2 LUFS, TP -2.1 dBTP, LRA 4.9. All 37 shot clusters fire on their flash and inside a voice pause
  (whisper word edges were misleading; checked on the voice envelope). But the bed is near-silent in every gap: the snap cuts drop to
  -60 / -45 / -48 dB, every section gap sits at -42..-50 dB for 1.2-1.6 s, and the 16 s end tail fades to -48..-63 dB. Cannon tails stay at
  voice level (~-11 dB) for >1 s and run under the next words in several places. On a phone the banner name tags, hook tags, PETTIGREW /
  TRIMBLE / 1ST MINNESOTA / VERMONT tags, the carved "Cemetery Hill" label and the Grant quote card are too small or too faint.

## Verdict: **YES-with-fixes** (not yet 8.5 on either axis). Fixes 1-6 lift STORY+SYNC to ~8.5; fixes 1, 9, 10 lift SOUND+READABILITY to ~8.5.
Most are re-assembly or single-scene re-renders; only fixes 4, 8, 11, 12 need the voice touched.

## Pilot-fix status (pilot_criticB.md)
| # | Pilot fix | Status in full r1 |
|---|---|---|
| 1 | Name slam clipped ("VINFIELD ... HANCOCI") | **FIXED** (58.8 and 79.5 full-res: all letters whole) |
| 2 | Pickett's Charge barely moves | **FIXED** (red line closes the whole gap 16->27.2 and breaks on "About half" 28.7) |
| 3 | Meade banner on the field vs "miles away" | **FIXED** (banner at the bottom edge with a down/off-map arrow, 38-40) |
| 4 | Dead stretch 47.5-53, "rallied" shown 2.2 s late | **PARTIAL**: 49.0-52.5 still static; boxes form at 53.0 vs "rallied" 50.76 |
| 5 | Cannons late in pause / 3 dB quieter than r22 | **PARTIAL**: now 19.03 / 22.60 / 27.70, in the pauses; level unchanged (+5.4..+5.9 dB over voice; r22 +9.7) |
| 6 | WE CAN FIGHT HERE late and 1.1 s | **PARTIAL**: now "TO MEADE / COULD FIGHT HERE", text in at 56.0 on "fight" 55.92 (good), out at ~57.0 (still ~1 s) |
| 7 | Promise by 10-15 s (spoken 17.8) | **NOT DONE**: "broke Pickett's Charge" still 17.80; 1.06 s pause after "1863" kept |
| 8 | Opening boxes static for 7 s | **PARTIAL**: 0-4.2 s still static (camera drift only), red boxes pop in at ~4.8, dive ~7-8 s |
| 9 | "wrote to Meade" heard as "rode" | **FIXED** in the hook (heard "wrote"). New twin at 442.4: "rode up to their colonel" heard as "wrote up" (fix 12) |
| 10 | Phone: tags ~20 px, banner names ~14 px, Cemetery Hill thin | **PARTIAL**: move captions are bigger (ABOUT 2,500 MEN, 75 YARDS read fine); hook tags, banner names and Cemetery Hill unchanged |
| 11 | Title over live battle + THE WALL never spoken | **FIXED** (map dims before the title; snap tags now WILLIAMSBURG / GETTYSBURG / PICKETT'S CHARGE, all spoken) |
| 12 | Snap-cut audio holes | **NOT DONE** (fix 1 below) |
| 13 | Snap cuts ~5.5 s, hook 82 s | **NOT DONE** (62.9 / 68.5 / 74.4 / 78; voice-bound). Accepted if fix 8 trims the head |
| 14 | Plaque "July 1863" without the day; no first-second stamp | **NOT DONE** (first text at 1.8 s, "July 1863" until 13.8) |
| 15 | "XX" over the G of Gettysburg, box cut at top | **FIXED** |

## Fixes ranked by impact

1. **Audio holes at every cut, gap and the end (sound).** Mix 100 ms RMS: hook flash 13.4-13.7 **-45 dB**; snap cut 1 62.1-62.5 **-60 dB**;
   snap cut 3 73.7 **-48 dB**; hook -> archive 80.6-82.0 -45..-51; archive -> move 1 106.7-108.2 -44..-50; m1 -> bridge 302.6-304.1 -40;
   bridge -> m2 319.0-320.6 -36..-42; m2 -> m3 488.8-490.1 **-49..-53**; m3 -> ending 652.5-653.7 -45..-52; end tail 708-724 drifts from
   -30 to **-50..-63 dB** for 14 s. The median mix in all voice pauses is -43 dB, i.e. the music is effectively inaudible; the beats that
   should hit (cuts, move titles, end screen) land in silence. Fix: keep the bed un-ducked (fast release) in voice gaps > 0.8 s and carry
   it at its normal level through the snap cuts and the whole 16 s tail (no fade before ~722 s). **Audio-only re-assembly**
   (`assemble_full.py --audio-only`); the music level is locked, so show the owner a 30 s A/B (0:58-1:28) first.

2. **m2-1, 339.9-345.4: the move-2 stakes line ("In other words, whoever held Cemetery Hill by nightfall would choose where the battle
   was fought") is spoken over the Cemetery gatehouse photo.** The one sentence that explains the move is the one with no map. Move the
   insert to m2-2 ("Hancock rode onto the hill late that afternoon", 346.1-~350) or end it before "In other words" and let the focus circle
   + Cemetery Hill label sit under the stakes line. **Re-assembly** (`archive_inserts.json` from/to).

3. **hook-3b, 49.0-53.0: still a 4 s static stretch, and the line forms at 53.0 against "rallied" 50.76.** Start the "?" banner's last
   approach on "rode up the hill" (49.3), form the boxes one by one on "rallied the broken regiments" (50.8-51.8), pull back on "looked at
   the ground" (52.7). Hold "COULD FIGHT HERE" to 57.3 (it now leaves at ~57.0, ~1 s on screen). **Re-render hook-d.**

4. **End, 702.6-707: "If you want to see Pickett's Charge from the other side, watch our film on James Longstreet next."** Our Longstreet
   #22 film gives Pickett's Charge one sentence in a 16 s archive block (longstreet/script.md l.76); a viewer who clicks for "the other side"
   gets nothing. Either point at the film that really covers 3 July — Custer #23 ("That same afternoon, while Pickett's Charge hit Hancock,
   Lee's cavalry rode for the Union rear. Watch our film on George Custer next.") — or keep Longstreet honestly: "...watch our film on James
   Longstreet, the general who argued against it." **Re-voice the last sentence + re-render the `end` NEXT card.**

5. **Background archive, 82.0-107.7.** (a) The headline card reads "MAY 1862 / McCLELLAN'S ARMY ON THE PENINSULA" while the narrator tells
   West Point, Mexico and **June 1861** in Los Angeles: date and subject both contradict the words. Make it "JUNE 1861 / LOS ANGELES" (or
   "FRIENDS DIVIDED"). (b) The Armistead portrait arrives at ~99.8, two seconds after "Lewis Armistead" (97.70); the LA lithograph holds
   10.2 s (89.6-99.8). Use durations Hancock 6.0 -> LA ~7.8 -> Armistead from ~97.4. (c) Both portraits start on chest/beard with the face
   cut off for 3-4 s while the label already names the man (84-87, 100-103): start the move with the eyes in frame (focus ~0.2 and a
   smaller start zoom). The block runs 25.6 s (rule ~20 s). **Re-assembly** (`archive.json` + one headline image).

6. **m3-7 archive insert, 613.9-629.9: 16 s on the same Armistead portrait the viewer saw at 1:40, face cropped for the first ~5 s.**
   The script asked for ~6 s; the insert also hides the planned "WOULD ALWAYS REGRET" note on its words (626.7). End the insert at
   "...carried his belongings back to Hancock" (~618.5) so the map + note card carry "a grievous injury, which he would always regret".
   **Re-assembly** (archive_inserts `to`).

7. **Clock plaque, m3b-m3f, 518-653: "3 JULY 1863 · 1:00 IN THE AFTERNOON" stays up through the bombardment, the charge, the Angle and the
   ledger.** It tells the viewer Pickett's Charge happened at 1 pm; our Custer #23 says "At about three, while Pickett's Charge was going in".
   Either drop the time line after "For more than an hour" (on "Then the guns stopped", 541.8) or voice "At about three, the guns stopped"
   and roll the plaque to 3:00. Same smaller issue in move 1: "11:00 IN THE MORNING" stays through "Hancock held on, for hours" (231.4-241)
   until the 5:10 roll — acceptable, but hide the time on "for hours". **Re-render m3c (+ plaque only in m3d-m3f)**; re-voice only if you add "three".

8. **Hook pacing: promise at 17.8 s (rule 10-15), hook 82 s (target ~60).** Cut the 1.06 s pause after "1863" (2.30-3.36) and the 0.66 s
   after "Gettysburg." (7.48-8.14) by trimming the voice gaps in timing.json; that brings "broke Pickett's Charge" to ~16.1 and move 1 to
   ~1:47. Combine with fix 15 (opening). **Re-voice timing (gap trim, no new TTS) + re-render hook-a/hook-c/hook-d offsets.**

9. **Phone readability (640x360 sheet).** Unreadable or near it: banner name tags (GEORGE MEADE, WINFIELD SCOTT HANCOCK, OLIVER O. HOWARD,
   GEORGE PICKETT — ~14 px at 1080p), hook caption tags (ONE HILL AWAY, MILES AWAY, NAMED AFTER WINFIELD SCOTT — ~20 px), the unit tags
   PETTIGREW / TRIMBLE (512), 1ST MINNESOTA (437-466), VERMONT (568-580), the carved "Cemetery Hill" (12.3, thin, low contrast — it is the
   stake's place), and the Grant quote card (682-688: ~28 px light italic on a dimmed map, attribution "ULYSSES S. GRANT, MEMOIRS" ~12 px,
   one orphan word "responsible." on line 2). Scale the hook tags to the move-caption size (~1.5x), unit/name tags ~1.4x with a dark plate,
   give Cemetery Hill a heavier carve or halo, and set the Grant quote at ~40 px, two balanced lines, attribution ~20 px. **Re-render** of the
   affected scenes (hook-a/hook-d, m2e, m3a, m3d, e1).

10. **Gun tails under words (sound).** After each cannon the mix stays at ~-10..-12 dB (= voice level) for 1-1.5 s. Where the voice resumes
    within ~0.4 s the next words are masked: **406.13** (second Peach Orchard gun; "Longstreet's" starts +0.30 s — the key name of the
    sentence), **552.60** (fires on the tail of "fields", +0.15-0.3 s), **187.40** ("and shelled" +0.35), **198.40** ("and he asked" +0.4),
    557.27 ("they could" +0.7, OK-ish). Drop the 406.13 shot (keep 404.23), move 552.60 to ~552.95, 187.40 to ~187.10. The gun level itself
    (+5.4..+6.9 dB over voice, r22 +9.7) passed the sound lock; leave it. **Re-render m2d/m3c/m1c flashes + audio re-assembly.**

11. **Move 2 re-tells the hook, 346-390.** "Hancock rode onto the hill... placed arriving regiments... Then he looked at the ground...
    could fight here" repeats hook-3/3b nearly word for word ("Then he looked at the ground" verbatim, "fight here" for the third time at
    382.0). Regulars who just watched the hook get ~45 s of déjà vu at the 5:45 retention point. Keep it as the payoff but cut one beat and
    add what the hook did not have, e.g. Howard's objection and how Hancock handled it, or the 5:25 pm dispatch detail (FACTCHECK_C #12),
    and drop the second "could fight here" (one quote card, not two). **Re-voice m2-2/m2-3 + re-render m2b/m2c.**

12. **Voice ambiguities.** 442.4 "Hancock **rode** up to their colonel" is heard as "wrote up" (whisper), right after a film full of
    "wrote to Meade" — the image flips to a letter. Re-voice as "Hancock galloped up to their colonel". 474.0 "about eight in ten" is heard
    as "eight and ten": "about eight out of every ten". **Re-voice (2 phrases).**

13. **m2-6/m2-7, 437-466: the First Minnesota beat does not show the odds.** "262 MEN" vs "ABOUT 1,600 ALABAMIANS" is spoken, but the boxes
    are the same size (one blue box vs three red), and the charge moves ~100 px in 3.5 s at phone scale. Make the Alabama boxes 1.6-2x (or
    a cluster of 5-6) and give the blue box a longer, faster run with dust. **Re-render m2e.**

14. **"Drenching rain" (231.4-233.6) on a dry, sunny map.** The rain is sourced (Hancock's report) and the script asked for rain or a cool
    grey light; the frames show neither. Add the grey wash / drizzle from m1-7 on. Low. **Re-render m1d.**

15. **Opening, 0-4.2: static boxes, first text at 1.8 s, plaque without the day.** Animate the red columns inward from frame 0 (they pop in
    at ~4.8 now), roll "1863 / 1 July" on "July" (0.6-1.0) so there is a stamp in the first second and the plaque matches "first of July",
    start the dive by ~6 s (now ~7-8). **Re-render hook-a** (with fix 8).

16. **Grant quote, 681.2-688: voice and card disagree.** Voice: "...never mentioned as having made a blunder in battle"; card: "...never
    mentioned as having committed in battle a blunder" (the card is the true Memoirs wording). Voice the real words, or show only the
    attribution card. Low. **Re-voice one phrase or re-render e1.**

17. **Script devices (1d).** Move 1 has a clean "But... the redoubt was empty / Instead, the order came back". Moves 2 and 3 have no
    "But... instead" twist line. Cheap option for move 2 (410): "Instead of waiting for orders, Hancock fed his own men into the gaps."
    Low. **Re-voice.**

18. **Repeated house phrase.** m1-10 cliffhanger "...on a field he had never seen" (300.6) is the exact phrase our Longstreet #22 used twice
    ("handed half the army, on a field he had never seen"; "a field you have never seen"). Regulars will notice. "...on ground he had never
    seen" or "...in a town he had never seen." Low. **Re-voice.**

Not issues (checked): all hook tags and move captions appear within 0-1 s after their word (ONE HILL AWAY 4.8/4.52, PICKETT'S CHARGE 18.4/18.18,
12,500 24.0/23.5, ABOUT HALF 29.6/28.7, MILES AWAY 39/38.76, 75 YARDS 164/162.96, EMPTY 179/178.16, decision A 223/223.44 and B 225/225.4,
HANCOCK THE SUPERB 291/291.36, 262 MEN 438/437.32, 1,600 442/441.3, FIVE MINUTES 460/459.62, A MILE OF OPEN GROUND 512/511.18, 150 GUNS 520/519.84,
3,000 PRISONERS 667/666.5, NEXT JAMES LONGSTREET 706/705.62); method rows on "Rule one/two/three" (294/292.96, 481/478.4, 647/645.5 — row 3
~1.5 s late, fine); ledgers on "It was over" (270/270.04), "Of the two hundred" (468/467.7), "over in" (632/632.18), one big card at a time
throughout; musket ripples spread along the front; one hedged nail line ("as the story goes"); no unseen barrage sounds.
