# Phase 1c.4 Step SB-1b r2 Branch Review: Roll 4 Variants strip

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `d4209b6b`)

- **Reviewed:** 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/sb-1b-r2-chatA`
- **Tip:** `d4209b6b62306ffe96450de92a82031fd4ec978a` (`docs(handback): step SB-1b r2`, tree `0573c7fcdeed74b8dc928728ac520f959b076192`)
- **Code head:** `c7913277cc1501d4e05817804ae888df276afa84` (`feat(maker): step SB-1b Roll 4 Variants strip`, tree `a1e20c2c0eb62f55a299841446f7cf1641fdc535`)
- **Base:** `d11e0a5fdbdab4ffbe036e382ff1cb255a49fb18` (`docs(maker,qa): add step SB-1b r2 kit, kit reviews and Phase 1c.4 docs updates`), whose parent is `1b798218acfa7abae6532481d38c87c2a3636a3e`
- **`origin/main` at end of review:** `d3a4f2d7bf82760ac0d6b0628eba10d3e3346413` (`docs(art): recipe authoring guide (DSK, UX-checked)`). It had moved past the reported `f6c96fa7`; see section 1.
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Guide:** `docs/maker/steps/step-sb-1b.md`, 387 lines, sha256 `7981e2a28b927cf18c12bfd9a13ffe019824a2c70a89c41840c0b644be22cb40`, matching the approved kit `sb-1b-r2-v2`.
- **Kit review on the branch:** `docs/qa/step-sb-1b-r2-kit-review.md`, 190 lines, sha256 `892e3763681c9f3bfd42dbf333cc78e7f87f9d38f3595606b15106aea396d261`, `OK TO SEND`.
- **Slice (EA ruling SB-1b-R6):** the Roll 4 Variants strip (`rollStripHtml`, `tools/maker/sketchbook-roll.ts:24`) and the `Bake` + `Roll 4 Variants` thumb bar (`tools/maker/sketchbook.ts:227`). No reference row, no file input, no decode, no tab bar. `tools/maker/home.ts` is unchanged from base. New `tests/tools/sb-1b-roll-ref.test.ts` (4 tests). `tests/FLOOR` goes from 1765 to 1769.
- **Method:** fresh anonymous clone, EA's verify scripts and lock not used, smokes run solo and one after another, probes reused from the r2 kit review. Line citations are from the applied source only.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `d4209b6b`, tip tree `0573c7fc`, code head (`HEAD^`) `c7913277` and code tree `a1e20c2c` all match the reported values. The code head's parent is `d11e0a5f`, whose parent is `1b798218`.
- `git log 1b798218..tip`: 3 commits, `d11e0a5f` (kit docs), `c7913277` and `d4209b6b`. All three have author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. So the branch adds the code commit and the hand-back commit on the base, as claimed.
- `git diff --name-status 1b798218 d11e0a5f`: 7 docs files, 1073 insertions, 17 deletions: the guide, the three r1 kit reviews, the r2 kit review, and the plan and checklist.

| Docs-commit file | Lines | sha256 | Locked local copy |
|---|---:|---|---|
| `docs/maker/steps/step-sb-1b.md` | 387 | `7981e2a28b927cf18c12bfd9a13ffe019824a2c70a89c41840c0b644be22cb40` | `sb-1b-r2-v2/step-sb-1b.md`, match |
| `docs/maker/phase-1c4-slice-plan.md` | 67 | `cfd7c64db7cbd9d1fcd0953dbea38dd5e0abd8d3525afa0fe82a7d10dbd10c35` | `sb-1b-docs-v2`, match |
| `docs/maker/phase-1c4-checklist.md` | 34 | `efe051b301aa198c510ab773dd65af1f4a2a2f8aa93aa6c41fce9438a55d4d6d` | `sb-1b-docs-v2`, match |
| `docs/qa/step-sb-1b-r1-kit-review-v1.md` | 165 | `10b6a50cc56284f21be886afe561f17acf1aef3c9d5f6d24666d7b08b2f04868` | r1 kit review v1, match |
| `docs/qa/step-sb-1b-r1-kit-review-v2.md` | 97 | `afbb7f7262cdaa46c89d0a77ed261486fc07871dbd76854dc20e2d59af312980` | r1 kit review v2, match |
| `docs/qa/step-sb-1b-r1-kit-review-v3.md` | 207 | `a19a3d9e77479e5bd94debd08579d2b90ccf7e5db31ddf1cf2b6131b8e09af84` | r1 kit review v3, match |
| `docs/qa/step-sb-1b-r2-kit-review.md` | 190 | `892e3763681c9f3bfd42dbf333cc78e7f87f9d38f3595606b15106aea396d261` | r2 kit review, match |

- **Code diff vs kit.** `git diff d11e0a5f c7913277` is byte-identical to the reference diff embedded in the guide (the guide fence adds one blank line before its closing fence) and to the diff applied in the r2 kit review.
- **Trial tree.** In a detached worktree at the code commit `c7913277` (tree `a1e20c2c`):
  1. `git rm` the five kit docs: `docs/maker/steps/step-sb-1b.md`, `docs/qa/step-sb-1b-r1-kit-review-v1.md`, `docs/qa/step-sb-1b-r1-kit-review-v2.md`, `docs/qa/step-sb-1b-r1-kit-review-v3.md`, `docs/qa/step-sb-1b-r2-kit-review.md`. `git write-tree` gives `61a2d070621e7f63d3e5c121fd8e7f8b7a386869`.
  2. `git checkout 1b798218 -- docs/maker/phase-1c4-slice-plan.md docs/maker/phase-1c4-checklist.md`. `git write-tree` gives `05e48669a68aaf053c857e014d405b236b1b3b83`, exactly the claimed trial tree.
  3. The index against `1b798218` is the 5 product files, +178 −10, and that diff is byte-identical to the code commit's diff against `d11e0a5f`. No product delta.
- **Scope.** Code commit vs `d11e0a5f`: exactly the 5 scoped files, 178 insertions, 10 deletions. Hand-back commit vs code head: adds only `handback/step-sb-1b/r2/HANDBACK.md`, `changed-files.txt` and `stat.txt`. `tools/maker/home.ts` blob `e59ca847` is the base blob. No `src/`, `scripts/`, `tools/play-stage`, `tools/play-game`, `tests/tools/golden`, `data`, `package.json` or `package-lock.json` change.
- Files-table blobs and line counts, 5/5 match the guide: `tests/FLOOR` 1 `ff5a5069a753e1f0f6cbf0cd01c5f3fc74029be5` (1769), `tests/tools/sb-1b-roll-ref.test.ts` 99 `ef885ad1354231be84a2c70286ca83776da0a6b3`, `tools/maker/app.css` 367 `a43b31cb78397a11beb11ae5fc19d5d9625f11b0`, `tools/maker/sketchbook-roll.ts` 44 `f430ccc2d78bcbdc7dbdd80831be4d7e4291d846`, `tools/maker/sketchbook.ts` 230 `99a806d539db559b0e35a0ed9719eb93d73aa405`.
- **Step size.** `bash scripts/step-size.sh d11e0a5fdbdab4ffbe036e382ff1cb255a49fb18`: `step-size: 188 changed lines (+178 -10) against d11e0a5f: 150-400: normal`, exit 0, inside the 350 target. Against `1b798218`: `step-size: 1278 changed lines (+1251 -27) against 1b798218: over 500: rejected (split the step)`, exit 1, because that base also counts the kit docs (1073 + 17 = 1090; 188 + 1090 = 1278). The hand-back quotes both lines.
- **Pins 7/7 unchanged** vs base: `tools/art-bake/body.ts` `4977e22c`, `src/types/core-types.ts` `04c152c4`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a`, `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `scripts/check-law.sh` `31fad1cf`, `package-lock.json` `85b42f99`. b2s `sha256sum -c SHA256SUMS`: 4/4 OK.
- **Goldens.** `tests/tools/golden`, `data/recipes`, `data/templates` and `src` are unchanged vs base. `tests/tools/golden/demo-parity.json` sha256 `90dde42a3f1aeec4845ea3d5997e1f6bf06b9ec039bc070309d4eb4a49a86839`. Re-baked `moss-crate@1`: tile 32 `19x27` `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `27x40` `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`, both matching the pins.
- **Mergeability.** The merge-base of `origin/main` and the tip is `d11e0a5f`.
  - `git merge-tree --write-tree f6c96fa7 d4209b6b` exits 0 and writes `9f4a737b4127a949680e0c249c3b2f418ae58407`, as reported.
  - `origin/main` is now `d3a4f2d7` (2026-12-30 23:26 UTC+0), which adds only `docs/maker/art/recipe-authoring-guide.md` on top of `f6c96fa7`. `git merge-tree --write-tree origin/main d4209b6b` exits 0 and writes `8d8d7cd5de4ad7bee3b6e1bd4031622229f63fe8`: clean, no conflict.
  - The merged tree differs from the tip only by the later main docs (CN-039, the A2-1m docs review, `project-format.md`, the plan and checklist, and the authoring guide). It differs from `origin/main` only by the 5 product files and the 3 hand-back files.
- **Box paths.** `node tools/checks/box-paths.ts` on the three hand-back files and on the branch diff: `box-paths PASS`. Raw grep of the branch diff and hand-back files for the box prefixes: 0 real hits (the only grep match is the import path `src/editor/project/home.ts`).

## 2. Gates (fresh anonymous clone, TMPDIR under the workspace)

| Gate | Result |
|---|---|
| `npm ci` | exit 0 |
| `npx tsc --noEmit -p tsconfig.json` | exit 0, no output |
| `npx tsc -p tools/tsconfig.json --noEmit` | exit 0, no output |
| `npm run green` | exit 0; tests 1769, suites 9, pass 1769, fail 0, cancelled 0, skipped 0, todo 0; `check:floor OK (pass 1769, floor 1769)`; depcruise `225 modules, 663 dependencies`, no violations; `check:state OK`; `check:law OK`; `check:diff findings: 0 (base d11e0a5f)` |
| Focused suites (`sb-1a-sketchbook`, `sb-1a2-picker`, `sb-1b-roll-ref`, `f1-look-kit`, `f4a-tools`, `maker-law`) | tests 34, pass 34, fail 0; SB-1b file alone 4/4 |
| `npx depcruise --config .dependency-cruiser.cjs src tools` | exit 0; `428 modules, 1436 dependencies`, no violations |
| `npx depcruise --config .dependency-cruiser.cjs src` | exit 0; `225 modules, 663 dependencies`, no violations |
| b2s smoke, port 9491 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| b2s smoke, port 9492 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| b2s smoke, port 9493 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| f4b1 smoke, port 9494 (solo) | exit 0, 14 ok, 0 FAIL, `SMOKE PASS` |

- The four smokes ran one after another. Before each, the port was free and no other smoke was running. Ports 6081 and 5903 were not used.
- Each b2s run: GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded: `0 of 631800 px` differ outside the board at 390 and `0 of 583200 px` at 360.

### Check 11 (zoom walk) per run

Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Run | Check 11 @390 | p95 @390 | Check 11 @360 | p95 @360 |
|---|---|---:|---|---:|
| b2s 1 | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB | 3.00 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB | 2.80 ms |
| b2s 2 | ok; same counters | 3.00 ms | ok; same counters | 3.10 ms |
| b2s 3 | ok; same counters | 3.20 ms | ok; same counters | 3.00 ms |

## 3. Behaviour

**Four distinct variants.** On stone-lantern@1, `runRoll4` (`tools/maker/sketchbook-roll.ts:7`) gives 4 variants and 4 distinct pixel hashes at tiles 16, 32 and 48. Slots 0–2 are keepers with no reasons; slot 3 is a keeper with reasons `["paletteCount"]` (R9). In the browser, the 4 tile canvases have 4 distinct hashes at all 3 viewports. moss-crate@1 gives 4 identical keeper variants, which the UX mockup note says is expected for a recipe with no noise or vary block.

**Pick → re-bake byte-identical.** For each of the 4 stone-lantern@1 slots, `pickRollSlot` (`tools/maker/sketchbook-roll.ts:8`) returns `picked`, and `bakeRecipe` with that seed and params gives RGBA byte-identical to the variant (all 4 slots, all 3 tiles). In the browser, picking slot 1 changed the stage canvas hash from `7039bea5` to `1f3c8305`, and picking slot 3 changed it to `cd2c04a5`. Pressing Bake left the stage hash unchanged (`cd2c04a5` before and after) and the studio open, at all 3 viewports.

**Keeper, dim and reason.**
- Cards are numbered 1–4. Keepers show ✓ and non-keepers show ✕ with `data-dim="1"` (`tools/maker/sketchbook-roll.ts:20-22`). Non-keepers stay in the strip (`:24-29`).
- Tapping a non-keeper returns `flagged` with "Variant N: <reasons>", or "flagged by art checks" when there are no reasons (`:12-15`). `tools/maker/sketchbook.ts:143-144` stores that as `rollNote` and does not change seed or params. Tapping a keeper re-bakes (`tools/maker/sketchbook.ts:141-142`).
- Node check with a synthetic roll: slot 1 gave `"Variant 2: silhouetteEmpty, lowContrast"`, and slot 2 gave `"Variant 3: flagged by art checks"`. The HTML had `data-dim="1"`, ✕, `aria-label="Variant 2, flagged"`, and `<p class="sb-roll-note" role="status">`. This matches the UX v2 Roll 4 line: "✓ keeper or ✕ dimmed with its reason on tap. Failing candidates are dimmed, never hidden."
- No shipped recipe produces a non-keeper (scan of the demo recipes and `data/recipes`, seeds 0, 1 and 7), so the dimmed card was checked in Node and by the unit test, as in the kit review.
- The thumb bar shows `Bake` and `Roll 4 Variants` (`tools/maker/sketchbook.ts:227`), matching UX v2 "From SB-1b: `Bake` and `Roll 4 Variants`." No tab bar and no reference row are drawn, and there are 0 file inputs.

**Idle and leaks (390×844 DPR 3).**
- Idle 600 ms before Roll 4 and with Roll 4 open: 0 requestAnimationFrame, 0 setTimeout, 0 setInterval, at all 3 viewports.
- 8 Roll 4 + pick cycles: DOM 307 → 307 elements; JS heap after GC 6748 → 6849 KiB.
- 8 close/open cycles, each with Roll 4 and a pick: DOM 307; heap 7096 KiB. Idle afterwards: 0 rAF, 0 timers.
- Reopening starts fresh: Moss Crate, 0 roll tiles, DOM 285.
- 0 page errors.

**Law 10.** OPFS dump of 29 project files, 0 changed, at all 3 viewports, after rolls, picks, Bake and recipe switches.

**Law 13.** No new cache: added `tools` lines contain 0 `cache` and 0 `new Map`. Close resets the session state and calls the pre-existing `clearThumbCache` (`tools/maker/sketchbook.ts:105-108`).

## 4. Visual recheck on the built branch

Built Maker (`tools/maker/build.ts`), served at `/maker/`, headless Chrome 157, touch taps. Fresh demo project → More → Bake Sketchbook → stone-lantern@1. Boxes are `getBoundingClientRect()` in CSS px, listed as [x, y, w, h, right, bottom]. States: before Roll 4, after Roll 4, after picking slot 1, after picking slot 3 (variant 4), after Bake, and moss-crate@1 with Roll 4.

| Viewport | State | Roll 4 tiles (4×) | Bake / Roll 4 Variants | Max right / bottom |
|---|---|---|---|---|
| 390×844 DPR 3 | before Roll 4 | none | [12, 782, 179, 52, 191, 834] / [199, 782, 179, 52, 378, 834] | 378 / 834 |
| 390×844 DPR 3 | Roll 4, picked, slot 4 | [12, 684, 87, 80] (y 684..764) | same | 378 / 834 |
| 360×800 DPR 3 | before Roll 4 | none | [12, 738, 164, 52, 176, 790] / [184, 738, 164, 52, 348, 790] | 348 / 790 |
| 360×800 DPR 3 | Roll 4, picked, slot 4 | [12, 640, 79.5, 80] (y 640..720) | same | 348 / 790 |
| 360×800 DPR 1 | before Roll 4 | none | [12, 738, 164, 52, 176, 790] / [184, 738, 164, 52, 348, 790] | 348 / 790 |
| 360×800 DPR 1 | Roll 4, picked, slot 4 | [12, 640, 79.5, 80] (y 640..720) | same | 348 / 790 |

- These match the guide's bounds table (guide lines 57-59) and the r2 kit review exactly.
- In every state and viewport: 0 page errors, no tab bar, no reference row, 0 file inputs, no page scroll (scroll size equals viewport), no wrap or studio overflow, 0 overlaps between controls, 0 overlapping sections, no control under 44×44, nothing outside the viewport, and no clipped or ellipsized text.
- aria: the strip is labelled "Roll 4 Variants". Cards are labelled "Variant N, keeper" with `aria-pressed` reflecting the pick, and the ✓ marks are `aria-hidden`. The studio is `role="dialog"` `aria-modal="true"`.
- Inline inspection of all 18 screenshots: the Roll 4 cards are numbered 1–4 with ✓, the picked card shows the gold pressed ring, the stage shows the picked variant, Bake stays unchanged after Bake, and moss-crate@1 shows 4 identical cards. No reference row, no tab bar, nothing overlapping or clipped.
- All 18 screenshots are byte-identical to the 18 screenshots from the r2 kit review.
- Focus trap: Tab still leaves the dialog. This is pre-existing and deferred to SB-1b1 (R7).

### Tile height 78 vs 80

The builder reports tiles 78 tall (y 686..764 at 390, y 642..720 at 360) and blames a font fallback line box. On this review's headless Chrome the built branch measures **80** at all 3 viewports, with tops 684 and 640, the same as the kit review and the guide.

- The card is content-sized: 2 px border + 6 px padding + the `.sb-roll-top` row + 4 px gap + the 44 px canvas + 6 px padding + 2 px border (`tools/maker/app.css:362`, `:365-366`). The measured `.sb-roll-top` row is 16 px, giving 80. A 14 px line box would give 78.
- The font stack is `"Segoe UI", system-ui, -apple-system, sans-serif`. Segoe UI is not installed here either. Chrome drew the digit with Noto Sans and the ✓ with DejaVu Sans.
- The CSS blob is the guide's blob `a43b31cb`, and the screenshots are byte-identical to the kit review's. So the 78 is not a layout difference in the built code. It is a builder-environment measurement, most plausibly different font metrics in the builder's Chromium headless shell (the hand-back says that machine has no google-chrome and used Chromium revision 1259). **Note, not drift.** The card stays above 44 either way.

## 5. Build law, network, phone rows

- Added `tools` lines (78): 0 `requestAnimationFrame`, 0 timers, 0 `Math.random`, 0 `fetch(`, 0 storage writes, 0 `kind ===`, 0 `??`, 0 tab bar, 0 reference row, 0 file input, 0 chess. Added CSS lines: 0 raw hex or `rgb(` colours; tokens only. Page requests outside the local server during the probes: 0 (only same-origin `blob:` URLs).
- Law 12: the only new `??` is in the test, with the named `EMPTY_OBJ`. `SB_ROLL_DEFAULTS` names the thumb size, zero, one and the no-reason text (`tools/maker/sketchbook-roll.ts:5`). `check:diff` findings 0.
- One clock: no new animation loop; Roll 4 is event-driven. The only `requestAnimationFrame` in `tools/maker` is the pre-existing `tools/maker/fx-strip.ts:35`.
- UNIT and TILE pipes: the slice adds no runtime path; Roll 4 calls the shipped `rollVariants` and `pickVariant` through `src/art/index.ts` (`tools/maker/sketchbook-roll.ts:1`).
- Own entry/pack: Maker entry stays `tools/maker/home.ts`, unchanged. No copied chess trees. No scope creep: only the 5 scoped files.
- No trailing blank line at the end of any of the 5 changed files.
- **Play-stage output unaffected.** Built output of the tip vs base `d11e0a5f`: `play-stage` (194 files) and `play-game` (165 files) are byte-identical, including their `build.json`. The Maker output differs only in `app.css`, `sketchbook.js` and the new `sketchbook-roll.js`, plus the content-stamp folder name and `index.html` stamp reference. No play-stage or play-game file mentions the Sketchbook. The slice is maker-only, so **no phone rows are needed**.

## 6. Hand-back vs code

- `handback/step-sb-1b/r2/changed-files.txt` is byte-identical to `git diff --name-status d11e0a5f c7913277`. `stat.txt` is byte-identical to `git diff --stat d11e0a5f c7913277`. `HANDBACK.md` is 81 lines.
- Base, code head, code tree, branch, guide sha256 and line count, step-size lines (188 against `d11e0a5f`, 1278 against `1b798218`), the five Files-table blobs, and the test sha256 values (`7323d273…` SB-1b test, `2e0fd540…` FLOOR) all match this review.
- Green 1769/0, floor 1769, both tsc 0, depcruise src 225/663 and src+tools 428/1436, focused 34/34 with SB-1b 4/4: all match.
- Smoke claims (b2s 37 ok, the GL and HUD lines, check 11 at 390 and 360, f4b1 14 ok) match this review's runs.
- Pins section: the SHA256SUMS file sha256 `cb9e37b4…` and the `src/types/core-types.ts` sha256 `897d51db…` are correct content hashes, and the blobs match the pins. The gh-pages tip `d1ba6d57…` matches the remote.
- The trial-tree explanation is accurate: the code tree includes the kit docs, and the five blobs match the Files table.
- Visual claims match except the tile height of 78 (section 4). Widths, thumb-bar boxes, right edges, bottoms, 0 errors, no tab bar, no reference row, no page scroll, and controls ≥ 44 all match.

## 7. Non-blocking notes

1. **Tile height 78.** Builder-environment measurement only; the built branch measures 80 here, and its screenshots are byte-identical to the kit review's (section 4).
2. **check:diff wording.** The hand-back quotes the pre-commit form `HEAD d11e0a5f is the base itself (main)`; this review's run on the committed tip prints `check:diff findings: 0 (base d11e0a5f)`. Same finding count.
3. **Builder skipped `npm ci`** because `node_modules` was already installed. This review ran a fresh `npm ci`, and the gates match.
4. **Main moved** from `f6c96fa7` to `d3a4f2d7` during the review. The merge stays clean.
5. **Keyboard focus is not trapped in the dialog.** Pre-existing, deferred to SB-1b1 (R7).
6. The test file keeps the name `sb-1b-roll-ref.test.ts` although it no longer tests a reference. Cosmetic, carried from the kit review.

## 8. Screenshots (inspected inline)

Folder `sb-1b-r2-qa-shots-build/`, 18 PNGs, for each of `390x844-dpr3`, `360x800-dpr3`, `360x800-dpr1`:
- `-before-roll.png`, `-roll4.png`, `-picked.png`, `-picked-slot4.png`, `-after-bake.png`, `-moss-roll4.png`

Decoded sizes: 1170×2532, 1080×2400 and 360×800.

## 9. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `d4209b6b`. No must-fix items.
