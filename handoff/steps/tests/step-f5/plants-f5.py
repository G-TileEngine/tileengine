#!/usr/bin/env python3
"""Step F5 plants (kit, not counted). Usage: PLAYWRIGHT_CORE=<dir> CHROME=<bin> python3 plants-f5.py <repo>
Each plant edits one file, checks the planted tree is valid TypeScript (eslint clean, and the tools typecheck shows only the three known error lines), then runs the F5 unit tests (a to e) or the F5 tap-path smoke (f to h).
A plant is CAUGHT only when that run fails on behaviour: a failing test or a FAIL line, never a crash or a syntax error. Each file is restored afterwards.
Run it on a clean committed tree, and only when no other test run uses the same folder."""
import os, subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
KIT = pathlib.Path(__file__).resolve().parent
TEST = "tests/tools/f5-abilities-effects.test.ts"
UNIT, SMOKE = "unit", "smoke"
KNOWN_TSC = 3
PLANTS = [
    ("a Added cards dropped", "tools/maker/add-ability.ts", UNIT,
     "const binsOf = (bag: Obj, unit: Obj) => byGoal([...addable(BUNDLED, WIRED, unit, bag), ...heldEntries(BUNDLED, WIRED, unit, bag)]);",
     "const binsOf = (bag: Obj, unit: Obj) => byGoal([...addable(BUNDLED, WIRED, unit, bag), ...heldEntries(BUNDLED, WIRED, unit, bag).slice(0, 0)]);"),
    ("b tapping Added does not open the ability", "tools/maker/add-ability.ts", UNIT,
     "    return { opened: act.slice(7) };",
     "    return { keep: true };"),
    ("c colour swatches dropped", "tools/maker/effects.ts", SMOKE,
     "{ ...specOf(knob), swatches: SWATCHES }",
     "{ ...specOf(knob), swatches: SWATCHES === SWATCHES ? {} : SWATCHES }"),
    ("d Use it on writes nothing", "src/editor/effect/list.ts", UNIT,
     '  return { ...bag, [path]: { ...setup, answers: setAnswer(isObj(setup["answers"]) ? setup["answers"] : {}, "effect", id, "none") } };',
     '  return { ...bag, [path]: { ...setup, answers: setAnswer(isObj(setup["answers"]) ? setup["answers"] : {}, "effect", "none", "none") } };'),
    ("e a new preview leaves the old one running", "tools/maker/fx-preview.ts", UNIT,
     "export function mountPreview(root: { querySelector(selector: string): unknown }, make: MakeDriver): void {\n  stopPreview();",
     "export function mountPreview(root: { querySelector(selector: string): unknown }, make: MakeDriver): void {\n  live = null;"),
    ("f leaving the stage does not stop the preview", "tools/maker/home.ts", SMOKE,
     "function paint(): void {\n  stopPreview();",
     "function paint(): void {\n  void stopPreview;"),
    ("g reduced motion keeps looping", "tools/maker/fx-strip.ts", SMOKE,
     "still && shown >= 2 ? 0 :",
     "still && shown >= 2000 ? 0 :"),
    ("h ability Effect row preview dropped", "tools/maker/ability-panel.ts", SMOKE,
     "$" + '{previewBox(previewValues(bag, cur, behaviourId))}',
     "$" + '{previewBox(previewValues(bag, cur, behaviourId)).replaceAll("canvas", "div")}'),
]
def run(cmd):
    return subprocess.run(cmd, cwd=repo, capture_output=True, text=True, env=os.environ.copy())
bad = 0
start = subprocess.run(["git", "status", "--porcelain"], cwd=repo, capture_output=True, text=True).stdout.strip()
if start != "":
    print("tree not clean before plants: run on a clean committed tree")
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
        root_tsc = run(["npx", "tsc", "-p", ".", "--noEmit"])
        valid = lint.returncode == 0 and tsc_n == KNOWN_TSC and root_tsc.returncode == 0
        cmd = ["node", "--test", TEST] if kind == UNIT else ["node", str(KIT / "tap-path.mjs"), str(repo), "18895"]
        res = run(cmd)
    finally:
        path.write_text(text)
    lines = res.stdout.splitlines()
    fails = [l for l in lines if l.startswith("\u2716 ") and not l.startswith("\u2716 failing")] if kind == UNIT else [l for l in lines if l.startswith("FAIL")]
    syntax = "SyntaxError" in res.stderr or "SyntaxError" in res.stdout
    caught = res.returncode != 0 and len(fails) > 0 and not syntax and valid
    bad += 0 if caught else 1
    print(f"plant {name}: valid TS {'yes' if valid else 'NO'} (eslint exit {lint.returncode}, tools tsc {tsc_n} lines, root tsc exit {root_tsc.returncode}); {kind} exit {res.returncode}, {len(fails)} failing -> {'CAUGHT' if caught else 'MISSED'}")
    for l in fails[:3]:
        print(f"    {l.strip()[:160]}")
dirty = subprocess.run(["git", "status", "--porcelain"], cwd=repo, capture_output=True, text=True).stdout.strip()
print(f"restored: {'clean' if dirty == '' else 'DIRTY'}")
print("PLANTS PASS" if bad == 0 and dirty == "" else "PLANTS FAIL")
sys.exit(0 if bad == 0 and dirty == "" else 1)
