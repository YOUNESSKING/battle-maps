# Custer #23 FULL FILM, ROUND 1: CRITIC B (story, sync, sound, readability incl. phone)

I judged `custer/build/custer.mp4` (711.7 s: 695.7 s of narration plus a 16 s tail) and `custer-720p.mp4` for the phone view.

Method:
- **Contact sheets:** 1 fps for the whole film (12 sheets), plus 2-10 fps strips at every beat listed below.
- **Phrase times:** voice pauses in `audio/voice_owner.wav` (silencedetect, -38 dB / 0.12 s), with words placed by character rate inside each voiced run (about +-0.3 s).
- **Gun and volley timing:** the shot list (`build/shots_full.json`) plus the kit gun cues in `film_audio.log`, checked frame by frame in the 300-3000 Hz band of the mix against the voice (+5.1 dB mix gain).
- **Card hits:** the 25-120 Hz band at each card and stamp.
- **Loudness:** ebur128 on the whole film and per section.
- **Phone view:** 640x360 frames from the 720p file.

Scratch files are in `/tmp/claude-0/criticB_full_r1/`.

## Scores
- **(1) STORY + SYNC: 8.0 / 10**
- **(2) SOUND + READABILITY: 8.0 / 10**
- **Ship: NO, not yet.** One content-only pass gets this film to 8.5 or better on both scores. No re-voice is needed: none of the fixes touch the script.

The skeleton is right, and it is the cleanest first-round mix we have had:
- Every one of 25 volleys and 5 cannon cues lands in a voice gap.
- Loudness is even across the film.
- The Little Bighorn is told with restraint.

What holds the scores down:
- One archive photo is captioned wrong.
- A quote card flashes up after its words.
- Three dead stretches of about 6 s each.
- Two spoken actions are not shown.
- A handful of readability slips on the phone.

## What works (verified)
- **Hook (1a):**
  - **Stakes:** Pickett's Charge in front, Stuart's ride behind. One continuous dive lands on "three miles east of the town" (white-out at 7.0, landing at 8.0). A stamp is in the first second ("PICKETT'S CHARGE" at 2.6-4.5 on its word).
  - **Promise as a result:** "It never got there" at 11.7, and "threw back ... three and a half thousand" at 19.5-23.3 with the 3,500 card on "three".
  - **Back into the danger:** the cannon at 25.73, in the gap after "afternoon," (voice ends 25.70).
  - **Fresh regiment and the "?" banner:** the regiment at 35.5, the "?" banner on "rode a general" (39.9), and the 4 DAYS tag on "four days" (42.3).
  - **Twist:** the twist plays as action: the plaque rolls back to 1861 / June, and LAST lands on "last".
  - **Name slam:** "GEORGE A. CUSTER" at 55.0, on "Custer" (voiced 53.84-56.07).
  - **Snap cuts:** three cuts at 56.5, 59.0 and 62.5. Their labels GETTYSBURG (58.5), CEDAR CREEK (61.5) and APPOMATTOX (62.9) each land on the spoken word.
  - **Title and move 1:** the title is on "three greatest tactical moves" (67.5-72). Move 1 opens at **99.45 (1:39)**, which meets the target.
- **Move structure (1d):**
  - Each move has the enemy plan and an "In other words" line: 120.5, 339.1 and 495.1.
  - The twists play as action:
    - M1: "But Custer did not wait ... Instead" at 214.8-217.3, with the 1st Michigan charge.
    - M2: the decide card, with the B option lighting blue on "beyond the Confederate left" (415.2-417).
    - M3: "But there was a surprise ... Instead of waiting" at 548-557.
  - Every move closes with a result ledger, a method card (built line by line on "Strike together" 264.7, "hit him from behind" 466.2 and "Get there first" 624.6) and an archive insert.
  - The cliffhangers are "lost morning into a won day?", "Lee's whole army that was running" and "Eleven years later".
  - The Rosser set-up (Tom's Brook) pays off in "facing Rosser again" (364.8).
- **Labels and cards on their words:**
  - Gregg banner: 132.0 on "David Gregg" (131.8).
  - Custer banner: 137 on "Custer's brigade" (136.1).
  - Order arrow south and its fade: 139-142.
  - 11:00 plaque: 149.
  - RUMMEL FARM: 159.
  - Spencer card: 165-167.7, on 165.0-168.2.
  - Wolverines card: 190-193.5, after the shout (188.5-189.3).
  - PICKETT'S CHARGE FAILED: 242.
  - East Cavalry Field ledger, each line on its number: 244 / 247 / 252.
  - Subscribe click: 299.1, on "subscribing".
  - Woodstock Races: 322.
  - 19 October: 323.
  - ~20 UNION GUNS LOST: 360.
  - ~40 GUNS: 446, and ~300 WAGONS: 451.
  - AGE 25: 528.
  - ~25 GUNS / ~1,000 PRISONERS: 569 / 570.4.
  - Lee quote: 595.5.
  - TRUCE: 608, on "flag of truce" 606.5-607.3.
  - ~28,000 ledger: 620.
  - LITTLE BIGHORN carved name: 635.
  - THE ARMIES key at the Little Bighorn: 647.
  - Black Hills card: 670.7.
  - Final cards 1/2/3: on "One" 681.1, "Two" 683.0 and "three" 685.2.
- **Sound:**
  - Integrated -14.2 LUFS, LRA 2.8 LU, true peak -2.5 dBTP.
  - The sections hold within 0.4 LU of each other: hook + archive -14.0, M1 -14.1, M2 -14.2, M3 -14.4, end -14.4.
  - **No gun or volley masks a word.** At every musket ripple and cannon (16.7, 19.7, 25.73, 32.5, 34.7, 38.4, 162.4, 168.6, 171.3, 175.8, 211.27/211.78, 215.27/215.78, 240.8, 316.6, 350.6, 353.9, 408.3-421.5, 556.37/556.86, 559.07, 585.8, 589.7), the voice is below -45 dB in the frames the transient hits. Where speech resumes, mix = voice + 5 dB, which is the plain mix gain.
  - Two cannon are tight but clean:
    - 556.37: the impact at 556.86 lands in a 0.45 s gap before "Instead".
    - 559.07: lands in the 0.3 s gap after "come up,".
  - The longest voice gap is 1.68 s (303.5-305.2).
  - The tail is music only at -38.9 LUFS, the same as Longstreet's.
- **Little Bighorn ending:**
  - It is factual and gives the Native side its agency: "warriors who came out to defend their village won", and "land a treaty had promised to them".
  - There is no hatching and no slam: the ~210 card has no hit (25-120 Hz mix = voice + 5 dB), and the banner fades.
  - The three-way split lands on "three parts" (642.1-645). The red boxes come out on "came out to defend" (655-657).

## Fixes, ranked (all content-only; no script change, no re-voice)

**F1. 91.6-98.0, background archive (archive.json shot 4): the photo captioned "CUSTER" shows his wife.**
- The label reads "CUSTER · BRADY STUDIO, NEW YORK, 1864". The frame (focus 0.68, 0.30) is Libbie's face; Custer's head is cropped out and only his coat shows.
- It plays under "He wore black velvet, gold braid and a red necktie ... so his men could always find him", so a viewer reads the woman as Custer. This is a truth-to-the-picture defect.
- **Remedy:**
  - Set focus to about [0.77, 0.20] so Custer's face is in the frame (his face sits at x 0.77, y 0.19 of the 1934x3200 source).
  - Relabel "CUSTER AND HIS WIFE LIBBIE · BRADY STUDIO, c.1864".
  - Alternatively, swap in the 1863 Harper's engraving, which shows the velvet and braid look, for that line.

**F2. 256.5-265.5, m1-6: the quote card comes after its words, for about 1 s, and runs into the method card.**
- The insert (Waud sketch) runs 256.5-264.2 over the spoken quote (256.5-262.8).
- The card "...A MORE BRILLIANT OR SUCCESSFUL CHARGE OF CAVALRY" then shows only 264.4-265.4, during "That was the first part of his method". The method card follows at 265.5.
- It is unreadable, late, and makes two big cards in about 1 s.
- **Remedy (pick one):**
  - End the insert on "warfare" (about 258.3) and show the quote card for "to produce a more brilliant ... cavalry" (258.7-262.8), at least 3 s.
  - Or drop the quote card, since the insert already carries the quote.

**F3. 256.5-264.2, m1-6 insert label: the Falling Waters sketch reads as East Cavalry Field.**
- `SOURCES.md` says `arch_michigan_cav.jpg` is Waud's "Charge of the 6th Michigan cavalry ... nr. Falling Waters", 14 July 1863.
- It plays under the Gettysburg charge quote, labelled only "6TH MICHIGAN CAVALRY CHARGING · SKETCHED BY A. WAUD, JULY 1863".
- That is true, but it invites a false reading.
- **Remedy:** label it "6TH MICHIGAN CAVALRY · FALLING WATERS, 14 JULY 1863 · A. WAUD", or use it under the Gettysburg bridge line instead.

**F4. Three dead stretches of about 6 s (rule: something new every 2-4 s).**
- **48.0-54.8, hook-b.**
  - The map is dark and static, with only the "?" banner, through "Everyone remembers how this man died. Almost nobody remembers how he won. His name was..."
  - This is the hook's key line, and the screen does nothing.
  - **Remedy:**
    - A slow push-in on the "?" banner from 48.4.
    - A gentle pulse of the banner on "died" (about 50.2) and again on "won" (52.7).
    - Optionally, darken the red ring on "died" and lift the blue on "won".
- **142.5-148.5, m1-2.**
  - The order arrow fades at 142, and nothing changes until "Around eleven".
  - **Remedy:**
    - Pulse the Michigan boxes and a "4 DAYS" tag on "led the brigade for only four days" (145.3).
    - Show the small "to Hanover" label or a faint NE arrow on "at Hanover" (147.9). It appears now only at about 148.5, and tiny.
- **469.5-475.9, m2-5 cliffhanger.**
  - The method card fades, then the night map is static through "By the spring, it would be Robert E. Lee's whole army that was running."
  - **Remedy:**
    - Roll the plaque to APRIL 1865 on "spring" (470.4), as the tag planned.
    - A soft focus light or a pulse on the red remnant on "running" (473.9).

**F5. 172.2-175.6, m1-3: "Custer's own battery duelled with Stuart's guns up on the ridge" is spoken, but no gun is drawn and none sounds.**
- The scene's cannon stem is -120 dB; only musket volleys show.
- **Remedy:** two `BW.cannon` shots, one blue gun box (Pennington) and one red on Cress Ridge, placed in the gaps at 171.24-171.67 and 175.73-176.30, both visible on screen. This is the locked kit cannon with its locked sound.

**F6. 426.5-430.0, m2-4: "chased the fugitives south ... toward Strasburg" with no fugitives on screen.**
- The camera pans to Strasburg while the red boxes are off-frame (427-430). The red boxes only reappear at 431, after "Near dark".
- The bridge break at 433.4 ("broke down") is a tiny X that does not read at 640x360.
- **Remedy:**
  - Keep two or three red boxes streaming down the pike ahead of the blue during 426-430.
  - Make the bridge break bigger: `BW.hit` plus the ink trace snapping, with the jam boxes greyed (captured) on "trapped" (436.5).

**F7. 549-560, m3-3: the label "WALKER'S ARTILLERY" is never spoken and is half covered.**
- A gun box sits over its second half, so at 1080p it reads "WALKER'S ARTI..." and at 640x360 it is a red smudge.
- Rule 1c says the text matches spoken words.
- **Remedy:** relabel it "LEE'S RESERVE ARTILLERY", on "reserve artillery" (552.8-553.3), and move it below the gun semicircle so no box overlaps it.

**F8. 695.7-711.7, end tail: the plaque "1877" never leaves.**
- It stays top-left through the whole recap (675-694) and the 16 s end-screen tail.
- The tail must be a clean map for the end-screen elements, and "1877" is the wrong date for a recap of 1863-65.
- **Remedy:** fade the plaque out on "Strike together" (675.3), or at the latest on "Subscribe" (691.6).

**F9. Phone readability: the tilde reads as a minus.**
- In the parchment ledgers (Cormorant font) the tilde sits low and thin. At 640x360, "UNION: ~5,700" and "~28,000 OF LEE'S MEN" read as "-5,700" and "-28,000".
- The LBH card "~210" (Oswald) reads as "-210", and it carries no noun.
- **Remedy (content text only):**
  - Ledgers: "ABOUT 5,700", "ABOUT 3,000", "ABOUT 28,000 OF LEE'S MEN LAID DOWN THEIR ARMS".
  - LBH card: "ABOUT 210 KILLED". That is also more respectful than a bare number.

**F10. 153.4, m1-2: Stuart's four boxes flash to near-black for about 0.2 s.**
- This is the "dimmed in the woods" step overshooting before it settles at dark maroon. At phone size it reads as a glitch.
- The four signal-gun puffs (154.0-155.0) are silent. They are small, and the narration names them, so this is acceptable, but the puffs could be made a little bigger.
- **Remedy:** dim to about 60 % opacity in one ease (no black frame).

## Smaller notes (optional polish)
- **72.8, archive headline "A GENERAL AT TWENTY-THREE":** it cuts in 0.4 s before "twenty-three" (voiced 73.2-73.7), and its strap "Four days in command of the Michigan cavalry" sits about 8 s ahead of "Four days" (80.6). Delaying the headline cut 0.4 s fixes the first; the strap is accepted headline style.
- **73-98, background archive:** only 3 pictures in 25 s, with holds of 9.0 s and 8.6 s. The tag planned a West Point image (on "West Point ... demerits", 76.5-79.6) and a Michigan cavalry image (on "four regiments of Michigan cavalry", 95.4-97.4). If the assets exist, split the two long holds.
- **480-519, m3-1:**
  - The big baked "Richmond" dominates.
  - There is no PETERSBURG label on "Lee's lines at Petersburg broke" (479.9-480.7).
  - "Amelia Court House" is about 6 px on the phone.
  - **Remedy:** add a PETERSBURG label on its word, and enlarge the Amelia label.
- **Banner name plates** (DAVID GREGG, GEORGE A. CUSTER and the rest) are about 4 px tall at 640x360 and unreadable. This is the locked kit size: backlog for the owner, not this film.
- **Snap cut 1 (56.5-58.5):** it shows the Custer and Stuart banners, which is fine. The planned move-name tags (THE COUNTERCHARGE, THE SWEEP, THE LAST ROAD) were replaced by place-name tags, which also read well.
- **"PICKETT'S CHARGE IS GOING IN" (207-209.5):** the narration says "was going in". This is a harmless tense difference.
- **Frame 0:** the dive's dark fade frame, accepted as the reference (OWNER_DECISIONS 21).

## Quiet-stretch list (> 4 s with nothing new)
| time | scene | verdict |
|---|---|---|
| 48.0-54.8 | hook-b dark hold | **fix (F4)** |
| 82-91 / 91.6-98 | archive photo holds (slow push) | polish (split) |
| 142.5-148.5 | m1-2 | **fix (F4)** |
| 396-403 | decide card | accepted (decision beat) |
| 426.5-430 / 434-437.5 | m2 chase / bridge | **fix (F6)** |
| 469.5-475.9 | m2-5 cliffhanger | **fix (F4)** |
| 630-636 | LBH open (plaque roll 633, carved name 635) | OK, borderline |

## Verdict
**Ship NO for round 1.** After F1-F8 (all content: archive.json, archive_inserts.json, a few scene cues and label strings), I expect about **8.5-9 / 8.5**.
- The mix needs nothing.
- Re-render only the scenes touched: hook-b, m1-2, m1-3, m1-6, m2-4/5, m3-3 and end-2.
- Re-assemble with `--audio-only` where only cues move.
