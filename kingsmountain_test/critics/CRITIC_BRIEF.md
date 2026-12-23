# Critic brief: Kings Mountain TEST (four 2-minute versions of ONE opening; one script, one narration)

Read first: `script.md` (the words), `FACT_NOTES.md`, `OWNER_DECISIONS.md`, the version's SPEC table (`SPEC_V1.md`, `SPEC_V3.md`, or
`build/v2_land.json`), `audio/word_times.json` (start time of every spoken word). The film is 121.5 s, 1920x1080, 30 fps.
You cannot listen: say so. Judge sync from the files: for a cue, extract the landing frame and the frame 4 earlier
(`ffmpeg -ss (frame+0.5)/30 -i FILM -frames:v 1 out.png`), and compare with the word's start time. `tools/land_check.py FILM LAND.json OUT.jpg`
builds a sheet of such pairs. Sample the whole film (a frame every 2 to 2.5 s at least) and LOOK at the frames at full size where it matters.
Measure the audio with ffmpeg (ebur128, silencedetect, astats) instead of listening.

Rules that hold in every version: Patriots BLUE, Loyalists RED; nothing on screen before the narrator says it (labels of what a picture IS
are allowed on archive shots); every key action FINISHES on its spoken word (hits may land 2 frames early, text on the word or up to 3 frames
after); no invented photographs, faces or documents (no photograph existed in 1780; no portrait of William Campbell exists); the killing after
the white flags and the hangings are told plainly, no glory for either side; something new every 2-4 s; text readable on a phone.

- **Critic A (look and realism):** V1 is judged AGAINST the locked r22 look (`research/look_lock_stylew/LOCK.md`, `golden/`): the pocket-watch
  plaque and THE ARMIES key are the chosen HUD, not missing pieces. V2, V3, V4 are judged on their own terms: does the version hold ONE
  look, does it look like a film a viewer would keep watching, what looks cheap, broken, unreadable or fake.
- **Critic B (story, sync, readability, stakes):** quote the first sentence and PASS or FAIL it against the STAKES TEST ("the FIRST spoken
  sentence must name what is about to be lost or won; a sentence that only gives a date, an event or a number FAILS"). Check 10+ cues of
  the land table frame by frame (what was said / what appeared / expected frame / actual frame / difference). Check on-screen text against
  the script and FACT_NOTES (numbers, names, dates, spelling). Check readability at phone size (downscale a frame to 640 px wide).

Report (under 450 words): scores out of 10 (A: look, realism, hold-attention, overall; B: story+sync, sound (measured), readability,
overall), then a numbered list of defects, each with its time, a severity (MUST / SHOULD / NICE) and a concrete fix. ONE round: be decisive.
Write the report to `critics/<version>_critic_<A|B>.md` as well.
