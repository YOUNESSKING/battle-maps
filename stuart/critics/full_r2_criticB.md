# Stuart #25 FULL FILM r2: CRITIC B (story, sync, sound, readability incl. phone)

Judged: `stuart/build/stuart.mp4` v2 (771.2 s = 755.2 narration + 16 s tail) + `stuart-720p.mp4`, against my round-1 report
(`critics/full_r1_criticB.md`) and OWNER_DECISIONS 12-13.
Method: word times from `audio/voice_owner.wav` (the voice the assembler uses) silences (-40 dB, 0.12 s) + timing.json; 1 fps sheets
over 78-99, 365-405, 455-495, 610-664, 660-720, 718-771, 30-60; 4-5 fps strips 0-6, 22.4-25.6, 204-211; 2 fps 311-317; 1 fps 334-346;
full-frame stills at 682.5 / 688.6; 640x360 phone sheet of 12 frames (99.3 ... 743); ebur128 on the master; speech-band (300-3000 Hz)
mix-minus-voice excess per 50 ms over the whole film; low band (<150 Hz) 588-598. Scratch `/tmp/claude-0/critB_r2/`.

## STAKES TEST (mandatory)
First spoken sentence (0.0-4.7): **"In June eighteen sixty-two, the Confederacy was close to losing its capital."**
**PASS.** What is about to be lost (the capital) is the main clause; sentence 2 makes it this story (100,000 men within earshot of
Richmond's church bells) and the paragraph ends on "Richmond". Stamp LOSING ITS CAPITAL at ~3.9 on "losing"; units on screen in frame 0.
The hook's first 9 s are unchanged from r1.

## Scores
- **STORY + SYNC: 8.7 / 10** (r1 8.0)
- **SOUND + READABILITY: 8.5 / 10** (r1 8.0)
- **Verdict: YES** (both at or above 8.5). Every HIGH and MEDIUM fix from round 1 landed and checks out on the frame. What is left
  is low: one label double-exposure, two short static beats, one volley 0.1 s into a word, a thrice-used portrait.
- Loudness: **-14.1 LUFS, TP -1.7 dBTP, LRA 3.3** (as gated). Speech-band scan: the only spots > +4 dB over the voice baseline are
  446.6 / 449.9 / 451.5 / 593.2 (locked cannon sample's second reports, logged) and **559.35 (+7.3 dB, m3b volley, fix 3)**.
  The 205.7 train volley (r1 fix 5) is gone from the scan.

## Round-1 fix status
| r1 fix | status | evidence |
|---|---|---|
| 1 m2-7 insert hid the reunion | **FIXED** | Insert now 478.8-486.2 (Chancellor ruins on "Jackson died ... back to his cavalry"). The reunion plays on the map: Lee's banner closes on Stuart's at the crossroads 7:41-7:46, ledger 7:49, KEEP GOING / MASS THE GUNS card 7:55-7:57 on its words. |
| 2 m3-6 insert hid the climax | **FIXED** | Charges/counter-charges over Fleetwood Hill animate 10:13-10:36; insert moved to 649.9-656.5 ("Richmond papers mocked ... stand up to him"). Same Stuart 1863 portrait for the 3rd time though (fix 4). |
| 3 Harpers Ferry label 2.8 s early | **FIXED** | Engine house on screen ~89.0-94.5, label reads from ~90.0; "Harpers Ferry" ends 90.39, "John Brown" ~92.7-93.2 covered. Last Stuart shot on "Now he was a brigadier general". |
| 4 m1d black-unit glitch | **FIXED** | 4 fps strip 204-211: no black silhouettes; units and map darken together from ~208.7 on one ramp. |
| 5 train volley on "train" | **FIXED** | Hit + smoke on the train ~207.7-208.2 (pause 207.71-208.25); no speech-band excess at 205-206. |
| 6 hook army vanishes on "the Union army" | **FIXED** | 5 fps strip 22.4-25.6: close units and Lee stay through the cross-fade (23.8-24.0) and the wide army is there from 24.2. |
| 7 Gettysburg unreadable | **FIXED** (small on phone) | "Gettysburg" reads clear of units at 682.5 under Lee's banner; red ring on Stuart east of the town at 688.6 on "thrown back east of the town". At 640x360 the word is ~6 px tall but legible. |
| 8 e2 dead + wrong year | **FIXED** | Plaque 1864 from 694.0, red column moving from the north edge at 695, 11 May 696, Sheridan banner, 6 MILES NORTH OF RICHMOND 706. |
| 9 m2c night unreadable | **FIXED** | Darker blue-grey night from ~368 on "that night"; warm dawn at 401-402 on "By dawn" (400.3); Confederate boxes regroup visibly 6:36-6:40 ("putting his lines in order"). |
| 10 end empty map + recap cards | **FIXED** | Red army on at 12:01; ride loop draws on "around McClellan"; recap cards now CHANCELLORSVILLE 12:09 / BRANDY STATION 12:11 on their spoken words (727.5 / 730.7); One/Two/Three on their words (741 / 743 / 745). |
| 11 hook-c plaque 13/14 June unspoken | Not done (optional) | Still "13 June" / "14 June" while the voice says "the second day / the next morning". Accepted, not scored. |
| 12 sub "Richmondon" doubling | **Not fixed** | Fix 1 below. |
| 13 m3b volley 559.35 | **Not fixed** | +7.3 dB into "they stopped". Fix 3 below. |

## Remaining fixes (ranked; no re-voice; at most 6)
1. **LOW-MEDIUM, 5:11-5:17 / 311-317 (`scenes-src/sub.js`, local re-render, 17 s scene): carved labels double-exposed.** Through the
   zoom cross-fade the big carved "Washington" ghosts over "Richmond" at the bottom edge and a second "Washington" sits at the top;
   at phone size it reads as smeared text on the teaser for move 2. Fix: fade the carved city labels of the outgoing layer out before
   the cross-fade starts (or keep only one layer's labels), so one "Richmond" and one "Washington" read at any moment.
2. **LOW-MEDIUM, 5:36.5-5:41.7 (`m2a.js`): 5 s static beat.** "His plan was to make Lee retreat, or fight on Hooker's ground" plays
   over a still map; the Fredericksburg force arrives only at 341.7, after "another Union force behind Lee" (~339.4). Fix: a short
   red push arrow from Hooker toward Lee on "make Lee retreat" (~337.3) and bring the Fredericksburg red box + arrow on at ~339.4.
3. **LOW, 559.0-559.4 (`m3b.js`): carbine volley runs ~0.1 s into "they stopped"** (+7.3 dB speech-band excess at 559.35). The first
   ripple is logged at frames 16773-16781 (559.10-559.37). Start it at frame 16770 (559.0) and end by 16779 (559.30), or drop the
   last two shots; pause is 559.00-559.37.
4. **LOW, 10:50-10:56 / 649.9-656.5 (`archive_inserts.json`, assembly only): same Stuart 1863 portrait for the third time**
   (80.9, 94.6, 649.9). Swap the `m3-7` photo to the unused `assets/media/arch_brandy.jpg` (Forbes, "Cavalry charge near Brandy
   Station"), label `CAVALRY CHARGE NEAR BRANDY STATION · EDWIN FORBES` (no date, per SOURCES.md). It fits "the Union cavalry had
   learned it could stand up to him" and adds a new picture. No render.
5. **LOW, 12:28-12:31 / 748-751 (`end.js`): question card fades while "Tell us in the comments, and tell us which commander ..." is
   still spoken**, leaving a dim empty map for ~3 s before SUBSCRIBE. Hold the "1, 2 OR 3?" card until "Subscribe" (~751.2).
6. **LOW (optional), 33-48 (`hook-c.js`): plaque 13 June / 14 June never spoken** in the hook (voice: "on the second day", "the next
   morning"). DAY 2 / DAY 3, as in the pilot, would match the words. Only if hook-c is re-rendered anyway.

## Sound
- -14.1 LUFS, TP -1.7 dBTP, LRA 3.3. Guns at 19.0, 66.8, Hazel Grove 437.9-450.7, Fleetwood 590.3 / 594.9: on visible guns, in pauses.
- Volleys: 36.6 hook, m1c, m1d (now in the 207.7 pause), m2b, m2c, m3d, e2 all clear of words; m3b 559.35 small overlap (fix 3).
- Low-band hit at 593.0-593.5 inside "fired what it had" = the cannon sample's second report after the 590.3 shot (logged, not flagged).
- Music and ambience sit under the voice; no dropouts at the re-rendered scene joins (m1d, hook-a, m2c-m2f, m3a-m3e, e1, e2, end).

## Readability / phone (640x360)
Plaques, stamps (A SINGLE GUN, 6 MILES NORTH OF RICHMOND, NEVER LED INFANTRY), method cards, ledgers, final question: all read.
JONES and H. B. McCLELLAN tags now clear of the boxes (10:10, 10:25). Banner names and THE ARMIES key stay tiny (locked r22 sizes).
Gettysburg legible but small. The sub label smear (fix 1) is the only text that reads badly at phone size.

## Dead stretches (> 4 s without a new beat)
5:36.5-5:41.7 (m2a, fix 2); 12:28-12:31 (end, fix 5); 9:42-9:48 (m3c, ring + rays, borderline, unchanged). The r1 stretches at 6:33-6:41
and 11:34-11:38 are gone.

## Budget
Assembly-only: fix 4. Local re-renders, in order: sub (fix 1, 17 s), m2a (fix 2), m3b (fix 3), end (fix 5). None needs a re-voice.
The film is a YES without them; fixes 1-2 are the ones a viewer would notice.
