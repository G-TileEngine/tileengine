#!/usr/bin/env python3
"""Step RE1d plants (kit, not counted). Usage: python3 plants-re1d.py <repo>
Each plant edits one file, checks the planted tree is valid TypeScript (eslint clean, tools typecheck only the three known lines, root typecheck clean), then runs the RE1d unit tests.
A plant is CAUGHT only when that run fails on behaviour: a failing test, never a crash or a syntax error. Each file is restored afterwards.
Run it on a clean committed tree, and only when no other test run uses the same folder."""
import os, subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
TESTS = ["tests/art/re1d-recipe-fixes.test.ts", "tests/tools/re1d-editor-recipes.test.ts"]
KNOWN_TSC = 3
PLANTS = [
    ("a tile-48 base art crops instead of expanding canvas and foot bounds",
     "src/art/recipe-bake.ts",
     "  const w = Math.min(RECIPE_MAX_DIM, Math.max(recipe.size.w, baseMade === null ? 0 : baseMade.sprite.w)), h = Math.min(RECIPE_MAX_DIM, Math.max(recipe.size.h, baseMade === null ? 0 : baseMade.sprite.h)), n = w * h;",
     "  const w = Math.min(RECIPE_MAX_DIM, recipe.size.w), h = Math.min(RECIPE_MAX_DIM, recipe.size.h), n = w * h;"),
    ("b unused prototype-named legend keys bypass validateArtRecipe",
     "src/art/recipe-validate.ts",
     "    if (k.length !== 1 || Object.hasOwn(Object.prototype, k) || !isRec(v) || !onlyKeys(v, LEGEND_KEYS) || rampLen(v.mat) < 0 || !goodStep(v.mat as string, v.step)) return `op[${i}] bad legend \"${k}\"`;",
     "    if (k.length === 0 || !isRec(v) || !onlyKeys(v, LEGEND_KEYS) || rampLen(v.mat) < 0 || !goodStep(v.mat as string, v.step)) return `op[${i}] bad legend \"${k}\"`;"),
    ("c recipe: null counts as hasRecipe and reports both assetId and recipe",
     "src/project/read/project-recipes.ts",
     "      const hasRecipe = Object.hasOwn(obj, \"recipe\") && obj[\"recipe\"] !== undefined && obj[\"recipe\"] !== null;\n      const nullRecipe = Object.hasOwn(obj, \"recipe\") && obj[\"recipe\"] === null;",
     "      const hasRecipe = Object.hasOwn(obj, \"recipe\") && obj[\"recipe\"] !== undefined;\n      const nullRecipe = false;"),
    ("d params key __proto__ skips recipeParamInvalid by dropping Object.hasOwn",
     "src/project/read/project-recipes.ts",
     "        const d = Object.hasOwn(decls, k) ? decls[k] : undefined;",
     "        const d = decls[k];"),
    ("e recipeArtRows downgrades used invalid recipe from hard to warning",
     "src/editor/stage/recipe-art.ts",
     "      rows.push({ code: checked.code, severity: used.has(rd.ref) ? \"hard\" : \"warning\", path, detail: checked.reason });",
     "      rows.push({ code: checked.code, severity: \"warning\", path, detail: checked.reason });"),
    ("f Objects picker omits recipe chips",
     "tools/maker/stage.ts",
     "  return [...assets, ...recipes];",
     "  return [...assets, ...recipes.slice(recipes.length)];"),
    ("g recipe-pictures hardcodes tile 32 instead of resolveRecipeTile",
     "tools/maker/recipe-pictures.ts",
     "  const tile = resolveRecipeTile(map, project[\"settings\"]);",
     "  const tile = resolveRecipeTile(map, project[\"settings\"]) > 0 ? 32 : 32;"),
    ("h addRecipeObject writes assetId instead of recipe ref",
     "src/editor/stage/objects.ts",
     "  return withRows(map, [...rowsOf(map), { id, recipe: { ref }, at: { c: at.c, r: at.r }, footprint: { w: fp.w, h: fp.h }, blocks }]);",
     "  return withRows(map, [...rowsOf(map), { id, assetId: ref, at: { c: at.c, r: at.r }, footprint: { w: fp.w, h: fp.h }, blocks }]);"),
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
