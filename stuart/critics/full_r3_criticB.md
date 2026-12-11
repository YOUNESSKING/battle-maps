# Stuart #25 FULL FILM r3 (LAST): CRITIC B (story, sync, sound, readability incl. phone)

Judged: `stuart/build/stuart.mp4` v3 (771.2 s = 755.2 narration + 16 s tail) + `stuart-720p.mp4`, against `critics/full_r2_criticB.md`
and OWNER_DECISIONS 14 (re-rendered: end, m2a, m2f, sub, e1, m3a-m3e).
Method: voice pauses from `audio/voice_owner.wav` (silencedetect -40 dB) + timing.json; 720p sheets 309-321 (2 fps), 333-345 (2 fps),
555-563 (3 fps), 586-616, 662-694, 718-771, 478-492 (1 fps); 640x360 phone stills 682.5 / 688.6 / 747.6 / 748.3; ebur128 on the master;
speech-band (300-3000 Hz) mix-over-voice excess per 50 ms over the whole film. Scratch `/tmp/claude-0/critB_r3/`.

## STAKES TEST (mandatory)
First spoken sentence (0.0-4.7): **"In June eighteen sixty-two, the Confederacy was close to losing its capital."**
**PASS.** The loss (the capital) is the main clause; sentence 2 ties it to this story (100,000 men within earshot of Richmond's church
bells) and the paragraph ends on "Richmond". Hook not re-rendered since r2 (stamp LOSING ITS CAPITAL on "losing", units in frame 0).

## Scores
- **STORY + SYNC: 8.8 / 10** (r2 8.7)
- **SOUND + READABILITY: 8.6 / 10** (r2 8.5)
- **Verdict: YES** (both >= 8.5). The two fixes a viewer would have noticed (sub label smear, m2a static beat) landed, and the m3b
  volley is out of the words. One r2 fix (end card hold) was not done; it costs ~3 s of dim map before SUBSCRIBE, not a block.
- Loudness: **-14.1 LUFS, TP -1.7 dBFS, LRA 3.3** (matches the gate).
- Speech-band scan: excess > +4 dB over the voice only at 36.95 (hook-c volley tail ending at the pause edge 36.99), 69.6, 438-451,
  593.2 (all = the locked cannon sample's second report, ~2.7 s after a visible shot; logged). **Nothing at 559** (was +7.3 dB in r2).

## Round-2 fix status
| r2 fix | status | evidence |
|---|---|---|
| 1 sub label double-exposure | **FIXED** | 5:09-5:20 at 2 fps: one carved "Richmond" at the bottom, no ghost "Washington" through the move; reads cleanly at phone size. SUBSCRIBE on its word 5:17.5. |
| 2 m2a 5 s static beat | **FIXED** | Red push arrow Hooker -> Lee from ~5:37.0 (on "make Lee retreat", pause 337.08-337.32); the Fredericksburg red box enters at the east edge ~5:39.5 (pause 339.06-339.33, "another Union force behind Lee") and its arrow + "Fredericksburg" tag read by 5:42.5. Lee banner + blue line on from 5:36.5. |
| 3 m3b volley into "they stopped" | **FIXED** | Smoke/flash 9:19.0-9:19.3 inside the 559.00-559.37 pause; no speech-band excess at 559. |
| 4 m3-7 insert swap | Declined by owner (Forbes sketch = Rappahannock Station 1864). Logged; not re-flagged. |
| 5 end question card fades early | **NOT FIXED** | "1, 2 OR 3?" appears 12:27 (747) and is fading by 12:28 (748.3 still); "Tell us in the comments, and tell us which commander we should cover next" runs 747.45-751.07 over a dim, empty map; SUBSCRIBE at 12:31. |
| 6 hook-c plaque 13/14 June unspoken (optional) | Not done (hook not re-rendered). Accepted. |

Other item-14 changes checked:
- **Fleetwood Hill (m3a-m3e):** now a slim N-S ridge with the "Fleetwood Hill" carved label; H. B. McCLELLAN tag + single gun on it,
  A SINGLE GUN card 9:50-9:51 on its word; JONES tag 10:13 on "Grumble Jones". Reads.
- **e1:** Harrisburg in frame 11:16-11:19 (unspoken carved town name, map furniture only); 100+ WAGONS tag 11:15-11:17 on "near
  Washington"; plaque 2 July 11:24 / 3 July 11:25 on "second of July" / "On the third day"; red ring east of the town 11:28-11:31.
  Gettysburg label reads at 682.5 at 640x360 (small); at 688.6 the town label is gone while "east of the town" is said (minor).
- **m2f:** Chancellor ruins insert 7:59-8:06; plaque JUNE 1863 at 8:07 on "A month later" (486.2); dusk capped, no longer dark.
- **end:** the 1862 boxes leave before the recap; CHANCELLORSVILLE 12:09 / BRANDY STATION 12:11 on their words; the three method
  rows stand together 12:17-12:18 (>= 2 s); question card + 1/2/3 on their words.

## Readability / phone (640x360)
Plaques, stamps, method card, ledgers, question card, A SINGLE GUN, sub label: all read. Banner names and THE ARMIES key tiny (locked
r22 sizes). Gettysburg legible but small.

## Dead stretches (> 4 s without a new beat)
12:28-12:31 (end, fix 5 unfixed). 10:04-10:12 (m3c, "did not stay ... turned his brigades around"): the wheel-back of the blue
brigades is a slow drift, weak at phone size (borderline). The r2 m2a stretch is gone.

## Owner backlog (no more fix rounds)
1. **end.js:** hold the "1, 2 OR 3?" card until "Subscribe" (~751.2) so the comment ask is not spoken over an empty dim map (12:28-12:31).
2. **m3c:** make the brigades' turn back to the hill read as a gallop (dust/trail) on "turned his brigades around" (~609-612); now a slow drift.
3. **e1:** keep the Gettysburg town label on through "east of the town" (688-689); it is gone when the red ring pulses.
4. **m2f:** red boxes still sit around the Chancellorsville crossroads at 8:07-8:11 (plaque JUNE 1863) after "the Union army fell back".
5. **hook-c:** plaque 13 June / 14 June vs voice "the second day / the next morning" (DAY 2 / DAY 3 would match).
6. Logged/locked, for the owner only: the cannon sample's second report (69.6, 438-451, 593.2 in the speech band), first-ripple level,
   seam plaque ghost, the m3-7 insert reusing Stuart's 1863 photo (third use).
