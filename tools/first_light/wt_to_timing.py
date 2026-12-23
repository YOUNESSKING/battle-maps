#!/usr/bin/env python3
"""Own script: our tools/doc_kit/word_times.json -> the kit's timing.json ([{"w","t0","t1"}], seconds from the start of the clip).
usage: python3 -I wt_to_timing.py WORD_TIMES.json OUT_timing.json [FIRST_PARA_KEY LAST_PARA_KEY]   (times are shifted so the first word's paragraph starts at 0)"""
import json, sys
W = json.load(open(sys.argv[1])); paras = W['paragraphs']
if len(sys.argv) > 4:
    keys = [p['key'] for p in paras]; paras = paras[keys.index(sys.argv[3]):keys.index(sys.argv[4]) + 1]
t_off = paras[0]['start']
out = [{'w': w['w'], 't0': round(max(0.0, w['start'] - t_off), 3), 't1': round(max(0.0, w['end'] - t_off), 3)} for p in paras for w in p['words']]
for a, b in zip(out, out[1:]):
    if b['t0'] < a['t0']: b['t0'] = a['t0']
    if b['t1'] < b['t0']: b['t1'] = b['t0']
json.dump(out, open(sys.argv[2], 'w'), indent=1)
print(len(out), 'words;', 'clip offset %.3f s;' % t_off, 'last word ends %.3f s' % out[-1]['t1'])
