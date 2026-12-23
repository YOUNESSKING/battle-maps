#!/usr/bin/env python3
"""Offline checks of the two archive clients (no network at all; python3 stdlib + ffmpeg for one tiny test JPEG).
  python3 tools/doc_kit/tests/test_fetch_offline.py WORK_DIR [LOC_NEWSPAPER_SEARCH.json]
1. commons_fetch.py end to end against a SYNTHETIC API reply (made up here in the documented imageinfo/extmetadata shape, three licences):
   the request goes only to the two Wikimedia hosts, the contact travels only in the User-Agent, nothing with the contact is written, only
   the public-domain file is downloaded by default, the ledger is written.
2. loc_fetch.py: the verdict rules on real LoC rights sentences; optional: a saved real newspaper search reply -> the IIIF address of page 1."""
import io, json, os, subprocess, sys
KIT = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); sys.path.insert(0, KIT)
WORK = sys.argv[1]; os.makedirs(WORK, exist_ok=True)
os.environ["DOC_KIT_STATE_DIR"] = os.path.join(WORK, "state"); os.environ["COMMONS_CONTACT"] = "offline-test@example.invalid"
import commons_fetch as CF, loc_fetch as LF

jpg = os.path.join(WORK, "tiny.jpg")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "testsrc=size=320x200:rate=1", "-frames:v", "1", jpg], check=True)
def page(i, title, lic, artist, extra=None):
    md = {"LicenseShortName": {"value": lic}, "Artist": {"value": f"<a href='x'>{artist}</a>"}, "Credit": {"value": "Library of Congress"}, "UsageTerms": {"value": lic},
          "DateTimeOriginal": {"value": "1865"}, **(extra or {})}
    return {"pageid": i, "index": i, "title": title, "imageinfo": [{"url": f"https://upload.wikimedia.org/wikipedia/commons/x/{i}.jpg", "thumburl": f"https://upload.wikimedia.org/wikipedia/commons/thumb/x/{i}.jpg/3840px-{i}.jpg",
            "descriptionurl": "https://commons.wikimedia.org/wiki/" + title.replace(" ", "_"), "width": 6000, "height": 4000, "mime": "image/jpeg", "sha1": "0" * 40, "extmetadata": md}]}
REPLY = {"query": {"pages": [page(1, "File:Synthetic test one.jpg", "Public domain", "Test Photographer"),
                             page(2, "File:Synthetic test two.jpg", "CC BY-SA 4.0", "Someone", {"AttributionRequired": {"value": "true"}}),
                             page(3, "File:Synthetic test three.jpg", "No restrictions", "A studio", {"Restrictions": {"value": "personality"}})]}}
seen = []
class Resp(io.BytesIO):
    def __init__(self, b, ct): super().__init__(b); self.headers = {"Content-Type": ct}
    def __enter__(self): return self
    def __exit__(self, *a): return False
class Opener:
    def open(self, req, timeout=None):
        seen.append((req.full_url, dict(req.header_items())))
        return Resp(json.dumps(REPLY).encode(), "application/json") if "api.php" in req.full_url else Resp(open(jpg, "rb").read(), "image/jpeg")
real_client = CF.client
def fake_client():
    C = real_client(); C.gap = 0.0; C.opener = Opener(); return C
CF.client = fake_client
out = os.path.join(WORK, "commons_sim")
rc = CF.main(["search", "synthetic query", "--n", "3", "--out", out])
hosts = sorted({u.split("/")[2] for u, _ in seen})
contact_places = sorted({k for _, h in seen for k, v in h.items() if "example.invalid" in v})
in_urls = any("example.invalid" in u for u, _ in seen)
leaks = []
for dp, _, fn in os.walk(WORK):
    for f in fn:
        if b"example.invalid" in open(os.path.join(dp, f), "rb").read(): leaks.append(os.path.join(dp, f))
rows = json.load(open(os.path.join(out, "sources.json")))
print(f"commons offline: exit {rc}; requests {len(seen)} to hosts {hosts}; contact only in header(s) {contact_places}; in a URL: {in_urls}; files holding the contact: {leaks}")
print("  downloaded:", sorted((r["file"], r["verdict"], r["licence_short"]) for r in rows.values()))
assert hosts == ["commons.wikimedia.org", "upload.wikimedia.org"] and contact_places == ["User-agent"] and not in_urls and not leaks
assert sorted(r["verdict"] for r in rows.values()) == ["no-known-restrictions", "public-domain-stated"], "the CC BY-SA file must be skipped by default"
print(open(os.path.join(out, "SOURCES.md")).read().split("\n\n")[-1].strip())
print("commons verify (licence only):"); assert CF.main(["verify", "File:Synthetic test two.jpg"]) == 0
out2 = os.path.join(WORK, "commons_sim_file")
assert CF.main(["file", "Synthetic test two.jpg", "--out", out2]) == 0            # a file chosen by hand is fetched whatever its licence...
r2 = list(json.load(open(os.path.join(out2, "sources.json"))).values())
assert any(r["verdict"] == "check-by-hand" and "CC BY-SA" in r["verdict_basis"] for r in r2)   # ...and the ledger says check-by-hand

CASES = [("No known restrictions on publication.", "", "no-known-restrictions"), ("Publication may be restricted. For information see \"Farm Security Administration...\"", "", "check-by-hand"),
         ("Rights status not evaluated. For general information see \"Copyright and Other Restrictions...\"", "", "check-by-hand"), ("", "", "check-by-hand"),
         ("", "The Library of Congress believes that the newspapers in Chronicling America are in the public domain or have no known copyright restrictions. Newspapers published in the United States more than 95 years ago are in the public domain in their entirety.", "public-domain-stated")]
for adv, txt, want in CASES:
    got = LF.verdict(adv, txt, False, 1865, 2026)[0]; assert got == want, (adv, txt, got)
print(f"loc verdict rules: {len(CASES)} cases ok")
if len(sys.argv) > 2:
    d = json.load(open(sys.argv[2])); r = d["results"][0]
    print("loc newspaper search reply (saved, real):", r["id"], "->", LF.iiif_base(r["image_url"][0]), "| item JSON address:", LF.with_fo(r["id"]))
print("OFFLINE CHECKS PASSED")
