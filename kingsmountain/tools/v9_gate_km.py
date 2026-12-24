"""Kept only so older commands still work: tools/check_v9_lock.py now streams long films itself and is the one gate. Same arguments, same output.
usage: python3 tools/v9_gate_km.py FILM.mp4 [--manifest M.json]"""
import os, sys
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools", "check_v9_lock.py")
os.execv(sys.executable, [sys.executable, G] + sys.argv[1:])
