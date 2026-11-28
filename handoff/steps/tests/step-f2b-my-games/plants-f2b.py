#!/usr/bin/env python3
"""F2b plants: 25. Each edit alone must make tests/tools/f2b-my-games.test.ts, tests/tools/f2a2-menu-kit.test.ts or tests/editor/project-home.test.ts fail. Run from the repo root on a clean F2b tree; it must print 25/25 caught. Each file is restored after its run."""
import subprocess, sys
P = [
 ("P1 the hero ignores the remembered stage", "tools/maker/hero.ts", "const stage = stages.find((item) => item.id === kept) ?? stages[0];", "const stage = stages[0];"),
 ("P2 a blocked game gets a hero", "tools/maker/hero.ts", "  if (row.error !== null) return null;\n", ""),
 ("P3 a game with no stages gets an empty hero", "tools/maker/hero.ts", "if (stage === undefined) return null;", 'if (stage === undefined) return { id: row.id, name: row.name, line: "" };'),
 ("P4 the detail line puts the time first", "tools/maker/hero.ts", "line: `${stage.name} · edited ${agoOf(row.updatedAt, nowMs)}`", "line: `edited ${agoOf(row.updatedAt, nowMs)} · ${stage.name}`"),
 ("P5 the hero without its Last edited eyebrow", "tools/maker/hero.ts", '<section class="hero"><p class="eyebrow">Last edited</p><h2>', '<section class="hero"><h2>'),
 ("P6 Continue drawn as a ghost button", "tools/maker/hero.ts", 'class="btn primary" data-act="open:', 'class="btn ghost" data-act="open:'),
 ("P7 the game's name not escaped", "tools/maker/hero.ts", "<h2>${esc(hero.name)}</h2>", "<h2>${hero.name}</h2>"),
 ("P8 Continue opens no game", "tools/maker/hero.ts", 'data-act="open:${esc(hero.id)}"', 'data-act="open:"'),
 ("P9 the hero filled with the accent, not --hero", "tools/maker/app.css", "background: var(--hero); color: var(--hero-ink);", "background: var(--accent); color: var(--hero-ink);"),
 ("P10 Continue keeps the accent fill on the blue hero", "tools/maker/app.css", ".hero .btn { background: var(--surface); color: var(--ink); }", ".hero .btn { color: var(--ink); }"),
 ("P11 the hero name at body size", "tools/maker/app.css", "margin: 0; font-size: 1.35rem; overflow: hidden;", "margin: 0; font-size: 1rem; overflow: hidden;"),
 ("P12 no All games eyebrow over the list", "tools/maker/home.ts", '`${heroCard(hero)}<p class="eyebrow">All games</p>`', "heroCard(hero)"),
 ("P13 the hero drawn in Trash", "tools/maker/home.ts", 'const top = state.screen === "trash" || state.rows.length === 0 ? ""', 'const top = state.rows.length === 0 ? ""'),
 ("P14 the hero drawn under the list", "tools/maker/home.ts", '<div class="body">${banner}${top}${empty}${list}', '<div class="body">${banner}${empty}${list}${top}'),
 ("P15 opening a game ignores its last stage", "tools/maker/home.ts", "const first = stage ?? stageRows(files).find((row) => row.id === kept.get(id))?.id ?? stageRows(files)[0]?.id ?? null;", "const first = stage ?? stageRows(files)[0]?.id ?? null;"),
 ("P16 a stage picked in the switcher is not kept", "tools/maker/home.ts", '    bindStage(state.stageId, state.current ?? "");\n    keepStage(state.stageId);\n', '    bindStage(state.stageId, state.current ?? "");\n'),
 ("P17 a stage added or moved to is not kept", "tools/maker/home.ts", "      bindStage(next, state.current);\n      keepStage(next);\n", "      bindStage(next, state.current);\n"),
 ("P18 the last stage kept only in memory", "tools/maker/home.ts", "gate = gate.then(() => live.write(path, stage)).catch(fail);", "gate = gate.catch(fail);"),
 ("P19 a failed write of the last stage is swallowed (Law 12)", "tools/maker/home.ts", "gate = gate.then(() => live.write(path, stage)).catch(fail);", "gate = gate.then(() => live.write(path, stage).catch(() => undefined));"),
 ("P20 the last stages not read when the list loads", "tools/maker/home.ts", "    const stage = await live.read(lastOf(row.id));\n", "    const stage: string | null = null;\n"),
 ("P21 the hero shown for the first stage, not the kept one", "tools/maker/home.ts", "kept.get(top.id), Date.now());", "undefined, Date.now());"),
 ("P22 the hero picks a blocked newest game and hides", "tools/maker/home.ts", "const top = state.rows.find((row) => row.error === null);", "const top = state.rows[0];"),
 ("P23 the last stage kept inside the projects folder", "tools/maker/home.ts", "const lastOf = (id: string): string => `tileengine/last/${id}.txt`;", "const lastOf = (id: string): string => `tileengine/projects/${id}.last`;"),
 ("P24 + Add ability back to a text plus", "tools/maker/add-ability.ts", '`<button type="button" class="btn ghost stage-row" data-act="g:open">${icon("plus")}Add ability</button>${sheet}`', '`<button type="button" class="btn ghost" data-act="g:open">+ Add ability</button>${sheet}`'),
 ("P25 a game row has no trailing chevron", "tools/maker/home.ts", '${icon("more")}</button>${icon("chevron")}</article>`', '${icon("more")}</button></article>`'),
]
TESTS = ["tests/tools/f2b-my-games.test.ts", "tests/tools/f2a2-menu-kit.test.ts", "tests/editor/project-home.test.ts"]
caught = 0
for name, path, old, new in P:
    src = open(path).read()
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "w").write(src.replace(old, new))
    try:
        r = subprocess.run(["node", "--test", *TESTS], capture_output=True, text=True)
    finally:
        open(path, "w").write(src)
    hit = r.returncode != 0
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
