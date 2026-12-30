# Phase 1c.4 Step SB-1b r2 Post-Merge Check (PR #243): Roll 4 Variants strip and Bake bar

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `0182e5f7048857911dc25feb81d9658717b916a3` (`docs(qa): add step SB-1b r2 build review`, tree `afd3b633a52c660d34f03f74d9f4f0553e79093c`)
- **Merge commit on `origin/main` (`HEAD^`):** `50d320f4522e1f74e73945f49b7b2c3a33940519` (`Merge PR #243: Phase 1c.4 SB-1b r2: Roll 4 Variants strip`)
- **Parents:** `d3a4f2d7bf82760ac0d6b0628eba10d3e3346413` (`origin/main` before the merge, `FLOOR 1765`) + `d4209b6b62306ffe96450de92a82031fd4ec978a` (reviewed branch tip)
- **Tree:** `8d8d7cd5de4ad7bee3b6e1bd4031622229f63fe8`

## 1. Git State and PR

- GitHub PR #243, "Phase 1c.4 SB-1b r2: Roll 4 Variants strip", is closed and merged into `main` as `50d320f4522e1f74e73945f49b7b2c3a33940519` at 23:39:07 GMT on 30 Dec 2026. Its head is `step/sb-1b-r2-chatA` at `d4209b6b62306ffe96450de92a82031fd4ec978a`; its base was `d3a4f2d7`. It has 2 commits and 8 changed files (`+270 -10`).
- `origin/main` is `0182e5f7048857911dc25feb81d9658717b916a3`, with the single parent `50d320f4522e1f74e73945f49b7b2c3a33940519`. `git diff --name-status 50d320f4 0182e5f7` adds only `docs/qa/step-sb-1b-r2-build-review.md` (blob `db02eee41510e1555a89ea215abdbc837890a870`, `169` lines), sha256 `c6bac16e44a111cd72b46fac9d26ba493bc554a552ff51c16bc41e334246c715`, byte-identical to the locked build review. Nothing else is on `origin/main` after the merge.
- The merge `50d320f4522e1f74e73945f49b7b2c3a33940519` has parents `d3a4f2d7bf82760ac0d6b0628eba10d3e3346413` and `d4209b6b62306ffe96450de92a82031fd4ec978a`, and tree `8d8d7cd5de4ad7bee3b6e1bd4031622229f63fe8`. Recomputed `git merge-tree --write-tree d3a4f2d7 d4209b6b` writes the same tree (exit 0, 0 conflicts), matching the recorded trial merge.
- The reviewed tip `d4209b6b` (tree `0573c7fcdeed74b8dc928728ac520f959b076192`) has parent (code head) `c7913277cc1501d4e05817804ae888df276afa84` (tree `a1e20c2c0eb62f55a299841446f7cf1641fdc535`), whose parent is `d11e0a5fdbdab4ffbe036e382ff1cb255a49fb18`, the merge-base of the two merge parents.
- Main had moved from `d11e0a5f` through `f6c96fa7` to `d3a4f2d7` before the merge. Those two commits changed 6 documentation files only (`527 insertions(+), 13 deletions(-)`): the recipe authoring guide, `project-format.md`, the Phase 1c.4 plan and checklist, the A2-1m docs review and CN-039. `git diff d4209b6b 50d320f4` contains the same 6 changes, and each of those files on the merge is identical to `d3a4f2d7`.
- `origin/step/sb-1b-r2-chatA` and `refs/pull/243/head` are still `d4209b6b62306ffe96450de92a82031fd4ec978a`. The kit docs commit, the intervening main commits, the branch commits, the merge commit and the build-review commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `d3a4f2d7`, the merge changes the 5 product/test files plus the 3 hand-back files (`8 files changed, 270 insertions(+), 10 deletions(-)`). `origin/main` adds only the build review (`9 files changed, 439 insertions(+), 10 deletions(-)`). The hand-back commit adds only `handback/step-sb-1b/r2/HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge 50d320f4` with `pass 1769 fail 0 (floor 1769)`; the saved verify-push log records `RESULT PASS push 0182e5f7` with the same test counts. The gates below were run again independently.

### Review docs already on main

The kit docs commit `d11e0a5f`, against its parent `1b798218acfa7abae6532481d38c87c2a3636a3e`, changed 7 files, docs only (`1073 insertions(+), 17 deletions(-)`). The five review docs below were already on main at `d3a4f2d7` before the merge and remain byte-identical on `50d320f4` and `0182e5f7`.

| File | Added in | Lines | sha256 | Locked local copy |
|---|---|---:|---|---|
| `docs/maker/steps/step-sb-1b.md` | `d11e0a5f` | 387 | `7981e2a28b927cf18c12bfd9a13ffe019824a2c70a89c41840c0b644be22cb40` | `sb-1b-r2-v2/step-sb-1b.md`, identical |
| `docs/qa/step-sb-1b-r1-kit-review-v1.md` | `d11e0a5f` | 165 | `10b6a50cc56284f21be886afe561f17acf1aef3c9d5f6d24666d7b08b2f04868` | `step-sb-1b-r1-kit-review.md`, identical |
| `docs/qa/step-sb-1b-r1-kit-review-v2.md` | `d11e0a5f` | 97 | `afbb7f7262cdaa46c89d0a77ed261486fc07871dbd76854dc20e2d59af312980` | `step-sb-1b-r1-kit-review-v2.md`, identical |
| `docs/qa/step-sb-1b-r1-kit-review-v3.md` | `d11e0a5f` | 207 | `a19a3d9e77479e5bd94debd08579d2b90ccf7e5db31ddf1cf2b6131b8e09af84` | `step-sb-1b-r1-kit-review-v3.md`, identical |
| `docs/qa/step-sb-1b-r2-kit-review.md` | `d11e0a5f` | 190 | `892e3763681c9f3bfd42dbf333cc78e7f87f9d38f3595606b15106aea396d261` | `step-sb-1b-r2-kit-review.md`, identical |
| `docs/qa/step-a2-1m-docs-review.md` | `f6c96fa7` | 156 | `2bdeca1c656d31153f8cf9096076976d5347e35b4a202d3a56cce809fd721d89` | `step-a2-1m-docs-review.md`, identical |

### Product, pins and hand-back

- **Product/test blobs (same at `c7913277`, `d4209b6b`, `50d320f4`, `0182e5f7` and in the working tree): 5/5 match** the blob hashes in the guide and the branch review.

| File | Action | Blob | Lines |
|---|---|---|---|
| `tests/FLOOR` | M | `ff5a5069a753e1f0f6cbf0cd01c5f3fc74029be5` | 1 (`1769`) |
| `tests/tools/sb-1b-roll-ref.test.ts` | A | `ef885ad1354231be84a2c70286ca83776da0a6b3` | 99 |
| `tools/maker/app.css` | M | `a43b31cb78397a11beb11ae5fc19d5d9625f11b0` | 367 |
| `tools/maker/sketchbook-roll.ts` | A | `f430ccc2d78bcbdc7dbdd80831be4d7e4291d846` | 44 |
| `tools/maker/sketchbook.ts` | M | `99a806d539db559b0e35a0ed9719eb93d73aa405` | 230 |

- Reverting the seven kit docs from the code tree `a1e20c2c` to their `1b798218` state in a separate index writes `05e48669a68aaf053c857e014d405b236b1b3b83`, the approved kit trial tree.
- `tests/FLOOR` reads `1769` (base `1765`).
- **Step size:** the product step is `188` changed lines (`+178 -10`) against `d11e0a5f`, under the `350` target and the `400` cap. On `origin/main`, `bash scripts/step-size.sh d3a4f2d7bf82760ac0d6b0628eba10d3e3346413` prints `357 changed lines (+347 -10)`, exit 0, because it also counts the `169`-line QA build review (`188 + 169 = 357`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main, `d3a4f2d7` and `d11e0a5f` have the same blob.
- **Build law:** the `78` added `tools` lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, network calls, local/session storage, new `Map` caches or chess references. The only `requestAnimationFrame` in `tools/maker` remains the pre-existing `tools/maker/fx-strip.ts:35`. The merge leaves `src`, `scripts`, `tools/play-stage`, `tools/play-game`, `tests/tools/golden`, `data`, `package.json`, `package-lock.json` and `tools/maker/home.ts` unchanged from `d3a4f2d7`. `bash scripts/check-law.sh`: `check:law OK (src)`. The slice is Maker-only, so no phone rows are needed.
- **Hand-back:** `handback/step-sb-1b/r2/changed-files.txt` is byte-identical to `git diff --name-status d11e0a5f c7913277`, and `stat.txt` is byte-identical to `git diff --stat d11e0a5f c7913277`. `git diff --check d3a4f2d7 0182e5f7` is clean.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the build review, the five earlier review docs, the guide, the full diff `d11e0a5f..0182e5f7` and this post-merge document: `box-paths PASS`. Raw grep for box paths on this post-merge document: `0` hits. The only raw-grep hits in the other files are the approved kit guide's generic temp-directory setting at `docs/maker/steps/step-sb-1b.md:7` and `:91`, which are builder instructions naming the standard temporary directory.

## 2. Automated Gates (freshly run on `origin/main` `0182e5f7`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1769` tests, `1769` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1769, floor 1769)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (225 modules, 663 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 0182e5f7` is main. Run separately against `d3a4f2d7`: `check:diff findings: 0 (base d3a4f2d7)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (428 modules, 1436 dependencies cruised)`.
- `npx depcruise --config .dependency-cruiser.cjs src`: exit 0, `no dependency violations found (225 modules, 663 dependencies cruised)`.
- Focused, `node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts`: `34` tests, `34` pass, `0` fail.
- **v1 goldens:** re-baked `data/templates/demo.tileproj/recipes/moss-crate@1.json` (byte-identical to `data/recipes/moss-crate@1.json`) with default params and the default seed: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match.
- Smokes ran once each, one after another, after all other gates and the visual recheck finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9502`: exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`. HUD ungraded: `0 of 631800 px` differ outside the board at `390` and `0 of 583200 px` at `360`.
  - f4b1, port `9503`: exit 0, `14 ok`, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 3.30 ms | 5.10 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 2.60 ms | 3.00 ms |

- The working tree stayed clean after the gates, and `HEAD` stayed `0182e5f7`. No verify script was run.

## 3. Visual and Recipe Recheck on `origin/main` `0182e5f7`

### Roll 4 pick and re-bake

`runRoll4` on the demo template's `stone-lantern@1`, default params, base seed 0, tiles 16, 32 and 48: 3/3 rolls gave 4 variants with 4 distinct RGBA. For each slot, `pickRollSlot` returned `picked`, and `bakeRecipe` with the returned seed and params gave RGBA byte-identical to the variant: **12/12**. All three tiles gave the same values below.

| Slot | Seed | height | moss | tint | Keeper reasons | RGBA sha256 (first 16 hex) | Re-bake identical |
|---|---:|---:|---:|---:|---|---|---|
| 0 | 1754645187 | 1 | 0 | 1 | none | `cb34f07ea6c9df41` | yes |
| 1 | 3609970365 | 2 | 2 | 0 | none | `7803b9cb2fe87b8f` | yes |
| 2 | 956428117 | 1 | 2 | 2 | none | `461edc20b8268e2a` | yes |
| 3 | 3855597146 | 0 | 2 | 1 | paletteCount | `64f3a1105e9bf0a3` | yes |

`moss-crate@1` at tile 32, default params, base seed 0, gave 4 identical keeper variants, as expected for a recipe with no noise or vary block.

### Visual recheck at 390

Built Maker (`tools/maker/build.ts`) at commit `0182e5f7`, served at `/maker/` on port `9501`, headless Chrome 157.0.8103.78 with touch, 390×844 DPR 3. Fresh demo project → More → Bake Sketchbook → recipe picker → Stone Lantern → Roll 4 Variants → variant 2 → Bake. Boxes are `getBoundingClientRect()` in CSS px, copied from the probe output.

| State | Control | x | y | w | h | right | bottom |
|---|---|---:|---:|---:|---:|---:|---:|
| Picker | Picker sheet | 0 | 220 | 390 | 624 | 390 | 844 |
| Picker | Picker close | 334 | 242 | 44 | 44 | 378 | 286 |
| Picker | Stone Lantern row | 14 | 396 | 362 | 70 | 376 | 466 |
| Before Roll 4 | Bake | 12 | 782 | 179 | 52 | 191 | 834 |
| Picked variant 2 | Variant 1 | 12 | 684 | 87 | 80 | 99 | 764 |
| Picked variant 2 | Variant 2 | 105 | 684 | 87 | 80 | 192 | 764 |
| Picked variant 2 | Variant 3 | 198 | 684 | 87 | 80 | 285 | 764 |
| Picked variant 2 | Variant 4 | 291 | 684 | 87 | 80 | 378 | 764 |
| Picked variant 2 | Bake | 12 | 782 | 179 | 52 | 191 | 834 |
| Picked variant 2 | Roll 4 Variants | 199 | 782 | 179 | 52 | 378 | 834 |

- **Picker:** the sheet is 624 px high, titled "Choose a recipe", with "2 recipes in this project": Moss Crate (current) and Stone Lantern. Its close button is 44×44. Tapping Stone Lantern closes the picker and shows Stone Lantern in the studio.
- **Roll 4:** before rolling there are no variant tiles. After tapping `Roll 4 Variants`, four tiles numbered 1–4 appear, each 87×80, with 4 distinct 44×44 canvas images. The strip is labelled "Roll 4 Variants". All four cards are keepers marked ✓.
- **Pick and Bake:** tapping variant 2 sets only that card to `aria-pressed="true"` and changes the stage canvas hash from `7039bea5/nz4608/80x112` to `1f3c8305/nz4768/80x112`. Tapping `Bake` leaves the studio open and the stage hash unchanged (`1f3c8305/nz4768/80x112`).
- **Bounds, tap targets, overlaps:** before rolling, after Roll 4, after picking and after Bake, `0` controls are outside the viewport, `0` are under 44×44, `0` controls or sections overlap, and `0` text elements are clipped or ellipsized. `Bake` stays 179×52 and `Roll 4 Variants` stays 179×52. No page scroll (844/844 vertically, 390/390 horizontally). The studio is `role="dialog"` `aria-modal="true"`. No tab bar, no reference row, `0` file inputs.
- **Screenshot pixels:** in the decoded Roll 4 screenshot, the four tiles at CSS points (20, 700), (115, 700), (208, 700) and (301, 700) are all white `(255, 255, 255)`. After picking variant 2, tile 2 at (115, 700) is `(255, 243, 196)` and the other three remain white. Bake at (25, 808) is blue `(47, 91, 255)`, and Roll 4 Variants at (215, 808) is white. The picked and after-Bake screenshots are pixel-identical.
- **Clock, storage and errors:** in each of the four studio states, a 600 ms idle wait recorded `0` `requestAnimationFrame`, `0` `setTimeout` and `0` `setInterval`. OPFS: `29` files, `0` changed (Law 10). Page errors and console errors: `0`. External requests: `0` (only same-origin `blob:` URLs).
- **Inline inspection:** all five screenshots were viewed. The picker shows both recipe thumbnails, names and sizes with the full title and close button. The studio shows the Stone Lantern centred on the stage, the zoom controls, the four numbered variant cards and the Bake and Roll 4 Variants bar. The selected second card has a yellow fill and gold and blue rings. Nothing is overlapping or clipped.

| Screenshot (mode 444, inspected inline) | Device px | sha256 | Branch review screenshot |
|---|---:|---|---|
| `sb-1b-r2-qa-shots-postmerge/390x844-dpr3-picker.png` | 1170×2532 | `bea76e3602d5c1cb90064add2112fb6d8999ed6b873662ed1490868ed165f04a` | not captured |
| `sb-1b-r2-qa-shots-postmerge/390x844-dpr3-before-roll.png` | 1170×2532 | `1dd3fc3f0259d0628435ebadf937a7c25c01a3b2f5df057b44a65e2b22f36c35` | byte-identical |
| `sb-1b-r2-qa-shots-postmerge/390x844-dpr3-roll4.png` | 1170×2532 | `e10b971afa51db13ec471cedda1aab7d5b1ffdf87dd97ba5820a0410ef174a78` | byte-identical |
| `sb-1b-r2-qa-shots-postmerge/390x844-dpr3-picked.png` | 1170×2532 | `b92ae3c52650773345cf216609850be1f7652d2658b50cf73bb8efee723b8b8c` | byte-identical |
| `sb-1b-r2-qa-shots-postmerge/390x844-dpr3-after-bake.png` | 1170×2532 | `b92ae3c52650773345cf216609850be1f7652d2658b50cf73bb8efee723b8b8c` | different: branch review picked variant 4 before Bake |

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `0182e5f7048857911dc25feb81d9658717b916a3`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/sb-1b-r2-chatA` `d4209b6b62306ffe96450de92a82031fd4ec978a`, `refs/pull/243/head` `d4209b6b62306ffe96450de92a82031fd4ec978a`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`357`, exit 0). Against the branch base `d11e0a5f` it prints `897 changed lines (+874 -23)`, exit 1, because it also counts the documentation that reached main before the merge. Against `1b798218` it prints `1967 changed lines (+1937 -30)`, exit 1, because it also counts the kit docs. The product step remains `188`.
2. The branch review's other notes still stand: the builder measured 78 px tiles in its own environment while this check measures 80 px tiles, the hand-back's pre-commit `check:diff` wording, the builder skipping `npm ci`, keyboard focus not being trapped in the dialog (pre-existing, deferred to SB-1b1), and the test file name `tests/tools/sb-1b-roll-ref.test.ts`.
3. `npm ci` printed that it found 10 dependency vulnerabilities (9 moderate, 1 critical), the same count as in the previous post-merge check. `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #243 merged the reviewed tip `d4209b6b`, the merge tree equals the recomputed trial merge `8d8d7cd5` and preserves the documentation that reached main before it, the doc push adds only the locked build review, the earlier review docs and the 5 product/test blobs match, the picker and Roll 4 strip work at 390 with 80 px tiles and a 179×52 Bake button, all 4 variants are distinct and picking then re-baking is byte-identical, the v1 `moss-crate` goldens hold, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
