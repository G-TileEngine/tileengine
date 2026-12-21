# QA kit review: Step M1-2b r1 kit (Part 1, Item 2, slice b: time-of-day lighting regimes), ChatA step kit

QA & Build Guard, 21 Dec 2026, 17:35 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and the staged kit was not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The kit, paste, reference diff, tree, all 13 blobs, size and every gate reproduce. The reader follows project-format r47 §6.5 / CN-033 §2 exactly: stage.lighting, then project.settings.lighting, then "day"; stage.lighting inherits by omission only; null, an unknown string or a wrong type warns lightingInvalid (warning), skips that level and leaves the stored value untouched (Law 10). In real headless Chrome (touch) at 390x844 and 360x800, at 1x and DPR 3, the Test board plays day, morning, evening and night as four distinct looks: day is pixel-identical to the base 0eb65bac board, morning is paler and cooler, evening is golden amber, night is a darker blue-green scene with readable units, house and trees. Stage over project (project night, stage morning) plays morning, and stage.lighting null with project evening plays evening with the null kept as stored. The shader's regime uniform reads 0, 1, 2, 3 for day, morning, evening, night. GL equals the JS reference run with the expected regime, 0 px off by more than 2, worst 1, at the default zoom and at s 1, in all six cases and all four views. Shafts stay flat stepped strips and no Bayer / checker dots return in any regime. #recentre is 88.92x48, visible, in view and hit-tested to itself. Page overflow 0 in both directions. 0 console or page errors. No blockers.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | folder 755; step-m1-2b.md, paste-chatA.txt and SHA256SUMS all 444 (rechecked at the end, unchanged) |
| sha256sum -c SHA256SUMS | step-m1-2b.md OK, paste-chatA.txt OK |
| step-m1-2b.md | sha256 `207b721497c85118f1fe7db93f7166d91db4b6954a2fb501164551440ec732df` (as claimed), 660 lines; opening fence ```diff on line 73, closing fence on line 643, reference diff on lines 74 to 642 (569 lines) |
| paste-chatA.txt | sha256 `41f26b4d11300c44490ca6a8cd783690dbfe0c69875a258cee364bcebc93689b` (as claimed), 10 lines |
| SHA256SUMS | sha256 `ccfbab09af25ce5d2d50ee3c70e2cda28b0f77f4f087348f4137fef9cb87102f` |
| box-paths | node tools/checks/box-paths.ts PASS on the kit folder and on each of the three files |
| raw grep | the only hit is the standard L4 environment line of the paste (TMPDIR set to the system temp folder), byte-equal to the M1-2a paste L4 and passed by box-paths; no other hit |

## 2. Kit and spec audit

- L1 and L2 of the paste are byte-equal to the M1-2a r1 kit paste. L4 is byte-equal to the M1-2a L4 environment line.
- L3 go-line matches Done means: reader by r47 (stage, then project, then day; omission-only inherit; null, unknown string or wrong type warns lightingInvalid, skips that level, keeps the stored value); four engine-constant regimes in REGIMES in src/runtime/render/sun.ts, day the identity (exactly the M1-2a look), morning cool pale, evening golden amber, night darker blue; GL picks the same constants by a regime uniform; driver lighting default day; play resolves the regime, night wash 0.8 only at night, nightVariant swap through createMoonlit on night. It names the reader and regime tests, FLOOR 1488 to 1496, keeps the M1-2a stepped bands and GL equals JS with 0 px off by more than 2, makes no schema or version change, leaves night light pools, FX_LIGHT caps and the lite fallback to M1-2c, adds no maker lighting UI, and lists the do-not-touch paths and gh-pages.
- L5: guide sha256 207b7214... matches, "660 lines" matches; EA trial commit 6caecce1, tree 0dbe1df6 on 0eb65bac. L6 Base: 0eb65bac, a docs-only child of the M1-2a merge ec0a672a (PR #186), FLOOR 1488: correct. L8 lists exactly the 13 files of the Files table. L9 branch `step/m1-2b-r1-chatA` and the 3-file handback under handback/step-m1-2b/r1/. L10 Checks: 1496/0, FLOOR 1496, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- Doc alignment, read in the repo: docs/maker/data/project-format.md is r47. Line 353 (project.settings.lighting): day, morning, evening, night or absent; absent = "day"; null, unknown string or wrong type warns lightingInvalid, skipped, stored value kept (Law 10). Line 1080 (§6.5, stage.lighting): "Omission-only inherit: no null"; precedence stage.lighting, then project.settings.lighting, then "day"; invalid warns lightingInvalid, that level is skipped and the next level is used; kept as stored. Line 1810 (§13) lists lightingInvalid as a warning. handoff/change-notices/CN-033-horizon-lighting-effect-tier.md §2 lines 20-22 say the same ("Omission-only inherit. No null", the precedence chain, the invalid rule, Law 10) and that preset contents are engine constants, not stored. r30/r31 nightVariant (line 451): set on the day asset, the night asset must match geometry, a missing target, chain or cycle draws the day asset. The kit quotes these correctly and the code implements them. No drift.
- No CEO ruling is quoted or invented in the kit or paste.
- No stale or contradictory instruction.

## 3. origin/main and reference diff

- origin/main is `0eb65bacd20af67191380808f050f651d13c67af` (FLOOR 1488). gh-pages is `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. No step/m1-2b branch on origin.
- Reference diff sha256 `bc56513e2626260f1c4e47a6604306d9e56317a2ed0fe91d5abeebf728b80326` (569 lines); `git apply --check` passes on 0eb65bac and it applies cleanly.
- Applied tree `0dbe1df61fb11915ee9592d305a054bb8a4f7029`, as claimed. git status shows exactly the 13 files of the Files table.
- All blobs match the Files table: load index f278f00, lighting 45d182a, read-project f860f46, sun-gl c52ce61, raf-driver c1daa36, render index 83b1c6c, sun 283c9e4, FLOOR 9639a4c, lighting test 87b899f, lighting-regimes test 8cb2aed, art 132da3c, looks 85bbe61, page 9cee499.
- `bash scripts/step-size.sh 0eb65bac`: 332 changed lines (+305 -27), under the 400 cap. git diff --stat: 13 files, 305 insertions, 27 deletions.

## 4. Gates on the trial applied to 0eb65bac (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1496 tests, 1496 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1496, floor 1496) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | exit 0, no violations (202 modules, 571 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0; check:diff against 0eb65bac findings 0 |
| npm test | 1496 tests, 1496 pass, 0 fail |
| Empty-TMPDIR npm test | 1496 tests, 1496 pass, 0 fail; 0 entries left in the folder |
| lighting.test.ts | 3 tests, 3 pass |
| lighting-regimes.test.ts | 5 tests, 5 pass |
| sun.test.ts / sun-gate.test.ts | 6 / 6 pass; 2 / 2 pass |
| Checks r1 (checks-box-paths) | 7 tests, 7 pass |
| U4 gate line | "U4 gate: 22279 px off by more than 2, worst 42", unchanged from M1-2a |
| b2s smoke | Google Chrome 157.0.8103.78, ports 19641, 19642, 19643, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS @390 s 7 and s 1, @360 s 6 and s 1: 0 px off by more than 2, worst 1; HUD and page outside the board 0 px differ at 390 and 360 |

## 5. Code audit

- **lighting.ts (new):** `level` returns the value when the key is present and one of the four names; an absent key returns null silently; null, unknown string or wrong type pushes lightingInvalid (severity warning, the value as text) and returns null. `lightingOf` takes stage, then project settings, then LIGHTING_FALLBACK "day", and never writes. `lightingRows` checks project.settings.lighting at project.json#/project/settings/lighting and every loaded stage at its own path (stages/<id>.json#/lighting). Imports only ./types.ts, so the reader stays out of the runtime.
- **read-project.ts:** adds lightingRows to the report after warns; a warning never blocks (ok stays true). **index.ts:** exports LIGHTING_FALLBACK, LIGHTING_VALUES, lightingOf, lightingRows, LightingName.
- **Reader probes (node, demo fixture):** nothing stored: day, no warning. Project morning, stage evening, project night: each reads as itself. Project night with stage morning: morning. Project evening with stage null: evening, one warning at the stage path with detail "null". Project night with stage null: night, same warning. Both null: day, two warnings. ok true and stored files byte-identical in every case (Law 10).
- **sun.ts:** REGIMES holds day (identity: all scales 1, sky ink SKY.ink [214, 232, 255], tone [1, 1, 1], add [0, 0, 0]), morning, evening and night with the kit's values. sunTables scales glow, wash and vignette and their inks; the shaft level and sky band flags are computed as in M1-2a, so the band layout is the day's. sunApply scales the shaft gain and ink, scales the sky alpha and uses the regime sky ink, then applies tone and add before rint and clamp. Both take an optional regime, default LIGHTING_DEFAULT.
- **Day identity (node):** on a random 192x128 view with sky and a 20% top mask, the patched day output and the default-argument output equal the base 0eb65bac output with 0 channel differences. Morning, evening and night differ from base in 65338, 66339 and 71998 channels. Flags equal the day flags in every regime. On a flat grey input, 0 two-by-two checker patterns below the sky in every regime.
- **sun-gl.ts:** the same scales in the same order; `uniform int regime` picks each value through nested ternaries built from REGIMES, day as the innermost value; apply sets the uniform from regimeIndex (unknown name reads as day). One more uniform location, no new texture, buffer or allocation; capacity, fallback, pane and setup code unchanged.
- **raf-driver.ts:** new option lighting (default LIGHTING_DEFAULT) passed to look.apply. No new rAF, timer or clock; the single rAF loop is unchanged.
- **play-stage:** page resolves regime = lightingOf(docs.manifest, docs.stage) and passes it to the driver and litPlan. REGIME_WASH is WASH (0.5) for day, morning and evening and 0.8 for night. nightSwap maps a day asset to its nightVariant only when the target exists, is not itself, has no nightVariant of its own and matches kind and geometry; it is built only when the regime is night, and createMoonlit swaps the scene sheets. picturesFor also loads night art so swapped sheets have pictures (it adds night targets in every regime; small extra load, harmless).
- **Tests:** lighting.test.ts (3) covers absent = day, each value from project or stage, all 16 stage/project pairs, and seven invalid values on stage, project and both, with paths, ok true and unchanged stored files. lighting-regimes.test.ts (5) covers the regime list, day identity, distinctness, night darker, evening warmer, morning cooler, checker count 0 and flags equal to day, the shader uniform and constants, REGIME_WASH and nightSwap.
- **Build law:** one clock / rAF; UNIT and TILE pipes unchanged; no chess trees; own Maker entry and pack; no scope creep (13 files, all in the table); no schema or version change; touch untouched; per-art-pixel table-driven cost kept, mobile performance unchanged. Law 10 kept (reader only reads). Law 12: new `??` right sides are named (stagePath(id), LIGHTING_FALLBACK, DAY_REGIME[key], NO_ADD, LIGHTING_DEFAULT); the `?? null` sentinels in looks.ts shape() sit in tools/, outside check:law's src scope, and follow existing tools/play-stage use. Law 13: no new cache; createMoonlit's existing one-scene memo is reused. check:diff 0. src/core, src/sim and tools/export untouched.

## 6. Live Chrome (dev-built Maker, headless Google Chrome, touch; base 0eb65bac built and compared)

Lighting was written into the saved project's OPFS project.json / stage file, the maker reloaded, Continue, Test; camera x 0, y 0 at the default zoom. GL read-back and uploads came back as base64 buffers.

| Case | Stored | Regime uniform | Board vs base day | GL vs JS (regime), default zoom and s 1 |
|---|---|---|---|---|
| day | nothing | 0 | identical (390 dpr 1, 390 dpr 3, 360 dpr 1); 360 dpr 3 differs only in one 192x12 px animated patch that also differs between two base runs | 0 off > 2, worst 1 |
| morning | project morning | 1 | differs from base day on every board px (390 dpr 3: all but 2340 px); paler, cooler | 0 off > 2, worst <= 1 |
| evening | stage evening | 2 | differs from base day on every board px (390 dpr 3: all but 2340 px); golden amber | 0 off > 2, worst <= 1 |
| night | project night | 3 | differs from base day on every board px (390 dpr 3: all but 2340 px); darker blue-green | 0 off > 2, worst <= 1 |
| stage over project | project night, stage morning | 1 | same as morning (only the animated patch differs at 390) | 0 off > 2, worst <= 1 |
| stage null | project evening, stage null (kept null after Test) | 2 | identical to evening (360 dpr 1: only the animated patch) | 0 off > 2, worst <= 1 |

| View | GL capture, default zoom | GL capture, s 1 | Mean board RGB day / morning / evening / night | Board period-2 oscillation day / morning / evening / night | #recentre |
|---|---|---|---|---|---|
| 390x844 dpr 1 | s 2, 196x333 | 391x665 | 75.4/78.8/40.6; 74.9/82.3/50.0; 88.5/81.4/31.9; 42.9/52.6/45.0 | 3.99 / 3.97 / 3.82 / 4.26% (base day 3.99%) | 88.92x48, x 233.1 to 322.0, visible, in view, hit-tested |
| 390x844 dpr 3 | s 7, 168x285 | 1171x1993 | 86.8/89.2/41.8; 85.1/92.0/51.3; 101.2/92.3/32.8; 47.9/57.5/45.6 | 4.59 / 4.64 / 4.35 / 4.94% (base day 4.59%) | same |
| 360x800 dpr 1 | s 2, 181x311 | 361x621 | 81.1/84.2/41.2; 80.0/87.3/50.7; 94.8/87.0/32.4; 45.6/55.3/45.4 | 4.32 / 4.35 / 4.06 / 4.63% (base day 4.32%) | 88.92x48, x 207.1 to 296.0, same |
| 360x800 dpr 3 | s 6, 181x311 | 1081x1861 | 81.2/84.2/41.3; 80.0/87.3/50.7; 94.9/87.0/32.5; 45.6/55.3/45.4 | 4.31 / 4.35 / 4.08 / 4.63% (base day 4.32%) | same |

All 48 GL comparisons (6 cases x 4 views x 2 zooms): 0 px off by more than 2, worst 0 or 1. The non-day regimes' GL output compared with the day JS reference is off on every art pixel, so the comparison is regime-sensitive. Period-2 oscillation on the art-pixel grid stays at the day level in every regime, so no checker dots return. Overflow 0 / 0 and 0 console or page errors in every case and view. The demo stores no nightVariant, so the night swap is covered by the unit test and code audit only.

## 7. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK); .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim and tools/export: 0 changed paths against 0eb65bac
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, unchanged

## Notes (not blocking)

1. In lighting-regimes.test.ts test 3, the loop over the 32 sky rows builds a set of row colours but never asserts on it, so the test checks the shaft flags and checker count, not the sky rows. The flags comparison with day covers the band layout, and live Chrome shows flat stepped shafts in every regime.
2. picturesFor adds night art in every regime, not only at night; a small extra load with no visible effect.
3. The kit's Verification says the morning b2s run ended before the last checks printed (35 ok). Not reproduced here as a gate issue: the pinned smoke on the demo (day) passed 37 ok three times, and the live GL vs JS check covered morning directly.
4. The demo has no nightVariant art, so the live night case shows the night grade and wash only.

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; compare paste L1, L2 and L4 with the M1-2a paste; check L5, base, branch and handback; box-paths and raw grep.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 74 to 642; git apply --check and apply on 0eb65bac; write the tree; compare blobs with the Files table; bash scripts/step-size.sh 0eb65bac.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff (also against 0eb65bac); npm test; targeted lighting, regime and sun test files; Checks r1; npm test with TMPDIR at a fresh empty scratch folder, then count entries.
5. b2s smoke three times on distinct ports with the full Chrome path; pins and do-not-touch trees; node probes for reader warnings and fallbacks, day identity against base, flags and checkers.
6. Build the dev Maker from the patched tree and from base 0eb65bac, serve both, and in headless Chrome with touch at 390x844 and 360x800, dpr 1 and 3: New project, Continue, Create; for each case write lighting into the OPFS project and stage files, reload, Continue, Test; fix the camera at x 0, y 0 and the default zoom; screenshot and cut the board; read the regime uniform and compare GL read-back with the JS reference run with the expected regime at the default zoom and s 1; compare boards across cases and with base; measure period-2 oscillation on the art-pixel grid; check #recentre, overflow and errors.
