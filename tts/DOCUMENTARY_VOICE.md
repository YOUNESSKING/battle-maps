# The documentary voice (the default narration)

Owner, 2026-12-25, on the Kings Mountain film's voice: it "doesn't have any stops or any emotions". After two tests of the
cold open ("great now liets make thsi engen the defuls one"), the documentary read is the default voice of every new film.

**Hear it first:** `reference/narration/documentary_voice_reference.mp3` (2:42, the Kings Mountain cold open; with the locked
music under it: `documentary_voice_reference_with_music.mp3`). Its direction sheet: `reference/narration/reference_direction_sheet.txt`.

## What it is
- Engine: Chatterbox text-to-speech (Resemble AI, MIT licence, free, runs on our own machine; the project was archived in
  August 2026, so no updates). Same family as the old voice A, and it speaks from the voice A sample
  `tts/voices/test_A_chatterbox.mp3`, so the narrator is the same man.
- The old way (Kokoro, then converted to voice A) read every line at one level with fixed gaps. It stays as the fallback only.
- Every output carries the engine's inaudible watermark. The YouTube description keeps its synthetic-voice line.

## How to make it
```
bash tts/setup_clone.sh                                            # once per machine, about 4 min
python3 tts/narrate_doc.py plan FILM                               # script.md -> FILM/audio/voice_lines.txt
# the director's pass: edit the numbers in the sheet (rules below)
/home/user/cb-venv/bin/python tts/narrate_doc.py voice FILM        # must end in DOC VOICE OK
```
Out: `audio/voice.wav` (and the same file as `voice_A.wav` for the tools that read that name), `audio/timing.json`
(paragraph and phrase times), `audio/voice_report.txt` (the words a person must listen to). Then word times as before.
Time on the 4-core machine: about 5 s of work per second of voice, so about 2 hours for a 22 minute film. It resumes.

## The read (the director's pass)
One line of the sheet is one phrase: `exaggeration|cfg|stop after (s)|text`.
1. **The narrator stays calm.** Narration 0.40 to 0.45, cfg 0.30. Never above 0.60 for the narrator.
2. **Heavy lines only a little more:** 0.50 to 0.60, cfg 0.28, on the line that carries the fact
   ("that army no longer existed", "hit by at least six bullets"). A few per minute, not every line.
3. **Only a spoken quote is acted:** 0.75 on the words a person said aloud ("It is murder to kill them now!").
4. **Whole sentences.** Split only where the sentence is long (over about 20 words it gets cut off) or where a stop is wanted
   before a name or a punch line ("...on the border:" then "Kings Mountain.").
5. **Stops:** 0.35 to 0.45 s inside a sentence, 0.7 to 1.2 s between sentences, 1.6 to 1.9 s after a key fact or a
   question left open. Paragraphs are 1.1 s apart and chapters 3.4 s (in the tool).
6. **Lower and slower:** the tool plays the voice 3 % lower and slower. Do not change it per film.
7. Never change the words in the sheet: fix the script and run `plan` again (`--force` overwrites the sheet).

## What goes wrong, and what the tool does about it
- **A wrong word** ("ridge" came out as "rage", "gave" unclear): every phrase is transcribed and compared with the script;
- **A name the checker spells its own way** (found on Antietam #31: "Keedysville" written "Keetiesville", "Mumma" written "mama"): list it in `FILM/audio/voice_names.json` as `{"checker spelling": "script spelling"}`, proper names only, and listen to each one by ear. Common same-sound pairs (peace/piece, corps/core, Doctor/Dr.) are in the tool. The check needs `soundfile` and `numpy` in the doc_kit venv. A part left as `.try.wav` by a broken check is voiced again: rename it to `.wav` and the tool checks it first.
  a phrase that differs is voiced again, up to 5 takes, and the closest take is kept. 6 of 33 phrases needed it on the test.
- **A sentence cut off** (over about 20 words) or **invented words after a very short phrase** ("fire and sword."):
  caught the same way.
- **Names** the transcriber spells its own way are not a fault when they sound the same ("Bigger Staffs"); a name it
  cannot match stays in the report as WRONG WORD? for the listener. Check the stress of every name (`tts/PRONUNCIATION.md`).
- **Tone cannot be checked by any tool.** The gate is a person's ear: the report lists the least clearly spoken words with
  their times, and the owner listens before anything is built on the voice.
- **A changed line** re-voices that line only, but every later time moves: run the word times again and rebuild the
  scenes of the paragraphs after it. (There is no fixed-slot re-voice for this voice yet.)

## Proof
The reference passage was put through `narrate_doc.py voice` on 2026-12-25: 33 phrases, 156.4 s, DOC VOICE OK, one
phrase voiced again by the tool, five words listed for the ear (`reference/narration/reference_report.txt`). `plan` on the
whole Kings Mountain script gives 339 phrases. **Not yet proven:** a whole film voiced this way, and the scenes built on it.
