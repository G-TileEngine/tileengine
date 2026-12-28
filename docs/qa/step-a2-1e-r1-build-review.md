# Phase 1c.2 Wave 2 Step A2-1e r1 Branch Review: mirrorX + shadow: "auto" (slice 5 of 10)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `4aa605e8`)

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1e-r1-chatA`
- **Tip:** `4aa605e8f6e2f0c505f19706433b70007bdfb08f` (`docs(handback): step A2-1e r1`, tree `d0165a1289311d3aabad9c44776bcfa13a57156c`)
- **Code head:** `2576925867aa27b7e0e1e0eb46006e3c0e4b3cbb` (`feat(art): step A2-1e mirrorX and shadow auto`, tree `50a44a98058c73ce98092d23a3276f56a03498a2`)
- **Base / `origin/main`:** `0fcef41c78cf18127c28b27faff4e6f23a93a3f6` (`docs(maker,qa): add step A2-1e r1 kit and kit reviews`, `FLOOR 1685`)
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit reviews:** `docs/qa/step-a2-1e-r1-kit-review.md`, `66` lines, sha256 `309eac448d8022479510e754ae46863cf7b1503f9b4cef82ea2b5e867ce5bd83`; `docs/qa/step-a2-1e-r1-kit-review-v2.md`, `62` lines, sha256 `1c04fbf805fc448180a07c5c386e77a498994781dab10c9c758244ca88315239`, `OK TO SEND`.
- **Guide:** `docs/maker/steps/step-a2-1e.md`, `530` lines, sha256 `75e7cf46a33b5729674a1011911e769330d97ea537b62bf5f34a36b40be24414`, matching the approved v2 kit.
- **Slice:** `src/art/sockets.ts` adds `mirrorAxis` (foot, canvas or earlier op-id axis), `mirrorOwned` (snapshot, then copy owned pixels to `x' = 2A - x`, counting copies as writes), `autoShadow` and `shadowPivot`. `src/art/recipe-v2-ops.ts` adds `mirrorShade`, which copies the shade for tone, step, flat, `put`, `stamp`, `place` and `light: "none"` without a shade, and re-lights `sphere`, `lightShift` and SDF top-left copies with the x normal flipped and noise sampled at the destination. `src/art/recipe-bake.ts` mirrors after every painted v2 op and sets the auto shadow after colourise or finish. New `tests/art/a2-1e-mirror-shadow.test.ts` (7 tests). `tests/FLOOR` goes from `1685` to `1692`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `4aa605e8`, tip tree `d0165a12`, code head (`HEAD^`) `25769258` and code tree (`HEAD^^{tree}`) `50a44a98` all match the reported values. The code head's parent is `0fcef41c`, which is `origin/main`.
- `git log origin/main..tip`: 2 commits, `25769258 feat(art): step A2-1e mirrorX and shadow auto` and `4aa605e8 docs(handback): step A2-1e r1`. Both have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `0fcef41c78cf18127c28b27faff4e6f23a93a3f6`. `origin/main` is one docs-only commit after the kit trial base `0047943d`, adding the guide and the two kit reviews. Removing those three docs from the code tree `50a44a98` writes the approved v2 trial tree `b1648ef090c85e6a80e03a527f2bc1b4c2a0fb50` exactly.
- `git merge-tree --write-tree origin/main origin/step/a2-1e-r1-chatA`: exit 0, 0 conflicts, writes `d0165a1289311d3aabad9c44776bcfa13a57156c` (the tip tree).
- `git diff --name-status origin/main HEAD`: exactly 8 files: `M src/art/recipe-bake.ts`, `M src/art/recipe-v2-ops.ts`, `M src/art/sockets.ts`, `M tests/FLOOR`, `A tests/art/a2-1e-mirror-shadow.test.ts`, and `A handback/step-a2-1e/r1/{HANDBACK.md,changed-files.txt,stat.txt}`. `HEAD^..HEAD` adds only the 3 hand-back files. No change under `src/core/`, `src/sim/`, `tools/`, `scripts/`, `data/`, `src/project/` or `src/types/`, and none to `src/art/recipe-validate.ts`, `src/art/bases.ts`, `src/art/recipe-finish.ts`, `src/art/recipe-inspect.ts` or `src/art/index.ts`.
- Blobs and line counts against the approved v2 kit review: **5/5 match**. Each file ends with a newline.

| File | Blob | Lines |
|---|---|---|
| `src/art/recipe-bake.ts` | `e7f2bf9a25ffcc6730187b7a24679c43dca47663` | 226 |
| `src/art/recipe-v2-ops.ts` | `c2c31da4548a5097e40aad67469e5a6e742642fd` | 209 |
| `src/art/sockets.ts` | `0e628726385faea20edfd8dea2cb72c94005fee4` | 284 |
| `tests/art/a2-1e-mirror-shadow.test.ts` | `ff066a96c52408f8c0564559abaecf14a6785c00` | 157 |
| `tests/FLOOR` | `f245d2b6c8d0b322fd7345d3a39c0f87735d03a1` | 1 (`1692`) |

- The sha256 values of all 5 files match the "Shipped tests (sha256)" list in the hand-back.
- The guide and both kit reviews on the branch are the same content as on `origin/main`, with the line counts and sha256 values above.
- `scripts/step-size.sh 0fcef41c78cf18127c28b27faff4e6f23a93a3f6`: `step-size: 345 changed lines (+335 -10)`, `150-400: normal`, exit 0. Under the `350` target and the `400` hard cap. Against `0047943d` it prints `1003` (`+993 -10`), exit 1, because the three kit docs (530 + 66 + 62 = 658 lines) are counted; the hand-back discloses this.
- **Pins 7/7 unchanged** on the tip and on `origin/main`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- Imports stay inside `src/art/` and `src/types/`. The added lines contain no document-level `mirrorX` and no `_L`/`_R` socket swap.

## 2. Hand-back

- `handback/step-a2-1e/r1/changed-files.txt` is byte-identical to `git diff --name-status origin/main 25769258` (5 paths).
- `stat.txt` is byte-identical to `git diff --stat origin/main HEAD -- src tests`: 5 files, 335 insertions, 10 deletions.
- `HANDBACK.md` (76 lines) names base `0fcef41c`, code head `25769258`, tree `50a44a98`, branch `step/a2-1e-r1-chatA`, guide sha256 and 530 lines, step size `345 (+335 -10)`, green `1692/1692` with `FLOOR 1692`, targeted `14` pass, depcruise 217 modules / 627 dependencies / 0 violations, b2s `37 ok` `SMOKE PASS`, and gh-pages `d1ba6d57`. All of these match this review. It says the code tree differs from the trial tree only by the kit docs, which the reconstruction above confirms. It reports the b2s `SHA256SUMS` and `core-types.ts` pins by content sha256; both match. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path because google-chrome was not on PATH there; neither was committed. It claims no product deviation, and none was found.
- `node tools/checks/box-paths.ts` on the three hand-back files and on the full branch diff: `box-paths PASS`. A raw grep for the box prefixes finds nothing in either.

## 3. Gates on the Branch Tip

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0. `tests 1692`, `suites 9`, `pass 1692`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1692, floor 1692)`. `eslint --max-warnings 0` clean (standalone run exit 0). `depcruise`: `no dependency violations found (217 modules, 627 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base 0fcef41c)`.
- Explicit `node scripts/check-diff.ts 0fcef41c78cf18127c28b27faff4e6f23a93a3f6`: `check:diff findings: 0`, exit 0.
- Targeted `node --test tests/art/a2-1e-mirror-shadow.test.ts tests/art/a2-1d-sockets.test.ts tests/recipe-parity.test.ts`: `14` tests, `14` pass, `0` fail.
- All `tests/art/*.test.ts` (17 files): `90` tests, `90` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `8981`, `8982`, `8983`: each `37 ok`, `0` FAIL, `SMOKE PASS`.
- The working tree stayed clean after the runs. No Engine Architect verify script was run.

## 4. Mirror and Shadow Probes on the Branch Tip

Scratch Node probes ran against the checked-out tip: `72` checks passed, `0` failed once probe-oracle mistakes were corrected (see note 1).

- **Goldens:** v1 `moss-crate@1` tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. The v2-lifted `moss-crate` parity fixture is byte-identical to v1 at tiles 32 and 48. Of the reader-valid v2 parity fixtures, `15` bake and `v2 hidden layer valid` fails with `anchorEmpty "head"`, as on A2-1d.
- **Rework fix 1 (`$slot` materials):** `$armor` (`armor: "bark"`) on `ellipse` with `sphere`, `ellipse` with `sphere` and explicit `cx`, `ellipse` with `lightShift`, `rect` with `sphere`, `rect` with `lightShift`, and `shape` with `light: "none"` and `sphere`, each with `mirrorX`, bakes without error and byte-identical to the same op with `mat: "bark"`. `lightShift` keeps luminance `276` on the upper-left and `158` on the lower-right of both the source and the mirrored side.
- **Rework fix 2 (op spanning the axis):** `stamp` `"01234"` across the axis equals `"43210"` on width 24 with foot 12, width 23 with foot 11, and width 24 with foot 11 (stamp placed so its centre is the axis), `0` byte diffs each. `place` `"A...B"` across the axis equals `"B...A"`. A spanning `rect` with `sphere` leaves its source side unchanged. A spanning `put` equals the unmirrored `put`. A mirrored `stamp` on layer `gear` has its copies erased by a later `carve` targeting `gear`, and keeps them when the carve targets `body`. A mirrored `put` outline equals two separate `put`s, so `nolin` is preserved.
- **Rework fix 3 (`shape`, `light: "none"`, explicit sphere `cx`):** circle `c [6, 10]` with `cx 5` and `mirrorX` equals the same circle plus circle `c [19, 10]` with `cx 20`, `0` byte diffs. `ellipse` with explicit `cx 5` equals the manual pair at `cx 19` / `cx 20`, `0` byte diffs. `shape` with `light: "none"` and no shade copies its shade.
- **Axes:** `mirrorX: true` maps columns `3, 4, 5` to `19, 20, 21`; `{ axis: "foot" }` is identical; `{ axis: "canvas" }` maps them to `18, 19, 20`; missing `foot` uses `12`; custom `foot [10, 25]` maps `4` to `16`; `mirrorX: false` equals no mirror. On odd width 23 the canvas axis equals the foot axis; on width 30 the canvas axis maps `2` to `27`. An op-id axis uses that op's box centre (`blk` `2..5`, centre `3.5`, maps `3` to `4`), and when the axis op is itself mirrored its box includes its copies (centre `12`, maps `3` to `21`). A later `at` with `centerRight` on a mirrored op lands at column `23` (expanded box `2..22`), versus `6` when that op is not mirrored.
- **Sockets:** `at: "hand_L"` with `mirrorX` owns columns `6` and `18`, so no `_L`/`_R` swap.
- **Errors:** self or later axis id gives `anchorForwardRef`. `__proto__`, `constructor`, `toString`, `hasOwnProperty`, `nope` and the socket name `hand_L` give `unknown anchor target "<name>"`. A hidden-layer axis op and a fully off-canvas axis op give `anchorEmpty "<id>"`. A hidden or `when`-skipped op that itself has `mirrorX: true` is skipped and bakes. Document-level `mirrorX`, `carve` + `mirrorX`, and `stamp.flip` + `mirrorX` (`mirrorX conflicts with flip`) are rejected.
- **Ownership and edges:** a later overwrite of an earlier op's source pixel does not remove that op's mirror copy. A later mirrored op copies only pixels it still owns. A copy that would land off canvas is skipped. A pixel on the axis is not copied.
- **Budgets:** `250` full-canvas mirrored rects fail with `recipeOverBudget` `pixel writes exceeded 262144`, while the same rects without `mirrorX` succeed. `62` SDF shapes (8 leaves, bounds `64x64`) with `mirrorX` fail with `recipeOverBudget` `sdf evaluations exceeded 2097152`, while the same shapes without `mirrorX` succeed; `61` succeed either way.
- **`shadow: "auto"`:** B1 body pixels give `["e", 0.1, -1, 6, 1.5]` within `1e-9`, unchanged with `ink` or `tinted` outline and at tile 48, and the sprite pixels are unchanged. An explicit shadow wins. Recipe `ground_pivot [10, 25]` gives `cx 2.1`, `cy 0`. With no `foot`, the default foot is the pivot; with custom `foot [4, 20]` and no `bodyBase`, the foot is the pivot. Empty and all-carved bakes give `[]`. Mirrored pixels widen the auto shadow. On the v2-lifted `moss-crate` with a `base` at `ops[0]`, `shadow: "auto"` returns the computed ellipse, not the base's shadow.
- **Immutability and inspect:** the input document is unchanged. `bakeRecipeInspect` rgba and shadow match `bakeRecipe` at tiles 32 and 48 on mirror + sphere + finish + auto shadow, and the mirrored leg's inspect box spans both sides (`minX 8`, `maxX 16`).
- **Build law:** the added lines contain no `requestAnimationFrame`, timer, `Math.random` or clock. `100` mirrored SDF + sphere + finish + auto-shadow bakes took `71.5 ms`.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `0fcef41c78cf18127c28b27faff4e6f23a93a3f6`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1e-r1-chatA` `4aa605e8f6e2f0c505f19706433b70007bdfb08f`. All unchanged.

## 6. Non-Blocking Notes

1. **Probe oracles.** Several first-pass probe failures came from the probe itself, not the branch: an expected stamp that still carried `mirrorX`, a reversed-stamp comparison where the stamp was not centred on the axis, `lightShift` sampled one column off the mirrored rect, a manual ellipse placed at `cx 18` instead of `19`, attribution read over a full-canvas fill, a write count below the cap, and a v1 shadow compared with an absent recipe field. Each was re-run with the correct oracle and passed.
2. **Step-size base in the guide.** The guide's Done-means line names `0047943d`, which counts the kit docs (`1003`). The product count against the kit commit `0fcef41c` is `345`, matching the trial. The hand-back discloses this.
3. **Explicit sphere `cx` on the axis.** A shape centred on the axis with an explicit `cx` equal to the axis is re-lit with the mirrored `cx` (`25 - cx`), so it is not identical to the unmirrored bake. This follows the stated rule that reflecting pixel columns `x -> 24 - x` moves a continuous centre to `25 - c`, and no Done-means line requires otherwise.
4. **DSK contract example slot name.** The pre-existing `hairM` slot mismatch in the DSK v2 example remains; `recipe-validate.ts` is unchanged by this slice.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `4aa605e8`.
