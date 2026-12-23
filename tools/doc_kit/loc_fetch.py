#!/usr/bin/env python3
"""doc_kit/loc_fetch.py: Library of Congress archive client with a licence ledger (python3 stdlib only; no key needed).

  python3 tools/doc_kit/loc_fetch.py search "Appomattox Court House 1865" --kind photos --n 5 --out /tmp/doc_kit_dl/appomattox
  python3 tools/doc_kit/loc_fetch.py search "Lee surrender" --kind newspapers --dates 1865/1865 --n 2 --out DIR      (Chronicling America pages)
  python3 tools/doc_kit/loc_fetch.py search "Appomattox" --kind maps --n 1 --out DIR
  python3 tools/doc_kit/loc_fetch.py item https://www.loc.gov/item/2014646191/ [more URLs or ids] --out DIR             (items you chose by hand)
  python3 tools/doc_kit/loc_fetch.py list "QUERY" --kind photos --n 20                                                 (search only, download nothing)
  python3 tools/doc_kit/loc_fetch.py ledger --out DIR                                                                  (rewrite SOURCES.* from sources.json)
      --kind photos|maps|newspapers|all   --n N   --dates YYYY/YYYY   --max-px 4000 (long side of the saved JPEG)   --prefix loc_   --refresh

What it does for every item: reads the item's JSON, picks the best image (the largest JPEG the item lists; if that is under --max-px and the
item has a master scan, a JPEG of up to --max-px from LoC's IIIF image service, never upscaled), saves it as OUT/loc_<id>_<title>.jpg and
records title, date, creator, item URL, the rights text AS GIVEN ("rights_advisory" and the item's rights statement) and a VERDICT:
  public-domain-stated   the rights text itself says public domain (for Chronicling America: its own 95-year rule and the page's date)
  no-known-restrictions  "No known restrictions on publication" and the like: LoC's statement, not a licence grant
  check-by-hand          anything else (restricted, rights not evaluated, no rights text): open the item page before use
Output: OUT/*.jpg, OUT/SOURCES.csv, OUT/SOURCES.md (the littlebighorn/assets/media/SOURCES.md line format), OUT/sources.json (state),
OUT/.cache/ (every JSON reply). Resumable: an item that is already in sources.json with its file on disk costs no request.

Manners (LoC limits; a block lasts an hour): ONE request at a time, at least 6.5 s apart (LOC_MIN_GAP=12 for more; kept across runs in ~/.cache/doc_kit/), stop at
once on HTTP 429 or on a non-JSON reply and refuse to send anything until the block has passed, cache every reply. User-Agent is generic
("doc-research-client/1.0"): no project, channel or personal detail is sent. Hosts used: www.loc.gov, tile.loc.gov. Nothing downloaded is run.
Exit code: 0 ok, 1 nothing fetched / an item failed, 3 blocked (429 / non-JSON), 4 the network proxy refused a host."""
import datetime, hashlib, json, os, re, sys, time, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _fetch_common import Blocked, Client, ProxyRefused, image_info, load_ledger, one_line, print_ledger, save_ledger, sha256, slug, strip_html

UA = "doc-research-client/1.0"
MIN_GAP = max(6.5, float(os.environ.get("LOC_MIN_GAP", "6.5")))      # seconds between requests; LOC_MIN_GAP=12 slows it down, never under 6.5
HOSTS = {"www.loc.gov", "tile.loc.gov"}
KINDS = {"photos": "https://www.loc.gov/photos/", "maps": "https://www.loc.gov/maps/", "all": "https://www.loc.gov/search/",
         "newspapers": "https://www.loc.gov/collections/chronicling-america/"}

def https(u): return re.sub(r"^http://", "https://", u or "")

def with_fo(u):
    p = urllib.parse.urlsplit(https(u)); q = [kv for kv in urllib.parse.parse_qsl(p.query) if kv[0] not in ("fo", "q")] + [("fo", "json")]
    return urllib.parse.urlunsplit((p.scheme, p.netloc, p.path, urllib.parse.urlencode(q), ""))

def verdict(advisory, rights_text, access_restricted, year, now_year):
    """-> (verdict, basis). Only the item's own words decide; the long P&P boilerplate is ignored when a rights advisory exists."""
    if access_restricted: return "check-by-hand", "access_restricted is true"
    a = (advisory or "").lower()
    if a:
        if re.search(r"may be restricted|restricted\.|permission|not evaluated|rights status|copyright (held|claim|by)|\u00a9", a) and "no known restrictions" not in a:
            return "check-by-hand", "rights advisory is not a clearance"
        if "public domain" in a and not re.search(r"not in the public domain|may |believ|unless|possibly", a): return "public-domain-stated", "rights advisory says public domain"
        if re.search(r"no known (copyright )?restrictions", a): return "no-known-restrictions", "rights advisory"
        return "check-by-hand", "rights advisory not recognised"
    t = (rights_text or "").lower()
    if not t: return "check-by-hand", "no rights text in the item record"
    m = re.search(r"more than (\d+) years ago are in the public domain", t)
    if m and year and year < now_year - int(m.group(1)): return "public-domain-stated", f"rights text: published in the US more than {m.group(1)} years ago = public domain; this item is dated {year}"
    if "public domain" in t and not re.search(r"not in the public domain|believes|may be|or have no known|unless|possibly", t): return "public-domain-stated", "rights text says public domain"
    if re.search(r"no known (copyright )?restrictions|not aware of any u\.s\. copyright protection", t): return "no-known-restrictions", "rights text"
    return "check-by-hand", "rights text not recognised"

def iiif_base(url):
    """A LoC storage or IIIF URL -> the IIIF image-service base, or None."""
    u = https(url).split("#")[0]
    m = re.match(r"(https://tile\.loc\.gov/image-services/iiif/[^/]+)/", u)
    if m: return m.group(1)
    m = re.match(r"https://tile\.loc\.gov/storage-services/((?:master|service)/.+)\.(?:tif|tiff|jp2)$", u, flags=re.I)
    return "https://tile.loc.gov/image-services/iiif/" + m.group(1).replace("/", ":") if m else None

def pick_image(C, doc, result, max_px, cache_dir, sp=1):
    """-> (download_url, how). Largest listed JPEG, or an IIIF JPEG from the master when the listed JPEGs are small."""
    files = []
    res = doc.get("resources") or []
    if res and isinstance(res[0], dict):
        groups = res[0].get("files") or []
        if groups:
            g = groups[min(len(groups), max(1, sp)) - 1] if isinstance(groups[0], list) else groups
            files = [f for f in g if isinstance(f, dict) and f.get("url")]
    jpgs = sorted((f for f in files if (f.get("mimetype") or "").lower() in ("image/jpeg", "image/jpg") and "iiif" not in f["url"]), key=lambda f: (f.get("width") or 0) * (f.get("height") or 0))
    best_jpg = jpgs[-1] if jpgs else None
    long_side = max(best_jpg.get("width") or 0, best_jpg.get("height") or 0) if best_jpg else 0
    if long_side >= max_px * 0.6: return https(best_jpg["url"]), f"largest listed JPEG ({best_jpg.get('width')}x{best_jpg.get('height')})"
    cands = [f["url"] for f in files if re.search(r"\.(tif|tiff|jp2)$", f["url"], re.I) or "image-services/iiif" in f["url"]]
    cands += [u for u in (result.get("image_url") or []) + ((doc.get("item") or {}).get("image_url") or []) if "image-services/iiif" in u]
    for c in cands:
        base = iiif_base(c)
        if not base: continue
        try: info = C.get(base + "/info.json", cache=os.path.join(cache_dir, "iiif_" + hashlib.sha1(base.encode()).hexdigest()[:16] + ".json"))
        except Blocked: raise
        except Exception as e: print(f"      IIIF info failed ({e}); trying the next source"); continue
        w, h = int(info.get("width", 0)), int(info.get("height", 0))
        if max(w, h) <= long_side: break
        size = f"!{max_px},{max_px}" if max(w, h) > max_px else "full"
        return f"{base}/full/{size}/0/default.jpg", f"IIIF JPEG from the {w}x{h} scan (long side capped at {max_px})"
    if best_jpg: return https(best_jpg["url"]), f"largest listed JPEG ({best_jpg.get('width')}x{best_jpg.get('height')}; no larger scan service found)"
    imgs = [u.split("#")[0] for u in (result.get("image_url") or []) if re.search(r"\.jpe?g", u)]
    return (https(imgs[-1]), "largest thumbnail in the search result") if imgs else (None, "no image found")

def describe(doc, result, key, now_year):
    """The ledger fields that come from the item record alone (no download): title, date, creator, rights as given, verdict."""
    it = doc.get("item") or {}
    sp = int(dict(urllib.parse.parse_qsl(urllib.parse.urlsplit(key).query)).get("sp", 1))
    title = it.get("title") or (result or {}).get("title") or ""
    page = (doc.get("pagination") or {}).get("current") or sp
    if "/resource/" in key and not re.match(r"image \d+ of", title, re.I): title = f"Image {page} of {title}"
    sort_date = str(it.get("date") or (result or {}).get("date") or "")
    ym = re.match(r"(\d{4})", sort_date); year = int(ym.group(1)) if ym else None
    made = it.get("created_published_date") or it.get("created_published") or ""
    made = "; ".join(made) if isinstance(made, list) else made
    # LoC's "date" is a sort key ("1865-01-01" for "photographed 1865"): show the catalogue's own words, or the bare year, never a made-up day
    date = one_line(made, 80) if made else (sort_date[:4] if re.fullmatch(r"\d{4}-01-01", sort_date) else sort_date)
    creators = it.get("contributor_names") or it.get("contributors") or (result or {}).get("contributor") or []
    creators = [c if isinstance(c, str) else next(iter(c)) for c in creators]
    advisory = it.get("rights_advisory") or ""
    advisory = "; ".join(advisory) if isinstance(advisory, list) else advisory
    rights = it.get("rights") or ""
    rights = strip_html(" ".join(rights) if isinstance(rights, list) else rights)
    v, basis = verdict(advisory, rights, it.get("access_restricted") or doc.get("access_restricted"), year, now_year)
    given = "; ".join(x for x in (f"rights_advisory: {advisory}" if advisory else "", f"rights: {rights}" if rights else "") if x) or "(no rights text in the record)"
    repo = it.get("repository") or ""
    repo = "; ".join(repo) if isinstance(repo, list) else repo
    ident = (re.search(r"/item/([^/]+)/", key) or re.search(r"/resource/([^/?]+)", key)).group(1) if re.search(r"/(item|resource)/", key) else slug(key)
    return {"title": one_line(title), "date": date, "creator": "; ".join(creators), "item_url": key, "rights_as_given": given,
            "licence_line": "LoC: " + (advisory or one_line(rights, 140) or "?"), "verdict": v, "verdict_basis": basis, "licence_short": advisory or "",
            "credit": "Library of Congress" + (", " + one_line(repo, 80) if repo else ""), "source": "Library of Congress (loc.gov)",
            "identifier": one_line(str(it.get("reproduction_number") or it.get("call_number") or it.get("library_of_congress_control_number") or ident), 120)}, sp, ident

def fetch_item(C, item_url, out, items, a, result=None, query=""):
    item_url = https(item_url)
    if not item_url.startswith("https://www.loc.gov/"): item_url = f"https://www.loc.gov/item/{item_url.strip('/')}/"
    key = item_url.split("&q=")[0]
    cache_dir = os.path.join(out, ".cache")
    item_cache = os.path.join(cache_dir, "item_" + hashlib.sha1(key.encode()).hexdigest()[:16] + ".json")
    now_year = datetime.datetime.now(datetime.timezone.utc).year
    old = items.get(key)
    if old and old.get("file") and os.path.exists(os.path.join(out, old["file"])) and not a["refresh"]:
        if os.path.exists(item_cache): old.update(describe(json.load(open(item_cache)), result, key, now_year)[0])   # re-read the cached record: no request
        print(f"  have {old['file']} (no request)"); return True
    doc = C.get(with_fo(key), cache=item_cache, refresh=a["refresh"])
    meta, sp, ident = describe(doc, result, key, now_year)
    url, how = pick_image(C, doc, result or {}, a["max_px"], cache_dir, sp)
    if not url: print(f"  SKIP {key}: {how}"); items[key] = {"item_url": key, "title": meta["title"], "error": how}; return False
    raw, ctype = C.get(url, want="bytes", max_bytes=a["max_bytes"])
    kind, w, h = image_info(raw)
    if kind not in ("jpeg", "png", "gif", "tiff"): print(f"  SKIP {key}: the download is not an image (type {ctype!r}, first bytes {raw[:12]!r})"); items[key] = {"item_url": key, "title": meta["title"], "error": "not an image"}; return False
    extra = ""
    if "/resource/" in key: m = re.search(r"/resource/[^/]+/([\d-]+)/", key); extra = (m.group(1) + "_" if m else "") + f"p{sp}_"
    fn = f"{a['prefix']}{ident}_{extra}{slug(re.sub(r'^image \d+ of ', '', meta['title'], flags=re.I), 44)}.{'jpg' if kind == 'jpeg' else kind}"
    tmp = os.path.join(out, "." + fn + ".part"); open(tmp, "wb").write(raw); os.replace(tmp, os.path.join(out, fn))
    items[key] = {"file": fn, **meta, "image_url": url, "image_how": how, "width": w, "height": h, "bytes": len(raw), "sha256": sha256(raw),
                  "fetched_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "query": query}
    print(f"  saved {fn}  {w}x{h}  {len(raw) / 1e6:.2f} MB  [{meta['verdict']}]  ({how})")
    return True

def search(C, query, kind, n, dates, cache_dir, refresh=False, page_size=None):
    q = {"q": query, "fo": "json", "c": str(page_size or max(10, min(50, n * 3))), "at": "results,pagination"}
    if kind == "newspapers": q["dl"] = "page"
    if kind == "all": q["fa"] = "online-format:image"
    if dates: q["dates"] = dates
    url = KINDS[kind] + "?" + urllib.parse.urlencode(q)
    d = C.get(url, cache=os.path.join(cache_dir, "search_" + hashlib.sha1(url.encode()).hexdigest()[:16] + ".json"), refresh=refresh)
    res = [r for r in d.get("results", []) if isinstance(r, dict) and r.get("id") and (r.get("image_url") or "/resource/" in r["id"])
           and re.search(r"/(item|resource)/", r["id"]) and not r.get("access_restricted")]
    return res, (d.get("pagination") or {}).get("of")

def main(argv):
    if not argv or argv[0] in ("-h", "--help"): print(__doc__); return 0
    cmd, rest = argv[0], argv[1:]
    a = {"kind": "photos", "n": 5, "out": None, "dates": None, "max_px": 4000, "prefix": "loc_", "refresh": False, "max_bytes": 80 * 1024 * 1024}
    pos, i = [], 0
    while i < len(rest):
        k = rest[i]
        if k == "--refresh": a["refresh"] = True; i += 1
        elif k.startswith("--") and k[2:].replace("-", "_") in a: kk = k[2:].replace("-", "_"); a[kk] = type(a[kk])(rest[i + 1]) if a[kk] is not None and not isinstance(a[kk], bool) else rest[i + 1]; i += 2
        else: pos.append(k); i += 1
    if a["kind"] not in KINDS: print(f"--kind must be one of {sorted(KINDS)}"); return 2
    C = Client("loc", UA, MIN_GAP, HOSTS)
    out = a["out"]
    if cmd == "ledger":
        rows = save_ledger(out, load_ledger(out), "Library of Congress archive images"); print_ledger(rows); return 0
    if cmd != "list" and not out: print("--out DIR is required"); return 2
    try:
        if cmd == "list":
            res, total = search(C, pos[0], a["kind"], a["n"], a["dates"], os.path.join(out or os.path.expanduser("~/.cache/doc_kit/loc_list"), ".cache"), a["refresh"], page_size=max(10, a["n"]))
            print(f"{total} hits; first {min(a['n'], len(res))} with an image:")
            for r in res[: a["n"]]: print(f"  {https(r['id'])} | {one_line(r.get('title'), 90)} | {r.get('date')} | {', '.join((r.get('contributor') or [])[:2])}")
            return 0
        os.makedirs(out, exist_ok=True); items = load_ledger(out); ok = 0; bad = 0
        if cmd == "search":
            res, total = search(C, pos[0], a["kind"], a["n"], a["dates"], os.path.join(out, ".cache"), a["refresh"])
            print(f"{a['kind']} search \"{pos[0]}\": {total} hits, {len(res)} usable on the first page; taking {a['n']}")
            for r in res:
                if ok >= a["n"]: break
                try: got = fetch_item(C, r["id"], out, items, a, r, pos[0])
                except (Blocked, ProxyRefused): raise
                except Exception as e: print(f"  FAILED {r['id']}: {type(e).__name__}: {e}"); got = False
                ok += bool(got); bad += (not got)
                save_ledger(out, items, "Library of Congress archive images")          # after every item: a killed run loses nothing
        elif cmd == "item":
            for u in pos:
                try: got = fetch_item(C, u, out, items, a, None, "(chosen by hand)")
                except (Blocked, ProxyRefused): raise
                except Exception as e: print(f"  FAILED {u}: {type(e).__name__}: {e}"); got = False
                ok += bool(got); bad += (not got)
                save_ledger(out, items, "Library of Congress archive images")
        else: print(__doc__); return 2
        rows = save_ledger(out, items, "Library of Congress archive images")
        print(f"{ok} item(s) ready, {bad} failed, {C.requests} request(s) sent this run; ledger: {out}/SOURCES.md + SOURCES.csv ({len(rows)} lines)")
        return 0 if ok and not bad else 1
    except Blocked as e: print(str(e)); return 3
    except ProxyRefused as e: print(f"NETWORK: {e} (not worked around; report this host)"); return 4

if __name__ == "__main__": sys.exit(main(sys.argv[1:]))
