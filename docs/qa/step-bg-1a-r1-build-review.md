# Phase 1c.3 Step BG-1a r1 Branch Review: AI Blindfold Gauntlet recipe lint (first half)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `92396a64`)

- **Reviewed:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/bg-1a-r1-chatA`
- **Tip:** `92396a6471434cec14081ff508c1045e3307cda6` (`docs(handback): step BG-1a r1`, tree `5b5e15a4ff433bc62774759e338fe3f35a83e2a0`)
- **Code head:** `2244c5cb6841316e907945fbdffa916b82863ec9` (`feat(art): step BG-1a recipe-lint envelope`, tree `01ed47d4843789702592e49a0b6d83b07e1fbbb2`)
- **Base:** `68b1e8999f2dfaf71b26f2eb9879ceb21235eaf1` (`docs(maker,qa): add step BG-1a r1 kit, kit review and Gauntlet specs`), the kit docs commit on top of `097533ef9e826dafec30e16aed300875fea4dc58`, the commit the kit was cut from
- **`origin/main` at end of review:** `68b1e8999f2dfaf71b26f2eb9879ceb21235eaf1`, unchanged
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit review:** `docs/qa/step-bg-1a-r1-kit-review.md`, `66` lines, sha256 `60a08a0a99cc6ed121b02b5ee562470a0f9eaa0662f2adb34048952369bbbc4c`, `OK TO SEND`; same content as the locked local copy.
- **Guide:** `docs/maker/steps/step-bg-1a.md`, `694` lines, sha256 `b58bc160b7229acf3bbb0c60b7bddd590ea1fb9e8df768644647036fabc4844d`, matching the approved kit `bg-1a-v3`.
- **Slice:** new `src/art/recipe-lint.ts` exports `lintRecipe`, `outlineDoublePixels` and `RECIPE_LINT_DEFAULTS`. The report is `{ kind: "recipe-lint", formatVersion: 1, ok, recipeRef, score, metrics, checks }` with the 11 BG-1a checks. `src/art/readability.ts` switches speckle to 8 neighbours and makes `eyeContrast` prefer non-eye face neighbours (ruling BG-1a-R1). `src/art/index.ts` re-exports the lint. New `tests/art/bg-1a-recipe-lint.test.ts` (6 tests) and 24 fixtures under `tests/fixtures/bg-1a/`. `tests/FLOOR` goes from `1723` to `1729`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `92396a64`, tip tree `5b5e15a4`, code head (`HEAD^`) `2244c5cb` and code tree (`HEAD^^{tree}`) `01ed47d4` all match the reported values. The code head's parent is `68b1e899`.
- `git log 097533ef..tip`: 3 commits, `68b1e899` (kit docs), `2244c5cb feat(art): step BG-1a recipe-lint envelope` and `92396a64 docs(handback): step BG-1a r1`. All have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `68b1e899`. `git diff --name-status 097533ef 68b1e899`: 6 added docs, 1485 insertions, docs-only.

| Docs-commit file | Lines | sha256 | Locked local copy |
|---|---:|---|---|
| `docs/maker/ai-blindfold-fix-rules.md` | 149 | `6be15958797d97c28cef41cfe22b70ea17c7da9e701981414160900ba63cf3e8` | specs v5, match |
| `docs/maker/ai-blindfold-gauntlet-bg1a-amendment-v2.md` | 198 | `e22535e4179a7d3f8c6f5251629e15bcd4cb64b54fd3048f0d86a85e75879894` | specs v5, match |
| `docs/maker/ai-blindfold-gauntlet-lint-macros.md` | 341 | `0d27cce1bd2a9923e0052b0851fc4e2a6de9bce9599c638e6bdc65f87e70995c` | specs v5, match |
| `docs/maker/recipe-lint-v1-envelope-rulings.md` | 37 | `833655bdeca2595e37b9617719639244f020aca74aa85a82034c6bb9d332ad39` | specs v5, match |
| `docs/maker/steps/step-bg-1a.md` | 694 | `b58bc160b7229acf3bbb0c60b7bddd590ea1fb9e8df768644647036fabc4844d` | kit `bg-1a-v3`, match |
| `docs/qa/step-bg-1a-r1-kit-review.md` | 66 | `60a08a0a99cc6ed121b02b5ee562470a0f9eaa0662f2adb34048952369bbbc4c` | kit review, match |

- The four spec sha256 values match the values recorded in the kit review and in the hand-back.
- **Trial tree.** Removing those six docs-commit files from the code tree `01ed47d4` writes `a98b5af215f6fe936f800e444e2ad1649ee3f922` exactly, the kit trial tree. No product delta, so there is no delta to report line by line.
- `git merge-tree --write-tree origin/main origin/step/bg-1a-r1-chatA`: exit 0, 0 conflicts, writes `5b5e15a4ff433bc62774759e338fe3f35a83e2a0` (the tip tree).
- `git diff --stat 68b1e899 HEAD`: 32 files, `+482 -5`. Nothing outside `src/art/`, `tests/` and `handback/`. Product and test files: `M src/art/index.ts` (`+1`), `M src/art/readability.ts` (`+10 -4`), `A src/art/recipe-lint.ts` (`+193`), `M tests/FLOOR` (`+1 -1`, `1723` to `1729`), `A tests/art/bg-1a-recipe-lint.test.ts` (`+116`), and 24 added fixtures (`+1` each). `HEAD^..HEAD` adds only the 3 hand-back files. No change under `src/core/`, `src/sim/`, `src/runtime/`, `src/types/`, `tools/`, `scripts/`, `src/project/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` or `src/art/debug-panels.ts`.
- Blobs against the guide Files table: **29/29 match**, including all 24 fixture blobs. Line counts match the table (recipe-lint 193, readability 214, index 23, test 116, FLOOR 1, each fixture 1).
- The five sha256 values in the hand-back "Shipped tests (sha256)" list match: `recipe-lint.ts` `bde901f5…`, `readability.ts` `5ec298b6…`, `index.ts` `e7018acf…`, `bg-1a-recipe-lint.test.ts` `74771e1b…`, `tests/FLOOR` `1e946f5f…`.
- **Fixtures 24/24 byte-identical** to the DSK originals. The DSK `SHA256SUMS` checks 25/25 OK (24 fixtures and the fixture source).
- `scripts/step-size.sh 68b1e899`: `step-size: 350 changed lines (+345 -5)`, `150-400: normal`, exit 0. At the `350` target and under the `400` hard cap. Against `097533ef` it prints `1835` (`+1830 -5`), exit 1, because the six kit docs (149 + 198 + 341 + 37 + 694 + 66 = 1485) are counted: 350 + 1485 = 1835. The hand-back discloses this.
- **Pins 7/7 unchanged** on the tip and on `68b1e899`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. The hand-back lists the b2s `SHA256SUMS` and `core-types.ts` by content sha256 (`cb9e37b4…`, `897d51db…`); those content hashes also match, and the blobs are the pinned ones.
- `src/art/recipe-lint.ts` imports only `src/art/` modules: `art-health`, `recipe-inspect`, `readability`, `recipe-validate`, and a type from `recipe-bake`.

## 2. Hand-back

- `handback/step-bg-1a/r1/changed-files.txt` is byte-identical to `git diff --name-status 68b1e899 2244c5cb` (29 paths).
- `stat.txt` is byte-identical to `git diff --stat 68b1e899 HEAD -- src tests`.
- `HANDBACK.md` (78 lines) names base `68b1e899`, code head `2244c5cb`, tree `01ed47d4`, branch `step/bg-1a-r1-chatA`, guide sha256 and 694 lines, step size `350 (+345 -5)`, green `1729/0` with `FLOOR 1729`, focused `24` pass, depcruise 222 modules / 651 dependencies / 0 violations, b2s `37 ok` `SMOKE PASS` with GL worst `1` and HUD `0 px`, unchanged goldens, and gh-pages `d1ba6d57`. All of these match this review. It explains that the code tree includes the kit docs and is not the trial tree, which the reconstruction above confirms. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path; neither was committed. It claims no product deviation, and none was found.
- Helper citations match the source: `N8` is at `readability.ts:17`, the speckle test uses `N8` at line 196, and the face-only `eyeContrast` runs at lines 132-146. The envelope return is at `recipe-lint.ts:182-192`. `debug-panels.ts` is unchanged.
- `node tools/checks/box-paths.ts` on the three hand-back files and on the full branch diff: `box-paths PASS`. A raw grep for the box prefixes finds nothing in either, and nothing in the added lines.

## 3. Gates on the Branch Tip

- `npm ci`: completed, 135 packages added.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0. `tests 1729`, `suites 9`, `pass 1729`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1729, floor 1729)`. `eslint --max-warnings 0` clean (standalone run exit 0). `depcruise`: `no dependency violations found (222 modules, 651 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base 68b1e899)`.
- Explicit `node scripts/check-diff.ts 68b1e899`: `check:diff findings: 0`, exit 0.
- Focused, the guide's five-file command `node --test tests/art/bg-1a-recipe-lint.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts`: `24` tests, `24` pass, `0` fail. The new file alone: `6/6`.
- All `tests/art/*.test.ts` (23 files): `126` tests, `126` pass, `0` fail.
- v1 `moss-crate@1` goldens: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both unchanged.
- b2s smoke, 3 sequential runs on ports `8861`, `8862`, `8863` (not 6081 or 5903), with no other review work running at the same time: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with worst `1` in every run. HUD ungraded: `0` px differ outside the board at 390 and at 360 in every run. Check 11, the zoom walk, reports `2D canvas resizes 0` at both 390 and 360 in every run. All three finished before this document was written.
- The working tree stayed clean after the runs. No Engine Architect verify script was run.

## 4. Recipe-lint Probes on the Branch Tip

Scratch Node probes ran against the checked-out tip and against the base sources extracted from `68b1e899`. `218` checks passed, `0` failed.

- **§A6, 24 fixtures.** Kinds: knight, hooded-mage, dual-blade-rogue and skeleton are character; slime and boss-monster are creature; tavern and stone-bridge are building; pine-tree and treasure-chest are prop; fire-spell and hit-spark are vfx. **12/12 hardened** return `ok: true`, score `100`, and no warn or fail. **12/12 naive** return `ok: false`, and each tripped set matches §A6 exactly (36 tripped checks in all):
  - knight: `footGap`, `readability1x(eyesMerged,weaponMerged)`
  - hooded-mage: `footGap`, `readability1x(eyeTooSmall,eyeContrast,speckle)`
  - dual-blade-rogue: `mirrorWeaponTrap`
  - slime: `fillRatio`, `footGap`, `contrastSpan`, `readability1x(faceTooSmall,eyeTooSmall,eyeContrast,speckle)`
  - skeleton: `floatIslands`, `footGap`, `readability1x(eyesMerged)`
  - boss-monster: `edgeClip`, `floatIslands`, `footGap`, `readability1x(eyeTooSmall,speckle)`
  - tavern: `edgeClip`, `floatIslands`, `footGap`, `contrastSpan`
  - pine-tree: `floatIslands`, `footGap`, `contrastSpan`
  - stone-bridge: `edgeClip`, `fillRatio`, `contrastSpan`
  - treasure-chest: `fillRatio`, `footGap`, `occludedOps`, `contrastSpan`
  - fire-spell: `vfxGroundShadow`, `contrastSpan`
  - hit-spark: `edgeClip`, `fillRatio`, `vfxGroundShadow`, `contrastSpan`
- **Info.** Only `sdfBoundsHint`, and only on hardened boss-monster, naive boss-monster and naive tavern. Info does not flip `ok` or lower the score.
- **Envelope shape, all 24.** Keys are exactly `kind`, `formatVersion`, `ok`, `recipeRef`, `score`, `metrics`, `checks`. `kind` is `"recipe-lint"` and `formatVersion` is `1`. Score equals `max(0, 100 - 25*fail - 12*warn)`. No check carries `fixHint`. Both jitter metrics are `null`. Passing checks have `pixels: []` and no `opIndex`. Every `pixels` list is at most 256. `contrastSpan` limit is `0.28`, and its value is in `[0, 1]`.
- **11 checks only, all 24.** In order: `edgeClip`, `floatIslands`, `fillRatio`, `footGap`, `vfxGroundShadow`, `occludedOps`, `mirrorWeaponTrap`, `contrastSpan`, `readability1x`, `outlineDoubles`, `sdfBoundsHint`. No `bgContrast`, `frameJitter`, `tileSeam` or `paletteLock`.
- **Readability change, Roll-4.** `rollVariants` on the base and on the tip, all 24 fixtures, 4 slots each. The only differences are the hardened knight and the hardened dual-blade-rogue, on all 4 slots each: `paletteCount,eyeTooSmall,speckle` becomes `paletteCount,eyeTooSmall`. Keeper flags are unchanged. No other fixture or slot changes. That is the kit review's "exactly 2 Roll-4 changes".
- **Kind defaults.** The default kind is character: the naive rogue warns `mirrorWeaponTrap` with no kind and with `character`, and also with `creature`. `prop`, `building` and `vfx` pass it. `vfx` sets the `floatIslands` limit to 6; `character` keeps 0. An omitted kind equals `character` on the hardened fire spell. An unknown kind `"bogus"` returns a report and passes `mirrorWeaponTrap`, the grounded non-character behaviour.
- **v1 fallback.** `moss-crate@1` is linted: report `formatVersion` 1, `recipeRef` `moss-crate@1`, the same 11 checks, `ok: false`, score 76, tripped `fillRatio` and `footGap`. Its readability metrics are `checked: false`, because v1 roles are passed as `"none"`.
- **v2 skip.** A v2 recipe whose ops carry no face, eyes, weapon or held role leaves `readability1x` at pass with `checked: false`. The hardened knight, which has those roles, runs the gate.
- **Determinism and input.** Two lints of the naive knight are identical, and the input JSON is unchanged.
- **Invalid inputs.** `null`, `undefined`, a number, a string, an array, an empty object and a partial recipe each return `ok: false` without a `checks` array, and none throws.
- **Build law.** The added source lines contain no `requestAnimationFrame`, timer, `Math.random`, clock, `fetch`, URL, WebSocket or new `Map`. `requestAnimationFrame` stays only in `src/runtime/host/raf-driver.ts`. No network or AI call. UNIT/TILE pipes are untouched. Constants are named. No scope creep beyond the guide's files. BG-1b items stay out.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `68b1e8999f2dfaf71b26f2eb9879ceb21235eaf1`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/bg-1a-r1-chatA` `92396a6471434cec14081ff508c1045e3307cda6`. `origin/main` did not move during the review.

## 6. Non-Blocking Notes

1. **Step-size base.** A step-size run against `097533ef` counts the six kit docs (`1835`). The product count against `68b1e899` is `350`.
2. **Hand-back check:diff wording.** The hand-back quotes `check:diff findings: 0 (HEAD 68b1e899 is the base itself (main): only uncommitted lines are checked)`. That wording is what the tool prints when it is run before the code commit exists. This review's run on the committed tip prints `check:diff findings: 0 (base 68b1e899)`, exit 0. The finding count is the same.
3. **v1 readability is unchecked.** On `moss-crate@1`, `readability1x` passes with `checked: false`, as the guide requires when roles are `"none"`. It is not a silent pass of a checked face.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `92396a64`. No must-fix items.
