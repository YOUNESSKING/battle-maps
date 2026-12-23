# START HERE: the Kings Mountain TEST: four 2-minute versions of one opening (owner 2026-12-23)

You are the session **"Test Kings Mountain"**. Read this whole file first, then the files in section 1, before you write anything.
This is a TEST for the owner to compare looks. It is not a film, and nothing here is published. Where this file conflicts with older rules, THIS FILE WINS.

## 0. The owner's decisions (binding)
- **Pre-approval.** The owner pre-approves everything in this test. Do not stop to ask. Decide sensibly, log each decision in `kingsmountain_test/OWNER_DECISIONS.md`, and keep going until all versions are delivered.
- **What the owner asked for (2026-12-22/23):**
  - a 2-minute test of idea #1 from the long-form topic study;
  - "feel free to make a documentary style, but keep our strong points";
  - "feel free to make me multiple ones";
  - a third test "free to do anything in it visually, and the style too";
  - a test that applies the First Light kit they sent (study 15).
- **Topic: Kings Mountain, 7 October 1780, and what happened after.** It is idea #1 of study 13 (total 92/120 from two independent judges).
  - Read the decision log at the end of `research/study/13_long_form_event_topics_2026-12-22.md`.
  - Read the Kings Mountain sections of `research/study/13_judge_A.md` (section 8) and `13_judge_B.md` (section 3.2): demand, rivals, titles, assets, and the facts to check.
- **One script, one voice, four looks.** All versions use the SAME 2-minute narration (voice A), so the owner compares the look and nothing else.
- **The 2 minutes are the opening of the future film** (In The Margins format, as in `littlebighorn/`): about 290-310 words.
  1. A stakes-first sentence (STYLE_LOCK 1a STAKES TEST: it names what is about to be lost or won; a date or a number alone fails).
  2. The battle in about 40 seconds, as map action.
  3. The surrender.
  4. The paradox numbers and the open loop. Judge A's candidate is "about 700 surrendered, only about 130 were delivered": VERIFY it. If the sources do not support it, use the numbers they do support.
  5. The drumhead trial and the hangings at Biggerstaff's (Bickerstaff's) on 14 Oct 1780 (9 hanged: verify).
  6. End on a chapter teaser.
- **"Land on the word" (study 15, the First Light method) in every version.**
  - Every key action finishes on its spoken word: the date lands, the pin touches, a number reaches its value, a unit box arrives.
  - Write the script so that each key cue is the START of a phrase after a pause. `tools/doc_kit/word_times.py` is accurate to about 30 ms there; in mid-sentence it is not.
  - Keep a small spec per scene in `kingsmountain_test/SPEC.md`: the spoken phrase, the cue word, what lands on it, the frame, and the frames to check.
  - Check those frames in the render, and compare before and after at the same instant when you fix one.
- **The four versions** (16:9, 1920x1080, 30 fps, about 2 minutes each):
  - **V1 OURS.** The locked r22 look, untouched.
    - Every scene is built with `marion/kit/build_scene.py ... --borrow`; `check_look_lock.py` prints LOOK LOCK OK; the `--mp4` gate passes.
    - It opens with the v6 cloud dive onto Kings Mountain.
    - It has painted maps, engine gun smoke with auto-aim, the pocket-watch plaque, THE ARMIES key, and the locked sound mix.
  - **V2 DOCUMENTARY MIX.** The same dive and battle-map beats, but archive-led, with our own sound.
    - It uses period maps, engravings, paintings and documents from the Library of Congress and Wikimedia Commons, with a rights ledger.
    - It adds quote cards and one chapter title card, in our Netflix archive style (3D depth, projector frame).
  - **V3 FREE STYLE.** No look rules at all.
    - Load the `hyperframes` and `hyperframes-registry` skills, and read study 14's "Free-style test toolkit" and `tools/doc_kit/README.md` (the registry shortlist).
    - Choose ONE look first and hold it; do not make a sampler of effects.
    - Ideas to consider:
      - a desk atlas: a real period map of the Carolinas lying on a desk, with a pin and a red thread that land on Kings Mountain, and raised lettering;
      - a big 3D-type date title;
      - kinetic type for the numbers;
      - highlighted lines on real documents;
      - film grain.
    - The sound is free too: Epidemic Sound through its connector if it is available (note the clearance question in NOTES.md), else our kit.
    - The truth rules still hold: no invented photographs, faces or documents; real sources only, each in the ledger. Blocks that load code or fonts from a CDN must be vendored locally or left out.
  - **V4 KIT.** V3 with two Blender hero shots from the First Light kit, which the PARENT session renders (the kit and Blender live in the parent's container, not yours).
    - Shot 1 is the orbit title over the first sentence. Shot 2 is the desk atlas with a period map over the second sentence.
    - Design those two sentences for it: each runs about 7-9 seconds. In sentence 1 the year and the place land on a phrase start. In sentence 2 the pin lands on "Kings Mountain" at a phrase start.
    - **As soon as the narration and its word times exist (aim for the first 3 hours), send the parent session:** the text of the two sentences, their start and end times in the film, the cue-phrase times, and "1920x1080, 30 fps".
    - The parent answers with a Gofile link to two mp4 clips (video only). Splice them over those two sentences and deliver that cut as V4. Do not wait for it before delivering V1-V3.
    - V4 is a private test only: the kit's 3D sets carry no licence, so it must never be published or committed.
- **History and respect.**
  - Kings Mountain was Americans against Americans: Patriot militia (the "Overmountain Men" and others) against Loyalist militia. Major Patrick Ferguson was the only British regular on the field.
  - Patriots are BLUE and Loyalists RED; THE ARMIES key says "Patriot militia" and "Loyalist militia".
  - Tell the killing of surrendering men and the hangings factually. Do not glorify either side, and separate legend from record.
  - No photograph existed in 1780. Faces are paintings and miniatures (Sevier by Peale, Shelby by Jouett, Ferguson's miniature), and engravings carry their real dates. Later photographs (the monument, the 1930 ceremony) appear only as later material.
  - Verify every number and quote in `kingsmountain_test/FACT_NOTES.md` before the voice is recorded.
- **Critics.** Two critics per version: A for look and realism (V1 against r22; V2-V4 on their own terms), B for story, sync, readability and the stakes line. Run ONE round plus fixes on each version (a second only if it is cheap). This is a test: time-box it.
- **Deadline:** about 14-18 hours for V1-V3.
- **Deliver:**
  - A fresh Gofile folder with V1, V2 and V3 as 1080p mp4 (V4 when the clips arrive).
  - A comparison sheet: the same 6 moments from every version, side by side.
  - `NOTES.md`: what each version used, the hours and render time each cost, what would scale to a 20-minute film and what would not, and the licence of everything used.
  - Send the Gofile link to the parent session by message. **Do not write Gofile links or tokens into any committed file: the repository is public.**

## 1. Read these, in order
1. `CLAUDE.md`, all of it.
2. `research/look_lock_stylew/LOCK.md` (the locked look, for V1 and the map beats of V2).
3. `littlebighorn/README.md`, `littlebighorn/OWNER_DECISIONS.md` and `research/START_BATTLE_27_LITTLEBIGHORN.md` section 0: our In The Margins pipeline (dive, archive layer, cards). Then `buford/README.md` for the latest render lessons.
4. `research/study/11_competitors_next_commander_2026-12-19.md` section 6 (the format).
5. Study 13, its decision log and both judges (Kings Mountain sections).
6. `research/study/14_repos_and_skills_scout_2026-12-22.md` (install list; free-style toolkit).
7. `research/study/15_first_light_kit_eval_2026-12-22.md` (the "land on the word" spec and its checks; the plan for the kit shots).
8. `tools/doc_kit/README.md`: the tools you must use.
9. `STYLE_LOCK.md` sections 1a (hook and stakes) and 1c (on-screen text).
10. Look in `morgan/`, `greene/` and `marion/` for Carolina basemaps and period flags you can reuse (Cowpens is about 30 miles from Kings Mountain).

## 2. Tools and rules
- **doc_kit** (`tools/doc_kit/`):
  - Install `faster-whisper==1.2.1` in its own venv outside the repo, as its README says.
  - Use `word_times.py` for timings, `render_queue.sh` for every local render (it survives container restarts), and `qa_gates.py` on every finished cut.
  - `loc_fetch.py` and `commons_fetch.py` fetch archive material with the rights ledger. Run ONE fetcher at a time, keep its spacing, and back off on HTTP 429 (both sites refused us on 22 Dec after too many requests).
  - The Commons client needs the `COMMONS_CONTACT` environment variable. Its value is in your session prompt; set it on the command line only, and never write it into a file, a log or a commit.
- **Outside requests:** a generic User-Agent; never the project name, the channel name or personal details.
- **Rendering:** local only (RunPod has about $0.50; do not use it). Wait for `/tmp/battle-maps-setup.done` before voice or render steps.
- **Voice:** voice A (Kokoro am_michael converted with `tts/convert_voice.py`). V1 and V2 use the locked r22 mix at -14 LUFS; run `tools/check_sound_lock.py`.
- **Git:**
  - Work on branch `claude/test-kings-mountain` from main, in the folder `kingsmountain_test/`.
  - Commit code, scripts, specs, notes and small stills only: no videos, no kit assets, no downloaded archive originals over 1 MB, no Gofile links or state files.
  - Before every commit, check that `git status` shows only your own files. Merge main into your branch first, then merge to main with a `gh api` REST PR at the end.
  - Never `pkill -f` a pattern that matches your own shell. No model identifiers in commits.

## 3. Final report to the parent session
Send one message with:
- the Gofile link;
- for each version: its length, what it used, the critic scores, and the hours it cost;
- the stakes line and the verified numbers;
- your own ranking of the versions, with what you would carry into the full film;
- anything blocked (archive sites, connectors, licences).
