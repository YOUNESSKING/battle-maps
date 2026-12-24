# Voice test: the battle passage with real pauses (2026-12-24)

The owner on the finished Kings Mountain film: the narration "doesn't have any stops or any emotions".
This folder is a TEST of one passage, the battle (h-2, h-3, h-4 of `kingsmountain/script.md`, film 369.76-436.36 s),
made only with our own free pipeline and the locked voice A. Nothing is committed, no rule file touched, no outside service used.

## Files

| file | what it is |
|---|---|
| `passage_beats.md` | the passage, one phrase per line, with the pause after each and the words that carry weight (read this first) |
| `beats.json` | the same as data; the build reads it and checks that the words are script.md's, word for word |
| `voice_current.wav` | the passage the way the film has it now: each paragraph spoken in one go, 0.6 s between paragraphs, voice A |
| `voice_A_pauses.wav` | the same voice A, every phrase spoken on its own, joined with the marked silences |
| `voice_A_pauses.json` | start and end of each of the 35 phrases in `voice_A_pauses.wav`, for landing pictures |
| `make_kokoro.py`, `convert_phrases.py`, `word_fixes.py`, `join_pauses.py` | the build |

**`voice_current.wav` is NOT cut from the film.** The film's narration file is not on this machine (`kingsmountain/audio/` holds
only `timing.json` and `word_times.json`; wav files are not in git). It was made again the standard way with the same settings.
The plain take matches the film's timing (paragraphs 20.65 / 23.32 / 21.44 s here; 20.65 / 23.31 / 21.44 s in the film's
`timing.json`), so the pacing is the film's. The voice conversion is not repeatable to the sample, so single sounds can differ.

## Settings (the same in both versions)

Kokoro `am_michael`, speed 1.0, name phonemes from `kingsmountain/tools/tts_names.py` (Sevier, de Peyster), the film's phoneme
fix for "rode" (`kingsmountain/tools/voice_splice_km.py`), then voice A = Chatterbox voice conversion as in `tts/convert_voice.py`
with the reference `tts/voices/test_A_chatterbox.mp3` (`kingsmountain_test/OWNER_DECISIONS.md` item 10). 24 kHz mono.

## Commands

```
V=/home/user/battle-maps/kingsmountain_test/battle_desk/voice;  W=<a work folder outside the repo>
cd /home/user/battle-maps/tts && python3 $V/make_kokoro.py $W                 # plain take: 3 paragraphs + 35 single phrases
cd /home/user/battle-maps
/home/user/cb-venv/bin/python tts/convert_voice.py $W/cur_kokoro.wav tts/voices/test_A_chatterbox.mp3 $W/cur_A.wav   # current (6.5 min)
/home/user/cb-venv/bin/python $V/convert_phrases.py $W                        # voice A on each phrase alone (about 8 min)
cd tts && python3 $V/word_fixes.py k $W && cd ..                              # two garbled phrases, see Problems
/home/user/cb-venv/bin/python $V/convert_phrases.py $W 'fix_??_kokoro.wav'
python3 $V/word_fixes.py put $W
python3 $V/join_pauses.py $W                                                  # writes the two wav files and the json
ffmpeg -i FILE.wav -af silencedetect=noise=-45dB:d=0.3 -f null -              # the silences below
ffmpeg -i FILE.wav -af ebur128=peak=true -f null -                            # the loudness below
```

`join_pauses.py` cuts each converted phrase to its speech (20 ms kept each side), fades in 5 ms and fades the last 15 ms out,
and puts digital silence of the marked length after it.

## Measured

| | current | with pauses |
|---|---|---|
| length | **66.61 s** | **78.67 s** (+12.06 s, +18 %) |
| gaps of 0.3 s or more | 17, total 8.60 s | 34, total 23.78 s |
| of these, 0.6 s or more | 3 | 16 |
| longest gap | 0.82 s | 2.05 s (then 1.82 and 1.53 s) |
| time speaking | about 58 s | about 55 s |
| loudness, integrated (ebur128) | -22.1 LUFS | -22.1 LUFS |
| loudness range | 2.1 LU | 2.5 LU |
| sample peak | -2.4 dBFS | -4.1 dBFS |

(-22 LUFS is the bare voice track before the film's mix raises it; what matters here is that the two are equal.)
In the current version no gap is longer than 0.82 s, and the gaps after "The ridge was surrounded." and "He was shot from the
saddle." are the same half second as everywhere else. That is the "no stops" the owner hears.

Level matching: phrases converted alone came out quieter than the same words inside a paragraph (film lesson: 0.8-1.7 dB).
Each phrase got the gain that gives it the current version's voice-A-to-plain level ratio (+0.4 to +5.0 dB, mean +2.7),
then one gain of -1.1 dB set the whole file to the current version's integrated loudness.

Word check: the film's listening model (faster-whisper small.en, `tools/doc_kit`) hears every word of `voice_A_pauses.wav` right.
In `voice_current.wav` it hears "rifling men" for "riflemen" (twice), "no bayonet" for "no bayonets" and "When he rode" for
"Then he rode": conversion slips of this fresh take; whether the film's own file has them cannot be checked here.
No one in this build can listen: a human ear on both files is needed.

## What pauses can and cannot do (honest note)

- **They give stops.** Sentences end, the three big moments get silence, and the pictures get time to land. Because each
  phrase is spoken alone, it also ends on its own falling tone instead of running into the next one.
- **They do not give emotion.** The voice says "He was shot from the saddle." in the same even tone as "of New York,". Kokoro has
  no control for stress, pitch, loudness or speed inside a sentence, and the conversion only changes whose voice it is. The
  "weight" words in `passage_beats.md` are therefore NOT performed; they are a guide for the pictures or for a later, better take.
- **Risks to listen for:** every phrase starts fresh, so a list of short phrases ("they turned, / and came back up, / from tree
  to tree.") can sound chopped or like a list being read, and comma phrases may end with a tone that sounds too final. If so,
  join those lines again in `beats.json` (speak two phrases as one) and keep only the stops and the three held silences.
- **Cost in a film:** +18 % length on this passage, and every picture cue after the first pause moves, so the scenes of a paused
  passage must be timed again from `voice_A_pauses.json`.
- Emotion needs a different source performance (a human reading, or a speech model that can act), converted to voice A as
  before. That is a separate test and the owner's decision.

## Problems

1. The film's narration wav is not on this machine (see above): `voice_current.wav` is a fresh standard take, clearly not a cut.
2. Voice conversion works here, but it garbled two phrases when they were converted alone, though the plain take was right:
   "The riflemen ..." (heard "the rife the men") and "to the bottom ..." (heard "Barnum"). Cured in `word_fixes.py`: longer
   silence around the first, one phoneme (a clear t in "bottom") in the second. Both are heard right now.
3. The silence between phrases is digital zero. Under music and effects that is not heard; solo, on headphones, the voice's own
   faint noise floor switching off may be. A film test should lay it over the film's music bed.
4. The conversion is slow on this machine: about 6 times real time.
