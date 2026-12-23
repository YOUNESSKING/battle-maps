"""Build v5/index.html: V5 "the mix" = V3's staging (travelling camera, pins, threads, paper slips, real diary pages) on OUR painted overview
map (kmwide, the dive plate marion/assets/kmwide_m.jpg). The battle itself is V1's Style W film, cut in by tools/assemble_v5_km.sh.
usage: python3 build_v5.py   (CSS of the paper family is taken from v3/src/index.tpl.html so both stay one family)"""
import json, os, re
R = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(R, "..", "audio")
W = json.load(open(f"{A}/word_times.json")); C = json.load(open(f"{A}/cues.json"))
wt = [[p["key"], w["w"], round(w["start"], 3), round(w["end"], 3)] for p in W["paragraphs"] for w in p["words"]]
v3 = open(os.path.join(R, "..", "v3", "src", "index.tpl.html")).read()
css = re.search(r"<style>(.*?)</style>", v3, re.S).group(1)
s = open(f"{R}/src/index.tpl.html").read()
s = s.replace("__V3CSS__", css).replace("__WT__", json.dumps(wt)).replace("__CUES__", json.dumps(C)).replace("__DUR__", "121.5")
open(f"{R}/index.html", "w").write(s); print("built", len(s))
