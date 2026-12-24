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
U = json.load(open(os.path.join(R, "..", "units.json")))   # the ONE unit setting (size + side colours), shared with the battle scenes
X = lambda c: f"linear-gradient(to top right,rgba(0,0,0,0) 45%,{c} 45%,{c} 55%,rgba(0,0,0,0) 55%),linear-gradient(to top left,rgba(0,0,0,0) 45%,{c} 45%,{c} 55%,rgba(0,0,0,0) 55%),"
wood = "linear-gradient(168deg,rgba(255,255,255,.14),rgba(0,0,0,0) 55%,rgba(0,0,0,.14)),"
# the desk pieces = the battle's unit boxes as wooden blocks: same two colours, same cream edge and cross (critic A: one kind of unit in the film)
css += f""".fx .blk{{box-sizing:border-box;border:3px solid {U["edge"]};border-radius:2px;box-shadow:1px 1px 0 rgba(0,0,0,.6),2px 2px 0 rgba(0,0,0,.6),3px 4px 0 rgba(0,0,0,.55),9px 12px 9px rgba(20,10,0,.5)}}
.fx .blk.b{{background:{X(U["edge"])}{wood}{U["blue"]}}} .fx .blk.r{{background:{X(U["edge"])}{wood}{U["red"]}}} .fx .blk i{{display:none}}
.fx .blk{{width:54px;height:36px;margin:-18px 0 0 -27px}}"""
s = s.replace("__UK__", str(round(1.15 * U["scale"], 3)))
s = s.replace("__PLACES__", json.dumps(json.load(open(os.path.join(R, "places.json")))))
s = s.replace("__V3CSS__", css).replace("__WT__", json.dumps(wt)).replace("__CUES__", json.dumps(C)).replace("__DUR__", "121.5")
open(f"{R}/index.html", "w").write(s); print("built", len(s))
