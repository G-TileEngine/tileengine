# Phase 1c.2 Wave 2 Step A2-1a r1 Branch Review: SDF Primitives, Shape Raster, Attribution and v2 Bake Entry (slice 1 of 10)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `355ad245`)

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1a-r1-chatA`
- **Tip:** `355ad245d32ffbf71a2104b15ffa530755b2ed2f` (tree `06da9d897a5b10bb73b060f5a748c7e8db0f0810`)
- **Code head:** `16c1bd880eaee26bc3ddc4fe6604970b5e7487ee` (tree `0011fa2b9c62aeb4f311c0bc62c7c4f8a7936bd7`)
- **Base / `origin/main`:** `1216138954b2fe629a8518b658d1560a8cd80079` (`docs(maker,qa): add step A2-1a r1 kit and kit reviews`, `FLOOR 1666`)
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`
- **Kit review:** `docs/qa/step-a2-1a-r1-kit-review-v2.md`, sha256 `f3855da96289c2a08ad89f1ae871c418946e3706882f210b325ff8cd165ce9fe`, `86` lines, `OK TO SEND`. The v1 kit review `docs/qa/step-a2-1a-r1-kit-review.md` is sha256 `b4ef2b0d45453a05d0ca6f2b527891115a42ee361aa4896cd5b150f8aa3db67c`, `126` lines.
- **Guide:** `docs/maker/steps/step-a2-1a.md`, sha256 `6679f7f4ee5bda5d678de8e84264bb7f5134dd0514aa77c996cdaf030f952d8c`, `529` lines, matching the approved v2 kit and the hand-back.
- **Slice:** new `src/art/sdf.ts` (eight primitives, `union`/`intersect`/`subtract`, `smin` read as a plain union for now, node and leaf counts, bounds); new `src/art/recipe-v2-ops.ts` (v2 `shape` raster at pixel centres with `d <= 0`, slot materials, hidden layers, `when`, attribution through the inspect sink, shared write budget and the SDF evaluation budget); `recipe-bake.ts` drops the temporary v2 refusal and routes v2 ops, with `shadow: "auto"` giving an empty list; `src/art/index.ts` re-exports the new modules; the parity test now expects valid v2 documents to bake; `tests/FLOOR` goes from `1666` to `1669`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `355ad245`, tip tree `06da9d89`, code head (`HEAD^`) `16c1bd88` and code tree (`HEAD^^{tree}`) `0011fa2b` all match the reported values. The code head's parent is `12161389`, which is `origin/main`.
- `git log --oneline origin/main..tip`: 2 commits, `16c1bd8 feat(art): step A2-1a SDF primitives and v2 shape raster` and `355ad24 docs(handback): step A2-1a r1`. Both have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `1216138954b2fe629a8518b658d1560a8cd80079`. `origin/main` has not moved since the cut. It is one docs-only commit after the kit trial base `9c479870`, adding the guide and the two kit reviews, so the code tree differs from the trial tree `bad2dccf` only by those docs.
- `git merge-tree --write-tree origin/main origin/step/a2-1a-r1-chatA`: exit 0, 0 conflicts, writes `06da9d897a5b10bb73b060f5a748c7e8db0f0810` (the tip tree).
- `git diff --name-status origin/main HEAD`: exactly 10 files. The 7 product/test files are `M src/art/index.ts`, `M src/art/recipe-bake.ts`, `A src/art/recipe-v2-ops.ts`, `A src/art/sdf.ts`, `M tests/FLOOR`, `A tests/art/a2-1a-sdf.test.ts`, `M tests/recipe-parity.test.ts`. The code head to tip diff adds only `A handback/step-a2-1a/r1/{HANDBACK.md,changed-files.txt,stat.txt}`.
- Blobs and line counts against the approved v2 kit: **7/7 match**.

| File | Blob | Lines |
|---|---|---|
| `src/art/sdf.ts` | `50be7ebf6c18cd1c65182a6de5410ebd24cda3e7` | 143 |
| `src/art/recipe-v2-ops.ts` | `0e000f4165979f45b85bdaf9272ccf4e552b6c70` | 117 |
| `src/art/recipe-bake.ts` | `d480f0292588d2d0b996a862459d42fe0d8ee69b` | 167 |
| `src/art/index.ts` | `4551410342b15512c3a1112754f00c1e568f8d2b` | 17 |
| `tests/art/a2-1a-sdf.test.ts` | `bce2057ef216c80e8b9ecd7287e521f0a38eb84a` | 58 |
| `tests/recipe-parity.test.ts` | `1cb9879d7aadb7dd4f3a32be6df2789f3db5f25c` | 45 |
| `tests/FLOOR` | `7fb595a3954a01dc28dfb1625809b227ddba2950` | 1 (`1669`) |

- The sha256 values of all 7 files also match the "Shipped tests (sha256)" list in the hand-back.
- Source diff read in full. `sdf.ts` carries the reworked contained-capsule guard `if (l2 <= rr * rr) return ra >= rb ? hypot(p - a) - ra : hypot(p - b) - rb;`, and `SDF_LIMITS` has no `eps`. `recipe-v2-ops.ts` skips hidden layers, failed `when`, ops with `at`, and `carve`; it rasterises `shape` and returns `"v1"` for v1-kind ops after resolving `$slot` materials on a copy. `recipe-bake.ts` removes the one-line v2 refusal, shares the write count with the v2 state, and returns a v2 `RecipeFail` (evaluation budget) unchanged. The parity test changes only the v2 bake expectation from refused to `ok: true`.
- `bash scripts/step-size.sh origin/main 16c1bd88`: `step-size: 350 changed lines (+340 -10)`, exit 0, equal to the `350` target and under the `400` cap. Against the tip `HEAD` it is also `350` (the hand-back is excluded). Against `9c479870` it is `1091` because it counts the three kit docs (529 + 126 + 86 = 741); that is a docs-count artefact, not a size breach. `git diff --stat origin/main HEAD^` is `7 files changed, 340 insertions(+), 10 deletions(-)`.
- Permanent pins: **7/7 unchanged** on the tip and equal to `origin/main`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51db…552f`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4…f42f`, `sha256sum -c` 4/4 OK), `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`, `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`, `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`, `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- Zero changes under `data/` and zero golden files changed. No added line in `src/` uses `requestAnimationFrame`, `setTimeout`, `setInterval`, `Math.random` or chess code. No scope creep: no `src/core/`, `src/sim/`, `tools/`, `scripts/`, dependency or cruiser change.

## 2. Hand-back

- `HANDBACK.md` (78 lines), `changed-files.txt` (7 lines) and `stat.txt` (8 lines) were read in full. `changed-files.txt` lists the same 7 files; `stat.txt` is `7 files changed, 340 insertions(+), 10 deletions(-)`. The stated base, code head, tree, branch, guide sha256 and blobs are accurate.
- Helper 1 (SDF module, v2 raster, bake entry, deferred slices): PASS on all five points. Helper 2 (scope, Law 12, blobs, step size, check:diff): PASS. Self-review: Done-means items and G1 to G10 marked done.
- The hand-back explains that the code tree is not the trial tree because the branch is cut from the kit commit; confirmed, the only difference is the kit docs.
- The hand-back records its own Node `v22.24.0` and npm `11.21.1`; this review ran Node `v24.24.0` and npm `11.21.2` and reproduced the same counts.
- `node tools/checks/box-paths.ts handback/step-a2-1a/r1/*`: `box-paths PASS`. Raw grep for box paths on the hand-back files: 0 hits.

## 3. Automated Gates

- `npm ci`: exit 0.
- `bash scripts/check-law.sh`: `check:law OK (src)`, exit 0.
- Root `npx tsc --noEmit -p tsconfig.json`: exit 0. Tools `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1669` tests, `1669` pass, `0` fail; `check:floor OK (pass 1669, floor 1669)`; `typecheck` exit 0; `typecheck:tools` exit 0; `eslint --max-warnings 0` exit 0; depcruise `no dependency violations found (215 modules, 618 dependencies cruised)`; `check:state OK (src)`; `check:law OK (src)`; `check:diff findings: 0 (base 12161389)`.
- Explicit `node scripts/check-diff.ts origin/main`: `check:diff findings: 0 (base origin/main 12161389)`, exit 0.
- `node --test tests/art/a2-1a-sdf.test.ts tests/recipe-parity.test.ts`: `5` tests, `5` pass, `0` fail.
- `node --test tests/art/*.test.ts`: `67` tests, `67` pass, `0` fail.
- 3x b2s smoke, sequential, ports `4314`, `4315`, `4317`: each `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference at 390 s 7, 390 s 1, 360 s 6 and 360 s 1 with 0 px off by more than 2 (worst 1); HUD ungraded at 390 and 360 with 0 px differing outside the board. A first attempt on port `4316` was cut off by an interrupted review session before it finished (35 ok, 0 FAIL, no final line); it was not a smoke failure and was replaced by the complete run on `4317`.
- The working tree stayed clean after the gates and `HEAD` stayed `355ad245`.

## 4. Independent Probes

- **Contained tapered capsule, `r > rb`:** `a [8, 8]`, `b [9, 8]`, `r 5`, `rb 1`: `sdfCapsule` and `sdfEval` give `-5` at the centre `(8, 8)` and `0` at the rim `(3, 8)`.
- **Contained tapered capsule, `rb > r`:** `a [8, 8]`, `b [9, 8]`, `r 1`, `rb 5`: `-5` at the centre `(9, 8)` and `0` at the rim `(14, 8)`.
- **Raster parity:** for both repros, on 16x16 and on 32x32, the contained capsule baked as a `shape` gives the same owner grid and the same RGBA hash as the larger disk baked as a `circle`, and the owner grid equals an independent pixel-centre circle mask (80 painted pixels). Mismatches: `0`.
- **Sweep:** `104` capsule combinations (`13` radius pairs times `8` offsets, including `a = b`), of which `81` are contained. Owner grids and RGBA hashes match the larger `circle` on 16x16 and 32x32 in every contained case (raster diffs `0`). Sampled distances equal the larger disk within `3.6e-15` (floating-point rounding only), with `0` sign mismatches and `0` `NaN`. `a = b` with equal radii gives the circle (`-3` at the centre for `r 3`).
- **v1 `moss-crate`** (`data/recipes/moss-crate@1.json`): tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match the expected goldens, and `bakeRecipeInspect` gives the same RGBA. The v2-lifted `moss-crate` (`formatVersion: 2`) bakes to the same hashes at tiles 32 and 48.
- The scratch probe scripts were deleted straight after the runs.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `1216138954b2fe629a8518b658d1560a8cd80079`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1a-r1-chatA` `355ad245d32ffbf71a2104b15ffa530755b2ed2f`. All unchanged.

## 6. Carried Non-blocking Notes (from the kit review)

1. Guide line 16 still lists `eps = 1e-9` among the `SDF_LIMITS` fields, but the shipped `SDF_LIMITS` has no `eps`. Doc drift only; fix in a later docs pass.
2. The guide and the paste say "6 permanent pins" and do not list `package-lock.json`. All 7 pins were checked and are unchanged.
3. Later-slice features are interim by design: ops with `at` are skipped, `mirrorX` paints only its own pixels, `carve` does nothing, `finish` is ignored, and `shadow: "auto"` returns an empty list. These interim pictures must not be treated as gauntlet goldens until A2-1b to A2-1e land.
4. The v1 notes on `arc` exact full turns and disjoint `intersect` bounds stay non-blocking.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `355ad245`.
