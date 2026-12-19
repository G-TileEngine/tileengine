#!/usr/bin/env python3
"""Step RE1e plants (kit, not counted). Usage: python3 plants-re1e.py <repo>
Each plant edits one file, checks the planted tree is valid TypeScript (eslint clean, tools typecheck only the three known lines, root typecheck clean), then runs the RE1e unit tests.
A plant is CAUGHT only when that run fails on behaviour: a failing test, never a crash or a syntax error. Each file is restored afterwards.
Run it on a clean committed tree, and only when no other test run uses the same folder."""
import os, subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
TEST = "tests/tools/re1e-runtime-recipes.test.ts"
KNOWN_TSC = 3
PLANTS = [
    ("a resolveParams uses plain object so declared __proto__ param is lost",
     "src/art/recipe-bake.ts",
     "  const resolved = Object.create(null) as Record<string, string | number | boolean>, warnings: RecipeWarning[] = [];",
     "  const resolved: Record<string, string | number | boolean> = {}, warnings: RecipeWarning[] = [];"),
    ("b recipeArtRows ignores stageId scope and flags off-stage bad recipe as hard",
     "src/editor/stage/recipe-art.ts",
     "    if (!path.startsWith(\"maps/\") || (onlyMap !== null && path !== onlyMap) || !isObj(doc) || !Array.isArray(doc[\"objects\"])) continue;",
     "    if (!path.startsWith(\"maps/\") || (onlyMap === \"__never__\" && path !== onlyMap) || !isObj(doc) || !Array.isArray(doc[\"objects\"])) continue;"),
    ("c test-launch omits recipeArtRows from testGate",
     "tools/maker/test-launch.ts",
     "  const load = readProject(parsed.files), rows = await assetRows(input.store, prefix(input.id), parsed.files), artRows = recipeArtRows(parsed.files, input.stageId), gate = testGate([...load.report, ...rows, ...artRows], load.readOnly, stageNames(load), poolLines(load)), rev = storedRev(parsed.files);",
     "  const load = readProject(parsed.files), rows = await assetRows(input.store, prefix(input.id), parsed.files), artRows = recipeArtRows(parsed.files, input.stageId), gate = testGate([...load.report, ...rows, ...artRows.slice(artRows.length)], load.readOnly, stageNames(load), poolLines(load)), rev = storedRev(parsed.files);"),
    ("d openProject drops artRecipes from PlayDocs",
     "tools/play-stage/project.ts",
     "    const looks: Looks = { canopy: [], braziers: [] }, docs = { ...playDocsOf(load.project, stageId), looks, ...(Object.keys(load.project.recipes).length > 0 ? { artRecipes: load.project.recipes } : {}) };",
     "    const looks: Looks = { canopy: [], braziers: [] }, docs = { ...playDocsOf(load.project, stageId), looks, ...(Object.keys(load.project.recipes).length < 0 ? { artRecipes: load.project.recipes } : {}) };"),
    ("e recipe-objects hardcodes tile 32 instead of resolveRecipeTile",
     "tools/play-stage/recipe-objects.ts",
     "  const proj = isObj(manifest) && isObj(manifest[\"project\"]) ? manifest[\"project\"] : {}, bakeTile = resolveRecipeTile(map, proj[\"settings\"]);",
     "  const proj = isObj(manifest) && isObj(manifest[\"project\"]) ? manifest[\"project\"] : {}, bakeTile = resolveRecipeTile(map, proj[\"settings\"]) > 0 ? 32 : 32;"),
    ("f board passes recipe pixels through sized() or drops them",
     "tools/play-stage/board.ts",
     "    world, step, intend, sync, bot, pixels: recipeArt.pixels.size === 0 ? fallbackPx : (id: string) => recipeArt.pixels.get(id) ?? fallbackPx(id), autoWait, go, fx, looks, sides, cell,",
     "    world, step, intend, sync, bot, pixels: fallbackPx, autoWait, go, fx, looks, sides, cell,"),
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
