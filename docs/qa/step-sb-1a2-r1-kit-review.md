# SB-1a2 r1 Kit Re-review (v2 rework) — Bake Sketchbook recipe picker

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-30 (Europe/London)
- **Kit:** sb-1a2-v2/
- **Base:** origin/main 8801bfaa3229f3006434ce0921a54ae44d4bc4af
- **Previous review:** step-sb-1a2-r1-kit-review.md, unchanged (sha256 eaab035d95b6211ff6617bdb6d48d616443628ad70afe568d20fb6e2334c0465).

## Verdict: OK TO SEND

M1 (circular dependency) is **fixed**. No must-fix items. This was the one allowed rework round; nothing needs to be escalated.

## 1. Kit, tree, size and Files table

| File | Lines | sha256 | SHA256SUMS |
| --- | ---: | --- | --- |
| step-sb-1a2.md | 629 | a7584695b746a1145ba3c006d2ef329d3df98d32cf4ceba174b67caaff0fd1df | OK |
| paste-chatA.txt | 10 | 2c3a86287ff0c859c926628cb2b59788b22e75828f3690aae8fbae25eb651d65 | OK |

- Fresh anonymous clone at base 8801bfaa; reference diff applied cleanly.
- git write-tree = 7da62be7c7fb2d8e1c5078104111783cc718a8d7 — exact match.
- bash scripts/step-size.sh 8801bfaa3229f3006434ce0921a54ae44d4bc4af → 348 changed lines (+327 -20). The Size line and the Done means line both say 348 (+327 -20). No stale 346 count remains.
- tests/FLOOR = 1758.
- Files table: 7/7 blobs and line counts match.

| Path | Lines | Blob |
| --- | ---: | --- |
| tools/maker/sketchbook-picker.ts | 122 | 77d09792a47c20a903552606d1de73aae76686e7 |
| tools/maker/sketchbook.ts | 215 | 21bdbf9e2c1801084ae37578605d207ef911dad4 |
| tools/maker/home.ts | 865 | e59ca8475549d34d2ea46d5a43149e48426b75de |
| tools/maker/app.css | 357 | f9d851dd7debe8fed2ae13e1446b721fbceb4cb8 |
| tests/tools/sb-1a-sketchbook.test.ts | 103 | aa56394bf2f92d89b0679f12086f5f08433d3315 |
| tests/tools/sb-1a2-picker.test.ts | 106 | 03525c9c3a9d13ad13d06a37b28bb14d61d7ded2 |
| tests/FLOOR | 1 | 11ad8113c23abb178fc61af4fc94af676447e5f7 |

- No changed file ends with a trailing blank line. Paste lines 1 and 2 are unchanged and correct; **Done means:** is present.

## 2. M1 fixed and scope of the rework

- npx depcruise --config .dependency-cruiser.cjs src tools → exit 0, no dependency violations found (426 modules, 1427 dependencies cruised). v1 had reported the circular error over 426 modules and 1428 dependencies.
- npx depcruise --config .dependency-cruiser.cjs src → exit 0, no dependency violations found (224 modules, 658 dependencies cruised).
- tools/maker/sketchbook-picker.ts:1-3 holds its only imports; sketchbook-picker.ts no longer refers to sketchbook.ts at all.
- SketchRecipeItem and Canvas2DLike are declared at tools/maker/sketchbook-picker.ts:4 and tools/maker/sketchbook-picker.ts:5.
- tools/maker/sketchbook.ts:8 imports both types from ./sketchbook-picker.ts, and tools/maker/sketchbook.ts:11 re-exports them.
- The Done means list and the paste **Gates:** line both include npx depcruise --config .dependency-cruiser.cjs src tools exiting 0.
- Comparing the applied v1 tree (f7ff78d421adbd439c4fe7f41af31ca4ee9edaa3) with the applied v2 tree: only tools/maker/sketchbook-picker.ts and tools/maker/sketchbook.ts changed, solely to move and re-export those two types.

Guide and paste differences v1 → v2:
1. Guide: one implementation note describing where the two types live and that the picker does not import ./sketchbook.ts (M1).
2. Guide: added the src tools depcruise requirement to Done means (M1).
3. Guide metadata: trial tree, size 348 (+327 -20) in both Size and Done means, trial commit, two Files-table rows, reference-diff heading, and shifted diff index/hunk headers.
4. Paste: guide-integrity line (629 lines and new sha256) and the added depcruise command in **Gates:**.

Nothing else changed. The UX v2 §3.3–3.6 quote is unchanged: 37/37 non-blank lines match docs/maker/bake-sketchbook-1c4-ux-v2.md lines 81–125 in both v1 and v2.

## 3. Standard gates

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npx tsc --noEmit -p tsconfig.json | exit 0 |
| npx tsc -p tools/tsconfig.json --noEmit | exit 0 |
| npm run green | exit 0; 1758 tests, 1758 pass / 0 fail; check:floor OK (pass 1758, floor 1758); eslint 0; check:state OK; check:law OK; check:diff findings: 0 |
| npm run check:diff (separate run) | check:diff findings: 0 |
| Focused suites (sb-1a-sketchbook, sb-1a2-picker, f1-look-kit, f4a-tools, maker-law) | 30 pass / 0 fail |
| Permanent pins | 7/7 unchanged |
| b2s SHA256SUMS | 4/4 OK |
| Goldens | tests/tools/golden, data/recipes and data/templates unchanged; tests/tools/golden/demo-parity.json sha256 90dde42a3f1aeec4845ea3d5997e1f6bf06b9ec039bc070309d4eb4a49a86839 |
| src/, scripts/, package files, tools/play-stage | unchanged → no phone rows required |
| Added-line scans | 0 requestAnimationFrame, 0 network/AI calls, 0 kind ===, 0 raw CSS colour literals |

## 4. Smokes and check 11

All runs were solo and sequential, on distinct free ports, avoiding 6081 and 5903. Check 11 input: zoom walk from s 18 down to 5 and back (27 steps). p95 is the proxy frame time over 110 frames.

| Run | Port | Result | Check 11 @390 | Check 11 @360 |
| --- | ---: | --- | --- | --- |
| b2s 1 | 9111 | 37 ok / 0 FAIL, SMOKE PASS | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1216x2048 unchanged; p95 2.60 ms | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1088x1920 unchanged; p95 2.80 ms |
| b2s 2 | 9112 | 37 ok / 0 FAIL, SMOKE PASS | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1216x2048 unchanged; p95 3.10 ms | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1088x1920 unchanged; p95 2.60 ms |
| b2s 3 | 9113 | 37 ok / 0 FAIL, SMOKE PASS | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1216x2048 unchanged; p95 2.90 ms | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1088x1920 unchanged; p95 2.10 ms |
| f4b1 | 9114 | 14 ok / 0 FAIL, SMOKE PASS | — | — |

- EA's reported single failure (check 11 @390, 2D canvas resizes 4, p95 4.10 ms) did not reproduce. 0 of 3 runs failed check 11, so no fourth run was needed. Non-blocking flake note.
- Scope: the rework between v1 and v2 touches only tools/maker (two files, type declarations only). The whole slice against base touches tools/maker plus two test files and tests/FLOOR. No src/ or play-stage file changed in either case.
- A Maker change to the preview during Test could in principle affect what a browser view shows, but the b2s smoke builds a play page, and the built play-stage (193 files) and play-game outputs are byte-identical between v1 and v2; only the output folder stamp differs. No play-stage or play-game file mentions the Sketchbook modules. The type-only rework cannot affect play-stage resizes.

## 5. Visual spot-check

Built Maker, fresh demo project → More → Bake Sketchbook, touch taps. Boxes are [x, y, w, h, right, bottom] in CSS px.

| Viewport | Closed recipe button | Closed Bake | Open picker sheet | Open close button |
| --- | --- | --- | --- | --- |
| 390×844 DPR 3 | [25, 98, 270.56, 48, 295.56, 146] | [12, 782, 366, 52, 378, 834] | [0, 220, 390, **624**, 390, 844] | [334, 242, **44**, **44**, 378, 286] |
| 360×800 DPR 3 | [25, 98, 240.56, 48, 265.56, 146] | [12, 738, 336, 52, 348, 790] | [0, 210, 360, **590**, 360, 800] | [304, 232, **44**, **44**, 348, 276] |
| 360×800 DPR 1 | [25, 98, 240.56, 48, 265.56, 146] | [12, 738, 336, 52, 348, 790] | [0, 210, 360, **590**, 360, 800] | [304, 232, **44**, **44**, 348, 276] |

Other closed controls:
- 390×844: back [16, 16, 48, 44, 64, 60]; zoom 1×, 2×, 4×, Grid and Foot all at y=705, h=44, bottom=749, widths 58.66, 58.67, 58.67, 68, 68, spanning x=25 to right=365.
- 360×800 (both DPR): back [16, 16, 48, 44, 64, 60]; the same five controls at y=661, h=44, bottom=705, widths 55.33, 55.34, 55.33, 58, 58, spanning x=25 to right=335.
- Open recipe row (Moss Crate, ✓ Current): [14, 309, 362, 78, 376, 387] at 390; [14, 299, 332, 78, 346, 377] at 360.

In all six states: 0 controls outside the viewport, 0 controls smaller than 44 px, 0 overlaps, 0 clipped text, no sheet overflow, no page scroll, 0 nested studio sheets. Background rgb(255, 255, 255), calm r62 look. 0 console/page errors. 0 idle requestAnimationFrame calls over 600 ms with the sheet closed and open. Escape closed the picker and returned focus to sb:pick:open on all three viewports.

Decoded PNG pixels (Pillow):
- Image sizes: 1170×2532, 1080×2400, 360×800.
- Closed preview canvas crop (76×108 CSS px; y=371.5 at 390, y=349.5 at 360): 16 distinct colours on every viewport; dominant colour (142, 98, 50). Other pixels: 54864 at each DPR 3 viewport and 6096 at DPR 1. The Moss Crate is drawn.
- Open sheet: the Moss Crate row's dominant colour is (255, 243, 196), the selected highlight. The left thumbnail area of that row has 169, 166 and 62 distinct colours (390 DPR 3, 360 DPR 3, 360 DPR 1). The thumbnail canvas itself is 48×48 with 1623 non-transparent pixels on every viewport.
- Bottom-centre pixel is (255, 255, 255) in every screenshot.

All six screenshots were inspected inline and look correct: rounded Bake button fully visible, chevron flips when open, close button fully inside, no overlap or clipping. Saved with mode 444 in sb-1a2-qa-shots-v2/:
- 390x844-dpr3-closed.png, 390x844-dpr3-open.png
- 360x800-dpr3-closed.png, 360x800-dpr3-open.png
- 360x800-dpr1-closed.png, 360x800-dpr1-open.png

## Non-blocking notes

1. Check 11 flake reported by EA did not reproduce in 3/3 runs.
2. Carried from v1: a project containing a valid moss-crate@1 plus an unparseable recipes/broken@1.json still fails to parse the project. This does not block SB-1a2.
3. The trial commit named in the guide was not checked; the git write-tree result was verified directly.
