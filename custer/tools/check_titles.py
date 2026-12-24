"""YouTube title length gate: no title over 100 characters may reach a publishing guide (Custer #23 shipped two, 108 and 103, 2026-12-24).
usage: python3 tools/check_titles.py "title" ["title" ...]   or   from check_titles import check"""
import sys
LIMIT = 100
def check(titles):
    bad = [f"{len(t)} > {LIMIT}: {t}" for t in titles if len(t) > LIMIT]
    if bad: raise SystemExit("TITLE TOO LONG FOR YOUTUBE\n" + "\n".join(bad))
    print("TITLES OK:", ", ".join(str(len(t)) for t in titles))
if __name__ == "__main__": check(sys.argv[1:])
