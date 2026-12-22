# QA branch review: Step M1-1k r1 (Part 1, shell chrome slice k: contextual radial wheel on tap-selected Units, Objects with Turn / Facing, and Tiles)

QA & Build Guard, 22 Dec 2026, 13:40 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch step/m1-1k-r1-chatA builds exactly the v2 kit that QA passed. Its six code blobs are byte-identical to the verified v2 kit blobs, with no drift. Commits, trees, parent chain, file list, step size, handback, every gate, 3x b2s smoke and the pins all check out. In live headless Chrome with touch at 390x844 and 360x800, both v1 must-fixes stay fixed (touch hold keeps the wheel open; the object wheel's Move finishes), and the unit, object and tile wheels, corner clamping, Turn / Facing and Undo behave as Done means says. No must-fix.

## 1. Git, diff, files and handback

| Item | Result |
|---|---|
| origin/main | 62ff7f80be702307c967881ee4c951deed31b217, the M1-1k kit commit (docs only, parent 0caa1277) |
| guide on main | docs/maker/steps/step-m1-1k.md sha256 d383b4bf37bf9264582732e270603cf33e5b0f765ad3b1557129e1517b7d51b7 (v2 kit) |
| kit review on main | docs/qa/step-m1-1k-r1-kit-review.md sha256 b4d0126a192e8449cb12747650241ee37f63b9ad12e8dcb7f8198cd2fca8c3cd (v2 kit review) |
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, untouched |
| code head | 415b87ec369909d46f1a7fdec8554199ca5d8c5b, tree 305ace378b0c23729269880c1823652d7ab55847, parent 62ff7f80 |
| tip | 8e82fc472a67325c0169583b186fc2cc7f5a0177, tree 014162ff9a71c70147acf03d3c0a211164f5fb27, parent 415b87ec |
| commits | 2; merge-base with origin/main is 62ff7f80 |
| authors | author and committer G-TileEngine noreply on both commits |
| files 62ff7f80 to tip | 9: the 6 Files-table files in the code commit, and the 3 handback files in the tip commit |
| docs | unchanged between 62ff7f80 and the tip; guide not edited |

Blobs at the code head and the tip, all byte-identical to the verified v2 kit:

| File | Branch blob | v2 kit blob | Match |
|---|---|---|---|
| tests/FLOOR | 00b89bd | 00b89bd | yes |
| tests/tools/m1-1k-radial.test.ts | c971bb5 | c971bb5 | yes |
| tools/maker/app.css | 9290b22 | 9290b22 | yes |
| Maker home module (tools/maker, home.ts) | d6de037 | d6de037 | yes |
| tools/maker/radial.ts | 008f91b | 008f91b | yes |
| tools/maker/stage.ts | 7028067 | 7028067 | yes |

- bash scripts/step-size.sh 62ff7f80: 347 changed lines (+338 -9), 150-400 normal, under the 350 target and the 400 cap.
- tests/FLOOR is 1514.
- Build law: no new requestAnimationFrame, timer or clock in added lines; F1 (no triple-dot or play-triangle) and P2 (no "kind === ") clean; check:law and check:state OK. Maker only, no engine, schema, version or stored-field change. No scope creep.

Handback, handback/step-m1-1k/r1/:
- HANDBACK.md blob a2e1e88e, sha256 1095541f...a785cc, 69 lines; changed-files.txt blob c159a6ce, sha256 d174f9f9...521afb, 6 lines; stat.txt blob 7012d3ce, sha256 1a0ede13...7400d, 7 lines.
- Claims match what QA measured: base 62ff7f80, code head 415b87ec, tree 305ace37, 6 changed files, green 1514/0 floor 1514, tools tsc 0, step size 347 (+338 -9), Checks r1 7/7, b2s 37 ok SMOKE PASS with worst 1 and HUD 0 px, pins, test sha256 6b093a27 and blob c971bb5, gh-pages 081c9b94.
- changed-files.txt and stat.txt match git.
- The handback says the smoke ran on a Chromium headless shell because that machine had no google-chrome on PATH; that is disclosed. QA reran the smoke on Google Chrome 157 with the same result.
- The handback says npm ci was not re-run there; QA ran npm ci fresh.
- Every file:line cite in the Helpers section points at the named code.
- box-paths PASS on the handback folder; raw grep 0 hits; handback-paths 0 hits.

## 2. Gates on the tip 8e82fc47

| Gate | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1514 tests, 1514 pass, 0 fail, 0 skipped; check:floor OK (pass 1514, floor 1514); check:diff findings 0 (base 62ff7f80); exit 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint | exit 0 |
| depcruise | 0 violations (202 modules) |
| check:state / check:law | OK / OK |
| npm test with TMPDIR at a fresh empty folder | 1514 pass, 0 fail, 0 leftover entries |
| checks-box-paths | 7/7 |
| m1-1k-radial | 5/5 |
| b2s smoke, Google Chrome 157, ports 19661, 19662, 19663 | each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS, worst 1; HUD outside the board 0 px differ at 390 and 360; b2s SHA256SUMS all OK |

Pins, all unchanged: body.ts blob 4977e22c; core-types.ts sha256 897d51db; b2s SHA256SUMS cb9e37b4; .dependency-cruiser.cjs blob 6fa4688e; package.json sha256 577a9e44; scripts/check-law.sh sha256 2f133fa9; gh-pages 081c9b94. Do-not-touch trees equal on base and tip: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 3. Live headless Chrome (touch, dev Maker built from the tip)

Both sizes, Demo unless noted.

Touch hold (about 0.8 s, CDP touch events):

| Size | Target | Wheel after finger lift | Later tap outside | Wedge after hold |
|---|---|---|---|---|
| 390x844 | tile 2,7 | tile wheel open, 58x58, hits 55555 | closes | Add opens "Add here"; Close closes |
| 390x844 | Knight 0,8 | unit wheel open, 58x58, hits 555555 | closes | Details opens "Knight · Your team" |
| 390x844 | oak 4,2 | object wheel open, 58x58, hits 55555 | closes | Details opens the placed-object sheet |
| 360x800 | tile 2,7 | tile wheel open, 58x58, hits 55555 | closes | Add opens "Add here"; Close closes |
| 360x800 | Knight 0,8 | unit wheel open, 58x58, hits 555555 | closes | Details opens "Knight · Your team" |
| 360x800 | oak 4,2 | object wheel open, 58x58, hits 55555 | closes | Details opens the placed-object sheet |

The event log shows the click after each hold landing on s:rad:close, swallowed. After each hold-opened wheel closed, a normal tap opened the wheel again and a normal tap outside closed it.

Object wheel Move:

| Size | Step | Result |
|---|---|---|
| 390x844 | oak 4,2, Move | "Moving object · Tap a tile" with Cancel |
| 390x844 | tap 2,7 | oak at 2,7; chip cleared; no sheet; no wheel |
| 390x844 | Undo | oak back at 4,2 |
| 390x844 | oak 4,2, Move, Cancel | chip cleared; oak at 4,2; next tap on 2,7 opens the tile wheel |
| 360x800 | oak 4,2, Move | "Moving object · Tap a tile" with Cancel |
| 360x800 | tap 2,7 | oak at 2,7; chip cleared; no sheet; no wheel |
| 360x800 | Undo | oak back at 4,2 |
| 360x800 | oak 4,2, Move, Cancel | chip cleared; oak at 4,2; next tap on 2,7 opens the tile wheel |

Wheels and wedges:
- Tap-opened: Knight and NPC unit wheels (6 wedges, "What do they do?" first), oak and house object wheels, tile 2,7, Demo corners 0,0, 5,0, 5,8, Empty corners 0,0, 13,0, 0,17, 13,17. All wedges 58x58, 5 of 5 hit points, inside the viewport, below the header and above the dock, overflow 0. Clamped centres as in the kit reviews (left 96, right 294 at 390 and 264 at 360, bottom 672 at 390 and 628 at 360).
- Knight: "What do they do?" and Edit open Unit Studio; Details opens "Knight · Your team"; Move shows "Moving Knight · Tap a tile"; Test opens Test; Remove removes. NPC: "What do they do?" opens "Crate placed: What do they do?"; the other wedges as for the Knight.
- Oak: Blocks sets blocks true and keeps the wheel open; Details opens the placed-object sheet; Remove leaves 3 objects.
- Tile: Add and Unit open "Add here"; Paint opens the Paint drawer; Object opens the Objects drawer.
- Turn / Facing on house-1 (dev write to the 4-facing sheet): stores W, N, E, S with the wheel open; Undo taps give S (first tap also closes the wheel), E, N, W, then no facing.
- 0 console or page errors in every run.

## Notes (not blocking, carried from the v2 kit review)

1. The flag that swallows the click after a hold is cleared only by the next pointerdown, so a click without a pointerdown (keyboard Enter or Space) straight after a touch hold would be swallowed once.
2. With an object Move pending, a tap on a unit's tile moves the object onto it; this is the existing object move rule.
3. While the wheel is open, the first tap on Undo only closes the wheel.

## Repro

1. Fresh anonymous clone; read origin/main, gh-pages and the branch; check guide and kit review hashes on main.
2. Check commits, trees, parents, authors; list changed files from 62ff7f80 to the tip and per commit; compare the six blobs with the v2 kit Files table; bash scripts/step-size.sh 62ff7f80.
3. Read the handback files; box-paths, raw grep and handback-paths; check the cites.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law; checks-box-paths; m1-1k-radial; npm test with TMPDIR at a fresh empty folder; b2s smoke three times on distinct ports; pins and do-not-touch trees.
5. Build the dev Maker from the tip, serve it, and in headless Chrome with touch at 390x844 and 360x800: touch-hold tile 2,7, Knight 0,8 and oak 4,2, then tap outside or a wedge; oak, Move, 2,7, Undo, and Cancel; tap-open the unit, object and tile wheels and corner cells and measure wedges; tap each wedge; Turn / Facing and Undo.
