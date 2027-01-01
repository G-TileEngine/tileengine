# Step A2-1m2 r1 Build Review — ChatA handback, finish.holes fill and open

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Branch:** step/a2-1m2-r1-chatA
- **Tip:** faf77af2931038a580985864afc29962f474f4c8 (tree 0565105bf5cfad079e6e1c296a113faaf3cd0a54)
- **Code head:** 91ef5dbf8cc96118635490913db8b83bb3d6017a (tree a378f2c091289dd40a122d1328393f47c866e2f0)
- **Base:** origin/main ce805073c896c53ffd4cf99e96474598ba4faca0, the kit-docs commit
- **Kit review:** step-a2-1m2-v2-kit-review.md, sha256 81c970cd47c9f409ded6881e24367896c44700d30e0709d082d6eb96d4ba0612
- **Kit diff:** 9d05b9d18ef93a880d204224af0fb5a7f247853c590c03e0cd9247ac145e5a42
- **Kit trial tree:** 4c03a84c833e8277629955edd0ab7493f80d7b96

## Verdict

**OK TO OPEN PR & MERGE.** No must-fix.

The code-head diff against ce805073 is byte-identical to the v2 kit diff 9d05b9d1. Tree a378f2c0 is that diff applied on ce805073. Removing the two kit docs from the code-head tree gives the kit trial tree 4c03a84c. All 6 blobs match the Files table. Size is 223. FLOOR is 1828. Gates rerun on the code head pass, including green 1828/0, b2s 37 ok solo with check 11 at 0 resizes at 390 and 360, and f4b1 14 ok. The binding fill/open pixel test holds on moss-crate lifted to v2 and stone-lantern@1, and both assets have no enclosed holes. The pelican counts and lint scores match Done means. The handback commit adds no PNG.

## Must-fix

None.

## 1. Refs, history and tree mapping

| Check | Result |
| --- | --- |
| origin/main | ce805073c896c53ffd4cf99e96474598ba4faca0, "docs(maker): A2-1m2 v2 kit guide and QA kit review v2". Parent f010b96c. Adds docs/maker/steps/step-a2-1m2.md (sha256 9ba84d5c…, the v2 guide) and docs/qa/step-a2-1m2-v2-kit-review.md (sha256 81c970cd…). Docs only |
| Branch tip | faf77af2931038a580985864afc29962f474f4c8, "docs(handback): step A2-1m2 r1". Parent is the code head |
| Code head | 91ef5dbf8cc96118635490913db8b83bb3d6017a, tree a378f2c091289dd40a122d1328393f47c866e2f0. Parent is ce805073 |
| Fast-forward | The branch fast-forwards from main. Two commits: code head, then handback |
| Code-head diff | git diff --abbrev=7 ce805073 91ef5dbf is byte-identical to the v2 kit reference diff, sha256 9d05b9d1… |
| Applied tree | The reference diff applied on ce805073 writes a378f2c091289dd40a122d1328393f47c866e2f0 |
| Trial tree | Removing docs/maker/steps/step-a2-1m2.md and docs/qa/step-a2-1m2-v2-kit-review.md from the code-head tree writes 4c03a84c833e8277629955edd0ab7493f80d7b96. The same diff applied on f010b96c writes that trial tree. The difference from a378f2c0 is the kit docs already on main, not the product |
| Tip adds | Only handback/step-a2-1m2/r1/HANDBACK.md, changed-files.txt and stat.txt. changed-files.txt and stat.txt match the code diff |
| Handback | handback/step-a2-1m2/r1/HANDBACK.md at the tip, 101 lines, sha256 c3205c61e6d959a3a57b31c1322c11830a233ef1435f3f7083da5e04e2b32b56 |
| Identity | Author and committer of the code head and the tip are G-TileEngine <G-TileEngine@users.noreply.github.com> |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Size | scripts/step-size.sh against ce805073: 223 changed lines (+215 −8), exit 0. Against f010b96c it prints 812 because that range also counts the kit docs. The counted step size is 223 |
| FLOOR | 1821 to 1828 |
| Files table | All 6 blobs match. Base blobs also match the table: recipe-finish 3fcff0cd, grammar cf673943, FLOOR e2241f09, a2-1m1-edges d23f2cf7, parity 2811534e. Code-head blobs: f6136e4f, 954929a5, a4a445d2, e4b82773, 972d15f4, 82c1bdcd. The six sha256 values listed in HANDBACK.md match the shipped files |
| Untouched | src/art/readability.ts stays 1998b36b. No play-stage, runtime or render file changed. The 7 pins are unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| Box paths | The branch diff and both branch commit messages have 0 hits for the raw path prefixes |
| Symlinks | No new symlink. The only symlink is tools/maker/catalogue.json, already on the base |

## 2. Gates rerun on the code head

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0. 1828 tests, 1828 pass, 0 fail, 0 cancelled, 0 skipped. check:floor OK (pass 1828, floor 1828). The seven A2-1m2 tests passed inside green, including the binding test |
| Focused | node --test on a2-1m2-holes, a2-1m1-edges, recipe-parity and a2-1c-finish: exit 0, 24 pass, 0 fail |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 433 modules, 1457 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0, base ce805073. Also findings 0 against f010b96c |
| b2s, solo | exit 0. 37 ok, 0 FAIL, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, 0 FAIL, SMOKE PASS |
| Goldens | data/recipes, the BG-1a hardened and naive fixtures, and the pelican, tiles 32 and 48: 58 bake lines, byte-identical between ce805073 and the code head |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on ce805073 and the code head. No play-stage or render file changed. No phone rows |

## 3. Binding test

tests/art/a2-1m2-holes.test.ts lines 84–90 is "A2-1m2 binding: holes fill and open give identical pixels wherever no enclosed holes exist". It compares real baked RGBA from bakeRecipe. For moss-crate lifted to v2 and for stone-lantern@1, it asserts fill equals open, and open equals holes absent. It passed in the focused run and in green.

Independent enclosed-hole count, using the same rule as the code: a non-authored pixel that a 4-connected flood from the canvas border, through non-authored pixels, does not reach.

| Recipe | Size | Enclosed holes |
| --- | --- | --- |
| moss-crate lifted to v2 | 19×27 | 0 |
| stone-lantern@1 | 20×28 | 0 |
| pelican-bike | 36×32 | 75 |

Independent bakes: moss-crate fill and open are both 5c8bbaec, equal to absent. stone-lantern@1 fill and open are both 9ae5fe89, equal to absent.

## 4. Pelican

Independent bake of tests/fixtures/a2-1m1/pelican-bike.json, seed 0, tile 32, on the code head.

| Bake | Cleared | Added | Authored changed | Opaque | Lint |
| --- | --- | --- | --- | --- | --- |
| before | 0 | 0 | 0 | 539 | 100 |
| holes "fill" | 0 | 0 | 0 | 539 | 100 |
| holes "open" | 70 | 0 | 0 | 469 | 100 |
| holes "open" plus outline false on the six thin parts | 94 | 0 | 0 | 445 | 100 |

Before: 334 authored pixels. "fill" is byte-identical to absent, sha256 348e4729. The open bake sha256 is 87c47fe0. The open plus opt-out bake sha256 is 4b372059.

With finish.outline "none", holes absent, "fill" and "open" give identical pixels, sha256 505dace3, including when the thin-part opt-outs are also set.

## 5. Readers

Both readRecipeDoc and validateArtRecipe, on the code head:

| Input | Result | Stored document |
| --- | --- | --- |
| holes "fill" or "open" | accepted | unchanged |
| holes "Open", "closed", true or null | bad finish holes | unchanged |
| unknown finish key "hole" | bad finish | unchanged |
| bad outline together with bad holes | bad finish | unchanged |
| finish not an object | bad finish | unchanged |

Law 10 holds: invalid stored values are kept. FINISH_DEFAULTS.holes is "fill".

## 6. Visual check

The handback commit adds no PNG. The handback folder holds only HANDBACK.md, changed-files.txt and stat.txt. There is no handback image to decode.

The kit PNGs were decoded and viewed. The three 1x kit PNGs and the three 8x kit PNGs match the code-head bakes pixel for pixel, including nearest-neighbour 8x: before, holes open, and holes open plus opt-out, 0 differing pixels. DSK's cn-039-outline-holes images match as well: pelican-before, pelican-holes-open, and pelican-after-cn039, at 1x and 8x, 0 differing pixels. The compare sheet contains the three 8x bakes, labelled before, holes open, and holes open + opt-out.

Viewed at 8x and on the compare sheet: the before pelican has filled wheel outlines. Holes "open" turns the wheels into rings and keeps the outer body ring. Holes "open" plus the opt-outs keeps the rings and also removes the outline on the thin frame, handlebars, crank and leg. Authored colours stay.

## 7. Handback drift, build law, heap and UI

HANDBACK.md matches the code on the base, the code head, the tree, the six blobs, size 223, FLOOR 1828, green 1828/0, focused 24/24, depcruise 433/1457, the pelican counts, lint 100, the demo digest, and the untouched readability blob. It says the code tree is not the EA trial tree because the branch includes the kit docs. That is correct.

One wording note, non-blocking: the green section quotes an in-green dependency line of 225 modules and 664 dependencies, then says the separate depcruise src tools run found 433 modules and 1457 dependencies. The separate run is the gate named by the guide, and it matches this rerun.

- One clock: no requestAnimationFrame, timer or clock change.
- UNIT and TILE: unchanged.
- No copied chess trees.
- Scope: the six Files-table files, plus the three handback files at the tip.
- Law 13: Node heap after three forced collections, baking the pelican as stored, with holes "open", with holes "fill", and with holes "open" plus the thin-part opt-outs. Code head, MiB: warm 10.335, then it rises through the early rounds and flattens at 10.672 from round 13 to 17, then 10.640 from round 18 to 20. The base loop, baking the stored pelican and the opt-out pelican, settles near 10.596. No growing heap. enclosedHoles allocates one boolean per canvas pixel and a stack bounded by the canvas, and it runs only when holes is "open" and the outline is not "none".
- UI: this step is non-UI. It adds no Maker or play-stage surface, so the 390 and 360 overflow, target and idle animation-frame checks do not apply.

## Repro

1. Check out ce805073 and confirm it adds the two kit docs on top of f010b96c.
2. Compare git diff --abbrev=7 ce805073 91ef5dbf with the v2 kit reference diff. Apply that diff on ce805073 and compare the written tree with a378f2c0.
3. From the code-head tree, remove the two kit docs and compare the written tree with 4c03a84c.
4. Compare the six code-head blobs with the guide Files table. Run bash scripts/step-size.sh ce805073.
5. On the clean code head, npm ci, npm run green, the four focused test files, both tsc commands, eslint, depcruise src tools, check-law, check-state and check-diff.
6. Run the b2s smoke alone, then f4b1.
7. Run the binding test, and count enclosed holes on moss-crate lifted to v2 and stone-lantern@1.
8. Bake the pelican before, fill, open, and open plus the thin-part opt-outs, and compare lint and pixel counts. Decode the kit PNGs and compare them with those bakes.
9. Run both readers on bad holes values and confirm bad finish holes, and that the stored document is unchanged.
10. git diff --name-only 91ef5dbf faf77af2 and confirm every path is under handback/step-a2-1m2/r1/.
