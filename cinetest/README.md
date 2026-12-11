# Cinematic playbook style test (one minute, NOT an episode)

Made 2026-12-11 from the playbook (https://claude.ai/artifact/NK4A34sqWesrj2UTP9SsZY, section "Cinematic upgrades that keep your map look"
+ "Breaking down the Netflix series"). Topic: Jeb Stuart at Brandy Station, 9 June 1863 (move 3 of Stuart #25: same map, same facts,
`stuart/research/FACT_NOTES.md`), so the only thing that changes is the cinematic layer. Output: `build/cinetest.mp4` (1080p30, -14 LUFS, 1:59 since round 3).

**Look:** unchanged Style W borrow look lock v2 (r22): `kit/build_scene.py ... --borrow`, LOOK LOCK OK on every scene, pocket-watch
plaque + THE ARMIES key, the locked film mix (`stuart/tools/make_film_audio.py`, SOUND LOCK OK), voice A (Chatterbox VC of Kokoro am_michael).
Nothing in STYLE_LOCK.md or the lock files was edited. All new things are in this folder only.

## The ten upgrades, where they are (film seconds)

| # | Upgrade | In the test | Code |
|---|---|---|---|
| U5 | Cold open before the move | 0:00-0:08 Fleetwood Hill, the single gun, Gregg's column climbing; cut to black on the last shot | `scenes-src/c1.js` |
| U6 | Scale change | (a) low tilted angle in the cold open only; (b) the map drops into the dark before dawn on "Here is how it came to that", light rises as Buford rides out of the fog | `c1.js` (BW.tilt), `c2.js` (LIGHT night -> morning) |
| U8 | Sound bridge + 1 s silence | the cold open has no music: the last boom carries over the black and the move-3 music swells in under it; before "Stuart held the hill." the music, guns and battle bed drop to silence for ~1.6 s | `tools_ct/assemble_ct.py` (music envelope + mix dip), narration gap 1.6 s |
| U9 | Move tracker | I II III diamonds under the MOVE 3 title (III glows), again on "Stuart held the hill" (III fills) | `_common.js` TRACKER |
| U1 | Stakes line | "If that hill fell, Lee's march north would be found out before it began." shown as action (Lee's march arrow, the infantry pulses, the ring on the hill) | `script.md` c-2, `c2.js` |
| U7 | Clock / counter chip | top-right black plate (date-plate style): 4:30 AM ticking to 4:45 AM; LATE MORNING; HOURS OF FIGHTING 1 -> 14 on "for hours" | `_common.js` CHIP |
| U3 | Depth portrait + typed caption | Stuart's c. 1863 LoC photo, face cut out over its own background (parallax) + depth, warm side light, typewriter caption J. E. B. STUART / BRANDY STATION · 9 JUNE 1863 | `tools_ct/ct_archive.py` |
| U2 | Newspaper headline card | designed card (no masthead, as `stuart/tools/make_headline_st.py`): JUNE 1863 / STUART'S CAVALRY SURPRISED / ON THE RAPPAHANNOCK, push-in | `ct_archive.py` |
| U4 | One named voice, quieter | "It made the Federal cavalry." in a second voice (Kokoro am_fenrir, -5 dB, band-limited, small room) over the Forbes Brandy Station drawing in sepia, typed in | `narrate_ct.py`, `ct_archive.py` |
| U10 | Breathing camera | every hold drifts (no camera key repeats a framing) | camera keys in every scene |

## Borrowed from WWII: From the Frontlines (Netflix, 2023)
Kept from the locked "Frontlines" look: 3D-depth photos in the projector frame, the headline card, archive only after the hook.
New in this test from the series: a real participant's voice between narration beats (U4), the drop to ground level / time of day (U6),
crisis-first structure (U5), silence before the reveal (U8), short plain narration lines.

## Round 3: two minutes + professional title cards (owner, 2026-12-11, voice call)
Owner on round 2: "too cheap ... you just cut to black ... make it more professional", have independent critics check it, "make this two minutes".
- **Title cards v2** (`assemble_ct.py` make_card): no bare cut. The last frame holds, pushes in 4.5 %, desaturates, softens and sinks to ~10 %
  brightness; the sound fades out over 0.55 s into total silence (measured -240 dB); the title rises between two gold hairlines that draw out
  from the centre, with a small gold date line (9 JUNE 1863 · FLEETWOOD HILL / 1885); then the dark dissolves up into the next shot as the
  sound returns. 2.6 s each.
- **Two minutes (1:59)**, three new beats, facts from `stuart/research/FACT_NOTES.md` + `FACTS_B.md`:
  - c-3b (`scenes-src/n1.js`): the 8 June review for Lee (sepia flash-back, cavalry column past Lee's banner), then 11,000 Union "horse and foot"
    across both fords with orders to "disperse and destroy"; ends wide on Stuart's banner = the scale cut into the portrait.
  - c-6b (`n2.js`): 14 HOURS chip, THE LARGEST CAVALRY BATTLE OF THE WAR card, casualty card UNION ABOUT 900 / CONFEDERATE ABOUT 500,
    Pleasonton's banner, then Culpeper: Lee's infantry, never found (pays off the stakes line).
  - c-9..c-11 (archive, `tools_ct/ct_archive_r3.py`): O'Sullivan's Gettysburg, July 1863; Buford and David McM. Gregg (Brady glass negatives,
    LoC, no known restrictions; depth + parallax + projector frame + typed captions); last line over the held map, slow pull-out, fade.
- **Two independent critics** (picture/edit, story/sound) scored the first round-3 cut 5/10 each. Fixed after them:
  map flash between Buford and Gregg (archive clips now hold their last frame), the flash-back plaque (now 8 JUNE 1863 / The day before),
  LATE MORNING shown twice (chip dropped), the HOURS counter now reaches 14 before the card, the cards keep the map visible (~35 %, not black)
  with a text shadow and a bigger date line, the end hold without the McClellan tag and with a visible pull-out, an audible second music layer
  (~13 dB under the voice, ducked <= 6 dB; the locked mix itself unchanged, SOUND LOCK OK), the quote 4 dB louder and less filtered, the payoff
  lines read slower, an aftermath bed under c-6b, Gregg introduced in c-10 ("who had led that second column at Brandy Station"), division
  captions instead of dates on the portraits.
  Not changed (owner decisions / locked): the hard cut to Stuart's face (owner's technique 2); both silent cards (owner's technique 3, though
  critic B wants only one); the c2 night darkening, the designed headline card and the locked mix's effects ducking (round 1 / locks); the
  c-2 stakes line "found out before it began" (critic B: an inference, not in FACT_NOTES).
  New facts used (not in FACT_NOTES yet): the 8 June review before Lee (`stuart/research/FACTS_B.md`), McClellan's exact line (1885 book; verify
  wording), Buford's division holding west of Gettysburg on 1 July and Gregg's 2nd Division turning Stuart back on 3 July (NPS; Custer #23 notes).

- Old renders reused: the new paragraphs sit between the old scene windows with the same gaps, and Kokoro gives the old paragraphs the same
  length (±0.01 s), so c1-c4 were not re-rendered (only c3 for the plaque).

## Round 2: the four Frontlines-trailer techniques (owner, 2026-12-11)
New film times (the two cards push everything after them later).

| # | Technique | In the test | Code |
|---|---|---|---|
| T1 | Real voices (public-domain veteran / oral-history audio + subtitles) | **NOT DONE, owner decision.** No recording of anyone from Brandy Station is known. Nearest public-domain option: Civil War veterans filmed at the 1938 Gettysburg reunion (Universal Newsreel, National Archives, public domain): different battle, recorded 75 years later, and it needs archive.org / catalog.archives.gov allowed in the network. Library of Congress search found nothing usable. | - |
| T2 | Change of scale | 0:29.0: hard cut (no dissolve, both ends) from the wide map, Stuart's banner tiny in the middle, to a tight crop of his face (head and beard fill the frame) on "Jeb Stuart" | `assets_ct/arch_stuart_tight.jpg`, `ct_archive.py`, `assemble_ct.py` ARCH "hard" |
| T3 | Silent black cards | 0:51.0-0:53.0 "BY EVENING" before "Stuart held the hill." (the plaque turns to Evening under the card); 1:02.2-1:04.2 "TWENTY-TWO YEARS LATER" before the 1885 quote, then a hard cut into the quote. White Cinzel on pure black, **digital silence** on both (measured -240 dB); spliced into the timeline in the assembly, so no re-narration | `assemble_ct.py` CARDS, `c3.js` (plaque) |
| T4 | Sound under the narration | distant guns = the locked cand5 battle bed (already in the film mix); NEW licensed Epidemic Sound layers: wind under the whole film (-36 dB, +6 dB in the fog), boots on "Lee's march north" (-31 dB), hooves on the Union column (cold open), on Buford out of the fog and under the charges (building, -25 dB); all distance-filtered. Music builds +9 dB from "Jeb Stuart" to the end of the charges, then **cuts dead** into the first card | `assemble_ct.py` |

T3 vs STYLE_LOCK 1c: the cards are text the narrator does not say. "BY EVENING" and "TWENTY-TWO YEARS LATER" are both true (Pleasonton withdrew late in the day; McClellan's book is 1885), but they break "nothing on screen before the narrator says it": a test, not a rule change.
Licensing: the Epidemic Sound files (`assets_ct/sfx_es/`, gitignored, not committed) are downloaded through the channel's Epidemic Sound connection; the CDN host `audiocdn.epidemicsound.com` was added to the "battle-maps" environment.

## Things to decide (rule conflicts and open points)
1. **Tilt (U6a):** the owner switched BW.tilt off on 2026-12-02 because it softens the frame. It is used here only for the 7 s cold open, as the test of the idea.
2. **Cold open without a plaque:** STYLE_LOCK 1c says the date plate never disappears, and also that nothing is on screen before it is spoken. The cold open is a flash-forward with no date spoken, so it has no plaque; it appears with "1863" on the title.
3. **Counter chip position:** top-right, where the side key plate sits in non-borrow films; in a non-borrow film it would need another corner.
4. **The quote (U4):** "One result of incalculable importance certainly did follow this battle, it made the Federal cavalry": H. B. McClellan,
   *The Life and Campaigns of Major-General J. E. B. Stuart* (1885). FACT_NOTES has it only as a paraphrase ("confessedly inferior"): **verify the exact wording against the 1885 text before using it in an episode.**
5. **Headline card:** a designed summary card (no real masthead or invented quote), the same kind as Stuart's `headline_ride.jpg`.
6. **Archive grade:** the locked projector frame keeps its teal-orange grade; the playbook's "avoid" list names teal-and-orange for the whole video, which this test does not do.
7. **Length:** 67 s (one minute of narration + the cold-open black + the two 2 s cards).

## Rebuild
```
cd tts && python3 ../cinetest/tools_ct/narrate_ct.py                                   # voice.wav + quote.wav + timing.json
/home/user/cb-venv/bin/python tts/convert_voice.py cinetest/audio/voice.wav tts/voices/test_A_chatterbox.mp3 cinetest/audio/voice_owner.wav
python3 tools_ct/make_masks_brandy.py brandy   # the brandy water/land/swamp masks (gitignored in stuart/assets)
bash tools_ct/build_ct.sh c1 c-1 c-1; ... c2 c-2 c-3; n1 c-3b c-3b; c3 c-4 c-6; n2 c-6b c-6b; c4 c-7 c-8
bash tools_ct/render_ct.sh c1 c2 n1 c3 n2 c4        # local SwiftShader
python3 tools_ct/ct_archive.py                # build/arch/*.mp4
python3 tools_ct/ct_archive_r3.py             # the Gettysburg ending clips
python3 tools_ct/assemble_ct.py               # build/cinetest.mp4
```
Needs: `stuart/assets/brandy_land.png` (`stuart/tools/make_land.py brandy`), `stuart/assets/brandy_m_{water,land,swamp}.png`,
`stuart/assets/media/sfx/` (copy of goosegreen's locked kit), `/opt/models/depth_anything_v2_small.onnx`, rembg (`pip install rembg`).
Network: the personal environment "battle-maps" (Hugging Face + PyTorch hosts) for voice A and the depth model.

## Cost
No paid API or generation credits were used (round 2: three sound effects through the existing Epidemic Sound connection; the download tool showed no charge): Kokoro, Chatterbox, Depth Anything and rembg run locally; rendering was local (no RunPod).
