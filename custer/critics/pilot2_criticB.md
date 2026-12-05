# Custer #23 PILOT 2: CRITIC B, round 2 (story, sync, sound, readability incl. phone)

Judged: `custer/build/pilot2.mp4` (43.66 s, 1080p30, final mix, voice A converted = `audio/voice_owner.wav`) against round 1
(`pilot_criticB.md`), OWNER_DECISIONS 14-18, STYLE_LOCK 1a/1c and the look lock.
Method: 2 fps contact sheets, 5-10 fps crops at every beat, 640x360 phone grid, per-20-ms mix vs voice levels (the mix voice sits +7 dB
over `voice_owner.wav`), 20-150 Hz and 300-3000 Hz bands at the cannon, a per-frame orange-pixel flash counter, a frame-difference cut scan,
a red-pixel tracker on hook-c/d, ebur128 and `check_look_lock.py --audio`. Scratch: /tmp/claude-0/criticB_pilot2/.

Anchor correction: voice A starts at 0.06 s, not 0.73 s. "In July" is 0.06-0.64, "eighteen sixty-three" 0.72-1.90, and "while" is 2.42.
I had the first two anchors wrong in round 1. From "Pickett's" (2.68) on, every round-1 anchor still holds to within 0.02 s.

## Scores
- **(1) STORY + SYNC: 8/10** (was 7)
- **(2) SOUND + READABILITY: 8/10** (was 7)
- **Render the full film: YES.** Fixes 1-2 are content-only and should go in the same pass. Fixes 3-7 are polish.

## Round-1 items
| # | item | status | measured |
|---|---|---|---|
| 1 | cannon impact on "it looked" | **FIXED** | Gun onset 25.70, flash frame 25.733 (same frame). There is no impact boom now. The boom tail under "it looked" (26.10-26.30) is low-band only (<150 Hz, -9..-13 dBFS). In the speech band the voice leads the tail (300-3000 Hz: mix -18 vs voice -16 at 26.14). No word is masked. Cannon +9.7 dB vs voice = r22 exactly. |
| 2 | Lee's cavalry ride not shown | **PARTLY** | A red pin plus trace now rides east round the north of the town, 4.0-5.8. But it plays on "hit the Union front at Gettysburg" (3.66-5.46) and is gone before "Lee's cavalry rode around" (6.06). It also splits off the Pickett cluster, so a cold viewer reads it as Pickett's Charge going east, away from the blue line. The Pickett pins stay static 0-6 s, with only a smoke puff at the blue box on "hit". The landing red boxes now fade in at the top edge at 8.4-8.6 while the camera moves, which reads as an arrival. Better. See fix 1. |
| 3 | Michigan has no visual | **FIXED (thin on phone)** | A gold ring around the Michigan boxes appears ~18.4-19.3 on "one brigade from Michigan" (17.64-19.54). It is clear at 1080p. At 640x360 the ring is ~1-2 px and shows on only some boxes. See fix 3. |
| 4 | fresh regiment empty, "?" early | **FIXED** | `f0` marches in from the south with dust 35.6-36.8, and its gold ring pulses 37.0-37.8 on "left to meet them". The "?" banner fades in at ~39.9-40.0 on "rode a general" (~39.6-40.7). The 35.3-38.4 gap is gone. |
| 5 | plaque before its date | **FIXED** | "July 1863" comes in at 1.37-1.43, inside "eighteen sixty-three" (0.72-1.90), and there is no roll at 9.0. Optional fix 5 below. |
| 6 | volley gate | **NOT (worse on volley 1)** | `check_look_lock --audio`: volley 16.7 = +2.3 dB vs voice (band +3.2..+6.2) **FAIL** (was +2.9). Later 19.62 = +1.1 (band -1.7..+1.3) ok. With fewer shots, volley 1 dropped out of its band. Both volleys sit in pauses. Volley 1's tail is still -10/-11 dBFS at 17.04-17.06, and "the biggest" starts at 17.08: equal level for 2 frames. See fix 2. |
| 7 | count-up contradicts "three and a half" | **MOSTLY** | The card lands 21.40-21.47 on "three" (21.24) and counts from 3,000. It shows 3,0xx-3,4xx through "and a half" and reaches 3,500 at ~22.0 on "thousand". Optional fix 6. |
| 8 | quiet 12.6-14.4 | **FIXED** | The red boxes march south visibly from 13.0, and two blue boxes arrive on "never got there" (12.0). |
| 9 | "Gettysburg" carved at frame 0 | backlog (locked dive) | Now ~75 px, no longer giant. |

## New findings
- **Frame 0 is a dark fade frame** (mean luma 22 vs 89 on frame 1; one frame, 1/30 s). Pilot 1 had the same frame and I missed it. It breaks
  the "clean first frame" rule (1c) and can end up as an auto-thumbnail or preview still. It most likely comes from the dive block's fade-in.
- **Seams:** the frame-difference scan finds no jump at 8.0, 24.05 or 28.81. The only big changes are the locked dive clouds and white-out
  at 6.5-7.4. Hook-a -> c -> d is one continuous map. Good.
- **Flash sync:** each flash lands within one frame of its sound onset: 25.733/25.70, 16.75/16.72, 19.667/19.68, 32.483/32.50, 34.667/34.66 and
  38.433/38.44. There is no flash without a shot and no low-band event without a flash.
- **hook-d volleys** (32.48-32.88, 34.66-35.02, 38.44-38.80) all end before the next word (32.92, 35.18, 39.00). Clean.
- **Column:** the red mass forms into a column of twos on Cress Ridge (26.5-28.5, on "already won") and closes on the gun box over 29-43 s.
  It is readable as a column heading south. The advance is slow: about 20 phone-px of closure from 37 to 42.6 s. That is acceptable for a
  cliffhanger, but "straight at the Union guns" (32.9-34.4) would land harder with a visible lunge on those words.
- **Stamps/cards on their words:** PICKETT'S CHARGE 2.6-2.8 on "Pickett's" (2.68). THREE MILES EAST ~9.4 on "three miles east" (9.18).
  Cross ~12.4 on "never got there". Stuart banner ~21.0 on "Stuart's" (20.76). HORSEMEN on "horsemen" (22.40). "Afternoon" roll at ~25.0 on
  "afternoon". 4 DAYS ~42.4 on "four days" (42.22). THE ARMIES steps out for the 3,500 card. Nothing appears before its word, except the
  fix-1 ride, which is motion and not text.
- **Loudness:** -14.2 LUFS (lock -14.0 +-0.3), TP -1.7 dBTP. On lock. LOOK LOCK OK.

## Phone view (640x360)
Readable: the plaque (July 1863 / 1863 Afternoon), PICKETT'S CHARGE, 3,500, red vs blue, the dust march of the fresh regiment, the "?"
banner silhouette, 4 DAYS (~8 px, just).
Weak: the Michigan gold ring (fix 3), the red arrow (no arrowhead visible; its direction reads only because it starts at the red boxes),
HORSEMEN / THREE MILES EAST / JEB STUART plate / THE ARMIES text (the voice carries them; locked HUD).

## Ranked remaining fixes (content-only)
1. **3.9-6.1 s, Stuart's ride is ~2 s early and comes out of Pickett's group** (`custer/dive/films/custer.json`). Start the ride pin from
   its own spot north-east of the Pickett cluster (not splitting from it) at ~5.4, at the end of "at Gettysburg". Ride fast round the north of
   the town to ~6.3 so it is still moving as the clouds come in on "Lee's cavalry rode around". At the same time, give the Pickett pins a short
   drift toward the blue ridge pins from frame 0, with their pulse on "hit" (3.7). That gives frame 0 moving units and separates the two
   attacks.
2. **16.72-17.06, volley 1 gate FAIL (+2.3 vs +3.2..+6.2) and its tail touches "the biggest"** (`hook-a.js`). Make volley 1 the tighter,
   bigger crash: ~28-30 shots in ~0.30 s, starting on the 16.68 pause start, so it gains ~+1 dB and ends by ~17.00. Keep volley 2 as it is
   (+1.1, in band). Otherwise log the miss as an owner exception next to decision 15.
3. **18.4-19.3 and 37.0-37.8, gold rings too thin for a phone.** Double the ring width (or add a soft gold halo) and hold it ~0.8 s on
   "Michigan", so all four Michigan boxes read at 640x360.
4. **0.000 s, dark frame 0.** Make frame 0 the full-brightness map. If the fade belongs to the locked dive block, log it as owner backlog.
5. *Optional:* plaque at ~0.75 (on "eighteen") instead of 1.40.
6. *Optional:* slam 3,500 at 21.45 (no count-up), or run the ticks 3,400 -> 3,500 only.
7. *Optional:* give the red column a visible lunge on "straight at the Union guns" (32.9-34.4), and give the 9.3-11.5 red arrow a visible
   head at phone size.

## Story (1a) re-check
The stakes are written fresh, and the hook ends on the place ("three miles east of the town"). The promise is spoken as a result at 11.7 s
and in full by 23.2 s. The hook goes back into the danger at 24.1 s. The turn is "a general who had worn his star for four days" with the
"?" banner and the 4 DAYS tag. There is no hero name or portrait before the slam. It stays in one crisis story. The only story defect left
is fix 1: the opening shows the two attacks as one.
