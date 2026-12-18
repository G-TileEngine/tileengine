#!/usr/bin/env python3
"""Step RE1c1 plants (kit, not counted). Usage: python3 plants-re1c1.py <repo>
Each plant edits one file, checks the planted tree is valid TypeScript (eslint clean, tools typecheck only the three known lines, root typecheck clean), then runs the RE1c1 unit tests.
A plant is CAUGHT only when that run fails on behaviour: a failing test, never a crash or a syntax error. Each file is restored afterwards.
Run it on a clean committed tree, and only when no other test run uses the same folder."""
import os, subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
TESTS = ["tests/art/re1c1-cache.test.ts", "tests/project/re1c1-recipe-doc.test.ts"]
KNOWN_TSC = 3
PLANTS = [
    ("a cache hit returns stored object directly without cloning",
     "src/art/recipe-cache.ts",
     "        return { ok: true, baked: cloneBaked(got) };",
     "        return { ok: true, baked: got };"),
    ("b validateArtRecipe allows unknown top-level keys",
     "src/art/recipe-validate.ts",
     '  if (!onlyKeys(doc, DOC_KEYS)) return fail("unknown key");',
     '  if (!onlyKeys(doc, DOC_KEYS) && doc.kind !== "art-recipe") return fail("unknown key");'),
    ("c validateArtRecipe allows undeclared when.param",
     "src/art/recipe-validate.ts",
     "!paramKeys.has(w.param)",
     "(!paramKeys.has(w.param) && paramKeys.size < 0)"),
    ("d readRecipeDoc ignores 64 KiB file size cap",
     "src/project/read/recipe.ts",
     "> RECIPE_MAX_FILE_BYTES)",
     "> RECIPE_MAX_FILE_BYTES * 100)"),
    ("e recipePathOf allows path traversal",
     "src/project/read/recipe.ts",
     "if (typeof ref !== \"string\" || isUnsafeRef(ref) || !RECIPE_REF_RE.test(ref)) return null;",
     "if (typeof ref !== \"string\") return null;"),
    ("f resolveRecipeTile ignores settings.tileSize",
     "src/project/read/recipe.ts",
     "  return s === null ? TILE_SIZE_DEFAULT : s;",
     "  return s === null ? TILE_SIZE_DEFAULT : TILE_SIZE_DEFAULT;"),
    ("g base op ignores the caller's tile",
     "src/art/recipe-bake.ts",
     "const make = Object.hasOwn(BASES, op.id) ? BASES[op.id] : undefined, baseTile: Tile = tile === 48 ? 48 : 32;",
     "const make = Object.hasOwn(BASES, op.id) ? BASES[op.id] : undefined, baseTile: Tile = tile === 48 ? 32 : 32;"),
    ("h art validator looks up op and shade kinds on the inherited prototype",
     "src/art/recipe-validate.ts",
     "const ok = Object.hasOwn(OP_KEYS, o.op) ? OP_KEYS[o.op] : undefined;",
     "const ok = OP_KEYS[o.op];"),
    ("i readRecipeDoc looks up op and shade kinds on the inherited prototype",
     "src/project/read/recipe.ts",
     'const sk = Object.hasOwn(SHADE_KEYS, s["kind"]) ? SHADE_KEYS[s["kind"]] : undefined;',
     'const sk = SHADE_KEYS[s["kind"]];'),
    ("j bakeRecipe accepts a missing, 0, negative or non-integer tile",
     "src/art/recipe-bake.ts",
     'if (typeof tile !== "number" || !Number.isInteger(tile) || tile < 1) return { ok: false, code: "invalidValue", reason: "tile must be a positive integer" };',
     'if (typeof tile !== "number" || !Number.isInteger(tile) || tile < -1) return { ok: false, code: "invalidValue", reason: "tile must be a positive integer" };'),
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
