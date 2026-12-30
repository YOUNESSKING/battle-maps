"""The narrator's words of a scene, in scene seconds, for the helper w() of _common.js.txt. usage: python3 scenes-src/words.py FIRST LAST (film folder)"""
import json, sys
bare = lambda k: k.split(": ")[-1]
T = json.load(open("audio/timing.json"))["paragraphs"]; W = json.load(open("audio/word_times.json"))["paragraphs"]
keys = [bare(p["tag"].split("|")[0].strip()) for p in T]; a, b = keys.index(sys.argv[1]), keys.index(sys.argv[2]); t0 = T[a]["start"]
print("const WT = " + json.dumps({bare(p["key"]): [[x["w"], round(x["start"] - t0, 3), round(x["end"] - t0, 3)] for x in p["words"]] for p in W if bare(p["key"]) in keys[a:b + 1]}, ensure_ascii=False) + ";")
