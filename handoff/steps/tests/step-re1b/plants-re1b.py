#!/usr/bin/env python3
"""Step RE1b plants (kit, not counted). Usage: python3 plants-re1b.py <repo>
Each plant edits one file, checks the planted tree is valid TypeScript (eslint clean, tools typecheck only the three known lines, root typecheck clean), then runs the RE1b unit tests.
A plant is CAUGHT only when that run fails on behaviour: a failing test, never a crash or a syntax error. Each file is restored afterwards.
Run it on a clean committed tree, and only when no other test run uses the same folder."""
import os, subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
TEST = "tests/art/re1b-recipe.test.ts"
KNOWN_TSC = 3
PLANTS = [
    ("a base op allowed after ops[0]",
     "src/art/recipe-validate.ts",
     'i !== 0 ? "base only allowed at ops[0]" :',
     'i < 0 ? "base only allowed at ops[0]" :'),
    ("b formatVersion 2 accepted",
     "src/art/recipe-validate.ts",
     'if (!isInt(doc.formatVersion) || doc.formatVersion !== 1)',
     'if (!isInt(doc.formatVersion) || doc.formatVersion < 1)'),
    ("c when gate ignored during bake",
     "src/art/recipe-bake.ts",
     'if (!whenPasses(op.when, resolved)) return true;',
     'if (!whenPasses(op.when, resolved) && w < 0) return true;'),
    ("d pixel write budget unenforced",
     "src/art/recipe-bake.ts",
     'if (writes > RECIPE_MAX_WRITES) return false;',
     'if (writes > RECIPE_MAX_WRITES * 100) return false;'),
    ("e LRU cache ignores byte cap",
     "src/art/recipe-cache.ts",
     'while (store.size >= maxEntries || bytes + sz > maxBytes) evictOne();',
     'while (store.size >= maxEntries) evictOne();'),
    ("f canonicalParams skips sorting and default folding",
     "src/art/recipe-bake.ts",
     'export const canonicalParams = (recipe: ArtRecipe, raw?: RecipeParamValues): string => JSON.stringify(resolveParams(recipe, raw).resolved);',
     'export const canonicalParams = (recipe: ArtRecipe, raw?: RecipeParamValues): string => JSON.stringify(raw === undefined ? recipe.params : raw);'),
    ("g rect and ellipse loops are not clipped to the canvas",
     "src/art/recipe-bake.ts",
     '      const ry0 = Math.max(op.y, 0), ry1 = Math.min(op.y + op.h, h), rx0 = Math.max(op.x, 0), rx1 = Math.min(op.x + op.w, w);\n',
     '      const ry0 = op.y, ry1 = op.y + op.h, rx0 = op.x, rx1 = op.x + op.w;\n'),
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
    planted = text.replace(old, new)
    if name.startswith("g "):
        eo = 'const ey0 = Math.max(Math.floor(op.cy - op.ry), 0), ey1 = Math.min(Math.ceil(op.cy + op.ry), h - 1), ex0 = Math.max(Math.floor(op.cx - op.rx), 0), ex1 = Math.min(Math.ceil(op.cx + op.rx), w - 1);'
        if planted.count(eo) != 1:
            print(f"plant {name}: NOT APPLIED (ellipse bounds {planted.count(eo)} matches)")
            bad += 1
            continue
        planted = planted.replace(eo, 'const ey0 = Math.floor(op.cy - op.ry), ey1 = Math.ceil(op.cy + op.ry), ex0 = Math.floor(op.cx - op.rx), ex1 = Math.ceil(op.cx + op.rx);')
    path.write_text(planted)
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
