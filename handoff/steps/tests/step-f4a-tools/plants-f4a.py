#!/usr/bin/env python3
"""F4a plants: 26. Each edit alone must make tests/tools/f4a-tools.test.ts fail. Run from the repo root on a clean F4a tree; it must print 26/26 caught and exit 0. Every file is restored after each plant."""
import subprocess, sys
P = [
 ("A1 the Paint tool renamed", "tools/maker/tool-bar.ts", '{ id: "paint", glyph: "paint", name: "Paint" },', '{ id: "paint", glyph: "paint", name: "Brush" },'),
 ("A2 read-only leaves Paint and Objects tappable", "tools/maker/tool-bar.ts", 'readOnly && (item.id === "paint" || item.id === "objects")', 'false'),
 ("A3 Rules not marked while its sheet is up", "tools/maker/stage.ts", 'toolBar(rulesOpen() ? "rules" : sess.tool', 'toolBar(sess.tool'),
 ("A4 the Rules tool doesn't hand on to r:open", "tools/maker/stage.ts", 'then: ["r:open"]', 'then: []'),
 ("A5 tapping the open tool doesn't close it", "tools/maker/stage.ts", 'next === sess.tool || next === "rules" ? null : next', 'next === "rules" ? null : next'),
 ("B1 Paint chips lose the t-tone swatch", "tools/maker/tool-bar.ts", '<span class="sw t-${chip.tone}"></span>', '<span class="sw"></span>'),
 ("B2 Paint's sub line changed", "tools/maker/tool-bar.ts", "Pick a ground, then tap tiles.", "Pick a ground."),
 ("B3 the Painting line drops Tap more tiles", "tools/maker/tool-bar.ts", "Painting ${esc(label)} · Tap more tiles", "Painting ${esc(label)}"),
 ("B4 the dock chip shows while Paint is open", "tools/maker/stage.ts", '${sess.tool === "paint" ? "" : painting}', "${painting}"),
 ("B5 the Undo chip shows under a tool sheet", "tools/maker/stage.ts", "|| sess.tool !== null || !canUndo", "|| !canUndo"),
 ("B6 a chip pick doesn't set the label", "tools/maker/stage.ts", "    sess.label = row.label;\n    sess.note = null;", "    sess.note = null;"),
 ("B7 the first tile of a Paint session pushes no Undo step", "tools/maker/stage.ts", "      if (sess.draft === null) {\n", "      if (sess.draft === undefined) {\n"),
 ("B8 switching tools leaves painting uncommitted", "tools/maker/stage.ts", 'const out = sess.painting === null ? kept(host) : await stageClick("s:done", stageId, host, io);', "const out = kept(host);"),
 ("C1 a tile tap with a tool open falls through to Add-here", "tools/maker/stage.ts", "    if (sess.tool !== null) return aimTool(got, placed, cell, host);\n", ""),
 ("C2 Add-here opens on top of a tool sheet", "tools/maker/stage.ts", 'cell === null || sess.tool !== null ? ""', 'cell === null ? ""'),
 ("D1 Objects chips enabled with no other stage", "tools/maker/tool-bar.ts", 'const off = others ? "" : " disabled";', 'const off = "";'),
 ("D2 the one-stage line changed", "tools/maker/tool-bar.ts", ': "Add a second stage to link to."', ': "Pick one, then tap a tile."'),
 ("D3 no Can't link here note", "tools/maker/stage.ts", "sess.note = \"Can't link here\";", "sess.note = null;"),
 ("D4 a unit's tile takes a link", "tools/maker/stage.ts", "!placed.some((item) => same(item, cell)) && ", ""),
 ("D5 the pick stays after Goes-to", "tools/maker/stage.ts", "  sess.link = sess.aim;\n  sess.aim = null;\n", "  sess.link = sess.aim;\n"),
 ("E1 View meta stuck on", "tools/maker/tool-bar.ts", 'host.gridOn ? "Grid lines on" : "Grid lines off"', '"Grid lines on"'),
 ("E2 Start new not danger", "tools/maker/tool-bar.ts", 'row("fresh", "plus", "Start new", "", true)', 'row("fresh", "plus", "Start new", "", false)'),
 ("E3 read-only shows Start new, Resize and Rename", "tools/maker/tool-bar.ts", "  if (!host.readOnly) {\n", "  if (host.gridOn || !host.gridOn) {\n"),
 ("E4 Resize meta is rows×cols", "tools/maker/stage.ts", '`${String(got.map["cols"])}×${String(got.map["rows"])}`', '`${String(got.map["rows"])}×${String(got.map["cols"])}`'),
 ("E5 Resize doesn't pick this stage's map first", "tools/maker/stage.ts", 'resize: [`r:menu:map:${mapId}`, "r:resize"]', 'resize: ["r:resize"]'),
 ("E6 a More row leaves More open", "tools/maker/stage.ts", "  sess.tool = null;\n  const got = bundle(host.files, stageId);\n", "  const got = bundle(host.files, stageId);\n"),
]
TESTS = ["tests/tools/f4a-tools.test.ts"]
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
