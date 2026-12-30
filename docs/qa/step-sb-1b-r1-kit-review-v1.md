# Step SB-1b r1 Kit Review — Bake Sketchbook Reference row & Roll 4 Variants strip, and the Phase 1c.4 plan v3 docs amendment

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-30 (Europe/London)
- **Kit:** sb-1b/
- **Docs:** sb-1b-docs/
- **Base:** origin/main 1b798218acfa7abae6532481d38c87c2a3636a3e

## Verdicts

- **Kit: OK TO SEND** (0 must-fix items)
- **Docs: OK TO SEND** (0 must-fix items)

**Ruling on the accept question:** no fix is needed. EA asked whether the reference file input's `accept` must change, saying the kit uses `accept="image/*"`. That is not what the locked kit contains. The applied input is `accept="image/png,image/jpeg,image/webp"` (tools/maker/sketchbook-roll.ts:78), which is the same string as `tools/maker/art.ts` line 73. Guide line 71 (SB-1b-R3) quotes exactly that markup and says it "matches `tools/maker/art.ts`". The ruling text is true as written, and the accept attribute already matches art.ts. Neither needs to change. The string `image/*` appears nowhere in the kit or the docs.

## 1. Kit integrity, tree, size and Files table

| File | Lines | sha256 | SHA256SUMS |
| --- | ---: | --- | --- |
| step-sb-1b.md | 563 | 18afc03e79f13e700af1f4e5ffb6de92cc53a76562b505560c5d03c83f17e340 | OK |
| paste-chatA.txt | 11 | 7a54acb385ed2caf4ef357ec28ac32503990fc668a2a862a726ad628fe59da2b | OK |

- Fresh anonymous clone at base 1b798218; the guide's reference diff applied cleanly with `git apply --index`.
- git write-tree = 784600f08976b8f91a50bf32a42f9a321ff9c81a — exact match with the claimed trial tree.
- bash scripts/step-size.sh 1b798218acfa7abae6532481d38c87c2a3636a3e → 324 changed lines (+313 -11). Matches the guide's Size line and Done means. Under the 350 target.
- tests/FLOOR = 1770.
- Files table: 6/6 blobs and deltas match.

| Path | Lines | Blob |
| --- | ---: | --- |
| tests/FLOOR | 1 | 65b78cf3041bac073e01d605adff477d36b8f7eb |
| tests/tools/sb-1b-roll-ref.test.ts (new) | 138 | cf77cec77079854994909f727fa2e30ab73a47ff |
| tools/maker/app.css | 375 | ab61cdd70209e2310fc7eb6e360cec261a14e719 |
| tools/maker/home.ts | 880 | 34c43395e7a9081c3c31128b30eabaec49ce700a |
| tools/maker/sketchbook-roll.ts (new) | 108 | 34ea059669fc8cb85c0b46adc60d728c205b90f2 |
| tools/maker/sketchbook.ts | 238 | 2cb444fd5b38579dcc79b41ee9f86d1858dde5dc |

- No changed file ends with a trailing blank line.
- Paste: names the guide (563 lines, sha256 18afc03e…e340), base 1b798218, scope, rulings R1–R4, the 7 pins, and the gates including `depcruise src tools`. Consistent with the guide.
- Scope: 6 files, all in tools/maker, tests/tools and tests/FLOOR. No src/, scripts/, package.json, package-lock.json or data/ changes.

## 2. Standard gates

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npx tsc --noEmit -p tsconfig.json | exit 0 |
| npx tsc -p tools/tsconfig.json --noEmit | exit 0 |
| npm run green | exit 0; 1770 tests, 1770 pass / 0 fail; check:floor OK (pass 1770, floor 1770); eslint 0; depcruise src 0 violations (225 modules, 663 dependencies); check:state OK; check:law OK; check:diff findings: 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0, no dependency violations found (428 modules, 1437 dependencies cruised) |
| npx depcruise --config .dependency-cruiser.cjs src | exit 0, no dependency violations found (225 modules, 663 dependencies cruised) |
| Focused suites (sb-1a-sketchbook, sb-1a2-picker, sb-1b-roll-ref, f1-look-kit, f4a-tools, maker-law) | 35 pass / 0 fail |
| Permanent pins | 7/7 unchanged by blob (body.ts 4977e22c, core-types.ts 04c152c4, b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99) |
| b2s SHA256SUMS | 4/4 OK |
| Goldens, re-baked moss-crate@1 | tile 32 (19x27) 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6; tile 48 (27x40) 6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9 — both match |
| Added-line scans | 0 requestAnimationFrame, 0 kind ===, 0 timers, 0 object URLs, 0 raw CSS colour literals |

### Smokes

Solo and sequential, on free ports, avoiding 6081 and 5903. Check 11 input: zoom walk from s 18 down to 5 and back (27 steps). p95 is the zoom-walk proxy frame time over 110 frames.

| Run | Port | Result | Check 11 @390 | Check 11 @360 |
| --- | ---: | --- | --- | --- |
| b2s 1 | 9461 | 37 ok / 0 FAIL, SMOKE PASS | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1216x2048 unchanged; p95 2.40 ms | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1088x1920 unchanged; p95 2.10 ms |
| b2s 2 | 9462 | 37 ok / 0 FAIL, SMOKE PASS | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1216x2048 unchanged; p95 3.00 ms | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1088x1920 unchanged; p95 2.80 ms |
| b2s 3 | 9463 | 37 ok / 0 FAIL, SMOKE PASS | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1216x2048 unchanged; p95 2.20 ms | ok; 2D canvas resizes 0, texStorage2D 0, GL canvas 1088x1920 unchanged; p95 2.50 ms |
| f4b1 | 9464 | 14 ok / 0 FAIL, SMOKE PASS | — | — |

## 3. Quotes, rulings, reuse and scope

- UX v2 quotes: all 16 quoted lines are verbatim against docs/maker/bake-sketchbook-1c4-ux-v2.md (identical to the locked UX v2 copy): §2 lines 48, 50 and 52–59 (guide lines 35–46); §4 line 154 and §5 line 179 (guide lines 51 and 53); §4 lines 156, 157 and 159 (guide lines 57, 59 and 61); §6.1 line 188 (guide line 65).
- SB-1b-R1 (split): faithful to the docs amendment; attributed to EA in the guide, the plan and the checklist.
- SB-1b-R2 (dimmed non-keeper): pickRollSlot returns `tag: "flagged"` with "Variant N: <reasons>" for a non-keeper (tools/maker/sketchbook-roll.ts:64-66); sketchbook.ts:139-146 sets only rollNote for a flagged pick and changes seed/params only for a picked one. Unit test covers it. On stone-lantern@1 all 4 browser candidates were keepers, so the dimmed look was not seen live.
- SB-1b-R3: see the accept ruling above. `decodeImageFile` uses createImageBitmap plus an offscreen 2D canvas and closes the bitmap in `finally` (sketchbook-roll.ts:38-57). Subtitle reads "N ramps" / "1 ramp", never "in Palette" (sketchbook-roll.ts:71, 77). No guide underlay is drawn. Reference clears on sb:close (sketchbook.ts:105-107 resets to blank state).
- SB-1b-R4: candidate buttons carry literal `class="pick"` (sketchbook-roll.ts:83); Change and Roll 4 Variants carry `btn ghost`; RollPickOutcome discriminates on `tag`. f1-look-kit passes.
- Reuse: sketchbook-roll.ts:1-4 imports downscaleRef, extractRefPalette, rollVariants and pickVariant from src/art/index.ts, and drawThumb from sketchbook-picker.ts. On the applied tree: downscaleRef at src/art/ref-palette.ts:59, extractRefPalette at src/art/ref-palette.ts:225, rollVariants at src/art/debug-panels.ts:159, pickVariant at src/art/debug-panels.ts:174, drawThumb at tools/maker/sketchbook-picker.ts:60. Nothing is rebuilt; no src/ edits.
- Roll 4 uses the A2-1k path: runRoll4 (sketchbook-roll.ts:59) calls rollVariants directly, and the session roll equals a direct rollVariants call on stone-lantern@1 (same seeds and pixels). The variants carry varied params (height, moss, tint), so the A2-1k vary.params nudges are in effect.
- No scope creep: 0 `role="tablist"`/`role="tab"` elements and no "Debug" text in the Sketchbook at all 3 viewports. No tab bar, no Debug tab, no Palette.

## 4. Behaviour probes (QA-written, built Maker, fresh demo project, stone-lantern@1)

- **Reference decode:** uploading a 96×64 PNG shows "ref.png" and "6 ramps"; extractRefPalette on the same PNG pixels in Node gives 6 ramps. Node checks of decodeRefPixels against extractRefPalette: 4/4, 6/6, 1/1 ("1 ramp"), 6/6. The reference thumbnail canvas is 44×44 with 1276 non-transparent pixels.
- **Roll 4 distinct:** 4 variants, 4 distinct pixel hashes in Node; in the browser the 4 tile canvases have 4 distinct hashes, and the decoded screenshot crops of the 4 tiles are distinct at all 3 viewports.
- **Pick → re-bake:** for keeper slots 0, 1 and 2, and slot 3, picking sets the session seed/params and the re-bake is byte-identical to the variant's RGBA; state.baked is also identical. In the browser, picking slot 1 changed the stage canvas hash from 7039bea5 to 1f3c8305 and set aria-pressed="true" on Variant 2 only.
- **Bake:** keeps seed/params and re-bakes the current recipe; in the browser the stage hash was unchanged by Bake after a pick (9198f4a5 before and after).
- **Recipe switch** clears the Roll 4 strip and restores seed 0 (RECIPE_DEFAULT_SEED). moss-crate@1 rolls 4 identical variants (expected for a v1 recipe with no vary block, UX v2 line 159).
- **Idle:** 0 requestAnimationFrame, 0 setTimeout, 0 setInterval calls over 600 ms, with no reference, and with Roll 4 open, at all 3 viewports, and after the cycle tests.
- **Cycles:** 8 roll + pick cycles: DOM 293 → 315 nodes (the strip is added once). 8 close/reopen cycles each uploading a reference and rolling: DOM stays 315. Close and reopen shows "No reference" and 0 roll tiles.
- **Object URLs:** URL.createObjectURL count is 10 before the Sketchbook opens and stays 10 after all reference uploads, rolls and cycles. The reference path creates no object URLs. ImageBitmaps: created = closed (17/17 on the behaviour page).
- **Law 10:** OPFS dump of 29 project files, 0 changed after reference uploads, rolls, picks, format tests and Bake, at all 3 viewports. Node: project files object unchanged.
- **Law 13:** no new cache or Map. The session holds one reference (thumb plus extract) and one roll of 4 variants, both cleared on close.
- **Escaping:** a file name containing `<img src=x onerror=alert(1)>` is rendered escaped; an 80-character name is shortened with an ellipsis.
- **Errors:** corrupt PNG, truncated PNG, text renamed .png, SVG and a fake .heic each show the notice "Couldn't read that reference picture." and keep "No reference". 0 page errors, no hang. With Roll 4 open the notice sits at [12, 728, 366, 36] (390) and [12, 684, 336, 36] (360), with no overlap and no page scroll.
- **Large images:** 4096×4096 loads as "1 ramp" but takes 10329 ms (decode plus downscaleRef/extractRefPalette over the full pixels). 4097×100, 5000×3000 and 12000×9000 load with no notice and show "0 ramps" with an empty thumbnail, because downscaleRef/extractRefPalette treat sources over sourceMaxSide 4096 (src/art/ref-palette.ts:9, 58) as invalid. Handled without error, but the "0 ramps" text does not say why. Non-blocking.

### Format results for the accept ruling (set through the file input, which bypasses the picker's accept filter)

| File | Outcome |
| --- | --- |
| PNG, JPEG, WebP | loaded, "6 ramps" |
| GIF | loaded, "6 ramps" |
| BMP | loaded, "6 ramps" |
| SVG | notice "Couldn't read that reference picture." |
| fake .heic | notice "Couldn't read that reference picture." |
| corrupt / truncated PNG, text as .png | notice "Couldn't read that reference picture." |

GIF and BMP decode through createImageBitmap even though the accept list names only PNG, JPEG and WebP. The outcome is clean (a valid picture, correct ramp count), so this is not a failure. art.ts rejects non-PNG/JPEG/WebP uploads by sniffing, but R3 only says the input markup matches art.ts, which it does. If EA wants the reference path to reject GIF/BMP as well, that is a new choice, not a fix for a false statement.

## 5. Visual check

Built Maker, fresh demo project → More → Bake Sketchbook → pick Stone Lantern, touch taps. Boxes are [x, y, w, h, right, bottom] in CSS px.

| Viewport | State | Reference row | Change | Roll 4 tiles | Bake / Roll 4 Variants | Max right / bottom |
| --- | --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | no reference | [12, 700, 366, 64, 378, 764] | [288.33, 710, 78.67, 44, 367, 754] | none | [12, 782, 179, 52, 191, 834] / [199, 782, 179, 52, 378, 834] | 378 / 834 |
| 390×844 DPR 3 | reference loaded | [12, 700, 366, 64, 378, 764] | [288.33, 710, 78.67, 44, 367, 754] | none | same | 378 / 834 |
| 390×844 DPR 3 | Roll 4 + reference | [12, 610, 366, 64, 378, 674] | [288.33, 620, 78.67, 44, 367, 664] | 4 × [.., 684, 87, 80, .., 764] | same | 378 / 834 |
| 360×800 DPR 3 | no reference | [12, 656, 336, 64, 348, 720] | [258.33, 666, 78.67, 44, 337, 710] | none | [12, 738, 164, 52, 176, 790] / [184, 738, 164, 52, 348, 790] | 348 / 790 |
| 360×800 DPR 3 | reference loaded | [12, 656, 336, 64, 348, 720] | [258.33, 666, 78.67, 44, 337, 710] | none | same | 348 / 790 |
| 360×800 DPR 3 | Roll 4 + reference | [12, 566, 336, 64, 348, 630] | [258.33, 576, 78.67, 44, 337, 620] | 4 × [.., 640, 79.5, 80, .., 720] | same | 348 / 790 |
| 360×800 DPR 1 | all three states | same as 360 DPR 3 | same | same | same | 348 / 790 |

- Other controls: back [16, 16, 48, 44, 64, 60]; recipe button [25, 98, 270.56, 48, 295.56, 146] at 390. Zoom 1×, 2×, 4×, Grid and Foot are h=44 at every state.
- In all 9 states: 0 controls outside the viewport, 0 controls under 44 px, 0 overlaps between controls, 0 overlaps between sections, 0 clipped text, no page scroll (scrollHeight = clientHeight, scrollY 0), no horizontal overflow. Headless safe-area insets are 0; the thumb bar keeps its bottom padding.
- Compared with EA: 390 max bottom 834, max right 378, tiles 87×80, Bake 179×52, reference row 366×64, Change 79×44 — all match (Change measured 78.67). 360 max bottom 790, max right 348, Bake 164×52, row 336×64 — match. EA's 360 tile width "80×80" differs slightly: measured 79.5×80. Still ≥ 44. Not a defect.
- Decoded PNG pixels: sizes 1170×2532, 1080×2400, 360×800. Bottom-centre pixel (255, 255, 255) in every shot. The 390 reference thumbnail crop has 262 colours with no reference (the "IMG" placeholder) and 1406 with the reference loaded. Roll 4 tile crops: 4 distinct at 390 DPR 3, 360 DPR 3 and 360 DPR 1.
- All 16 screenshots were inspected inline. The lantern is drawn, the reference thumbnail shows the gradient picture, the 4 variants differ visibly, the picked tile has the gold outline, the error notice is fully visible, nothing overlaps or is clipped except the placeholder subtitle below. Saved with mode 444 in sb-1b-qa-shots/:
  - 390x844-dpr3-noref.png, 390x844-dpr3-ref.png, 390x844-dpr3-roll4.png, 390x844-dpr3-picked.png, 390x844-dpr3-ref-error.png, 390x844-dpr3-after-formats.png, 390x844-dpr3-after-bake.png
  - 360x800-dpr3-noref.png, 360x800-dpr3-ref.png, 360x800-dpr3-roll4.png, 360x800-dpr3-picked.png, 360x800-dpr3-ref-error.png
  - 360x800-dpr1-noref.png, 360x800-dpr1-ref.png, 360x800-dpr1-roll4.png, 360x800-dpr1-picked.png
- 0 console/page errors, 0 external requests other than the Maker's own blob: module loads.

### Aria and tab order

- Roll tiles: aria-label "Variant 1, keeper" … "Variant 4, keeper", aria-pressed toggles, ✓ marks aria-hidden. Reference row section aria-label "Reference picture".
- Tab order from the back button: sb:close → sb:pick:open → 1× → 2× → 4× → Grid → Foot → Bake → Roll 4 Variants → the hidden file input → then out to the stage behind the dialog (m:switch, s:cell…). Same at 390 and 360.
- The hidden file input (display: none, app.css line 367) is a tab stop with no accessible name and no visible focus ring; the visible Change label is not focusable. Keyboard users can still open the picker from it.

## 6. Docs amendment (sb-1b-docs/)

| File | Lines | sha256 | SHA256SUMS |
| --- | ---: | --- | --- |
| phase-1c4-slice-plan.md | 64 | 008bdc8c359921a3bee4048145ecccece23f4a1813f04d90457728752cb45193 | OK |
| phase-1c4-checklist.md | 32 | fa1d55b5ed87006de9f2539645338ea75ef7e48059b186abb0910498a15eba3c | OK |

Diffed against main 1b798218 (plan 61 lines, checklist 30 lines; the plan on main is the A2-1k docs version, which added the "shipped, reuse, do not rebuild" notes to the v2 plan).

- Plan: status becomes v3, 12 slices, base 1b798218 (A2-1k merged as PR #242 e0a15bae), FLOOR 1765 — correct. "Why eleven" → "Why twelve", with a new bullet for the SB-1b split.
- Row split: row 5 SB-1b is now the Sketch tab Reference row with local file decode and the Roll 4 strip, Bake + Roll 4 Variants thumb bar, no tab bar (plan line 29). New row 6 SB-1b1 is the Debug tab with the four creator panels and the first Sketch · Debug tab bar, depending on SB-1b (plan line 30).
- Renumbering: old rows 6–11 (SB-1b2, SB-1c, A4-2, A5-1, A5-2, A5-3) become 7–12 with identical text, except SB-1b2's dependency changes from SB-1b to SB-1b1, which is consistent with the split. Rows 1–4 unchanged.
- Reuse notes: row 5 names rollVariants, pickVariant (src/art/debug-panels.ts) and downscaleRef, extractRefPalette (src/art/ref-palette.ts); row 6 names debugPanels, panelSilhouette, panelValueCheck, panelStageZoom, panelOnionFoot. All exist on 1b798218 (debug-panels.ts:159, 174, 142, 41, 54, 76, 94; ref-palette.ts:59, 225).
- Rulings: new item 4 "SB-1b split (EA ruling SB-1b-R1)" (plan line 49); "No dead buttons" becomes item 5 and adds SB-1b to the no-tab-bar list (plan line 50). R1 is attributed to EA, not the CEO. No CEO attribution anywhere in the docs.
- Checklist: status v3, 12 slices; "Slices (12 total)". SB-1a ticked merged PR #240 23c4da5a, SB-1a2 ticked merged PR #241 0375478d, A2-1k ticked merged PR #242 e0a15bae — all three match the merge commits on main. SB-1b and SB-1b1 rows added with the reuse export names; SB-1b split ruling added (checklist line 27), attributed to EA.
- Nothing else changed silently. The gate line "Every UI slice passes npm run green, sequential smokes …, headless Chrome at 390×844 DPR 3 / 360×800 DPR 3 / 360×800 DPR 1, kit-presend --ui, and second-clone apply" is unchanged and applies to SB-1b and SB-1b1 alike, so both keep the headless visual check. The pins/schema line is unchanged. Neither doc lists phone rows per slice, before or after.
- Plan and checklist agree: 12 slices, same ids and order, same split.

## Non-blocking notes

1. At 360 (both DPR), the placeholder subtitle "Drop a picture to extract ramps" is cut to "Drop a picture to extract ra…" by the intended ellipsis (app.css line 365). Cosmetic.
2. The placeholder says "Drop a picture", but dropping a PNG on the reference row does nothing; only Change picks a file. Consider "Choose a picture" in a later slice.
3. Pictures over 4096 px a side show "0 ramps" with an empty thumbnail and no notice; a 4096×4096 picture took about 10.3 s to load. Consider a size notice like art.ts gives.
4. GIF and BMP decode if supplied despite the accept list; outcome is clean.
5. The hidden file input is an unnamed tab stop, and Tab leaves the modal dialog for the stage behind it. Accessibility follow-up, not a touch defect.
6. stone-lantern@1 slot 4 is reported as a keeper while carrying reason "paletteCount"; all 4 browser tiles showed ✓. Worth a look by EA, not a SB-1b UI defect.
7. The guide cites the "12-slice plan, row 5 SB-1b and row 6 SB-1b1", which is true once this docs amendment lands.
