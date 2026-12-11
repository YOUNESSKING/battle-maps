# Stuart #25 PILOT: CRITIC B (story, sync, sound, readability incl. phone)

Judged: `stuart/build/pilot/pilot.mp4` (55.69 s, 1080p30; the dive + hook-a, hook-c, hook-d; voice A) against STYLE_LOCK 1a / 1c / 1d,
`research/START_BATTLE_25_STUART.md`, LOCK.md 4 and the earlier critic-B defects (Wayne pilot / full r1, Longstreet full r1).
Method: word times from `audio/voice.wav` silences (-45 / -38 dB) + character interpolation (voice_owner.wav sits in the mix at lag 0,
envelope r 0.84-0.97 per 4 s window); 2 fps contact sheets 0-55.7 s, 5-10 fps strips at the seam (7.2-9.2), the plaque hand-off (8.0-9.2),
the pull-out (22.6-24.2) and the "?" banner; 640x360 phone sheet; ebur128; 40 ms speech-band (300-3000 Hz) and low-band (<120/150 Hz)
levels plus band spectra of every thump. Scratch: /tmp/claude-0/critB_pilot/.

## STAKES TEST (mandatory)
First spoken sentence (0.04-5.01): **"In June eighteen sixty-two, the Confederacy was close to losing its capital."**
- **PASS.** The date is a lead-in. The main clause is the stake: *the Confederacy was close to losing its capital* (the audit's own
  example list says "a capital"). The next sentence makes it concrete (100,000+ men within earshot of the church bells), and the
  paragraph ends on the place name "Richmond" (12.6 s) with the gold ring pulse on the word.
- **Swap test: borderline PASS.** "Close to losing its capital" alone could open any Peninsula / Seven Days film (Lee, Jackson, Magruder).
  The church-bells sentence is what makes it this story. Keep the pair together. Do not reuse the first sentence alone in a later film.
- Stamp LOSING ITS CAPITAL at 3.9 lands on "losing" (3.9). OK.

## Scores
- **STORY + SYNC: 7.5/10**
- **SOUND + READABILITY: 7.5/10**
- **Verdict: YES for the full render, but only with fixes 1-5 applied.** All are content-only: scene timings, positions, one tag, one
  stamp, and one sound cue to find and drop. The stakes line passes, so nothing blocks.

## Hook checklist
| check | result |
|---|---|
| stamp in the first second | Plaque JUNE 1862 slam at 0.62 with hit + shake. PASS. |
| clean first frame | Units and flags are on the wide map at frame 0 under a fade-in, with no text. PASS. |
| dive within ~6 s | The fall starts at 5.6, clouds 7.0, white-out 7.5-8.0, landing ~8.6. PASS. |
| hard number on its words | "more than a hundred thousand" (~7.1) is said inside the clouds. The 100,000+ card comes at 9.3, **2.2 s after its word**, while the narrator says "stood so near". Acceptable because the white-out makes text impossible, but it is the weakest part of the stakes frame. |
| promise spoken as a result by 10-15 s | **LATE.** "all the way around the Union army" ~23.9, "came back with the answer" ~29.7. The brief planned ~20 s. 13.9-21.5 (Lee did not know / so he sent his cavalry) is set-up, not result. The visual payoff (the loop closes at 29.2) is inside ~0:30. See fix 6. |
| something new every 2-4 s | Beats at 0.6, 2.4, 3.9, 5.6, 5.75, 7-8.8, 9.0, 9.3, 12.6, 13.9, 15.85, 17.55, 19.0, 19.6, 22.6, 23.1-24.0, 24.2, 26.4, 27.0, 28.3, 29.2, 31.1, 32.9, 33.3, 34.3, 36.6, 37.2, 39.5, 39.9, 40.9, 43.0, 43.9, 45.4, 48.8, 50.5, 52.8, 53.7. **No gap over 4 s.** PASS. |
| no hero name before the slam | The "?" banner, the legend reads "Lee's cavalry", there is no Stuart portrait. PASS. |
| twist shown as action | **WEAK.** The hook's one human detail is "father-in-law" (52.8). Its only visual is a thin dark ink line (52.8) that runs beside the column's road and reads as another road (crop at 54.6). See fix 3. |
| reads cold | Mostly yes. "They lost one man. **But** on the second day..." is a rewind that a cold viewer can misread as a second ride after the return. The hard cut from the Peninsula-wide loop (32.94) to an unlabelled close-up with no loop line makes it worse. See fix 4. |

## On-screen text vs its spoken word (1c: on or after the word)
| item | word (s) | on screen (s) | verdict |
|---|---|---|---|
| plaque JUNE 1862 | "June" ~0.3, "eighteen sixty-two" 0.65-1.9 | 0.5-0.62 | OK |
| stamp LOSING ITS CAPITAL | "losing" ~3.9 | 3.9-6.3 | OK |
| card 100,000+ / UNION SOLDIERS | ~7.1 | 9.3-12.2 | after the word (late, see above) |
| ring on Richmond | "Richmond" 12.58 | 12.6 | OK. **But the Richmond label is ~100 px, carved faintly at the left frame edge and half cropped (12.5-13.5). At 640x360 it is barely legible on the stake's own payoff word.** |
| Lee banner | "Robert E. Lee" ~15.0-16.6 | 15.85 | OK |
| card 1,200 RIDERS | "twelve hundred" ~22.4 | 22.57 | OK |
| card 100+ | "a hundred miles" ~27.0 | 26.44 | **0.5 s early** (lands on "more than"). MILES at 27.0 OK. |
| IN 3 DAYS | "three days" ~28.9 | 28.34 | **0.6 s early** (on "in") |
| card 1 / MAN LOST | "one man" ~31.7 | "1" at 31.12, MAN LOST 31.49 | **"1" is 0.6 s early** (on "They") |
| plaque DAY 2 | "second day" ~33.47 | 33.30 fade, 33.36 tick | 0.1-0.2 s early, negligible |
| plaque DAY 3 | "next morning" ~39.9 | 39.86 | OK |
| carved CHICKAHOMINY | ~40.95 | 40.94 | OK |
| flood wash / bridge cross | "in flood" ~43.1 / "bridge" ~44.2 | 42.98 / 43.97 | OK / 0.2 s early (on "its"), negligible |
| tag COOKE | "Cooke" ~51.4-51.8 ("Philip St. George" 50.38-51.4) | **50.46** | **~1.0 s early.** The name is on screen while the narrator is still saying "Philip St. George". |
| "?" banner | "the man leading the ride" ~53.6 | 53.73 | OK |

## Picture defects (story / readability)
1. **23.1-24.0: the army vanishes and leaves a lone smoke puff on an empty map.** On "went all the way around the Union army" the close
   units, Lee and the 3 riders fade out (`TOUT = 23.1`). The cannon's smoke cloud stays alone over empty ground for ~0.9 s (strip
   22.6-24.2), then the wide shot fades in. The Union army disappears exactly as it is named.
2. **8.4-8.9: plaque hand-off artifact.** During the landing a second, **mirrored / upside-down "June 1862" plaque** shows above the 2D
   plaque at the top-left (10 fps strip 8.0-9.2), with a sliver of a third at the left edge. The dive plaque is also smaller than the 2D
   plaque, so the size jumps at ~8.2.
3. **48-55.7: the pursuit sits on the column's tail.** The red COOKE box is ~60 screen px behind the rear blue box on the same road, so red
   and blue read as **one mixed column** at phone size. This also contradicts the story to come in m1-7 ("When the Union cavalry reached the
   river, Stuart was gone" after ~3 hours of bridge building) and the script's own "on their trail".
4. **Landing 8.6-9.0 on empty ground.** The script says "landing on the Union lines". The landed frame shows grass only for ~0.4 s before
   the boxes fade in at 9.0. Minor.
5. **Phone 640x360:** THE ARMIES key (~90x40 px at 1080) is unreadable. This is the locked r22 size, so it is not faulted. The COOKE tag is
   ~10 px tall, the Lee banner name ~4 px, the "?" banner fine as a shape. The 1,200 / 100+ / 1 cards and the plaque read well.

## Sound
- Loudness: **-14.1 LUFS, TP -1.8 dBFS** (ebur128 on the mp4). Matches the gate and the lock (-14.0, TP <= -1.5). The gate's cannon +8.4,
  impact +6.3, first ripple +2.7 (known deviation: volley in a pause) and later +0.1 are accepted as reported.
- **Cannon 19.0:** in the pause after "was weak" (18.93-19.55). Clean onset. The low-band tail is still -12.6 dB under "So" (19.58) and
  falls to -17 by 19.75. Speech band clear. On headphones it is borderline, but OK.
- **Carbine volley 36.62:** in the pause after "road," (36.57-36.87). The ripple's speech-band energy (-16..-18 dB, 36.70-36.94) runs
  ~80 ms into "and they had" (onset 36.87). Small masking of "and". OK.
- **UNSEEN BOOM 21.75-22.25 (defect).** A second cannon-like thump, low band -6.5 dB RMS (25 ms windows) / -8.7 dB (250 ms). Its spectrum
  matches the 19.0 cannon: 60-250 Hz heavy, nothing above 2 kHz, so it is not a "hit". It sits in the pause before "About twelve hundred
  riders" and runs under that word's onset (22.15). Nothing fires on screen at 21.75: the gun fired once at 19.0, and the riders are
  moving north. This breaks 1c "artillery only where visible". Likely source: the 3D-film gun cue (`gun cand1_hit +2 dB at 19.0 (film s)`
  in film_audio.log) doubling the kit cannon, placed on another clock, or a second report inside the cannon sample. Phone speakers cut
  most of it. Headphones hear a phantom second shot.
- Other thumps: 0.86 (plaque hit), 12.63 (Richmond ring hit), 44.07 (bridge-cross hit) and 53.8 ("?" banner hit) are all "hit"-shaped
  and on visible events. OK. Ambience in the pauses is -44..-48 dBFS. OK.

## Fixes, ranked by impact (content only; no change to the sound kit, levels or mix values)
1. **HIGH, 21.75 s, sound (hook-a / film audio): remove the unseen second boom.** Find which cue lands at 21.75: the 3D-film
   `gun cand1_hit` at "19.0 film s" or the cannon sample's tail. Keep exactly one cannon report, at 19.0, on the visible shot. Then confirm
   with `--audio-only` that the low band in 21.5-22.3 falls back to the voice's level (about -20 dB).
2. **HIGH, 23.1-24.0, `scenes-src/hook-a.js`: no empty map with a lone smoke puff on "the Union army".** Move `TOUT` from 23.1 to the
   cross-fade (~23.9), so the close units, Lee and the riders dissolve into the wide shot together with the wide army (24.0). Also end the
   cannon smoke by 23.1: give the smoke a lifetime / capBox end at ~22.9, or fade the GL volley layer with the units.
3. **HIGH, 52.8-55.7, `scenes-src/hook-d.js`: show the twist.** On "father-in-law" (`W_.fil` 4.57 = 52.75) add the stamp
   **FATHER-IN-LAW** (the narrator's word, so 1c-safe) between COOKE and the "?" banner. Redraw the inkTrace as an arc **off the road**
   (e.g. from the COOKE tag out west and down to the "?" banner), in red-to-blue or gold, so it cannot read as a road. Optional: Cooke as a
   red portrait banner instead of a tag, since he carries the hook's human line.
4. **MEDIUM, 32.94-48, `scenes-src/hook-c.js` + `hook-d.js`: keep the geography and the rewind readable.** Draw the hook-a loop trail
   faintly (opacity ~0.35) on the `ride` map from frame 0 of hook-c and hook-d. LOOP is already in ride px: the comment says x/2+734.5,
   so use the raw ride coordinates. The column then visibly rides on the loop the viewer just saw, and "But on the second day" reads as
   "back inside that ride", not as a second ride.
5. **MEDIUM, 48.2-55.7, `scenes-src/hook-d.js` (and the hook-c trail units): open the gap between pursuers and column.** Hold k0/k1/k2 at
   >= 200 screen px up the road (k0 near ride y ~1040 instead of 1118-1132, k2 at the top edge), so "on their trail" reads as pursuit and
   not contact. Also move the COOKE tag to "Cooke": `nameAt: W_.cooke + 1.15` (~51.4).
6. **MEDIUM, story, hook-2 (script + voice): bring the promise forward.** Trim "The new Confederate commander, Robert E. Lee, did not know
   where that army was weak. So he sent his cavalry to find out." (13.9-21.5) to one line, e.g. "Robert E. Lee had to know where that army
   was weak." That moves "all the way around the Union army" from ~23.9 to ~19 s. Optional for the full render if a re-voice is too costly.
   If it is not done, log it as a known 1a deviation.
7. **LOW-MEDIUM, 8.4-8.9, the dive seam (dive/films/stuart.json / the seam composite): kill the mirrored second plaque.** Hide the 3D
   plaque from SW+0.9 (8.3), or start the 2D plaque only after it is gone, at the same size as the dive's, so there is no size jump.
8. **LOW, 1c timing, `hook-a.js` `W_`:** `days` 28.29 -> 28.9 (IN 3 DAYS), `lost` 31.09 -> 31.65 (the "1" on "one man"), `miles` 26.41 -> 26.95
   (100+ on "a hundred").
9. **LOW, 12.5-13.5, `hook-a.js` `CRI`: frame Richmond fully.** Shift CRI ~150 rich px right (or `PP(980,1040)`) so the city and its
   carved name sit inside the frame, not on the left edge, when the stake's place name is spoken.
10. **LOW, 8.6-9.0:** start the close red/blue boxes at SW+1.2 (8.6) instead of SW+1.6, so the landing hits the lines as scripted.

## Not repeated from earlier critics (checked)
No hero name before the slam, no gap over 4 s (Wayne pilot fix 2 / full r1 #4), volleys in pauses with short ripples (Wayne r1 #11), stamp
sizes readable (Wayne #10). Frame 0 is dark from the fade-in (Wayne #13 backlog), unchanged.
