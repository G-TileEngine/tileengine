# Step W-1a r1 Kit Review v2 — Art-recipe v2 clips, pre-parse caps and idle/walk atlas bake

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Kit:** w-1a v2
- **Branch named by the paste:** step/w-1a-r1-chatA
- **Kit base:** 644bf4afc8309a6ef96088be4b3ac88c51da5165
- **Expected trial tree:** 2cbde6c8e33fcd71692241104d1c37547d632970

## Verdict

**NOT APPROVED.** This is the one rework round. The four v1 must-fixes are fixed, and the gates pass. Two CN-043 mismatches remain: a clip `ms` array whose length differs from the frame count is rejected, and a clip that overrides `size` without a clip or frame foot drops the root foot.

Correction to the v1 review: v1 counted size 335 was under the 350 target, not over it.

## Must-fix

1. **Clip `ms` arrays of a different length are rejected.** CN-043 line 35 types clip `ms` as a number or a number array. CN-043 line 89 resolves an array with `clip.ms[min(j, clip.ms.length - 1)]`, so a shorter or longer array is valid and is clamped. AssetMeta `ms[]` likewise pads a short array and cuts a long one. The validator requires `cms.length === frames.length`.
   Repro: start from `tests/fixtures/w-1a/synthetic-clips.json`. `walk_down` has two frames. Set `clips.walk_down.ms = [150]`. `readRecipeDoc` returns `recipeInvalid`, `clip "walk_down" bad clip`. Set `clips.walk_down.ms = [150, 150, 150]`. Same rejection. An equal array `[150, 150]` is accepted. The shipped test checks only the equal-length array. It does not assert the wrong-length rejection, and that rejection is itself contrary to CN-043.

2. **Amended W1-R4 drops the root foot when clip size is overridden.** CN-043 line 90: `C = clip.foot ?? doc.foot ?? [Math.floor(w / 2), h - 1]`, and `F = frame.foot ?? C`. The root foot is used when neither the frame nor the clip sets a foot. The amended W1-R4 says the foot is omitted when `clip.size` overrides size without a clip or frame foot, so `bakeRecipe` computes the default foot for that size. The bake follows W1-R4, not CN-043.
   Repro: start from the synthetic clips fixture. Root foot is `[12, 26]`. `walk_down` overrides size to 36×28 and its frames set foot `[18, 26]`. Delete those frame feet, and do not set a clip foot. Bake. The walk offsets become `[[-6, -1], [-5, -2]]`, which is anchor `[12, 26]` minus the default foot `[18, 27]`. CN-043 keeps root foot `[12, 26]`, so those offsets would be `[0, 0]` and `offsets` would be omitted. Clip foot alone is applied: with frame feet removed and `walk_down.foot = [10, 20]`, offsets are `[[2, 6], [3, 5]]`. Frame foot still wins over clip foot.

## v1 must-fixes

1. **Fields: fixed, except the two CN mismatches above.** `CLIP_KEYS` is size, foot, fps, ms, loop, hitStop, frames. `CLIP_FRAME_KEYS` is ops, params, ms, offset, foot. CN-043 `RecipeClipFrame` lists only ops, params, ms, offset and foot. Frame size is not a CN-043 frame key, so dropping it is correct. A frame `size` is rejected as `clip "idle" frame[0] bad frame`.
   v1 repros now pass: clip `foot` is accepted by `readRecipeDoc` and `validateArtRecipe`; absent frame `ops` is accepted and the idle crop matches the root bake, channel diffs 0; frame `params = {}` is accepted; clip `ms = [150, 150]` is accepted.
   Frame params accept declared keys only. An undeclared `nope` is rejected. On `stone-lantern@2`, a frame `params: { tint: 1 }` matches the root bake with tint 1, and an empty frame params object matches the root default bake.
   Foot precedence frame > clip > root holds when size is not the override case in must-fix 2.

2. **Cap: fixed.** `parseRecipeFile` keeps only the raw 256 KiB pre-parse check, then calls `readRecipeDoc`. `readRecipeDoc` and the shared grammar measure compact `JSON.stringify(doc)`. The 70837-byte padded clip-less file is accepted. A clip-less document whose compact form is 76125 bytes is rejected with `file exceeds 64 KiB`. Raw input over 256 KiB is rejected before parse with `file exceeds 256 KiB`.

3. **Law 10: fixed as a test of stored text.** The test reads, bakes and saves pretty-printed `data/recipes/moss-crate@1.json` and the clips fixture, writes the stored text back, and checks the parsed doc is unchanged. `hitStop: "bogus"` and unknown clip key `extra: 1` are rejected and the pretty stored text is written back unchanged.

4. **box-paths: fixed.** box-paths passes on both folders. The raw grep on `w-1a-visual-report.json` finds 0 hits. Screenshot paths in the report are file names only.

5. **Guide header: says 383.** That is the step-size total, before G7 fixture exclusions.

## W1-R6

W1-R6 is EA's proposed ruling, not the CEO's: the repo has no recipe re-serialiser, and `commitWrites` writes the untouched text, so a save writes the stored text back.

**The reading holds.** `commitWrites` in `tools/maker/store.ts` writes each `Write.text` as given. `planSave` in `src/editor/project/save.ts` re-serialises only paths matching `maps/`, `stages/`, `units/` and `setups/`, plus `project.json`. A changed `recipes/` path returns the next or stored text unchanged. `starterRecipes` copies starter recipe text. No recipe save path re-serialises a recipe document.

**The test simulates that save.** It uses `writeFileSync` to write the text it just read. It does not call `commitWrites` or `planSave`. That is enough to show the reader and bake do not change the stored text, but it does not exercise the product save path.

## Rule 8

New lines are the same allowed form: braceless `if (…) return …;` or `if (…) continue;`, or braced bodies on later lines. BUILD_GUIDE.md line 125 allows a braceless `if (…) return …;` on one line. check:diff findings are 0. No new Rule 8 breach.

## 1. Kit, base and tree

| Check | Result |
| --- | --- |
| origin/main | 644bf4afc8309a6ef96088be4b3ac88c51da5165, still origin/main |
| Guide | 634497de2b52ba4f5cf33605918fa925feb79125ebdc175e4d51f5d614741415, 548 lines, matches. Embedded diff is byte-identical to the reference diff |
| Paste | ad0acb547d7b9308329b15d05932e584405855a5d2d6fe24f6f1329a9284f61d, matches |
| Diff | 6fe54ea05114dd32d7a2d22717cb8c3bc17873274e5db2e468c2a4eed5ac166b, 472 lines, matches |
| Kit SUMS | 100a9a2d06503d74d8bbe4de70840143f65bb4a69708a32ca36ad573fed97f56, sha256sum -c OK. Directory mode 755, files mode 444 |
| Docs SUMS | 5a5d1c3f44cf465015c64320708fdb2dfe9f345801eb66514f3a6e080c98425e, matches |
| Wording patch | e3e3bb207e5ef280834f81bbbc549dcc8de3f998e4d987138860831ca72c6c4d, unchanged |
| Tick | 438d123ffa3453f13391359ad0548fb06f93ebfe68a5f42c9f958b8716616d58, unchanged |
| Trial tree | Applying the reference diff on 644bf4af writes 2cbde6c8e33fcd71692241104d1c37547d632970, matches |
| Apply order | git apply --check passes for the reference diff, then the wording patch, then the tick |
| Size | step-size reports 383 (+376 −7). G7 excludes test fixtures: synthetic-clips.json 1, synthetic-noclips.json 1, recipe-parity cases.json +7 −1 = 8. Counted size is 383 − 10 = 373. Under the 400 cap and over the 350 target, which is a note only |
| FLOOR | 1839 to 1843 |
| Pins | 7/7 unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| kit-presend | PASS |
| box-paths | PASS on the kit and docs folders |

## 2. Gates

| Gate | Result |
| --- | --- |
| green | exit 0. 1843 tests, 1843 pass, 0 fail. floor 1843 |
| focused | exit 0. 6 tests, 6 pass |
| root tsc | exit 0 |
| tools tsc | exit 0 |
| eslint | exit 0 |
| depcruise | exit 0. 434 modules, 1462 dependencies |
| check-law | exit 0 |
| check-state | exit 0 |
| check-diff | findings 0 |
| b2s, solo | exit 0. 37 ok, 0 FAIL, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, 0 FAIL, SMOKE PASS |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects. A2-1k holds, so no phone rows |
| Goldens and recipes | Tracked PNGs and data/fixtures files are unchanged versus 644bf4af. The 62 recipe rows pass in the Law 10 test |

## 3. Scope and visual

No W-1b leak: no action-clip runtime wiring, no Maker or Export loader wiring, and no atlas LRU. `RECIPE_ATLAS_CACHE_MAX` remains a declared unused constant, not a cache. No new clock or requestAnimationFrame.

The synthetic idle plus walk_down fixture still bakes a 96×28 atlas. Decoded crops match the separately baked frames, diffPx 0. The 390×844 and 360×800 screenshots show the same comparison. No touch UI is involved.

## Notes

- The guide and paste still set TMPDIR to the system temp directory. That is not a finding.
- Counted size 373 is over the 350 target and under the 400 cap.
