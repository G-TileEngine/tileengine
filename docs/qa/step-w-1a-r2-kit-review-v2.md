# Step W-1a r2 v2 Kit Review — Art-recipe v2 clips, pre-parse caps and idle/walk atlas bake

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Kit:** w-1a r2 v2, the one rework round after review 6a072058
- **Branch named by the paste:** step/w-1a-r2-chatA
- **Kit base:** 644bf4afc8309a6ef96088be4b3ac88c51da5165
- **Expected trial tree:** 9412b119417b21bb5e6e8721fdf70e8d01386573

## Verdict

**OK.** The remaining must-fix from review 6a072058 is fixed. Every exported clip now emits `loop: clip.loop ?? RECIPE_CLIP_DEFAULTS.loop`. An absent `loop` gives `true`, and an explicit `false` stays `false`. The new test asserts both. No must-fix remains.

## 1. Loop fix

`src/art/recipe-clips.ts` line 94 emits `loop: (cl["loop"] as boolean | undefined) ?? RECIPE_CLIP_DEFAULTS.loop`. `RECIPE_CLIP_DEFAULTS.loop` is `true`. The old conditional spread, which omitted `loop` when it was absent, is gone.

Repro, from `tests/fixtures/w-1a/synthetic-clips.json`:

1. Delete `clips.idle.loop` and `clips.walk_down.loop`, then call `bakeRecipeClips`. Both exported clips have `loop: true`: `{"name":"idle","frames":[0],"fps":4,"loop":true}` and `{"name":"walk_down","frames":[1,2],"ms":[150,150],"loop":true,"offsets":[[-6,0],[-5,-1]]}`.
2. Set both clips to `loop: false` and bake again. Exported loops are `[false, false]`.
3. Set both to `loop: true`. Exported loops are `[true, true]`.
4. Set `idle.loop` to `"yes"`. `readRecipeDoc` rejects it.

The new test, lines 41–46, deletes `loop` on every clip, bakes, then sets `loop: false` and bakes again. It asserts `[[true, true], [false, false]]`. That covers the absent default and the explicit false.

## 2. Diff from r2 v1

The product diff from r2 v1 to r2 v2 has only these changes. All are explained.

| Change | Why |
| --- | --- |
| `recipe-clips` blob `f4e24c4` to `f8b9d66`; file 110 lines to 108 | Loop fix and one removed comment |
| Removed `/** Row-major shelf pack sorted by frame height descending, tie-breaking by first appearance order. */` | Size. The comment restates CN-043 line 83 and is not behaviour |
| `const loop = typeof cl["loop"] === "boolean" ? cl["loop"] : undefined;` removed, and the spread replaced by `loop: (cl["loop"] as boolean | undefined) ?? RECIPE_CLIP_DEFAULTS.loop` | The must-fix |
| Test blob `8858749` to `d658ff7`; test 169 lines to 173 | New loop test, minus two redundant asserts |
| Added the six-line loop test at lines 41–46 | Asserts absent loop is true and explicit false is false |
| Removed `assert.equal(sep !== undefined && sep.ok, true);` | Redundant, see section 3 |
| Removed `assert.equal(kr.ok, true);` | Redundant, see section 3 |

Guide changes outside the embedded diff: the header now says r2 v2 and 390 counted (400 − 10 fixture lines, G7), and the Files table blobs for `recipe-clips.ts` and the test match the new files. The paste changes only the round label and the guide integrity line, now 565 lines and `7ab9bfb3…`. The guide grew from 563 to 565 lines, which is the net +2 lines in the embedded diff. Nothing else changed. The visual PNGs and the visual report are byte-identical to r2 v1.

## 3. Removed asserts

- `assert.equal(sep !== undefined && sep.ok, true)` sat just before `if (sep === undefined || !sep.ok) { throw new Error("separate bake failed"); }`. A missing or failed separate bake still throws, and the pixel compare still uses `sep.baked`. The assert added no check.
- `assert.equal(kr.ok, true)` sat just before `assert.deepEqual(kr.ok ? kr.atlas.clips[1] : {}, { name: "walk_down", frames: [1, 2], ms: [150, 150], loop: true })`. If the bake fails, the left side is `{}`, which does not equal the expected clip, so the deepEqual fails. The assert added no check.

Neither removed assert covered a CN-043 row. The foot-chain case still asserts the kept clip, and the separate-bake pixel compare is still there. Loop coverage is stronger than in r2 v1.

## 4. Emit defaults, CN-043 lines 85–110

Rechecked on this tree. Product code other than the loop line is unchanged from r2 v1.

| Item | CN-043 | Result |
| --- | --- | --- |
| fps default 8 | Line 89: emit `clip.fps ?? RECIPE_CLIP_DEFAULTS.fps` when neither the clip nor any frame sets `ms` | match. Absent idle fps emits `fps: 8`. Walk with no ms and no fps emits `fps: 8` |
| ms fallback chain | Line 89: `frame.ms`, then numeric `clip.ms` or `clip.ms[min(j, length - 1)]`, otherwise `Math.max(1, Math.round(1000 / fps))` | match. Frame ms 90 with fps 10 gives `[90, 100]`. Numeric clip ms 80 gives `[80, 80]`. Array `[70]` clamps to `[70, 70]`. One frame ms 40 with fps 5 and no clip ms gives `[200, 40]` |
| absent hitStop omitted | Lines 90 and 109: emit hitStop only when set | match. Fixture clips have no `hitStop`. Setting `idle.hitStop` to `"step"` copies `"step"` |
| foot and offset fallbacks | Line 90: `C = clip.foot ?? doc.foot ?? [Math.floor(w / 2), h - 1]`, `F = frame.foot ?? C`, offset `O + (A - F)` | match. Clip foot `[10, 20]` with frame feet removed gives `[[2, 6], [3, 5]]`. No doc foot moves the anchor to `[12, 27]` and the walk offsets to `[[-6, 1], [-5, 0]]` |
| offsets omitted when all default | Lines 90 and 115 | match. Removing walk feet and offsets omits `offsets`. Clearing every frame offset and foot omits `offsets` on both clips |

## CN-043 table

Scope is the format, caps, idle/walk resolution, size, foot, ms, offset, params, ops, atlas and derived AssetMeta export, including omit rules. Loader wiring, runtime playback and the atlas LRU are W-1b.

| CN-043 line | Code location | Test | Result |
| --- | --- | --- | --- |
| 5, no core-types change | pins unchanged | pin compare | match |
| 13, clips absent stays byte-identical | no change to clip-less bake | Law 10 rows | match |
| 14, v1 `clips` stays unknown key | v1 reader | prior probe | match |
| 18, optional top-level `clips` | grammar `DOC_KEYS` | parity cases | match |
| 24, frame `ops` optional, absent bakes root ops | grammar; bake | frames with no ops | match |
| 25, frame `params` optional overrides | grammar; bake | focused test | match |
| 26, frame `ms` int >= 1 | grammar | prior probe | match |
| 27, frame `offset` | grammar | parity bad offset | match |
| 28, frame `foot` | grammar | fixture walk feet | match |
| 32, clip `size` 1..256 | grammar | prior probe | match |
| 33, clip `foot` | grammar; bake lines 68–70 | focused test | match |
| 34, fps finite > 0, default 8 | grammar; bake line 94 | absent fps emits fps 8 | match |
| 35, clip ms scalar or int array | grammar | focused test | match |
| 36, loop default true | bake line 94 | test lines 41–46 | match |
| 37, hitStop freeze or step | grammar | parity bad hitStop | match |
| 38, frames non-empty | grammar | prior probe | match |
| 43–45, named defaults | grammar lines 7–9 | fps and loop defaults emitted | match |
| 46, clip name regex | grammar | parity bad clip name | match |
| 49, per-clip size, root ops required | bake | fixture idle 24×28 and walk 36×28 | match |
| 50, parametric frames omit ops | bake | focused test | match |
| 51, dedup by RGBA + (w, h, foot) | bake | focused test | match |
| 56, at most 16 clips | grammar | focused test | match |
| 57, at most 64 frames | grammar | focused test | match |
| 58, 64 KiB / 256 KiB caps | grammar | cap tests | match |
| 59, MAX_DIM 256 and MAX_OPS 256 | grammar | prior probe | match |
| 60, atlas side 1024 | `packShelf` | focused test | match |
| 61, atlas LRU cap | constant declared, unused; cache is W-1b | none | match for W-1a, no cache added |
| 71, constants defined once and re-exported | grammar; recipe.ts re-export | compile | match |
| 75–76, raw 256 KiB before parse | `parseRecipeFile` | focused test | match |
| 77, post-parse compact stringify | grammar; v1 reader | padded clip-less file accepted | match |
| 77, clips present means own top-level v2 key | grammar | nested name does not raise the cap | match |
| 78, exact cap passes | compact and raw checks use `>` | prior probe | match |
| 80, stored file unchanged | readers do not write | Law 10 test | match |
| 83, one shelf-packed atlas, height desc, first appearance, 0 padding | `packShelf` | focused test | match |
| 84–86, derived frames and clips shape | `BakedAtlas` | fixture bake | match for frames and clips. `kind` and `layout` are not on the bake result; file export is later |
| 89, timing: fps or ms, not both; frame ms wins; array clamp; fps default | bake lines 56–60, 89 and 94 | focused test and probes above | match |
| 89, loop emitted as default when absent | bake line 94 | test lines 41–46 | match |
| 90, anchor is root foot or default | bake line 48 | fixture anchor `[12, 26]`; no root foot gives `[12, 27]` | match |
| 90, `C = clip.foot ?? doc.foot ?? default`, `F = frame.foot ?? C` | bake lines 68–70 | clip foot and removed feet probes | match |
| 90, offset = O + (A − F) | bake line 87 | fixture offsets `[[-6, 0], [-5, -1]]` | match |
| 90, omit offsets when every step is `[0, 0]` | bake lines 92 and 94 | focused test | match |
| 90, emit hitStop only when set | bake lines 93–94 | absent omitted; `"step"` copied | match |
| 91–93, AssetMeta warning playback | W-1b | out of scope | not in this kit |
| 94, export PNG and AssetMeta file | export wiring W-1b | out of scope | not in this kit |
| 108, loop includes default when absent | bake line 94 | test lines 41–46 | match |
| 109, hitStop omitted when absent | bake line 94 | fixture clips have no hitStop | match |
| 115, all-zero offsets omitted | bake line 94 | focused test | match |
| 120, fps ignored when ms present | bake line 94 | probe | match |
| 122, AN-R1 markers refused as unknown keys | unknown key rule | none specific | match by unknown-key rejection |
| 130, clips not object | grammar | prior probe | match |
| 131–145, validator reasons | grammar checkClips and size checks | focused tests and probes | match |
| 155, loader connection | W-1b | out of scope | not in this kit |

Every in-scope row matches.

## 5. Size

step-size reports 400 changed lines (+393 −7) against 644bf4af. G7 excludes test fixtures: `synthetic-clips.json` 1, `synthetic-noclips.json` 1, and recipe-parity `cases.json` +7 −1 = 8. Excluded total 10. Counted size is 400 − 10 = 390. The cap is 400 counted lines, so 390 passes, with 10 counted lines left. The guide header says "Part 1 r2 v2 ships at 390 counted (400 − 10 fixture lines, G7)".

## 6. Kit, base and tree

| Check | Result |
| --- | --- |
| origin/main | 644bf4afc8309a6ef96088be4b3ac88c51da5165, still origin/main. Full history, not shallow |
| Guide | 7ab9bfb3fe52a79d7c762247f0a74443790899cea00862fe67693fbbc71d325b, 565 lines, matches. Embedded diff is byte-identical |
| Paste | bff724276fde108873513b78d0d41ee72ef17eda0414e92d2a9c6c1eee2f2f94, matches |
| Diff | 0a0653d42e7f12ab72516561a812258313b98614b58d4ffa8991ac2eef298ae5, 489 lines, matches |
| Kit SUMS | 1d71c086daa2fe9fa0954f3c4a4fbbb72927f6ba94c8a30bd5911ddfd86d8ef4, sha256sum -c OK. Directory mode 755, files mode 444, no symlinks |
| Docs | wording e3e3bb207e5ef280834f81bbbc549dcc8de3f998e4d987138860831ca72c6c4d, tick 438d123ffa3453f13391359ad0548fb06f93ebfe68a5f42c9f958b8716616d58, docs SUMS 5a5d1c3f44cf465015c64320708fdb2dfe9f345801eb66514f3a6e080c98425e, unchanged |
| Trial tree | Applying the reference diff on 644bf4af writes 9412b119417b21bb5e6e8721fdf70e8d01386573, matches |
| Apply order | git apply --check passes for the reference diff on a fresh base tree, then the wording patch, then the tick |
| FLOOR | 1839 to 1843 |
| Pins | 7/7 unchanged: body.ts 4977e22c, core-types 04c152c4, b2s SHA256SUMS 879c838a, depcruise 6fa4688e, package.json 6c78dd73, check-law 31fad1cf, lock 85b42f99 |
| kit-presend | PASS |
| box-paths | PASS on both folders. Raw grep on the visual report finds 0 hits |

## 7. Gates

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
| Goldens and recipes | Tracked PNGs and data files unchanged versus 644bf4af |

## 8. Rule 8, scope and visual

The changed lines are one statement each. The new test line `const noLoop = clipsDoc(), nl = ...` is one declaration. Rule 8 holds. check:diff findings 0.

No W-1b runtime wiring, no loader wiring, and no atlas LRU. `RECIPE_ATLAS_CACHE_MAX` is declared and unused.

The visual report still shows diffPx 0 for all three frames. The screenshots and report are byte-identical to r2 v1.

## Notes

- The guide and paste set TMPDIR to the system temp directory. That is not a finding.
- Counted size 390 is under the 400 counted cap by 10. It is above the 350 target, which the guide already states.
