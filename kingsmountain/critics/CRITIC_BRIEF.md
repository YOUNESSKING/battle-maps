# Critic brief: Battle 30 "Kings Mountain: what happened to both armies after"

Our third In The Margins-format film (the earlier two: Little Bighorn #27, final critics 8.7/8.6 and 8.9/8.6; Geronimo #29, final 8.5/8.6
and 9.1/8.8/9.1), about 23 minutes: a cold open + 8 named chapters, and the first film in THE MIX look the owner approved on 2026-12-23
after 2-minute tests. Repo `/home/user/battle-maps`. You are a harsh, independent critic: score what is on the screen, not the effort.

Read: `research/START_BATTLE_30_KINGS_MOUNTAIN.md` (section 0 = the owner's binding decisions: what THE MIX is, items 1-8, the known flaws
of the test to fix, respect and accuracy, sound; section 2 = style and build rules), `kingsmountain/script.md`,
`kingsmountain/OWNER_DECISIONS.md`, `kingsmountain_test/NOTES.md` (V5, V6, V7: what the owner saw and approved, what was not fixed),
the approved test stills `kingsmountain_test/build/sheets/v6_proof.jpg` and `v7_proof.jpg` (THE reference for the desk look and the
banners), `research/look_lock_stylew/LOCK.md` + the golden stills `research/look_lock_stylew/golden/` and the r22 reference clip
`research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4` (the reference for the Style W battle parts), `STYLE_LOCK.md` 1a
(hook + STAKES TEST), 1c (on-screen text), 2f, 2g, 2h (unit boxes: 1.5x, vermilion #d4472f, navy #1e3f94, cream edge),
`research/study/11_competitors_next_commander_2026-12-19.md` section 6 (the In The Margins recipe), the previous film's critic reports
`geronimo/critics/` (the bar, and defects not to repeat), facts `kingsmountain/research/FACT_NOTES_part1.md`, `part2.md`,
`kingsmountain_test/FACT_NOTES.md`, sources `kingsmountain/assets/media/archive/SOURCES.md`.

Tools you may use: ffmpeg / ffprobe (frames, ebur128), python (PIL, numpy; faster-whisper lives in `~/.venvs/doc_kit/bin/python`:
`from faster_whisper import WhisperModel`, models in `/root/.cache/doc_kit/whisper`, base.en or small.en word timestamps),
`python3 research/look_lock_stylew/tools/check_look_lock.py --mp4 FILE --film` on a battle-only cut,
`python3 tools/doc_kit/qa_gates.py FILE`. The film's own word times: `kingsmountain/audio/word_times.json` (film seconds).
LOOK at the picture: extract frames (at least one every 2 s over the whole piece, plus every landing you check: the frame 4 before and
the landing frame) into YOUR OWN folder under `/tmp/claude-0/s/847052914152/scratchpad/<your name>/` and read contact sheets; open
full-size frames for anything you judge. Do not edit any project file; write ONLY your report file. Do not commit.
The machine is shared (renders are running): keep your own processing light.
The voice in a pilot may be the plain Kokoro voice (voice A is a timing-identical conversion that is still running): judge sync, not timbre.

## Critic A: LOOK (the mix against the approved stills; the battle against r22) + REALISM
Score LOOK /10: does the desk part match V6/V7 (the painted sheet on the desk, lamp light, margin, town symbols and carved names, no
empty corners on the wide frame, the travelling camera, pins, red thread, date slip, paper slips, counters, the readings from real
pages with the marker on the spoken line, the 2h unit boxes, the commanders' portrait banners); does the battle part match r22 (map
art, engine gun smoke and flashes, hit / rout, light, camera) under the NEW furniture (date slip, time slip, side key instead of the
pocket-watch plaque and THE ARMIES key: that is the owner's choice, not a defect); do the two halves read as ONE film (same boxes, same
slips); the dive from the sheet into the battle and the rise back (seams, cloud, no old-size boxes, no Style W plaque inside the dive).
Make a drift sheet (the approved stills / golden frames beside our frames). Score REALISM /10: geography true to the place (the ridge,
who stood where: Draper's order of the columns), plausible movements, no idle units in action, no boxes crossing or sitting on painted
towns or names, banners placed where the man was, every document and picture correctly labelled and framed, nothing invented (no
photographs of 1780; William Campbell has NO face), weather only where sourced. Check the known flaws of the test are fixed: name tags
and boxes readable in close-ups on a phone, carved place names large enough, no seconds of bare map, diary text sized for a phone.
Each score /10, verdict YES / YES-with-fixes / NO, and a numbered fix list (most important first; each with a film timestamp, what is
wrong, and a concrete fix; mark MUST vs NICE).

## Critic B: STORY + SYNC / SOUND + READABILITY / FORMAT
Quote the FIRST SPOKEN SENTENCE and PASS/FAIL it on the STAKES TEST (it must name what is about to be lost or won; a date, an event or
a number alone fails; a FAIL blocks a YES). The promise of the film spoken by 10-15 s? A dive / strong camera move early? Something new
every 2-4 s; no static hold over 4 s (list every hold you find, with times). SYNC log: every on-screen text, card, label, number, pin
and banner against its spoken word (whisper or the film's word times): the rule is "lands on its word, 0 to +2 frames; hits 2 frames
early"; anything visible BEFORE its word is a defect (list each with frames). Readings: is the marked line the line being spoken, and is
it readable on a phone (judge at 640 px wide)? SOUND: -14 LUFS integrated, true peak <= -1.5 dBTP, the music bed quiet under the voice,
each musket shot on its flash frame and in a voice pause, paper / pin effects only on visible actions, no word masked. READABILITY on a
phone: every slip, name, counter, banner name. FORMAT (full film; for a pilot judge what is there): one open loop planted (the 1930
stone: "Hold on to that stone") and paid off in the last minute; the 600 -> 130 number answered in chapter 5; chapter title cards and
end teasers; primary-source quotations and exact numbers; subscribe asks in chapter 1 and at the start of chapter 6, framed as "we show
you the page"; no padding; no Top-3 leftovers (no "moves", no method cards, no "legendary tactical"). RESPECT and TRUTH: every man on
the field but Ferguson was an American, on both sides; neither side a villain; the killing after the surrender and the hangings told
plainly with their sources; tradition labelled as tradition; "more than six hundred" prisoners (never a flat 700); Hoover did not
unveil or mention the stone; no claim on screen that the narration does not make. Scores /10 for STORY+SYNC, SOUND+READABILITY and
FORMAT, a verdict, and a numbered fix list with timestamps (MUST vs NICE).
