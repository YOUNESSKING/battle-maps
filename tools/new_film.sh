#!/bin/bash
# Start a new film in the locked look: a folder with the Kings Mountain pipeline and twelve of its scenes as skeletons, otherwise none of its content (PIPELINE.md, stage 0).
# usage: bash tools/new_film.sh FOLDER [FilePrefix] ["Film title"]        e.g. bash tools/new_film.sh cowpens Cowpens "Cowpens: ..."
# FOLDER = lower case letters, digits, _. It must not exist: this script never writes into a folder it did not make, and it never deletes anything.
# When a step fails the half-made folder stays, marked with NOT_FINISHED.txt: look at it, remove it by hand, run again.
# Not copied: script, voice, music, renders, maps, places, archive, decisions, packaging. Twelve scenes of the first film come along as skeletons to start from (skeletons/). Text templates: templates/film/.
set -euo pipefail; cd "$(dirname "${BASH_SOURCE[0]}")/.."; R=$PWD
F=${1:-}; [[ "$F" =~ ^[a-z][a-z0-9_]{1,40}$ ]] || { echo 'usage: bash tools/new_film.sh FOLDER [FilePrefix] ["Film title"]   (FOLDER: lower case letters, digits, _)'; exit 1; }
PX=${2:-$(python3 -c "import sys;print(''.join(w.capitalize() for w in sys.argv[1].split('_')))" "$F")}; TITLE=${3:-$PX}
[[ "$PX" =~ ^[A-Za-z][A-Za-z0-9]*$ ]] || { echo "FilePrefix: letters and digits only"; exit 1; }
[ "$R" = /home/user/battle-maps ] || { echo "the repo must be at /home/user/battle-maps (the tools use that path)"; exit 1; }
if [ -e "$F" ] || [ -L "$F" ]; then echo "REFUSED: $F/ exists already. Nothing was changed."; exit 1; fi
[ -f tools/film_maps/new_film.sh ] || { echo "tools/film_maps/new_film.sh (the map lock's clone, STYLE_LOCK 2k) is not here: update the checkout first"; exit 1; }
LB=littlebighorn; KM=kingsmountain; mkdir "$F"; echo "tools/new_film.sh did not finish. Look, remove this folder by hand, run it again." > "$F/NOT_FINISHED.txt"
trap 'rc=$?; [ $rc = 0 ] || echo "STOPPED (exit $rc): $R/$F is half made (see NOT_FINISHED.txt in it)"' EXIT

# 1 -- the base pipeline: only files git tracks in littlebighorn/, without that film's maps, scenes, pictures and the one-film tools
git ls-files -z -- $LB/{hyperframes.json,lib,vendor,kit,tools,assets/fonts,assets/grain.png,assets/media/music_src_anguish.mp3,assets/media/music_src_long-note-one.mp3,assets/media/music_src_long-note-two.mp3,assets/media/music_src_wounded.mp3} \
  $LB/dive/{fx.js,hyperframes.json,index.html,overlay.js,world.js,cloudtex,tools,vendor} | python3 -c '
import re, sys
drop = re.compile(r"/kit/(js$|yt_kit\.js$|data/|PLACES|README|make_moultrie|places_report|river_lines|fetch_rivers_tiger)|/tools/(stylew_|bake_|geo_|cut_|finalize|opening_|rebake|rebuild|restore_all|render_|map_slots|maps_proof|narrate\.py|tts_names|places_md|proof_r2|hills_|nhd_|make_(thumb|headline|publish|fleetwood|harrisburg|hazel|archive|quote|cards|heads|pilot)|assemble_full|check_sound|draw_border|relief_|fix_flag|run_v|pod_|s12_|ref_|paint_marion|make_w_all|bake\.py)|_(lb|hc|st|wy|cu|ls|yt|marion|grant)\.(py|sh|js)$")
sys.stdout.write("".join(p + "\0" for p in sys.stdin.read().split("\0") if p and not drop.search(p)))' | tar -c --null -T - | tar -x -C "$F" --strip-components=1

# 2 -- the Kings Mountain tools and desk (generic ones only), then the map part by the map lock's own script (it keeps what is there)
KT="README_km.md apply_units_km.py assemble_full.py assemble_km.py assemble_v9_km.sh box_size_km.mjs cloudpass_km.py desk_plates_build_km.sh desk_rq_km.sh dive_open_km.py dive_track_km.mjs edit_km.py finalize_km2.sh furniture_km.py gates_km.py land_check.py master_km.sh mix_a_km.py mix_b_km.py narrate.py overlay_km.py snap_km.py sound_km.py tts_names.py v9_cloudsrc_km.py v9_orbit_km.py v9_rise_km.py v9_standin_km.py v9_stemduck_km.py voice_patch_km.py voice_splice_km.py"
mkdir -p "$F"/{desk/{scenes-src,assets,plate_tools},tools,build/sheets,audio,logs,research,critics,sound/es,kit_shots/out,scenes-src,youtube,dive/films,assets/media/{archive,sfx/candidates},first_light}
for f in $KT; do cp $KM/tools/$f "$F/tools/"; done; cp $LB/tools/check_sound_lock.py "$F/tools/"
for f in box_overlap.cjs plates_plan.py; do cp $KM/desk/$f "$F/desk/"; done; cp $KM/desk/plate_tools/*.{py,sh} "$F/desk/plate_tools/"
git ls-files -z -- tools/first_light/kingsmountain/{render_hero.sh,render_plate.sh,finish_shots.sh,projects,tools,v9} | tar -c --null -T - | tar -x -C "$F/first_light" --strip-components=3
cp goosegreen/assets/media/sfx/*.wav goosegreen/assets/media/sfx/SFX_CREDITS.md "$F/assets/media/sfx/"; cp goosegreen/assets/media/sfx/candidates/cand[1-4]_hit.wav "$F/assets/media/sfx/candidates/"
find "$F" -type f \( -name '*.py' -o -name '*.sh' -o -name '*.js' -o -name '*.mjs' -o -name '*.cjs' -o -name '*.html' -o -name '*.md' -o -name '*.json' -o -name '*.css' \) -print0 | xargs -0 sed -i -E "s#kingsmountain_test#@@T@@#g; s#tools/first_light/kingsmountain#$F/first_light#g; s#littlebighorn|kingsmountain#$F#g; s#KingsMountain#$PX#g; s#@@T@@#kingsmountain_test#g"
bash tools/film_maps/new_film.sh "$F" > "$F/logs/new_film_maps.log" 2>&1 || { cat "$F/logs/new_film_maps.log"; exit 1; }

# 3 -- what is still written for one film inside the tools: taken out or read from a file; every replacement must match, so a changed tool stops this script instead of slipping through
python3 - "$F" "$PX" "$TITLE" <<'P'
import glob, json, os, re, sys
F, PX, TITLE = sys.argv[1:]; os.chdir(F)
def sub(p, *ab):
    s = open(p).read()
    for a, b in ab:
        s, n = re.subn(a, lambda m: b, s, flags=re.S); assert n, f"{p}: the text to replace is not there any more: {a[:70]!r}"
    open(p, "w").write(s)
J = lambda p, o: open(p, "w").write(json.dumps(o, indent=1, ensure_ascii=False) + "\n")
sub("tools/tts_names.py", (r"PHON = \{.*?\}\n", "PHON = {}      # name: exact Kokoro phonemes; how to find them: tts/PRONUNCIATION.md\n"), (r"Kings Mountain #30[^.\n]*\.", TITLE + "."))
sub("tools/furniture_km.py", (r'ROWS = \[\[.*?\]\]\n', 'ROWS = [["blue", "SET key_rows"], ["red", "IN edit.json"]]\n'), (r'f"\{K\}/desk/assets/fonts"\)', 'f"{K}/desk/assets/fonts", f"{K}/kit/fonts")'))      # the slips' fonts without a built demo scene
sub("tools/apply_units_km.py", (r'    # Ferguson = his authentic[^\n]*\n', ""), (r'    for im in \("ferguson_head[^\n]*\n', ""), (r'    # the pennant under a British banner.*?gb_flag_1606\.png"\)\n', ""))
sub("tools/desk_plates_build_km.sh", (r'T="d0 .*?"\n', "T=$(grep -vE '^ *(#|$)' desk/scenes.txt)      # name sheet FIRST LAST [--pre S] [--post S]\n"), (r"default: all 15;[^)]*", "default: all of desk/scenes.txt"))
sub("desk/plates_plan.py", (r'"d0 f1 [^"]*"\.split\(\)', '[l.split()[0] for l in open(f"{K}/scenes.txt") if l.strip() and l.strip()[0] != "#"]'))
sub("tools/master_km.sh", (r'P=\(\); for r in "0 487\.36667" "487\.36667 958\.26667" "958\.26667 "; do set -- \$r;',
    '''mapfile -t RS < <(python3 -c "import sys; sys.path.insert(0, 'tools'); import edit_km as E; L = E.load(); s = [p['f0'] for p in L['R']]; a, b = [min(s, key=lambda x: abs(x - L['n'] * k / 3)) / 30 for k in (1, 2)]; print(f'0 {a:.5f}'); print(f'{a:.5f} {b:.5f}'); print(f'{b:.5f}')")      # the piece starts nearest to one and two thirds\nP=(); for r in "${RS[@]}"; do set -- $r;'''),
    (r' {6}W="0 487[^\n]*', ""))
gate = f"python3 ../tools/moving_sample.py {F} --approved || exit 1      # the owner's yes to the moving sample comes before the full film (PIPELINE.md, stage 7b)\n"
for p, g in (("tools/master_km.sh", gate), ("tools/finalize_km2.sh", '[ -n "$PILOT" ] || ' + gate.replace(" || exit 1", " || exit 1", 1))): sub(p, (r"(?<=\n)set -e; cd [^\n]*\n", open(p).read().split("\nset -e; cd ", 1)[1].split("\n", 1)[0].join(["set -e; cd ", "\n"]) + g))
sub("tools/voice_splice_km.py", (r'WHAT WAS FIXED WITH IT.*?"""', 'Worked example (three words): kingsmountain/tools/voice_splice_km.py."""'))
sub("tools/assemble_full.py", (r"SCENES = \{.*?\n\}\n", "SCENES = {}      # scene name -> (first tag, last tag); only for mix B's music bed and the old assembly\n"), (r'CHAPTERS = \[\("k-1".*?\)\]', "CHAPTERS = []"))
sub("desk/build_desk.py", (r"<title>Kings Mountain desk", "<title>" + PX + " desk"), (r"ALIAS = \{.*?\}\n", "ALIAS = {}      # short picture name used in the scenes -> file name in assets/media/archive\n"),
    (r"i0, i1 = ks\.index\(a\.first\), ks\.index\(a\.last\)", 'kx = lambda k: ks.index(k if k in ks else "DESK: " + k); i0, i1 = kx(a.first), kx(a.last)'))      # word_times.py names a [DESK: k-1 ...] paragraph "DESK: k-1": the bare key works everywhere
sub("desk/kit/desk.js", (r"const pages=o\.pages\|\|\[\[.*?\]\];", "const pages=o.pages||[];"), (r"const p=PARA\[para\]; if\(!p\)", 'const p=PARA[para]||PARA["DESK: "+para]; if(!p)'))      # no papers of another film on the desk
sub("tools/desk_plates_build_km.sh", (r'  \[ "\$s" = d0 \] \|\| \{ a="DESK: \$a"; b="DESK: \$b"; \}\n', ""))
for p in glob.glob("first_light/projects/*/spec.py"): sub(p, (r'"year": "[^"]*"', '"year": "TODO"'), *([] if "km_plate" in p else [(r'"place": "[^"]*"', '"place": "TODO"')]))      # the plate's "PLATE" is never seen, and the kit refuses to build it with another word
sub("first_light/projects/km_orbit/spec.py", (r'"credit": "[^"]*", "line1": "[^"]*", "line2": "[^"]*"', '"credit": "TODO", "line1": "TODO", "line2": "TODO"'))
# skeletons
K = json.load(open("../kingsmountain/build/edit.json"))
J("build/edit.json", {"_": K["_"], "tail": 16, "tail_zoom": .04, "end_fade": 1.5, "key_rows": [["blue", "TODO"], ["red", "TODO"]], "pieces": [], "switches": {"v9_opening": "build/v9/opening.mp4"}, "patches": [], "passes": [], "clips": [], "furniture_patch": {}, "overlays": [], "cards": [], "fx": [], "beds": []})
J("build/furniture.json", [])
s = json.dumps(json.load(open("../kingsmountain/build/v9_spec.json")), ensure_ascii=False); s = json.loads(s.replace("kingsmountain", F).replace("carolinas", "TODO_SHEET"))
s["_"] = f"SKELETON of the V9 opening (STYLE_LOCK 2i, tools/first_light/opening_v9/README.md). The geometry and the shape of the times are Kings Mountain's; every time, word, label, join and flag is this film's own: fill the empty lists, move the times. Root = {F}/."
s["film"] = f"build/{PX}_master_A_1080p.mp4"; s["title"]["words"] = []; s["flags"] = {"year": None, "drawn": []}; s.pop("_cuts", None); s["desk_shot"]["printed_names"] = []
for k in ("opening_cues", "labels", "cuts", "later_joins", "cards"): s[k] = []
for c in s["sfx"]["cues"]: c["on"] = "TODO"
s["rise"] = None; s["_rise"] = "the first rise back onto the desk: either fill \"rise\" (the opening block's own rise: from_t, start_f, end_f, comp_first_f, cloud_frames) or name it in \"later_joins\" when it is a cloud pass of tools/cloudpass_km.py"
# ONE config drives the whole opening (tools/first_light/opening_v9/opening_kit.py): the 3D shots' words and place ("kit") and the spoken phrases everything is timed from ("opening_plan")
s["kit"]["_"] = "the title words, the globe's place, the desk shot's raised name, date card, print sheet and pin place: opening_kit.py work / render read them; no tool holds a film's word"
s["kit"]["orbit"].update(year="TODO", place="TODO", third="TODO", lon_lat=["TODO", "TODO"]); s["kit"]["atlas"].update(year="TODO", place="TODO", date_card="TODO", sheet="TODO", pin_place="TODO", print_names=[])
s["opening_plan"] = {"_": "opening_kit.py plan fills every time and frame number of the opening from the word times: give only the words as they are spoken", "title": [{"text": "TODO", "words": "TODO"}, {"text": "TODO", "words": "TODO"}, {"text": "TODO", "words": "TODO"}], "pin": {"id": "pin-TODO", "words": "TODO"}}
J("build/v9_spec.json", s)
open("tools/assemble_v9_km.sh", "w").write(f"#!/bin/bash\n# The opening's assembly: every frame number comes from build/v9_spec.json (tools/first_light/opening_v9/opening_kit.py).\ncd /home/user/battle-maps/{F} && exec python3 ../tools/first_light/opening_v9/opening_kit.py assemble build/v9_spec.json \"$@\"\n")
for sh_ in ("orbit", "atlas"): open(f"first_light/v9/{sh_}.sh", "w").write(f"#!/bin/bash\n# the opening's {sh_} shot with the settings of build/v9_spec.json (block \"kit\"); extra options are passed on (--frames 30,68 = proof stills, --proof 640x360 = a small proof)\nexec python3 /home/user/battle-maps/tools/first_light/opening_v9/opening_kit.py render /home/user/battle-maps/{F}/build/v9_spec.json {sh_} \"$@\"\n")
open("first_light/v9/rebuild_atlas.sh", "w").write(f"#!/bin/bash\n# the kit work folder from build/v9_spec.json: kit copy, drivers, globe, words, cards, atlas print, scenes\nexec python3 /home/user/battle-maps/tools/first_light/opening_v9/opening_kit.py work /home/user/battle-maps/{F}/build/v9_spec.json \"$@\"\n")
J("pipeline.json", {"_": "Read by tools/pipeline_check.py. Findings a person has LOOKED at and accepted, each with its reason; everything else fails the check.", "land_accept": {}, "qa_accept": []})
open("desk/scenes.txt", "w").write("# one desk scene per line, in film order: NAME SHEET FIRST_PARAGRAPH LAST_PARAGRAPH [--pre seconds] [--post seconds]\n# e.g.  d0 wide k-1 k-7 --pre 1.0\n")
J("desk/plates.json", {"_": "Written by plates_plan.py --write; edit by hand if needed.", "plates": {}}); J("desk/plates_plan.json", {"_": "Written by plates_plan.py --scenes.", "scenes": {}}); J("desk/plate_views.json", {})
J("desk/desk_pages.json", {"_": "Printed pages laid on the 3D desk beside the sheet; format: kingsmountain/desk/desk_pages.json.", "pages": [], "pencils": []})
d = json.load(open("../kingsmountain/dive/films/kingsmountain_clean.json")); d["name"] = f"{TITLE}: the CLEAN dive, no pins, no plaque, no labels. maps, closeBox and target are written by tools/film_maps/make_maps.py (DIVE PAIR OK); TODO: gradeMatch, landKey from the finished maps"; d["maps"].update(wide="TODO", close="TODO", closeBox=[0, 0, 360, 202.5]); d["target"] = [0, 0]; d["roads"] = {}; d["trace"] = {"roads": [], "t0": 98, "t1": 99}
J(f"dive/films/{F}_clean.json", d)
T = "../templates/film"
for a, b in {**{x: x for x in ("BRIEF.md", "OWNER_DECISIONS.md", "script.md", "BRIEF_MAPS.md", "BRIEF_DESK.md", "BRIEF_BATTLE.md", "BRIEF_ASSEMBLY.md")}, "FILM_README.md": "README.md", "BRIEF_CRITICS.md": "critics/BRIEF_CRITICS.md", "titles.txt": "youtube/titles.txt", "description.txt": "youtube/description.txt"}.items():
    open(b, "w").write(open(f"{T}/{a}").read().replace("@FILM@", F).replace("@PREFIX@", PX).replace("@TITLE@", TITLE))
open("youtube/tags.txt", "w").write("TODO\n"); open("sound/SOURCES.md", "w").write("# Sound sources\n\nEvery track and effect: title, artist, id, licence, where it is used. The files stay in `sound/es/`, never in git. The list of files and how to get each one: `sound/recordings.json` (check: `python3 tools/check_recordings.py FILM`).\n");
# the recordings list: the template, with the opening's own recordings (the skeleton spec's cue files, the same in every film until a film changes them) in the place of its TODO cue entries
rl = json.loads(open(f"{T}/recordings.json").read().replace("@FILM@", F)); kmr = {e.get("file"): e for e in json.load(open("../kingsmountain/sound/recordings.json"))["recordings"]}; cue_files = ["sound/es/" + c["file"] for c in s["sfx"]["cues"]]
rl["recordings"] = [dict(kmr[f], used_by="build/v9_spec.json sfx cue (the opening)") for f in dict.fromkeys(cue_files) if f in kmr] + [e for e in rl["recordings"] if "TODO" not in e.get("file", "")]; J("sound/recordings.json", rl)
open("assets/media/archive/SOURCES.md", "w").write("# Archive sources\n\nEvery picture and document: what it is, date, where from, rights.\n")
open(".gitignore", "w").write("""# code, text and still sheets are committed; maps, media, renders and built scenes are not (public repo)
__pycache__/
/assets/*.jpg
/assets/*_land.png
/assets/*_water.png
/assets/*_swamp.png
/assets/src/
/assets/media/music.wav
/assets/media/archive/*
!/assets/media/archive/SOURCES.md
!/assets/media/archive/pages.json
/audio/*
!/audio/timing.json
!/audio/word_times.json
/build/*
!/build/edit.json
!/build/furniture.json
!/build/v9_spec.json
!/build/maps_proof.jpg
!/build/v9_gate_*.txt
!/build/sheets/
/desk/scenes/
/desk/scenes_p/
/desk/renders/
/desk/renders_p/
/desk/build/
/desk/sheets/
/dive/assets/
/dive/frames*/
/kit_shots/out/
/logs/
/renders*/
/scenes/
/scenes_v5/
/sound/es/
gofile*.json
""")
P
# 3b -- the first film's own scenes to start from (templates/film/skeletons/README.md); not used by any tool until they are copied into scenes-src
mkdir -p "$F"/skeletons/{desk,battle}; sed "s#@FILM@#$F#g" templates/film/skeletons/README.md > "$F/skeletons/README.md"; cp $KM/build/edit.json "$F/skeletons/edit.json"
sk(){ local d=$1 s=$2; shift 2; for x in "$@"; do { echo "/* SKELETON: scene $x of the first film (Kings Mountain #30). Copy it, keep its structure, change ALL its content (skeletons/README.md). Its facts, places and names are not this film's. */"; cat "$s/$x.js"; } > "$F/skeletons/$d/$x.js"; done; }
sk desk $KM/desk/scenes-src d0 f1 f2 q4 r1 s8b; sk battle $KM/scenes-src h1 h2 h3 h4 s2 s4

# 4 -- proof that the copy is sound: every script parses, no path or import points to another film's folder
python3 - "$F" <<'P'
import ast, glob, os, re, subprocess, sys
F = sys.argv[1]; bad = []
for p in glob.glob(f"{F}/**/*.py", recursive=True):
    try: ast.parse(open(p).read())
    except SyntaxError as e: bad.append(f"{p}: {e}")
for p in glob.glob(f"{F}/**/*.sh", recursive=True):
    r = subprocess.run(["bash", "-n", p], capture_output=True, text=True)
    if r.returncode: bad.append(r.stderr.strip())
for p in glob.glob(f"{F}/**/*", recursive=True):
    if os.path.isfile(p) and p.endswith((".py", ".sh", ".mjs", ".cjs", ".json")) and "/kit/js/" not in p:
        for m in re.finditer(r"(battle-maps/|work_)(kingsmountain|littlebighorn)\b", open(p, errors="ignore").read()): bad.append(f"{p}: still points to {m[0]}")
loc = {os.path.basename(p)[:-3] for p in glob.glob(f"{F}/**/*.py", recursive=True)}; known = {os.path.basename(p)[:-3] for p in glob.glob("kingsmountain/tools/*.py") + glob.glob("littlebighorn/tools/*.py")}
for p in glob.glob(f"{F}/tools/*.py"):
    for n in ast.walk(ast.parse(open(p).read())):
        for m in ([a.name for a in n.names] if isinstance(n, ast.Import) else [n.module] if isinstance(n, ast.ImportFrom) and n.module else []):
            if m in known and m not in loc: bad.append(f"{p}: imports {m}, which was not copied")
if bad: print("\n".join(bad)); sys.exit(1)
P
(cd "$F" && python3 tools/check_sound_lock.py | tail -1); unlink "$F/NOT_FINISHED.txt"
echo "$F/ is ready ($(find "$F" -type f | wc -l) files, prefix $PX). Next: $F/README.md (what to set by hand), PIPELINE.md stage 1."
