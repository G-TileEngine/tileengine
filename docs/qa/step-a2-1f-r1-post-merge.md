# Phase 1c.2 Wave 2 Step A2-1f r1 Post-Merge Check (PR #232): Normal Map Export (slice 6 of 10)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-28 to 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Checked `origin/main`:** `3f3870c47a2cfac80bedca27d82f12292332cba3` (`docs(qa): add step A2-1f r1 build review`, tree `60f18abe2e8715e58ca9e4cfaf517a92b15bafd5`)
- **Merge commit (`HEAD^`):** `9787deb9ca8d036b7011f7bc70fe5c525152d39f` (`Merge PR #232: Step A2-1f r1: normal map export`)
- **Parents:** `fcb11df4b727eae3846d68f7467552a9d5cbf1c1` (`origin/main` before the merge, `FLOOR 1692`) + `32075202d3e9b19558c3552b2b27d7110a473e8e` (reviewed branch tip)
- **Tree:** `df1c3be0b7766a88b1a7f3990ca7569edad9e2d9`
- **CEO merge OK:** `OK to merge 32075202` (`pt1403u`)

## 1. Git State

- `3f3870c47a2cfac80bedca27d82f12292332cba3` has the single parent `9787deb9ca8d036b7011f7bc70fe5c525152d39f`. `git diff --name-status 9787deb9 3f3870c4` adds only `docs/qa/step-a2-1f-r1-build-review.md` (blob `73a7fb2f8f9343fdc75c78b12e1c0c43574f360d`, `89` lines), sha256 `daf18b5fe5246274c85daf40877b0b05534dae7527e1f901257a5dc13d178217`, byte-identical to the locked build review.
- The merge `9787deb9ca8d036b7011f7bc70fe5c525152d39f` has parents `fcb11df4b727eae3846d68f7467552a9d5cbf1c1` and `32075202d3e9b19558c3552b2b27d7110a473e8e`, and tree `df1c3be0b7766a88b1a7f3990ca7569edad9e2d9`. `git merge-tree --write-tree fcb11df4 32075202` writes the same tree (exit 0, 0 conflicts), matching the branch review's trial merge.
- The reviewed tip `32075202` (tree `18d058c6d9231a30ee8721107f73e6589e36224b`) has parent (code head) `bde065c669800f524568645a7c65e618dbdface8` (tree `a44e13fcf2d4901ebe79311920efb22a13ae7913`), whose parent is `52ac091a5381e9408a41a821dc132e66165ef3e5`, the merge-base. Before the merge, main had moved from `52ac091a` to `fcb11df4` with one docs-only change, `docs/maker/combat-test-realm.md` (`+8`). `git diff --stat 32075202 9787deb9` shows only that file, which does not overlap the branch.
- `origin/step/a2-1f-r1-chatA` and `refs/pull/232/head` are still `32075202d3e9b19558c3552b2b27d7110a473e8e`. The branch commits, the merge commit and the docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `fcb11df4`, the merge changes the 4 product/test files plus the 3 hand-back files (`7 files changed, 359 insertions(+), 1 deletion(-)`). `3f3870c4` adds only the build review (`8 files changed, 448 insertions(+), 1 deletion(-)`).
- `docs/maker/steps/step-a2-1f.md`: sha256 `183f3c74336661d4bd9f5ddb87da4d0016b44157f35ac876b21b6b6ce24a9716`, `376` lines. `docs/qa/step-a2-1f-r1-kit-review.md`: sha256 `9238b4db37840d11e96371288a30c4a3125d7b273e9de7e16c7d76912e0052b6`, `76` lines. Both match the branch review.
- **Product/test blobs (same at `9787deb9`, `32075202` and `3f3870c4`): 4/4 match** the branch review.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/normal-map.ts` | A | `7290bfd8bc8bc5ffd061ebde08fa1f9b300e5fae` | 130 |
| `src/art/index.ts` | M | `3f4df3318b93dafcffc479d3ab52d88e0c68d8b9` | 19 |
| `tests/art/a2-1f-normal-map.test.ts` | A | `ce540d603c7a62ecb2b1c16e9703567fb497454a` | 143 |
| `tests/FLOOR` | M | `4e43fed58372fd7e9db11476f0c56bf30f751c06` | 1 (`1698`) |

- `tests/FLOOR` reads `1698` (base `1692`).
- **Step size:** the product step is `276` changed lines (`+275 -1`) against `52ac091a` (`git diff --stat 52ac091a bde065c6 -- src tests`: `4 files changed, 275 insertions(+), 1 deletion(-)`), under the `350` target and the `400` cap. On `3f3870c4`, `bash scripts/step-size.sh fcb11df4` prints `365 changed lines (+364 -1)`, because it also counts the `89`-line QA build review (`276 + 89 = 365`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- No change to `src/core/`, `src/sim/`, tools, scripts, data, or the existing recipe bake, inspect, finish and validation modules. The added `src` lines have `0` uses of `requestAnimationFrame`, `setTimeout`, `setInterval`, `Math.random`, `Date.now` or `performance.now`. `bash scripts/check-law.sh`: `check:law OK (src)`.
- **Hand-back:** `handback/step-a2-1f/r1/changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `52ac091a..bde065c6`. `node tools/checks/box-paths.ts` on the three hand-back files, the build review and the full diff `52ac091a..3f3870c4`: `box-paths PASS`; raw grep for box paths: `0` hits.

## 2. Automated Gates (freshly run on `3f3870c4`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1698` tests, `1698` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1698, floor 1698)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (218 modules, 631 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 3f3870c4` is main. Run separately against `52ac091a`: `check:diff findings: 0 (base 52ac091a)`, exit 0.
- `node --test tests/art/a2-1f-normal-map.test.ts`: `6` tests, `6` pass, `0` fail.
- Focused `node --test tests/art/a2-1f-normal-map.test.ts tests/art/a2-1e-mirror-shadow.test.ts tests/recipe-parity.test.ts`: `15` tests, `15` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`18` files): `96` tests, `96` pass, `0` fail.
- `3x` b2s smoke, sequential, ports `4191`, `4192`, `4193`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `3f3870c4`. No Engine Architect verify script was run.

## 3. Independent Probe on `3f3870c4`

Scratch Node probes ran against `3f3870c4`: `15` checks passed, `0` failed.

- **v1 goldens:** `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match, including after a normal-map call. The v2 lift is byte-identical at both tiles.
- **Outlines:** v1 `moss-crate` has `84` outline pixels at tile 32 and `126` at tile 48; `0` remain in the normal map and `0` body pixels are missing.
- **Packing and edges:** flat centre `(128, 128, 255, 255)`, outside `(0, 0, 0, 0)`; left edge `R 70`, right edge `R 185`, top edge `G 70`, bottom edge `G 185`. Output is a `Uint8ClampedArray`, symmetric left/right and top/bottom within rounding, deterministic, and the input is unchanged. A canvas-filling shape also tilts outward at its borders.
- **Bevel:** from the left edge inward, `R` reads `70, 70, 70, 97`, then `128`, consistent with `NORMAL_BEVEL_PX = 4`.
- **Owners and holes:** two touching regions keep a seam (`R 158` and `R 97`), while the same pixels without an owner are flat there (`R 128`); the owner buffer is unchanged. A transparent hole is transparent in the map and its four neighbours tilt toward it. Alpha `1` gives the same map as alpha `255`. A recipe carve hole is transparent, and its left and right neighbours tilt toward it (`R 177`, `R 78`).
- **Luminance:** a bright pixel makes its left neighbour `R 114`, right `R 141`, above `G 114` and below `G 141`. `lumaWeight: 0` removes this effect, and the default equals `0.35`.
- **Invalid inputs:** bad sizes, mismatched rgba and owner buffers throw `RangeError`; `null`, an invalid recipe and an array document return a failure (`8` rejected cases). A `256x256` map is accepted.
- **Recipe helper:** six finish variants (sel-out, AO, dither, `ink` outline, `tinted` outline, and combined) give the same map as no finish. The input document, including `finish`, is unchanged, a frozen document works, and tiles 32 and 48 give the same map.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `1faf265f0e7ef6b05ae4db9403c1f63f74941d47`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1f-r1-chatA` `32075202d3e9b19558c3552b2b27d7110a473e8e`, `refs/pull/232/head` `32075202d3e9b19558c3552b2b27d7110a473e8e`.
- During the check, `origin/main` moved from `3f3870c4` to `1faf265f0e7ef6b05ae4db9403c1f63f74941d47` (`docs(maker): CTR note - Kestrel Water Bot positional shield pulse`, tree `cb1abf0835669b0c4fe7af790ecc895f2300e9fe`, 2026-12-28 23:52 GMT), whose parent is `3f3870c4`. It changes only `docs/maker/combat-test-realm.md` (`7 insertions(+), 1 deletion(-)`). All 4 product/test blobs and all 7 pins on that commit are the same as on `3f3870c4`. This does not affect the verdict.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on the checked main counts the post-merge build review (`365`). The product step remains `276`.
2. The branch review's carried notes still apply and none blocks: `lumaWeight` is unvalidated for non-finite values; a malformed direct `bakeNormalMap` source throws `TypeError`; the `bakeRecipeNormalMap` comment differs from the code, which deletes v2 `finish` as the guide specifies; `NORMAL_BEVEL_PX = 4`; the guide's Done-means step-size base counts the kit docs.

## 6. Reproduction

1. Make a fresh anonymous clone and check out `3f3870c47a2cfac80bedca27d82f12292332cba3`.
2. Run `npm ci`, `npx tsc --noEmit -p tsconfig.json`, `npx tsc -p tools/tsconfig.json --noEmit` and `npm run green`.
3. Run `node --test tests/art/a2-1f-normal-map.test.ts tests/art/a2-1e-mirror-shadow.test.ts tests/recipe-parity.test.ts` and `node --test tests/art/*.test.ts`.
4. Run `node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>` three times sequentially on distinct free ports.
5. Bake `data/recipes/moss-crate@1.json` at tiles 32 and 48 and compare the RGBA sha256 values with section 3.

## 7. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed trial merge of `fcb11df4` and the branch tip `32075202`, the doc push adds only the locked build review, the 4 product/test blobs are the reviewed blobs, the v1 `moss-crate` goldens hold, normal-map packing, outward edges, region seams, holes and outline removal behave as specified, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
