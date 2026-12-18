#!/usr/bin/env python3
"""Step RE1c2 plants (kit, not counted). Usage: python3 plants-re1c2.py <repo>
Each plant edits one file, checks the planted tree is valid TypeScript (eslint clean, tools typecheck only the three known lines, root typecheck clean), then runs the RE1c2 unit tests.
A plant is CAUGHT only when that run fails on behaviour: a failing test, never a crash or a syntax error. Each file is restored afterwards.
Run it on a clean committed tree, and only when no other test run uses the same folder."""
import os, subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
TEST = "tests/project/re1c2-project-recipe.test.ts"
KNOWN_TSC = 3
PLANTS = [
    ("a mutual exclusion skips objects carrying both assetId and recipe",
     "src/project/read/project-recipes.ts",
     "      if (badAsset || hasAsset === hasRecipe) {",
     "      if (badAsset || (!hasAsset && !hasRecipe)) {"),
    ("b path traversal ref reported as invalidValue instead of H4 recipeInvalid",
     "src/project/read/project-recipes.ts",
     '        rows.push(row("recipeInvalid", "hard", `${base}/ref`, ref));',
     '        rows.push(row("invalidValue", "hard", `${base}/ref`, ref));'),
    ("c missing recipe ref skips H3 recipeRefMissing",
     "src/project/read/project-recipes.ts",
     "      if (!seenRefs.has(ref)) {",
     "      if (!seenRefs.has(ref) && ref.length === 0) {"),
    ("d non-integer or out-of-range seed accepted without H2 invalidValue",
     "src/project/read/project-recipes.ts",
     "      if (seed !== undefined && (!isInt(seed) || seed < RECIPE_MIN_SEED || seed > RECIPE_MAX_SEED)) {",
     "      if (seed !== undefined && (typeof seed !== \"number\" || seed < RECIPE_MIN_SEED * 1e9 || seed > RECIPE_MAX_SEED * 1e9)) {"),
    ("g seed below 0 (negative) accepted as uint32",
     "src/project/read/project-recipes.ts",
     "seed < RECIPE_MIN_SEED",
     "seed < RECIPE_MIN_SEED - 1"),
    ("e exportRecipeRows fails to flag recipeExportDeferred",
     "src/project/read/project-recipes.ts",
     '      if (!isObj(obj) || !Object.hasOwn(obj, "recipe") || obj["recipe"] === undefined) continue;',
     '      if (!isObj(obj) || obj["recipe"] !== "__never__") continue;'),
    ("f gameZip fails to reject recipe objects with recipeExportDeferred",
     "tools/export/game.ts",
     "  if (hasRecipeObject(text)) {",
     "  if (hasRecipeObject(text) && Object.keys(text).length < 0) {"),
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
        res = run(["timeout", "-k", "5", "120", "node", "--test", TEST])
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
