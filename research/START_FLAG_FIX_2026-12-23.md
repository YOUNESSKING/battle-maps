# START HERE: flag fix for Custer #23, Hancock #26 and Buford #28 (owner 2026-12-23)

**STOPPED BY THE OWNER on 2026-12-23 after Custer ("Stop fixing any other flags in the other ones").** Custer #23 was fixed and re-delivered (PR #225). Hancock #26 and Buford #28 are NOT fixed and stay as delivered; the housekeeping step for `littlebighorn/` and `geronimo/` is cancelled. Do not resume this brief unless the owner asks.

You are the session **"Flag fix Custer Hancock Buford"**. Read this file, then `CLAUDE.md` (the line "CONFEDERATE FLAG = THE FIRST NATIONAL ONLY"), then each film's `README.md` and `OWNER_DECISIONS.md` before you change anything.

## 0. The owner's decisions (binding)
- **The rule (owner option A1, set on Jackson #11):** the Confederate side flies the First National only. Never the battle flag, never the Second National.
- **What went wrong:** the briefs for these films said "battle flag". Each film put a battle-flag image into the kit's red-side flag slot `assets/media/gb_flag_1606.png` (the same content as `csa_battle_flag.png`), so the pennant under every Confederate general's banner shows it. Counted in `scenes-src` on 2026-12-23: Custer 19 banners in 15 scenes, Hancock 16 in 12, Buford 18 in 12 (`BANNER(..., "gb", ...)`).
- **The owner's go (2026-12-23):** "you can push the changes one at a time, like one command at a time." So: **ONE FILM AT A TIME, in this order: Custer, then Hancock, then Buford.** Finish, verify, upload and report one film before you touch the next.
- **Change nothing else.** Same script, voice, timing, sound, look and packaging text. This is a flag swap, not a new cut. Do not fix other backlog items unless they block the build; list them instead.
- Pre-approved: do not wait for answers. Log what you do in each film's `OWNER_DECISIONS.md`.

## 1. The fix, per film
1. **Find every place the battle flag can show**, not only the banners: the banner pennants, flag pins in the dive block, the hook and snap cuts, cards, the end screen, the thumbnails (`tools/make_thumb_marion.py` pastes `gb_flag_1606.png`), the thumbnail sheet and the publishing guide PDF. Search the built scenes' own asset copies too. The battle-flag image has md5 starting `e8eee42c3457`.
2. **Swap the slot to the First National** (`csa1_13_flag.png` in the same folder; open it and look at it first, and compare with `longstreet/` and `stuart/`, which used it correctly). Open every other flag file the film draws and confirm it is what its use needs (the US 34/35/37-star by date).
3. **Rebuild the cheapest correct way:**
   - First try to fetch the film's delivered master from its Gofile folder (the link is in the film's README or decisions). If the Gofile listing API answers from your container, re-render ONLY the scenes that show a Confederate flag and splice them frame-exactly into the master's video, keeping the master's audio untouched.
   - If Gofile cannot be reached (it has been refusing our containers; retry a few times over 20 minutes, then stop trying; do not use any other file host), rebuild the film from the repo: the same narration and timing (Kokoro is deterministic, voice A conversion keeps the timing; check the new voice against `audio/timing.json` and the word times), every scene rendered locally with the film's own pipeline, the same mix.
   - Either way the result must match the delivered film in length and timing to the frame.
4. **Verify:** a before/after sheet with a crop of every Confederate banner (`<film>/build/sheet-flagfix.jpg`), no file with the battle-flag md5 left in the film's built scenes, `check_look_lock.py --mp4` (LOOK LOCK OK, dark frames, flash sync), `tools/check_sound_lock.py`, loudness as delivered, `tools/doc_kit/qa_gates.py`.
5. **Thumbnails and guide:** if a thumbnail or the PDF shows the battle flag, rebuild it with the First National and nothing else changed.
6. **Deliver:** upload the fixed master, the 720p preview and any rebuilt thumbnail or PDF to a NEW Gofile folder through the regional host (`GOFILE_UPLOAD=https://upload-eu-par.gofile.io/uploadfile python3 vicksburg/tools/gofile_upload.py STATE FILES`, state file outside the repo), md5-checked. Name the files with `-flagfix`. Send the link to the orchestrator by message only.

## 2. Housekeeping at the very end (after Buford)
- In `littlebighorn/` and `geronimo/` the slot file `gb_flag_1606.png` also holds the battle-flag image, though those films never draw it. Replace those two slot files with the real 1606 Union flag from `marion/assets/media/gb_flag_1606.png` so the next cloned folder cannot inherit the trap. Do not delete any file.
- Add one line to each fixed film's README saying which master is current (no link).

## 3. Rules
- Render LOCALLY (RunPod balance about $0.50; never print the key). Use `tools/doc_kit/render_queue.sh` so a container restart resumes.
- The repo is PUBLIC: commit code, notes and still sheets only. No videos, no Gofile links, no tokens or state files in any committed file. `git status --short` before every commit. Branch `claude/flag-fix` from main; PR and merge through `gh api` REST after each film.
- A generic User-Agent on outside requests. Never `pkill -f` a pattern matching your own shell. Ask before deleting the owner's files.
- Agents: at most 2 at once (another film session is running and the usage limit is shared).

## 4. Report to the orchestrator after EACH film (one short message)
The film, how it was rebuilt (spliced or full rebuild), how many places showed the flag and where, the checks and their results, the new link, and anything that is not identical to the delivered film.
