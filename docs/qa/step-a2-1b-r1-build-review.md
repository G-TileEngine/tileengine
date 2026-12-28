# Phase 1c.2 Wave 2 Step A2-1b r1 Branch Review: Smooth Booleans (smin) and Standalone Carve (slice 2 of 10)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `fdbd5601`)

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1b-r1-chatA`
- **Tip:** `fdbd56012d9f908b8cd00b0428f36ca26879e00e` (tree `ee9cf5b899341f3b56ce47e803df4ec9029dcefa`)
- **Code head:** `2488d2f6f5b3f426039b6f34d5e63e1c81534e9b` (tree `ce0d838960acdbb6a61e5f9ca3caaa5b2c93136c`)
- **Base / `origin/main`:** `7269a7ba3741050ed5f3f496e364b7c7c8f6885d` (`docs(maker,qa): add step A2-1b r1 kit and kit review`, `FLOOR 1669`)
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`
- **Kit review:** `docs/qa/step-a2-1b-r1-kit-review.md`, sha256 `38043bdf4ecd167cf281db92a5f6ff7f8cbf0ed64406fddb32274d4741cc10bb`, `81` lines, `OK TO SEND`.
- **Guide:** `docs/maker/steps/step-a2-1b.md`, sha256 `d332828f85d28c2f1a1128828c633cc852fae464a49772db6b762a5c10d7237b`, `413` lines, matching the approved kit and the hand-back.
- **Slice:** `sdf.ts` makes `smin` the polynomial smooth min (`SMIN_DEFAULT_K = 1`, `k <= 0` or non-finite falls back to `Math.min`, non-finite result falls back too) and exports `SMIN_DEFAULT_K`; `recipe-v2-ops.ts` reads the smooth field for the shape raster and the light gradient (`hardSmin = false`) and runs a standalone `carve` with `rect`, `ellipse` or `shape` masks and an optional `target` layer; `recipe-bake.ts` keeps a per-pixel owner-layer grid for v2 bakes and adds the optional `cleared(i)` sink hook; `recipe-inspect.ts` implements `cleared` by resetting `opIndex` to `-1`; `src/art/index.ts` re-exports `SMIN_DEFAULT_K`; new `tests/art/a2-1b-bool-carve.test.ts`; `tests/FLOOR` goes from `1669` to `1673`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `fdbd5601`, tip tree `ee9cf5b8`, code head (`HEAD^`) `2488d2f6` and code tree (`HEAD^^{tree}`) `ce0d8389` all match the reported values. The code head's parent is `7269a7ba`, which is `origin/main`.
- `git log --oneline origin/main..tip`: 2 commits, `2488d2f feat(art): step A2-1b smooth booleans and carve` and `fdbd560 docs(handback): step A2-1b r1`. Both have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `7269a7ba3741050ed5f3f496e364b7c7c8f6885d`. `origin/main` has not moved since the cut. It is one docs-only commit after the kit trial base `85858e07`, adding the guide and the kit review, so the code tree differs from the trial tree `0f6bc302` only by those docs.
- `git merge-tree --write-tree origin/main origin/step/a2-1b-r1-chatA`: exit 0, 0 conflicts, writes `ee9cf5b899341f3b56ce47e803df4ec9029dcefa` (the tip tree).
- `git diff --name-status origin/main HEAD`: exactly 10 files. The 7 product/test files are `M src/art/index.ts`, `M src/art/recipe-bake.ts`, `M src/art/recipe-inspect.ts`, `M src/art/recipe-v2-ops.ts`, `M src/art/sdf.ts`, `M tests/FLOOR`, `A tests/art/a2-1b-bool-carve.test.ts`. The code head to tip diff adds only `A handback/step-a2-1b/r1/{HANDBACK.md,changed-files.txt,stat.txt}`.
- Blobs and line counts against the approved kit: **7/7 match**.

| File | Blob | Lines |
|---|---|---|
| `src/art/sdf.ts` | `ebdccebb4a9b1b30643f05f9b1b32bb1fe909ad2` | 146 |
| `src/art/recipe-v2-ops.ts` | `d348a66112d5227ac3f6437c7ca105a3da4b9590` | 163 |
| `src/art/recipe-bake.ts` | `29f556407484d520f0b108f92dc9091f251e944b` | 169 |
| `src/art/recipe-inspect.ts` | `c1e0c89628f37b6c585b11b3fa4d54957de973fe` | 80 |
| `src/art/index.ts` | `97883788f08ca89873e9ff361966b9e4e2cfb506` | 17 |
| `tests/art/a2-1b-bool-carve.test.ts` | `316a966dfd2aefc5d63a03f661dbaa0089f06b8f` | 92 |
| `tests/FLOOR` | `e889d753021e246210069767100fe04589f4e975` | 1 (`1673`) |

- The sha256 values of all 7 files also match the "Shipped tests (sha256)" list in the hand-back.
- Source diff read in full. `sdfSmin` returns `Math.min(a, b)` when `!(k > 0)` or `k` is not finite, and also when the polynomial result is not finite; `sdfEval` passes `opt(t["k"], SMIN_DEFAULT_K)`. `rasterShape` and `litStep` now pass `false`. `applyV2Op` still skips hidden layers, failed `when` and ops with `at` before it reaches `carve`; a `carve` without a mask object is skipped. `rasterCarve` counts `(leaves or 1) * box` evaluations over the full mask box, skips unpainted pixels and pixels whose owner layer differs from `target`, counts only erased pixels as writes, and resets `mat` to `null`, `step` to `-1`, `sh` to `0`, `nolin` to `false` and the owner layer to `null`. `putPx` and `rasterShape` record the current layer in `ownLayer`. `cleared` only resets `opIndex`.
- `bash scripts/step-size.sh origin/main 2488d2f6`: `step-size: 183 changed lines (+165 -18)`, exit 0, under the `350` target and the `400` cap. Against the tip `HEAD` it is also `183`. Against `85858e07` it is `677` because it counts the two kit docs (413 + 81 = 494); that is a docs-count artefact, not a size breach. `git diff --stat origin/main HEAD^` is `7 files changed, 165 insertions(+), 18 deletions(-)`.
- Permanent pins: **7/7 unchanged** on the tip and equal to `origin/main`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51db…552f`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4…f42f`, `sha256sum -c` 4/4 OK), `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`, `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`, `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`, `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- Zero changes under `data/` and zero golden files changed. No added line in `src/` uses `requestAnimationFrame`, `setTimeout`, `setInterval`, `Math.random`, wall-clock time or chess code, and no new `??` was added. No scope creep: no `src/core/`, `src/sim/`, `tools/`, `scripts/`, `src/art/recipe-validate.ts`, dependency or cruiser change.

## 2. Hand-back

- `HANDBACK.md` (78 lines, sha256 `3eac24cd…54e6`), `changed-files.txt` (7 lines) and `stat.txt` (8 lines) were read in full. `changed-files.txt` lists the same 7 files; `stat.txt` is `7 files changed, 165 insertions(+), 18 deletions(-)`. The stated base, code head, tree, branch, guide sha256, blobs and sha256 list are accurate.
- Helper 1 (smooth blend, carve contract, owner layer, deferred slices): PASS on all five points; the cited lines (`sdf.ts` 5, 65, 68, 69, 70; `recipe-v2-ops.ts` 64, 113-116, 128-131; `recipe-inspect.ts` 37-39) match the shipped code. Helper 2 (scope, Law 12, blobs, step size, check:diff): PASS. Self-review: Done-means items and G1 to G10 marked done.
- The hand-back explains that the code tree is not the trial tree because the branch is cut from the kit commit; confirmed, the only difference is the kit docs.
- The hand-back records its own Node `v22.24.0` and npm `11.21.1`; this review ran Node `v24.24.0` and npm `11.21.2` and reproduced the same counts.
- `node tools/checks/box-paths.ts handback/step-a2-1b/r1/*`: `box-paths PASS`. Raw grep for box paths on the hand-back files: 0 hits.

## 3. Automated Gates

- `npm ci`: exit 0.
- `bash scripts/check-law.sh`: `check:law OK (src)`, exit 0.
- Root `npx tsc --noEmit -p tsconfig.json`: exit 0. Tools `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1673` tests, `1673` pass, `0` fail, `0` cancelled, `0` skipped; `check:floor OK (pass 1673, floor 1673)`; `typecheck` exit 0; `typecheck:tools` exit 0; `eslint --max-warnings 0` exit 0; depcruise `no dependency violations found (215 modules, 618 dependencies cruised)`; `check:state OK (src)`; `check:law OK (src)`; `check:diff findings: 0 (base 7269a7ba)`.
- Explicit `node scripts/check-diff.ts origin/main`: `check:diff findings: 0 (base origin/main 7269a7ba)`, exit 0.
- `node --test tests/art/a2-1b-bool-carve.test.ts tests/art/a2-1a-sdf.test.ts tests/recipe-parity.test.ts`: `9` tests, `9` pass, `0` fail.
- `node --test tests/art/*.test.ts`: `71` tests, `71` pass, `0` fail.
- 3x b2s smoke, sequential, ports `4341`, `4342`, `4344`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference at 390 s 7, 390 s 1, 360 s 6 and 360 s 1 with 0 px off by more than 2 (worst 1); HUD ungraded at 390 and 360 with 0 px differing outside the board. A first attempt on port `4343` was cut off by an interrupted review session before it finished (35 ok, 0 FAIL, no final line); it was not a smoke failure and was replaced by the complete run on `4344`.
- The working tree stayed clean after the gates (apart from the scratch probe files, deleted before the end) and `HEAD` stayed `fdbd5601`.

## 4. Independent Probes

Scratch Node probes ran against the branch tip and were deleted straight after the runs.

### `smin`

- **Fallback:** `k` of `0`, `-0`, `-2`, `-1e-9`, `NaN`, `Infinity` and `-Infinity` returns `Math.min(a, b)` exactly, over 8 input pairs (56 checks, 0 mismatches).
- **Default k:** `SMIN_DEFAULT_K` is `1` (`SDF_LIMITS.sminK`), an omitted argument equals `k = 1`, and a tree with absent `k` evaluates as `k = 1`.
- **Range and formula:** over `4950` samples (`k` of `0.25`, `1`, `2`, `4`, `6`), the result stays within `[min(a,b) - k/4, min(a,b)]` and matches the polynomial formula; `0` violations. When `|a - b| >= k` the result is exactly `Math.min(a, b)`. Equal inputs give `a - k/4`. Symmetry holds to `1.8e-15`.
- **Extremes:** `k = 1e308` stays finite (`-2.5e307` for `0.2, 0.4`; `-1e308` for `-1e308, 1e308`, the hard-union fallback).
- **Trees:** `hardSmin = true` reads `smin` as the union; `false` gives the smooth value (`-0.4689` vs `1.0311` at the notch `(8, 4.5)`). A 3-item `smin` equals the left-to-right fold and `subtract` of `smin` matches its definition, both at every pixel centre on 16x16.
- **Fillet:** the kit geometry (two radius-3 circles, `k 6`) paints `96` pixels with `smin` against `84` with `union`.
- **Raster and bounds coverage:** on 64x64, 10 `smin` trees (8-circle ring `k 2/8/20`, 8 colinear `k 12/30`, 8 identical circles `k 6`, separated circles `k 8/20`, nested `smin`, boxes `k 6`) give an owner grid equal to `sdfEval(..., false) <= 0` at every pixel centre: `0` missing, `0` extra owned. The `911` opaque pixels outside the field are the sprite outline drawn around owned pixels. `3450` pixels are painted only because of the smooth bulge, and `0` painted pixels fall outside `sdfBounds`.
- **Light gradient:** with default top-left light, `44` of the `96` painted pixels differ between `smin` and `union`, so the light gradient uses the smooth field.

### `carve`

- **Rect mask:** erases exactly `[x, x + w) x [y, y + h)`, including a rect starting at negative coordinates (`0` bad pixels). The RGBA equals the same plate with the box `subtract`ed.
- **Ellipse mask:** erases exactly the pixels the v1 `ellipse` op paints for the same `cx, cy, rx, ry`, on 3 cases (`0` bad pixels).
- **Shape mask:** the RGBA equals the plate with the same circle `subtract`ed. A shape mask with an `smin` tree erases the smooth blend (148 pixels remain vs 160 for the same circles under `union`).
- **Attribution (`cleared`):** a 4x4 hole in a 144-pixel plate: all `16` hole pixels have `opIndex -1`, of which `12` became outline pixels (alpha 255) and `4` became transparent, so no stale index remains. Op 0 `visiblePixels` is `128`, equal to the pixels it still owns. A later gold box repainting the centre is owned by op `2`. The carve op reports `paintedPixels 0`, `visiblePixels 0`.
- **Layers and target:** layer A painted by a v1 `rect` or a v2 `shape`, then layer B painted over part of A by a v1 `rect` or a v2 `shape` (4 combinations). `target: "a"` erased every pixel still owned by A and kept every pixel owned by B; `target: "b"` erased every pixel owned by B; no `target` erased every painted pixel. `0` bad pixels. With B painted first and A over it, `target: "b"` erased the `32` pixels B still owned and kept all `96` pixels owned by A. A pixel of B repainted by layer A is erased by `target: "a"`. A targeted carve leaves unlayered pixels alone. An unknown `target` is refused by validation (`recipeInvalid op[1] unknown layer "nope"`).
- **Skips:** a carve whose `when` is false, a carve on a hidden layer, and a carve with `at` leave the plate unchanged; the same `when` with the param true does carve. An object `at` is refused by validation (`recipeInvalid op[1] bad at`).
- **Evaluation budget:** 16 full-canvas two-leaf shapes plus one shape-mask carve is refused with `sdf evaluations exceeded 2097152`; 15 plus that carve is accepted. 32 full-canvas rect carves accepted, 33 refused. Ellipse masks count the outward-rounded box (`401 x 401`): 13 accepted, 14 refused. A shape mask with radius `1e9` is refused.
- **Write budget:** 4 full-canvas rects on 256x256 use exactly `262144` writes and are accepted; adding a full carve is refused with `pixel writes exceeded 262144`, and so is a carve whose `target` matches. The same carve with a non-matching `target` is accepted. 3 full rects plus a full carve (exactly `262144`) plus a second carve over the now-empty area is accepted.
- **Validation parity:** 20 carve and `smin` cases give the same accept/reject result, code and reason from `validateArtRecipe` and `readRecipeDoc`; `0` mismatches (`13` rejected).
- **Input document:** unchanged after `bakeRecipe` and `bakeRecipeInspect`.

### v1 goldens

- `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match the expected goldens, and `bakeRecipeInspect` gives the same RGBA. The v2-lifted `moss-crate` (`formatVersion: 2`) bakes to the same hashes at tiles 32 and 48.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `7269a7ba3741050ed5f3f496e364b7c7c8f6885d`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1b-r1-chatA` `fdbd56012d9f908b8cd00b0428f36ca26879e00e`. All unchanged.

## 6. Carried Non-blocking Notes (from the kit review)

1. **v1 owner grid grows.** `putPx` assigns `ownLayer[i] = curLayer` on v1 bakes, so the empty v1 `ownLayer` array grows as v1 pixels are written (always `null`). Pixels, goldens and results are unchanged; it is a small extra allocation on the v1 path.
2. **Carve attribution count.** A carve reports `paintedPixels 0` in the inspect op table, because `cleared` does not count erasures. The contract only requires the carved pixel's `opIndex` to become `-1`, which holds.
3. Interim items stay deferred as the guide says: ops with `at` (including gauntlet carves) are skipped until A2-1d, and `mirrorX`, `shadow: "auto"` and recipe-driven finish wait for A2-1c to A2-1e.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `fdbd5601`.
