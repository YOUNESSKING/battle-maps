# Wayne #24 FULL FILM, ROUND 1: CRITIC B (story, sync, sound, readability incl. phone)

Judged: `wayne/build/wayne.mp4` (746.6 s, 1080p30: 730.6 s narration + 16 s tail) and `wayne-720p.mp4` (phone view at 640x360).
Method: 1 fps contact sheets of the whole film (11 sheets), 5 fps strips (0.2 s steps) round every checked card / label / banner,
full-res crops of plaques, ledgers, archive and end frames. Word times: `audio/voice.wav` silencedetect (-38 dB / 0.12 s) + character
interpolation between punctuation pauses (+-0.3 s; the scene-header measured onsets win where they exist). Mix vs voice: the film audio
aligns with `audio/voice_owner.wav` at lag 0 (envelope r 0.85-0.96 at 20/100/300/500/700 s); 300-3000 Hz band, 40 ms windows, mix gain
+5.05 dB. Loudness: ebur128 on the film. Shots: `build/shots_full.json` (123 flashes, 10 volleys + 1 cannon).
Scratch: `/tmp/claude-0/s/447378330611/scratchpad/fr1/`.

## Scores
- **STORY + SYNC: 8.2 / 10**
- **SOUND + READABILITY: 8.2 / 10**
- **Verdict: NO (not yet).** The stakes line passes and the mix is the cleanest yet, but one archive shot plays the wrong picture
  on the treaty words (fix 1), the second method line is on screen ~1.3 s (fix 2), and a handful of dead stretches / small text
  hold both scores under 8.5. Everything below is a content/timing fix; no re-voice is needed.

## STAKES TEST (mandatory)
First spoken sentence (0.00-12.09): **"In the summer of seventeen seventy-nine, the Revolution was losing its road across the Hudson, the ferry
between New England and the rest of the states, to a British fort on a rock called Stony Point."**
- **PASS.** The date is a lead-in; the main clause is the stake (the Revolution losing its road across the Hudson), concrete, sourced in
  FACT_NOTES ("losing", not "cut in two"). Swap test PASS (King's Ferry / a fort on a rock belong only to this story). Ends on the place
  name; the live STONY POINT label lands on it (~11.5). Weak point unchanged from the pilot: the stakes frame is 12 s, promise complete at ~25 s.

## Pilot fixes: status
| pilot # | item | status |
|---|---|---|
| 1 | volley 1 tail on "to draw" | **FIXED enough**: last shot 40.90; residual +6 dB for one 40 ms window at 41.00 on the weak onset of "to" (voice -40.6 dB); "draw" clean. |
| 2 | 27.0-33.3 no new beat | **NOT LANDED**: 26.3 (Midnight tick) -> 33.3 (WAIST-DEEP) is still 7 s of a slow push + wade; no focus on "The southern column" (29.84), no bigger rings on "flooded marsh". |
| 3 | IN SILENCE 1.2 s late | **FIXED**: on screen 43.8-44.0 ("in silence" ~43.6-44.07). |
| 4 | WAIST-DEEP / IN SILENCE stamps too small | **NOT LANDED**: still ~180 px wide at 1080p (~6 px letters on a phone). |
| 5 | stakes frame 12 s | kept (owner may keep; line is strong). |
| 6 | "The southern column" cold read | **NOT LANDED** (script unchanged; the picture introduces the columns at 17.9). Low. |
| 7 | dark frame 0 | **NOT LANDED**: frame 0 YAVG 38 vs 100 from frame 1 (dive-block fade; owner backlog with Custer). |
| 8 | 600+ card 3.6 s | unchanged (13.9-17.5). Polish. |

## What works (verified)
- **Hook:** dive lands 8.8, 600+ on "six hundred", columns on "In about thirty minutes", captured grey on "almost every man", the cannon
  in the pause after "worse," (34.57, masks nothing), the "?" banner on "a general" (50.3), hard cut to dark + TWO YEARS EARLIER (52.0),
  MAD -> struck through -> PLANNED EVERYTHING (56-59), ANTHONY WAYNE slam (~60), snap cuts STONY POINT 62 / GREEN SPRING 66 / FALLEN TIMBERS 69,
  gold title on "three greatest tactical moves" (74.5). Move 1 title at **1:39**. On target.
- **1d devices** in every move: enemy plan + "In other words" (1:39 / 5:26 / 8:33), "But instead" (3:02, 6:54, 10:15), Paoli set-up paid off
  ("Paoli in reverse", "given quarter"), cliffhangers at each move end.
- **Engagement beats:** D2 subscribe line in the bridge, button 320.9-325 on "subscribing" (320.6) then NEXT: GREEN SPRING; E.decide 396-411
  (A on "fall back" 405.5, B on "attack" 407.5, ticks on "Tell us", B lights blue at ~416 on "he attacked"); E.final with 1/2/3 on their words,
  1, 2 OR 3? on "Tell us", next-commander line, corner subscribe at 727 gone by 730. All three present, once each.
- **Ledgers on their numbers** (Stony Point 271.0 on "Fifteen Americans" 271.14, Green Spring 443, Fallen Timbers 648-649), each alone 8-10 s.
  All on-screen numbers match FACT_NOTES (600+ / 15 CANNON / $500 / 15-83 / 20-74-470+ / ABOUT 800 / ~140 + 2 GUNS / ~75 / 600+ KILLED · A QUARTER
  OF THE U.S. ARMY / 33 KILLED · ~100 / 20-40 DEAD / AGE 51).
- **Ending:** factual (Presque Isle, Dec 1796, 51, forts handed over), calm, respectful; method recap lights 1-2-3 on the words; tail 730.6-746.6
  is a clean map with music at ~-45 dB fading to silence.
- **Sound:** -14.0 LUFS integrated, LRA 2.6, TP -1.6 dBFS. Music in voice gaps ~-44 dB vs speech ~-15 dB. Speech-band scan of the WHOLE film
  (voice > -36 dB, mix > voice + 4.5 dB): **zero events**. All 10 volleys + the cannon fire in voice pauses. SOUND LOCK OK in every scene log.

## Cards / labels / banners vs their words (sample: 46 items; word = interpolated onset, on = first visible frame at 5 fps)
| item | word (s) | on (s) | ok |
|---|---|---|---|
| plaque SUMMER 1779 | 0.99 | 1.1 | OK |
| HUDSON carve | 5.15 | 5.2 | OK |
| STONY POINT label | 11.52 | 11.5 | OK |
| 600+ card | 13.77 | 13.9 | OK |
| 15 CANNON | 16.26 | 16.3 | OK |
| WAIST-DEEP | 33.20 | 33.3 | OK |
| IN SILENCE | ~43.6 | 43.8-44.0 | OK (+0.3) |
| "?" banner | 50.1 | 50.3 | OK |
| TWO YEARS EARLIER | 51.49 | ~52.0 | OK |
| MAD / PLANNED EVERYTHING | 56.5 / 57.6 | 56 / 58 | OK |
| ANTHONY WAYNE slam | ~59.9 | ~60 | OK |
| STONY POINT / GREEN SPRING / FALLEN TIMBERS cuts | 62.1 / 66.9 / 69.0 | 62 / 66 / 69 | OK |
| gold title | 74.8 | 74.5 | OK |
| headline A GENERAL AT THIRTY-FOUR | 78.6 | 78.2 | OK (sub-line early, see 9) |
| MOVE 1 title | 98.7 | 99.0 | OK |
| Clinton banner | 104.35 | 104.1-104.3 | OK |
| Washington banner | 107.9 | ~108.3 | OK |
| plaque 20 SEPTEMBER 1777 | 128.2 | 128.6 | OK |
| Paoli label | 131.5 | ~131.5 | OK |
| Grey banner | 134.3 | 134.1 | OK (within error) |
| COURT-MARTIAL · CLEARED | 152.4 | 151.0-151.5 | **~1.0 s early** (on "court-martial" 150.5, before "cleared"); 1c says the tag text = CLEARED on "cleared" |
| Stony Point label m1-3 | 154.4 | 155 | OK |
| two more red boxes / 15 guns / abatis / warship / Wayne banner | 162.5 / 164.8 / 168.8 / 169.9 / 171.9 | 163-164 / 166 / 168 / 170 / 172 | OK |
| white paper squares | 209.6 | ~210 | OK (tiny) |
| THE FORT'S OUR OWN | 215.4 | 215.8 | OK |
| $500 card | 219.7 | 219.9 | OK |
| plaque 15 July | 227.7 | ~228 | OK |
| Springsteel's farm label | 234.9 | ~235 | OK |
| MIDNIGHT | 238.0 | ~238.5 | OK |
| ledger line 1 Stony Point | 271.14 | 271.0-271.2 | OK |
| method card 1 PLAN EVERY STEP | 297.6 | 297.6-298 | OK, alone to 303.5 |
| subscribe button | 320.6 | 320.9 | OK |
| MOVE 2 title / Cornwallis banner | 326.1 / 328.4 | 326 / 328.4 | OK |
| Jamestown label | 335.6 | 335.8 | OK |
| Green Spring label | 375.8 | 376.2 | OK |
| ABOUT 800 MEN | 379.1 | 379.3 | OK |
| decide A / B | 405.5 / 407.5 | 406 / 407.5 | OK |
| Green Spring ledger | 443.3 | 443 | OK |
| method line 2 ATTACK THE TRAP | 469.70 | 469.9 | on word, **gone 471.2** (fix 2) |
| MOVE 3 title / plaque 4 NOV | 479.0 / 479.5 | 479 / 480.5 | OK |
| St. Clair banner | 486.1 | 487 | OK |
| red boxes "confederacy" | 489.2 | 489.4 | OK |
| BLUE JACKET / LITTLE TURTLE tags | 495.3 / 496.2 | 495 / 496.5 | OK |
| 600+ KILLED / A QUARTER | 501.1 / 505.7 | 501 / 506 | OK |
| Washington banner (Philadelphia) | 532.6 | 533 | OK |
| Fort Recovery label | 558.2 | ~557.6 | ~0.5 early (within error, check) |
| CHIEF WHO NEVER SLEEPS | 570.9 | 570.8 | OK (only ~2 s before the cut) |
| Fort Miamis label | 582.5 | 583.1 | OK |
| red boxes 1,100-1,500 / CANADIAN MILITIA | 595.1 / 597.8 | 595.1 / 598.2 | OK |
| Campbell tag | 642.4 | 642.8 | OK |
| Fallen Timbers ledger | 649.1 | 648.5-649 | OK |
| method line 3 TRAIN FIRST | 678.98 | 679.0 | OK, card to 683.5 |
| plaque DEC. 1796 / Presque Isle banner / MAD ANTHONY | 685 / 686.9 / 694.9 | 685 / 688 / 695.5 | OK |
| final 1 / 2 / 3, 1, 2 OR 3? | 715.0 / 717.5 / 719.9 / 722.9 | 715 / 718 / 720 / 722 | OK |
Late/early > 0.3 s: only COURT-MARTIAL · CLEARED (~1 s early) and IN SILENCE (+0.3, accepted). Sync is the best part of this film.

## Defects and exact fixes (ranked)
1. **HIGH, 11:05-11:18 (665.0-677.9), m3d archive insert: wrong picture on the treaty words.** "A year later, at Fort Greenville, the nations
   of the Confederacy signed a treaty ... the last to sign, and would be the last to break it" plays the Zogbaum Fallen Timbers plate (a dragoon
   sabring a warrior) for **12.9 s**, and it runs ~2 s into "That was the third part of Wayne's method". Wrong event, violent image on the peace
   words (the respectful-framing rule), one still for 13 s. Fix (`archive_inserts.json` "m3-6"): if no Greenville painting can be fetched, move
   the Zogbaum shot to m3c on "charge with the bayonet" .. "In about an hour" (621-632, where it belongs), and for the Greenville window use a
   period treaty document image (the Treaty of Greenville signature page / a Little Turtle portrait, PD at LoC/NARA) labelled to match; cap the
   window at ~6 s and end it before "That was the third part" (676.3). If no image at all: drop the insert and put a parchment lower-third
   TREATY OF GREENVILLE · 1795 on "signed a treaty" (668.4) in `m3d.js`.
2. **HIGH, 7:49-7:51 (469.9-471.2), m2d method card 2: ATTACK THE TRAP readable ~1.3 s.** The card (466.0-471.2) leaves 0.6 s after the
   word ends (470.62). Fix `m2d.js`: hold the card to ~473.6 (3 s after the line), then fade; THE ARMIES back after it.
3. **MEDIUM, 1:20-1:38 (80.2-98.6), background archive: two stills of ~9-10 s each**, at the classic drop point. The portrait (8.5 s) runs
   over "tannery / surveyor / Brandywine / Germantown"; the King's Ferry plan (9.5 s, label KING'S FERRY · A BRITISH PLAN, 1779) runs over
   "Washington gave him a new corps of light infantry ... best companies" (the plan is never spoken). Script asked for cuts every ~4 s. Fix
   (`archive.json` background): portrait 78.2-85.4; a Brandywine or Germantown print on "fought at Brandywine" (85.6); a light-infantry image
   (or the plan) on "Washington gave him" (88.9) with a label that names what is said.
4. **MEDIUM, 0:26-0:33, hook-c 7 s with no new beat** (pilot fix 2 again). `hook-c.js`: focus light / gold pulse on the three southern boxes
   at scene 4.02 ("The southern column"), larger brighter water rings at ~5.6 ("flooded marsh") for ~1 s.
5. **MEDIUM, 10:57-11:05 (657-665), m3d: "burned the villages and cornfields ... in sight of the British. But the closed gate did more than
   the battle." shows nothing new for 8 s** (the scorch marks are invisible at 1080p and on a phone). `m3d.js`: on "burned" (656.6) put 3-4
   visible scorch patches (dark-brown ink with a faint smoke wisp) round the fort, and on "closed gate" (661.5) pulse the Fort Miamis outline
   + its flag (the gate-shut mark the script asked for).
6. **MEDIUM, phone readability of the ledgers.** At 640x360 the ledger lines are ~6-7 px caps (Stony Point 270-281, Green Spring 443-453,
   Fallen Timbers 648-656): readable only by squinting. Also the Fallen Timbers line wraps badly ("LEGION: 33 KILLED · ABOUT 100" / "WOUNDED").
   Fix: ledger scale ~1.3x (or font +30 %) in the three scenes, and shorten the line to "LEGION: 33 KILLED · ~100 WOUNDED" so it fits one row.
7. **MEDIUM, 9:39-9:55 (579-595), m3c: one red box on a near-empty map for ~15 s** while the ground is described. Beats exist (Fort Miamis
   583, timber band ~585, measure ~590) but are faint. Fix `m3c.js`: draw the timber band darker/thicker (trunk strokes ~2x), put the
   carved MAUMEE name on "Maumee River" (579.2, I cannot see it), and bring the camera in on the band as it draws.
8. **LOW-MEDIUM, 5:57-6:05 (357-365), m2a "In other words ... walk straight into his whole army": no visible arrow or pulse** (the camera
   pulls out; the blue arrow down the causeway and the hidden-box pulse do not read). Make the arrow thicker and the hidden boxes flash to
   full for ~0.6 s on "whole army" (~363).
9. **LOW, 1c text before its word:** the headline sub-line "Washington gives him a new corps of light infantry" is on screen at 78.2, ~11 s
   before it is said (88.9) -> change it to "A PENNSYLVANIAN · JULY 1779" or drop it. COURT-MARTIAL · CLEARED lands on "court-martial" (~151.0),
   ~1 s before "cleared" (152.4) -> start it at B.at "cleared" in `m1b.js`.
10. **LOW, stamps still small** (pilot fix 4): WAIST-DEEP, IN SILENCE, TWO YEARS EARLIER ~180-240 px wide; raise font 32 -> ~48.
11. **LOW, 6:12 (372.63) m2b volley 1 ripple ends 60 ms into the next word** (+12 dB for one 40 ms window, weak onset). Shorten the
    span so the last shot is <= scene 7.72.
12. **LOW, 7:51-7:59 (471-479), the cliffhanger "His hardest fight was still ten years ahead..."** plays over a static calm map; a slow push
    west or the Ohio country fading up at the map edge would carry it. Optional.
13. **LOW / backlog:** frame 0 dark (YAVG 38); m2-5 archive reuses the same Peale engraving as the background (a second portrait or the
    Green Spring site would be fresher); the CHIEF WHO NEVER SLEEPS card gets ~2 s before the cut to m3c (hold the cut 0.5 s if possible).

## Retention read
Strong first minute and strong move structure. Where viewers would leave: 1:20-1:38 (two long stills right after the title), 2:00-2:08
(dark Paoli opening, 5 boxes drifting before the date rolls), 9:39-9:55 (empty Fallen Timbers ground) and the 13 s wrong-picture archive at
11:05. Fixes 1, 3, 5 and 7 address all four.
