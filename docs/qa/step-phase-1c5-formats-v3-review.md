# Phase 1c.5 Neon and People format set v3 — review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Round:** new first review of v3. Previous reviews: step-phase-1c5-formats-review.md and step-phase-1c5-formats-review-v2.md.
- **Base:** `origin/main` `b5ea5de2cfed930ffbfadc670dde2b7161bb3b9f` (docs(maker): P-1 kit guide and QA kit review v2). Fresh anonymous clone, checked out at that commit. `8d89ed07..b5ea5de2` adds only `docs/maker/steps/step-p-1.md` and `docs/qa/step-p-1-kit-review-v2.md`.
- **Method:** package checks, v2-to-v3 comparison, EA ruling W1-R2 conditions, and a rerun of `prototype.patch` and `project-format.r52.patch` on `b5ea5de2`, following verification.md. The prototype is evidence only.

## Verdict

- **Docs: OK TO SEND**

The v2 must-fix is closed by EA ruling W1-R2. All six conditions hold. The earlier v1 and v2 fixes still hold. The prototype rerun matches verification.md. One citation drift is recorded below. It is not a must-fix.

## Package

| File | Lines | sha256 | Mode |
|---|---:|---|---|
| n-1-ramps-decision-v3/N-1-ramps-decision.md | 54 | 6292cefade5c5da7f7ebdca9c16cce93472a1900b08f323c85d3b92917cfbd97 | 444 |
| cn-041-motion-scroll-flicker-v3/CN-041-motion-scroll-flicker.md | 96 | 62c32698f4daf5ee95b2299a743e40dcb851e6cf271b6692156e7c4998b000cd | 444 |
| cn-041-motion-scroll-flicker-v3/project-format.r52.patch | 83 | 0184d20e8b5d249f90b04ea6906f144270281d2258dfd6a31b727e364976a8f0 | 444 |
| cn-041-motion-scroll-flicker-v3/prototype.patch | 832 | 9f439086ab20fc8a92fa7b7ded5fc17e23ed6fe25cd35b6891f3f1aeb57121e9 | 444 |
| cn-041-motion-scroll-flicker-v3/verification.md | 81 | 523c2a7e5e89ac0e3ae893729bd41d25742a67dd86d1f1e51833102be6ec3169 | 444 |
| cn-041-motion-scroll-flicker-v3/verify-bakes.mts | 105 | 4e9eb60548baa50057a8223194eed32f5f60fd8f1da5bddede04a52d83820c08 | 444 |
| cn-042-stage-weather-rain-v3/CN-042-stage-weather-rain.md | 88 | 555918958390fbc39af4b68204ddba151e566f3b80b550c4b5a6514a6e70416d | 444 |
| cn-043-recipe-frame-clips-v3/CN-043-recipe-frame-clips.md | 163 | 27879c66de3a0f5b81744004f0bf8ec87c21b2fd72a61c03e34484a3334c77ac | 444 |
| cn-044-vary-materials-v3/CN-044-vary-materials.md | 80 | a25c7cc987e60b5345c06ecc3b1dc777ac338af2be2b7a40a01fca1d19058474 | 444 |

SHA256SUMS, all mode 444, all `sha256sum -c` OK:

- n-1-ramps-decision-v3: 910e600ce9ec1ff996e88b1dcef7e70a51cb81be5f3a5b9cb1416d7c58c11d78
- cn-041-motion-scroll-flicker-v3: 7830c794bf94ce7745d44dcc5113624ead99ac641fbc1aa9013e4df12866abae
- cn-042-stage-weather-rain-v3: a72fee71e8a769a3141abf22c6a3e53ff21fd96e18a37c8e9bb486ef3ddc5340
- cn-043-recipe-frame-clips-v3: 84ca563ad50684f1906549ca487c0a464b0697a2ac0461d7bfeef3e25f65850d
- cn-044-vary-materials-v3: 0ff5086513851101d23c0b79b18e778aa433dd18038a6650ac57ff2e871dfc22

The v1 folders (`n-1-ramps-decision`, `cn-041-motion-scroll-flicker`, `cn-042-stage-weather-rain`, `cn-043-recipe-frame-clips`, `cn-044-vary-materials`) and the v2 folders are unchanged and still verify. Their files are mode 444. No box paths in the v1, v2 or v3 folders. `verify-bakes.mts` is byte-identical to v2.

## v2 to v3 changes

Every change is listed. Each one is explained by W1-R2 or by pointing the set at the v3 folder.

- **N-1 memo:** only the verification folder pointer, `cn-041-motion-scroll-flicker-v2/` to `cn-041-motion-scroll-flicker-v3/`.
- **CN-041:** only that same verification folder pointer.
- **CN-042:** the r52 patch folder pointer and the verification folder pointer, both v2 to v3.
- **CN-044:** the r52 patch folder pointer and the verification folder pointer, both v2 to v3.
- **CN-043:**
  - Header adds EA rulings `AN-R1`, `W1-R1` and `W1-R2`.
  - Folder pointer v2 to v3.
  - Frame `offset` default comment changes from `[0, 0]` to `CLIP_OFFSET_DEFAULT`.
  - Named defaults now cite `DEFAULT_CLIP_HIT_STOP = "freeze"` at `phase-1c4-slice-plan.md:363` (AN-R2) and the checklist, and add `CLIP_OFFSET_DEFAULT = [0, 0]`. `RECIPE_CLIP_DEFAULTS.offset` now uses that constant.
  - §3 records W1-R2 option (a): the two AssetMeta clip keys are approved inside this CN and §6.2, with no separate CN, and are derived, not authored.
  - The foot-into-offsets formula is written as exported offset = authored offset + (asset anchor − frame foot), with the draw-list sign and the equal playback positions.
  - Asset `offsets` absent default is now the named `CLIP_OFFSET_DEFAULT`. A length mismatch makes the whole array invalid, with no pad or trim.
  - New §3.2 table of every clip field's export status, and the note that AN-R1 markers land with W-2b.
  - §5 adds the export prototype and the four clip tests.
  - §6 adds the W1-R2 ruling, and names **W1-R2a** for the export formula. See citation drift.
- **r52 patch:** the revision-log index hash changes. The r52 log now says the exported AssetMeta keys are derived and approved by W1-R2, option (a), with no separate CN. §6.2 `clips[].hitStop` and `clips[].offsets` cite W1-R2, name the defaults, state Law 10, and the offsets row adds the export formula, citing W1-R2a, plus the AN-R1 / W-2b note. §6.10.1 records that the recipe stays the only authored source and that the AN-R1 markers land with W-2b. §13 `clipHitStopInvalid` and `clipOffsetsInvalid` now say the stored value stays unchanged, playback uses the named default, and a short or long `offsets` array is wholly invalid and never padded or trimmed.
- **prototype.patch:** adds `DEFAULT_CLIP_HIT_STOP` and `CLIP_OFFSET_DEFAULT` at the top of `src/types/art-recipe-v2-grammar.ts`, which shifts later hunk line numbers by 2. Adds optional `hitStop` and `offsets` on the render `Clip` type, and makes the play-stage reader keep those keys only when present. Adds `tools/export/recipe-clips.ts`, `tools/export/clip-export.ts` and `tests/art/dsk15-clips-v3.test.ts`. Tightens types in `tests/art/dsk15-prototype.test.ts` (`any` removed) without changing what that test checks.
- **verification.md:** title v2 to v3; bundle folder v3; targeted command adds the clip test file; targeted 34/34 and full suite 1813/1813; adds `npm run lint`; adds the CN-043 exported-clips section; notes that `b5ea5de2` adds only the two unrelated documents and that both patches pass `git apply --check` there.

No unexplained change.

## EA ruling W1-R2

W1-R2 approves AssetMeta `clips[].hitStop` and `clips[].offsets` inside CN-043 and r52 §6.2, with no separate CN.

1. **Derived, never authored. Holds.** CN-043 §3 and r52 §6.2 say the recipe is the only source, Export writes the two keys from the recipe, and an editor changes the recipe and exports again. The prototype exporter copies `hitStop` only when the recipe clip sets it, and builds `offsets` from the recipe frame offset and feet.
2. **Named defaults, one place. Holds.** `DEFAULT_CLIP_HIT_STOP = "freeze"` is the AN-R2 default at `docs/maker/phase-1c4-slice-plan.md:363`. In the prototype it is defined once, at `src/types/art-recipe-v2-grammar.ts:1`. `CLIP_OFFSET_DEFAULT = [0, 0]` is defined once, at line 2. Export playback imports both. `RECIPE_CLIP_DEFAULTS` is a doc constant and is not a second definition in code.
3. **Foot-into-offsets formula and pixel parity. Holds.** CN-043 §3 and r52 §6.2 define exported offset = authored offset + (asset anchor − frame foot). `src/runtime/render/draw-list.ts:75` draws at `foot.x - mark.x` and `foot.y - mark.y`, so the renderer subtracts the anchor. Recipe playback draws at `placement - F + O`. Exported playback draws at `placement - A + (O + (A - F))`, which equals `placement - F + O`.

   Hand check, placement `[100, 80]`, asset anchor `A = [8, 15]`:

   - slash step 1: frame foot `[6, 12]`, authored offset `[3, -2]`. Exported offset `[3, -2] + ([8, 15] - [6, 12]) = [5, 1]`. Recipe position `[100, 80] - [6, 12] + [3, -2] = [97, 66]`. Exported position `[100, 80] - [8, 15] + [5, 1] = [97, 66]`.
   - slash step 3: frame foot `[10, 13]`, no authored offset. Exported offset `[0, 0] + ([8, 15] - [10, 13]) = [-2, 2]`. Both positions `[90, 67]`.
   - walk_right step 0: clip foot `[10, 13]`, canvas 20x14. Exported offset `[-2, 2]`. Both positions `[90, 67]`.
   - walk_right step 1: frame foot `[12, 11]`, authored offset `[-4, 1]`. Exported offset `[-4, 1] + ([8, 15] - [12, 11]) = [-8, 5]`. Recipe position `[100, 80] - [12, 11] + [-4, 1] = [84, 70]`. Exported position `[92, 65] + [-8, 5] = [84, 70]`.

   The test asserts those exported offsets, `[[0, 0], [5, 1], [0, 0], [-2, 2]]` and `[[-2, 2], [-8, 5]]`. It then compares the opaque pixels of each step, colour and drawn position, between recipe playback and exported playback, for slash (per-frame feet) and for the second clip walk_right (different clip foot and canvas). It is a drawn-pixel comparison, not only a coordinate comparison. The reversed sign `O + (F - A)` would not match these positions.

4. **Law 10. Holds.** Invalid `hitStop`, including `null`, stays stored and playback uses `DEFAULT_CLIP_HIT_STOP`. Invalid `offsets`, including a shorter or longer array and `null`, makes the whole array invalid, with no pad or trim, stays stored, and playback uses `CLIP_OFFSET_DEFAULT` for every step. §13 rows for `clipHitStopInvalid` and `clipOffsetsInvalid` say the same. The prototype reader does not rewrite the clip. The invalid-value test covers empty, short, long, bad entry, `null` and a non-array, and checks the file bytes are unchanged.
5. **Export status of every clip field. Holds.** CN-043 §3.2 lists the clip name, `size`, clip `foot`, `fps`, `ms`, `loop`, `hitStop`, `frames`, and frame `ops`, `params`, `ms`, `offset` and `foot`. AN-R1 impact/commit markers and AN-R1 pre-impact and post-impact cue markers are recorded as not yet in AssetMeta, landing with W-2b. r52 §6.2 and §6.10.1 record the same.
6. **Old AssetMeta byte-identical. Holds.** When both keys are absent, readers do not insert them. The old-AssetMeta test reads the demo project, finds clips without the keys, and checks the stored JSON and file bytes are unchanged. The play-stage reader keeps the keys only when present. Goldens and recipes are byte-identical.

## Citation drift: W1-R2a

`W1-R2a` is cited in CN-043 v3 lines 90 and 161, and in the r52 §6.2 `clips[].offsets` row. A search of the share docs finds it only in those two v3 files. It is not in the repo docs, and it is not part of the W1-R2 ruling text used for this review.

The claim attached to it is the export formula: exported offset = authored offset + (asset anchor − frame foot). That formula is W1-R2 condition 3, and the docs and prototype implement it with the draw-list sign. The extra label does not add scope or change the formula.

**Not a must-fix.** It is citation drift: a sub-ruling name with no source. It can be relabelled as part of W1-R2 when the docs are next edited. It does not block sending.

## Earlier fixes, still holding

- **N-1 lock scope.** The memo still locks structure and indices only. Stop hex colours of the seven ramps remain proposed, pending UX sign-off. r52 §6.10.1 says the same.
- **Cache constants.** CN-041, CN-042 and CN-043 still say `BAKE_BUDGET = 32 * 1024 * 1024` and `PLANS_MAX = 1024`. `src/runtime/render/world-motion.ts:8` matches.
- **§13.** The r52 rows are still present, including `motionInvalid`, `motionTooLarge`, `weatherInvalid`, `clipHitStopInvalid`, `clipOffsetsInvalid`, and the CN-043 and CN-044 `recipeInvalid` and `recipeOverBudget` reasons. Hard errors remain H1–H6.
- **Indices 38–44.** N-1 and r52 agree: 0-based, `chimney` at 37, new ramps 38–44. In the prototype both palette files have 45 ramps in that order: 37 `chimney`, 38 `neon_cyan`, 39 `neon_magenta`, 40 `neon_amber`, 41 `neon_lime`, 42 `asphalt_night`, 43 `indigo_robe`, 44 `teal`.

## Prototype rerun on b5ea5de2

Both patches pass `git apply --check` and apply. `project-format.r52.patch` changes only `docs/maker/data/project-format.md`.

| Check | Result |
|---|---|
| goldens | 128/128 byte-identical; sha256 `2c355b067e4f5cd8b4b8748b4e9f272538da4798905f45962932add1653c180a` |
| recipes | 31/31 byte-identical; sha256 `96b7b12c0c93ed8689eeaf311b2679c24826e50070953240f974464ae3fcf970` |
| targeted tests | 34/34 pass, including the four CN-043 clip tests |
| clip tests alone | 4/4 pass |
| full `npm test` | 1813/1813 pass, 0 failed, 0 skipped, 0 cancelled |
| `npm run typecheck` | exit 0 |
| `npm run typecheck:tools` | exit 0 |
| `npm run deps` | no dependency violations |
| `npm run check:law` | OK |
| `npm run lint` | exit 0, 0 errors, 0 warnings |
| old AssetMeta | byte-identical in the clip test |
| 7 pins | unchanged: body.ts `4977e22c`, core-types.ts blob `04c152c4` (sha256 prefix `897d51db`), f3c-b2s SHA256SUMS `879c838a`, .dependency-cruiser.cjs `6fa4688e`, package.json `6c78dd73`, check-law.sh `31fad1cf`, package-lock.json `85b42f99` |

## Clock, Law 13, evidence only

- One clock. The prototype diff adds no `requestAnimationFrame`, `setTimeout` or `setInterval`. Flicker and rain stay specified on the shared clock.
- Law 13. `parseRecipeFile` calls `checkRecipeInput` before `JSON.parse`. Input over `RECIPE_MAX_CLIP_BYTES` is refused before parsing. After parsing, a v2 document with its own `clips` key may use 256 KiB; otherwise the cap is 64 KiB.
- Evidence only. verification.md says the prototype is not a product change, and that CN-041 pixel work and CN-042 weather rendering remain builder work. The new export files are a prototype of the mapping and placement. The full atlas baker remains W-1.

## Issues

- Citation drift, not a must-fix: `W1-R2a` is unsourced. The formula it names is the W1-R2 formula and is correct.
- No must-fix.
