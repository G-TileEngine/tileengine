# Phase 1c.2 Wave 2 Step A2-1c r1 Post-Merge Check (PR #229): v2 Finish Wiring (slice 3 of 10)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `63ed99ac1c22ae14ed9afa90db6afb3c24b7db1d` (`docs(qa): add step A2-1c r1 build review`, tree `6ef7d6ddc04a1fd0ed8bc2935256c9b94c89713f`)
- **Merge commit on `origin/main` (`HEAD^`):** `5823607ab26f76561c45e538495bb69634f985b6` (`Merge pull request #229 from G-TileEngine/step/a2-1c-r1-chatA`)
- **Parents:** `c4eeb29265191dea3b3e152255248af404370223` (`origin/main` before the merge, `FLOOR 1673`) + `654d0f0ee28d9ff80e1ed07bce5e9e8f80c83c1d` (reviewed branch tip)
- **Tree:** `f3aa2ba98b9b7f26c9e934257f7dac2eb4091c4c`
- **CEO merge OK:** `OK to merge 654d0f0e` (2026-12-28 10:42, London time, UTC+0)

## 1. Git State

- `origin/main` is `63ed99ac1c22ae14ed9afa90db6afb3c24b7db1d`, with parent `5823607ab26f76561c45e538495bb69634f985b6` and tree `6ef7d6ddc04a1fd0ed8bc2935256c9b94c89713f`. `git diff --name-status 5823607a 63ed99ac` adds only `docs/qa/step-a2-1c-r1-build-review.md` (blob `facb8791f68a188c09f363e57bb94db37b9bf595`, `96` lines), sha256 `bb2ec4d37c31866505e12c4cb38abe6fbee65d66c3b24d259c556de577a9e107`, byte-identical to the locked build review.
- The merge `5823607ab26f76561c45e538495bb69634f985b6` has parents `c4eeb29265191dea3b3e152255248af404370223` and `654d0f0ee28d9ff80e1ed07bce5e9e8f80c83c1d`, and tree `f3aa2ba98b9b7f26c9e934257f7dac2eb4091c4c`. All match the report, and the tree equals `git merge-tree --write-tree c4eeb292 654d0f0e` (`f3aa2ba98b9b7f26c9e934257f7dac2eb4091c4c`, exit 0, 0 conflicts), the same tree the branch review recorded. `git diff --stat 654d0f0e 5823607a` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `654d0f0e` has parent (code head) `993d771a409623a8ea15564c9735f18ea366553e` (tree `8087474a49f7ad2097a645ac7a14b123be73b894`), whose parent is `c4eeb29265191dea3b3e152255248af404370223`. The merge-base of `c4eeb292` and `654d0f0e` is `c4eeb292`.
- `origin/step/a2-1c-r1-chatA` and `refs/pull/229/head` are still `654d0f0ee28d9ff80e1ed07bce5e9e8f80c83c1d`. The remote `refs/heads/main` agrees with the clone.
- The branch commits and the docs commit carry noreply author and committer emails. The merge commit `5823607a` was made through GitHub's merge button: its committer is `GitHub <noreply@github.com>` and its author is the merging account's own email rather than a noreply address (see note 1).
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (remote agrees, re-checked at the end).
- Against `c4eeb292`, the merge changes the 6 product/test files plus the 3 hand-back files (`9 files changed, 349 insertions(+), 8 deletions(-)`). `origin/main` adds only the build review on top of that (`10 files changed, 445 insertions(+), 8 deletions(-)` against `c4eeb292`).
- `docs/maker/steps/step-a2-1c.md` on `origin/main`: sha256 `a9dc684739347bc6b1a25b01a159da8e2d11a7df4505d4101f6511f4de34b6a9`, `451` lines, the locked kit guide. `docs/qa/step-a2-1c-r1-kit-review.md`: sha256 `5669405bb2e915702c264450c121aad02b3f2e5d5273c1ebeb9543a8a2aa7ee0`, `73` lines.
- **Product/test blobs (same at `5823607a`, `654d0f0e` and `63ed99ac`): 6/6 match** the approved kit and build reviews.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/recipe-bake.ts` | M | `9392eec9337314be7d35f647e47fd102ba37ed62` | 174 |
| `src/art/recipe-finish.ts` | A | `52e106005486ce7f023b5d610de3a6b7c0330f81` | 92 |
| `src/art/recipe-v2-ops.ts` | M | `132912a96f344b232b7218755df23f485cf04fc6` | 165 |
| `src/art/sel-out.ts` | M | `d9bccb9c8af4ec411ebba7da657d2cb4168cc429` | 138 |
| `tests/art/a2-1c-finish.test.ts` | A | `3ad27ff81c12c31c0a2060533df2c898542e4e14` | 151 |
| `tests/FLOOR` | M | `b3892d90113f76ed33c803a311f8954c9826fa37` | 1 (`1680`) |

- `tests/FLOOR` reads `1680`.
- **Step size:** the product step is `267` changed lines (`+259 -8`) against `c4eeb292` (`git diff --stat c4eeb292 993d771a`: `6 files changed, 259 insertions(+), 8 deletions(-)`), the count the branch review recorded, under the `<= 350` target and the `400` cap. On `origin/main` `63ed99ac`, `bash scripts/step-size.sh c4eeb292` prints `363 changed lines (+355 -8)`, because it also counts the `96`-line QA build review doc added after the merge (`267 + 96 = 363`); the product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `c4eeb292`:** `src/core/`, `src/sim/`, `src/rules/`, `src/editor/`, `src/project/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs`, `data/` and `src/art/shade-modes.ts` all `0` diff. Under `docs/` only `docs/qa/step-a2-1c-r1-build-review.md` is added.
- **Build law spot check:** the four touched modules have `0` uses of `requestAnimationFrame`, `setTimeout`, `setInterval` or `Math.random`. `recipe-finish.ts` imports only `blocks`, `palette`, `sel-out`, `shade-modes` and `sprite`.
- **Hand-back:** `handback/step-a2-1c/r1/` holds exactly `HANDBACK.md` (`77` lines, sha256 `27174a39b38e68f93aab7f73170b49423bd682c772ea4a9bc37d0a84f616f922`), `changed-files.txt` (`6` lines) and `stat.txt` (`7` lines). `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `c4eeb292..993d771a` (`6 files changed, 259 insertions(+), 8 deletions(-)`). `node tools/checks/box-paths.ts` on the three hand-back files, the build review and the full diff `c4eeb292..63ed99ac`: `box-paths PASS`; raw grep for box paths: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `63ed99ac`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1680` tests, `1680` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1680, floor 1680)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (216 modules, 623 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main` (`HEAD 63ed99ac is the base itself (main): only uncommitted lines are checked`). Run separately against `c4eeb29265191dea3b3e152255248af404370223`: `check:diff findings: 0 (base c4eeb292)`, exit 0.
- `node --test tests/art/a2-1c-finish.test.ts tests/art/a1-1h-sel-out.test.ts tests/art/a1-1e-shade-modes.test.ts tests/recipe-parity.test.ts`: `20` tests, `20` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`15` files): `78` tests, `78` pass, `0` fail.
- `3x` b2s smoke, sequential, ports `8961`, `8962`, `8963`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference at 390 s 7 and 390 s 1 with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `63ed99ac`. No Engine Architect verify script was run.

## 3. Independent Probe on `origin/main`

A scratch Node probe ran against `origin/main` `63ed99ac`: `27` checks, all `PASS`.

### v1 goldens and v2 lift

- `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match the expected goldens, and `bakeRecipeInspect` gives the same RGBA.
- v2-lifted `moss-crate` (`formatVersion: 2`) with `finish` absent, `{}`, `{selout: false}`, `{dither: "none"}` or `{outline: "tinted"}` is byte-identical to v1 at tiles 32 and 48, through `bakeRecipe` and `bakeRecipeInspect`.

### Inspect parity, ink outline and carve, all finish options on

- `PALETTE.outline.colour` is `#2a1630` (`42,22,48`).
- With every finish option on (`selout`, `ao` radius 2, `dither: "bayer4"`, `outline: "ink"`), lifted `moss-crate` gives `bakeRecipeInspect` RGBA byte-identical to `bakeRecipe` at tiles 32 and 48. The finish changes `118` pixels at tile 32 and `168` at tile 48, and alpha is unchanged.
- On lifted `moss-crate` with all finish options on, the outer outline pixels (opaque pixels whose plain-bake inspect `opIndex` is `-1`) number `84` at tile 32 and `126` at tile 48. Every one keeps `opIndex === -1` and is ink `#2a1630`; every transparent pixel is `opIndex -1`.
- `bakeRecipe` vs `bakeRecipeInspect`: `42` bakes across 7 scenes (overlap, sphere plus front ellipse, rect carve hole, ellipse carve with brick texture, shape circle with a shape carve, non-square `24x9` textured rect touching the edges with a carve, same-material role boundary), all with every finish option on, tiles 32 and 48, seeds 0, 5 and 123: `0` rgba mismatches.
- Outer and hole outline pixels across those `42` bakes: `1848` checked, every one `opIndex === -1` and ink `#2a1630`, `0` bad.
- Carve: pixels erased by the carve and hole outline pixels, compared with the same document without the carve, `1128` checked, all `opIndex === -1`, `0` bad. The interior of the `4x4` rect hole is `opIndex -1`.
- The input document is unchanged after `bakeRecipe` and `bakeRecipeInspect`.
- The scratch probe script was deleted with the temporary clone.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `63ed99ac1c22ae14ed9afa90db6afb3c24b7db1d`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1c-r1-chatA` `654d0f0ee28d9ff80e1ed07bce5e9e8f80c83c1d`, `refs/pull/229/head` `654d0f0ee28d9ff80e1ed07bce5e9e8f80c83c1d`. All unchanged.

## 5. Non-Blocking Notes

1. The merge commit `5823607a` records the merging GitHub account's own email as its author, where the PR #228 merge `17b9f60d` recorded a noreply author. The committer is `GitHub <noreply@github.com>`, and the tree, parents and content are exactly the reviewed ones. This is commit metadata only and does not affect the verdict; later merges made the same way will show the same author.
2. The GitHub API was rate-limited for anonymous requests during this check, so the PR state was confirmed from git refs instead: `refs/pull/229/head` is `654d0f0e`, and that commit is the second parent of the merge on `origin/main`.
3. The branch review's carried notes still apply and none blocks: shape light stored as a locked band step is not dithered by `finish.dither`; the lifted `moss-crate` outline count is recorded for later inspect UI work; interim items stay deferred as the guide says (`bodyBase`, sockets and `at` anchors to A2-1d, `mirrorX` and `shadow: "auto"` to A2-1e, seamless wrapped textures to the tile slices).

## 6. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `c4eeb292` and the branch tip `654d0f0e`, the doc push adds only the locked build review, the 6 product/test blobs are the reviewed blobs, the v1 `moss-crate` goldens and the v2-lifted parity hold on `origin/main`, `bakeRecipeInspect` matches `bakeRecipe` with every finish option on, outer and carve outline pixels keep `opIndex -1` and the ink colour `#2a1630`, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
