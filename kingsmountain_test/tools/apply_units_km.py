"""V5: apply the ONE unit-box setting (units.json: scale, red, blue, edge) to copies of V1's built Style W scenes, without touching the kit
or the look-lock files: scenes/sN -> scenes_v5/sN, the two side colours swapped in the page and one <style> block added.
usage (from kingsmountain_test/): python3 tools/apply_units_km.py s1 s2 s3 s4"""
import json, os, shutil, sys
U = json.load(open("units.json")); OLD_B, OLD_R = "#2c57b7", "#bc2528"
CSS = (f'<style id="v5-units">html:root{{--carth:{U["blue"]};--rome:{U["red"]}}}'
       f'.unit .blk{{scale:{U["scale"]};border-color:{U["edge"]} !important;box-shadow:0 0 0 1px rgba(20,16,8,.7),0 5px 9px rgba(0,0,0,.55) !important}}'
       # furniture option B (owner: "keep the elements of the new look"): the Style W date plaque, pocket watch and THE ARMIES key are hidden;
       # the new look's date slip, time slip and side key are laid over the film by tools/assemble_v5_km.sh
       '.plq,.legend,div.abs:has(> svg #gmoCase){visibility:hidden !important}</style>')
for s in sys.argv[1:]:
    d = f"scenes_v5/{s}"; shutil.rmtree(d, ignore_errors=True); shutil.copytree(f"scenes/{s}", d, symlinks=True)
    shutil.rmtree(f"{d}/renders", ignore_errors=True)
    h = open(f"{d}/index.html").read(); n = (h.count(OLD_B), h.count(OLD_R))
    h = h.replace(OLD_B, U["blue"]).replace(OLD_R, U["red"]).replace("</head>", CSS + "</head>", 1)
    assert 'id="v5-units"' in h; open(f"{d}/index.html", "w").write(h); print(s, "colours swapped", n)
