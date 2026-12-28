# Phase 1c.2 Step DSK-v2b r1 Branch Review: Dual art-recipe v2 Readers, Parity Fixtures, Interim Bake Guard (slice 2 of 2)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `b93e79a8`)

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/dsk-v2b-r1-chatA`
- **Tip:** `b93e79a877daa517d60902a5e3dec8ebe7e28303` (tree `3d8fc7c50ab5eb8256ed888cca83cb4d056df5a0`)
- **Code head:** `ad79df43e0f8a21904c0c08a4525b1f5d7d73585` (tree `e4753330c60c44301d7a7996bff922e8ce209c33`)
- **Base / `origin/main`:** `59335182379e54c7358d832238043b2d264dc2ab` (`docs: add step DSK-v2b kit and QA kit review (OK TO SEND)`, `FLOOR 1664`)
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`
- **Kit review:** `docs/qa/step-dsk-v2b-r1-kit-review.md`, sha256 `ce72508898b36b42ab09be9fee2f3457d805ed9ebce6fa066c03f36b468d8108`, `109` lines, `OK TO SEND`.
- **Guide:** `docs/maker/steps/step-dsk-v2b.md`, sha256 `b790f6abd1dda6c4af690ab06a97dfa1aa75fbafd6e19900063c2d45c10065b1`, `329` lines, matching the hand-back.
- **Slice:** `readRecipeDoc` and `validateArtRecipe` both route `formatVersion === 2` to the shared `checkRecipeV2`; `bakeRecipe` gets a temporary guard that refuses v2 with `recipeInvalid` / `formatVersion must be integer 1` until `A2-1a`; the grammar rejects a `put` with both `step` and `shade`; 65 shared parity fixtures and a parity test are added; `tests/FLOOR` goes from `1664` to `1666`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `b93e79a8`, tip tree `3d8fc7c5`, code head (`HEAD^`) `ad79df43` and code tree (`HEAD^^{tree}`) `e4753330` all match the reported values. The code head's parent is `59335182`, which is `origin/main`.
- `git log --oneline origin/main..tip`: 2 commits, `ad79df4 feat(art): step DSK-v2b dual readers and parity fixtures` and `b93e79a docs(handback): step DSK-v2b r1`. Both have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `59335182379e54c7358d832238043b2d264dc2ab`. `origin/main` has not moved since the cut.
- `git merge-tree --write-tree origin/main origin/step/dsk-v2b-r1-chatA`: exit 0, 0 conflicts, writes `3d8fc7c50ab5eb8256ed888cca83cb4d056df5a0` (the tip tree).
- `git diff --name-status origin/main HEAD`: exactly 12 files. The 9 product/test files are `M src/art/recipe-bake.ts`, `M src/art/recipe-validate.ts`, `M src/project/read/recipe.ts`, `M src/types/art-recipe-v2-grammar.ts`, `M tests/FLOOR`, `M tests/art/re1b-recipe.test.ts`, `A tests/fixtures/recipe-parity/cases.json`, `M tests/project/re1c1-recipe-doc.test.ts`, `A tests/recipe-parity.test.ts`. The code head to tip diff adds only `A handback/step-dsk-v2b/r1/{HANDBACK.md,changed-files.txt,stat.txt}`.
- Blobs and line counts against the approved kit: **9/9 match**.

| File | Blob | Lines |
|---|---|---|
| `src/art/recipe-bake.ts` | `3dab6aa297f40e71bc412fc2e6fcfd6b0912a9a6` | 154 |
| `src/art/recipe-validate.ts` | `c93ebd697f64823cb3b0494e3ba4b03c41f6345d` | 138 |
| `src/project/read/recipe.ts` | `42c1e7145ac3a64fb24816d071c726d4424234c8` | 147 |
| `src/types/art-recipe-v2-grammar.ts` | `a51a3ed3a022997b886d4545bab159cbb51cbacd` | 333 |
| `tests/FLOOR` | `a8a4f74c24c04d923e5c890063b09cc1f648d50f` | 1 (`1666`) |
| `tests/art/re1b-recipe.test.ts` | `354c030f84aa9df23e17ebc633a14bc599f033e2` | 96 |
| `tests/fixtures/recipe-parity/cases.json` | `65eb2077799dde398f25bec8629200f1bbefcfc7` | 67 |
| `tests/project/re1c1-recipe-doc.test.ts` | `7c8844a61eccff176d82ad7dd34552ef686300cf` | 66 |
| `tests/recipe-parity.test.ts` | `86185c82a64a783ba19ddbe87f99d4349ff90b7a` | 48 |

- The sha256 values of all 9 files also match the "Shipped tests (sha256)" list in the hand-back.
- Source diff read in full: `recipe-bake.ts` adds the one-line v2 guard after `validateArtRecipe`; `recipe-validate.ts` and `recipe.ts` add the v2 route to `checkRecipeV2` (the project reader checks the filename first) and mark an integer `formatVersion` other than 1 or 2 with `needsMigration: true`; the grammar changes exactly one line, the `put` tone check, so that more than one of `tone`, `step`, `shade` is rejected. Tests move the `formatVersion: 2` rejection case to `3` and assert v2 acceptance.
- `bash scripts/step-size.sh origin/main`: `step-size: 141 changed lines (+135 -6)`, under the 350 target and the 400 cap. `git diff --stat` over the whole branch is `12 files changed, 234 insertions(+), 6 deletions(-)`, the extra lines being the hand-back.
- Permanent pins: **7/7 unchanged** on the tip and equal to `origin/main`: `tools/art-bake/body.ts` `4977e22c`, `src/types/core-types.ts` `04c152c4` (sha256 `897d51db…552f`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a` (sha256 `cb9e37b4…f42f`, `sha256sum -c` 4/4 OK), `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `scripts/check-law.sh` `31fad1cf`, `package-lock.json` `85b42f99`.
- Zero changes under `data/` and zero golden files changed. No new `??` in the product diff. No timer or `requestAnimationFrame` in the four source files. No scope creep: no `src/core/`, `src/sim/`, `tools/`, `scripts/`, dependency or cruiser change.

## 2. Hand-back

- `HANDBACK.md`, `changed-files.txt` and `stat.txt` were read in full. `changed-files.txt` lists the same 9 files; `stat.txt` is `9 files changed, 135 insertions(+), 6 deletions(-)`.
- Helper 1 (readers, bake guard, `put` fix, 65 fixtures, deferred slices): PASS on all six points. Helper 2 (scope, Law 12, blobs, step size, check:diff): PASS. Self-review: all Done-means items and G1 to G10 marked done. No warnings or caveats that affect the verdict.
- The hand-back notes that step size against `f4504db5` (the guide's named base, before the kit commit) is 579 because it counts the two kit docs (329 + 109 = 438 lines); the product count against the kit commit `59335182` is 141. This is a docs-count artefact, not a size breach.
- The hand-back records its own Node `v22.24.0` and npm `11.21.1`; this review ran Node `v24.24.0` and npm `11.21.2` and reproduced the same counts.
- `node tools/checks/box-paths.ts handback/step-dsk-v2b/r1/*`: `box-paths PASS`. Raw grep for box paths on the hand-back files: 0 hits.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: exit 0; `1666` tests, `1666` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo; `check:floor OK (pass 1666, floor 1666)`; `typecheck` exit 0; `typecheck:tools` exit 0; `eslint --max-warnings 0` exit 0; depcruise `no dependency violations found (213 modules, 611 dependencies cruised)`; `check:state OK (src)`; `check:law OK (src)`; `check:diff findings: 0 (base 59335182)`.
- Explicit `node scripts/check-diff.ts origin/main`: `check:diff findings: 0 (base origin/main 59335182)`, exit 0.
- `node --test tests/art/*.test.ts tests/project/*.test.ts tests/project/load/*.test.ts tests/recipe-parity.test.ts`: `131` tests, `131` pass, `0` fail.
- `node --test tests/recipe-parity.test.ts`: `2` tests, `2` pass, `0` fail.
- 3x b2s smoke, sequential, ports `4294`, `4295`, `4296`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference at 390 s 7, 390 s 1, 360 s 6 and 360 s 1 with 0 px off by more than 2 (worst 1); HUD ungraded at 390 and 360 with 0 px differing outside the board.
- The working tree stayed clean after the gates and `HEAD` stayed `b93e79a8`.

## 4. Independent Probe

- Mandatory `put` `step`+`shade` (no `tone`): the fixture `v2 put step with shade` and a synthetic `put` with `step: 2, shade: 0.5` added to v2 `moss-crate` are both rejected by `readRecipeDoc` and by `validateArtRecipe` with `recipeInvalid` / `tone conflicts with step/shade`. Controls with `step` only and `shade` only still pass in both readers.
- Parity: all `65` cases (`17` valid, `48` invalid) in `tests/fixtures/recipe-parity/cases.json` give the expected ok/fail in both readers, with matching codes, matching expected reasons, and matching reasons between readers for v2 cases. Mismatches: `0`.
- Interim bake guard: all `16` valid v2 fixtures, and `data/recipes/moss-crate@1.json` lifted to `formatVersion: 2` (accepted by both readers), are refused by `bakeRecipe` with `recipeInvalid` / `formatVersion must be integer 1`. Throws: `0`.
- v1 `moss-crate` (`data/recipes/moss-crate@1.json` and the fixture) bakes at tile 32, 19x27, sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`.
- The scratch probe script was deleted straight after the run.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `59335182379e54c7358d832238043b2d264dc2ab`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/dsk-v2b-r1-chatA` `b93e79a877daa517d60902a5e3dec8ebe7e28303`. All unchanged.

## 6. Carried Non-blocking Notes (from the kit review)

1. The parity test asserts `CASES.length >= 60` and valid v2 count `>= 12`, not exactly `65` and `16`; the file holds 65 cases and the probe confirmed it.
2. The bake loop asserts `ok: false` and the reason, not `code: recipeInvalid`; the probe confirmed the code.
3. A v1 document over 64 KiB is still rejected by `readRecipeDoc` and accepted by `validateArtRecipe`; this split predates the slice.
4. The Objects picker lists a valid v2 `moss-crate`; its swatch stays empty because the bake guard refuses it. No throw.
5. `cases.json` is 67 lines: `[`, 65 case lines, `]`.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `b93e79a8`.
