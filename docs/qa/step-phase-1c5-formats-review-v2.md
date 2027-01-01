# Phase 1c.5 Neon and People format set v2 — rework review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Round:** the single rework round. Previous review: step-phase-1c5-formats-review.md.
- **Base:** `8d89ed077072625b9465a6b1d01bf1a68590c337` (project-format r51). Fresh anonymous clone, checked out at that commit.
- **Later main:** `origin/main` is `b5ea5de2cfed930ffbfadc670dde2b7161bb3b9f` (docs(maker): P-1 kit guide and QA kit review v2). That commit adds only `docs/maker/steps/step-p-1.md` and `docs/qa/step-p-1-kit-review-v2.md`. Both `project-format.r52.patch` and `prototype.patch` pass `git apply --check` on `8d89ed07` and on `b5ea5de2`.
- **Method:** package checks, doc comparison with main, and a trial of `prototype.patch` on `8d89ed07`, following verification.md. The prototype is evidence only.

## Verdict

- **Docs: NOT APPROVED**

The four v1 must-fixes are fixed, and the prototype rerun matches the claimed results. One must-fix remains: the new AssetMeta clip keys `hitStop` and `offsets` have no EA ruling.

## Package

| File | Lines | sha256 | Mode |
|---|---:|---|---|
| n-1-ramps-decision-v2/N-1-ramps-decision.md | 54 | e4b32c3296ef47619e98696037e0e7034a0277969619ccc9d827a3b1ba5d2a7d | 444 |
| cn-041-motion-scroll-flicker-v2/CN-041-motion-scroll-flicker.md | 96 | c4756b452048ddbcc209e5e4c292f08fa97fe43343b1af843766a4bdc179e63b | 444 |
| cn-041-motion-scroll-flicker-v2/project-format.r52.patch | 83 | dff9b043d6c31ab307314edadfa6388dadc4462eabd5a01034e3c800928bb274 | 444 |
| cn-041-motion-scroll-flicker-v2/prototype.patch | 442 | 6a1551d24c196a09794b82e92f6460cb29831507b41179028a878bfdeb7dea8e | 444 |
| cn-041-motion-scroll-flicker-v2/verification.md | 63 | 18efdee8a078f0fc921501ad0f23d872fe70fe17c7bd577e136db76870073998 | 444 |
| cn-041-motion-scroll-flicker-v2/verify-bakes.mts | 105 | 4e9eb60548baa50057a8223194eed32f5f60fd8f1da5bddede04a52d83820c08 | 444 |
| cn-042-stage-weather-rain-v2/CN-042-stage-weather-rain.md | 88 | 71655f71c50586581cbb34c2b840028f45d62309f43ebfc1fa26054143a3d9f9 | 444 |
| cn-043-recipe-frame-clips-v2/CN-043-recipe-frame-clips.md | 132 | 7807274a5235c2f0b41675d2dce60f7e927878213f3d86d7a476fa9ea0f33c92 | 444 |
| cn-044-vary-materials-v2/CN-044-vary-materials.md | 80 | cc724c9366579aa55db216bdd7d41d011e9fe1c6a942ff37a2f3e9099a103814 | 444 |

SHA256SUMS, all mode 444, all `sha256sum -c` OK:

- n-1-ramps-decision-v2: 452ca15dcf7d9691d8e291d02abb976a7db1d6ae8e05d1ccf1be78f07ff8f94e
- cn-041-motion-scroll-flicker-v2: afffdf4c2f7e680d164a729628f26901f7dbd3c1ec56c9d19a4cd613c9280c8f
- cn-042-stage-weather-rain-v2: d8a459100803546253e3b9381a4ada06d8653a0fd09731a0f741edebed741caa
- cn-043-recipe-frame-clips-v2: 9e403bd83e21ffdce04fd6c658d02cd11d70bbf6ace1275c5058deef88b77dc7
- cn-044-vary-materials-v2: d4620061657c87d342ed4824144602d4ac01ebcb37428fc1e46f7f50b7766e3c

The v1 folders are unchanged and still verify. No box paths in the v1 or v2 folders.

## Must-fix

### M1 — AssetMeta `clips[].hitStop` and `clips[].offsets` are new stored scope with no EA ruling

CN-043 v2 lines 5, 83–92 and r52 §6.2 add two optional keys on exported AssetMeta clips:

- `clips[].hitStop?: "freeze" | "step"`, absent = `DEFAULT_CLIP_HIT_STOP` = `"freeze"`
- `clips[].offsets?: [int, int][]`, absent = `[0, 0]` per clip step (`RECIPE_CLIP_DEFAULTS.offset`)

This is new stored format on AssetMeta, not only recipe `clips`. CN-043 cites PPL-R8, PPL-R10, PPL-R12, AN-R2, AN-R3 and W1-R1. W1-R1 is the file-cap ruling: 256 KiB only when `clips` is present, otherwise 64 KiB. None of those rulings is cited as covering the AssetMeta extension, and no separate EA ruling for it is in the share docs. The four ruling ids N1-R1, N3-R1, W1-R1 and P2-R1 are the ones confirmed in EA's chat; the AssetMeta extension was not among them.

The design itself is otherwise careful, and is recorded below so the ruling can be about this text. It still needs an EA ruling before the set can be sent.

## v1 must-fixes

### 1. N-1 lock wording — fixed

Memo line 5: structure and indices only are locked: ramp names, step counts, index order 38–44, and the strict luma rule. All stop hex colours for the seven new ramps are proposed, pending UX sign-off. Line 27 and line 52 say the same. r52 §6.10.1 says only the structure is locked, and that the stop hex colours are proposed, pending UX sign-off.

Indices agree. On base `8d89ed07`, both palette files and `RECIPE_V2_RAMPS` have 38 ramps, `chimney` at 37. In the prototype, all three have 45 ramps in the same order: 37 `chimney`, 38 `neon_cyan`, 39 `neon_magenta`, 40 `neon_amber`, 41 `neon_lime`, 42 `asphalt_night`, 43 `indigo_robe`, 44 `teal`. The prototype colours match the proposed stops, and the step counts match the memo: 5, 5, 5, 5, 6, 5, 2.

### 2. Cache constants — fixed

CN-041 line 51, CN-042 line 68 and CN-043 line 60 now say `BAKE_BUDGET = 32 * 1024 * 1024` and `PLANS_MAX = 1024`, citing `src/runtime/render/world-motion.ts:8`. That matches main.

Spot-check of other quoted lines on `8d89ed07`, all matching:

- `RECIPE_V2_RAMPS` at grammar line 6; `DOC_KEYS` at line 10; `MAX_DIM`, `MAX_OPS`, `MAX_BYTES`, `MAX_SLOTS` at line 5
- `PALETTE` at `src/art/palette.ts:19`
- `readRecipeDoc` at `src/project/read/recipe.ts:107`; `RECIPE_MAX_FILE_BYTES` at line 12; v1 size check at line 145
- `MOTION_CAP = 64` at `motion.ts:9`; notice codes at line 8; `pickMotion` at line 10; `bakeMotion` starts at line 26; `reduceMotion` returns 0 at line 48; `hash % loop` at line 57
- `scrollFrames` at `bakes.ts:24`
- `readStage` spans `stage.ts:91-118`
- `readTree` at `tools/maker/store.ts:19`; the store read is `tools/effect-designer/store.ts:13`
- `mulberry32` at `recipe-vary.ts:10`; `varyDraw` at line 21
- omitted seed becomes 0 at `recipe-bake.ts:58`; `deriveVaryShift` at line 88
- `resolveV2Mats` at `recipe-v2-ops.ts:137`
- `vary` starts at grammar line 300

### 3. §13 — fixed

r52 adds 9 rows, lines 1877–1885 of the applied file:

1. CN-041 `motionInvalid` extended cases
2. CN-041 `motionTooLarge` extended cases
3. CN-042 `weatherInvalid`
4. CN-043 `recipeInvalid` clip reasons
5. CN-043 `recipeOverBudget` clip and file-size reasons
6. CN-043 `clipHitStopInvalid`
7. CN-043 `clipOffsetsInvalid`
8. CN-044 `recipeInvalid` vary.materials reasons
9. CN-044 `recipeOverBudget` vary.materials reasons

Hard errors remain H1–H6. The H4 row notes that the new clip, file-size and vary.materials reasons are the existing `recipeInvalid` / `recipeOverBudget` codes, H4 only in a selected stage's closure. Every warning code named in the four CNs is in §13: `motionInvalid`, `motionTooLarge`, `weatherInvalid`, `recipeInvalid`, `recipeOverBudget`, `clipHitStopInvalid`, `clipOffsetsInvalid`.

### 4. AssetMeta extension — design notes, ruling missing

- **Law 12:** defaults are named. `DEFAULT_CLIP_HIT_STOP = "freeze"` and `RECIPE_CLIP_DEFAULTS.offset = [0, 0]`.
- **Validation:** a present `hitStop` other than `"freeze"` or `"step"`, including `null`, warns `clipHitStopInvalid` and reads as `"freeze"`. A non-array, wrong length, bad entry or `null` `offsets` warns `clipOffsetsInvalid`, and the whole array reads as absent. Stored values are never rewritten.
- **Absence:** when both keys are absent, the AssetMeta clip loads, saves, exports and plays byte-identically to r51, and readers, savers and exporters do not insert the defaults.
- **Law 10:** invalid values are kept and warned.
- **Authored source:** the recipe `clips` stay the only authored source. The exported keys are a derived copy, because Export does not ship `recipes/`. Per-frame `foot` is folded into `offsets`.
- **Ruling:** none covers this extension. See M1.

## Prototype rerun

Applied `prototype.patch` on `8d89ed07`. It changes palette files, recipe grammar, recipe reader, vary, bake, four palette tests, and adds `tests/art/dsk15-prototype.test.ts`. It does not change runtime motion or stage reading. verification.md says the prototype is not a product change, and that CN-041 pixel work and CN-042 weather rendering remain builder work. The CNs assign implementation to N-1, N-3, N-4b, W-1, W-2, W-2b and P-2. No doc in this set says the prototype ships outside a builder slice.

| Check | Result |
|---|---|
| goldens | 128/128 byte-identical; before and after sha256 `2c355b067e4f5cd8b4b8748b4e9f272538da4798905f45962932add1653c180a` |
| recipes | 31/31 byte-identical, each with base bake and four rolled variants; sha256 `96b7b12c0c93ed8689eeaf311b2679c24826e50070953240f974464ae3fcf970` |
| targeted palette, prototype and motion tests | 30/30 pass, including the seed-0 byte-identical test and the ramp-index test |
| full `npm test` | 1809/1809 pass, 0 failed, 0 skipped, 0 cancelled |
| `npm run typecheck` | exit 0 |
| `npm run typecheck:tools` | exit 0 |
| `npm run deps` | no dependency violations |
| `npm run check:law` | OK |
| 7 pins | unchanged: body.ts `4977e22c`, core-types.ts blob `04c152c4` (sha256 prefix `897d51db`), f3c-b2s SHA256SUMS `879c838a`, .dependency-cruiser.cjs `6fa4688e`, package.json `6c78dd73`, check-law.sh `31fad1cf`, package-lock.json `85b42f99` |

The seed-0 test asserts that `deriveVaryMaterials(doc, 0)` returns the authored `doc.materials`, and that seed 0 and an omitted seed bake byte-identical pixels to the authored doc, in `bakeRecipe` and `bakeRecipeInspect`. A nonzero seed bakes the swapped ramp, and the stored doc is unchanged.

Docs tests: the documentation-related tests in the full suite passed as part of 1809/1809. A separate group of docs-named test files passed 18/18 on the r52 tree. No suite in the repo reports itself as "docs tests 23/23", so that exact count was not reproduced as a named group.

## Clock, caps, reduceMotion

- Flicker and rain are specified on the shared clock `tMs`, with no per-sprite or per-layer timers. The prototype adds no `requestAnimationFrame`, `setTimeout` or `setInterval`, and does not touch `src/runtime`.
- `reduceMotion` holds flicker "on", and locks rain layers to frame 0.
- Law 13: the prototype checks raw size before `JSON.parse` in `parseRecipeFile`, against `RECIPE_MAX_CLIP_BYTES = 262144`. After parsing, only a v2 document with its own top-level `clips` key uses 256 KiB; otherwise the cap is 64 KiB. Both failures are `recipeOverBudget`. Maker loaders are still W-1 work, as CN-043 says.
