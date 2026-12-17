#!/usr/bin/env python3
"""Step F4b2b plants (kit, not counted). Usage: PLAYWRIGHT_CORE=<dir> CHROME=<bin> python3 plants-f4b2b.py <repo>
Each plant edits one file, runs the F4b2b unit tests (a to d) or the F4b2b tap-path smoke (e, f, g), prints whether the plant was CAUGHT (it is caught when the run fails), then restores the file.
Run it only when no other test run uses the same folder."""
import os, subprocess, sys, pathlib
repo = pathlib.Path(sys.argv[1]).resolve()
KIT = pathlib.Path(__file__).resolve().parent
TEST = "tests/tools/f4b2b-objects-tool.test.ts"
UNIT, SMOKE = "unit", "smoke"
PLANTS = [
    ("a Move's fit check skipped", "tools/maker/stage.ts", UNIT,
     '  if (!objectFits(got.map, cell, ghost, ghost.blocks, ghost.skip, busyAt(got, placed))) {', '  if (false) {'),
    ("b nudge clamp skipped", "src/editor/stage/objects.ts", UNIT,
     "const x = Math.max(-mx, Math.min(mx, now.x + dx)), y = Math.max(-my, Math.min(my, now.y + dy));",
     "const x = now.x + dx, y = now.y + dy;"),
    ("c Cancel leaves the ghost", "tools/maker/stage.ts", UNIT,
     '  if (act === "s:ghost-cancel") {\n    sess.ghost = null;', '  if (act === "s:ghost-cancel") {\n    sess.ghost = sess.ghost;'),
    ("d Place writes a blocking object", "tools/maker/stage.ts", UNIT,
     "const PLACE_BLOCKS = false;", "const PLACE_BLOCKS = true;"),
    ("e clean-tap guard removed", "tools/maker/home.ts", SMOKE,
     'if (act !== null && !(act.startsWith("s:cell:") && board.dirty)) {', 'if (act !== null) {'),
    ("f Place here button dropped", "tools/maker/tool-bar.ts", SMOKE,
     'const body = fits && place ? `<button type="button" class="btn primary" data-act="s:put">Place here</button>` : `<span>${fits ? "Tap another tile" : "Can\'t stand here"}</span>`;',
     'const body = fits && place ? `<span>Tap another tile</span>` : `<span>${fits ? "Tap another tile" : "Can\'t stand here"}</span>`;'),
    ("g long-press release skips the clean-tap check", "tools/maker/home.ts", SMOKE,
     "ev.timeStamp - held.t >= 500 && !board.dirty) go(act);", "ev.timeStamp - held.t >= 500) go(act);"),
]
bad = 0
for name, rel, kind, old, new in PLANTS:
    path = repo / rel
    text = path.read_text()
    if text.count(old) != 1:
        print(f"plant {name}: NOT APPLIED ({text.count(old)} matches)")
        bad += 1
        continue
    path.write_text(text.replace(old, new))
    try:
        cmd = ["node", "--test", TEST] if kind == UNIT else ["node", str(KIT / "tap-path.mjs"), str(repo), "18874"]
        run = subprocess.run(cmd, cwd=repo, capture_output=True, text=True, env=os.environ.copy())
    finally:
        path.write_text(text)
    fails = [l for l in run.stdout.splitlines() if l.startswith("\u2139 fail ") or l.startswith("FAIL")]
    caught = run.returncode != 0
    bad += 0 if caught else 1
    print(f"plant {name}: {kind} exit {run.returncode}, {len(fails)} failing -> {'CAUGHT' if caught else 'MISSED'}")
dirty = subprocess.run(["git", "status", "--porcelain", "--untracked-files=no"], cwd=repo, capture_output=True, text=True).stdout.strip()
print(f"restored: {'clean' if dirty == '' else 'DIRTY'}")
print("PLANTS PASS" if bad == 0 and dirty == "" else "PLANTS FAIL")
sys.exit(0 if bad == 0 and dirty == "" else 1)
