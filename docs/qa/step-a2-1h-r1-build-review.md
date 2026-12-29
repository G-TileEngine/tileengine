# Phase 1c.2 Wave 2 Step A2-1h r1 Branch Review: Autotile Baker (slice 8 of 10)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `8c7b4052`)

- **Reviewed:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1h-r1-chatA`
- **Tip:** `8c7b40525635f7366452ceb6cfb3495a41aa28ff` (`docs(handback): step A2-1h r1`, tree `8ac0e5ce8d81c046eff0e0d7cfb52a5f339a8419`)
- **Code head:** `141a93b650dbf35720bf1173b48ab04db58e1ca4` (`feat(art): step A2-1h autotile baker`, tree `85c1bf9c4663543120e2dd45ee17c7009a6d1b39`)
- **Base:** `96f886aa55bed65e2d76211fb07faf3bcf9d5a08` (`docs(maker,qa): add step A2-1h r1 kit and kit reviews`, `FLOOR 1704`), the kit docs commit on top of `189fcc6e1f73204421c2a5fc4792c7f8563cf587`, the commit the kit was cut from
- **`origin/main` at end of review:** `96f886aa55bed65e2d76211fb07faf3bcf9d5a08`, unchanged
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit review v1:** `docs/qa/step-a2-1h-r1-kit-review.md`, `140` lines, sha256 `5bbde67b68aaba1a6d50092dee991cea07bdb3b0a17dca448b345060d9804e21`, `NEEDS REWORK`; same content as the locked local copy.
- **Kit review v2:** `docs/qa/step-a2-1h-r1-kit-review-v2.md`, `98` lines, sha256 `8c1c344cb81b7cdae1656c67cc50d7f935210138a9ec8504795aa0e91455f70d`, `OK TO SEND`; same content as the locked local copy.
- **Guide:** `docs/maker/steps/step-a2-1h.md`, `511` lines, sha256 `d30dfd9e35995c537c436dbf3fa69c964d836e6ca8c3b38ee0c8bb610301e548`, matching the approved kit `a2-1h-v4`.
- **Slice:** new `src/art/autotile.ts` bakes a 16-mask (4x4) or 47-mask (8x6) autotile atlas from a top recipe and a base recipe. One signed-distance coverage field paints every pixel. Noise, dither and material sampling use a lattice of period `tile - 1`, so pixel `tile - 1` samples the same point as pixel `0`. `canonicalBlobMask` gates diagonal bits. `autotileBorderSeam` is the literal shared-border comparison. `bakeAutotileDoc` reads a filed `art-autotile` document. `src/art/index.ts` re-exports the module. New `tests/art/a2-1h-autotile.test.ts` (4 tests). `tests/FLOOR` goes from `1704` to `1708`.
- **Accepted design:** EA rulings A2-1h-R1 and A2-1h-R2. The 47-mask must have identical borders on every real neighbour pair. The 16-mask must be identical only on the R1 matching pairs; joins whose cross-side bits disagree may differ. That documented 16-mask limitation is not re-flagged.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `8c7b4052`, tip tree `8ac0e5ce`, code head (`HEAD^`) `141a93b6` and code tree (`HEAD^^{tree}`) `85c1bf9c` all match the reported values. The code head's parent is `96f886aa`.
- `git log 189fcc6e..tip`: 3 commits, `96f886aa` (kit docs), `141a93b6 feat(art): step A2-1h autotile baker` and `8c7b4052 docs(handback): step A2-1h r1`. All have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `96f886aa`. `git diff --stat 189fcc6e 96f886aa`: the guide (511), kit review (140) and kit review v2 (98), 3 files, 749 insertions, docs-only.
- **Trial tree.** The kit docs commit adds only those three docs on top of `189fcc6e`. Removing them from the code tree `85c1bf9c` writes `c64457ca5eddfe77242c20ca453a5b54bae75d76` exactly, the kit trial tree. No product delta. The pushed guide and both kit reviews match the locked local copies by sha256.
- `git merge-tree --write-tree origin/main origin/step/a2-1h-r1-chatA`: exit 0, 0 conflicts, writes `8ac0e5ce8d81c046eff0e0d7cfb52a5f339a8419` (the tip tree).
- `git diff --name-status 96f886aa HEAD`: exactly 7 files: `A src/art/autotile.ts` (`+194`), `M src/art/index.ts` (`+1`), `A tests/art/a2-1h-autotile.test.ts` (`+152`), `M tests/FLOOR` (`+1 -1`, `1704` to `1708`), and `A handback/step-a2-1h/r1/{HANDBACK.md,changed-files.txt,stat.txt}`. `HEAD^..HEAD` adds only the 3 hand-back files. No change under `src/core/`, `src/sim/`, `tools/`, `scripts/`, `src/project/`, or to `src/art/tile-seamless.ts`, `package.json` or `package-lock.json`.
- Blobs and line counts against the approved kit review v2 Files table: **4/4 match**. Each file ends with a newline.

| File | Blob | Lines |
|---|---|---|
| `src/art/autotile.ts` | `998591265f8380cdf5bf88072e6ac4137eac6ff7` | 194 |
| `src/art/index.ts` | `035b41ba903e43721d8a9be633e8c137b1458d8b` | 21 |
| `tests/art/a2-1h-autotile.test.ts` | `53336877b3ff796de314f62d7083618dcfede1b2` | 152 |
| `tests/FLOOR` | `5ceb2bca9bc8bc2cff898d1b1c994f35e6bc5a12` | 1 (`1708`) |

- The sha256 values of all 4 files match the "Shipped tests (sha256)" list in the hand-back.
- `scripts/step-size.sh 96f886aa`: `step-size: 349 changed lines (+348 -1)`, `150-400: normal`, exit 0. Matches the trial `349`. Under the `350` target and the `400` hard cap. Against `189fcc6e` it prints `1098` (`+1097 -1`), exit 1, because the three kit docs (511 + 140 + 98 = 749) are counted: 349 + 749 = 1098. The hand-back discloses this.
- **Pins 7/7 unchanged** on the tip and on `96f886aa`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/autotile.ts` imports only `src/art/` modules.

## 2. Hand-back

- `handback/step-a2-1h/r1/changed-files.txt` is byte-identical to `git diff --name-status 96f886aa 141a93b6` (4 paths).
- `stat.txt` is byte-identical to `git diff --stat 96f886aa HEAD -- src tests`: 4 files, 348 insertions, 1 deletion.
- `HANDBACK.md` (76 lines) names base `96f886aa`, code head `141a93b6`, tree `85c1bf9c`, branch `step/a2-1h-r1-chatA`, guide sha256 and 511 lines, step size `349 (+348 -1)`, green `1708/0` with `FLOOR 1708`, focused `12` pass, depcruise 220 modules / 643 dependencies / 0 violations, b2s `37 ok` `SMOKE PASS` with GL worst `1` and HUD `0 px`, and gh-pages `d1ba6d57`. All of these match this review. It explains that the code tree includes the kit docs and is not the trial tree, which the reconstruction above confirms. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path; neither was committed. It claims no product deviation, and none was found.
- Helper citations were checked against the source: the non-object guard is at lines 139-143, defaults at 9 and 143, `BLOB47_MASKS` at 13, `canonicalBlobMask` at 23-38, the lattice at 40, coverage at 41, the bevel `Math.hypot` at 63, the inner-corner `Math.hypot` at 69, the shared range check at 78, the bake at 104, the mask tables at 113-114, the lattice use at 115-122, and `autotileBorderSeam` at 183. They match.
- `node tools/checks/box-paths.ts` on the three hand-back files and on the full branch diff: `box-paths PASS`. A raw grep for the box prefixes finds nothing in either.

## 3. Gates on the Branch Tip

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0. `tests 1708`, `suites 9`, `pass 1708`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1708, floor 1708)`. `eslint --max-warnings 0` clean (standalone run exit 0). `depcruise`: `no dependency violations found (220 modules, 643 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base 96f886aa)`.
- Explicit `node scripts/check-diff.ts 96f886aa`: `check:diff findings: 0`, exit 0.
- Focused `node --test tests/art/a2-1h-autotile.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts`: `12` tests, `12` pass, `0` fail. The new file alone: `4/4`.
- All `tests/art/*.test.ts` (20 files): `106` tests, `106` pass, `0` fail.
- v1 `moss-crate@1` goldens: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both unchanged.
- b2s smoke, 3 sequential runs on ports `8991`, `8992`, `8993` (not 6081 or 5903): each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with worst `1` on all four checks in every run. HUD ungraded: `0` px differ outside the board at 390 and at 360 in every run. All three finished before this document was written.
- The working tree stayed clean after the runs. No Engine Architect verify script was run.

## 4. Autotile Probes on the Branch Tip

Scratch Node probes ran against the checked-out tip: `86` checks, `0` failures. Looks covered: default; trim `bark` with overhang 2 and bevel 1; trim `bark` with overhang 4, bevel 2 and dither width 4; dither 0 with bevel 2; dither 0. Both tile sizes 32 and 16.

- **Matching pairs:** independent count of the R1 predicates. 16-mask: 16 east and 16 south, **32**. 47-mask, over the 47 canonical masks: 322 east and 322 south, **644**. For every look and tile size, every matching pair has `autotileBorderSeam` delta `0`.
- **Real 47-mask grids:** the repro grid `.1.` / `.11` / `.11`, the 8x8 grid `hash2(x, y, 5) < 0.75`, six 10x10 grids from `hash2` at seeds 1 to 6 with threshold 0.6, a ring with a hole, and a diagonal touch. Across those grids there are 456 adjacent terrain pairs per look and tile size. Every 47-mask pair is in the R1 set and has delta `0`: **0 border failures**. The repro has 5 pairs, all delta 0. The 8x8 grid has 70 pairs, all delta 0.
- **16-mask R1 pairs:** on the same grids, 145 of 456 adjacent pairs are R1 matching pairs, and all of those have delta `0`. The repro has 3 of 5 in the R1 set, all delta 0. The 8x8 grid has 26 of 70, all delta 0. The repro's middle row is 16-mask masks `7` and `12`, and their east delta is greater than 0, which is the documented R2 limitation and is not a defect.
- **Island and full masks:** mask 0 is an island: its centre is top and its border is base, in both mask modes. Masks 15 and 255 equal the sampled top recipe at every pixel, corners included, using the period `tile - 1` lattice. Island pixels are opaque.
- **Determinism and inputs:** two bakes with the same seed match. A different seed changes the atlas. The top and base recipe objects are unchanged. `autotileTile` and `autotileBorderSeam` leave the atlas unchanged. A filed `art-autotile` document bakes the same atlas as the explicit call and is left unchanged.
- **Refusals:** masks 8, tile 24, dither width 5 and -1, bevel 3, overhang 5, seed -1 and 1.5, unknown trim, `null` and array options, a bad recipe, and document cases (masks 8, mismatched ref, atlas extra key, dither 5, unknown key, `null`, wrong kind) each return `recipeInvalid` with the guide's reason. `BLOB47_MASKS` has 47 entries, and a lone diagonal canonicalises to 0.
- **Build law:** the added source lines contain no `requestAnimationFrame`, timer, `Math.random` or clock. `requestAnimationFrame` stays only in `src/runtime/host/raf-driver.ts`. No module-level `let` or `var`, and no cache. Constants are named. The atlas is returned, never stored. `Math.hypot` is the guide's bevel and inner-corner distance. No scope creep beyond the guide's files.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `96f886aa55bed65e2d76211fb07faf3bcf9d5a08`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1h-r1-chatA` `8c7b40525635f7366452ceb6cfb3495a41aa28ff`. `origin/main` did not move during the review.

## 6. Non-Blocking Notes

1. **Step-size base in the guide.** A step-size run against `189fcc6e` counts the three kit docs (`1098`). The product count against `96f886aa` is `349`, matching the trial.
2. **16-mask joins outside the R1 pairs** can differ, as EA ruling A2-1h-R2 records. The repro pair of masks 7 and 12 has a nonzero east delta. This is the accepted limitation, not a finding.
3. **Kit review v1** remains `NEEDS REWORK`; kit review v2 is the `OK TO SEND` review of kit v4, and the shipped blobs match v2.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `8c7b4052`. No must-fix items.
