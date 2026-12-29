# Phase 1c.2 Wave 2 Step A2-1j r1 Post-Merge Check (PR #236): cleanEdge Rotation + fx-look (slice 10 of 10)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `1eb40cf69040ebd0f79d02d2a039d1414d29a62d` (`docs(qa): add step A2-1j r1 build review`, tree `333a91c166f503b61f9c2ab09afaa89c41964643`)
- **Merge commit on `origin/main` (`HEAD^`):** `83e1bbf997c838473092c48f632c55b41ad296b7` (`Merge PR #236: Step A2-1j r1: cleanEdge rotation and fx-look`)
- **Parents:** `47a3c9fe274e985150d0e9b2286246556d4568d8` (`origin/main` before the merge, `FLOOR 1714`) + `06da113e272c72c455433416daf88fd2b1099297` (reviewed branch tip)
- **Tree:** `a71a8c59d0c042718054a225fa51434601389ec7`

## 1. Git State

- `origin/main` is `1eb40cf69040ebd0f79d02d2a039d1414d29a62d`, with the single parent `83e1bbf997c838473092c48f632c55b41ad296b7`. `git diff --name-status 83e1bbf9 1eb40cf6` adds only `docs/qa/step-a2-1j-r1-build-review.md` (blob `2a3b7ba1ad990019c6b188e427d8a49b93e938af`, `91` lines), sha256 `148db0cda494aa30091a81dbbd4f5dc55999b4c6caee82e054c5ffd26936e21b`, byte-identical to the locked build review.
- The merge `83e1bbf997c838473092c48f632c55b41ad296b7` has parents `47a3c9fe274e985150d0e9b2286246556d4568d8` and `06da113e272c72c455433416daf88fd2b1099297`, and tree `a71a8c59d0c042718054a225fa51434601389ec7`. `git merge-tree --write-tree 47a3c9fe 06da113e` writes the same tree as the QA trial merge, without conflicts. `git diff --stat 06da113e 83e1bbf9` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `06da113e` has parent (code head) `a96ae28f829424d1efa678710709c4dde5716751` (tree `df1eb5f393cd9faa6b15da149510f655429e064b`), whose parent is `47a3c9fe274e985150d0e9b2286246556d4568d8`, the merge-base.
- `origin/step/a2-1j-r1-chatA` and `refs/pull/236/head` are still `06da113e272c72c455433416daf88fd2b1099297`. The branch commits, the merge commit and the docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `47a3c9fe`, the merge changes the 7 product/test files plus the 3 hand-back files (`10 files changed, 426 insertions(+), 15 deletions(-)`). `origin/main` adds only the build review (`11 files changed, 517 insertions(+), 15 deletions(-)`).
- `docs/maker/steps/step-a2-1j.md`: sha256 `23decc6a7b1d1a0af6e48def3861f75fbee41c3dbde451dc570f7b3f3302281a`, `592` lines. `docs/qa/step-a2-1j-r1-kit-review.md`: sha256 `53deb01e55dd764eaf145f018db3d576fb7f089ad478cd276f751b23a607b402`, `105` lines. Both match the branch review.
- **Product/test blobs (same at `83e1bbf9`, `06da113e` and `1eb40cf6`): 7/7 match** the branch review.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/clean-edge.ts` | M | `453aa366f817505a388ca7ab917f2a46261f9976` | 242 |
| `src/art/index.ts` | M | `6ade1d141190407dd3f6d12aff81e5f5cd29eb94` | 22 |
| `src/runtime/render/fx-look.ts` | M | `ab8fcf1bc3fe5e6a3295306126f665bda2e1e5fa` | 89 |
| `tests/art/a2-1j-clean-edge-rotate.test.ts` | A | `d2cc1eb72f7d74039596362ff56156548bfc25df` | 212 |
| `tests/runtime/render/render-core.test.ts` | M | `944f0b057016f57ef8efe25409b71572133c64a4` | 136 |
| `tests/tools/pause3-release-export.test.ts` | M | `b65df01c5db0d72c8cf05ba357878ca7060cbe87` | 80 |
| `tests/FLOOR` | M | `9b5f360cc21234a16cd22d2897ac17bb6696420f` | 1 (`1723`) |

- `tests/FLOOR` reads `1723` (base `1714`).
- **Step size:** the product step is `346` changed lines (`+331 -15`) against `47a3c9fe`, in the normal band and under the `400` cap. On `origin/main`, `bash scripts/step-size.sh 47a3c9fe` prints `437 changed lines (+422 -15)`, because it also counts the `91`-line QA build review (`346 + 91 = 437`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- The added `src` lines have `0` uses of `requestAnimationFrame`, `setTimeout`, `setInterval`, `Math.random`, `Date.now` or `performance.now`. `bash scripts/check-law.sh`: `check:law OK (src)`.
- **Hand-back:** `handback/step-a2-1j/r1/changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `47a3c9fe..a96ae28f`. `node tools/checks/box-paths.ts` on the three hand-back files, the build review and the full diff `47a3c9fe..1eb40cf6`: `box-paths PASS`; raw grep for box paths: `0` hits. The post-merge document was checked the same way before the clone was deleted.

## 2. Automated Gates (freshly run on `origin/main` `1eb40cf6`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1723` tests, `1723` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1723, floor 1723)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (221 modules, 645 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 1eb40cf6` is main. Run separately against `47a3c9fe`: `check:diff findings: 0 (base 47a3c9fe)`, exit 0.
- `node --test tests/art/a2-1j-clean-edge-rotate.test.ts`: `8` tests, `8` pass, `0` fail.
- Focused `node --test tests/art/a2-1j-clean-edge-rotate.test.ts tests/art/a2-1i-clean-edge.test.ts tests/recipe-parity.test.ts tests/runtime/render/render-core.test.ts tests/tools/pause3-release-export.test.ts tests/runtime/scene/fx-particles.test.ts`: `37` tests, `37` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`22` files): `120` tests, `120` pass, `0` fail.
- - `3x` b2s smoke, sequential, on distinct free ports `4231`, `4232`, `4233` (not 6081 or 5903), after all other gates and probes finished and with no other review work running: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (`2D canvas resizes 0`, look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `1eb40cf6`. No Engine Architect verify script was run.

## 3. Independent Probe on `origin/main` `1eb40cf6`

Scratch Node probes against main and the pre-merge sources extracted from `47a3c9fe`: `8` checks passed, `0` failed.

- **v1 goldens:** `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match. The focused tests also confirm the seven base `r`/`n` look goldens.
- **`r`/`n` looks match base:** on both `moss-crate` bakes, `50` renders of `r1` through `r15`, the `n` tags and outline and highlight compositions, with their `lookBox` and `lookSize`, are identical to the pre-merge base. `194` angle and lite combinations give identical `turnTag` results by default and with the third argument false.
- **A2-1i outputs match base:** `cleanEdgeUpscale` and `portraitPixels` (default, `"nearest"`, `"cleanEdge"`) on both `moss-crate` bakes and a red diagonal, at scales 2, 3 and 4: `36` outputs, all identical.
- **`c<n>` is opt-in:** `90` non-zero angles from -360 to 360 give `c<n>` only when the third `turnTag` argument is true; lite mode still gives `n` tags. `776` `pieceLook` results, lite and not lite, equal the base and contain no `c` tag. The only `turnTag` caller in `src` and `tools` is `pieceLook`, which calls `turnTag(angle, lite)`. `c1` through `c15` equal `cleanEdgeRotate` at 3x, share their boxes with `r<n>`, and all 15 differ from the corresponding `r<n>` pixels on the 32 tile bake.
- **Release export:** the release build and the exported demo zip contain only `src/art/clean-edge.js` under `src/art/`, and no `recipe-objects.js` or `placed-frozen.js`. The exported kernel has no imports. The built `fx-look.js` gives `30` `c1` through `c15` renders across the two `moss-crate` bakes, byte-identical to source and to the built kernel; built `r1`, `r2` and `n2` also match.
- **keepUpscaled cap:** `CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE` is 1024. `181x181` at 4x with `keepUpscaled` returns `1024x1024` (4,194,304 bytes). `182x182` at 4x, `256x256` at 3x and `256x1` at 4x throw `RangeError` with `keepUpscaled`. `182x182` at 2x with `keepUpscaled` gives 516. The default output of `256x1` at 4x is 257, so the cap applies only to kept output.
- **Determinism:** repeated rotations and the look output, in the same process and in a separate Node process, give the same combined sha256 `90a22292f02e35dc9e07612d99f8beb129b79760dc7d3cc0bf59172bce754467`. The input is unchanged, and 90 degrees equals -270 degrees.

## 4. Remote Refs at End of Check

- - `git ls-remote`: `refs/heads/main` `1eb40cf69040ebd0f79d02d2a039d1414d29a62d`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1j-r1-chatA` `06da113e272c72c455433416daf88fd2b1099297`, `refs/pull/236/head` `06da113e272c72c455433416daf88fd2b1099297`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`437`). The product step remains `346`.
2. The branch review's carried notes still apply and none blocks: the accepted one-pixel difference between `45` and `-315` degrees on the branch review's blade fixture (the two angles gave identical pixels on the 32 tile `moss-crate` bake here); a step-size run against the earlier kit base counts the kit docs; a refused `c<n>` falls back to `scale3x` with no notice.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `47a3c9fe` and the branch tip `06da113e`, the doc push adds only the locked build review, the 7 product/test blobs are the reviewed blobs, the v1 `moss-crate` goldens hold, existing `r`/`n` looks and A2-1i outputs match the pre-merge base, `c<n>` is opt-in, the release export ships only the clean-edge kernel and renders matching pixels, the 1024 cap holds, output is deterministic, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
