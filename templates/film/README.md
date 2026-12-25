# templates/film: what `tools/new_film.sh` puts into a new film's folder

Text templates only. `@FILM@` = folder name, `@PREFIX@` = file prefix, `@TITLE@` = the film's name. `TODO` marks what must be written; `tools/pipeline_check.py` fails while a `TODO` is left in `youtube/`.
Changing a template changes the next film only. The whole order of work: `PIPELINE.md` at the repo root.
