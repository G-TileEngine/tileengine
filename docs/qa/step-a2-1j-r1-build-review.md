# Phase 1c.2 Wave 2 Step A2-1j r1 Branch Review: cleanEdge Rotation + fx-look (slice 10 of 10)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `06da113e`)

- **Reviewed:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1j-r1-chatA`
- **Tip:** `06da113e272c72c455433416daf88fd2b1099297` (`docs(handback): step A2-1j r1`, tree `a71a8c59d0c042718054a225fa51434601389ec7`)
- **Code head:** `a96ae28f829424d1efa678710709c4dde5716751` (`feat(art): step A2-1j cleanEdge rotation and fx-look`, tree `df1eb5f393cd9faa6b15da149510f655429e064b`)
- **Base:** `47a3c9fe274e985150d0e9b2286246556d4568d8` (`docs(maker,qa): add step A2-1j r1 kit and kit review`, `FLOOR 1714`), the kit docs commit on top of `34ef47dbbe755dde94ea0370ec8e87aeee3f52e4`, the commit the kit was cut from
- **`origin/main` at end of review:** `47a3c9fe274e985150d0e9b2286246556d4568d8`, unchanged
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit review:** `docs/qa/step-a2-1j-r1-kit-review.md`, `105` lines, sha256 `53deb01e55dd764eaf145f018db3d576fb7f089ad478cd276f751b23a607b402`, `OK TO SEND`; same content as the locked local copy.
- **Guide:** `docs/maker/steps/step-a2-1j.md`, `592` lines, sha256 `23decc6a7b1d1a0af6e48def3861f75fbee41c3dbde451dc570f7b3f3302281a`, matching the approved kit `a2-1j-v2`.
- **Slice:** `src/art/clean-edge.ts` becomes import-free (EA ruling A2-1j-R1) and adds `cleanEdgeRotate`, `cleanEdgeCanRotate` and `CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE` 1024. `src/runtime/render/fx-look.ts` imports that kernel and adds the opt-in `c<n>` look, which falls back to the `scale3x` rotation when the kernel refuses the input. `turnTag` gains a third argument, default false. `pieceLook` still calls `turnTag(angle, lite)`. New `tests/art/a2-1j-clean-edge-rotate.test.ts` (8 tests). `tests/runtime/render/render-core.test.ts` allows the one `clean-edge.ts` import only from `fx-look.ts` and asserts the kernel has no imports. `tests/tools/pause3-release-export.test.ts` exempts only `src/art/clean-edge.js`. `tests/FLOOR` goes from `1714` to `1723`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `06da113e`, tip tree `a71a8c59`, code head (`HEAD^`) `a96ae28f` and code tree (`HEAD^^{tree}`) `df1eb5f3` all match the reported values. The code head's parent is `47a3c9fe`.
- `git log 34ef47db..tip`: 3 commits, `47a3c9fe` (kit docs), `a96ae28f feat(art): step A2-1j cleanEdge rotation and fx-look` and `06da113e docs(handback): step A2-1j r1`. All have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `47a3c9fe`. `git diff --stat 34ef47db 47a3c9fe`: the guide (592) and the kit review (105), 2 files, 697 insertions, docs-only.
- **Trial tree.** Removing those two kit docs from the code tree `df1eb5f3` writes `37958e326a7918dd348deba36af9e4c1287bfb11` exactly, the kit trial tree. No product delta. The pushed guide and kit review match the locked local copies by sha256.
- `git merge-tree --write-tree origin/main origin/step/a2-1j-r1-chatA`: exit 0, 0 conflicts, writes `a71a8c59d0c042718054a225fa51434601389ec7` (the tip tree).
- `git diff --name-status 47a3c9fe HEAD`: exactly 10 files: `M src/art/clean-edge.ts` (`+86 -3`), `M src/art/index.ts` (`+1 -1`), `M src/runtime/render/fx-look.ts` (`+17 -6`), `A tests/art/a2-1j-clean-edge-rotate.test.ts` (`+212`), `M tests/runtime/render/render-core.test.ts` (`+11 -1`), `M tests/tools/pause3-release-export.test.ts` (`+3 -3`), `M tests/FLOOR` (`+1 -1`, `1714` to `1723`), and `A handback/step-a2-1j/r1/{HANDBACK.md,changed-files.txt,stat.txt}`. That is the 7 product/test files plus the 3 hand-back files. `HEAD^..HEAD` adds only the 3 hand-back files. No change under `src/core/`, `src/sim/`, `tools/`, `scripts/`, `src/project/`, `package.json` or `package-lock.json`. The only `src/runtime/` change is `fx-look.ts`.
- Blobs and line counts against the kit review Files table: **7/7 match**. Each file ends with a newline.

| File | Blob | Lines |
|---|---|---|
| `src/art/clean-edge.ts` | `453aa366f817505a388ca7ab917f2a46261f9976` | 242 |
| `src/art/index.ts` | `6ade1d141190407dd3f6d12aff81e5f5cd29eb94` | 22 |
| `src/runtime/render/fx-look.ts` | `ab8fcf1bc3fe5e6a3295306126f665bda2e1e5fa` | 89 |
| `tests/art/a2-1j-clean-edge-rotate.test.ts` | `d2cc1eb72f7d74039596362ff56156548bfc25df` | 212 |
| `tests/runtime/render/render-core.test.ts` | `944f0b057016f57ef8efe25409b71572133c64a4` | 136 |
| `tests/tools/pause3-release-export.test.ts` | `b65df01c5db0d72c8cf05ba357878ca7060cbe87` | 80 |
| `tests/FLOOR` | `9b5f360cc21234a16cd22d2897ac17bb6696420f` | 1 (`1723`) |

- The sha256 values of all 7 files match the "Shipped tests (sha256)" list in the hand-back.
- `scripts/step-size.sh 47a3c9fe`: `step-size: 346 changed lines (+331 -15)`, `150-400: normal`, exit 0. Matches the trial `346`. Under the `350` target and the `400` hard cap. Against `34ef47db` it prints `1043` (`+1028 -15`), exit 1, because the two kit docs (592 + 105 = 697) are counted: 346 + 697 = 1043. The hand-back discloses this.
- **Pins 7/7 unchanged** on the tip and on `47a3c9fe`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/clean-edge.ts` has no imports.

## 2. Hand-back

- `handback/step-a2-1j/r1/changed-files.txt` is byte-identical to `git diff --name-status 47a3c9fe a96ae28f` (7 paths).
- `stat.txt` is byte-identical to `git diff --stat 47a3c9fe HEAD -- src tests`.
- `HANDBACK.md` (80 lines) names base `47a3c9fe`, code head `a96ae28f`, tree `df1eb5f3`, branch `step/a2-1j-r1-chatA`, guide sha256 and 592 lines, step size `346 (+331 -15)`, green `1723/0` with `FLOOR 1723`, focused `37` pass, depcruise 221 modules / 645 dependencies / 0 violations, b2s `37 ok` `SMOKE PASS` with GL worst `1` and HUD `0 px`, unchanged `r`/`n` look goldens, and gh-pages `d1ba6d57`. All of these match this review. It explains that the code tree includes the kit docs and is not the trial tree, which the reconstruction above confirms. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path; neither was committed. It claims no product deviation, and none was found. Its depcruise note matches the measurement: the module count stays 221 and the dependency count falls from 646 to 645 because `clean-edge.ts` drops two imports and `fx-look.ts` adds one.
- Helper citations match the source: `CLEAN_EDGE_MAX_DIM` is the local 256 at lines 1-3, and `cleanEdgeRotate` runs from the default-scale constant at line 162 through the return at line 241. `pieceLook` still calls `turnTag(angle, lite)` at `fx-look.ts:79`.
- `node tools/checks/box-paths.ts` on the three hand-back files and on the full branch diff: `box-paths PASS`. A raw grep for the box prefixes finds nothing in either, and nothing in the added lines.

## 3. Gates on the Branch Tip

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0. `tests 1723`, `suites 9`, `pass 1723`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1723, floor 1723)`. `eslint --max-warnings 0` clean (standalone run exit 0). `depcruise`: `no dependency violations found (221 modules, 645 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base 47a3c9fe)`.
- Explicit `node scripts/check-diff.ts 47a3c9fe`: `check:diff findings: 0`, exit 0.
- Focused, the guide's six-file command `node --test tests/art/a2-1j-clean-edge-rotate.test.ts tests/art/a2-1i-clean-edge.test.ts tests/recipe-parity.test.ts tests/runtime/render/render-core.test.ts tests/tools/pause3-release-export.test.ts tests/runtime/scene/fx-particles.test.ts`: `37` tests, `37` pass, `0` fail. The new file alone: `8/8`.
- All `tests/art/*.test.ts` (22 files): `120` tests, `120` pass, `0` fail.
- v1 `moss-crate@1` goldens: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both unchanged.
- b2s smoke, 3 sequential runs on ports `8871`, `8872`, `8873` (not 6081 or 5903), with no other review work running at the same time: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with worst `1` on all four checks in every run. HUD ungraded: `0` px differ outside the board at 390 and at 360 in every run. Check 11, the zoom walk, reports `2D canvas resizes 0` at both 390 and 360 in every run. The kit review's earlier `FAIL 11` (`2D canvas resizes 4` at 360) did not recur. All three finished before this document was written.
- The working tree stayed clean after the runs. No Engine Architect verify script was run.

## 4. Rotation and fx-look Probes on the Branch Tip

Scratch Node probes ran against the checked-out tip and against the base sources extracted from `47a3c9fe`. `55` checks passed. The one failure is the `45` versus `-315` angle pair, recorded as note 1.

- **A2-1i outputs match base:** `cleanEdgeUpscale` and `portraitPixels` (default, `"nearest"`, `"cleanEdge"`) on the blade, a 32x32 bust and a red diagonal, at scales 2, 3 and 4: 36 comparisons, 0 mismatches.
- **`r`/`n` tags and pixels match base:** `turnTag` over 13 angles, lite and not lite, 0 mismatches. `lookPixels` and `lookBox` for 25 `r`/`n` tags, including outline and highlight compositions: 0 mismatches. The seven base look goldens (`r1`, `r2`, `r4`, `n2`, `n4`, `r2|ol#000000`, `r2|hw:white|ol#102030`) match their recorded hashes.
- **`c<n>` is opt-in:** `turnTag(22.5, false)` is `"r1"`, `turnTag(22.5, false, true)` is `"c1"`, `turnTag(22.5, true, true)` is `"n2"` (lite wins), and `turnTag(0, false, true)` is `null`. `pieceLook` over 8 angles, lite and not lite, never emits a `c` tag. No live caller passes the third argument.
- **`c<n>` pixels:** for buckets 1 through 15, `lookPixels` of `c<n>` equals `cleanEdgeRotate` at `n * 22.5` and `LOOK.up` 3. `lookBox` of `c4` and of `c4|ol#fff` equals the `r4` boxes.
- **Release export:** `playBuild` in release mode emitted `src/art/clean-edge.js` as the only `src/art/` file, and no `recipe-objects` or `placed-frozen` file. Importing the built `src/runtime/render/fx-look.js` produced `c1` through `c15` pixels byte-identical to source `fx-look.ts` and to `cleanEdgeRotate`. Built `r1`, `r2` and `n2` match the source. Built `pieceLook` returns `r2|ol#000000`.
- **keepUpscaled cap:** `CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE` is 1024. `181x181` at 4x with `keepUpscaled` returns `1024x1024` (4,194,304 bytes). `182x182` at 4x and `256x256` at 3x throw `RangeError`. `182x182` at 2x succeeds. The default (not kept) output of `256x1` at 4x is the art-resolution square `257`, so the extra cap applies only to `keepUpscaled`.
- **0 degrees:** with `keepUpscaled`, 0 degrees equals the centred `cleanEdgeUpscale` at scales 2, 3 and 4, with 0 mismatches, and the margin outside the upscaled image is transparent.
- **Angles:** `0 == 360 == 720 == -360`, `90 == -270`, `270 == -90`, and kept `0 == 360`. The default output side is `ceil(hypot(w, h))`; the kept side is that times the scale. `45` and `-315` differ by one pixel (note 1).
- **Fallback:** an oversize `257x1` source with tag `c1` returns the same pixels as `r1`. The shipped fallback test covers the other refused inputs.
- **Alpha crispness:** an opaque red diagonal on transparent, rotated at 0, 15, 22.5, 45, 67.5, 90 and 135 degrees, default and `keepUpscaled`: 0 pixels outside the upscaled palette, 0 darkened red pixels, 43 partial-alpha pixels that stay exact upscaled colours.
- **Determinism, input, refusals:** repeated rotations match and the input buffer is unchanged. `NaN`, `Infinity` and `-Infinity` degrees throw `RangeError`, and `cleanEdgeCanRotate` returns false for them. Scales 0, 1, 5 and 2.5, width 257, and a `null` source throw `RangeError`. `cleanEdgeCanRotate` accepts the blade. `CLEAN_EDGE_MAX_DIM` equals `RECIPE_MAX_DIM`.
- **Build law:** the added source lines contain no `requestAnimationFrame`, timer, `Math.random`, clock or new cache. `requestAnimationFrame` stays only in `src/runtime/host/raf-driver.ts`. The runtime pixel cache stays the existing `LOOK.cacheBytes` cache. UNIT/TILE pipes are untouched. Constants are named. No scope creep beyond the guide's files. No dialogue UI, and no caller switched to `c<n>`.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `47a3c9fe274e985150d0e9b2286246556d4568d8`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1j-r1-chatA` `06da113e272c72c455433416daf88fd2b1099297`. `origin/main` did not move during the review.

## 6. Non-Blocking Notes

1. **`45` and `-315` degrees differ by one pixel.** The kit review recorded `45 == -315`. On the blade, default and `keepUpscaled`, one pixel differs: `(8, 8)` of the 12x12 default output, and `(25, 25)` of the 36x36 kept output, `30,24,40,255` versus `60,120,200,255`. Right-angle equivalents match because 0, 90, 180 and 270 use exact cosine and sine. Other angles compute `Math.cos` and `Math.sin` from the raw degree value, and `cos(45)` and `cos(-315)` differ by one unit in the last place, which can move a sample across a pixel boundary. `c<n>` uses `n * 22.5`, which is never negative, so the look path does not hit this. The guide does not require negative-angle equivalence. Not a merge blocker.
2. **Step-size base.** A step-size run against `34ef47db` counts the two kit docs (`1043`). The product count against `47a3c9fe` is `346`.
3. **Silent fallback.** As the kit review noted, a refused `c<n>` falls back to `scale3x` with no notice.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `06da113e`. No must-fix items.
