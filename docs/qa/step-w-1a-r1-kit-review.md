# Step W-1a r1 Kit Review — Art-recipe v2 clips, pre-parse caps and idle/walk atlas bake

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Kit:** w-1a
- **Branch named by the paste:** step/w-1a-r1-chatA
- **Kit base:** 644bf4afc8309a6ef96088be4b3ac88c51da5165
- **Expected trial tree:** 8563eafee7cf70dc05ff48ff142841ff945fa04d

## Verdict

**NEEDS REWORK.** The kit applies on origin/main 644bf4af and writes trial tree 8563eafe. The idle and walk atlas bake, the gates, the smokes and the pins pass. Four must-fixes remain: the shared validator rejects CN-043 fields that the format allows, parseRecipeFile applies the 64 KiB clip-less cap to raw bytes instead of compact JSON, the Law 10 test does not read, bake and save an old recipe, and box-paths fails on the visual report.

## Must-fix

1. **CN-043 clip fields are rejected.** `CLIP_KEYS` is size, fps, ms, loop, hitStop and frames. `CLIP_FRAME_KEYS` is size, foot, ms, offset and ops. CN-043 also allows clip `foot`, optional frame `ops` (absent means bake the root ops), optional frame `params`, and clip `ms` as a number or a per-frame int array. Each of those valid documents is refused.
   Repro: on the trial tree, start from `tests/fixtures/w-1a/synthetic-clips.json`. Add `clips.idle.foot = [10, 20]` and call `readRecipeDoc`. Result: `recipeInvalid`, `clip "idle" bad clip`. Delete `clips.idle.frames[0].ops`. Result: `clip "idle" frame[0] bad frame`. Set `clips.idle.frames[0].params = {}`. Result: `clip "idle" frame[0] bad frame`. Set `clips.walk_down.ms = [150, 150]`. Result: `clip "walk_down" bad clip`. Done means asks for shared CN-043 clips validation, and the guide says no schema fields beyond CN-043, not that CN-043 fields may be dropped.

2. **The clip-less 64 KiB check in parseRecipeFile uses raw bytes.** CN-043 section 3.1 step 4 says the post-parse check measures UTF-8 bytes of compact `JSON.stringify(doc)`, so whitespace in an existing formatted file does not newly invalidate it. `parseRecipeFile` rejects a clip-less document when the raw input is over 65536 bytes, before `readRecipeDoc` measures the compact form. `readRecipeDoc` itself uses compact stringify and accepts the same document.
   Repro: take `tests/fixtures/w-1a/synthetic-noclips.json` (compact 837 bytes) and append spaces until the raw text is 70837 bytes. `parseRecipeFile` returns `recipeOverBudget`, `file exceeds 64 KiB`. `readRecipeDoc` on the parsed object returns ok. The shipped cap test uses this raw padding and expects the rejection, so the test locks in the CN violation.

3. **The Law 10 test does not prove an old stored recipe is preserved.** Done means, Law 10: a test reads, bakes and saves an old recipe and a recipe using recipe frame clips; the reader never rewrites stored data, and unknown or invalid stored values are preserved as stored. The W-1a test writes the compact clips fixture, parses it, bakes it, saves `JSON.stringify(parsed.doc)` plus a newline, and compares that with the fixture bytes. It then rejects an invalid hitStop and checks the in-memory object is unchanged. The 62 rows in `tests/fixtures/p-2/existing-recipes.sha256` compare bake, lint and Roll 4 output only. No old recipe is read, baked and saved, and unknown stored values are not asserted.
   Repro: read `tests/art/w-1a-recipe-clips.test.ts` lines 90–120. Separately, `data/recipes/moss-crate@1.json` parses, but it is pretty-printed (15 newlines), so a stringify save is not the stored text. The test never opens that file for a read/bake/save.

4. **box-paths fails on the kit.** `tools/checks/box-paths.ts` on the kit and docs folders reports FAIL (2). Both hits are absolute screenshot paths in `w-1a-visual-report.json`, lines 30 and 91. kit-presend passes. The docs folder alone passes box-paths.

## Rule 8

**The single-line guard returns comply.**

BUILD_GUIDE.md line 125: "Rule 8: one statement per line. No second statement, chained for/if header, braced body on a header's line or one-line braced arrow body; only an innermost for (…) one; or a braceless if (…) return …; / if (…) continue; may share a line. An edited line may not gain a statement."

`scripts/check-diff.ts` states the same scope: Rule 8 applies to .ts in src/, tools/, scripts/ and tests/ outside tests/fixtures/, and a braceless if is allowed only when the rest is `return` or `continue;`. `docs/qa/handback-checklist.md` does not restate Rule 8.

The added validator lines are braceless `if (…) return bad(…)`, `return over(…)`, `return fail(…)` or `return pre`. That is the allowed form. The same pattern is already on main in `src/types/art-recipe-v2-grammar.ts` line 36: `if (typeof m !== "string" || m.length === 0) return bad(`op[${i}] bad material`);`. check:diff findings 0 agrees, but the rule text and the existing main line are the proof.

## 1. Kit, base and tree

| Check | Result |
| --- | --- |
| origin/main | 644bf4afc8309a6ef96088be4b3ac88c51da5165, "docs(qa): P-2 r1 post-merge PASS and checklist tick" |
| Guide | eca7b945757eee410627bb83328d4edaf4ea8440c52a7086306e2c8e1569a72c, 509 lines, matches. The embedded diff is byte-identical to the reference diff |
| Paste | 434850cf88630f1b27706fa19ae490d784998821bc3245fbab2538250bbf5da1, matches |
| Diff | 6eff3cfa490eea5a7e299e25d2187936e9ecd5e5621e3a7349de0509c39f6a3a, 434 lines, matches |
| Kit SUMS | 8a18aae8e4cda8dbb8e65c80bb488e24e8b47a0a57b40fccf558f0844ef1fb1e, sha256sum -c OK. Directory mode 755, files mode 444 |
| Docs SUMS | 5a5d1c3f44cf465015c64320708fdb2dfe9f345801eb66514f3a6e080c98425e, sha256sum -c OK |
| Wording patch | e3e3bb207e5ef280834f81bbbc549dcc8de3f998e4d987138860831ca72c6c4d, matches |
| Tick | 438d123ffa3453f13391359ad0548fb06f93ebfe68a5f42c9f958b8716616d58, matches. After the wording patch it marks Part 1 W-1a merged and leaves Part 2 W-1b open. The W-1 checkbox stays unchecked |
| Trial tree | Applying the reference diff on 644bf4af writes 8563eafee7cf70dc05ff48ff142841ff945fa04d, matches |
| Apply order | git apply --check passes for the reference diff on 644bf4af, then the wording patch, then the tick |
| Size | scripts/step-size.sh reports 345 changed lines (+338 −7). G7 excludes test fixtures. The excluded lines are tests/fixtures/w-1a/synthetic-clips.json (1), tests/fixtures/w-1a/synthetic-noclips.json (1), and tests/fixtures/recipe-parity/cases.json (+7 −1, 8 lines). 345 − 10 = 335 counted lines. Each exclusion is a test fixture, so it is legitimate. 335 is under the 400 cap and over the 350 target |
| Guide size text | The guide header says Part 1 ships at 325 counted lines. The measured counted size is 335 |
| FLOOR | 1839 to 1843 |
| Pins | 7/7 unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| kit-presend | PASS |
| box-paths | FAIL (2) on the kit visual report. Docs folder PASS |

## 2. Gates

| Gate | Result |
| --- | --- |
| green | exit 0. 1843 tests, 1843 pass, 0 fail. check:floor OK, floor 1843 |
| focused W-1a and parity | exit 0. 6 tests, 6 pass |
| root tsc | exit 0 |
| tools tsc | exit 0 |
| eslint | exit 0 |
| depcruise | exit 0. 434 modules, 1462 dependencies |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0 |
| b2s, solo | exit 0. 37 ok, 0 FAIL, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, 0 FAIL, SMOKE PASS |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects. No play-stage or render file changed. A2-1k holds, so no phone rows |
| Goldens and recipes | All tracked PNGs and data/fixtures files are unchanged versus 644bf4af. The 62 tile-32/48 recipe rows pass inside the focused Law 10 test |

## 3. Split, CN-043 and rulings

Plan line 60 says Part 1 covers the clip format and baking idle and walk clips, and Part 2 covers action clips and caching. W-1b must land before W-2 (W1-R5).

No W-1b runtime leak: no action-clip playback, no hitStop or offsets runtime wiring, no RECIPE_ATLAS_CACHE_MAX LRU, and no Maker or Export loader wiring. `RECIPE_ATLAS_CACHE_MAX = 32` is declared on the grammar constant line and is unused. That constant is not a cache. Law 13: the bake uses a per-call buckets Map for dedup and does not retain an atlas cache.

W1-R1: the pre-parse check refuses input over 262144 bytes. Exact 262144 passes the pre-parse check, and 262145 fails with `file exceeds 256 KiB`. After parse, exact 65536 passes for both fixtures. 65537 fails for the clip-less fixture with `file exceeds 64 KiB` and passes for the clips fixture. 262144 passes for the clips fixture. The shipped test checks over-limit padding, not the exact equal boundaries. The raw-byte post-parse check is must-fix 2.

W1-R2/R2a: `src/runtime/render/draw-list.ts` line 75 contains `foot.x - mark.x + (st.ox ?? 0), foot.y - mark.y + (st.oy ?? 0)`. The citation matches. The synthetic walk offsets are [[-6, 0], [-5, -1]], which is authored offset plus (root foot [12, 26] minus frame foot [18, 26]).

W1-R3: clips are walked in sorted name order. Reversing the clip key order produced the same atlas bytes and the same clip order, idle then walk_down. packShelf accepts one 1024×1024 box and refuses a 1025-wide box. Two 512-wide boxes stay on one shelf at width 1024. Two 513-wide boxes wrap to height 20. The 1024 cap is enforced. Height-descending order with a first-appearance tie is covered by the pack test.

W1-R4: each frame copies the root without clips. Size is frame, then clip, then root. When size is overridden and the frame foot is unset, the root foot is deleted so the bake uses the default foot for that size. Clip foot cannot be tested because the validator rejects it.

## 4. Visual check

The synthetic idle plus walk_down fixture bakes a 96×28 atlas: idle_0 at x 0, 24×28; walk_down_0 at x 24, 36×28; walk_down_1 at x 60, 36×28. Decoded crops match the separately baked frames, diffPx 0 for all three. The decoded atlas shows the idle figure, then the two walk poses, with no overlap.

The kit screenshots are 390×844 and 360×800. Both show the 3× atlas and each atlas frame beside its separate bake, labelled diffPx=0. Reported boxes: atlas 288×84, which is 96×28 at 3×; idle frames 72×84; walk frames 108×84. The page is a decoded-pixel check, not touch UI, so the 44 px tap rule does not apply. No button is present.

## 5. Build law

No new clock, timer or requestAnimationFrame. UNIT and TILE stay the only pipes. Law 12 named defaults are used for clip fps, loop and offset. No copied chess tree. Scope stays in the W-1a files, apart from the unused cache-cap constant noted above.

## Notes

- Fixture hashes match Done means: synthetic-clips.json aa2b4d2a6ed61a132bbc41ee453957f5266dd786541b2eab25caa598a42cb13d, synthetic-noclips.json 8e6228eaf7b270643a56922f8be2f611f9386fc1fe4a781a36170d6817bf54cf.
- The guide labels W1-R3, W1-R4 and W1-R5 as proposed. They are EA rulings quoted for this review, not CEO rulings.
- The guide sets TMPDIR to the system temp directory. That is not a finding.
