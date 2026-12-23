"""V5: apply the ONE unit-box setting (units.json: scale, red, blue, edge) to copies of V1's built Style W scenes, without touching the kit
or the look-lock files: scenes/sN -> scenes_v5/sN, the two side colours swapped in the page and one <style> block added.
usage (from kingsmountain/): python3 tools/apply_units_km.py s1 s2 s3 s4"""
import json, os, shutil, sys
U = json.load(open("units.json")); OLD_B, OLD_R = "#2c57b7", "#bc2528"
CSS = (f'<style id="v5-units">html:root{{--carth:{U["blue"]};--rome:{U["red"]}}}'
       f'.unit .blk{{scale:{U["scale"]};border-color:{U["edge"]} !important;box-shadow:0 0 0 1px rgba(20,16,8,.7),0 5px 9px rgba(0,0,0,.55) !important}}'
       # furniture option B (owner: "keep the elements of the new look"): the Style W date plaque, pocket watch and THE ARMIES key are hidden;
       # the new look's date slip, time slip and side key are laid over the film by tools/assemble_v5_km.sh
       # the banner's name plaque 1.55x: the commander's name must read on a phone (the test's was ~8 px high at 640 px)
       '.bn-name{scale:1.55;transform-origin:50% 88%}'
       '.plq,.legend,div.abs:has(> svg #gmoCase){visibility:hidden !important}</style>')
# V7 (owner: "keep the portrait on a pole too of the commanders"): in the film the scene sources call the kit's BANNER themselves
# (BSC = units.json banner_scale); this table stays for scenes that still need a patch: {scene: [(old, new), ...]}.
V7 = {}
# extra CSS per scene, added after the units block (h5: the kit's result ledger at phone size, 1.35 -> 1.95).
XCSS = {"h5": ".gmo .ledger{zoom:1.95 !important;right:26px !important;top:34px !important;visibility:visible !important}.gmo .ledger .who{font-size:22px !important}.gmo .ledger .t{font-size:22px !important}.gmo .ledger .row:nth-child(1) .who,.gmo .ledger .row:nth-child(5) .who{color:#7a2f1c !important;font-size:24px !important}.gmo .ledger .row:nth-child(5) .who{color:#1e3f94 !important}"}
for s in sys.argv[1:]:
    d = f"scenes_v5/{s}"; shutil.rmtree(d, ignore_errors=True); shutil.copytree(f"scenes/{s}", d, symlinks=True)
    shutil.rmtree(f"{d}/renders", ignore_errors=True)
    h = open(f"{d}/index.html").read(); n = (h.count(OLD_B), h.count(OLD_R))
    h = h.replace(OLD_B, U["blue"]).replace(OLD_R, U["red"]).replace("</head>", CSS + (f"<style>{XCSS[s]}</style>" if s in XCSS else "") + "</head>", 1)
    # Ferguson = his authentic miniature (assets/media/ferguson_head.png; SOURCES.md); Campbell = name + side colour, NO face (no likeness exists).
    for old, new in V7.get(s, []):
        assert old in h, (s, old[:50]); h = h.replace(old, new.replace("BSC", str(U.get("banner_scale", 1.7))))
    for im in ("ferguson_head.png", "campbell_noface.png"): shutil.copy(f"assets/media/{im}", f"{d}/assets/media/{im}")
    # the pennant under a British banner must be the 1606 Union flag: this folder's copied gb_flag_1606.png was a Confederate battle flag
    # (inherited with the cloned pipeline; never shown in V1-V6), so the real file is taken from marion/
    shutil.copy("../marion/assets/media/gb_flag_1606.png", f"{d}/assets/media/gb_flag_1606.png")
    assert 'id="v5-units"' in h; open(f"{d}/index.html", "w").write(h); print(s, "colours swapped", n)
