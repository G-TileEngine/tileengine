# QA post-merge check: Step M1-1i r1 (Part 1, shell chrome slice i: collapsible side rail, Lighting lens, Project Settings and Theme), PR #189

QA & Build Guard, 22 Dec 2026, 02:52 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no locked kit or earlier review doc was edited. Nothing pushed, merged or published.

## Verdict: PASS

The merge commit f4de4b21 on origin/main has tree feba4ac1, identical to the reviewed branch tip 21459c8e, and the diff between them is empty. Every gate passes on f4de4b21. In headless Chrome at 390x844 and 360x800 (touch), the Maker built from f4de4b21 shows the right-edge rail tab and the four lens buttons at 44x44 with no overlap, tucks the rail away while the painting chip is up and brings it back after Done, stores stage Night and removes it on Inherit with Undo restoring it, and draws Project Settings as one studio sheet at (0, 0) with no horizontal overflow. Dark and Light survive a reload. 0 console or page errors.

## 1. Git and merge integrity

| Ref | Value |
|---|---|
| origin/main | f4de4b215e7d2b964b1918ad175fb59f884e1632, "Merge PR #189: feat(maker): Part 1 Step M1-1i r1 ...", 22 Dec 2026 02:24 London |
| parents | ed4c581afad007a425c1c9a5155561312109bb7b + 21459c8ee4800ce059f2f3400b752b6276e0991e |
| tree | feba4ac1f2e2360277d0ec9ebd2b38f243528e50, equal to 21459c8e tree feba4ac1f2e2360277d0ec9ebd2b38f243528e50 |
| origin/gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b (untouched) |
| refs/pull/189/head | 21459c8ee4800ce059f2f3400b752b6276e0991e |

- All refs match the Chief Of Staff claims; git ls-remote at the end still shows main f4de4b21 and gh-pages 081c9b94.
- git diff 21459c8e..f4de4b21 is empty.
- git diff --name-status ed4c581a..f4de4b21: exactly 12 files, the 9 Files-table files (tests/FLOOR, f2a2-menu-kit test, m1-1i-rail test, app.css, game-menu.ts, home.ts, index.html, rail.ts, stage.ts) plus handback/step-m1-1i/r1/HANDBACK.md, changed-files.txt and stat.txt.
- The 9 blobs on main equal the Files table: FLOOR 4eb2302, f2a2-menu-kit c73d835, m1-1i-rail 85ee36a, app.css 75b8c33, game-menu 46e8031, home 2181048, index.html 09a2f85, rail 0d911f9, stage 25bfd93.
- The merge commit and both branch commits (16875420, 21459c8e) use the noreply author and committer.
- bash scripts/step-size.sh ed4c581afad007a425c1c9a5155561312109bb7b: 349 changed lines (+337 -12), 150-400 normal.
- node tools/checks/box-paths.ts on handback/step-m1-1i/r1: PASS.
- tests/FLOOR is 1505.

## 2. Gates on f4de4b21 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1505 tests, 1505 pass, 0 fail, 0 cancelled, skipped or todo; check:floor OK (pass 1505, floor 1505); check:diff 0 findings; exit 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint / depcruise | exit 0 / 0 violations (202 modules, 571 dependencies) |
| check:state / check:law | OK / OK |
| check:diff against ed4c581a | 0 findings |
| npm test with TMPDIR at a fresh empty scratch folder | 1505 pass, 0 fail, 0 leftover entries |
| m1-1i-rail + f2a2-menu-kit | 9 tests, 9 pass |
| checks-box-paths | 7/7 |
| b2s smoke, Google Chrome 157, ports 19471, 19472, 19473, sequential | each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS, 0 px off by more than 2, worst 1, at 390 and 360; HUD outside the board 0 px differ at 390 and 360; b2s SHA256SUMS all OK |

Pins, all unchanged: body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6; core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; .dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780; package.json 577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25; scripts/check-law.sh 2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f. Do-not-touch trees equal on ed4c581a and f4de4b21: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 3. Live headless Chrome on f4de4b21 (touch, Maker built from main)

| Check | 390x844 | 360x800 |
|---|---|---|
| Rail tab, shut | 346,120 44x44, hit self | 316,120 44x44, hit self |
| Tab overlap with 4 pills, Recentre, 6 dock slots | 0 | 0 |
| Open: 4 lens buttons | 44x44 at x 340, y 170 / 220 / 270 / 320, all hit self | 44x44 at x 310, same y, all hit self |
| Lens overlap | 0 | 0 |
| Page overflow | 390 / 390 | 360 / 360 |
| Painting chip up | no rail; Done 299.5,706 64.5x48, hit s:done | no rail; Done 269.5,662, hit s:done |
| After Done | rail returns open with its lens panel | same |
| Project Settings | 1 .sheet.studio, 0 nested, 0,0 390x876 | 1, 0 nested, 0,0 360x832 |
| Back to Stage | 32,32 160.8x44, hit self; returns to stage | same |
| Settings overflow | 390 / 390 | 360 / 360 |

- Lighting (saved files read from the browser store): start absent, lit-day. Stage Night stores "night" (lit-night); project Evening saves while the stage stays night (lit-night); Inherit removes stage.lighting (absent) and the tint follows the project (lit-evening); Undo puts stage Night back (lit-night). Stage Night and project Evening survive a reload and Continue; the rail is shut after reload.
- Theme: at start with nothing stored, data-theme light. Dark: stored "dark", rgb(15, 18, 24), kept after reload. Light: stored "light", rgb(244, 245, 247), kept after reload.
- 0 console or page errors in both runs.

## 4. Review doc

The branch review step-m1-1i-r1-review.md is still mode 444 with sha256 1d3e3050d7a26b3b76e441a18185e00c4c15098585c5011dd88c5423f2790c3a.

## Repro

1. Fresh anonymous clone; read origin/main, its parents and tree, gh-pages and the branch tip tree; git diff 21459c8e..f4de4b21; git diff --name-status ed4c581a..f4de4b21; compare blobs with the Files table; check authors; bash scripts/step-size.sh ed4c581a; box-paths on the handback.
2. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; npm test with TMPDIR at a fresh empty scratch folder; targeted suites; checks-box-paths.
3. b2s smoke three times on distinct ports; pins and do-not-touch trees.
4. Build the Maker from f4de4b21, serve it, and in headless Chrome with touch at 390x844 and 360x800: Demo, Continue, Create; measure the rail tab and lens buttons; painting chip and Done; Lighting lens Night, project Evening, Inherit, Undo; Game menu, Project Settings; Theme dark and light with reload.
