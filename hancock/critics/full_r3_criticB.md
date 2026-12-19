# Hancock FULL r3: CRITIC B (story + sync / sound + readability incl. phone), FINAL round

Film: `hancock/build/hancock_r3.mp4` (1080p30, 730.41 s). Method as r2: faster-whisper base.en word times on `audio/voice.wav`
(unchanged since r2, no re-voice) and on the r3 film mix (masking diff); 1 fps strips 330-348 (m2-1), 614-636 (m3e), 82-102 (archive);
0.1 fps strip 108-308 (move-1 watch) + full-res plaque crops 146-152 / 233-244; 0.2 fps strip 500-610 (m3a-m3d) + full-res tag crops
508-518; full-res crops 342.5 (Cemetery Hill) and 630 (REGRET note); 640x360 phone sheet of 12 key frames; RMS of the mix at the locked
gaps; ebur128; chapters checked against `build/film_audio_log.json` segment starts. Scratch: `/tmp/claude-0/critB_hc_r3/`.

## STAKES TEST
First spoken sentence (0.00-7.48 s): **"On the first of July, eighteen sixty-three, the Union army was one hill away from losing the battle of
Gettysburg."** **PASS.** It states what was about to be lost (the battle, hanging on one hill), is written for this story, and ends on the
place name. Unchanged (voice locked this round): the 1.06 s pause after "1863" before the stake arrives.

## Loudness / masking
-14.1 LUFS integrated, TP -1.8 dBTP, LRA 4.8 (identical to r2). Mix-vs-voice transcript match 99.25 % (1924 vs 1923 words); every
difference is spelling/number formatting (8/eight, core/Corps, Erle's) except **548.5 "Seminary Ridge" heard as "Cemetery Ridge" on the mix**
(voice-only whisper hears "Seminary"; identical in r2, so not new; base.en near-miss, but on a phone speaker the two ridge names can blur;
low). All words around the m2a volley, the REGRET note and the guns transcribe correctly.

## r2 fix status (round-3 fixes verified)

| # | r2 item | Status in r3 |
|---|---|---|
| N1 | 11 s dead static map over the Armistead message (623.8-634.6) | **FIXED (mostly).** Parchment note "ARMISTEAD'S MESSAGE · AS REMEMBERED / a grievous injury, which he would always regret" in at ~628.8 on "a grievous" (628.64), out ~631.7 before "Armistead died" (631.84); Armistead's banner greys/lowers 632-634 on "died". Full-res crisp; **readable at 640x360** (caps line small but legible, italic line clear). Left: **623.9-628.6 (4.7 s) still a static close-up** under "as the officer later remembered it, that he had done Hancock, and all of them" — the note could start on "as the officer later remembered it" (624.0) instead; and it stays only ~2.9 s (7 words, OK because they are spoken at the same time). |
| N2 | m2-1 stakes line on the map but Cemetery Hill unmarked | **FIXED.** Volley + blue fall-back now play on the map 331-333.9 (red musket lines visible), photo 334.0-339.7 starts on "south of the town" (334.10). Gold ring in ~341.0, carved "Cemetery Hill" ~342 on its word (341.62), ring fades ~344.5. At full-res the label reads clearly; on the phone two blue boxes sit on the ring/label ("Cemetery Hill" partly behind box edges, still readable). |
| 5c/6 | Armistead / Hancock face crops | **FIXED.** Hancock 84-89: full face, eyes in the upper third the whole shot. Armistead (97-101) and the m3e insert (617.1-623.9): forehead to beard, eyes clearly in frame from the first frame. Label "LEWIS A. ARMISTEAD · PHOTOGRAPH" on 98 (word 97.70). |
| 7 / watch | Move-1 watch plaque | **FIXED.** m1a shows the date plate (1862 / 5 May); the pocket watch + "11:00 IN THE MORNING" appears 149 on "about 11 o'clock" (148.68) and rolls to 5:10 at ~244 on "ten minutes past five" (243.08). Minor carry-over as before: 11:00 still shown under "held on, for hours, in drenching rain" (232-241). Rain now visible with darker light at 233-241 (improves r1 #14). |
| N3 | PETTIGREW / TRIMBLE tags half-covered | **NOT FIXED where the issue was.** The r2 finding was at 512 = **m3a** (493.8-522.0). r3 nudged the tags in m3b/m3c (522-563, now clear), but in m3a **509-521 the tags still read "PETTIGRE" (gun box over the W) and "TRIMBL" (XX box over the E)** at full-res and on the phone (phone sheet 512). ~12 s on the move-3 opener. |
| chapters | `youtube/chapters.txt` vs film | **MATCH.** 0:00 hook; 1:48 = m1a 108.24; 5:04 = sub 304.15; 5:20 = m2a 320.64; 8:13 = m3a 493.76; 10:57 = e1 657.44; 11:32 = end 692.74. All 7 within 1 s of the section start, first is 0:00, all >= 10 s apart. |
| 1 | Audio holes at cuts/gaps/tail | **LOCKED (SOUND LOCK, owner decisions 20/22).** Unchanged: hook flash 13.3-13.7 -42.5 dB; snap cut 1 62.2-62.4 -59 dB; hook->archive 80.6-82.0 -44.8; m2->m3 492.4-493.7 -45.3; m3->end 656.1-657.4 -47.2; tail 714.5-730 -46.6 dB. Listed, not re-asked. |
| 8 | Hook pacing / gap trims | **LOCKED this round (voice timing, no re-voice).** Promise 17.8 s, move 1 at 1:48. |
| 15 | hook-a static 0-4 s, plaque without the day | **NOT DONE (listed in owner decision 22).** |
| 17 | Move-3 "But... instead" | **NOT DONE (re-voice, locked this round).** |
| 9 | Banner name plates ~5 px on phone; Grant card light italic | **NOT DONE (kit change, owner decision 22).** Grant quote at 689 still small light italic on phone; hook "Cemetery Hill" (12.3) still faint. |
| N4 | "Then the guns stopped" heard as "gun" | Unchanged (voice locked). |
| N5 | 16 s tail on a still map | Unchanged (locked bed); fine if the YouTube end screen covers it. |

## New issues (r3)
- **R3-1 (readability, low-medium). m3a 509-521: PETTIGREW / TRIMBLE still clipped** (see N3 above) — the round-3 nudge went into
  m3b/m3c, not m3a. Same nudge (tags above/west of the neighbouring boxes, or raise their z-order) in `scenes-src/m3a.js`; one scene
  re-render + re-assembly.
- **R3-2 (story, low). 623.9-628.6: 4.7 s static close-up before the REGRET note.** Start the note's caps line ("ARMISTEAD'S MESSAGE · AS
  REMEMBERED") on "as the officer later remembered it" (624.0) and let the italic line write on at "a grievous" (628.64). m3e re-render.
- **R3-3 (sound, low, not new).** "Seminary Ridge" (548.5) is transcribed "Cemetery Ridge" on the mix; voice-only is right. No action unless
  m3 is re-voiced; a small "SEMINARY RIDGE" carved label on its word in m3c would disambiguate it for free.
- No regressions found: every other card/stamp still lands 0-1 s after its word; no new overlaps in m2a/m3b/m3c/m3e; loudness identical.

## Scores
- **STORY + SYNC: 8.6/10** (r2 8.1). Both story holes from r2 are closed: the Armistead payoff now has the spoken words on a parchment note
  and the banner falls on "died"; the move-2 stakes line points at a ringed, labelled Cemetery Hill; the volley plays on the map; the move-1
  watch appears on its word. Held back by the locked hook head (static 0-4 s, promise at 17.8 s), the 4.7 s static before the note, and no
  move-3 "But... instead".
- **SOUND + READABILITY: 7.9/10** (r2 7.6). Faces now read (eyes on all three portrait shots), the REGRET note and Cemetery Hill label read on a
  phone, loudness and masking clean. Capped by the locked gap/cut holes (-45..-59 dB) and tail, the still-clipped m3a tags, banner name
  plates and the small Grant quote at phone size.

## Verdict: **SHIP YES.** Nothing left is a story break or a sync error; the remaining items are locked or low. If one more render slot is
available, do fix 1 (cheap) before upload; otherwise ship as is.

## Top remaining fixes, ranked by gain per effort
1. **m3a tag nudge (PETTIGREW / TRIMBLE, 509-521)** — copy the m3b/m3c offsets into m3a; 1 scene re-render + re-assembly.
2. **m3e: note caps line in on "as the officer later remembered it" (624.0)** to kill the 4.7 s static; same scene, re-render.
3. **Hook-a: red columns moving from frame 0 + plaque "1 July 1863" on "July"** (r2 #15); 1 scene re-render, the opening seam needs a re-run.
4. Next film / kit: banner name plates ~1.5x, Grant-style quote cards ~36-40 px roman with ~20 px attribution, heavier carve on small hill
   labels (hook "Cemetery Hill").
5. Locked items for owner decision only: gap trims (62.2 hole, 1.3 s section gaps, 16 s tail), move-3 "But... instead" + "guns stopped"
   re-voice.
