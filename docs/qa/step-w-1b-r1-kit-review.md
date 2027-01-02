# Step W-1b r1 Kit Review — Action clips, AssetMeta clip runtime/warnings, atlas LRU and W1-R1 loader wiring

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Kit:** w-1b r1 (W-1 Part 2, DSK CN-043)
- **Branch named by the paste:** step/w-1b-r1-chatA
- **Kit base:** 99b3ccd5de75beecd9f7b4624be6ade609df0bae
- **Expected trial tree:** 61c085782c5c89db6bd6865668d5d255dd2942bd

## Verdict

**OK.** No must-fix. Scope matches W1-R5 Part 2 with nothing from W-2. All CN-043 lines in W-1b's scope match, all gates and both browser smokes pass, A2-1k holds so no phone rows are needed, and H4 fits the existing six hard errors.

## Must-fix

None.

## CN-043 table (W-1b scope)

Scope is W-1 Part 2: action clips atlas bake, derived `AssetMeta` `Clip.hitStop` and `Clip.offsets` runtime helpers and §13 warnings, bounded atlas LRU cache, and W1-R1 pre-read/pre-parse loader wiring. Play-stage clip playback on the shared clock and packed-atlas play-stage loading belong to W-2.

| CN-043 line | Code location | Test / probe | Result |
| --- | --- | --- | --- |
| 5, no core-types change; still 6 hard errors | pins unchanged; H4 reused in `project-recipes.ts` | pin compare; H4 test | match |
| 11, action clips (e.g. `slash`) in one atlas | `src/art/recipe-clips.ts`; `synthetic-action-clips.json` | action clips test + probe (168×28, 5 frames, diffPx 0) | match |
| 51, repeated steps share one atlas frame | `bakeRecipeClips` dedup | `slash` 3 steps deduped to `[1, 2, 1]` | match |
| 61, `RECIPE_ATLAS_CACHE_MAX = 32` LRU and `BAKE_BUDGET` 32 MiB | `src/art/recipe-cache.ts` `createRecipeAtlasCache` | cache test (32 LRU + tiny byte cap) + probe (oversized single atlas not cached; metadata isolation) | match |
| 74, before reading: check Blob `.size`, re-check actual bytes, stream stops after 262,145 bytes | `tools/maker/store.ts` `readTree`, `readRecipeBlob`, `readRecipeStream` | W1-R1 test: spyStore never reads oversized blob; grewBlob refused; bigStream stops at 3 pulls and cancels | match |
| 75–76, before parsing: check UTF-8 bytes before `JSON.parse` | `tools/maker/project-files.ts` `parseProject`; `tools/export/bake-recipes.ts` `bakeRecipesForExport` | W1-R1 test: >256 KiB broken JSON refused without parse in `parseProject` and export | match |
| 77–78, post-parse 64 KiB clip-less / 256 KiB clips caps | `bakeRecipesForExport` via `parseRecipeFile` | W1-R1 test: clip-less >64 KiB rejected in export | match |
| 80, H4 in closure, warning when unused, stored file unchanged (Law 10) | `src/project/read/project-recipes.ts`; `tools/maker/store.ts` `movePrefix`; `tools/maker/sketchbook.ts` `listProjectRecipes` | W1-R1 test: unused warns, used is hard, Sketchbook skips, `movePrefix` keeps oversized text byte-identical | match |
| 86, `Clip` optional `hitStop` and `offsets` | `src/runtime/render/types.ts` | typecheck + runtime test | match |
| 89, existing `frameAt` and `clipMs` unchanged | `src/runtime/render/frames.ts` (only `badClipHitStop` / `badClipOffsets` added) | green 1847/0 | match |
| 91, `hitStop` absent = `DEFAULT_CLIP_HIT_STOP` (`"freeze"`); invalid including `null` warns `clipHitStopInvalid` (`clip "<name>" bad hitStop`) once per clip, stored value unchanged | `src/art/recipe-clips.ts` `clipHitStop`; `src/runtime/render/frames.ts` `badClipHitStop`; `src/runtime/scene/world-scene.ts` `note` | runtime test + probe (`null`, `"pause"`, `123`); two `link.scene(world)` calls warn once; stored values unchanged | match |
| 92, `offsets` absent = `CLIP_OFFSET_DEFAULT` per step; exact safe-int pairs matching `frames.length`; shorter/longer/bad/`null` invalid whole (never padded or trimmed), warns `clipOffsetsInvalid` (`clip "<name>" bad offsets`) once per clip | `src/art/recipe-clips.ts` `clipOffsets`; `src/runtime/render/frames.ts` `badClipOffsets`; `src/runtime/scene/world-scene.ts` `note` | runtime test + probe (shorter, longer, float, unsafe int, `null`); whole array falls back to `[0, 0]`; warns once | match |
| 93, tileset clips kept and ignored silently; mirrored fallback negates x at runtime only; absence stays byte-identical to r51 | `world-scene.ts` tileset guard; `clipStepOffset` `flipX`; `tools/play-stage/art.ts` `clipsOf` | runtime test + probe (tileset on layer and tileset with `tileProps` both 0 notices; `flipX` negates x and keeps `+0`; plain clip omits both keys) | match |
| 108–115, action clip `loop: false`, `hitStop: "step"`, per-frame `ms`, `offset`, `foot` | `synthetic-action-clips.json` baked by `bakeRecipeClips` | `slash` exports `frames: [1, 2, 1]`, `ms: [90, 120, 110]`, `loop: false`, `hitStop: "step"`, `offsets: [[-7, 0], [-3, -1], [-6, 0]]` | match |
| 155, connecting Maker storage loaders, Sketchbook and export to W1-R1 | `store.ts`, `project-files.ts`, `project-recipes.ts`, `bake-recipes.ts` | W1-R1 test | match |

## Answers to EA's questions

### 1. Are phone rows needed?

**No.** Phone rows are not needed.

- **No per-frame work in `world-scene.ts`:** `note()` is only invoked inside `if (!reuse)` (when `world.assets`, `world.layers`, `world.style` or `reduce` changes, never on steady-state rAF frames) and immediately returns if `seen.has(asset)` (`WeakSet<SceneAsset>`). Neither the new warning checks, nor clip lookups, nor any new allocation runs per frame in the rAF path.
- **Load-time only in `tools/play-stage/art.ts`:** `clipsOf` runs when loading an `AssetMeta` into a `SceneAsset`. Clips without `hitStop` or `offsets` produce the exact same object shape as r51.
- **One clock and one rAF:** unchanged (`src/runtime/host/raf-driver.ts:196`). No new timer, clock or frame loop was added.
- **A2-1k proof holds:** the demo-map digest is byte-identical (`c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`, 4 objects), `b2s` solo passed with 37 ok, check 11 at 0 resizes at 390 and 360, and check 17 at 0 px off at 390 and 384.

### 2. Does H4 for an oversized recipe fit the existing six hard errors?

**Yes.** It fits H4 directly, does not alter H4's meaning, and does not add a seventh hard error.

- Hard errors H1–H6 are defined in `docs/maker/data/project-format.md` §13 (lines 1798–1804).
- **H4** ("The art can't be produced") has included `recipeOverBudget` for an `art-recipe` in a selected stage's closure since r45 (CN-032), with unused recipes emitting a warning. r52 (CN-043, `project-format.md` lines 1802 and 1882; CN-043 line 80) explicitly lists `file exceeds 64 KiB` and `file exceeds 256 KiB` under that same existing `recipeOverBudget` / H4 outcome. There are still six hard errors (H1–H6).

## Proposed EA rulings checked

- **W1-R7:** Matches CN-043 §3.1 and Law 10. `readTree` checks Blob `.size` before reading and actual byte length after; `readRecipeStream` stops after 262,144 bytes and cancels the reader; `parseProject` maps oversized text or sentinel to `RECIPE_OVER_BUDGET_FAIL` before `JSON.parse`; `readProjectRecipes` emits H4 when used and warning when unused; `movePrefix` renames `recipes/` untouched.
- **W1-R8:** Sanctioned by CN-043 line 61 (`RECIPE_ATLAS_CACHE_MAX = 32` and `BAKE_BUDGET = 32 * 1024 * 1024` in `src/runtime/render/world-motion.ts:8`). Both limits are enforced and tested (LRU eviction on entry count and byte cap; a single atlas larger than `maxBytes` is not cached). Cloning on hit (`cloneAtlas`) mirrors `createRecipeCache`'s `cloneBaked` and does not affect mobile frame performance because `createRecipeAtlasCache` is a load/bake/preview/export cache in `src/art/`, not called per frame.
- **W1-R9:** Matches CN-043 line 93. Because `SceneAsset` has no `kind` field, treating an asset with `tileProps !== undefined` or referenced by `world.layers` as a tileset keeps tileset clip keys silent. Note: an unreferenced tileset with no `tileProps` would not match that heuristic, though it has no layer playback.

## Kit, base, size and tree

| Check | Result |
| --- | --- |
| origin/main | `99b3ccd5de75beecd9f7b4624be6ade609df0bae`, still origin/main. Full history, not shallow |
| Guide | `a51f28cc453ab9f4ae32f00280c4fc7b3122799633cccc6a6c1b4bbfcd0e33e1`, 682 lines, matches. Embedded diff is byte-identical |
| Paste | `a03d2ef22de1d2e73bd5cc668982639e33f703ede70b1d7d32a6f67498543d1d`, matches |
| Diff | `b9d878687dfa9371ef5a18b06d4440122b84123e75293c3af49df37f62856867`, 610 lines, matches |
| Kit SUMS | `5c7863fdecb376ceeebcd09cab10b54ec8f5118717042cf5f3ce1c9b79210ada`, sha256sum -c OK. Dir 755, files 444, no symlinks |
| Docs SUMS & tick | SUMS `edb82539…`, tick `2edcefaa…`, sha256sum -c OK. `git apply --check` on `99b3ccd5` passes; closes the W-1 row (`- [x] **W-1** (Part 1 W-1a merged PR #257 44da265a; Part 2 W-1b merged, FLOOR 1847)`) |
| Trial tree | Applying the reference diff on `99b3ccd5` writes `61c085782c5c89db6bd6865668d5d255dd2942bd`, matches. All 17/17 blobs match the guide Files table |
| Size | `step-size` raw 385 (+368 −17). G7 excludes `tests/fixtures/w-1b/synthetic-action-clips.json` (1 line). Counted size **384**, passes the 400 cap (16 lines left) |
| FLOOR | 1843 to 1847 |
| Pins | 7/7 unchanged: `body.ts` `4977e22c`, `core-types.ts` `04c152c4`, b2s `SHA256SUMS` `879c838a`, `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `check-law.sh` `31fad1cf`, `package-lock.json` `85b42f99` |
| kit-presend | PASS |
| box-paths | PASS on both folders |

## Gates

| Gate | Result |
| --- | --- |
| green | exit 0. 1847 pass, 0 fail. `check:floor` OK (1847/1847) |
| focused | 41/41 pass (W-1b, W-1a, RE1c1 cache/doc, RE1c2 project-recipe, recipe-parity, world-scene, RE1d) |
| root tsc, tools tsc, eslint | exit 0 |
| depcruise | exit 0 (434 modules, 1466 dependencies, 0 violations) |
| check-law, check-state | exit 0 |
| check-diff | findings 0 |
| b2s, solo | exit 0. 37 ok, 0 fail, SMOKE PASS. Check 11: 0 resizes at 390 and 360 |
| f4b1 | exit 0. 14 ok, 0 fail, SMOKE PASS |
| Goldens, recipes, demo | Tracked PNGs and data/fixture files unchanged vs `99b3ccd5`. 62 pinned recipes: 0 diffs. Demo map digest `c6fefba2…` (4 objects) unchanged |

## Build law and visual

- **Rule 8:** `check:diff` findings 0; all added lines follow one statement per line and braced `if` rules.
- **Pipes, laws, UI:** UNIT and TILE are the only pipes; no chess trees; Law 10 preserved through Maker store, `movePrefix` and export; Law 12 named constants; Law 13 bounded caps; non-UI step (no UI files or tap targets touched).
- **Visual:** synthetic action-clips atlas is 168×28, all 5 unique frames have `diffPx: 0` against separate bakes. Both visual PNGs (`w-1b-visual-360x800.png` and `w-1b-visual-390x844.png`) were decoded and viewed and match the report.

## Notes

- Counted size is 384, under the 400 hard cap with 16 lines left and above the 350 target.
- In the non-product `w-1b-visual-360x800.png` comparison sheet, the 2× zoomed 168×28 atlas box (336px wide) slightly extends past the card's inner right border; this is only the comparison sheet, not product UI.
- The guide and paste set `TMPDIR` to the system temp directory; not a finding.
