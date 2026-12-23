#!/usr/bin/env python3
"""doc_kit/commons_fetch.py: Wikimedia Commons client with the same licence ledger as loc_fetch.py (python3 stdlib only).

  COMMONS_CONTACT=<the owner's contact address> python3 tools/doc_kit/commons_fetch.py search "Appomattox Court House 1865" --n 3 --out DIR
  COMMONS_CONTACT=... python3 tools/doc_kit/commons_fetch.py file "File:Marcus_Reno.jpg" ["File:..." ...] --out DIR     (files chosen by hand)
  COMMONS_CONTACT=... python3 tools/doc_kit/commons_fetch.py verify "File:Marcus_Reno.jpg" [...]                         (licence only, no download)
  python3 tools/doc_kit/commons_fetch.py ledger --out DIR                                                                (rewrite SOURCES.* ; no network)
      --n N   --width 3840 (a standard Commons thumbnail step: 250 330 500 960 1280 1920 3840)   --any-licence   --prefix commons_

IT REFUSES TO RUN without COMMONS_CONTACT in the environment (Wikimedia's User-Agent policy asks for a way to reach the operator; clients
without one are throttled hard: our earlier sessions got HTTP 429 for a whole day). The value is read from the environment at run time and
used in ONE place: the User-Agent header of requests to commons.wikimedia.org and upload.wikimedia.org. It is never printed, logged, cached
or written to the ledger, and a redirect to any other host is not followed. Set it on the command line of the run, not in a file.

For every file the Commons API (prop=imageinfo, extmetadata) gives LicenseShortName, Artist, Credit, UsageTerms, Restrictions: all copied
AS GIVEN into SOURCES.csv, with a verdict:
  public-domain-stated   LicenseShortName is "Public domain", a PD-... tag or CC0
  no-known-restrictions  "No restrictions" / "No known copyright restrictions" (Flickr Commons style)
  check-by-hand          every other licence (CC BY, CC BY-SA, GFDL, ...: attribution and share-alike duties) or anything unclear
By default `search` downloads only public-domain-stated / no-known-restrictions files and lists the rest as skipped (--any-licence takes all).
Manners: one request every 2 s (kept across runs), maxlag=5 on API calls, back off on maxlag and on HTTP 429 (30 s, then 120 s, honouring
Retry-After), then stop and refuse for an hour. Thumbnails at a standard width instead of multi-hundred-MB originals. Nothing downloaded is run.
Exit code: 0 ok, 1 nothing fetched / an item failed, 2 usage or COMMONS_CONTACT missing, 3 blocked (429), 4 the network proxy refused a host."""
import hashlib, json, os, re, sys, time, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _fetch_common import Blocked, Client, ProxyRefused, image_info, load_ledger, one_line, print_ledger, save_ledger, sha256, slug, strip_html

API = "https://commons.wikimedia.org/w/api.php"
HOSTS = {"commons.wikimedia.org", "upload.wikimedia.org"}
MIN_GAP = 2.0
STD_WIDTHS = (250, 330, 500, 960, 1280, 1920, 3840)
META = "LicenseShortName|UsageTerms|LicenseUrl|Artist|Credit|ImageDescription|ObjectName|DateTimeOriginal|DateTime|AttributionRequired|Copyrighted|Restrictions|Permission"

def client():
    contact = os.environ.get("COMMONS_CONTACT", "").strip()
    if not contact:
        print("commons_fetch.py: COMMONS_CONTACT is not set. Wikimedia asks every client for a contact in the User-Agent; set it for this run only:\n"
              "  COMMONS_CONTACT=<contact address> python3 tools/doc_kit/commons_fetch.py ...\n(it is sent only inside the User-Agent to commons.wikimedia.org / upload.wikimedia.org and is never written to a file)")
        sys.exit(2)
    if re.search(r"[\r\n]", contact) or len(contact) > 200: print("COMMONS_CONTACT must be one short line"); sys.exit(2)
    return Client("commons", f"doc-research-client/1.0 ({contact})", MIN_GAP, HOSTS, block_seconds=3600, backoff_429=(30, 120))

def api(C, params, cache=None, refresh=False):
    q = {"action": "query", "format": "json", "formatversion": "2", "maxlag": "5", **params}
    url = API + "?" + urllib.parse.urlencode(q)
    for attempt in range(5):
        d = C.get(url, cache=None)                                  # cached below, only once it is a real answer
        if isinstance(d, dict) and (d.get("error") or {}).get("code") == "maxlag":
            wait = int((getattr(C, "last_headers", {}) or {}).get("retry-after", "5") or 5)
            print(f"  commons: maxlag (servers busy); waiting {wait} s (try {attempt + 1}/5)"); time.sleep(max(wait, 5)); continue
        if isinstance(d, dict) and d.get("error"): raise RuntimeError(f"Commons API error: {d['error'].get('code')}: {one_line(d['error'].get('info'), 160)}")
        if cache: os.makedirs(os.path.dirname(cache), exist_ok=True); json.dump(d, open(cache, "w"))
        return d
    raise RuntimeError("Commons API: still lagged after 5 tries")

def verdict(md):
    g = lambda k: strip_html(str((md.get(k) or {}).get("value", "")))
    lic, terms, restr = g("LicenseShortName"), g("UsageTerms"), g("Restrictions")
    l = lic.lower()
    note = f" (Commons also lists restrictions: {restr})" if restr else ""
    if l in ("public domain", "cc0", "cc0 1.0") or l.startswith(("pd-", "pd ", "cc0")) or l == "pd": return "public-domain-stated", f"LicenseShortName = {lic}{note}"
    if re.search(r"^no (known )?(copyright )?restrictions", l): return "no-known-restrictions", f"LicenseShortName = {lic}{note}"
    if not lic: return "check-by-hand", "no LicenseShortName in the file's metadata"
    return "check-by-hand", f"licensed {lic}: attribution{' and share-alike' if 'sa' in l else ''} duties, not public domain{note}"

def row_from(page, width):
    ii = (page.get("imageinfo") or [{}])[0]; md = ii.get("extmetadata") or {}
    g = lambda k: strip_html(str((md.get(k) or {}).get("value", "")))
    v, basis = verdict(md)
    given = "; ".join(f"{k}: {g(k)}" for k in ("LicenseShortName", "UsageTerms", "LicenseUrl", "Artist", "Credit", "AttributionRequired", "Copyrighted", "Restrictions") if g(k))
    return {"title": page.get("title", ""), "date": one_line(g("DateTimeOriginal") or "", 60), "creator": one_line(g("Artist"), 160),
            "item_url": ii.get("descriptionurl") or "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(page.get("title", "").replace(" ", "_")),
            "rights_as_given": given or "(no licence metadata)", "licence_line": g("LicenseShortName") or "?", "licence_short": g("LicenseShortName"),
            "verdict": v, "verdict_basis": basis, "credit": one_line(g("Credit"), 200), "source": "Wikimedia Commons", "identifier": page.get("title", ""),
            "_url": ii.get("thumburl") or ii.get("url"), "_orig": ii.get("url"), "_mime": ii.get("mime"), "_sha1": ii.get("sha1"),
            "_ow": ii.get("width"), "_oh": ii.get("height"), "description": one_line(g("ImageDescription"), 240)}

def ii_params(width): return {"prop": "imageinfo", "iiprop": "url|size|mime|sha1|extmetadata", "iiurlwidth": str(width), "iiextmetadatafilter": META}

def download(C, row, out, items, a, query):
    key = row["item_url"]
    old = items.get(key)
    if old and old.get("file") and os.path.exists(os.path.join(out, old["file"])) and not a["refresh"]: print(f"  have {old['file']} (no request)"); return True
    raw, ctype = C.get(row["_url"], want="bytes", max_bytes=a["max_bytes"])
    kind, w, h = image_info(raw)
    if kind not in ("jpeg", "png", "gif"): print(f"  SKIP {row['title']}: the download is not a JPEG/PNG/GIF (type {ctype!r})"); return False
    fn = f"{a['prefix']}{slug(re.sub(r'^File:', '', re.sub(r'[.][A-Za-z0-9]{2,5}$', '', row['title'])), 60)}.{'jpg' if kind == 'jpeg' else kind}"
    tmp = os.path.join(out, "." + fn + ".part"); open(tmp, "wb").write(raw); os.replace(tmp, os.path.join(out, fn))
    rec = {k: v for k, v in row.items() if not k.startswith("_")}
    rec.update({"file": fn, "image_url": row["_url"], "width": w, "height": h, "bytes": len(raw), "sha256": sha256(raw), "original_size": f"{row['_ow']}x{row['_oh']}",
                "original_sha1": row["_sha1"], "fetched_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "query": query})
    items[key] = rec
    print(f"  saved {fn}  {w}x{h}  {len(raw) / 1e6:.2f} MB  [{rec['verdict']}: {rec['licence_short'] or '?'}]")
    return True

def main(argv):
    if not argv or argv[0] in ("-h", "--help"): print(__doc__); return 0
    cmd, rest = argv[0], argv[1:]
    a = {"n": 3, "out": None, "width": 3840, "prefix": "commons_", "refresh": False, "any_licence": False, "max_bytes": 60 * 1024 * 1024}
    pos, i = [], 0
    while i < len(rest):
        k = rest[i]; kk = k[2:].replace("-", "_") if k.startswith("--") else None
        if kk in ("refresh", "any_licence"): a[kk] = True; i += 1
        elif kk in a: a[kk] = type(a[kk])(rest[i + 1]) if a[kk] is not None else rest[i + 1]; i += 2
        else: pos.append(k); i += 1
    out = a["out"]
    if cmd == "ledger":
        rows = save_ledger(out, load_ledger(out), "Wikimedia Commons archive images"); print_ledger(rows); return 0
    if a["width"] not in STD_WIDTHS: print(f"--width must be a standard Commons step: {STD_WIDTHS}"); return 2
    if cmd in ("search", "file") and not out: print("--out DIR is required"); return 2
    C = client()
    try:
        if cmd == "verify":
            d = api(C, {"titles": "|".join(pos), **ii_params(a["width"])})
            for p in d.get("query", {}).get("pages", []):
                if p.get("missing") or not p.get("imageinfo"): print(f"  {p.get('title')}: NOT FOUND on Commons"); continue
                r = row_from(p, a["width"]); print(f"  {r['title']}\n      {r['verdict']} ({r['verdict_basis']})\n      {r['rights_as_given']}\n      {r['item_url']}")
            return 0
        os.makedirs(out, exist_ok=True); items = load_ledger(out); ok = bad = 0; skipped = []
        cache_dir = os.path.join(out, ".cache")
        if cmd == "search":
            q = pos[0]
            ck = os.path.join(cache_dir, "search_" + hashlib.sha1(f"{q}|{a['width']}".encode()).hexdigest()[:16] + ".json")
            if os.path.exists(ck) and not a["refresh"]: d = json.load(open(ck))
            else: d = api(C, {"generator": "search", "gsrsearch": q + " filetype:bitmap", "gsrnamespace": "6", "gsrlimit": str(max(10, min(50, a["n"] * 5))), **ii_params(a["width"])}, cache=ck)
            pages = sorted(d.get("query", {}).get("pages", []), key=lambda p: p.get("index", 0))
            print(f"commons search \"{q}\": {len(pages)} files on the first page; taking {a['n']}" + ("" if a["any_licence"] else " (public domain / no known restrictions only)"))
            for p in pages:
                if ok >= a["n"]: break
                if not p.get("imageinfo"): continue
                r = row_from(p, a["width"])
                if not a["any_licence"] and r["verdict"] == "check-by-hand": skipped.append(f"{r['title']} [{r['licence_short'] or '?'}]"); continue
                try: got = download(C, r, out, items, a, q)
                except (Blocked, ProxyRefused): raise
                except Exception as e: print(f"  FAILED {r['title']}: {type(e).__name__}: {e}"); got = False
                ok += bool(got); bad += (not got); save_ledger(out, items, "Wikimedia Commons archive images")
            if skipped: print(f"  skipped (licence needs a hand check; --any-licence takes them): " + "; ".join(skipped[:8]) + (" ..." if len(skipped) > 8 else ""))
        elif cmd == "file":
            d = api(C, {"titles": "|".join(t if t.startswith("File:") else "File:" + t for t in pos), **ii_params(a["width"])})
            for p in d.get("query", {}).get("pages", []):
                if p.get("missing") or not p.get("imageinfo"): print(f"  {p.get('title')}: NOT FOUND on Commons"); bad += 1; continue
                r = row_from(p, a["width"])
                try: got = download(C, r, out, items, a, "(chosen by hand)")
                except (Blocked, ProxyRefused): raise
                except Exception as e: print(f"  FAILED {r['title']}: {type(e).__name__}: {e}"); got = False
                ok += bool(got); bad += (not got); save_ledger(out, items, "Wikimedia Commons archive images")
        else: print(__doc__); return 2
        rows = save_ledger(out, items, "Wikimedia Commons archive images")
        print(f"{ok} item(s) ready, {bad} failed, {C.requests} request(s) sent this run; ledger: {out}/SOURCES.md + SOURCES.csv ({len(rows)} lines)")
        return 0 if ok and not bad else 1
    except Blocked as e: print(str(e)); return 3
    except ProxyRefused as e: print(f"NETWORK: {e} (not worked around; report this host)"); return 4

if __name__ == "__main__": sys.exit(main(sys.argv[1:]))
