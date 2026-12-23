#!/usr/bin/env python3
"""Own wrapper (not from the kit): runs the kit's film.py from a working copy without making the kit folder the current directory.
usage: python3 -I /home/user/kits/first-light/tools/fl.py plan|editable|stills|frames|check NAME [extra]     (KIT env = kit folder; default = the work copy)"""
import os, sys, runpy
kit = os.environ.get('KIT', '/home/user/kits/first-light/work/First Light')
sys.path.insert(0, kit)
sys.argv = ['film.py'] + sys.argv[1:]
runpy.run_path(os.path.join(kit, 'film.py'), run_name='__main__')
