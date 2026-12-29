# Phase 1c.2 Wave 2 Step A2-1i r1 Branch Review: cleanEdge Core + Portraits (slice 9 of 10)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `4841065e`)

- **Reviewed:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1i-r1-chatA`
- **Tip:** `4841065eca57e518aa99f3a2192efb713d1f7131` (`docs(handback): step A2-1i r1`, tree `7fb8af474e8f0216982d3c5e17efb15532e840d1`)
- **Code head:** `c6b74634dfc4cedbbf783e0068392a6513aaaee0` (`feat(art): step A2-1i cleanEdge core and portraits`, tree `13685a67aaed7eee6ddd2965d80f956a1b1ef5ac`)
- **Base:** `202fff774c1c629461f90e8286215237e000e87e` (`docs(maker,qa): add step A2-1i r1 kit and kit review`, `FLOOR 1708`), the kit docs commit on top of `27409da920f099e3472786ee24f76ec71408400c`, the commit the kit was cut from
- **`origin/main` at end of review:** `202fff774c1c629461f90e8286215237e000e87e`, unchanged
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit review:** `docs/qa/step-a2-1i-r1-kit-review.md`, `115` lines, sha256 `954375192328c37722e70410bf547a7eb12e1578ce0da2c22ff6c8dac4916fcd`, `OK TO SEND`; same content as the locked local copy.
- **Guide:** `docs/maker/steps/step-a2-1i.md`, `459` lines, sha256 `66abf1d8bf67e25c3ee97708d6fe777efdf1aa92414fdcc7525fd2bc93f88bd7`, matching the approved kit `a2-1i`.
- **Slice:** new `src/art/clean-edge.ts` adds the slope-aware upscaler `cleanEdgeUpscale` (integer scale `2..4`, source side at most `RECIPE_MAX_DIM` 256) and `portraitPixels`, which defaults to nearest-neighbour and opts into cleanEdge. Portraits cap the source at `PORTRAIT_MAX_SIDE` 96. `src/art/index.ts` re-exports the module. New `tests/art/a2-1i-clean-edge.test.ts` (6 tests). `tests/FLOOR` goes from `1708` to `1714`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `4841065e`, tip tree `7fb8af47`, code head (`HEAD^`) `c6b74634` and code tree (`HEAD^^{tree}`) `13685a67` all match the reported values. The code head's parent is `202fff77`.
- `git log 27409da9..tip`: 3 commits, `202fff77` (kit docs), `c6b74634 feat(art): step A2-1i cleanEdge core and portraits` and `4841065e docs(handback): step A2-1i r1`. All have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `202fff77`. `git diff --stat 27409da9 202fff77`: the guide (459) and the kit review (115), 2 files, 574 insertions, docs-only.
- **Trial tree.** Removing those two kit docs from the code tree `13685a67` writes `f7f0c7a2130e64bc85e1c9233b3d9b6e98e39a5c` exactly, the kit trial tree. No product delta. The pushed guide and kit review match the locked local copies by sha256.
- **Step-size lookup.** The guide's command `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1i.md` resolves to `202fff774c1c629461f90e8286215237e000e87e`.
- `git merge-tree --write-tree origin/main origin/step/a2-1i-r1-chatA`: exit 0, 0 conflicts, writes `7fb8af474e8f0216982d3c5e17efb15532e840d1` (the tip tree).
- `git diff --name-status 202fff77 HEAD`: exactly 7 files: `A src/art/clean-edge.ts` (`+159`), `M src/art/index.ts` (`+1`), `A tests/art/a2-1i-clean-edge.test.ts` (`+166`), `M tests/FLOOR` (`+1 -1`, `1708` to `1714`), and `A handback/step-a2-1i/r1/{HANDBACK.md,changed-files.txt,stat.txt}`. `HEAD^..HEAD` adds only the 3 hand-back files. No change under `src/core/`, `src/sim/`, `src/runtime/`, `tools/`, `scripts/`, `package.json` or `package-lock.json`. `src/runtime/render/fx-look.ts` is blob `53e65a88` on both the tip and the base.
- Blobs and line counts against the expected Files table: **4/4 match**. Each file ends with a newline.

| File | Blob | Lines |
|---|---|---|
| `src/art/clean-edge.ts` | `9e309ed1e8614c31884954c5c18d230c53e95060` | 159 |
| `src/art/index.ts` | `c62f70e6294b1a89cf8c5f6ab3378a7da539b137` | 22 |
| `tests/art/a2-1i-clean-edge.test.ts` | `0f51d5ecd403d10c7d0b4c297dcc70b1c04741b9` | 166 |
| `tests/FLOOR` | `589edfdcb580828c7324c1811632b585731134e9` | 1 (`1714`) |

- The sha256 values of all 4 files match the "Shipped tests (sha256)" list in the hand-back.
- `scripts/step-size.sh 202fff77`: `step-size: 328 changed lines (+327 -1)`, `150-400: normal`, exit 0. Matches the trial `328`. Under the `350` target and the `400` hard cap. Against `27409da9` it prints `902` (`+901 -1`), exit 1, because the two kit docs (459 + 115 = 574) are counted: 328 + 574 = 902. The hand-back discloses this.
- **Pins 7/7 unchanged** on the tip and on `202fff77`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/clean-edge.ts` imports only `src/art/` modules (`blocks.ts`, `recipe-validate.ts`).

## 2. Hand-back

- `handback/step-a2-1i/r1/changed-files.txt` is byte-identical to `git diff --name-status 202fff77 c6b74634` (4 paths).
- `stat.txt` is byte-identical to `git diff --stat 202fff77 HEAD -- src tests`: 4 files, 327 insertions, 1 deletion.
- `HANDBACK.md` (76 lines) names base `202fff77`, code head `c6b74634`, tree `13685a67`, branch `step/a2-1i-r1-chatA`, guide sha256 and 459 lines, step size `328 (+327 -1)`, green `1714/0` with `FLOOR 1714`, focused `18` pass, depcruise 221 modules / 646 dependencies / 0 violations, b2s `37 ok` `SMOKE PASS` with GL worst `1` and HUD `0 px`, unchanged `r`/`n` look tags, and gh-pages `d1ba6d57`. All of these match this review. It explains that the code tree includes the kit docs and is not the trial tree, which the reconstruction above confirms. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path; neither was committed. It claims no product deviation, and none was found.
- Helper citations were checked against the source: scale constants at lines 5-6, `PORTRAIT_MAX_SIDE` at 13, validation at 28-40, premultiply at 46-50, weighted distance at 55-59, slope classes at 78, contrast sort at 82, output buffers at 88 and 112, validation calls at 108 and 157, coverage and byte rounding at 119-143, the portrait default at 153, and the cleanEdge delegation at 158. They match.
- `node tools/checks/box-paths.ts` on the three hand-back files and on the full branch diff: `box-paths PASS`. A raw grep for the box prefixes finds nothing in either.

## 3. Gates on the Branch Tip

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0. `tests 1714`, `suites 9`, `pass 1714`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1714, floor 1714)`. `eslint --max-warnings 0` clean (standalone run exit 0). `depcruise`: `no dependency violations found (221 modules, 646 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base 202fff77)`.
- Explicit `node scripts/check-diff.ts 202fff77`: `check:diff findings: 0`, exit 0.
- Focused `node --test tests/art/a2-1i-clean-edge.test.ts tests/recipe-parity.test.ts tests/runtime/scene/fx-particles.test.ts`: `18` tests, `18` pass, `0` fail. The new file alone: `6/6`.
- All `tests/art/*.test.ts` (21 files): `112` tests, `112` pass, `0` fail.
- v1 `moss-crate@1` goldens: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both unchanged.
- `r`/`n` look tags: `src/runtime/render/fx-look.ts` is unchanged. `turnTag(22.5, false)` is `"r1"`, `turnTag(30, true)` is `"n2"`, and `lookBox(8, 4, "r4")` is `{ w: 9, h: 9, ox: 0.5, oy: 2.5 }`.
- b2s smoke, 3 sequential runs on ports `8994`, `8995`, `8996` (not 6081 or 5903): each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with worst `1` on all four checks in every run. HUD ungraded: `0` px differ outside the board at 390 and at 360 in every run. All three finished before this document was written.
- The working tree stayed clean after the runs. No Engine Architect verify script was run.

## 4. cleanEdge Probes on the Branch Tip

Scratch Node probes ran against the checked-out tip: `101` checks passed. The one first-pass failure was an explicit `null` portrait mode, recorded as note 1.

- **Portrait default nearest:** `PORTRAIT_DEFAULT_MODE` is `"nearest"`. On busts of side 32 and side 96, at scales 2, 3 and 4, the default call and explicit `"nearest"` both equal plain nearest-neighbour, including output size. Opt-in `"cleanEdge"` equals `cleanEdgeUpscale`, and on the 32 bust it differs from nearest.
- **96 source cap:** `PORTRAIT_MAX_SIDE` is 96. A 96x96 portrait at 4x returns 384x384 and 589824 bytes, for both nearest and cleanEdge. A 96x40 source is accepted. Source side 97, height 97, and side 256 throw `RangeError` for portraits. `cleanEdgeUpscale` accepts side 256 and throws on side 257.
- **Scales 2-4:** scales 2, 3 and 4 are accepted. Scales `0`, `1`, `5`, `2.5`, `NaN`, `-2`, `Infinity`, the string `"2"`, `null` and `undefined` throw `RangeError` from both `cleanEdgeUpscale` and `portraitPixels`.
- **Alpha edges, no dark fringe:** a diagonal opaque-red against transparent edge, at scales 2, 3 and 4, produces partial-alpha pixels whose RGB stays red (`255, 0, 0`). Darkened partial pixels: `0`. Partial alphas seen: `13`, `128`, `242`, matching the kit review. A vertical red/transparent split stays nearest, with 0 partial pixels. Hidden RGB in transparent pixels does not change the output: transparent red and transparent black give the same result. Fully transparent output pixels stay zero.
- **Higher-contrast cut wins:** on the competition grid, the overlap pixel reads `R 158`, above the test's `145` bound, so the high-contrast grey `160` wins over `120`.
- **Determinism and input:** two upscales match, two portrait calls match, and the source buffer is unchanged. A `Uint8Array` source gives the same bytes as a `Uint8ClampedArray` source. The output is a `Uint8ClampedArray`. Flat opaque areas equal nearest.
- **RangeError on bad input:** `null`, `undefined`, an array, a number, width 0, height -1, width 1.5, a short or long rgba buffer, a plain-array rgba, and a missing rgba each throw `RangeError` from both entry points. Unknown modes `"bilinear"`, `""`, `"Nearest"` and `1` throw `RangeError`.
- **Build law:** the added source lines contain no `requestAnimationFrame`, timer, `Math.random` or clock, and no rotation code or `cleanEdgeRotate`. `requestAnimationFrame` stays only in `src/runtime/host/raf-driver.ts`. `src/runtime/render/fx-look.ts` is untouched. No module-level `let` or `var`, and no cache. Constants are named. No scope creep beyond the guide's files. No dialogue UI.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `202fff774c1c629461f90e8286215237e000e87e`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1i-r1-chatA` `4841065eca57e518aa99f3a2192efb713d1f7131`. `origin/main` did not move during the review.

## 6. Non-Blocking Notes

1. **Explicit `null` portrait mode uses the default.** `portraitPixels(src, 2, null)` returns the nearest result instead of throwing. The guide writes the default as `mode ?? PORTRAIT_DEFAULT_MODE`, and `??` treats `null` as absent, so this follows the specified default expression. The unknown-mode example in the guide is `"bilinear"`, which does throw `RangeError`. Not a merge blocker.
2. **Step-size base.** A step-size run against `27409da9` counts the two kit docs (`902`). The product count against `202fff77`, which is what the guide's lookup resolves to, is `328`.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `4841065e`. No must-fix items.
