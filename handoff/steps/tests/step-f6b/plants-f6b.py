#!/usr/bin/env python3
"""Step F6b plants (kit, not counted). Usage: PLAYWRIGHT_CORE=<dir> CHROME=<bin> python3 plants-f6b.py <repo>
Each plant edits one file, checks the planted tree is valid TypeScript (eslint clean, tools typecheck only the three known lines, root typecheck clean), then runs the F6b unit tests (a to d) or the F6b browser smoke (e to f).
A plant is CAUGHT only when that run fails on behaviour: a failing test or a FAIL line, never a crash or a syntax error. Each file is restored afterwards.
Run it on a clean committed tree, and only when no other test run uses the same folder."""
import os, subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
KIT = pathlib.Path(__file__).resolve().parent
TEST = "tests/tools/f6b-colour-chips.test.ts"
UNIT, SMOKE = "unit", "smoke"
KNOWN_TSC = 3
PLANTS = [
    ("a tinted stamp takes the lightest stop instead of the middle stop",
     "src/runtime/render/fx-look.ts", UNIT,
     "ramp[(ramp.length - 1) >> 1]",
     "ramp[ramp.length - 1]"),
    ("b pieces that are not stamps also get the tint tag",
     "src/runtime/render/fx-live.ts", UNIT,
     'stamp : null, p.kind === "stamp")',
     "stamp : null, true)"),
    ("c the tint tag goes after hit-white instead of before it",
     "src/runtime/render/fx-look.ts", UNIT,
     "  if (mid !== undefined) {\n    tags.push(`tn${mid}`);\n  }\n  if (hw !== null) {\n    tags.push(`hw:${hw}`);\n  }\n",
     "  if (hw !== null) {\n    tags.push(`hw:${hw}`);\n  }\n  if (mid !== undefined) {\n    tags.push(`tn${mid}`);\n  }\n"),
    ("d the Effects colour row shows rock and bloom again",
     "tools/maker/effects.ts", UNIT,
     'options: spec.options.filter((o) => Object.hasOwn(SWATCHES, typeof o === "string" ? o : o.value)) };',
     "options: spec.options };"),
    ("e Test is not given the chip ramps",
     "tools/play-stage/looks.ts", SMOKE,
     "style: { ramps: CHIP_RAMPS },",
     "style: { ramps: {} },"),
    ("f the maker preview no longer asks the scene link for look pictures",
     "tools/maker/fx-strip.ts", SMOKE,
     "fxPx(id) ?? pixelsOf(RASTERS[id]) ?? link.pixels(id)",
     "fxPx(id) ?? pixelsOf(RASTERS[id])"),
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
        root_tsc = run(["npx", "tsc", "-p", ".", "--noEmit"])
        valid = lint.returncode == 0 and tsc_n == KNOWN_TSC and root_tsc.returncode == 0
        cmd = ["node", "--test", TEST] if kind == UNIT else ["node", str(KIT / "smoke-f6b.mjs"), str(repo), "18996"]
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
