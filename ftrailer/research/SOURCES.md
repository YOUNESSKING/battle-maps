# ftrailer test: sources and licences

| Element | Source | Licence / status |
|---|---|---|
| Map scenes m3b / m3c / m3d, maps, banners, portraits on the map | Stuart #25 (`stuart/`), rebuilt unchanged | channel's own work; portraits PD (see `stuart/assets/media/SOURCES.md`) |
| Narration | Stuart #25 paragraphs m3-3..m3-6 word for word + one new line (`st-port`); Kokoro am_michael -> voice A (`tts/convert_voice.py`, ref `tts/voices/test_A_chatterbox.mp3`) | own |
| Stuart close-up portrait | J. Gurney & Son carte de visite, c. 1863, LOC 2014646250 (`stuart/assets/media/arch_stuart_1863.jpg`) | public domain |
| **Julius Howell's voice** (9.7 s, "...came to an opening, and there was a line of blue boys and some artillery. And we charged them"), `research/howell_1947_excerpt.flac` | Interview recorded at the Library of Congress, June 1947 (Howell, b. 17 Jan 1846, 24th Virginia Cavalry, d. 1948). Copy used: archive.org item `confederate-general-julius-howell-recalls-the-1860s` (15:20, a still photo over the unedited interview), at 7:14.55-7:24.25 | **Rights NOT yet confirmed.** The archive.org uploader (anonymous re-upload, 2026-03-14) tagged it Public Domain Mark with no source. A recording made by Library of Congress staff in 1947 would be a US federal work (public domain), but the LOC catalogue page could not be read from the cloud machine (bot block). Before any PUBLIC use: open the item at loc.gov (American Folklife Center, search "Julius Howell 1947") and check its "Rights & Access" line. Test use only until then. |
| Wind (Plains Observatory 02, id 6259be4a-9771-45da-91de-bdbb716a310e), horses (Horse, Trot, Gravel 02, id 7ef0519f-6b5c-4728-b265-5e499396f352), distant cannon bed (Naval Battle, Medium Bombardment, Cannons, id 2a27471d-1426-4afe-a930-86e209beb8f3) | Epidemic Sound | owner's Epidemic Sound subscription (library/epidemic/CATALOG.md); files git-ignored |
| Music "Cutting the Line" (Hampus Naeselius, id 3ae8d37b-8473-478d-9791-44d15793add2), 1:48.40-2:39.95 | Epidemic Sound | owner's subscription; file git-ignored |
| Gun / musket / kit sounds | the locked film mix (`tools/make_film_audio_ft.py` = `stuart/tools/make_film_audio.py` with the test's paths) | locked kit (STYLE_LOCK 3, 3a) |

Not used: the archive.org "Rebel Yell" item (it contains a Smithsonian Channel video: not public domain). Parts of the Howell interview carry
Lost-Cause views on slavery; none of that is used.
Cost: no credits or money spent (Epidemic Sound downloads are covered by the existing subscription; renders were local).
