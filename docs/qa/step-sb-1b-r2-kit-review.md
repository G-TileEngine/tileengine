# Step SB-1b r2 Kit Review — Roll 4 Variants strip, and the Phase 1c.4 v4 docs amendment

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-30 (Europe/London)
- **Kit:** sb-1b-r2-v2/ (sb-1b-r2/ ignored, as instructed)
- **Docs:** sb-1b-docs-v2/, compared with the v3 amendment sb-1b-docs/ that QA passed earlier
- **Base:** 1b798218acfa7abae6532481d38c87c2a3636a3e
- **Method:** fresh anonymous clone, EA's verify scripts and lock not used, smokes run solo and one after another. Line citations are from the applied source only.

## Verdicts

- **Kit: OK TO SEND**
- **Docs: OK TO SEND**

No must-fix in either.

## 1. Kit integrity

| Check | Result |
| --- | --- |
| Guide step-sb-1b.md | 387 lines, sha256 7981e2a28b927cf18c12bfd9a13ffe019824a2c70a89c41840c0b644be22cb40 — matches claim |
| Paste paste-chatA.txt | sha256 abaf46ee5887799f88a795da536c278b5c0d544b727261bcd329147267762cec — matches claim |
| SHA256SUMS | step-sb-1b.md: OK; paste-chatA.txt: OK |
| Fresh clone at 1b798218, guide diff applied with git apply --index | git write-tree = 05e48669a68aaf053c857e014d405b236b1b3b83 — exact match |
| Step size | step-size: 188 changed lines (+178 -10) against 1b798218: 150-400: normal — matches claim, within the 350 target |
| Reference diff embedded in the guide | identical to the applied diff (the guide fence adds one blank line before its closing fence) |
| tests/FLOOR | 1769 |
| tools/maker/home.ts | identical to base |
| src/ changes | none |

| File | Delta | Blob | Guide Files table |
| --- | --- | --- | --- |
| tests/FLOOR | +1 −1 | ff5a5069a753e1f0f6cbf0cd01c5f3fc74029be5 | matches |
| tests/tools/sb-1b-roll-ref.test.ts (new) | +99 −0 | ef885ad1354231be84a2c70286ca83776da0a6b3 | matches |
| tools/maker/app.css | +13 −3 | a43b31cb78397a11beb11ae5fc19d5d9625f11b0 | matches |
| tools/maker/sketchbook-roll.ts (new) | +44 −0 | f430ccc2d78bcbdc7dbdd80831be4d7e4291d846 | matches |
| tools/maker/sketchbook.ts | +21 −6 | 99a806d539db559b0e35a0ed9719eb93d73aa405 | matches |

**Paste vs guide:** the paste names the guide as 387 lines with sha256 7981e2a2…cb40, base 1b798218, FLOOR 1769, 4 tests, branch step/sb-1b-r2-chatA, and rulings R1, R2, R4, R6, R7 and R9. Its scope matches the guide: Roll 4 strip and thumb bar, no reference row, no file input, no decode, no tab bar. Consistent.

### Diff against the r1 v1 kit (sb-1b/, trial tree 784600f08976b8f91a50bf32a42f9a321ff9c81a)

The r1 v1 diff was applied in a separate worktree, and the two applied trees were compared file by file.

- **tools/maker/home.ts:** r1's reference change listener is gone, and the file is back to base.
- **tools/maker/sketchbook-roll.ts:** removed the reference decode (`decodeImageFile`, `decodeRefPixels`, `shortName`, `SketchRef`, the bitmap and canvas types), `refRowHtml`, `rampLabel`, and the defaults `maxRefName` and `emptyName`. `mountRollAndRef` became `mountRoll`, which draws only the roll canvases. `pickRollSlot`, `cardHtml`, `rollStripHtml` and `drawTo` are byte-identical to r1.
- **tools/maker/sketchbook.ts:** removed `ref` state, `sketchSetRef` and `sketchRefError`, and the `refRowHtml(state.ref)` insertion. It calls `mountRoll`. The roll, pick and recipe-switch logic is otherwise the same as r1.
- **tools/maker/app.css:** removed the eight `.sb-ref-*` rules. The comment now reads "Roll 4 Variants strip". The Roll 4 and thumb-bar rules are unchanged.
- **tests:** removed the reference decode test. The first test now asserts that there is no reference row (`sb-ref-row|data-sb-ref`). The roll-canvas mount assertions moved into the Roll 4 test. 5 tests became 4, and FLOOR went from 1770 to 1769.

Every change is a removal of the reference row and decode, or follows from that removal, which is what R6 states. No new behaviour was added.

### Dead code after the reference removal

- No reference leftovers in the changed files. The only match is the test's assertion that the reference row is absent (tests/tools/sb-1b-roll-ref.test.ts:27). app.css and home.ts have no `sb-ref`.
- Exports: `runRoll4`, `pickRollSlot`, `rollStripHtml` and `mountRoll` are each used by sketchbook.ts or the test. `SB_ROLL_DEFAULTS` is used by the test. `RollPickOutcome` is exported but imported nowhere; r1 exported it the same way, so this is not new.
- CSS: every Roll 4 class is used in the markup. `.sb-roll-mark` has no rule of its own, as in r1.
- The test file keeps the name sb-1b-roll-ref.test.ts although it no longer tests a reference. Cosmetic only.

## 2. Gates

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0; ℹ tests 1769, ℹ pass 1769, ℹ fail 0; check:floor OK (pass 1769, floor 1769); eslint clean; depcruise src: no dependency violations found (225 modules, 663 dependencies cruised); check:state OK (src); check:law OK (src); check:diff findings: 0 |
| npx tsc --noEmit -p tsconfig.json | exit 0 |
| npx tsc -p tools/tsconfig.json --noEmit | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0, no dependency violations found (428 modules, 1436 dependencies cruised) |
| npx depcruise --config .dependency-cruiser.cjs src | exit 0, no dependency violations found (225 modules, 663 dependencies cruised) |
| Focused suites (sb-1a, sb-1a2, sb-1b-roll-ref, f1-look-kit, f4a-tools, editor/maker-law) | ℹ tests 34, ℹ pass 34, ℹ fail 0 — matches the guide's 34 |
| Permanent pins | 7/7 unchanged by blob: body.ts 4977e22cad7ab3a146442c6eca93aadbef3cdef6, core-types.ts 04c152c4f479f918dcf02f5d9664b5a13a9b567d, b2s SHA256SUMS 879c838a48e8a6273c7ca34d8096c1d44dbdd0fe, .dependency-cruiser.cjs 6fa4688e86cd71b71224138fc0c0657755b19780, package.json 6c78dd7370de636e9b8ea28b3c3f2128fe787e2e, check-law.sh 31fad1cf8014b953a13f0a8896565da58693d912, package-lock.json 85b42f99fca12de0729a19b6fb2772db70aff7ee |
| b2s SHA256SUMS | 4/4 OK |
| Goldens, re-baked moss-crate@1 | tile 32 19x27 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6; tile 48 27x40 6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9 — both match |
| Added-line scans | 0 requestAnimationFrame, 0 kind ===, 0 timers, 0 cache, 0 storage. The one `new Map` is the test's fake canvas map |

### Smokes

Solo and sequential, on free ports 9481–9484, avoiding 6081 and 5903.

| Run | Port | Result | Check 11 @390 | Check 11 @360 |
| --- | ---: | --- | --- | --- |
| b2s 1 | 9481 | exit 0, 37 ok / 0 FAIL, SMOKE PASS | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0; zoom-walk p95 2.90 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0; p95 2.80 ms |
| b2s 2 | 9482 | exit 0, 37 ok / 0 FAIL, SMOKE PASS | ok; same counters; p95 3.80 ms | ok; same counters; p95 3.30 ms |
| b2s 3 | 9483 | exit 0, 37 ok / 0 FAIL, SMOKE PASS | ok; same counters; p95 3.10 ms | ok; same counters; p95 2.80 ms |
| f4b1 | 9484 | exit 0, 14 ok / 0 FAIL, SMOKE PASS | — | — |

## 3. Behaviour

**Four distinct variants.** On stone-lantern@1, `runRoll4` (tools/maker/sketchbook-roll.ts:7) gives 4 variants and 4 distinct pixel hashes at tiles 16, 32 and 48. In the browser, the 4 tile canvases have 4 distinct hashes at all 3 viewports. moss-crate@1 gives 4 identical variants, which the UX mockup note (UX v2 line 159) says is expected for a recipe with no noise or vary block.

**Pick → re-bake byte-identical.** For each of the 4 stone-lantern@1 slots, `pickRollSlot` returns `picked`, and `bakeRecipe` with that seed and params gives RGBA byte-identical to the variant (rebake identical true, all 4 slots, all 3 tiles). In the browser, picking slot 1 changed the stage canvas hash from 7039bea5 to 1f3c8305, and picking slot 3 changed it to cd2c04a5. Pressing Bake left the stage hash unchanged (cd2c04a5 before and after) at all 3 viewports.

**Keeper, dim and reason, against the UX quotes.**
- UX v2 line 156: "Each card ≥ 44 px, numbered 1–4, ✓ keeper or ✕ dimmed with its reason on tap. Failing candidates are dimmed, never hidden. Tap a keeper to preview it; the saved recipe is not changed by previewing."
- Cards are numbered 1–4 (sketchbook-roll.ts:22). Keepers show ✓ and non-keepers show ✕ with `data-dim="1"` (line 20). Non-keepers stay in the strip (lines 24-29).
- Tapping a non-keeper returns `flagged` with "Variant N: <reasons>", or "flagged by art checks" when there are no reasons (lines 12-15). sketchbook.ts:143-144 stores that as `rollNote` and does not change seed or params. Tapping a keeper re-bakes (sketchbook.ts:141-142).
- Node check with a synthetic roll: slot 1 gave `{"tag":"flagged","reason":"Variant 2: silhouetteEmpty, lowContrast"}`, and slot 2 gave `"Variant 3: flagged by art checks"`. The HTML had `class="pick" data-dim="1"`, ✕, and `<p class="sb-roll-note" role="status">`.
- Neither demo recipe (stone-lantern@1, moss-crate@1) produces a non-keeper at seeds 0, 1 or 7, so the dimmed card and tap note could not be shown in the browser. They are covered by the unit test and the node check, and the code is byte-identical to r1, which QA passed.
- stone-lantern@1 slot 4 is a keeper with reasons ["paletteCount"]. It shows ✓ and "Variant 4, keeper", and tapping it picks it (aria-pressed true). This matches R9.

**Thumb bar.** UX v2 line 157: "From SB-1b: `Bake` and `Roll 4 Variants`." The bar shows both (sketchbook.ts:227). No tab bar and no reference row are drawn, and there are 0 file inputs.

**Recipe switch.** Switching to moss-crate@1 clears the strip, and reopening the Sketchbook starts with 0 roll tiles. This matches the unit test.

**Idle and leaks (390×844 DPR 3).**
- Idle 600 ms before Roll 4 and with Roll 4 open: 0 requestAnimationFrame, 0 setTimeout, 0 setInterval, at all 3 viewports.
- 8 Roll 4 + pick cycles: DOM 307 → 307 elements; JS heap after GC 6744 → 6846 KiB.
- 8 close/open cycles, each with Roll 4 and a pick: DOM 307; heap 7093 KiB. Idle afterwards: 0 rAF, 0 timers.
- 0 page errors.

**Law 10.** OPFS dump of 29 project files, 0 changed, at all 3 viewports, after rolls, picks, Bake and recipe switches. The unit test also checks that the files object is unchanged.

**Law 13.** No new cache. Close resets the session state (sketchbook.ts:105-108).

## 4. Visual check

Headless Chrome 157 at 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1, on stone-lantern@1. States: before Roll 4, after Roll 4, after picking slot 1, after picking slot 4, after Bake, and moss-crate@1 with Roll 4. All 18 PNGs were decoded and viewed inline. They are saved in sb-1b-r2-qa-shots/.

| Viewport | State | Roll 4 tiles | Bake / Roll 4 Variants | Max right / bottom |
| --- | --- | --- | --- | --- |
| 390×844 DPR 3 | before Roll 4 | none | [12, 782, 179, 52] / [199, 782, 179, 52] | 378 / 834 |
| 390×844 DPR 3 | Roll 4, picked, slot 4 | 4 × 87×80 (y 684..764) | same | 378 / 834 |
| 360×800 DPR 3 | before Roll 4 | none | [12, 738, 164, 52] / [184, 738, 164, 52] | 348 / 790 |
| 360×800 DPR 3 | Roll 4, picked, slot 4 | 4 × 79.5×80 (y 640..720) | same | 348 / 790 |
| 360×800 DPR 1 | before Roll 4 | none | [12, 738, 164, 52] / [184, 738, 164, 52] | 348 / 790 |
| 360×800 DPR 1 | Roll 4, picked, slot 4 | 4 × 79.5×80 (y 640..720) | same | 348 / 790 |

- These match EA's bounds table.
- In every state and viewport: 0 console errors, no tab bar, no reference row, no page scroll (scroll size equals viewport), no studio or wrap overflow, 0 overlaps between controls, 0 overlapping sections, no control under 44×44, nothing outside the viewport, and no clipped or ellipsized text.
- The picked card shows the gold pressed ring, and the stage preview shows the picked variant.
- aria: the strip is labelled "Roll 4 Variants". Cards are labelled "Variant N, keeper" with aria-pressed reflecting the pick, and the ✓/✕ marks are aria-hidden. The studio is role="dialog" aria-modal="true".
- The screenshots show no reference row, and the layout matches the r1 Roll 4 layout without the reference row.
- Focus trap: Tab still leaves the dialog. This is pre-existing and deferred to SB-1b1 (R7).

## 5. Docs amendment (sb-1b-docs-v2/)

| Check | Result |
| --- | --- |
| phase-1c4-slice-plan.md | 67 lines, sha256 cfd7c64db7cbd9d1fcd0953dbea38dd5e0abd8d3525afa0fe82a7d10dbd10c35 — matches; SHA256SUMS OK |
| phase-1c4-checklist.md | 34 lines, sha256 efe051b301aa198c510ab773dd65af1f4a2a2f8aa93aa6c41fce9438a55d4d6d — matches; SHA256SUMS OK |

**Diff against sb-1b-docs v3:**
- Status changed from v3, 12 slices to v4, 13 slices, and "Why twelve" became "Why thirteen", with a new bullet for the R6 split.
- Row 5 SB-1b lost the reference row and decode and now says "No reference row and no tab bar". Its reuse list dropped ref-palette.
- New row 6 SB-1r.
- Old rows 6–12 moved to 7–13 with the same content. SB-1b2's dependencies changed from SB-1b1 to SB-1b1, SB-1r.
- Ruling 4 (R1) dropped the phrase "SB-1b (Sketch tab Roll 4 + Reference row, no tab bar)". Ruling 5 now lists SB-1r among the slices with no tab bar. New ruling 6 records R6.
- Checklist: SB-1b row rescoped, SB-1r row added, R6 ruling added.
- Nothing else changed.

**13-slice consistency:** the plan table has orders 1–13: A4-1, SB-1a, SB-1a2, A2-1k, SB-1b, SB-1r, SB-1b1, SB-1b2, SB-1c, A4-2, A5-1, A5-2, A5-3. The checklist lists the same 13 in the same order and says "Slices (13 total)". Dependencies are consistent: SB-1r depends on SB-1b, SB-1b1 depends on SB-1b, and SB-1b2 depends on SB-1b1 and SB-1r. Plan and checklist agree.

**SB-1r carries the r1 lessons.** Plan row 6 (line 31) and checklist line 10:

| Lesson | Plan SB-1r | Checklist SB-1r |
| --- | --- | --- |
| Native decode up to 4096, bounded resize only above | yes | yes |
| Busy state while decoding | yes | yes |
| Decode/downscale perf budget | yes | yes |
| Phone rows if the slice edits src/art | yes | not stated (see note 1) |
| Notice on 0 ramps or failure | yes | yes |
| File input labelled Change | yes | yes |
| Test pinning a ≤4096 extract to the pure src/art result | yes | yes |
| Cites the three r1 reviews | yes | cited in the checklist R6 ruling (line 29), not in the SB-1r row |

**Reuse exports on 1b798218:** all exist and are re-exported from src/art/index.ts (lines 15-16).
- debug-panels.ts: `rollVariants` line 159, `pickVariant` line 174, `debugPanels` line 142, `panelSilhouette` line 41, `panelValueCheck` line 54, `panelStageZoom` line 76, `panelOnionFoot` line 94.
- ref-palette.ts: `downscaleRef` line 59, `extractRefPalette` line 225, `guideMask` line 199.
- `sourceMaxSide` is 4096 (ref-palette.ts:9).

**Merged ticks:** A4-1 PR #239 edd7d762, SB-1a PR #240 23c4da5a, SB-1a2 PR #241 0375478d, A2-1k PR #242 e0a15bae. All four match the merge commits on origin/main. SB-1b, SB-1r, SB-1b1 and later rows are unticked.

**Attribution:** R6 and R1 are attributed to EA everywhere they appear: plan lines 12, 16, 51 and 53, and checklist lines 28 and 29. Neither is attributed to the CEO.

**Visual checks and phone rows:** the checklist gate line "Every UI slice passes `npm run green`, sequential smokes under `TEST.lock`, headless Chrome at 390×844 DPR 3 / 360×800 DPR 3 / 360×800 DPR 1, `kit-presend --ui`, and second-clone apply" is unchanged from v3 (checklist line 33). It covers SB-1b, SB-1r, SB-1b1 and SB-1b2. The pins line is unchanged. The plan's SB-1r row keeps the conditional phone rows.

**R6 figures:** R6 says the combined kit measured 400 counted lines and decoded 4000×3000 to 12000×9000 pictures in 7–8 s. The r1 rework QA reviewed was 392 lines. The ignored later combined kit sb-1b-r2 states 400 changed lines (+389 −11) and lists 7281 ms, 8131 ms and 8169 ms for those three JPEGs. The figures match that kit.

## Notes (non-blocking)

1. The checklist SB-1r row lists the perf budget but not the phone rows that apply if the slice edits src/art. The plan row has them, so the requirement is not lost.
2. The test file is still named sb-1b-roll-ref.test.ts although the reference tests are gone.
3. `RollPickOutcome` is exported but not imported anywhere, as in r1.
4. No demo recipe yields a non-keeper, so the dimmed card and tap note were checked in Node only.
5. The focus trap stays deferred to SB-1b1.

## Summary

- **Kit: OK TO SEND.** Integrity, gates, pins, goldens and smokes pass. The diff from r1 v1 only removes the reference row and decode, with no dead code left. Roll 4 behaviour, Law 10, idle and leak checks, and the visual check at all 3 viewports pass.
- **Docs: OK TO SEND.** The 13-slice renumbering is consistent, SB-1r carries the r1 lessons, the ticks and export names are correct, R1 and R6 are attributed to EA, and the visual-check gate is unchanged.
