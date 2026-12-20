# QA kit review: Step M1-1a r1 (Part 1, Step M1-1a, Maker UX shell + stability-first responsiveness), ChatA step kit

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run, and the staged kit was not edited. Nothing pushed, merged or published.

## Verdict: HOLD

The kit is intact, the paste is well formed, the reference diff applies cleanly and gives the claimed tree, and every gate reproduces. One Done-means behaviour does not work in the EA trial: the identical-repaint skip in `mount()` never fires in Chrome, because the generated HTML and the browser's serialization of it never compare equal. One must-fix, below.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | kit folder 755; step-m1-1a.md, paste-chatA.txt and SHA256SUMS all 444 |
| sha256sum -c SHA256SUMS | step-m1-1a.md OK, paste-chatA.txt OK |
| step-m1-1a.md | sha256 `136f607f68ed9c44b88edb2c75ccaff5be4f6b85717bda394f83cf828ac998ad`, 595 lines |
| paste-chatA.txt | sha256 `f6ca6c1888a28c425206da4f2b9c159d4deb7329b47d92bdd01a3a9882b22d95`, 10 lines |
| SHA256SUMS | sha256 `408efaf9d89836dc074bb85b77f8c60f174e1286d31e6f59e5f9859faf072ead` |

## 2. Paste and guide

- Paste L1 and L2 are byte-equal to the prior ChatA paste (Pause Item 3 r1b).
- L5: guide sha256 136f607f... matches the file, "595 lines" matches, no placeholder; EA trial commit 521d0db9, tree 06c889a1.
- L6 Base: 4ca6a212 (FLOOR 1443), or the M1-1a kit commit on a later docs-only main. Current main is a docs-only child of 4ca6a212, so this reads correctly.
- L7 Kit: none beyond the guide. L8 Edits: the 11 Files-table paths. L9 Branch and hand-back set. L10 Checks: 1453/0, FLOOR 1453, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- Box paths: box-paths PASS on both kit files. Raw grep finds only the paste L4 environment line that sets TMPDIR to the system temp folder, the same standard line as prior pastes, not a leaked path.

## 3. origin/main

- origin/main is `767ff91519ba7bf872e282b9303f87a9ddcbb1a3` (05:50:06 London), parent 4ca6a212. It adds 5 docs files only (docs/maker/art/asset-production-workflow.md and 4 docs/qa Pause Item 3 reviews); no src, tools, tests, scripts or package.json change.
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. The M1-1a guide is not on main yet.

## 4. Reference diff

- Extracted diff (guide lines 60 to 584) sha256 `9f22b85e...`. `git apply --check` passes on 4ca6a212 and on origin/main 767ff915.
- On 4ca6a212 the applied tree is `06c889a1676435dccff2a0a4886ef46d48b981a0`, as claimed. On 767ff915 it is c8fba349 (docs differ only).
- 11 files, +329 -15. All 11 blobs match the Files table: FLOOR 414c7cc, m1-1a-shell test da69b67, app.css b04e5d1, effects 4be07fe, home 1ee30a8, project-files a58f1f5, registry 6bc74e0, rooms f42cd21, stage c4e1d70, studio a2077ff, units e3c97e8.
- `scripts/step-size.sh 4ca6a212`: 344 changed lines (+329 -15), under the 400 cap.

## 5. Gates on the trial applied to origin/main (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1453 tests, 1453 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (1453, floor 1453); tests/FLOOR 1453 |
| root tsc / typecheck:tools | exit 0 / exit 0 |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 767ff915 (uncommitted trial lines) |
| Empty-TMPDIR npm test | 1453/1453 pass, then 0 entries left |
| Checks r1 tests | 7/7 |
| M1-1a tests | 10/10 |
| box-paths | PASS on the 11 changed files and both kit files |
| b2s smoke | Google Chrome, ports 19081, 19082, 19083: each 37 ok, 0 FAIL, SMOKE PASS; check 11 at 390 and 360: texStorage2D 0, GL canvas unchanged, 2D canvas resizes 0. b2s SHA256SUMS OK, unchanged |

## 6. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780` (sha256 fe8dcf6c...)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`
- tools/f3c-trial (9ca3f329), tools/f3c-b-trial (2f26cb95), src/core (711040ec), src/sim (c1c58bfc) trees equal 4ca6a212.

## 7. Scope and build law

- registry.ts: six slots dock | rail | drawer | pill | radial | sheet; rows carry needs and when(ctx); DOCK_MAX 6, PILL_MAX 4 plus one overflow, RADIAL_WEDGES 6, RADIAL_PAGES 2, TOUCH_MIN 44. radialPages keeps the pinned Unit "What do they do?" first, adds "More ▸" / "Back ◂" (not the forbidden glyphs), drops actions past 10. clampRing keeps the ring inside the view and above the dock, including the degenerate case. drawerList filters by text and chip over DrawerSource. The registry is data only and nothing mounts it yet, so the existing 4-tool bottom bar, pills and sheets are unchanged (zero-drop parity holds in the browser).
- Studio Sheet: the Effect editor sheet and the Unit page get the studio class and "← Back to Stage" on their existing acts e:close and u:back. In Chrome the Effect Back target is 161x44 and the sheet is full height. studioOpen snapshots sel, sheet, tool and stack once; studioBack restores them only on the same stage. In the browser, Back from the Effect editor and from the Unit page returns to the stage with the Objects tool, the open tool sheet and the selection as before.
- Stage Switcher: the top-bar title keeps data-act="m:switch". The map menu sheet gains "Stages" (r:stages, 358x48); it closes the map sheet and returns then ["m:switch"], which home.ts runs through run(), so the existing save-first m:switch path is used. The stage menu sheet has no Stages row.
- gate ordering: `const go = (act) => { gate = gate.then(() => run(act))...` is unchanged. The saveStage flushes before Test, Export (buildNow) and stage switch are unchanged lines.
- app.css adds `html, body, button { touch-action: manipulation; }` and `button:active:not(:disabled) { filter: brightness(0.94); }`, plus the studio sheet rules.
- Build law: no requestAnimationFrame, interval or new clock, and no chess in added lines. Law 12 holds in src, tools and scripts (check:diff 0). 344 counted lines.

## 8. cachedProject() audit (Law 13)

- One module-level slot holding the last files object and its parse: bounded to one entry, in memory only, never written to a project or store.
- Keyed by object identity (`heldFiles === files`). Every maker write and every project open hands home.ts a new files object (spreads such as `{ ...files }`, or a fresh readTree result), and no maker code assigns into or deletes from a files object in place, so each write and each project switch re-parses.
- Probe: A, then B, then A again returns a parse deep-equal to parseProject(A). An unreadable project is cached consistently as the same failure.
- Probe caveat 1: mutating a files object in place keeps the old parse (stale). The code comment states this rule; no current caller breaks it.
- Probe caveat 2: the cached parse is shared, so a caller that mutated a returned doc would leak that change into later reads. bundle returns stage.doc and slice by reference, but every stage edit helper clones first (structuredClone), map is cloned into the draft, and stageRows only reads. No stale read is possible with today's callers.
- Only bundle and stageRows use the cache; other maker modules still call parseProject directly, which is fine.

## 9. mount() audit

- Scroll: works on the stage. At 390x500 the stage .body scrolled to 80 stayed at 80 after a cell tap, sheet close, an identical repaint and a tool switch; on the base it fell to 0 each time.
- Scroll key is state.screen, so opening the home card menu (screen "menu") or New project (screen "pick") counts as a screen change and resets the home scroll, as on the base. Studio Sheet and other .sheet scroll positions are not kept, because mount restores only the direct child .body.
- Identical-repaint skip: does NOT work. mount compares `root.innerHTML === html`, but the icon SVGs are written as self-closing tags (`<path .../>`) and Chrome serializes them as `<path ...></path>`. The first difference is at the first icon, so the strings never match. Measured in Chrome: an identical repaint (dev write of the same text) on the stage and on My games still assigns innerHTML and replaces the nodes, and a half-typed value survives only because the rewrite rebuilds from state. The skip can never leave stale values or listeners, but it also never skips. No test covers the skip.
- The "Can't open" screen keeps its direct write, as the guide says.

## Must-fix

1. The identical-repaint skip in mount() never triggers in Chrome (self-closing SVG tags serialize differently). Make the comparison independent of serialization, for example remember the last HTML string written for that key and compare the new string with it (reset when the root was written elsewhere, such as the "Can't open" screen or leaving Test), or compare against a parsed template. Add a test or browser check that an identical repaint leaves the DOM nodes in place. Update the reference diff, trial tree, line count and kit sums.

## Notes (not blocking)

1. studioShell() is exported and tested but not used by the Effect editor or Unit page, which add the studio classes and Back label inline. Behaviour matches; sharing the markup is left for later.
2. The Studio snapshot keeps the Undo stack array by reference; stage undo replaces the stack rather than mutating it, so this is safe today.
3. Scroll memory is per screen name, and sheet scroll inside the Studio Sheet is not kept (see section 9).

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; compare paste L1, L2 and L5 with the file and the prior paste; box-paths and raw grep on the kit.
2. Fresh anonymous clone; git log origin/main; git diff 4ca6a212 origin/main.
3. Extract the diff block from the guide; git apply --check and git apply on 4ca6a212 and on origin/main; git write-tree; compare blobs with the Files table; bash scripts/step-size.sh 4ca6a212.
4. npm ci; npm run green; tools tsc; root tsc; eslint; node scripts/check-diff.ts <main>; Checks r1 tests; npm test with TMPDIR at a fresh empty folder, then count entries; box-paths on changed files.
5. Build the Maker site through tools/maker/build.ts from each tree; serve both; in Chrome at 390x844 open the demo, open the Effect editor and Unit page and use Back to Stage; open the map menu sheet and tap Stages; scroll the stage .body and repaint.
6. To see the skip miss: wrap the innerHTML setter on #app, trigger a repaint with the same content, and compare the assigned string with the serialized innerHTML.
7. Cache probe: import cachedProject, call it with A, B, A; mutate a files object in place; mutate a returned parsed doc.
8. b2s smoke three times on non-zero ports with the full Chrome path; pins and do-not-touch trees.
