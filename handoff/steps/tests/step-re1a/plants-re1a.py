#!/usr/bin/env python3
"""Step RE1a plants (kit, not counted). Usage: python3 plants-re1a.py <repo>
Each plant edits one file, checks the planted tree is valid TypeScript (eslint clean, tools typecheck only the three known lines, root typecheck clean), then runs dep-check (a to b) or the RE1a unit tests (c to f).
A plant is CAUGHT only when that run fails on behaviour: a dep-check violation or a failing test, never a crash or a syntax error. Each file is restored afterwards.
Run it on a clean committed tree, and only when no other test run uses the same folder."""
import os, subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
TEST = "tests/art/re1a-bake-core.test.ts"
DEPS, UNIT = "deps", "unit"
KNOWN_TSC = 3
PLANTS = [
    ("a src/core imports src/art",
     "src/core/limits.ts", DEPS,
     'export const SEED_MAX = 4294967295, INT_MAX = 2147483647;',
     'import { PALETTE } from "../art/palette.ts";\nexport const SEED_MAX = PALETTE.rim >= 0 ? 4294967295 : 4294967295, INT_MAX = 2147483647;'),
    ("b src/art imports node:path",
     "src/art/palette.ts", DEPS,
     'export const PALETTE: Palette = rawPalette;',
     'import { sep } from "node:path";\nexport const PALETTE: Palette = sep.length >= 0 ? rawPalette : rawPalette;'),
    ("c place ignores keep material mask",
     "src/art/sprite.ts", UNIT,
     'if (keep !== null && at(c.mat, p) !== keep) continue;',
     'if (keep === "__never__" && at(c.mat, p) !== keep) continue;'),
    ("d vnoise/fbm hash2 ignores seed",
     "src/art/blocks.ts", UNIT,
     'Math.imul(s, 1442695041)',
     'Math.imul(s, 0)'),
    ("e crate base breaks 32 px 17x25 grid dimensions",
     "src/art/bases.ts", UNIT,
     '[1, 17, 11, 14]',
     '[1, 17, 11, 15]'),
    ("f outlineRgb ignores outlineBy override",
     "src/art/palette.ts", UNIT,
     'if (listed !== undefined) return rgb(listed);',
     'if (listed === "__never__") return rgb(listed);'),
]
def run(cmd):
    return subprocess.run(cmd, cwd=repo, capture_output=True, text=True, env=os.environ.copy())
bad = 0
start = subprocess.run(["git", "status", "--porcelain"], cwd=repo, capture_output=True, text=True).stdout.strip()
if start != "":
    print("tree not clean before plants: run on a clean committed tree")
    bad += 1
for name, rel, kind, old, new in PLANTS:
    path = repo / rel
    text = path.read_text()
    if text.count(old) != 1:
        print(f"plant {name}: NOT APPLIED ({text.count(old)} matches)")
        bad += 1
        continue
    path.write_text(text.replace(old, new))
    try:
        lint = run(["npx", "eslint", "--max-warnings", "0", "."])
        tsc = run(["npx", "tsc", "-p", "tools/tsconfig.json", "--noEmit"])
        tsc_n = sum(1 for l in (tsc.stdout + tsc.stderr).splitlines() if "error TS" in l)
        root_tsc = run(["npm", "run", "typecheck"])
        valid = lint.returncode == 0 and tsc_n == KNOWN_TSC and root_tsc.returncode == 0
        cmd = ["npm", "run", "deps"] if kind == DEPS else ["node", "--test", TEST]
        res = run(cmd)
    finally:
        path.write_text(text)
    out = res.stdout + "\n" + res.stderr
    lines = res.stdout.splitlines() if kind == UNIT else out.splitlines()
    if kind == DEPS:
        fails = [l for l in lines if "error " in l and ("\u2192" in l or "->" in l)]
    else:
        fails = [l for l in lines if l.startswith("\u2716 ") and not l.startswith("\u2716 failing")]
    syntax = "SyntaxError" in out
    caught = res.returncode != 0 and len(fails) > 0 and not syntax and valid
    bad += 0 if caught else 1
    print(f"plant {name}: valid TS {'yes' if valid else 'NO'} (eslint exit {lint.returncode}, tools tsc {tsc_n} lines, root tsc exit {root_tsc.returncode}); {kind} exit {res.returncode}, {len(fails)} failing -> {'CAUGHT' if caught else 'MISSED'}")
    for l in fails[:3]:
        print(f"    {l.strip()[:160]}")
dirty = subprocess.run(["git", "status", "--porcelain"], cwd=repo, capture_output=True, text=True).stdout.strip()
print(f"restored: {'clean' if dirty == '' else 'DIRTY'}")
print("PLANTS PASS" if bad == 0 and dirty == "" else "PLANTS FAIL")
sys.exit(0 if bad == 0 and dirty == "" else 1)
