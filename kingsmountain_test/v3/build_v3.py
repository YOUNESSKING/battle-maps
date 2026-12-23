"""Build v3/index.html from src/index.tpl.html + the narration word times (tools/doc_kit/word_times.py). usage: python3 build_v3.py"""
import json, os
R=os.path.dirname(os.path.abspath(__file__)); A=os.path.join(R,"..","audio")
W=json.load(open(f"{A}/word_times.json")); C=json.load(open(f"{A}/cues.json")); T=json.load(open(f"{A}/timing.json"))
wt=[[p["key"],w["w"],round(w["start"],3),round(w["end"],3)] for p in W["paragraphs"] for w in p["words"]]
s=open(f"{R}/src/index.tpl.html").read()
fp=os.path.exists(f"{R}/assets/ferguson.jpg")
s=s.replace("__WT__",json.dumps(wt)).replace("__CUES__",json.dumps(C)).replace("__DUR__",str(121.5)).replace("__FPORT__","assets/ferguson.jpg" if fp else "assets/grain.png").replace("__FPORT_ON__","" if fp else "//")
open(f"{R}/index.html","w").write(s); print("built", len(s), "ferguson portrait:", fp)
