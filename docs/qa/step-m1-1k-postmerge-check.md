# QA post-merge check: Step M1-1k r1 (PR #191, contextual radial wheel on tap-selected Units, Objects with Turn / Facing, and Tiles)

QA & Build Guard, 22 Dec 2026, 14:05 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. Nothing pushed, merged or published.

## Verdict: PASS

origin/main dfe2fc5e is the merge of PR #191. Its tree is identical to the QA-reviewed branch tip 8e82fc47, with 0 diff. Every gate, the b2s smoke, the pins and the live touch spot-check pass on the merged main.

## 1. Merge commit

| Item | Result |
|---|---|
| origin/main | dfe2fc5e79194c97e39d6536c4d45cf53352e9e9, "Merge PR #191: feat(maker): Part 1 Step M1-1k r1", committed 13:48 London (UTC+0) |
| parents | 62ff7f80be702307c967881ee4c951deed31b217 and 8e82fc472a67325c0169583b186fc2cc7f5a0177, as claimed |
| tree | 014162ff9a71c70147acf03d3c0a211164f5fb27, the same tree as the reviewed tip 8e82fc47 |
| git diff 8e82fc47..dfe2fc5e | empty |
| author / committer | G-TileEngine noreply on the merge and both branch commits |
| git diff 62ff7f80..dfe2fc5e --stat | 9 files, 420 insertions, 9 deletions: the 6 Files-table files (FLOOR, m1-1k-radial test, app.css, the Maker home module, radial.ts, stage.ts) and the 3 handback files under handback/step-m1-1k/r1/ |
| blobs on main | FLOOR 00b89bd, m1-1k-radial c971bb5, app.css 9290b22, Maker home module d6de037, radial 008f91b, stage 7028067, all the verified v2 kit blobs |
| step size | bash scripts/step-size.sh 62ff7f80: 347 changed lines (+338 -9) |
| guide / kit review on main | guide sha256 d383b4bf...51b7; kit review sha256 b4d0126a...f9e2 (v2) |
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, untouched |

## 2. Gates on dfe2fc5e

| Gate | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1514 tests, 1514 pass, 0 fail, 0 skipped; check:floor OK (pass 1514, floor 1514); exit 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint | exit 0 |
| depcruise | 0 violations (202 modules) |
| check:state / check:law | OK / OK |
| check:diff | 0 findings against 62ff7f80 (the default run on main also reports 0) |
| npm test with TMPDIR at a fresh empty folder | 1514 pass, 0 fail, 0 leftover entries |
| checks-box-paths | 7/7 |
| m1-1k-radial | 5/5 |
| b2s smoke, Google Chrome 157, ports 19671, 19672, 19673 | each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS, worst 1; HUD outside the board 0 px differ at 390 and 360; b2s SHA256SUMS all OK |
| handback box-paths | PASS |

Pins, all unchanged: body.ts blob 4977e22c; core-types.ts sha256 897d51db; b2s SHA256SUMS cb9e37b4; .dependency-cruiser.cjs blob 6fa4688e; package.json sha256 577a9e44; scripts/check-law.sh sha256 2f133fa9; gh-pages 081c9b94. Do-not-touch trees equal on 62ff7f80 and main: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 3. Live headless Chrome touch spot-check (dev Maker built from dfe2fc5e, Demo)

| Size | Check | Result |
|---|---|---|
| 390x844 | touch hold about 0.8 s on tile 2,7 | tile wheel open (Add, Paint, Object, Unit, Close), wedges 58x58, overflow 0; a tap outside closes it |
| 390x844 | tap Knight 0,8 / oak 4,2 | unit wheel / object wheel open, 58x58, overflow 0 |
| 390x844 | oak 4,2, Move, tap 2,7 | "Moving object · Tap a tile"; oak moves to 2,7; chip cleared; no "Add here" |
| 390x844 | Undo | oak back at 4,2 |
| 360x800 | touch hold about 0.8 s on tile 2,7 | tile wheel open, wedges 58x58, overflow 0; a tap outside closes it |
| 360x800 | tap Knight 0,8 / oak 4,2 | unit wheel / object wheel open, 58x58, overflow 0 |
| 360x800 | oak 4,2, Move, tap 2,7 | oak moves to 2,7; chip cleared; no "Add here" |
| 360x800 | Undo | oak back at 4,2 |

0 console or page errors in every run.

## Notes (not blocking, carried from the branch review)

1. The flag that swallows the click after a hold is cleared only by the next pointerdown, so a click without a pointerdown (keyboard Enter or Space) straight after a touch hold would be swallowed once.
2. With an object Move pending, a tap on a unit's tile moves the object onto it; this is the existing object move rule.
3. While the wheel is open, the first tap on Undo only closes the wheel.

## Repro

1. Fresh anonymous clone; read origin/main and gh-pages; check parents, tree, author and committer; git diff 62ff7f80..dfe2fc5e --stat; git diff 8e82fc47..dfe2fc5e; compare blobs; bash scripts/step-size.sh 62ff7f80.
2. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff against 62ff7f80; checks-box-paths; m1-1k-radial; npm test with TMPDIR at a fresh empty folder.
3. b2s smoke three times on distinct ports; pins and do-not-touch trees.
4. Build the dev Maker from dfe2fc5e, serve it, and in headless Chrome with touch at 390x844 and 360x800: touch-hold tile 2,7 and tap outside; tap the Knight and the oak; oak, Move, 2,7, Undo; watch console and page errors.
