# Geronimo FULL FILM, ROUND 3 (final): CRITIC B (story + sync / sound + readability + In The Margins format)

Judged: `build/geronimo.mp4` (1608.1 s = 26:48, 1920x1080, built 23 Dec 09:32, commit 5265c34). The voice and timing have not changed since r2: `audio/voice_owner.wav` md5 0ccbe957…, dated 02:52. So the faster-whisper base.en word list from r2 (4,126 words) is still valid, and I re-used it. Film time = voice time.

How I checked it:
- **Motion map:** a full-film map at 10 fps (96x54 grey diff). A hold = motion below 0.25 for more than 4 s.
- **Loudness:** ebur128 with true peak on the master.
- **Gunfire:** the voice-only RMS against the film mix at 20 ms resolution, across the c2 volley.
- **Frame strips:** at every r2 fix spot (0.25-2.5 s steps), plus full-res crops for text sizes.
- **Chapter starts:** a 5-frame sheet for each of the 8 chapter starts, read against the voice energy onset.

## STAKES TEST: PASS

The first spoken sentence (0.0-10.1 s): *"In eighteen eighty-six, about five thousand American soldiers were hunting fewer than forty Chiricahua Apaches along the Mexican border, and they were about to fail."*

Why it passes:
- Its main clause names what is about to be lost: the largest manhunt of the Indian Wars is about to fail.
- The 5,000 vs fewer than 40 ratio makes the stake concrete.
- It belongs to this story only (the swap test).
- The title promise is spoken as a result at 11-17 s ("never caught Geronimo … died a prisoner of war"). It has its own pictures: PRISONER OF WAR at 15.0 and MORE THAN 22 YEARS at 16.5.

## Scores

| | r1 | r2 | **r3** | Why |
|---|---|---|---|---|
| STORY + SYNC | 8.3 | 8.8 | **9.1** | Every r2 sync and hold item is closed. The headline is on its word (cut 62.83, "prisoner of war" 62.80). HORSES · SUPPLIES now lands about 0.5 s after its words (it was 3 s late). The parade photo is in on Roosevelt's reply and out before "A few days later". The Crook beat has a new element every ≤ 2.7 s. The second-hand Omaha meeting now gets a Miles photo on "met Nelson Miles". About 130 events were checked in r2; I re-checked every changed one. Nothing on screen comes before its word in a way a viewer would notice. |
| SOUND + READABILITY | 8.4 | 8.6 | **8.8** | Loudness is -14.2 LUFS, TP -2.6 dBTP, LRA 2.5. The carbine volley gap is a little wider. The end screen now moves. MAR. 1851 fits the plaque. The Fort Sill edge pointer reads cleanly (about 30 px gold caps). The film still loses points for "Chiricahua" (the voice is unchanged, so it is still heard as "Chiri-cala" about half the time) and for the italic key sub-lines of about 11 px in several scenes. |
| FORMAT (In The Margins) | 8.6 | 9.0 | **9.1** | The whole recipe is there, as in r2: a 1:42 cold open, ONE open loop (planted at 43 s, carded at 82 s, re-armed in ch3/ch4, paid off at 26:21 on THE PROMISE seal), 8 named chapter cards that each now own a beat of silence, end teasers, 13 sourced quote cards, ledgers, research-framed subscribe asks at 5:40 and 19:32, a comment prompt and a next-film line. The length of 26:48 has no padding, and there are no Top-3 leftovers. `youtube/chapters.txt` matches the cards to the second. |

The bar is #27's r3 (8.9 / 8.6). This film meets or beats it on all three axes.

**Verdict: SHIP YES.** The stakes test passes, nothing comes before its word, the sound is on the lock, and the format is complete. The items left are one ear check and polish.

Respect and truth still pass (the script is unchanged since r2):
- There is no hero and no villain, and violence on every side is told factually.
- There are no "savages".
- Legend is kept apart from the record: "is said to have", the NEVER PROVED card, and "no confirmed photograph" for Lozen.
- The 1886 surrender is never called a capture. Clum's 1877 arrest is the only capture, and it is set up as such.
- Mexican troops are a grey, labelled third side. The photographs are real and labelled.
- A grep for captur / savage / legendary / tactical / move finds only the 1877 line and the planning notes.

## Measurements

- **Loudness:** I **-14.2 LUFS**, TP **-2.6 dBTP**, LRA 2.5 LU. PASS.
- **Gunfire:** there is one c2 volley, 18 shots at 33.13-33.53 s.
  - The tail of "shooting" in the voice is below -46 dB by 33.10.
  - The gun tail in the film is down to about -38 dB by 33.60.
  - The voice onset of "Each" (energy) is 33.66.
  - So no word sits under the guns, with about 0.1 s of margin (r2: 0.02 s). PASS. There is no cannon anywhere, which is correct.
- **Chapter cards (r2 #1):** each card begins at its scene start and is full by about +0.3 s. That is 0.6-1.0 s before the audible first word:

| Chapter | Card full | First word (energy onset) |
|---|---|---|
| ch1 | 102.94 | 103.61 |
| ch2 | 339.59 | 340.24 |
| ch3 | 524.57 | 525.19 |
| ch4 | 657.88 | 658.51 |
| ch5 | 824.62 | 825.27 |
| ch6 | 980.55 | 981.17 |
| ch7 | 1171.83 | 1172.46 |
| ch8 | 1366.19 | 1366.81 |

  My r2 note used whisper word starts, which run about 0.4 s earlier than the true voice onset. Measured on energy, each card has a silent beat of its own, as the coordinator said. **Closed.**
- **Holds (motion below 0.25 for more than 4 s):** I looked at every one. Each has a new element inside 4 s: a plaque roll, a label, ledger lines, a banner or tags, or the archive push.
  - The longest gap between new elements is 509.5-517.7, about 4.5 s. Gatewood's banner lands at about 510.5, and KAYITAH / MARTINE come at about 515 on their names. This is unchanged and borderline (nice-to-have 3).
  - The 1592-1608 end screen is **no longer a hold**: a slow push-in, and the card line sits clear of the red tract.

## r2 checklist (critic B)

| r2 # | Item | r3 status |
|---|---|---|
| 1 | Chapter cards own the silence | **FIXED / closed.** See the table above. The card leads the audible voice by 0.6-1.0 s, and the r2 measurement was whisper-early. |
| 2 | Crook frozen 228.8-235.1 | **FIXED.** The column starts south on the banner (about 231.5). The scouts come in on "one weapon" (233.3), and the APACHE SCOUTS tag lands on its word (about 235.8). The longest gap is the scene start to the banner, 2.7 s. The motion metric stays low only because the elements are small. |
| 3 | HORSES · SUPPLIES 3 s late | **FIXED.** The tag shows by 456.25-456.5, against "horses and supplies" 455.66 (whisper), so about 0.5 s after. The red boxes slip east from "got away" (452.7) on. |
| 4 | "Chiricahua" heard as "Chiri-cala" | **NOT DONE.** The voice was not re-rendered. Whisper still hears "Chiricala" at 512.6, "Chirakawa" at 1040.4, and so on (must-fix 1). |
| 5 | End screen frozen 16 s | **FIXED.** A slow push-in over 1592-1608. |
| 6 | Headline 0.3 s early | **FIXED.** The cut is at 62.83, on "prisoner of war" (62.80 whisper, later on energy). |
| 7 | Parade photo on the seam | **FIXED.** SIX CHIEFS is in at 1307.5, after "replied" (1307.24) and before "I wanted to give" (1308.16). It holds to about 1310.5. The Geronimo 1903 portrait then carries "A few days later … the President". |
| 8 | Long single images | **FIXED** at 1249: the St. Louis 1904 bow photo, then GEN. NELSON A. MILES at 1249.1 on "met Nelson Miles" ("Miles" 1249.5, so the label leads by about 0.3 s; acceptable for a photo), then the Omaha 1898 portrait at 1254.8 on "Another witness". The Gatewood and Drum quote cards are unchanged (read-along, accepted). |
| 9 | Fort Sill drawn inside NM | **FIXED.** The edge pointer FORT SILL, OKLAHOMA → sits at the right frame edge (1540-1546 and 1577-1580), with no dots on the map. Small leftover: the red route line runs through the letters of "OKLAHOMA" at about 1544 (nice-to-have 2). |
| 10a | Italic key sub-line "prisoners in Florida" (about 11 px) | **NOT DONE.** It is still there at 886-898. The same style appears in other scenes: "the post" / "the prisoners' villages" at 1347, and the Pensacola key at 857-862 (nice-to-have 1). |
| 10b | Pale *St. Augustine* | **NOT DONE.** Still pale at 886 (nice-to-have 1). |
| 10c | 1906 seal covers the GERONIMO tag | **PARTLY.** The label now covers the tag almost fully, but a red sliver still shows under "OF HIS LIFE" at 1347 (nice-to-have 1). |
| 11 | Volley gap tight | **IMPROVED.** The margin is now about 0.1 s. |
| 12 | Gadsden border on the 1835 / 1851 maps (critic A) | **FIXED.** There is no dashed line at 110-140 (1820s, MAR. 1851). The overlay comes in on 1870s. |

### Critic A r2 items that touch story or readability (spot-checked)
- **A4, c3 block arrow:** replaced by a thin ink trace from the north edge, down to the rail and on east. The tags ALMOST EVERY CHIRICAHUA (49.5) and NEVER JOINED THE BREAKOUT (55.5) are on their words. FIXED.
- **A6, edge crops:** the Miles banner head is now in frame at 620-626. The end-card line is clear of the tract. FIXED.
- **A7, "the American side":** the gold glow line is now drawn (622-625), and the carved phrase sits just north of it, on the US side. It is about 1.3 s after its word, which is fine. FIXED.
- **A8d, MARCH 1851 overflowing the plaque:** it now reads MAR. 1851. FIXED.

## Sync log: r3 changes only (everything else is as in the r2 log and was not touched)

| Film t | Event | Word (whisper) | Result |
|---|---|---|---|
| 49.5 / 55.5 | ink trace + ALMOST EVERY CHIRICAHUA / NEVER JOINED THE BREAKOUT | 47.5 / 54.6 | OK |
| 62.83 | headline PRISONERS OF WAR | "prisoner of war" 62.80 | OK |
| 102.6-103.0 | CHAPTER 1 card | voice onset 103.61 | OK, own beat |
| 120 | plaque MAR. 1851 | "In March 1851" | OK |
| about 231.5 / 233.3 / 235.8 | Crook banner + column moves / scouts / APACHE SCOUTS tag | 230.5 / 233.1 / 235.6 | OK |
| 452.7 → | red boxes slip east | "got away" 452.66 | OK |
| about 456.3 | HORSES · SUPPLIES | 455.66 | OK (+0.6 s) |
| 622 | gold border glow + "the American side" (north of the line) | 620.70 | OK |
| 1249.1 | Miles photo + label | "Nelson Miles" 1249.2-1249.9 | OK |
| 1254.8 | Omaha 1898 portrait | "Another witness" 1254.8 | OK |
| 1307.5-1310.5 | SIX CHIEFS parade photo | "replied" 1307.0 / "I wanted to give … good show" 1308.2-1309.8 | OK |
| about 1540 | edge pointer FORT SILL, OKLAHOMA → | "Fort Sill Apache Tribe" 1538.6 | OK |
| about 1577 | edge pointer again | "buried in Oklahoma" 1575.7 | OK |
| 1580 / 1581.5 | NEVER CAUGHT · 1886 / THE PROMISE seal | 1579.2 / 1580.7 | OK |
| 1592-1608 | end screen push-in | — | OK |

## FORMAT check (study 11 section 6)

- **Cold open:** 1:42, with the title at 1:36. It is paradox-first and does not pre-tell chapter 2.
- **ONE open loop:** planted at 0:43, carded at 1:22, re-armed at the ch3 teaser and in ch4, paid off at 25:16-26:21 ("So, was the promise kept?" → "A promise did." on the seal). PASS.
- **Chapters:**
  - 8 named cards plus the payoff, and each card now has a silent beat.
  - Every chapter ends on a teaser.
  - Lengths: 3:57 / 3:05 / 2:13 / 2:47 / 2:36 / 3:11 / 3:14 / 2:30, payoff 1:16.
  - `chapters.txt` matches the scene starts: 1:42 / 5:39 / 8:44 / 10:57 / 13:44 / 16:20 / 19:31 / 22:45 / 25:15.
- **Quotes and exact numbers:** 13 quote cards with source lines; ledgers for 3,041 / 0, 498 / 119, Carlisle 110 / 30, and 500 → 260. PASS.
- **Subscribe asks:** at 5:40 and 19:32, both framed as research. A comment question and a NEXT line at the end. PASS.
- **No padding, no Top-3 leftovers; 26:48 is inside 26-30 min.** PASS.

## Remaining items

### Must-fix before upload
None of these block the ship verdict. Item 1 is an ear check the owner should make, because it is the people's name.

1. **"Chiricahua" pronunciation (18 times; e.g. 5.7, 48.3, 110.1, 512.6, 1040.4, 1573.0 s).**
   - Listen to 3-4 instances.
   - If voice A really says "Chiri-cala", respell the word in the TTS lexicon (e.g. "Chiri-CAH-wah"), re-voice only those words or sentences at the same length, and rebuild with `assemble_full.py --audio-only`. No re-render is needed if the timing is held.
   - If it sounds right by ear, close the item: whisper base.en is unreliable on this word.

### Nice-to-have (polish, any order)
1. **Small or pale text.**
   - The italic sub-lines in THE ARMIES key ("prisoners in Florida" 886-898; the Pensacola key 857-862; "the post" / "the prisoners' villages" about 1347) are about 11 px at 1080p. Drop them or set them ≥ 18 px.
   - Add a dark halo to the pale carved *St. Augustine* (886).
   - Hide the GERONIMO tag while the 1906 STORY OF HIS LIFE seal shows: a red sliver still peeks out under the label at 1347.
2. **About 1544: the red route from the Fort Sill edge pointer crosses the letters of "OKLAHOMA".** Start the arc about 40 px below the pointer, or fade it in after the pointer fades.
3. **509.5-517.7: about 4.5 s between the Gatewood banner and the KAYITAH / MARTINE tags.** Bring the two scout boxes (untagged) in on "two Chiricahua men" (512.4). The names stay on their words.
4. **The 1249.1 Miles photo label leads "Miles" by about 0.3 s.** Optional: delay the label fade-in by 0.4 s.

## What works (keep)
- The paradox-first cold open and the strongest hook-to-payoff arc of our two Margins films. The promise has three pictures: the 0:43 seal, the 1:22 card and the 26:21 seal.
- Sync discipline throughout. The plaque follows the narration back and forth in time.
- The chapter cards now breathe.
- The scouts' betrayal, Carlisle before and after, the 498 / 119 ledger and the 2011 / 30-acre epilogue remain earned peaks, told without a hero or a villain.
- The sound sits on the lock with real headroom. The only gunfire is where history put it.
