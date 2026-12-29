# Phase 1c.2 Wave 2 Step A2-1g r1 Branch Review: Seamless Tiles (slice 7 of 10)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `bcdc7b8b`)

- **Reviewed:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1g-r1-chatA`
- **Tip:** `bcdc7b8bd1272dd4b3dbd52f9dcc8d10eaa10f1e` (`docs(handback): step A2-1g r1`, tree `bafd737b2da99ef0a423461167d6c51079a6ca99`)
- **Code head:** `fba2c47fa4b16e80c6302f75a24a6c643f4c7a7b` (`feat(art): step A2-1g seamless tiles`, tree `fdfb5daa76f67ba474c48e71b0e32bc2108f4206`)
- **Base:** `df286e9542774d22acaa88c7a59ff3b793286d36` (`docs(maker,qa): add step A2-1g r1 kit and kit review`, `FLOOR 1698`), the kit docs commit on top of docs-only `bdf3cf65` and `38851652`
- **`origin/main` at end of review:** `df286e9542774d22acaa88c7a59ff3b793286d36`, unchanged
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit review:** `docs/qa/step-a2-1g-r1-kit-review.md`, `103` lines, sha256 `043d1f1c3e9615a374b5a46cbfb68e02df682f8e34800c7f87746f38a2579b36`, `OK TO SEND`; same content as the locked local copy.
- **Guide:** `docs/maker/steps/step-a2-1g.md`, `459` lines, sha256 `3bb97a24ca053eee5d80717f772a805cac1c02848c8f7d699ac3f91cc44b56b5`, matching the approved kit.
- **Slice:** new `src/art/tile-seamless.ts` adds 4D torus noise (`torusNoise`), `bakeSeamlessTile`, the per-cell picker `tileVariant`, the recipe entry `bakeRecipeSeamlessTile`, and the wrap-seam lint `tileSeam` (EA ruling A2-1g-R1: wrap continuity, not literal column 0 against column W-1). `src/art/index.ts` re-exports the module. New `tests/art/a2-1g-seamless-tiles.test.ts` (6 tests). `tests/FLOOR` goes from `1698` to `1704`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `bcdc7b8b`, tip tree `bafd737b`, code head (`HEAD^`) `fba2c47f` and code tree (`HEAD^^{tree}`) `fdfb5daa` all match the reported values. The code head's parent is `df286e95`.
- `git log df286e95..tip`: 2 commits, `fba2c47f feat(art): step A2-1g seamless tiles` and `bcdc7b8b docs(handback): step A2-1g r1`. Both have noreply author and committer emails.
- Merge-base of `df286e95` and the tip is `df286e95`. `df286e95` sits on docs-only `bdf3cf65` (CTR note, `docs/maker/combat-test-realm.md` +3) on docs-only `38851652`.
- **Trial tree.** Removing only the two kit docs from the code tree `fdfb5daa` writes `faa7258957cb429fa30b249ab268dae82671820c`, not the kit trial `4727c35039a569838effd03eac4a7a58d5f363de`. The trial was cut from `38851652`, before the CTR note. Removing the two kit docs and restoring `docs/maker/combat-test-realm.md` to its `38851652` blob `6ec02864` writes `4727c35039a569838effd03eac4a7a58d5f363de` exactly. The only delta is that docs-only CTR note (3 lines). Product code is identical to the kit trial. The hand-back states the same reason.
- `git merge-tree --write-tree df286e95 origin/step/a2-1g-r1-chatA`: exit 0, 0 conflicts, writes `bafd737b2da99ef0a423461167d6c51079a6ca99` (the tip tree).
- `git diff --name-status df286e95 HEAD`: exactly 7 files: `M src/art/index.ts` (`+1`), `A src/art/tile-seamless.ts` (`+166`), `A tests/art/a2-1g-seamless-tiles.test.ts` (`+175`), `M tests/FLOOR` (`+1 -1`), and `A handback/step-a2-1g/r1/{HANDBACK.md,changed-files.txt,stat.txt}`. `HEAD^..HEAD` adds only the 3 hand-back files. No change under `src/core/`, `src/sim/`, `tools/`, `scripts/`, `src/project/`, or to `src/art/recipe-bake.ts`, `src/art/recipe-validate.ts`, `src/art/recipe-inspect.ts`, `src/art/blocks.ts`, `package.json` or `package-lock.json`. No autotile baker, mask table or schema change.
- Blobs and line counts against the approved kit review and the guide Files table: **4/4 match**. Each file ends with a newline.

| File | Blob | Lines |
|---|---|---|
| `src/art/tile-seamless.ts` | `f81682ef8837f34e2367ad4699b3f46edee387c8` | 166 |
| `src/art/index.ts` | `1b8ffa0113dde44b09e7a2c861bd6676d13f817f` | 20 |
| `tests/art/a2-1g-seamless-tiles.test.ts` | `d49119b31af38f813c3fdc8650fd72ee198a3c3a` | 175 |
| `tests/FLOOR` | `a1efcad9e9f4e78abde101e54e0ade55295aa08f` | 1 (`1704`) |

- The sha256 values of all 4 files match the "Shipped tests (sha256)" list in the hand-back.
- `scripts/step-size.sh df286e95`: `step-size: 344 changed lines (+343 -1)`, `150-400: normal`, exit 0. Matches the trial `344`. Under the `350` target and the `400` hard cap. Against `38851652` it prints `909` (`+908 -1`), exit 1, because the guide (459), the kit review (103) and the CTR note (3) are counted: 344 + 565 = 909. The hand-back discloses this. The guide Done-means line names `38851652`; the product count is the one against the kit commit.
- **Pins 7/7 unchanged** on the tip and on `df286e95`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/tile-seamless.ts` imports only `src/art/` modules (`blocks.ts`, `palette.ts`, `recipe-bake.ts`, `recipe-validate.ts`).

## 2. Hand-back

- `handback/step-a2-1g/r1/changed-files.txt` is byte-identical to `git diff --name-status df286e95 fba2c47f` (4 paths).
- `stat.txt` is byte-identical to `git diff --stat df286e95 HEAD -- src tests`: 4 files, 343 insertions, 1 deletion.
- `HANDBACK.md` (76 lines) names base `df286e95`, code head `fba2c47f`, tree `fdfb5daa`, branch `step/a2-1g-r1-chatA`, guide sha256 and 459 lines, step size `344 (+343 -1)`, green `1704/0` with `FLOOR 1704`, focused `14` pass, depcruise 219 modules / 636 dependencies / 0 violations, b2s `37 ok` `SMOKE PASS` with GL worst `1` and HUD `0 px`, and gh-pages `d1ba6d57`. All of these match this review. It explains that the code tree is not the trial tree because the branch is cut after the kit and the CTR note, which the reconstruction above confirms. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path; neither was committed. It claims no product deviation, and none was found in the shipped blobs.
- `node tools/checks/box-paths.ts` on the three hand-back files and on the full branch diff: `box-paths PASS`. A raw grep for the box prefixes finds nothing in either.

## 3. Gates on the Branch Tip

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0. `tests 1704`, `suites 9`, `pass 1704`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1704, floor 1704)`. `eslint --max-warnings 0` clean. `depcruise`: `no dependency violations found (219 modules, 636 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base df286e95)`.
- Focused counts, reconciled: the new file alone, `node --test tests/art/a2-1g-seamless-tiles.test.ts`, is `6/6`, which is the kit review's targeted count. The guide Done-means command, `node --test tests/art/a2-1g-seamless-tiles.test.ts tests/art/a2-1f-normal-map.test.ts tests/recipe-parity.test.ts`, is `14/14`, which is the builder and Chief Of Staff count. Both claims are true; they count different file sets.
- All `tests/art/*.test.ts` (19 files): `102` tests, `102` pass, `0` fail.
- v1 `moss-crate@1` goldens: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both unchanged.
- b2s smoke, 3 sequential runs on ports `8987`, `8988`, `8989` (not 6081 or 5903): each `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with worst `1` on all four checks in every run. HUD ungraded: `0` px differ outside the board at 390 and at 360 in every run.
- The working tree stayed clean after the runs. No Engine Architect verify script was run.

## 4. Seamless-Tile Probes on the Branch Tip

Scratch Node probes ran against the checked-out tip. After correcting two probe-oracle mistakes (notes 1 and 2), the product checks passed: `72` checks, with the two remaining recorded failures being the fractional-periodicity wording (note 3) and the palette oracle before it was re-read as hex.

- **2x2 wrap continuity:** 96 cases across sizes 16x16, 24x16, 32x32 and 16x24, seeds and all 4 variants. Column 0 equals `sample(w)` and `sample(2w)`, row 0 equals `sample(h)` and `sample(2h)`, and the stored pixel equals `sample`. 0 fails. A separate integer check of 704 edge samples: 0 mismatches. All pixels opaque. No tile is flat.
- **Literal edges are not the join (ruling A2-1g-R1):** literal column 0 against column W-1 differs on 776 of 4212 rows, and the literal delta on a valid seamless 16x16 seed 7 is 50. Mean absolute jump across the wrap join is 29.38, against 41.94 for an interior neighbour, so the join is continuous rather than a doubled edge.
- **`tileSeam`:** a seamless bake reports delta `0`, level `pass`, and leaves rgba unchanged. A deliberately broken horizontal wrap reports delta `50` and fails only when declared seamless; the same buffer passes when not declared. A broken vertical wrap reports delta `68` and fails when declared. Alpha is included (delta `255`). Invalid `w` 0, `w` 257, a short rgba buffer and a non-integer size each throw `RangeError`.
- **Variants:** the 4 variants differ pairwise, use seed + variant, and repeat. `tileVariant` over 1024 cells including negatives: count 1 `[1024]`; count 2 `[514, 510]` chi-square 0.02; count 3 `[349, 332, 343]` chi-square 0.44; count 4 `[269, 263, 245, 247]` chi-square 1.64. The default count covers all 4. The picker is deterministic. Recipe `variants: 4` covers all 4 and matches `tileVariant`. Absent `variants` gives variant 0. The default cell is 0,0.
- **Non-seamless byte identity:** plain v2, `seamless: false` and an empty tile return the plain `bakeRecipe` bytes at tile 32 and tile 48. v1 `moss-crate` is byte-identical at both tiles. An invalid recipe returns the same failure as `bakeRecipe`. A seamless recipe tile equals the direct bake. The recipe input is unchanged. The returned `baked` is the plain bake. A slot-only recipe uses `materials` value `dirt`. Tile size follows the recipe size. Inspect rgba equals bake rgba on a seamless document. A seamless recipe tile reports seam 0.
- **Palette lock:** 20720 pixels across grass, dirt, bark and stone, three sizes and four variants, all inside the material ramp (ramps are hex strings).
- **Invalid values (Law 10):** `w` 0, `w` 257, `h` -1 and `w` 1.5 throw `RangeError` (`seamless tile size must be integers 1..256`). Variant 4, variant -1 and seed 1.5 throw. Unknown, prototype and slot material names throw. Scale 0, scale NaN, octaves 9, octaves 0 and a bad kind throw. Torus size 0 and 257 throw. Non-integer cell, count 5 and count 0 throw. Bad `tile` values (`variants` 9 or 0, `seamless` `"yes"`, an unknown key, the number 3, `null`) return `recipeInvalid` `bad tile`. A v1 document with a `tile` key returns `recipeInvalid` `unknown key`. A non-integer recipe cell throws `RangeError`. A 256x256 seamless bake takes about 42 ms. `sample` stays stable if the caller later mutates the options object.
- **Build law:** the added source lines contain no `requestAnimationFrame`, timer, `Math.random` or clock. `requestAnimationFrame` stays only in `src/runtime/host/raf-driver.ts`. No module-level `let` or `var`, and no cache. Constants are named. The tile is returned, never stored. No scope creep beyond the guide's files. `Math.cos` and `Math.sin` are the guide's own 4D torus.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `df286e9542774d22acaa88c7a59ff3b793286d36`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1g-r1-chatA` `bcdc7b8bd1272dd4b3dbd52f9dcc8d10eaa10f1e`. `origin/main` did not move during the review.

## 6. Non-Blocking Notes

1. **Probe recipes omitted `shade`.** The first recipe probes failed with `recipeInvalid` `shade must be object`, and one then crashed on the failed result. That is a probe mistake. Re-run with `shade: { kind: "flat", step: 2 }`, the recipe checks pass.
2. **Palette oracle compared RGB tuples to hex ramp entries**, so it reported 444 pixels outside the ramp. Re-read against the hex ramp, 0 of 20720 pixels are outside.
3. **Fractional torus periodicity is not bit-identical for every fraction.** Guide section on exact wrap says `x` and `x + W` give bit-identical angles, including negative and fractional samples, and the kit review recorded 0 mismatches. `wrapCoord` is `((v % n) + n) % n`. Integer coordinates: 51,072,288 comparisons, 0 mismatches. The shipped test's fractional offsets `x + 0.5`, `y + 0.25`: 3,650,400 comparisons, 0 mismatches. Other fractional samples: 16,800 comparisons, 3,656 differ, largest absolute difference `4.47e-14` (an earlier wider fractional sweep peaked at `6.12e-14`). `sample()` at those fractional coordinates returned identical RGBA in 400 comparisons, and integer wrap samples are exact, so stored tiles, the 2x2 join and `tileSeam` are unaffected. This is floating-point remainder noise, not a visible seam. Not a merge blocker.
4. **Step-size base in the guide.** The guide's Done-means line names `38851652`, which counts the kit docs and the CTR note (`909`). The product count against `df286e95` is `344`, matching the trial.
5. **Focused test count.** Kit review `6/6` is the new file alone. Builder and Chief Of Staff `14/14` is the three-file Done-means command. Both measured as stated.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `bcdc7b8b`. No must-fix items.
