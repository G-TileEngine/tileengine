# Hand-back step-f4a-tools r1
Step file: docs/maker/steps/step-f4a-tools.md (r1, sha256 4a5926f4db15034fbf31a2b18c1f838914f2449eb99fcbea59cfab541a5812a2, 438 lines)
Base commit: 66ea746b30554c0ee82f4c18f2739c026f7bfcd8 (kit push; code-equal to e5fab64b7964562cf5065ac139787deaa8ee4d75; git diff of src, tests, tools, data, fixtures, package.json and package-lock.json between those two is empty)     Head commit: 6c743cbf278c5ccfb889f94cdc0adb658d06cc10     Tree: 6964ecbfa5e8b15456b1506bf2728b35a57fc5a0     Branch: step/step-f4a-tools-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9

## Changed files
M	handoff/steps/tests/s4a-stage-paint/smoke.mjs
M	handoff/steps/tests/s4b-stage-place/smoke.mjs
M	handoff/steps/tests/s6a-win-rules/smoke.mjs
M	handoff/steps/tests/s6c-checkpoint/smoke.mjs
M	handoff/steps/tests/s9b-art-upload/smoke.mjs
A	tests/tools/f4a-tools.test.ts
M	tools/maker/app.css
M	tools/maker/home.ts
M	tools/maker/icons.ts
M	tools/maker/stage.ts
A	tools/maker/tool-bar.ts

## Green
Code head: 6c743cbf278c5ccfb889f94cdc0adb658d06cc10
Code tree: 6964ecbfa5e8b15456b1506bf2728b35a57fc5a0
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
The reporter printed these seven summary lines with a `#` prefix, because the run's stdout was a file rather than a terminal. They are the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped` and `ℹ todo` counts:
ℹ tests 1298
ℹ suites 0
ℹ pass 1298
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
# tests 1298
# suites 0
# pass 1298
# fail 0
# cancelled 0
# skipped 0
# todo 0
typecheck: exit 0    lint: exit 0    deps: exit 0 (180 modules, 512 dependencies)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK)
No failing tests. Floor 1293 + 5 = 1298. The shipped test is byte-identical to the kit (sha256 3e05688a93de9918c0af68e0315a7cb8becb4e08674815f17908d71b3307f8e9). Green ran on this source before the code commit. No product file changed after it.

## Plants
handoff/steps/tests/step-f4a-tools/plants-f4a.py: 26/26 caught. Every file it touched was restored.
handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught. Every file it touched was restored.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught. Every file it touched was restored.
handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught. Every file it touched was restored.
The kit files were not edited. F1's plants were not run (stale on the base, as the guide says). The tree was clean after each set.

## Smoke
All 25 ran solo, one script at a time, at 390 and at 360. Each script prints both widths and then `SMOKE PASS` or `TOUCH SMOKE PASS`. The ok count below is per width; the two widths add up to the guide's number. `handoff/steps/tests/s0-play-input/touch-smoke.mjs` is unedited, sha256 `d528795e50897328c1f300d0bbd5807e3f74cc80ca0f27eed0af6e77f4903941`.
s0-play-input: 7 ok @390, 7 ok @360 (14), TOUCH SMOKE PASS.
s10b-effect-data: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s10c-effect-editor: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s10d-builtin-effects: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s11a-export-mvp: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11a2-ready-sheet: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11b-debug-apk: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11c1-budgets: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s3-test: 9 ok @390, 9 ok @360 (18), TOUCH SMOKE PASS.
s4a-stage-paint: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s4b-stage-place: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s4c-stages-maps: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s5a-units: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s5b-abilities: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s5c-add-ability: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s6a-win-rules: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s6b-levels: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s6c-checkpoint: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s6d-baseline: 7 ok @390, 7 ok @360 (14), SMOKE PASS. Rerun after the checkpoint fixture was restored (s6c's smoke rewrites `handback/step-06c-checkpoint/r1/checkpoint.tileproj` and leaves it that way; the first s6d run could not open it).
s7-stage-links: 10 ok @390, 10 ok @360 (20), SMOKE PASS.
s8-autosave-links: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s8c-baseline-walk: 4 ok @390, 4 ok @360 (8), SMOKE PASS. Rerun after the same restore.
s9-art-backgrounds: 6 ok @390, 6 ok @360 (12), SMOKE PASS.
s9b-art-upload: 7 ok @390, 7 ok @360 (14), SMOKE PASS.
s9c-link-markers: 3 ok @390, 3 ok @360 (6), SMOKE PASS. Rerun after the same restore.
The five Ruling 11 smokes are the only smoke edits, and only the eleven quoted tap lines. Screenshots the smokes wrote under other `handback/` folders were removed, so those folders match the base. The checkpoint fixture matches the commit again.
Tap-path (`node handoff/steps/tests/step-f4a-tools/tap-path.mjs` with the repo, a port and `handback/step-f4a-tools/r1/shots`): 22 ok lines, then `SMOKE PASS`. Exit 0.
ok   1 bar @390: Paint|Objects|Rules|More, each 91 px, top m:menu m:switch s:test · taps 0
ok   2 paint @390: s:cell:0,0 painted, "Painting Water · Tap more tiles" · taps 3/3
ok   3 close paint, Undo chip @390: Undo chip shown · taps 1/1
ok   4 rules @390: rules sheet up, Rules marked · taps 1/1
ok   5 more art @390: More → art → "Background" · taps 2/2
ok   5 more view @390: More → view → "View" · taps 2/2
ok   5 more fresh @390: More → fresh → "Start new" · taps 2/2
ok   5 more resize @390: More → resize → "Resize" · taps 2/2
ok   5 more rename @390: More → rename → "Rename" · taps 2/2
ok   6 objects, one stage @390: Add a second stage to link to. · taps 2/2
ok   7 objects, door, goes to @390: s:cell:0,0 linked, Objects still open, pick cleared · taps 3/3
ok   1 bar @360: Paint|Objects|Rules|More, each 83 px, top m:menu m:switch s:test · taps 0
ok   2 paint @360: s:cell:0,0 painted, "Painting Water · Tap more tiles" · taps 3/3
ok   3 close paint, Undo chip @360: Undo chip shown · taps 1/1
ok   4 rules @360: rules sheet up, Rules marked · taps 1/1
ok   5 more art @360: More → art → "Background" · taps 2/2
ok   5 more view @360: More → view → "View" · taps 2/2
ok   5 more fresh @360: More → fresh → "Start new" · taps 2/2
ok   5 more resize @360: More → resize → "Resize" · taps 2/2
ok   5 more rename @360: More → rename → "Rename" · taps 2/2
ok   6 objects, one stage @360: Add a second stage to link to. · taps 2/2
ok   7 objects, door, goes to @360: s:cell:0,0 linked, Objects still open, pick cleared · taps 3/3
SMOKE PASS

## Shots
28 PNGs under `handback/step-f4a-tools/r1/shots/`, each name at 390×844 and at 360×800 (`390-<name>.png` and `360-<name>.png`), from tap-path:
- `01-bar`: the bar with none open. Top bar is menu, the stage switcher and Test.
- `02-paint`: Paint open, nothing picked.
- `03-paint-picked`: Paint with Water picked after one tile tap. The sheet's last line is "Painting Water · Tap more tiles".
- `04-undo-after-close`: the Undo chip after closing Paint.
- `05-rules`: today's rules sheet, Rules marked on the bar.
- `06-more`: More open, its five rows.
- `06-more-art`: Background art's sheet.
- `07-more-view`: View.
- `08-more-fresh`: Start new.
- `09-more-resize`: Resize.
- `10-more-rename`: Rename.
- `11-objects-one-stage`: Objects open on the only stage. Chips disabled. Line "Add a second stage to link to."
- `12-objects-picked`: Objects with Door picked.
- `13-objects-goes-to`: Goes-to for that Door. Objects stays open after it.

## tsc
`tsc -p tools/tsconfig.json` (exit 2 from tsc, only these three errors):
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
`tsc -p tsconfig.json`: none, exit 0. The base's TS7053 pair stays at home.ts L194 (Ruling 8). The only `home.ts` edit is the four-line `then` loop at L289–L292.

## Rule 8 scan
`python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py 66ea746`: rule-8 findings: 0.
`tools/art-bake/body.ts` blob is `4977e22cad7ab3a146442c6eca93aadbef3cdef6`. `src/**`, `tools/play-stage/**`, `tools/art-bake/**`, `tools/export/**`, `data/**`, `fixtures/demo.tileproj/**`, `docs/**` and every kit folder are unchanged.

## Size
`git diff --numstat 66ea746 -- . ':!handback/**' ':!package-lock.json'` is 309 additions and 22 deletions. Counted 331. The caps' sum is 343. The hard gate is 400. Every file is at or under its cap. The trial was 331.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| handoff/steps/tests/s4a-stage-paint/smoke.mjs | 2 | 2 | 4 | 4 |
| handoff/steps/tests/s4b-stage-place/smoke.mjs | 1 | 1 | 2 | 2 |
| handoff/steps/tests/s6a-win-rules/smoke.mjs | 4 | 4 | 8 | 8 |
| handoff/steps/tests/s6c-checkpoint/smoke.mjs | 1 | 1 | 2 | 2 |
| handoff/steps/tests/s9b-art-upload/smoke.mjs | 3 | 3 | 6 | 6 |
| tests/tools/f4a-tools.test.ts | 146 | 0 | 146 | 147 |
| tools/maker/app.css | 9 | 0 | 9 | 11 |
| tools/maker/home.ts | 4 | 0 | 4 | 5 |
| tools/maker/icons.ts | 2 | 0 | 2 | 2 |
| tools/maker/stage.ts | 76 | 11 | 87 | 93 |
| tools/maker/tool-bar.ts | 61 | 0 | 61 | 63 |
| Total | 309 | 22 | 331 | 343 |

## Decisions (Law 12)
No deviation. `tools/maker/tool-bar.ts` and the diff were copied from the guide. The shipped test is the kit bytes. Nothing new is written to a project. No Units tool, no `objects[]`, no new list section. Every default below is kept from the guide, not chosen here.
- Tool order Paint, Objects, Rules, More. Ids `paint`, `objects`, `rules`, `more`. `tools/maker/tool-bar.ts:13-17`. Ruling 2.
- None open on landing. `tool: null` (and `aim: null`) in `blank`, so a stage switch resets both. `tools/maker/stage.ts:32`. Ruling 1 and the Decisions list.
- Icon paths, line icons, no fill. `paint` at `tools/maker/icons.ts:9`. `objects` at `tools/maker/icons.ts:10`. Ruling 2.
- Read-only: Paint and Objects get `disabled`. `tools/maker/tool-bar.ts:31`. `pickTool` also refuses those two. `tools/maker/stage.ts:195`. Ruling 2.
- Read-only More shows Background art and View only. The Start new, Resize and Rename rows are inside `if (!host.readOnly)`. `tools/maker/tool-bar.ts:56-58`. Ruling 7.
- "Paint", "Objects", "Rules", "More" as tool names. `tools/maker/tool-bar.ts:14-17`. Sheet titles "Paint", "Objects", "More" at `tools/maker/tool-bar.ts:43`, `:49`, `:60`. Ruling 2.
- "Pick a ground, then tap tiles." `tools/maker/tool-bar.ts:43`. Ruling 4.
- "Painting <name> · Tap more tiles" in a `p.sub`. `tools/maker/tool-bar.ts:42`. Ruling 4. The dock's painting chip is hidden while Paint is open. `tools/maker/stage.ts:181`.
- "Pick one, then tap a tile." and "Add a second stage to link to." `tools/maker/tool-bar.ts:48`. Ruling 5.
- "Can't link here". `tools/maker/stage.ts:215`. Ruling 5.
- "Background art", "View", "Grid lines on", "Grid lines off". `tools/maker/tool-bar.ts:56`. Ruling 7.
- "Start new", "Resize", "Rename". `tools/maker/tool-bar.ts:58`. Start new is the danger row. Ruling 7.
- Size meta `<cols>×<rows>` of this stage's map. `tools/maker/stage.ts:114`. Ruling 7.
- Paint chips from `sheetRows(slice, false)` (every wired terrain type) and `tone()` for the swatch (`floor`, `water`, `wall-block` as `wall`, else `other`). `tools/maker/stage.ts:109` and `tools/maker/stage.ts:116`. Ruling 4.
- Undo: one step pushed at a Paint session's first painted tile only when `sess.draft === null`. `tools/maker/stage.ts:279-280`. Ruling 4.
- Objects chips Stairs, Door, Gate, in that order, labels from `LINK_LABEL`, no swatch. `tools/maker/tool-bar.ts:19` and `:47`. Ruling 5.
- The pick clears when Goes-to opens (`sess.link = sess.aim` then `sess.aim = null`). Objects stays open. `tools/maker/stage.ts:220-221`. Ruling 5.
- `s:aim:*` is ignored unless Objects is open and another stage exists. `tools/maker/stage.ts:296`. Ruling 5.
- `linkable` refuses a typed link (stairs, door or gate), a placed unit, or a closed tile. `tools/maker/stage.ts:102-105`. Used by the cell sheet and by Objects. Ruling 5.
- While any tool is open, Add-here is not drawn. `tools/maker/stage.ts:176` and the cell-tap hand-off at `tools/maker/stage.ts:285`. Ruling 6.
- The Undo chip is hidden while any sheet or tool is open. `tools/maker/stage.ts:189`. Ruling 10.
- Hand-on, Rules: `then: ["r:open"]`. `tools/maker/stage.ts:201`. Ruling 9.
- Hand-on, More: art `["b:open"]`, view `["s:view"]`, fresh `["s:fresh"]`, resize `["r:menu:map:<mapRef>", "r:resize"]`, rename `["r:menu:stage:<stageId>", "r:rename"]`. `tools/maker/stage.ts:207`. An unknown row hands on nothing (`kept`, no `then`). `tools/maker/stage.ts:209`. Ruling 7 and Ruling 8.
- `home.ts` runs `out.then` in order and returns. That is the only `home.ts` change, four lines at `tools/maker/home.ts:289-292`. Ruling 8.
- CSS, bar: 4 columns, gap 4px, padding `6px 8px` plus the safe area. `tools/maker/app.css:94`. Ruling 2 and the Decisions list.
- CSS, tool: min-height 56, radius 14, 2px border, 0.75rem / 700. `tools/maker/app.css:95`. Disabled opacity 0.45. `tools/maker/app.css:97`.
- CSS, tool sheet: max-height 46vh, padding 16, gap 10, radius `16px 16px 0 0`. `tools/maker/app.css:98`. Chips gap 8. `tools/maker/app.css:99`.
- CSS, toast: 84px plus the safe area above the bottom while the bar shows; 16px from the top while a tool sheet is open. `tools/maker/app.css:101-102`. Ruling 10.

## Helpers & self-review
- Helper bf20b1bb-9597-4669-a66e-1ae143f5a689: read-only check that the applied hunks match the guide's fenced diff, including the index lines, that `tool-bar.ts` matches the fence, that the test matches the kit, that the diff names only the Files list, that every plant anchor occurs once, that `home.ts` gained only the four `then` lines, and that the size is 309/22, counted 331, each file at or under its cap. Also that `body.ts` is blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6` and that `src/**`, `tools/play-stage/**`, `tools/art-bake/**`, `data/**`, `fixtures/demo.tileproj/**`, `docs/**`, `package.json` and `package-lock.json` are untouched. Verdict PASS. It did not edit the tree.
- Kit script handoff/steps/tests/step-f4a-tools/plants-f4a.py: 26/26 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f3a-pictures/rule8-scan.py, base 66ea746: 0 findings.
- Kit script handoff/steps/tests/step-f4a-tools/tap-path.mjs: 22 ok lines and SMOKE PASS at 390×844 and 360×800. Shots saved under handback/step-f4a-tools/r1/shots/.
- Kit check `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-f4a-tools: all 4 files OK. SHA256SUMS itself is `bbabb7fc93e8bab7aef0cddeb9e87c4dd3c7b2443e14761064f79cdb9c7a8bc0`.
- One-off inline Python, not saved: extracted `tool-bar.ts` and the quoted diff from the guide, then `git apply`. A second inline Python ran the seven plant scripts in order. Neither was committed.
- A local Playwright runner, not saved: ran tap-path, then the 25 smokes one at a time, and counted the ok lines. It did not edit product files. After s6c left the checkpoint fixture rewritten, the fixture was restored from the commit and s6d, s8c and s9c were rerun; those three then passed. Stray screenshots outside this hand-back were removed.
- Self-review: Acceptance done. `npm ci` exit 0 and `npm run green` 1298/0. Tools tsc is the three errors above; root tsc none. Plants 26/26, 24/24, 25/25, 27/27, 16/16, 12/12, 13/13, each leaving the tree clean. All 25 smokes pass at 390 and 360 with the counts above. Tap-path SMOKE PASS. The shots show the bar with none open, each tool, Paint after a tile tap, Objects with Door then Goes-to, each More row's sheet, and the Undo chip. Size 331, each file at or under its cap, under 343 and under 400. Rule 8 scan 0. Diff names only the 11 Files-list paths plus this hand-back. Cited docs match the go-line: plan `1824b283d90f96429be94d24683dc3da112ea22ff6bb615ff0502c0280c76e32`, roadmap `27dc5742e940600797db80cb32e244bc823fa202e273d0df5b52205bd8fd6ba4`, style-spec `a4a31d7f1411864c54f2ff722d7ab8f15d066f0ff670b0e0ef85d032532e30ab`. No test-output log is committed. No value was chosen beyond the guide.
