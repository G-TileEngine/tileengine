# Step W-1a r2 Kit Review — Art-recipe v2 clips, pre-parse caps and idle/walk atlas bake

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Kit:** w-1a r2
- **Branch named by the paste:** step/w-1a-r2-chatA
- **Kit base:** 644bf4afc8309a6ef96088be4b3ac88c51da5165
- **Expected trial tree:** 9b56ff31b2c4ca5cebf22e0bfd1c2365368900a4

## Verdict

**NEEDS REWORK.** The two r1 v2 CN-043 mismatches are fixed: unequal non-empty clip `ms` arrays are accepted and clamped, and a clip size override keeps the root foot. One CN-043 mismatch remains. When `loop` is absent, the derived clip omits `loop` instead of emitting the default `true`.

## Must-fix

1. **Absent `loop` is not emitted as the default.** CN-043 line 89: "`loop` is emitted as `clip.loop ?? RECIPE_CLIP_DEFAULTS.loop`." `RECIPE_CLIP_DEFAULTS.loop` is `true`. CN-043 line 108 says the exported `clips[].loop` includes the default when absent. `src/art/recipe-clips.ts` line 95 sets `loop` only when the clip stores a boolean, and line 96 spreads `loop` only when it is defined. An absent `loop` is therefore omitted.
   Repro: start from `tests/fixtures/w-1a/synthetic-clips.json`. Delete `clips.idle.loop` and `clips.walk_down.loop`, then call `bakeRecipeClips`. Result clips are `{"name":"idle","frames":[0],"fps":4}` and `{"name":"walk_down","frames":[1,2],"ms":[150,150],"offsets":[[-6,0],[-5,-1]]}`. Neither has `loop: true`. The fixture stores `loop: true`, so the shipped tests do not catch this. `loop: false` is emitted as `false`, which is correct.

## CN-043 table

Scope is the format, caps, idle/walk resolution, size, foot, ms, offset, params, ops, atlas and derived AssetMeta export, including omit rules. Loader wiring in section 3.1 step 1, runtime playback, and the atlas LRU are W-1b.

| CN-043 line | Code location | Test | Result |
| --- | --- | --- | --- |
| 5, no core-types change | pins unchanged | pin compare | match |
| 13, clips absent stays byte-identical | no change to clip-less bake | Law 10 62 rows | match |
| 14, v1 `clips` stays unknown key | v1 reader | probe: v1 with clips returns `unknown key` | match |
| 18, optional top-level `clips` | grammar `DOC_KEYS` line 17 | parity cases | match |
| 24, frame `ops` optional, absent bakes root ops | grammar lines 412–414; bake lines 63–65 | test line 62 uses frames with no ops | match |
| 25, frame `params` optional overrides | grammar lines 406–410; bake line 73 | test lines 60–62 | match |
| 26, frame `ms` int >= 1 | grammar line 404 | probe: frame ms 0 rejected `bad ms` | match |
| 27, frame `offset` | grammar line 405 | parity bad offset | match |
| 28, frame `foot` | grammar line 403 | fixture walk feet | match |
| 32, clip `size` 1..256 | grammar lines 384–388 | probe: size 0 `bad size`, size 257 `size exceeds 256` | match |
| 33, clip `foot` | grammar line 390; bake lines 69–72 | test line 61 and offsets `[[2, 6], [2, 6]]` | match |
| 34, fps finite > 0, default 8 | grammar line 391; bake line 96 | probe: absent fps emits fps 8 | match |
| 35, clip ms scalar or int array | grammar line 397 | test lines 72–81 | match |
| 36, loop default true | bake lines 95–96 | no test for absent loop | mismatch: absent loop omitted |
| 37, hitStop freeze or step | grammar line 393 | parity bad hitStop; probe null rejected | match |
| 38, frames non-empty | grammar line 395 | probe empty frames rejected | match |
| 43–45, named defaults | grammar lines 7–9 | fps default emitted | match, except loop emission |
| 46, clip name regex | grammar line 380 | parity bad clip name | match |
| 49, per-clip size, root ops required | bake lines 66–68 | fixture idle 24×28 and walk 36×28 | match |
| 50, parametric frames omit ops | bake lines 63–65 and 73 | test line 62 | match |
| 51, dedup by RGBA + (w, h, foot) | bake lines 76–82 | test lines 90–94; probe different foot stays separate | match |
| 56, at most 16 clips | grammar line 377 | test lines 113–117 | match |
| 57, at most 64 frames | grammar lines 398–399 | test lines 110–112 | match |
| 58, 64 KiB / 256 KiB caps | grammar line 6 | cap tests | match |
| 59, MAX_DIM 256 and MAX_OPS 256 | grammar lines 386 and 415 | probe size 257 | match |
| 60, atlas side 1024 | `packShelf` | test line 98 | match |
| 61, atlas LRU cap | constant declared, unused; cache is W-1b | none | match for W-1a, no cache added |
| 71, constants defined once and re-exported | grammar line 6; recipe.ts re-export | compile | match |
| 75–76, raw 256 KiB before parse | `parseRecipeFile` lines 151–153 | test lines 102–104 | match |
| 77, post-parse compact stringify | grammar lines 363–365; v1 recipe.ts line 145 | padded 70837-byte clip-less file accepted | match |
| 77, clips present means own top-level v2 key | grammar line 363 | nested name does not raise the cap | match |
| 78, exact cap passes | compact and raw checks use `>` | probe: 65536 and 262144 pass; 262145 rejected | match |
| 80, stored file unchanged | readers do not write | Law 10 test | match |
| 83, one shelf-packed atlas, height desc, first appearance, 0 padding | `packShelf` | test lines 95–98 | match |
| 84–86, derived frames and clips shape | `BakedAtlas` | fixture bake | match for frames and clips. `kind` and `layout` are not on the bake result; file export is later |
| 89, timing: fps or ms, not both; frame ms wins; array clamp; fps default | bake lines 56–60 and 89–96 | test lines 72–77; probe frame ms 90 gives `[90, 150]`; fps plus ms emits ms only | match |
| 89, loop emitted as default when absent | bake lines 95–96 | none | mismatch |
| 90, anchor is root foot or default | bake lines 47–49 | fixture anchor `[12, 26]`; no root foot gives `[12, 27]` | match |
| 90, `C = clip.foot ?? doc.foot ?? default`, `F = frame.foot ?? C` | bake lines 66–72 | feet removed, offset kept: `[[0, 0], [1, -1]]` | match |
| 90, offset = O + (A − F) | bake line 88 | fixture offsets `[[-6, 0], [-5, -1]]` | match |
| 90, omit offsets when every step is `[0, 0]` | bake lines 93 and 96 | test lines 82–89 | match |
| 90, emit hitStop only when set | bake lines 94 and 96 | probe hitStop step is copied; absent hitStop omitted | match |
| 91–93, AssetMeta warning playback | W-1b | out of scope | not in this kit |
| 94, export PNG and AssetMeta file | export wiring W-1b | out of scope | not in this kit |
| 108, loop includes default when absent | bake lines 95–96 | none | mismatch |
| 109, hitStop omitted when absent | bake line 96 | fixture clips have no hitStop | match |
| 115, all-zero offsets omitted | bake line 96 | test line 89 | match |
| 120, fps ignored when ms present | bake line 96 | probe | match |
| 122, AN-R1 markers refused as unknown keys | unknown key rule | none specific | match by unknown-key rejection |
| 130, clips not object | grammar line 375 | probe array rejected | match |
| 131–145, validator reasons | grammar checkClips and size checks | focused tests and probes | match |
| 155, loader connection | W-1b | out of scope | not in this kit |

## Fixes checked

1. **Clip ms: fixed.** Grammar line 397 accepts a scalar int >= 1 or a non-empty array of ints >= 1. `[]` is refused with `clip "walk_down" bad clip`. CN-043 line 35 says per-frame int array, and line 89 indexes `min(j, length - 1)`, which is undefined for an empty array. Refusing `[]` matches that. Bake line 90 uses `clipMsArr[Math.min(j, clipMsArr.length - 1)]`. Tests show `[150]` and `[150, 150, 150]` both resolve to `[150, 150]`.
2. **Foot chain: fixed.** The omit-on-size-override rule is gone. W1-R4 quotes CN-043 line 90. Removing only the walk feet, while frame 2 keeps `offset [1, -1]`, exports `[[0, 0], [1, -1]]`. That is correct: F is root foot `[12, 26]`, A is `[12, 26]`, so the first step is `[0, 0]` and the second is `[1, -1]`. The zero pair stays because not every step is zero. The test that also removes that offset asserts `{name:"walk_down",frames:[1,2],ms:[150,150],loop:true}` with no offsets. That matches the omit rule on line 90 and line 115.
   Law 12: CN-043 names no constant for `[Math.floor(w / 2), h - 1]`. The bake leaves foot unset and uses the existing `bakeRecipe` default at `src/art/recipe-bake.ts` line 67. An inline default is OK here. No new named helper is required.
3. **Law 10 via planSave: note, not a must-fix.** `planSave` re-serialises only `maps/`, `stages/`, `units/` and `setups/`. A `recipes/` path is written as the given text. `commitWrites` writes that text. W1-R6 holds. The test writes the stored text back with `writeFileSync`, which simulates that save.

## r1 v1 fixes still hold

- Fields: `CLIP_KEYS` is size, foot, fps, ms, loop, hitStop, frames. `CLIP_FRAME_KEYS` is ops, params, ms, offset, foot. Clip foot, absent frame ops and frame params are accepted. Frame size is rejected, and CN-043 does not list frame size.
- Caps: `parseRecipeFile` keeps the raw 256 KiB pre-parse check and then calls `readRecipeDoc`. The 70837-byte padded clip-less file is accepted. Raw input over 256 KiB is rejected before parse.
- Law 10 stored text: the test reads, bakes and saves pretty-printed `data/recipes/moss-crate@1.json` and the clips fixture, and keeps `hitStop: "bogus"` and `extra: 1` in the stored text.
- box-paths passes on both folders. The raw grep on the visual report finds 0 hits.

## 1. Kit, base and tree

| Check | Result |
| --- | --- |
| origin/main | 644bf4afc8309a6ef96088be4b3ac88c51da5165, still origin/main |
| Guide | f9c934592349b244b264d0ecaa41a781c9e3a7103bed481b165c93ea58c8630b, 563 lines, matches. Embedded diff is byte-identical |
| Paste | 1e20ec473fdd62557ea66e2e019de2d98d440b075ec0bfb2be33d7af201c19da, matches |
| Diff | 8495d7de942101e86689b64bca9056051c2fee015951bc939dbff6c2e5cae958, 487 lines, matches |
| Kit SUMS | 226075ff8d387fd1f717876e00bb38e8e901a501a386eeb57078362a02eefef3, sha256sum -c OK. Directory mode 755, files mode 444 |
| Docs | wording e3e3bb20, tick 438d123f, docs SUMS 5a5d1c3f, unchanged |
| Round names | Guide and paste name branch `step/w-1a-r2-chatA` and handback `handback/step-w-1a/r2/`. No leftover r1 label |
| Trial tree | Applying the reference diff on 644bf4af writes 9b56ff31b2c4ca5cebf22e0bfd1c2365368900a4, matches |
| Apply order | git apply --check passes for the reference diff, then the wording patch, then the tick |
| Size | step-size reports 398 (+391 −7). G7 excludes fixtures: synthetic-clips.json 1, synthetic-noclips.json 1, recipe-parity cases.json +7 −1 = 8. Counted size is 398 − 10 = 388. Under 400, over 350, a note only |
| FLOOR | 1839 to 1843 |
| Pins | 7/7 unchanged |
| kit-presend | PASS |
| box-paths | PASS |

## 2. Gates

| Gate | Result |
| --- | --- |
| green | exit 0. 1843 pass, 0 fail |
| focused | exit 0. 6/6 |
| root tsc, tools tsc, eslint | exit 0 |
| depcruise | exit 0 |
| check-law, check-state | exit 0 |
| check-diff | findings 0 |
| b2s, solo | exit 0. 37 ok, SMOKE PASS. Check 11: 0 resizes at 390 and 360 |
| f4b1 | exit 0. 14 ok, SMOKE PASS |
| Demo map | digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects. A2-1k holds, no phone rows |
| Goldens and recipes | Tracked PNGs and data/fixtures files unchanged versus 644bf4af. The 62 recipe rows pass |

## 3. Rule 8, scope and visual

New guard lines are braceless `if (…) return …;` or `if (…) continue;`, which Rule 8 allows. check:diff findings 0.

No W-1b runtime wiring, no loader wiring, and no atlas LRU. `RECIPE_ATLAS_CACHE_MAX` is declared and unused.

The synthetic atlas is 96×28. Decoded crops match the separate bakes, diffPx 0. The decoded atlas and both screenshots were viewed. The screenshots are 390×844 and 360×800 and show the same comparison. No touch UI.

## Notes

- The guide says Part 1 r2 ships at 398 counted lines. That is the step-size total. After G7 fixture exclusions the counted size is 388.
- The guide and paste set TMPDIR to the system temp directory. That is not a finding.
