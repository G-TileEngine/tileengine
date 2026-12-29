# Phase 1c.2 Wave 2 Step A2-1g r1 Post-Merge Check (PR #233): Seamless Tiles (slice 7 of 10)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `53728056f0e01ba2734f040b2d3d47d28d4ee97c` (`docs(qa): add step A2-1g r1 build review`, tree `46166b93d010006c80d997561147b5c8caff4bfe`)
- **Merge commit on `origin/main` (`HEAD^`):** `9fbaed90ec8a3b2e219dce6726d8c15d8ec6d550` (`Merge PR #233: Step A2-1g r1: seamless tiles`)
- **Parents:** `df286e9542774d22acaa88c7a59ff3b793286d36` (`origin/main` before the merge, `FLOOR 1698`) + `bcdc7b8bd1272dd4b3dbd52f9dcc8d10eaa10f1e` (reviewed branch tip)
- **Tree:** `bafd737b2da99ef0a423461167d6c51079a6ca99`
- **CEO merge OK:** `OK to merge bcdc7b8b` (`pt1407u`)

## 1. Git State

- `origin/main` is `53728056f0e01ba2734f040b2d3d47d28d4ee97c`, with the single parent `9fbaed90ec8a3b2e219dce6726d8c15d8ec6d550`. `git diff --name-status 9fbaed90 53728056` adds only `docs/qa/step-a2-1g-r1-build-review.md` (blob `bca658fe27e1f2f140b337d5ce173dc1997d6339`, `84` lines), sha256 `8d92c7e1c0055664bcfaf2070b7442535751dafa2c61d19c9657df55b70e029c`, byte-identical to the locked build review.
- The merge `9fbaed90ec8a3b2e219dce6726d8c15d8ec6d550` has parents `df286e9542774d22acaa88c7a59ff3b793286d36` and `bcdc7b8bd1272dd4b3dbd52f9dcc8d10eaa10f1e`, and tree `bafd737b2da99ef0a423461167d6c51079a6ca99`. `git merge-tree --write-tree df286e95 bcdc7b8b` writes the same tree (exit 0, 0 conflicts). `git diff --stat bcdc7b8b 9fbaed90` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `bcdc7b8b` has parent (code head) `fba2c47fa4b16e80c6302f75a24a6c643f4c7a7b` (tree `fdfb5daa76f67ba474c48e71b0e32bc2108f4206`), whose parent is `df286e9542774d22acaa88c7a59ff3b793286d36`, the merge-base.
- `origin/step/a2-1g-r1-chatA` and `refs/pull/233/head` are still `bcdc7b8bd1272dd4b3dbd52f9dcc8d10eaa10f1e`. The branch commits, the merge commit and the docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `df286e95`, the merge changes the 4 product/test files plus the 3 hand-back files (`7 files changed, 428 insertions(+), 1 deletion(-)`). `origin/main` adds only the build review (`8 files changed, 512 insertions(+), 1 deletion(-)`).
- `docs/maker/steps/step-a2-1g.md`: sha256 `3bb97a24ca053eee5d80717f772a805cac1c02848c8f7d699ac3f91cc44b56b5`, `459` lines. `docs/qa/step-a2-1g-r1-kit-review.md`: sha256 `043d1f1c3e9615a374b5a46cbfb68e02df682f8e34800c7f87746f38a2579b36`, `103` lines. Both match the branch review.
- **Product/test blobs (same at `9fbaed90`, `bcdc7b8b` and `53728056`): 4/4 match** the branch review.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/tile-seamless.ts` | A | `f81682ef8837f34e2367ad4699b3f46edee387c8` | 166 |
| `src/art/index.ts` | M | `1b8ffa0113dde44b09e7a2c861bd6676d13f817f` | 20 |
| `tests/art/a2-1g-seamless-tiles.test.ts` | A | `d49119b31af38f813c3fdc8650fd72ee198a3c3a` | 175 |
| `tests/FLOOR` | M | `a1efcad9e9f4e78abde101e54e0ade55295aa08f` | 1 (`1704`) |

- `tests/FLOOR` reads `1704` (base `1698`).
- **Step size:** the product step is `344` changed lines (`+343 -1`) against `df286e95`, under the `350` target and the `400` cap. On `origin/main`, `bash scripts/step-size.sh df286e95` prints `428 changed lines (+427 -1)`, because it also counts the `84`-line QA build review (`344 + 84 = 428`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- No change to `src/core/`, `src/sim/`, tools, scripts, data, or the existing recipe bake, inspect, validation and noise modules. The added `src` lines have `0` uses of `requestAnimationFrame`, `setTimeout`, `setInterval`, `Math.random`, `Date.now` or `performance.now`. `bash scripts/check-law.sh`: `check:law OK (src)`.
- **Hand-back:** `handback/step-a2-1g/r1/changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `df286e95..fba2c47f`. `node tools/checks/box-paths.ts` on the three hand-back files, the build review and the full diff `df286e95..53728056`: `box-paths PASS`; raw grep for box paths: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `53728056`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1704` tests, `1704` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1704, floor 1704)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (219 modules, 636 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 53728056` is main. Run separately against `df286e95`: `check:diff findings: 0 (base df286e95)`, exit 0.
- `node --test tests/art/a2-1g-seamless-tiles.test.ts`: `6` tests, `6` pass, `0` fail.
- Focused `node --test tests/art/a2-1g-seamless-tiles.test.ts tests/art/a2-1f-normal-map.test.ts tests/recipe-parity.test.ts`: `14` tests, `14` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`19` files): `102` tests, `102` pass, `0` fail.
- `3x` b2s smoke, sequential, ports `4201`, `4202`, `4203`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `53728056`. No Engine Architect verify script was run.

## 3. Independent Probe on `origin/main` `53728056`

Scratch Node probes: `9` checks passed, `0` failed.

- **v1 goldens:** `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match, through `bakeRecipe` and `bakeRecipeSeamlessTile`.
- **Wrap continuity:** `48` tiles at sizes 16x16, 24x16, 16x24, 1x1, 1x9 and 9x1, all 4 variants, fbm and vnoise. `10680` samples, including negative coordinates and positions past the edges, match the stored wrapped pixel: `0` mismatches. All pixels are opaque, and no tile of 16 or more on both sides is flat. Noise sampled `0.001` px on either side of the horizontal and vertical joins differs by at most `0.00000814`.
- **`tileSeam`:** a seamless tile reports delta `0`, `pass`, and its rgba is unchanged. Deliberately broken horizontal (delta `50`), vertical (delta `68`) and alpha (delta `255`) wraps report `fail` when declared seamless and `pass` when not declared. Invalid sizes and a short rgba buffer throw `RangeError`.
- **`tileVariant`:** deterministic and in range over 1024 cells, including negative coordinates. Counts 1 to 4 gave `1024`, `520/504`, `320/354/350` and `254/258/266/246`. Changing the seed changed `195` of `256` picks. The 4 variants differ pairwise, and variant `v` equals a bake with seed `+ v`. A recipe with `variants: 3` covers all 3 and matches the direct bake; a recipe without `variants` gives variant 0. Its input is unchanged. Invalid cells, counts and variants throw `RangeError`.
- **Non-seamless byte identity:** `12` comparisons at tiles 32 and 48, for v1 `moss-crate`, v2-lifted `moss-crate`, plain v2, `seamless: false`, an empty `tile` object, and `seamless: false` with `variants: 4`. Both `bakeRecipe` and the `baked` result of `bakeRecipeSeamlessTile` are identical to `bakeRecipe` on the pre-merge base `df286e95`, and no seamless tile is returned. Invalid recipes and bad `tile` values are refused.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `53728056f0e01ba2734f040b2d3d47d28d4ee97c`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1g-r1-chatA` `bcdc7b8bd1272dd4b3dbd52f9dcc8d10eaa10f1e`, `refs/pull/233/head` `bcdc7b8bd1272dd4b3dbd52f9dcc8d10eaa10f1e`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`428`). The product step remains `344`.
2. The branch review's carried notes still apply and none blocks: some fractional torus samples differ by floating-point noise of at most `6.12e-14` across a wrap, without changing the sampled RGBA; the guide's Done-means step-size base counts the kit docs and the earlier CTR note.

## 6. Reproduction

1. Make a fresh anonymous clone and check out `53728056f0e01ba2734f040b2d3d47d28d4ee97c`.
2. Run `npm ci`, `npx tsc --noEmit -p tsconfig.json`, `npx tsc -p tools/tsconfig.json --noEmit` and `npm run green`.
3. Run `node --test tests/art/a2-1g-seamless-tiles.test.ts tests/art/a2-1f-normal-map.test.ts tests/recipe-parity.test.ts` and `node --test tests/art/*.test.ts`.
4. Run `node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>` three times sequentially on distinct free ports.
5. Bake `data/recipes/moss-crate@1.json` at tiles 32 and 48 and compare the RGBA sha256 values with section 3.
6. Call `bakeSeamlessTile({ w: 24, h: 16, seed: 7 })`, compare `sample(24 + x, y)` and `sample(x, 16 + y)` with the stored pixels, run `tileSeam(tile, true)`, then change one sampled edge pixel and run it again.

## 7. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `df286e95` and the branch tip `bcdc7b8b`, the doc push adds only the locked build review, the 4 product/test blobs are the reviewed blobs, the v1 `moss-crate` goldens hold, seamless tiles wrap continuously, `tileSeam` detects broken wraps, `tileVariant` is deterministic and covers the requested variants, non-seamless recipes are byte-identical to the pre-merge base, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
