# QA kit review: Step Pause Item 3 r1 "One-step code tidy" (ChatA)

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone on main 476a06b3, TMPDIR on the same filesystem. No EA verify-*.sh was run. The staged kit was not edited. Nothing pushed.

## Verdict: HOLD

One kit-text defect must be fixed before sending: paste line 5 gives the guide length as the literal placeholder "step-pause3.md lines" instead of the number. The code itself is sound: the reference diff applies on 476a06b3, every gate reproduces, and the 4 scope items behave as the locked gate asks. Two smaller paste/guide wording points are notes.

Must-fix:
1. `paste-chatA.txt` line 5 reads "sha256 79424e7d..., step-pause3.md lines;". Replace the placeholder with the real count, "453 lines" (the same form as earlier pastes, e.g. RE1f r1 "630 lines"). Re-cut SHA256SUMS after the edit.
   Repro: `sed -n '5p' paste-chatA.txt`.

## 1. Kit integrity

| Check | Result |
|---|---|
| Modes | folder 755; SHA256SUMS, paste-chatA.txt, step-pause3.md 444 |
| SHA256SUMS | 2acd075aa2c587ecd06b1a47965f97154960d471ad21c5628e2f4986830d3976; both listed files OK |
| step-pause3.md | 79424e7d1df705cf558459239c20617aa85d190141cff4925c9ad489e311c1cc, 453 lines |
| paste-chatA.txt | 9776186658968202beabefe3b5bc9c730f4a508145e59c8549c2c333f238e88a, 10 lines |
| Box paths | box-paths PASS on the kit folder. Raw grep finds no real box path: every match is the maker home module source or its built script (repo file names), or the paste line 4 TMPDIR instruction naming the system temp dir (see note 2) |
| Paste L1 / L2 | L1 "export GH_BUILDER_TOKEN=<PASTE TOKEN HERE>", L2 "Use all your helper agents, take your time, never rush, and self-review before hand-back." Same as the RE1f r1 paste |
| Paste pointers | Branch step/pause3-r1-chatA; guide docs/maker/steps/step-pause3.md r1 with the right sha256; hand-back handback/step-pause3/r1/. The guide line count is the placeholder (must-fix 1) |
| Main | 476a06b3; gh-pages 081c9b94. EA trial 52812399 is not fetchable (local trial) |

## 2. Base and reference diff

- main moved 182f17ff -> 476a06b3 by 2 docs-only commits (008c6f0 CN-033..035 and project-format r47; 476a06b3 roadmap r16h). The 5 changed files are docs/maker/data/project-format.md, docs/maker/roadmap.md and 3 handoff/change-notices files. None is a step file.
- The reference diff extracted from the guide applies with `git apply --check` on 476a06b3 and applies cleanly. The applied diff is byte-equal to the extracted reference diff.
- On 182f17ff the same diff gives tree 5006a37a7d9cb045e6f37562ae8eff33a6584afb, the claimed EA trial tree. On 476a06b3 it gives tree 32a262fa.
- 17 files: 12 modified, 3 added, 2 deleted. 168 counted lines (+147 -21), under the 400 cap, as the guide says.
- All 15 after-blobs match the Files table: package.json 6c78dd7, FLOOR 1eb0c5e, effect-e7-carries 74e8b73, apk-11b 0e28494, apk 59a388c, export-11a dec1d73, pause3-release-export 95424f0, page 373f58a, maker/build 9f587a2, maker/export 744867f, maker home.ts 63e5836, board 69abfbf, play-stage/build 765198a, placed-frozen b37f5af, placed-source 1de5ef5. Both ui-shell/mock-effects-v3 files are deleted, and the folder is gone.
- Base line: the paste says base 182f17ff "or a later docs-only main", and tells the builder to cut from the kit commit. That works on 476a06b3.

## 3. Trial reruns on 476a06b3 plus the reference diff (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; runs check:floor, typecheck, typecheck:tools, lint, deps, check:state, check:law, check:diff; 1443 tests, 1443 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (1443, floor 1443); tests/FLOOR 1443 |
| tools tsc | exit 0, no output |
| root tsc | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 476a06b3 |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| Temp leak | `npm test` with TMPDIR set to a fresh empty folder: 1443/1443, then 0 entries left. On main 476a06b3 the same run leaves 13 top-level entries (9 apk-11b- folders, apk-build.json, 1 s11a-play- folder, 2 s11a-www- folders; 1625 entries counting contents) |
| box-paths | PASS on the kit folder and the changed files that remain |
| b2s smoke | port 19055, Google Chrome: 37 ok, 0 FAIL, exit 0, SMOKE PASS; b2s SHA256SUMS checks OK |
| Pins | body.ts blob 4977e22c..., core-types sha256 897d51db..., b2s SHA256SUMS cb9e37b4..., .dependency-cruiser.cjs blob 6fa4688e (sha256 fe8dcf6c...), gh-pages 081c9b94; unchanged |
| Do not touch | tools/f3c-trial (9ca3f329) and tools/f3c-b-trial (2f26cb95) trees equal main; src/core, src/sim and .dependency-cruiser.cjs unchanged |

## 4. Scope against the locked Pause Item 3 gate (own probes)

1. **tools tsc to 0 and gated.** PASS. tools tsc exits 0 with no output. package.json adds "typecheck:tools" and green runs it right after typecheck. page.ts captures `const held = undone` before the await and uses heldEntry; the edited line uses the named `const NO_REV = 0`. home.ts aimAt adds `"behaviourId" in doc &&`. effect-e7-carries now asserts the held.entry source text.
2. **Play-stage export trim.** PASS.
   - The Maker site build writes play-game/<stamp>/ beside play-stage/<stamp>/ with the same stamp. The release tree has 150 files, the Test tree 160. The 10 files only in the Test tree are the 9 src/art/*.js and tools/play-stage/recipe-objects.js. The only common file that differs is tools/play-stage/placed-source.js (plus build.json). No editor file.
   - Release build.json: commit is the build sha, keys equal the release files, 0 sha256 mismatches. Two site builds give identical play-game and play-stage trees.
   - Test tree against main: adds placed-source.js; board.js differs only by its import line; nothing removed. Live Test still draws the demo recipe object: 1 recipe object, 19x27 pixels, sha 5c8bbaec, same as main, and scene().assets identity stays stable.
   - buildGame with the release tree on demo.tileproj: ok, repeat exports byte-identical, 162 entries, 0 src/art/*.js, 0 recipe-objects.js, no placed-frozen.js, placed-source.js present and importing objectsOf from ./objects.js, the baked asset_9b136bdd2e33d976.png present, 0 recipes/ entries, 0 src/editor entries, zip build.json sums all match. The live Test tree export has 172 entries with the 9 src/art files and recipe-objects.js.
   - After the RE1f bake, the frozen seam returns the same objects as the live seam, with the crate drawn as asset_9b136bdd2e33d976.
   - The release tree keeps src/project/read/recipe.js and project-recipes.js, as the guide says.
3. **Temp-dir teardown.** PASS. export-11a removes s11a-play- in after and s11a-www- in finally; apk-11b records and removes every apk-11b- folder in after; apk.test removes the stray apk-build.json in finally; the new test removes its own folders. Empty-TMPDIR run leaves 0 entries.
4. **Prune ui-shell/mock-effects-v3/.** PASS. Both files deleted (2 counted lines), no code reference remains (only docs and unrelated "mock-effects screenshot" notes). The ui-shell/** eslint ignore stays, which the guide allows.

## 5. Build law

- One clock / rAF: no requestAnimationFrame, timer or clock in added lines.
- UNIT / TILE pipes: unchanged; the frozen seam passes the tile through to objectsOf as the live seam does.
- No unsanctioned caches: placed-frozen returns a fresh empty Map per call; no module cache added.
- Law 12: NO_REV named const; check:diff 0.
- No copied chess trees; own entry and pack; no editor code in the release tree or exported zip.
- 400-line cap: 168.

## Plants

The kit has no plants script ("Kit: none beyond the guide"). The reference diff plus the 2 new tests are enough for the release trim: the new tests catch a release tree that still walks the interpreter, a wrong release build.json, a non-deterministic release build, and home.ts not using gameBase. Not covered by any test: removing typecheck:tools from green, undoing the temp teardown, and restoring ui-shell/mock-effects-v3. Those are checked by the gate commands (tools tsc inside green, the empty-TMPDIR run, the file list), so a plants script is not required for this step.

## Notes (not blocking)

1. The paste's Checks line says `bash scripts/step-size.sh <base>`; the script is a sh script (`sh scripts/step-size.sh`), as earlier pastes said. bash runs it fine here.
2. The paste's environment line tells the builder to set TMPDIR to the system temp dir. It is an instruction, not a leaked path, and box-paths passes. The empty-TMPDIR leak check needs its own fresh folder.
3. As the guide says, the APK demo export still builds the Test play tree, so an APK still carries the interpreter; only the Maker's Build game reads the release tree in this step.
4. The guide's done-means says "all four permanent pins plus gh-pages"; the checklist counts five including gh-pages. Wording only.

## Repro

1. Check kit modes and `sha256sum -c SHA256SUMS`; `sed -n '5p' paste-chatA.txt` shows the placeholder. Fresh anonymous clone at 476a06b3; git diff --stat 182f17ff 476a06b3.
2. Extract the diff block from step-pause3.md; git apply --check and git apply on 476a06b3; git write-tree; compare blobs with the Files table; sh scripts/step-size.sh 476a06b3; apply on 182f17ff and expect tree 5006a37a.
3. npm ci; npm run green; npx tsc -p tools/tsconfig.json --noEmit; node scripts/check-diff.ts 476a06b3; eslint; Checks r1 tests; npm test with TMPDIR at a fresh empty folder, then count entries; b2s smoke on a non-zero port; pins; f3c trial trees.
4. Build the Maker site with tools/maker/build.ts into an empty folder; compare play-game/<stamp>/ with play-stage/<stamp>/ and check release build.json sums; build twice and compare; compare the Test tree with a main build.
5. Export demo.tileproj through buildGame with the release tree and with the Test tree; list zip entries and check sums.
6. Open demo.tileproj through openProject and createPlay on the trial and on main; compare recipe objects and pixels.
