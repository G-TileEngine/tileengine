# Phase 1c.2 Wave 2 Step A2-1i r1 Post-Merge Check (PR #235): cleanEdge Core + Portraits (slice 9 of 10)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `251cca168e8db93af09fb660e06a6bf5883225c9` (`docs(qa): add step A2-1i r1 build review`, tree `196eb59e1775ae8928ec478fdf6cf3ad77acaa50`)
- **Merge commit on `origin/main` (`HEAD^`):** `96756a01f03c30e43dfd5306b580d38f8e0a97e4` (`Merge PR #235: Step A2-1i r1: cleanEdge core and portraits`)
- **Parents:** `202fff774c1c629461f90e8286215237e000e87e` (`origin/main` before the merge, `FLOOR 1708`) + `4841065eca57e518aa99f3a2192efb713d1f7131` (reviewed branch tip)
- **Tree:** `7fb8af474e8f0216982d3c5e17efb15532e840d1`

## 1. Git State

- `origin/main` is `251cca168e8db93af09fb660e06a6bf5883225c9`, with the single parent `96756a01f03c30e43dfd5306b580d38f8e0a97e4`. `git diff --name-status 96756a01 251cca16` adds only `docs/qa/step-a2-1i-r1-build-review.md` (blob `18f6fd8bd1872e37acaf02a8e4cfc09aff49b933`, `85` lines), sha256 `bd3ea522008411f8d1dd8f25b4d2321c0e302135385ba8714541a03e0fb68785`, byte-identical to the locked build review.
- The merge `96756a01f03c30e43dfd5306b580d38f8e0a97e4` has parents `202fff774c1c629461f90e8286215237e000e87e` and `4841065eca57e518aa99f3a2192efb713d1f7131`, and tree `7fb8af474e8f0216982d3c5e17efb15532e840d1`. `git merge-tree --write-tree 202fff77 4841065e` writes the same tree (exit 0, 0 conflicts). `git diff --stat 4841065e 96756a01` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `4841065e` has parent (code head) `c6b74634dfc4cedbbf783e0068392a6513aaaee0` (tree `13685a67aaed7eee6ddd2965d80f956a1b1ef5ac`), whose parent is `202fff774c1c629461f90e8286215237e000e87e`, the merge-base.
- `origin/step/a2-1i-r1-chatA` and `refs/pull/235/head` are still `4841065eca57e518aa99f3a2192efb713d1f7131`. The branch commits, the merge commit and the docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `202fff77`, the merge changes the 4 product/test files plus the 3 hand-back files (`7 files changed, 412 insertions(+), 1 deletion(-)`). `origin/main` adds only the build review (`8 files changed, 497 insertions(+), 1 deletion(-)`).
- `docs/maker/steps/step-a2-1i.md`: sha256 `66abf1d8bf67e25c3ee97708d6fe777efdf1aa92414fdcc7525fd2bc93f88bd7`, `459` lines. `docs/qa/step-a2-1i-r1-kit-review.md`: sha256 `954375192328c37722e70410bf547a7eb12e1578ce0da2c22ff6c8dac4916fcd`, `115` lines. Both match the branch review.
- **Product/test blobs (same at `96756a01`, `4841065e` and `251cca16`): 4/4 match** the branch review.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/clean-edge.ts` | A | `9e309ed1e8614c31884954c5c18d230c53e95060` | 159 |
| `src/art/index.ts` | M | `c62f70e6294b1a89cf8c5f6ab3378a7da539b137` | 22 |
| `tests/art/a2-1i-clean-edge.test.ts` | A | `0f51d5ecd403d10c7d0b4c297dcc70b1c04741b9` | 166 |
| `tests/FLOOR` | M | `589edfdcb580828c7324c1811632b585731134e9` | 1 (`1714`) |

- `tests/FLOOR` reads `1714` (base `1708`).
- **Step size:** the product step is `328` changed lines (`+327 -1`) against `202fff77`, under the `350` target and the `400` cap. On `origin/main`, `bash scripts/step-size.sh 202fff77` prints `413 changed lines (+412 -1)`, because it also counts the `85`-line QA build review (`328 + 85 = 413`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- The added `src` lines have `0` uses of `requestAnimationFrame`, `setTimeout`, `setInterval`, `Math.random`, `Date.now` or `performance.now`. `bash scripts/check-law.sh`: `check:law OK (src)`.
- **Hand-back:** `handback/step-a2-1i/r1/changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `202fff77..c6b74634`. `node tools/checks/box-paths.ts` on the three hand-back files, the build review and the full diff `202fff77..251cca16`: `box-paths PASS`; raw grep for box paths: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `251cca16`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1714` tests, `1714` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1714, floor 1714)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (221 modules, 646 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 251cca16` is main. Run separately against `202fff77`: `check:diff findings: 0 (base 202fff77)`, exit 0.
- `node --test tests/art/a2-1i-clean-edge.test.ts`: `6` tests, `6` pass, `0` fail.
- Focused `node --test tests/art/a2-1i-clean-edge.test.ts tests/recipe-parity.test.ts tests/runtime/scene/fx-particles.test.ts`: `18` tests, `18` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`21` files): `112` tests, `112` pass, `0` fail.
- `3x` b2s smoke, sequential, ports `4221`, `4222`, `4223`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `251cca16`. No Engine Architect verify script was run.

## 3. Independent Probe on `origin/main` `251cca16`

Scratch Node probes: `8` checks passed, `0` failed.

- **v1 goldens:** `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match.
- **Portrait default nearest:** `PORTRAIT_DEFAULT_MODE` is `"nearest"`. Both `moss-crate` bakes at scales 2, 3 and 4 (`6` portraits) give plain nearest-neighbour output by default and with explicit `"nearest"`. Opt-in `"cleanEdge"` equals `cleanEdgeUpscale` and differs from nearest in all 6.
- **96 cap:** `PORTRAIT_MAX_SIDE` is 96. Sources of 96x96, 96x1 and 1x96 are accepted in default, nearest and cleanEdge modes; 96x96 at 4x gives 384x384. `12` portrait calls with a side of 97 or 256 throw `RangeError`. `cleanEdgeUpscale` itself accepts 256 and refuses 257.
- **Scale refusals:** scales `0`, `1`, `5`, `2.5`, `NaN`, `-2`, `Infinity`, the string `"2"`, `null` and `undefined` throw `RangeError` from `cleanEdgeUpscale` and from `portraitPixels` in both modes (`30` calls). Scales 2, 3 and 4 are accepted. An unknown portrait mode throws `RangeError`.
- **No dark fringe:** diagonal edges of red `(255, 0, 0)` and light `(250, 240, 210)` against transparency, at scales 2, 3 and 4, produce `132` partial-alpha pixels (alpha 13, 128 or 242). Every visible pixel keeps the source RGB. Changing the hidden RGB of transparent source pixels does not change the output, and fully transparent output pixels stay zero.
- **Determinism:** repeated runs and a separate Node process give the same combined sha256 `28674f3fc517e8cf5642d0c28771279fe23f25b790587babb212c53e7bf09702`. `Uint8Array` and `Uint8ClampedArray` inputs give the same bytes, and the input is unchanged.
- **`r`/`n` look tags unchanged:** `src/runtime/` has no diff against `202fff77`. `src/runtime/render/fx-look.ts` is blob `53e65a883571a5fbff5f780fe5ec3af703a7a8da` before and after. Compared live with the pre-merge code, `194` `turnTag` results and the `lookBox` and `lookId` results for `22` tags are identical. `turnTag(22.5, false)` is `"r1"`, `turnTag(30, true)` is `"n2"`, and `lookBox(8, 4, "r4")` is `{ w: 9, h: 9, ox: 0.5, oy: 2.5 }`.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `251cca168e8db93af09fb660e06a6bf5883225c9`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1i-r1-chatA` `4841065eca57e518aa99f3a2192efb713d1f7131`, `refs/pull/235/head` `4841065eca57e518aa99f3a2192efb713d1f7131`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`413`). The product step remains `328`.
2. The branch review's carried notes still apply and none blocks: an explicit `null` portrait mode uses the default, as the specified `??` expression says; the guide's earlier step-size base counts the kit docs.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `202fff77` and the branch tip `4841065e`, the doc push adds only the locked build review, the 4 product/test blobs are the reviewed blobs, the v1 `moss-crate` goldens and the `r`/`n` look tags hold, portraits default to nearest and enforce the 96 cap, invalid scales are refused, cleanEdge edges have no dark fringe and are deterministic, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
