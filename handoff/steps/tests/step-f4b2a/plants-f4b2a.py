#!/usr/bin/env python3
"""Step F4b2a plants (kit, not counted). Usage: python3 plants-f4b2a.py <repo>
Each plant edits one file, runs the F4b2a tests, prints PASS/FAIL of the plant (a plant passes when the tests FAIL), then restores the file."""
import subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
TEST = "tests/tools/f4b2a-stand-nudge.test.ts"
PLANTS = [
    ("a N4 skip removed in Test's object loader", "tools/play-stage/objects.ts",
     'if (stand.code !== null || !isObj(item)', 'if ((stand.code !== null && stand.code !== "footprintOverlap") || !isObj(item)'),
    ("b nudge bound check dropped", "src/project/read/placed.ts",
     "return Math.abs(x) <= tile.w / 2 && Math.abs(y) <= tile.h / 2 ? { nudge: { x, y }, bad: false } : BAD;",
     "return { nudge: { x, y }, bad: false };"),
    ("c manifest footprint column dropped", "tools/art-bake/pack.ts",
     "k: made.k, shadow: made.shadow, footprint },", "k: made.k, shadow: made.shadow },"),
]
bad = 0
for name, rel, old, new in PLANTS:
    path = repo / rel
    text = path.read_text()
    if text.count(old) != 1:
        print(f"plant {name}: NOT APPLIED ({text.count(old)} matches)")
        bad += 1
        continue
    path.write_text(text.replace(old, new))
    try:
        if rel.endswith("pack.ts"):
            subprocess.run(["node", "tools/art-bake/pack.ts"], cwd=repo, capture_output=True, text=True)
        run = subprocess.run(["node", "--test", TEST], cwd=repo, capture_output=True, text=True)
    finally:
        path.write_text(text)
        if rel.endswith("pack.ts"):
            subprocess.run(["node", "tools/art-bake/pack.ts"], cwd=repo, capture_output=True, text=True)
    fails = [l for l in run.stdout.splitlines() if l.startswith("\u2139 fail ")]
    caught = run.returncode != 0
    bad += 0 if caught else 1
    print(f"plant {name}: tests exit {run.returncode}, {fails[0].strip() if fails else 'no count'} -> {'CAUGHT' if caught else 'MISSED'}")
dirty = subprocess.run(["git", "status", "--porcelain", "--untracked-files=no"], cwd=repo, capture_output=True, text=True).stdout.strip()
print(f"restored: {'clean' if dirty == '' else 'DIRTY'}")
print("PLANTS PASS" if bad == 0 and dirty == "" else "PLANTS FAIL")
sys.exit(0 if bad == 0 and dirty == "" else 1)
