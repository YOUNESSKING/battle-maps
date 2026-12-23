#!/usr/bin/env python3
"""Own script: ONE request to the Library of Congress image service for one IIIF crop, with a generic User-Agent.
usage: python3 -I fetch_loc_crop.py URL OUT_DIR OUT_NAME EXPECT_W EXPECT_H
Manners: host must be tile.loc.gov; refuses to run sooner than 20 minutes after the last HTTP 429 recorded by our LoC client
(~/.cache/doc_kit/loc_throttle.json); never retries; on HTTP 429 it records a one-hour block in that same file and stops.
Nothing project-related or personal is sent. Writes OUT_DIR/OUT_NAME and OUT_DIR/fetch.json (url, time, bytes, sha256)."""
import sys, os, json, time, hashlib, struct, urllib.request, urllib.error, urllib.parse
url, out_dir, name, ew, eh = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
assert urllib.parse.urlsplit(url).hostname == 'tile.loc.gov' and url.startswith('https://'), 'tile.loc.gov over https only'
state_path = os.path.expanduser('~/.cache/doc_kit/loc_throttle.json')
st = json.load(open(state_path)) if os.path.exists(state_path) else {}
last_429 = float(st.get('blocked_until', 0)) - 3600
if time.time() < last_429 + 20 * 60:
    sys.exit('too soon: the last HTTP 429 was at %s; one retry is allowed 20 minutes later' % time.strftime('%H:%M:%SZ', time.gmtime(last_429)))
os.makedirs(out_dir, exist_ok=True)
assert not os.listdir(out_dir), 'OUT_DIR must be new and empty'
req = urllib.request.Request(url, headers={'User-Agent': 'doc-research-client/1.0', 'Accept': 'image/jpeg'})
try:
    with urllib.request.urlopen(req, timeout=300) as r:
        status = r.status; raw = r.read(120 * 1024 * 1024); ctype = r.headers.get('Content-Type', '')
except urllib.error.HTTPError as e:
    if e.code == 429:
        st.update({'blocked_until': time.time() + 3600, 'blocked_why': 'HTTP 429 from tile.loc.gov'}); json.dump(st, open(state_path, 'w'))
        sys.exit('HTTP 429 from tile.loc.gov: stopped, one-hour block recorded, nothing saved')
    sys.exit('HTTP %s from tile.loc.gov: nothing saved' % e.code)
st['next_slot'] = time.time() + 6.5; json.dump(st, open(state_path, 'w'))
if raw[:3] != b'\xff\xd8\xff': sys.exit('the reply is not a JPEG (type %r, %d bytes): nothing saved' % (ctype, len(raw)))
def jpeg_size(b):
    i = 2
    while i < len(b):
        if b[i] != 0xFF: i += 1; continue
        m = b[i + 1]
        if m in (0xC0, 0xC1, 0xC2): h, w = struct.unpack('>HH', b[i + 5:i + 9]); return w, h
        i += 2 + struct.unpack('>H', b[i + 2:i + 4])[0]
    return None
size = jpeg_size(raw)
open(os.path.join(out_dir, name), 'wb').write(raw)
info = {'url': url, 'fetched_utc': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()), 'http_status': status, 'content_type': ctype, 'bytes': len(raw),
        'sha256': hashlib.sha256(raw).hexdigest(), 'size': size, 'user_agent': 'doc-research-client/1.0', 'requests_sent': 1}
json.dump(info, open(os.path.join(out_dir, 'fetch.json'), 'w'), indent=1)
print(json.dumps(info))
if size != (ew, eh): sys.exit('WARNING the image is %s, expected %sx%s' % (size, ew, eh))
