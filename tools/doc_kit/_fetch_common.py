"""Shared pieces of the doc_kit archive clients (loc_fetch.py, commons_fetch.py). Python stdlib only.
A polite HTTP client (one request at a time, a minimum gap kept ACROSS runs, stop on 429, response cache), the licence ledger writers
(SOURCES.csv + SOURCES.md in the style of littlebighorn/assets/media/SOURCES.md) and small helpers. Everything downloaded is DATA: it is
saved, hashed and measured, never executed."""
import csv, fcntl, hashlib, html, json, os, re, struct, sys, time, urllib.error, urllib.parse, urllib.request

STATE_DIR = os.path.expanduser(os.environ.get("DOC_KIT_STATE_DIR", "~/.cache/doc_kit"))

class Blocked(Exception):
    """The service told us to stop (HTTP 429 / a non-JSON reply where JSON was due / a block still running from an earlier run)."""

class ProxyRefused(Exception):
    """The session's network proxy refused the host. Reported, never worked around."""

class _SameHostsRedirect(urllib.request.HTTPRedirectHandler):
    """Follow a redirect only to a host on the client's own list: our headers (the User-Agent) never travel to another host."""
    def __init__(self, hosts): self.hosts = hosts
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        host = urllib.parse.urlsplit(newurl).hostname or ""
        if host not in self.hosts: raise urllib.error.HTTPError(req.full_url, code, f"redirect to a host that is not on the list ({host}); not followed", headers, fp)
        return super().redirect_request(req, fp, code, msg, headers, newurl)

class Client:
    def __init__(self, name, user_agent, min_gap, allowed_hosts, block_seconds=3600, backoff_429=(), log=print):
        """backoff_429 = seconds to wait before each retry of a 429 (empty: stop at the first 429). After the last retry the client blocks itself."""
        self.name, self.ua, self.gap, self.hosts, self.block_s, self.log = name, user_agent, float(min_gap), set(allowed_hosts), block_seconds, log
        self.backoff = tuple(backoff_429)
        os.makedirs(STATE_DIR, exist_ok=True)
        self.state_path = os.path.join(STATE_DIR, f"{name}_throttle.json")       # times only; the User-Agent is never written anywhere
        self.requests = 0
        self.opener = urllib.request.build_opener(_SameHostsRedirect(self.hosts))

    # ---- throttle state shared by every run on this machine (a file lock keeps two runs from interleaving)
    def _state(self, update=None):
        with open(self.state_path, "a+") as f:
            fcntl.flock(f, fcntl.LOCK_EX); f.seek(0); txt = f.read()
            st = json.loads(txt) if txt.strip() else {}
            if update is not None:
                st.update(update); f.seek(0); f.truncate(); f.write(json.dumps(st))
            return st

    def blocked_until(self): return float(self._state().get("blocked_until", 0))

    def _wait_turn(self):
        if time.time() < self.blocked_until():
            raise Blocked(f"{self.name}: blocked until {time.strftime('%Y-%m-%d %H:%M:%SZ', time.gmtime(self.blocked_until()))} (set after a 429); not sending anything")
        with open(self.state_path, "a+") as f:               # reserve the next slot under the lock, then sleep outside it
            fcntl.flock(f, fcntl.LOCK_EX); f.seek(0); txt = f.read(); st = json.loads(txt) if txt.strip() else {}
            slot = max(time.time(), float(st.get("next_slot", 0)))
            st["next_slot"] = slot + self.gap; f.seek(0); f.truncate(); f.write(json.dumps(st))
        d = slot - time.time()
        if d > 0: time.sleep(d)

    def _block(self, why, seconds=None):
        until = time.time() + (seconds or self.block_s)
        self._state({"blocked_until": until, "blocked_why": why})
        raise Blocked(f"{self.name}: STOP: {why}. No more requests until {time.strftime('%Y-%m-%d %H:%M:%SZ', time.gmtime(until))}.")

    def get(self, url, want="json", cache=None, refresh=False, max_bytes=None, extra_headers=None):
        """want = "json" (returns the parsed object) or "bytes" (returns (bytes, content_type)). cache = file path for the raw reply."""
        host = urllib.parse.urlsplit(url).hostname or ""
        if host not in self.hosts: raise ValueError(f"{self.name}: host {host} is not on this client's list {sorted(self.hosts)}")
        if cache and os.path.exists(cache) and not refresh:
            raw = open(cache, "rb").read()
            return json.loads(raw) if want == "json" else (raw, "")
        tries = 0
        while True:
            self._wait_turn(); self.requests += 1
            req = urllib.request.Request(url, headers={"User-Agent": self.ua, "Accept": "application/json" if want == "json" else "*/*", **(extra_headers or {})})
            try:
                with self.opener.open(req, timeout=180) as r:
                    ctype = r.headers.get("Content-Type", ""); clen = r.headers.get("Content-Length")
                    self.last_headers = {k.lower(): v for k, v in r.headers.items()}
                    if max_bytes and clen and int(clen) > max_bytes: raise ValueError(f"too large: {int(clen)} bytes > {max_bytes} ({url})")
                    raw = r.read((max_bytes or 0) + 1) if max_bytes else r.read()
                    if max_bytes and len(raw) > max_bytes: raise ValueError(f"too large: more than {max_bytes} bytes ({url})")
                break
            except urllib.error.HTTPError as e:
                if e.code == 429:
                    ra = (e.headers.get("Retry-After") if e.headers else None) or ""
                    if tries < len(self.backoff):
                        wait = max(self.backoff[tries], int(ra) if ra.isdigit() else 0); tries += 1
                        self.log(f"  {self.name}: HTTP 429 from {host}" + (f" (Retry-After {ra})" if ra else "") + f"; backing off {wait} s (retry {tries}/{len(self.backoff)})")
                        time.sleep(wait); continue
                    self._block(f"HTTP 429 from {host}" + (f" (Retry-After {ra})" if ra else "") + (f" after {tries} backed-off retries" if tries else ""),
                                max(self.block_s, int(ra)) if ra.isdigit() else None)
                raise
            except urllib.error.URLError as e:
                if "Tunnel connection failed" in str(e.reason) or "403" in str(e.reason) or "407" in str(e.reason):
                    raise ProxyRefused(f"the network proxy refused host {host}: {e.reason}")
                raise
        if want == "json":
            try: obj = json.loads(raw)
            except ValueError:
                self._block(f"non-JSON reply from {host} where JSON was due (a CAPTCHA or an error page?), first bytes {raw[:60]!r}", 900)
            if cache: os.makedirs(os.path.dirname(cache), exist_ok=True); open(cache, "wb").write(raw)
            return obj
        if cache: os.makedirs(os.path.dirname(cache), exist_ok=True); open(cache, "wb").write(raw)
        return raw, ctype

# ---------------------------------------------------------------------------------------------------------------- helpers
def strip_html(s):
    s = re.sub(r"<\s*(br|/p|/li|/div)\s*/?>", " ", s or "", flags=re.I)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s))).strip()

def slug(s, n=48):
    s = re.sub(r"[^a-z0-9]+", "-", (s or "").lower()).strip("-")
    return (s[:n].rstrip("-")) or "untitled"

def image_info(raw):
    """(kind, width, height) from the first bytes: JPEG / PNG / GIF / TIFF / JP2; (None, 0, 0) if it is not an image we know."""
    if raw[:3] == b"\xff\xd8\xff":
        i = 2
        while i + 9 < len(raw):
            if raw[i] != 0xFF: i += 1; continue
            m = raw[i + 1]
            if m in (0xD8, 0x01) or 0xD0 <= m <= 0xD7: i += 2; continue
            L = struct.unpack(">H", raw[i + 2:i + 4])[0]
            if 0xC0 <= m <= 0xCF and m not in (0xC4, 0xC8, 0xCC):
                h, w = struct.unpack(">HH", raw[i + 5:i + 9]); return "jpeg", w, h
            i += 2 + L
        return "jpeg", 0, 0
    if raw[:8] == b"\x89PNG\r\n\x1a\n": w, h = struct.unpack(">II", raw[16:24]); return "png", w, h
    if raw[:6] in (b"GIF87a", b"GIF89a"): w, h = struct.unpack("<HH", raw[6:10]); return "gif", w, h
    if raw[:4] in (b"II*\x00", b"MM\x00*"): return "tiff", 0, 0
    if raw[4:8] == b"jP  ": return "jp2", 0, 0
    return None, 0, 0

def sha256(raw): return hashlib.sha256(raw).hexdigest()

def one_line(s, n=None):
    s = re.sub(r"\s+", " ", (s or "")).replace("|", "/").strip()
    return s if not n or len(s) <= n else s[: n - 1].rstrip() + "\u2026"

# ---------------------------------------------------------------------------------------------------------------- ledger
CSV_FIELDS = ["file", "title", "date", "creator", "item_url", "rights_as_given", "verdict", "verdict_basis", "licence_short", "credit", "source",
              "identifier", "image_url", "width", "height", "bytes", "sha256", "fetched_utc", "query"]

def load_ledger(out):
    p = os.path.join(out, "sources.json")
    return json.load(open(p)) if os.path.exists(p) else {}

def save_ledger(out, items, title):
    """items = {item_url: row}. Writes sources.json (the state; makes the run resumable), SOURCES.csv and SOURCES.md."""
    os.makedirs(out, exist_ok=True)
    json.dump(items, open(os.path.join(out, "sources.json"), "w"), indent=1)
    rows = sorted((r for r in items.values() if r.get("file")), key=lambda r: r["file"])
    with open(os.path.join(out, "SOURCES.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=CSV_FIELDS, extrasaction="ignore"); w.writeheader()
        for r in rows: w.writerow({k: r.get(k, "") for k in CSV_FIELDS})
    with open(os.path.join(out, "SOURCES.md"), "w") as f:
        f.write(f"# {title} SOURCES (format: file | what/date | creator | source URL | licence)\n\n")
        f.write("Written by tools/doc_kit (the rights text is copied AS GIVEN by the source; the full text and the hashes are in SOURCES.csv). "
                "Verdict: `public-domain-stated` = the source itself says public domain; `no-known-restrictions` = the source knows of no "
                "restriction (its statement, not a licence grant); `check-by-hand` = read the item page before use.\n\n")
        for r in rows:
            what = one_line(r.get("title"), 150) + (f" ({r['date']})" if r.get("date") else "")
            lic = one_line(r.get("licence_line") or r.get("rights_as_given"), 170)
            f.write(f"{r['file']} | {what} | {one_line(r.get('creator'), 90)} | {r['item_url']} | {lic} [{r['verdict']}]\n")
    return rows

def print_ledger(rows):
    for r in rows:
        print(f"  {r['file']}\n      {one_line(r.get('title'), 100)} ({r.get('date', '')}) / {one_line(r.get('creator'), 60) or '-'}\n      {r['item_url']}\n"
              f"      {r.get('width', 0)}x{r.get('height', 0)} px, {int(r.get('bytes', 0)) / 1e6:.2f} MB   rights: {one_line(r.get('licence_line') or r.get('rights_as_given'), 110)}\n      verdict: {r['verdict']} ({r.get('verdict_basis', '')})")
