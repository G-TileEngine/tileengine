# Step A2-1m1 r1 Build Review — ChatA handback, outline and sel-out opt-outs

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Branch:** step/a2-1m1-r1-chatA
- **Tip:** 9ab17f5cb6db2d6c947b23674c62626f037d107d (tree 10243879e2dfb148c070690e7365eb17828772ca)
- **Code head:** cb21c5124d21c4069029036d50a71de53acfbcd6 (tree 7a3c473cb1979f582125ce9d8a76eccecaa374e6)
- **Base:** origin/main 67982c3bf7e76efd571991d00b83813959d4d489, the kit-docs commit
- **Kit review:** step-a2-1m1-v2-kit-review.md, sha256 6ff258d5c147b56b031a424dbdbc02621f9b63dae5931018c62738723fb92a5a
- **Kit diff:** 6d0940237b16e4c0e8186b3f22cc520c43dc869ded6842d3716b92a12d46ce11
- **Kit trial tree:** 297edd015348e197cc976b497866d531bb85464c

## Verdict

**OK TO OPEN PR & MERGE.** No must-fix.

The code-head diff against 67982c3b is byte-identical to the v2 kit diff. The code tree is not 297edd01 because the branch was cut from the kit-docs commit, which already contains later docs. Restoring the documentation changed since 23be4f41 gives trial tree 297edd01. All 9 blobs match the Files table. Size is 240. FLOOR is 1821. Gates rerun on the code head pass, including b2s 37 ok solo with check 11 at 0 resizes at 390 and 360, and f4b1 14 ok. The pelican counts and lint scores match the rebased Done means. The two CoS notes are non-blocking drift, and neither misstates the committed handback.

## Must-fix

None.

## 1. Refs, history and tree mapping

| Check | Result |
| --- | --- |
| origin/main | 67982c3bf7e76efd571991d00b83813959d4d489, "docs(maker): A2-1m1 v2 kit guide and QA kit reviews". Parent 3c611c99. Adds docs/maker/steps/step-a2-1m1.md (sha256 88b33b38…, the v2 guide), docs/qa/step-a2-1m1-kit-review.md (sha256 ab2d0876…) and docs/qa/step-a2-1m1-v2-kit-review.md (sha256 6ff258d5…). Docs only |
| Branch tip | 9ab17f5cb6db2d6c947b23674c62626f037d107d, "docs(handback): step A2-1m1 r1". Parent is the code head |
| Code head | cb21c5124d21c4069029036d50a71de53acfbcd6, tree 7a3c473cb1979f582125ce9d8a76eccecaa374e6. Parent is 67982c3b |
| Fast-forward | The branch fast-forwards from main. Two commits: code head, then handback |
| Code-head diff | git diff --abbrev=7 67982c3b cb21c512 is byte-identical to the v2 kit diff, sha256 6d094023… |
| Trial tree | Code-head tree 7a3c473c includes the kit docs and the earlier docs-only commit. Removing the three kit docs leaves 8364f1dc, which is the kit applied on 3c611c99. Also restoring docs/qa/step-p-1-r1-post-merge.md and checklist line 35 to their 23be4f41 state gives 297edd015348e197cc976b497866d531bb85464c. The difference is the base docs, not the product |
| Tip adds | Only handback/step-a2-1m1/r1/HANDBACK.md, changed-files.txt and stat.txt. changed-files.txt and stat.txt match the code diff |
| Handback | handback/step-a2-1m1/r1/HANDBACK.md at the tip, 105 lines, sha256 5dc07e91764e2c9c8ba2bb19e301c56ae3d70fb213e193d7fb825b72b0772adc |
| Identity | Author and committer of the kit-docs commit, the code head and the tip are G-TileEngine <G-TileEngine@users.noreply.github.com> |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Size | scripts/step-size.sh against 67982c3b: 240 changed lines (+223 −17), exit 0. Against 23be4f41 it prints 1149 because that range also counts the later docs. The counted step size is 240 |
| FLOOR | 1821 |
| Files table | All 9 blobs match. Base blobs also match the table: recipe-bake bd89e808, recipe-finish 7a7ea4d3, sel-out d9bccb9c, sprite dfd5c5d4, grammar a51a3ed3, FLOOR b4a9699c, parity 65eb2077. Code-head blobs: 4bbb9c95, 3fcff0cd, b777a75c, 82ceacae, cf673943, e2241f09, d23f2cf7, fb5716bf, 2811534e. The nine sha256 values listed in HANDBACK.md match the shipped files |
| Untouched | src/art/readability.ts stays 1998b36b. No play-stage, runtime or render file changed. The 7 pins are unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| Box paths | The 12 changed files and both branch commit messages have 0 hits for the raw path prefixes |
| Symlinks | No new symlink. The only symlink is tools/maker/catalogue.json, already on the base |

## 2. Gates rerun on the code head

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0. 1821 tests, 1821 pass, 0 fail, 0 cancelled, 0 skipped. check:floor OK (pass 1821, floor 1821) |
| Focused | node --test on a2-1m1-edges, recipe-parity, a2-1c-finish and a1-1h-sel-out: exit 0, 22 pass, 0 fail |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 433 modules, 1457 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0, base 67982c3b |
| b2s, solo | exit 0. 37 ok, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, SMOKE PASS |
| Goldens | data/recipes and the BG-1a hardened and naive fixtures, tiles 32 and 48: byte-identical between 67982c3b and the code head |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on 67982c3b and the code head. Frame path unchanged. No phone rows |

## 3. Pelican

Independent bake of tests/fixtures/a2-1m1/pelican-bike.json, seed 0, tile 32, on the code head.

| Bake | Cleared | Added | Authored changed | Opaque | Lint |
| --- | --- | --- | --- | --- | --- |
| before | 0 | 0 | 0 | 539 | 100 |
| opt-out only, outline false on the six thin parts | 46 | 0 | 0 | 493 | 100 |
| finish.outline "none", unarmed | 205 | 0 | 0 | 334 | 100 |
| body_w marked weapon, outline ink | 0 | 0 | 0 | 539 | 100 |
| body_w marked weapon, outline "none", against its own armed before | 205 | 0 | 0 | 334 | 75, readability1x weaponMerged |

Before: 334 authored pixels. The unarmed "none" bake sha256 is 505dace3. The opt-out bake sha256 is 2bd9e690. The before bake sha256 is 348e4729.

## 4. Visual check

The handback commit adds no PNG. The handback folder holds only HANDBACK.md, changed-files.txt and stat.txt. There is no handback image to decode.

The seven kit PNGs were decoded and viewed. The three 1x kit PNGs and the three 8x kit PNGs match the code-head bakes pixel for pixel, including nearest-neighbour 8x: before, opt-out and "none", 0 differing pixels. At 8x, the before pelican has the dark outer ring and filled wheel outlines. The opt-out keeps the body ring and drops the ring on the thin frame, handlebars, crank and leg. The "none" bake has no generated ring, outside or inside the wheels, and the authored colours stay. The compare sheet shows the same three pictures, labelled before, outline false thin parts, and finish.outline none, each with a 1x thumbnail.

## 5. CoS notes

**1. Guide lines 112–113.** Confirmed. The reference table still prints lint 75 for unarmed finish.outline "none", and 75 for "none" plus per-op outline true or false. That table is stale after P-1. It does not mislead the build. Guide line 39, EA ruling A2M-R1, says that since P-1 the unarmed pelican scores 100 with or without the outline, and that 75 is the weapon-marked copy with "none". Done means item 7 says the same: lint 100 on this base after P-1, and 75 when body_w is marked weapon. The tests expect 100 for the unarmed none bake. The builder followed those lines, and HANDBACK.md records the stale table and the correct scores. Non-blocking guide drift.

**2. Weapon-marked pixels.** Confirmed. The unarmed "none" bake and the weapon-marked "none" bake differ in 23 pixels, and all 23 are owned by body_w. The same 23 body_w pixels already differ on the base between the unmarked before bake and the before bake with body_w marked weapon. Compared with its own armed before bake, the armed "none" copy clears 205 outline pixels and changes 0 authored pixels. HANDBACK.md does not say the weapon-marked row has the same pixels. It says the armed "none" copy lints 75 on weaponMerged, and that per-op outline true and false under "none" match the "none" pixels. That second sentence is about per-op outline, not about the weapon role. The chat-table wording is not in the committed handback. Non-blocking.

## 6. Handback drift, build law, heap and UI

HANDBACK.md matches the code on the base, the code head, the tree, the nine blobs, size 240, FLOOR 1821, green 1821/0, focused 22/22, depcruise 433/1457, the pelican counts, lint 100 and the armed 75 on weaponMerged, the demo digest, and the untouched readability blob. It says the code tree is not the EA trial tree because the branch includes the kit docs. That is correct.

One wording note, non-blocking: the green section quotes an in-green dependency line of 225 modules and 664 dependencies, then says the separate depcruise src tools run found 433 modules and 1457 dependencies. The separate run is the gate named by the guide, and it matches this rerun.

- One clock: no requestAnimationFrame, timer or clock change.
- UNIT and TILE: unchanged.
- No copied chess trees.
- Scope: the nine Files-table files, plus the three handback files at the tip.
- Law 13: Node heap after three forced collections, baking the before, opt-out and none pelicans. Code head, MiB: warm 10.341, then rounds 1 to 10: 10.389, 10.363, 10.357, 10.359, 10.362, 10.363, 10.365, 10.365, 10.366, 10.366. It flattens. The base loop stays near 10.32. No growing heap. The masks are per-pixel and are not a new unbounded cache.
- UI: this step is non-UI. It adds no Maker or play-stage surface, so the 390 and 360 overflow, target and idle animation-frame checks do not apply.

## Repro

1. Check out 67982c3b and confirm it adds the three kit docs on top of 3c611c99.
2. Compare git diff --abbrev=7 67982c3b cb21c512 with the v2 kit reference diff.
3. From the code-head tree, remove the three kit docs and the P-1 post-merge doc, restore the checklist from 23be4f41, and compare the written tree with 297edd01.
4. Compare the nine code-head blobs with the guide Files table. Run bash scripts/step-size.sh 67982c3b.
5. On the clean code head, npm ci, npm run green, the four focused test files, both tsc commands, eslint, depcruise src tools, check-law, check-state and check-diff.
6. Run the b2s smoke alone, then f4b1.
7. Bake the pelican before, opt-out, unarmed none, and the body_w weapon copies, and compare lint and pixel counts. Decode the kit PNGs and compare them with those bakes.
8. git diff --name-only cb21c512 9ab17f5c and confirm every path is under handback/step-a2-1m1/r1/.
