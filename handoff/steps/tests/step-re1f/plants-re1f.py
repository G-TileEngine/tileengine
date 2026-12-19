#!/usr/bin/env python3
"""Step RE1f plants (kit, not counted). Usage: python3 plants-re1f.py <repo>
Each plant edits one file, checks the planted tree is valid TypeScript (eslint clean, tools typecheck only the three known lines, root typecheck clean), then runs the RE1f unit tests.
A plant is CAUGHT only when that run fails on behaviour: a failing test, never a crash or a syntax error. Each file is restored afterwards.
Run it on a clean committed tree, and only when no other test run uses the same folder."""
import os, subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
TESTS = ["tests/tools/re1f-export-recipes.test.ts", "tests/project/re1c2-project-recipe.test.ts"]
KNOWN_TSC = 3
PLANTS = [
    ("a bake-recipes keeps recipe field on exported map object instead of deleting it",
     "tools/export/bake-recipes.ts",
     "      delete rewritten[\"recipe\"];",
     "      rewritten[\"recipe\"] = rec;"),
    ("b bake-recipes hardcodes tile 32 instead of resolveRecipeTile",
     "tools/export/bake-recipes.ts",
     "    const tile = resolveRecipeTile(map, settings);",
     "    const tile = resolveRecipeTile(map, settings) > 0 ? 32 : 32;"),
    ("c bake-recipes omits frozen PNG from exported assets",
     "tools/export/bake-recipes.ts",
     "      outAssets[`${assetId}.png`] = png;",
     "      outAssets[`${assetId}.skip`] = png;"),
    ("d game.ts allows recipes/ to ship in KEEP_OUT",
     "tools/export/game.ts",
     "export const KEEP_OUT = [\"notes/\", \"sprite-recipes/\", \"recipes/\"];",
     "export const KEEP_OUT = [\"notes/\", \"sprite-recipes/\"];"),
    ("e maker/export.ts omits recipeArtRows from testGate",
     "tools/maker/export.ts",
     "  const gate = testGate([...load.report, ...rows, ...recipeArtRows(parsed.files)], load.readOnly, stageNames(load), poolLines(load));",
     "  const gate = testGate([...load.report, ...rows, ...recipeArtRows(parsed.files).slice(999)], load.readOnly, stageNames(load), poolLines(load));"),
    ("f bake-recipes reports wrong error code instead of recipeRefMissing",
     "tools/export/bake-recipes.ts",
     "        throw new Error(\"Can't build: recipeRefMissing\");",
     "        throw new Error(\"Can't build: missing\");"),
]
def run(cmd):
    return subprocess.run(cmd, cwd=repo, capture_output=True, text=True, env=os.environ.copy())
bad = 0
start = subprocess.run(["git", "status", "--porcelain"], cwd=repo, capture_output=True, text=True).stdout.strip()
if start != "":
    print("tree not clean before plants: run on a clean committed tree")
    bad += 1
for name, rel, old, new in PLANTS:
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
        res = run(["timeout", "-k", "5", "120", "node", "--test", *TESTS])
    finally:
        path.write_text(text)
    out = res.stdout + "\n" + res.stderr
    lines = res.stdout.splitlines()
    fails = [l for l in lines if l.startswith("\u2716 ") and not l.startswith("\u2716 failing")]
    syntax = "SyntaxError" in out
    caught = res.returncode != 0 and len(fails) > 0 and not syntax and valid
    bad += 0 if caught else 1
    print(f"plant {name}: valid TS {'yes' if valid else 'NO'} (eslint exit {lint.returncode}, tools tsc {tsc_n} lines, root tsc exit {root_tsc.returncode}); unit exit {res.returncode}, {len(fails)} failing -> {'CAUGHT' if caught else 'MISSED'}")
    for l in fails[:3]:
        print(f"    {l.strip()[:160]}")
dirty = subprocess.run(["git", "status", "--porcelain"], cwd=repo, capture_output=True, text=True).stdout.strip()
print(f"restored: {'clean' if dirty == '' else 'DIRTY'}")
print("PLANTS PASS" if bad == 0 and dirty == "" else "PLANTS FAIL")
sys.exit(0 if bad == 0 and dirty == "" else 1)
