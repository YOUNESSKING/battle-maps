# Wayne #24 PILOT: CRITIC B (story, sync, sound, readability incl. phone)

Judged: `wayne/build/pilot.mp4` (51.45 s, 1080p30; hook-1 .. hook-3b; voice A + locked mix), against STYLE_LOCK 1a / 1c / 1d,
`research/HOOK_STAKES_AUDIT.md`, the look lock (LOCK.md 1 + 4) and the Custer critic-B format.
Method: 2 fps contact sheets, 10 fps crops at every card/stamp/banner, a frame-0 luma check, and 40 ms speech-band (300-3000 Hz) and
low-band (20-150 Hz) levels of `build/pilot_audio.wav` against `audio/voice_owner.wav`. The voice track aligns at lag 0 (envelope r = 0.98),
and in pure speech the mix sits +5.0 dB over the voice. Word times come from the scene headers and the voice envelope.
Scratch files: /tmp/claude-0/s/447378330611/scratchpad/cb/.

## Scores
- **STORY + SYNC: 8/10**
- **SOUND + READABILITY: 7/10**
- **Verdict: YES.** The stakes line passes and nothing blocks. Fixes 1-4 are content-only and can go in the same pass as the full render.

## STAKES TEST (mandatory)
First spoken sentence (0.00-12.09): **"In the summer of seventeen seventy-nine, the Revolution was losing its road across the Hudson, the ferry
between New England and the rest of the states, to a British fort on a rock called Stony Point."**
- **PASS.** The year is only a lead-in. The main clause is the stake: *the Revolution was losing its road across the Hudson*, the link
  between New England and the other states. It is concrete, and FACT_NOTES "Hook stakes line" logs it as sourced. "Losing" (not "cut in two")
  is honestly worded.
- **Swap test: PASS.** The King's Ferry crossing and a fort on a rock belong only to this story.
- **Ends on the place name: PASS.** "Stony Point" is spoken at 11.52 s. The live label lands at ~11.5 s.
- **Weak point:** the stakes frame runs 12.1 s (the rule asks for ~8 s). That pushes the promise later (see fix 5).

## Hook checklist
| check | result |
|---|---|
| promise spoken as a result | The result begins with "In about thirty minutes" at 17.8 and is complete with "took the fort, and almost every man inside it" at 21.9-25.0. It is inside the 10-25 s window but outside the 1a target of 10-15 s. The visual payoff (hatching, then the red boxes go grey) lands at 22.5-24.3. OK. |
| camera dive | The fall starts at 5.6, clouds 7.0, white-out 7.5, landing 8.5-8.8. **PASS** (within 6-9 s). |
| something new every 2-4 s | Beats at 1.1, 3.85, 5.2, 6.15, 6.5-8.8, 9.65, 11.5, 13.9, 14.3, 16.3, 17.9, 19.1, 20.5, 21.9, 23.2, 25.4, 26.3, 27.0 ... 33.3, 34.54, 37.4, 40.7, 41.2, 42.5, 43.3, 44.8, 45.9, 50.3. **One gap over 4 s: 27.0-33.3 (6.3 s).** In that stretch there is only a slow wade plus a slow push, and nothing marks "The southern column" (29.84) or "flooded marsh" (~31). See fix 2. 44.8-50.3 is carried by the lunge (45.9) and the push (~48). Borderline but OK. |
| no hero name before the slam | **PASS.** The text says "a general". The "?" silhouette banner is used, with no name and no portrait. |
| one crisis story, reads cold | **PASS.** "But at midnight" plus the dip to black reads as a rewind. Small nit: "The southern column" uses *the* for something never spoken before. Only the picture introduces the columns. See fix 6. |
| 1d devices | Only the hook is in the pilot. The danger is back on screen by 25.8 and the turn ("waded a general") comes at ~50, as planned. |

## Cards / stamps / labels / banners vs their words (1c: on or after the word)
| item | spoken word (s) | on screen (s) | verdict |
|---|---|---|---|
| plaque SUMMER 1779 | "seventeen seventy-nine" 0.99 ("summer" ~0.5) | 1.10 (fade from 1.0) | OK |
| red box on Verplanck's Point | "losing" 3.75 | ~3.85-4.0 | OK |
| carved HUDSON | "Hudson" 5.15 | ~5.2-5.5 | OK |
| ferry ink trace | "the ferry" 6.12 | ~6.15 | OK (thin; it goes into the fall at once) |
| British flag on the works | "British fort" 9.65 | ~9.7-10.0 | OK |
| STONY POINT label | "Stony Point" 11.52 | ~11.5 | OK |
| card 600+ | "six hundred" 13.77 | 13.9-14.0 (hit) | OK |
| sub BRITISH SOLDIERS | "British soldiers" 14.32 | 14.3-14.4 | OK |
| sub 15 CANNON + 3 gun boxes | "fifteen" 16.26 | 16.3-16.4 | OK. The card stays 13.9-17.5 = 3.6 s (the rule is 2-3 s). Minor. |
| blue columns appear | "In about thirty minutes" 17.82 | ~17.9 | OK |
| plaque NIGHT | "the night" ~19.6 ("in the middle" 19.07) | ~19.3-19.5 | OK (inside the phrase) |
| THE ARMIES | "American light infantry" 20.55 | ~20.5 | OK |
| hatching, flag swap | "took the fort" 21.88 | hatching ~22.3, US flag ~23.5 | OK |
| captured (grey) | "almost every man" 23.2 | 23.5-24.3 | OK |
| plaque MIDNIGHT | "midnight" ~26.1 | ~26.3 (tick) | OK |
| stamp WAIST-DEEP | "waist-deep" 33.20 | ~33.3 | OK |
| stamp IN SILENCE | "in silence" 43.55-44.07 | **44.7-44.8** | **Late by ~1.2 s.** It lands on "from both ends", after the word has ended (fix 3). |
| "?" banner | "a general" ~50.1-50.6 | 50.3 | OK |
| town labels Peekskill / Haverstraw | never spoken | from frame 0 | Basemap labels under the locked dive. Not a card, but on-screen text nobody says. Backlog (same as the Custer "Gettysburg" carve). |

## Sound
- **Cannon (34.54):** it fires in the pause after "worse," (34.51-34.83). Its speech-band tail meets the "s" of "straight" at 34.82-34.90 at
  about equal level (mix -29 vs voice -34 / -28.5). The vowel at 35.0+ is clean. A low-band rumble (-12.5 dBFS) runs under "straight"
  until ~35.0. **No word is masked.** Gate: +9.3 vs r22 +9.7. OK.
- **Volley 1 (centre party, 40.67-41.04):** the first shot lands on 40.67, inside the pause 40.63-41.01. **The last two shots (41.00, 41.04)
  fire on the onset of "to draw".** At 41.04 the mix is +6.4 dB over the voice for ~60-80 ms. "Draw" (41.20+) is clean. "To" is clipped but
  still understood. Fix 1.
- **Volley 2 (British answer, 42.50-42.87):** clean. It ends 42.95, and the next word ("The real attack") is at 43.23. The shots start on
  the decaying tail of "eye" (-32..-40 dB), which is acceptable.
- **The later-ripple gate FAIL (+3.0 vs r22 -0.2):** this is the known Custer decision-15 case. Both volleys sit in pauses, so the voice duck
  never acts. My analysis finds no masked word apart from the ~60 ms "to" overlap above. Once fix 1 is in, I recommend logging it as an owner
  exception next to Custer decision 15.
- **Speech-band scan of the whole pilot (40 ms windows where the voice is active, mix more than 2.5 dB over the voice):** only 41.04 (volley 1),
  37.28 (+7.5 dB on the weak onset of "In the centre", at the hook-c -> d seam: some seam/march SFX; check it) and 41.44 (+2.6, negligible).
  The card hits (1.29, 13.9) mask nothing. Music sits well under the voice.
- -14.0 LUFS, TP -1.8 dBTP: on lock.

## Readability (phone 640x360, night)
- Readable: the plaque, the 600+ card (the big numeral; the sub-lines are small but legible), red vs blue boxes at night, captured-grey vs
  red, the "?" banner silhouette, and the cannon fireball.
- **Weak:** the WAIST-DEEP and IN SILENCE stamps are ~170 x 35 px at 1080p, so the letters are ~6-7 px on a phone (fix 4). The ferry ink
  trace (6.15) is hard to see before the fall. THE ARMIES text is tiny (locked HUD; owner's choice, not flagged).
- Night: the hook-2/3 "night" reads mostly from the plaque plus a blue vignette. The ground stays fairly bright green. Contrast is fine for the
  units. This is the locked LIGHT value, so it is not a defect, just an observation.
- **Frame 0 is a dark fade frame** (mean luma 24.8 vs 97.2 on frame 1). This is the same defect as Custer pilot 2 (the dive block's fade-in).
  It breaks the 1c "clean first frame" rule and could become the preview still.

## Defects and exact fixes (ranked)
1. **MEDIUM, 41.00-41.08, volley 1 tail on "to draw".** `scenes-src/hook-d.js`: `V1 = 3.5` and span 0.3 give shots to 3.867 (scene time).
   Set the span to **0.22** (or V1 = 3.47 with span 0.24) so the last shot is at or before 3.76 (film 40.93), at least 80 ms before "to" (3.84).
   Keep 13 shots, so the volley gets denser and, if anything, louder for the gate.
2. **MEDIUM, 27.0-33.3, 6.3 s with no new beat** (hook-c). On "The southern column" (scene 4.02, film 29.84), give the three southern boxes
   a focus-light circle or gold pulse (`BW.LOCK.focus`). On "flooded marsh" (~5.6 / film 31.4), make the water rings bigger or brighter for
   ~1 s. That gives beats at 29.9 and 31.4.
3. **LOW-MEDIUM, 44.8, IN SILENCE ~1.2 s late.** `hook-d.js`: the stamp should start at `T_SIL` = 6.45 scene (43.62 film). Check the
   wstamp start argument; it renders at ~7.6 scene. Put the start at 6.45 and keep the hold to ~2.5 s.
4. **LOW, phone, WAIST-DEEP / IN SILENCE stamps too small.** Raise the font from 32 to ~48-52 (the hook-1a stamp size), so the letters are
   about 10 px or more at 640 px.
5. **LOW, script, stakes frame 12.1 s, promise at ~18-22 s (1a target 10-15 s).** Optionally trim the apposition: "...losing its road
   across the Hudson, King's Ferry, to a British fort on a rock called Stony Point." That saves ~1.5 s, but it changes the voice, so the dive
   pin times (Hudson 5.15, ferry 6.12) would need to be re-measured. The owner may keep it as is: the line is strong and passes.
6. **LOW, script, cold read.** In hook-3, "The southern column" is the first spoken mention of the columns. Option: in hook-2, "In about
   thirty minutes, in the middle of the night, two columns of American light infantry took the fort...", or in hook-3, "One of the two
   columns had to wade...". Re-grep the `B.at` phrases afterwards.
7. **LOW, 0.000, dark frame 0.** Start on the full-brightness map. If the fade belongs to the locked dive block, log it in owner backlog
   together with the Custer finding.
8. **POLISH:** the 600+ card is up 3.6 s (rule 2-3 s): let it leave at ~16.9, right after 15 CANNON has been read. Check the 37.28 seam
   sound (+7.5 dB over the onset of "In").
