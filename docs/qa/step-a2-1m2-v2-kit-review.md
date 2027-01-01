# Step A2-1m2 Kit Review v2 — doc-level finish.holes

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Kit:** a2-1m2 v2
- **Branch named by the paste:** step/a2-1m2-r1-chatA
- **Kit base:** f010b96c5214789eda0e2f6ac4142667914d4982
- **Expected trial tree:** 4c03a84c833e8277629955edd0ab7493f80d7b96

## Verdict

**OK TO SEND.** No must-fix.

The v2 kit applies on f010b96c and produces trial tree 4c03a84c. Its product diff is byte-identical to the v1 kit diff 9d05b9d1. The binding Done-means test is a real pixel comparison, and moss-crate lifted to v2 and stone-lantern@1 have no enclosed holes. The pelican counts match the plan. The v2 tick applies on f010b96c and again after the product diff, ticks the A2-1m row, adds a separate A2-1m2 row, and leaves the A2-1m1 row untouched. Gates rerun on this trial pass: green 1828/0, FLOOR 1828. The demo-map digest is unchanged, so no phone rows are required.

## Must-fix

None.

## 1. Kit, base and tree

| Check | Result |
| --- | --- |
| origin/main | f010b96c5214789eda0e2f6ac4142667914d4982, "docs(qa): A2-1m1 r1 post-merge PASS and checklist tick". Parent 6ea6d146 |
| 6ea6d146..f010b96c | Docs only: modifies docs/maker/phase-1c4-checklist.md, adding the A2-1m1 row at line 21, and adds docs/qa/step-a2-1m1-r1-post-merge.md |
| Paste | cc80829ec2b6c928f1d104b443319ec1ce6e1c87a285830a21546ecbe3edc5d0, matches |
| Guide | 9ba84d5c3a8cf760ba19c244b09241ca8949d56c3102ebbf36b9082f232de9ed, 419 lines, matches. The embedded diff is byte-identical to the reference diff, 43502 bytes |
| Diff | 9d05b9d18ef93a880d204224af0fb5a7f247853c590c03e0cd9247ac145e5a42. cmp against the v1 kit diff is identical |
| Kit SUMS | 6a13f1b2e53dbd55ee3b319f61554f232b6576058be01caa08a8c1b034054419, all 9 entries OK. Kit files mode 444 |
| Docs SUMS | b69908588ad79c578dc59cfa801c6cb438099c1bd9217a3cafa7f0ac0bcc2f01 |
| Trial tree | 4c03a84c833e8277629955edd0ab7493f80d7b96, matches |
| Size | scripts/step-size.sh: 223 changed lines (+215 −8) against f010b96c |
| FLOOR | 1821 to 1828 |
| Files | src/art/recipe-finish.ts f6136e4f, src/types/art-recipe-v2-grammar.ts 954929a5, tests/FLOOR a4a445d2, tests/art/a2-1m1-edges.test.ts e4b82773, new tests/art/a2-1m2-holes.test.ts 972d15f4, tests/fixtures/recipe-parity/cases.json 82c1bdcd. These match the guide Files table |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Box paths | The raw grep finds only the kit TMPDIR setting, which points at the system temporary directory. Not flagged |
| Symlinks | None in the kit or docs. The trial has only tools/maker/catalogue.json, already on the base |

## 2. Binding QA test

Done means item 1, guide line 44:

> 1. **Binding QA test:** a pixel test that holes `"fill"` and `"open"` give identical pixels wherever no enclosed holes exist, run on at least one recipe with no enclosed holes. The trial runs it on `moss-crate` lifted to v2 and on `stone-lantern@1`, and both pairs are identical.

The test "A2-1m2 binding: holes fill and open give identical pixels wherever no enclosed holes exist" compares RGBA buffers. For moss-crate lifted to v2 and for stone-lantern@1, it asserts fill equals open, and open equals holes absent. It passed in the focused run.

Independent enclosed-hole count, using the same rule as the code: a non-authored pixel that a 4-connected flood from the canvas border, through non-authored pixels, does not reach.

| Recipe | Size | Enclosed holes |
| --- | --- | --- |
| moss-crate lifted to v2 | 19×27 | 0 |
| stone-lantern@1 | 20×28 | 0 |
| pelican-bike | 36×32 | 75 |

Both binding assets truly have no enclosed holes. Independent bakes: moss-crate fill and open are both 5c8bbaec, equal to absent. stone-lantern@1 fill and open are both 9ae5fe89, equal to absent.

## 3. Guide quote

The guide quotes docs/maker/phase-1c4-slice-plan.md line 41, row 13 (A2-1m), and says the quote is word for word. The quoted line equals that plan row on f010b96c. The next sentence names this kit as the A2-1m2 half, holes, under the accepted split.

The checklist A2-1m row is checklist line 20, and its wording is not the plan-row text. The guide names the plan row, not the checklist row, so this is not drift.

## 4. Pelican

Independent bake of tests/fixtures/a2-1m1/pelican-bike.json on the v2 trial, seed 0, tile 32.

| Bake | Cleared | Added | Authored changed | Opaque | Lint |
| --- | --- | --- | --- | --- | --- |
| before | 0 | 0 | 0 | 539 | 100 |
| holes "fill" | 0 | 0 | 0 | 539 | 100 |
| holes "open" | 70 | 0 | 0 | 469 | 100 |
| holes "open" plus outline false on the six thin parts | 94 | 0 | 0 | 445 | 100 |

"fill" is byte-identical to absent, sha256 348e4729. With finish.outline "none", holes absent, "fill" and "open" give identical pixels, including when the thin-part opt-outs are also set.

The kit PNGs match these bakes pixel for pixel at 1x and 8x: before, holes open, and holes open plus opt-out, 0 differing pixels. DSK's share/cn-039-outline-holes images match as well: pelican-before-1x, pelican-holes-open-1x and 8x, and pelican-after-cn039-1x and 8x, 0 differing pixels.

Viewed at 8x and on the compare sheet: the before pelican has filled wheel outlines. Holes "open" turns the wheels into rings and keeps the outer body ring. Holes "open" plus the opt-outs keeps the rings and also removes the outline on the thin frame, handlebars, crank and leg. Authored colours stay.

## 5. Readers and defaults

FINISH_DEFAULTS now includes holes: "fill" (Law 12).

Both readRecipeDoc and validateArtRecipe:

| Input | Result | Stored document |
| --- | --- | --- |
| holes "fill" or "open" | accepted | unchanged |
| holes "Open", "closed", true or null | bad finish holes | unchanged |
| unknown finish key "hole" | bad finish | unchanged |
| bad outline together with bad holes | bad finish | unchanged |
| finish not an object | bad finish | unchanged |

The message bad finish holes is documented on main: CN-039 section 3, CN-039a, and project-format r49 at docs/maker/data/project-format.md line 1441, "Other value → bad finish holes". No doc drift.

Law 10 holds: invalid stored values are kept.

Parity: "v2 cn039 holes not yet accepted" is flipped to "v2 cn039 holes open valid". Six cases are added: holes fill valid, bad holes Open, bad holes closed, bad holes true, bad holes null, and none with holes open valid. The A2-1m1 validation test now expects holes "open" to be accepted.

## 6. Checklist tick

Tick d3476e2849867b81c44871fba2f2ffbfd45aeb56feb5356b743bbbbbd627872b.

git apply --check succeeds on clean f010b96c and again after the product diff is staged.

After the tick:

- Line 20, the existing A2-1m row, is checked and gains "(merged PR #<PR> `<SHA>`, `FLOOR` 1828)".
- Line 21, the A2-1m1 row "(merged PR #253 `443b7dfc`, `FLOOR` 1821)", is byte-identical to f010b96c.
- A separate checked A2-1m2 row is inserted after line 21.

No folding of the A2-1m1 row. The placeholders PR and SHA remain, as on earlier ticks.

The earlier v1 tick assumed the A2-1m1 tick was absent. That assumption no longer applies: the A2-1m1 row is already on f010b96c, and this v2 tick is written against it.

## 7. Gates rerun on the v2 trial

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0. 1828 tests, 1828 pass, 0 fail. check:floor OK (pass 1828, floor 1828) |
| Focused | the four files named by the guide: a2-1m2-holes, a2-1m1-edges, recipe-parity, a2-1c-finish. Exit 0, 24 pass, 0 fail, including the binding test |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| depcruise src tools | exit 0. 433 modules, 1457 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0, base f010b96c |
| b2s, solo | exit 0. 37 ok, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, SMOKE PASS |
| 7 pins | unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| Goldens | data/recipes and the BG-1a fixtures, tiles 32 and 48: 56 bake lines, byte-identical between f010b96c and the trial |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on base and trial. No play-stage or render file changed. No phone rows |

The guide says its trial gate results were measured on 6ea6d146 and carried over to f010b96c without a rerun. The gates above were rerun on the v2 trial itself.

## 8. Heap, Done means and build law

Law 13: enclosedHoles allocates one boolean per canvas pixel and a stack. Each outside pixel is marked once before it is pushed, so the stack cannot exceed the canvas. The flood runs only when holes is "open", and it is skipped when the outline is "none".

Node heap after three forced collections, baking the pelican as stored, with holes "open", and with holes "fill":

| Round | Base MiB | Trial MiB |
| --- | --- | --- |
| warm | 10.291 | 10.372 |
| 5 | 10.347 | 10.367 |
| 10 | 10.352 | 10.378 |

The trial stays flat. No heap growth.

- One clock and one rAF: no clock or animation-frame change.
- UNIT and TILE: unchanged.
- No copied chess trees.
- Scope: recipe-finish.ts and art-recipe-v2-grammar.ts, plus tests, parity cases and FLOOR. No lint change.
- Non-UI: no UI surface.

## 9. Guide and code drift

No drift that changes the result. Base, trial tree, size, FLOOR, blobs, Done means and reader messages match the applied diff and the rerun. The carried-over gate sentence is stale as a claim about this base, but the independent rerun passes.

## Repro

1. Check out f010b96c and confirm 6ea6d146..f010b96c changes only the checklist and adds the A2-1m1 post-merge review.
2. cmp the v2 reference diff with the v1 reference diff. Apply the v2 diff and compare the written tree with 4c03a84c.
3. Run the binding test, and count enclosed holes on moss-crate lifted to v2 and stone-lantern@1.
4. Bake the pelican before, fill, open, and open plus the thin-part opt-outs. Decode the kit PNGs and DSK's cn-039-outline-holes PNGs and compare.
5. Run both readers on bad holes values and confirm bad finish holes, and that the stored document is unchanged.
6. Apply the v2 tick on clean f010b96c and after the product diff. Confirm line 21 is unchanged and the A2-1m2 row follows it.
7. npm ci, npm run green, the four focused files, both tsc commands, eslint, depcruise, check-law, check-state, check-diff, then b2s alone and f4b1.
