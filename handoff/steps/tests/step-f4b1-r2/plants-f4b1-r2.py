#!/usr/bin/env python3
"""Step F4b1 r2 plants (kit, not counted). Run from the repo root on a clean tree:
PLAYWRIGHT_CORE=<dir> CHROME=<bin> python3 <kit folder>/plants-f4b1-r2.py [port]
(Keep the kit folder outside the working tree: scripts/step-size.sh counts every line of an untracked file.)
Each plant breaks the trial page's demo project in tools/f3c-b-trial/build.ts, then runs the trial-page test and the served-page smoke;
both must FAIL. R1 is the r1 bug itself: the trial build of the r1 code head 36102345 (the bundled fixture, no assets).
The file is restored after each plant; the tree must be clean at the end."""
import os, subprocess, sys
PORT = sys.argv[1] if len(sys.argv) > 1 else "8876"
F = "tools/f3c-b-trial/build.ts"
TEST = "tests/tools/f4b1-trial-page.test.ts"
SMOKE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "served.mjs")
R1_HEAD = "36102345"
def sub(old, new):
    def go(src):
        if old not in src:
            raise SystemExit(f"plant text not found: {old}")
        return src.replace(old, new, 1)
    return go
def r1(_src):
    return subprocess.run(["git", "show", f"{R1_HEAD}:{F}"], capture_output=True, text=True, check=True).stdout
PLANTS = [
    ("R1", "the r1 trial page (the bundled fixture, no assets)", r1, ["3 object assets known", "4 cast chunk draws"]),
    ("R2", "pictures copied where the page does not look (project/art/)", sub('pics = join(out, PROJECT, "assets")', 'pics = join(out, PROJECT, "art")'), ["3 object assets known", "5 quiet"]),
    ("R3", "the page not marked with data-game (it opens the bundled fixture)", sub('markPage(readFileSync(join(out, "index.html"), "utf8"))', 'readFileSync(join(out, "index.html"), "utf8")'), ["3 object assets known", "4 cast chunk draws"]),
]
orig = open(F, encoding="utf8").read()
caught = 0
for name, why, edit, want in PLANTS:
    try:
        open(F, "w", encoding="utf8").write(edit(orig))
        t = subprocess.run(["node", "--test", TEST], capture_output=True, text=True)
        s = subprocess.run(["node", SMOKE, ".", PORT], capture_output=True, text=True)
        fails = [l for l in s.stdout.splitlines() if l.startswith("FAIL")]
        ok = t.returncode != 0 and s.returncode != 0 and all(any(w in l for l in fails) for w in want)
        caught += ok
        print(f"{'CAUGHT' if ok else 'MISSED'} {name} {why}: test exit {t.returncode}; smoke exit {s.returncode}; {' | '.join(l[:70] for l in fails) or 'no FAIL lines'}")
    finally:
        open(F, "w", encoding="utf8").write(orig)
print(f"{caught}/{len(PLANTS)} caught")
dirty = subprocess.run(["git", "status", "--porcelain", "--untracked-files=no"], capture_output=True, text=True).stdout.strip()
print(f"tracked files changed after the plants: {len(dirty.splitlines()) if dirty else 0}")
sys.exit(0 if caught == len(PLANTS) and not dirty else 1)
