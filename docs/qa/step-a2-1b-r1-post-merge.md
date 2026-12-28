# Phase 1c.2 Wave 2 Step A2-1b r1 Post-Merge Check (PR #228): Smooth Booleans (smin) and Standalone Carve (slice 2 of 10)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `006d466108f5233ee40d967c2bd720e3659c4fa6` (`docs(qa): add step A2-1b r1 build review`, tree `ea5c2873cfe491586004479f45abef4a30c25a20`)
- **Merge commit on `origin/main` (`HEAD^`):** `17b9f60dac4a2e283a341b36810cae938cd06315` (`Merge PR #228: feat(art): Phase 1c.2 Wave 2 Step A2-1b r1 (smooth booleans smin + standalone carve op)`)
- **Parents:** `7269a7ba3741050ed5f3f496e364b7c7c8f6885d` (`origin/main` before the merge, `FLOOR 1669`) + `fdbd56012d9f908b8cd00b0428f36ca26879e00e` (reviewed branch tip)
- **Tree:** `ee9cf5b899341f3b56ce47e803df4ec9029dcefa`
- **CEO merge OK:** `OK to merge fdbd5601` (2026-12-28, London time, UTC+0)

## 1. Git State

- `origin/main` is `006d466108f5233ee40d967c2bd720e3659c4fa6`, with parent `17b9f60dac4a2e283a341b36810cae938cd06315` and tree `ea5c2873cfe491586004479f45abef4a30c25a20`. `git diff --name-status 17b9f60d 006d4661` adds only `docs/qa/step-a2-1b-r1-build-review.md` (blob `07e50ee08ed658673174abd75e7616f0f00a81a6`, `105` lines), sha256 `8c9ae7fd7e429b5e310d61d9aff0e539d7ad837fb705b064f39dd214bef22745`, byte-identical to the locked build review (mode `444`).
- The merge `17b9f60dac4a2e283a341b36810cae938cd06315` has parents `7269a7ba3741050ed5f3f496e364b7c7c8f6885d` and `fdbd56012d9f908b8cd00b0428f36ca26879e00e`, and tree `ee9cf5b899341f3b56ce47e803df4ec9029dcefa`. All match the report, and the tree equals `git merge-tree --write-tree 7269a7ba fdbd5601` (`ee9cf5b899341f3b56ce47e803df4ec9029dcefa`, exit 0, 0 conflicts), the same tree the branch review recorded. `git diff --stat fdbd5601 17b9f60d` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `fdbd5601` has parent (code head) `2488d2f6f5b3f426039b6f34d5e63e1c81534e9b` (tree `ce0d838960acdbb6a61e5f9ca3caaa5b2c93136c`), whose parent is `7269a7ba3741050ed5f3f496e364b7c7c8f6885d`. The merge-base of `7269a7ba` and `fdbd5601` is `7269a7ba`.
- `origin/step/a2-1b-r1-chatA` and `refs/pull/228/head` are still `fdbd56012d9f908b8cd00b0428f36ca26879e00e`. The remote `refs/heads/main` agrees with the clone.
- The merge, the branch commits and the docs commit all carry noreply author and committer emails.
- **PR #228** (GitHub API): title `feat(art): Phase 1c.2 Wave 2 Step A2-1b r1 (smooth booleans smin + standalone carve op)`, state `closed`, `merged: true`, merged at 06:20 London time (UTC+0), `merge_commit_sha` `17b9f60dac4a2e283a341b36810cae938cd06315`, head `step/a2-1b-r1-chatA` `fdbd5601`, base `main` `7269a7ba`, `2` commits, `10` changed files, `+258 -18`. Open pull requests: `0`.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (remote agrees, re-checked at the end).
- Against `7269a7ba`, the merge changes the 7 product/test files plus the 3 hand-back files (`10 files changed, 258 insertions(+), 18 deletions(-)`). `origin/main` adds only the build review on top of that (`11 files changed, 363 insertions(+), 18 deletions(-)` against `7269a7ba`).
- `docs/maker/steps/step-a2-1b.md` on `origin/main`: sha256 `d332828f85d28c2f1a1128828c633cc852fae464a49772db6b762a5c10d7237b`, `413` lines, the locked kit guide. `docs/qa/step-a2-1b-r1-kit-review.md`: sha256 `38043bdf4ecd167cf281db92a5f6ff7f8cbf0ed64406fddb32274d4741cc10bb`, `81` lines.
- **Product/test blobs (same at `17b9f60d`, `fdbd5601` and `006d4661`): 7/7 match.**

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/sdf.ts` | M | `ebdccebb4a9b1b30643f05f9b1b32bb1fe909ad2` | 146 |
| `src/art/recipe-v2-ops.ts` | M | `d348a66112d5227ac3f6437c7ca105a3da4b9590` | 163 |
| `src/art/recipe-bake.ts` | M | `29f556407484d520f0b108f92dc9091f251e944b` | 169 |
| `src/art/recipe-inspect.ts` | M | `c1e0c89628f37b6c585b11b3fa4d54957de973fe` | 80 |
| `src/art/index.ts` | M | `97883788f08ca89873e9ff361966b9e4e2cfb506` | 17 |
| `tests/art/a2-1b-bool-carve.test.ts` | A | `316a966dfd2aefc5d63a03f661dbaa0089f06b8f` | 92 |
| `tests/FLOOR` | M | `e889d753021e246210069767100fe04589f4e975` | 1 (`1673`) |

- `tests/FLOOR` reads `1673`.
- **Step size:** the product step is `183` changed lines (`+165 -18`) against `7269a7ba` (`git diff --stat 7269a7ba 2488d2f6`: `7 files changed, 165 insertions(+), 18 deletions(-)`), the count the branch review recorded, under the `<= 350` target and the `400` cap. On `origin/main` `006d4661`, `bash scripts/step-size.sh 7269a7ba` prints `288 changed lines (+270 -18)`, because it also counts the `105`-line QA build review doc added after the merge (`183 + 105 = 288`); the product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `7269a7ba`:** `src/core/`, `src/sim/`, `src/rules/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` and `data/` all `0` diff. Under `docs/` only `docs/qa/step-a2-1b-r1-build-review.md` is added.
- **Build law spot check:** the added lines under `src/` have `0` uses of `requestAnimationFrame`, `setTimeout`, `setInterval` or `Math.random`.
- **Hand-back:** `handback/step-a2-1b/r1/` holds exactly `HANDBACK.md` (`78` lines, sha256 `3eac24cd75eb8bcd7323e53c806b57724c31f699715ab0dc077b760ed58454e6`), `changed-files.txt` (`7` lines) and `stat.txt` (`8` lines). `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `7269a7ba..2488d2f6` (`7 files changed, 165 insertions(+), 18 deletions(-)`). `node tools/checks/box-paths.ts handback/step-a2-1b/r1 docs/qa/step-a2-1b-r1-build-review.md`: `box-paths PASS`; raw grep for box paths: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `006d4661`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `bash scripts/check-law.sh`: `check:law OK (src)`, exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1673` tests, `1673` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1673, floor 1673)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (215 modules, 618 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main` (`HEAD 006d4661 is the base itself (main): only uncommitted lines are checked`). Run separately against `7269a7ba3741050ed5f3f496e364b7c7c8f6885d`: `check:diff findings: 0 (base 7269a7ba)`, exit 0.
- `node --test tests/art/a2-1b-bool-carve.test.ts tests/art/a2-1a-sdf.test.ts tests/recipe-parity.test.ts`: `9` tests, `9` pass, `0` fail.
- `node --test tests/art/*.test.ts`: `71` tests, `71` pass, `0` fail.
- `3x` b2s smoke, sequential, ports `4351`, `4352`, `4354`: each `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference at 390 s 7, 390 s 1, 360 s 6 and 360 s 1 with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`, `27.89 MiB` at `360`); HUD ungraded `0` px differ outside the board. A first attempt on port `4353` was cut off by an interrupted check session before it finished (`35 ok`, `0` FAIL, no final line); it was not a smoke failure and was replaced by the complete run on `4354`.
- The working tree stayed clean after the gates, and `HEAD` stayed `006d4661`.

## 3. Independent Probe on `origin/main`

A scratch Node probe ran against `origin/main` `006d4661`: `31` checks, all `PASS`.

### `smin`

- **Fallback:** `k` of `0`, `-0`, `-2`, `-1e-9`, `NaN`, `Infinity` and `-Infinity` returns `Math.min(a, b)` exactly, over 8 input pairs (`56` checks, `0` mismatches).
- **Default k:** `SMIN_DEFAULT_K` is `1` (`SDF_LIMITS.sminK`), an omitted argument equals `k = 1`, and a tree with absent `k` evaluates as `k = 1` at every pixel centre on 16x16.
- **Range and formula:** over `8405` samples (`k` of `0.25`, `1`, `2`, `4`, `6`), the result stays within `[min(a, b) - k/4, min(a, b)]`; `0` violations, `0` `NaN`. When `|a - b| >= k` (`5124` samples) the result is exactly `Math.min(a, b)`. Equal inputs give `a - k/4`, and symmetry holds.
- **Extremes:** `k = 1e308` stays finite (`-2.5e307` for `0.2, 0.4`; `-1e308` for `-1e308, 1e308`, the hard-union fallback).
- **Fillet:** the kit geometry (two radius-3 circles, `k 6`) paints `96` opaque pixels with `smin` against `84` with `union`.
- **Trees:** `hardSmin = true` reads `smin` as the union; `false` gives the smooth value (`-0.4689` vs `1.0311` at the notch `(8, 4.5)`). A 3-item `smin` equals the left-to-right fold and `subtract` of `smin` matches its definition, both at every pixel centre on 16x16.
- **Light gradient:** with default light, the `smin` and `union` bakes of the same two circles differ in `144` RGBA bytes, so the light gradient uses the smooth field.
- **Raster and bounds coverage:** on 64x64, 10 `smin` trees (8-circle ring `k 2/8/20`, 8 colinear `k 12/30`, 8 identical circles `k 6`, separated circles `k 8/20`, nested `smin`, boxes `k 6`) give an owner grid equal to `sdfEval(..., false) <= 0` at every pixel centre: `6208` owned pixels, `0` missing, `0` extra owned. The `1091` opaque pixels outside the field are the sprite outline drawn around owned pixels. `3728` pixels are painted only because of the smooth bulge, and `0` painted pixels fall outside `sdfBounds`.

### `carve`

- **Rect mask:** a `4x3` rect and a rect starting at negative coordinates (`x -3, y -2`) change no pixel outside the mask and its one-pixel outline neighbourhood (`0` bad pixels).
- **Ellipse mask:** erases exactly the pixels the v1 `ellipse` op paints for the same `cx, cy, rx, ry`, on 3 cases (`0` bad pixels).
- **Shape mask:** a circle mask erases exactly the circle (`0` bad pixels). A shape mask with an `smin` tree erases the smooth blend (`76` plate pixels remain owned vs `88` for the same circles under `union`).
- **Attribution (`cleared`):** a `4x3` hole in the plate: all `12` hole pixels have `opIndex -1`, of which `10` became outline pixels and `2` became transparent, so no stale index remains. A `4x4` hole (`16` pixels, `14` outline, `1` transparent, plus `1` centre pixel repainted by a later gold rect and owned by op `2`): `0` stale indices; op 0 `visiblePixels` is `128`. The carve op reports `paintedPixels 0`, `visiblePixels 0`.
- **Layers and target:** layer A painted by a v1 `rect` or a v2 `shape`, then layer B painted over part of A by a v1 `rect` or a v2 `shape` (4 combinations). `target: "a"` erased every pixel still owned by A and kept every pixel owned by B; `target: "b"` erased every pixel owned by B; no `target` erased every painted pixel. `0` bad pixels. With B painted first and A over it, `target: "b"` erased the `39` pixels B still owned and kept all `100` pixels owned by A. A targeted carve leaves unlayered pixels alone (`34` checked, `0` bad). An unknown `target` is refused by validation (`recipeInvalid op[1] unknown layer "nope"`).
- **Skips:** a carve whose `when` is false, a carve on a hidden layer, and a carve with `at` leave the plate byte-identical; the same `when` with the param true does carve.
- **Evaluation budget:** 16 full-canvas two-leaf shapes plus one shape-mask carve is refused with `sdf evaluations exceeded 2097152`; 15 plus that carve is accepted. 32 full-canvas rect carves accepted, 33 refused. Ellipse masks count the outward-rounded box: 13 accepted, 14 refused. A shape mask with radius `1e9` is refused.
- **Write budget:** 4 full-canvas rects on 256x256 plus a full carve is refused with `pixel writes exceeded 262144`, and so is a carve whose `target` matches. The same carve with a non-matching `target` is accepted. 3 full rects plus a full carve plus a second carve over the now-empty area is accepted.
- **Input document:** unchanged after `bakeRecipe` and `bakeRecipeInspect`.

### v1 goldens

- `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match the expected goldens, and `bakeRecipeInspect` gives the same RGBA. The v2-lifted `moss-crate` (`formatVersion: 2`) bakes to the same hashes at tiles 32 and 48.
- The scratch probe script was deleted with the temporary clone.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `006d466108f5233ee40d967c2bd720e3659c4fa6`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1b-r1-chatA` `fdbd56012d9f908b8cd00b0428f36ca26879e00e`, `refs/pull/228/head` `fdbd56012d9f908b8cd00b0428f36ca26879e00e`. All unchanged.

## 5. Carried Non-Blocking Notes

- The branch review's carried notes still apply and none blocks: `putPx` assigns `ownLayer[i] = curLayer` on v1 bakes, so the empty v1 owner-layer array grows as v1 pixels are written (always `null`; pixels and goldens unchanged); a carve reports `paintedPixels 0` in the inspect op table, while the contract only requires the carved pixel's `opIndex` to become `-1`, which holds; interim items stay deferred as the guide says (ops with `at`, including gauntlet carves, are skipped until A2-1d, and `mirrorX`, `shadow: "auto"` and recipe-driven finish wait for A2-1c to A2-1e).

## 6. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `7269a7ba` and the branch tip `fdbd5601`, the doc push adds only the locked build review, the 7 product/test blobs are the reviewed blobs, the smooth `smin` blend, the smooth light gradient, the `carve` masks, the `target` layer ownership, the `cleared` attribution and the budgets behave as specified on `origin/main`, the v1 `moss-crate` goldens are unchanged, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
