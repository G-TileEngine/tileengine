# Step N-1 r1 Post-Merge Check — PR #255, neon and night palette ramps

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Checked commit:** origin/main 79f552f8c670a764ad3052bd808eece1ec15ad6f
- **Setup:** fresh anonymous full-history clone over HTTPS, temporary files in a separate folder beside the clone, and the system Chrome.

## Verdict

**PASS.** Every reference claimed for PR #255 matches. The merged tree equals the reviewed tip tree, and the only change after the merge is the N-1 build review. All gates, both browser smokes, the palette checks, the sprite previews and the recipe and golden regressions pass.

## 1. Refs and trees

| Check | Result |
| --- | --- |
| PR #255 | Public GitHub API: HTTP 200, closed, merged true, merged at 2027-01-01 22:51:49 Europe/London. Base main 8d930c30, head step/n-1-r1-chatA at 3a12f5ad, merge commit 27817711 |
| Merge | 278177115d034a4b550d1ca9cf9ec6eeb01ead28, "Merge PR #255: Phase 1c.4 N-1 r1: neon and night palette ramps". Tree **1abe21b9886093668a7115bb8d0323a555239b6b** |
| Parents | First: 8d930c30bb484bfe883ba1dc3d0522ef009816e7. Second: reviewed tip 3a12f5adef22c18c0016ef5cf5e1e4dd3365fd82. True merge with two parents |
| Reviewed tip | 3a12f5adef22c18c0016ef5cf5e1e4dd3365fd82, parent is the code head. Tree **1abe21b9886093668a7115bb8d0323a555239b6b**, **equal to the merged tree**. git diff between the tip and the merge is empty |
| Code head | 66b63a57f482a4d10bd74af39fc48f4b25e17c29, parent 8d930c30. Tree **14a068c8cbd0aa98aabcac3d05fbb8077e925dca** |
| Reviewed diff | git diff --abbrev=7 8d930c30 66b63a57 is byte-identical to the v2 kit diff, sha256 0154f1ff6c8d73025b2d5b7e9695e75eccbf2857dbff471a5283826883f76168 |
| Recomputed trees | In a separate index, 8d930c30 plus the v2 kit diff writes 14a068c8. The same diff on ad003877 writes the kit trial tree faea835a258eeafed4119dd67593674a40aab034. git merge-tree --write-tree on the two parents writes 1abe21b9 |
| Handback | The tip adds only 11 files under handback/step-n-1/r1/: HANDBACK.md, changed-files.txt, stat.txt and eight Sketchbook PNGs. HANDBACK.md sha256 35e08122cffc7eadf1bd09b766f48d1de7bac1c9864f3ca30ad062dcaabffb17, as reviewed. changed-files.txt and stat.txt equal the code diff |
| Identity | Author and committer of the code head, tip, merge and main are G-TileEngine <G-TileEngine@users.noreply.github.com> |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7 at the start and at the end, unchanged |

### Docs commit after the merge

79f552f8c670a764ad3052bd808eece1ec15ad6f, "docs(qa): add step N-1 r1 build review", has the merge 27817711 as its only parent. Its tree is 460fcfe8ca2cae74cf0e69986e6a48afcfd69d64. It adds only docs/qa/step-n-1-r1-build-review.md.

| File on main | Blob | SHA-256 |
| --- | --- | --- |
| docs/qa/step-n-1-r1-build-review.md | 5664b915e619f4c1815c86df5dd8e5a4bb8ceec0 | 237afc58b83c29ce56ae9fb352f9a12131297cbbc22e8223b1b35af96cd5f5a0 |
| docs/qa/step-n-1-r1-kit-review.md | a314f5a819cebd3aa6698f8d942c24043ed44041 | 4eec165810f6e3c3fca59b46ff440858a596f1b5aa3f05a32e00d96f23a657d0 |
| docs/qa/step-n-1-r1-kit-review-v2.md | af497112f73e8d2234ddb623bf4d440729be0a5b | dbdf9a143a66ff61ee70313242d1325c715f1a7090b21a08304a1d18929a9b39 |
| docs/maker/steps/step-n-1.md | cc65eec158baf4cf051f9bbc8b7fce800e1fd989 | 4d3e280e5db4a3e65ec6694b14cf4af14b5a4ef3528fda5a3421fe9e50ce846e |

- Every file above is byte-identical to its shared copy.
- Both kit reviews and the v2 guide are unchanged from 8d930c30 through the code head, the tip, the merge and current main.
- The merge-to-main difference is exactly the build review. **No src or test file changed after the merge**, and neither did any tools, data, script or package file.

### Merged files and build law

| File | Base blob | Merged blob | Lines |
| --- | --- | --- | --- |
| src/art/palette.json | de27468ef3e1a36cf17943cc5b727519bc8d3a70 | bfd10bf9029ec9a94ed5ac4c4ce056827655d529 | +1 −1 |
| src/types/art-recipe-v2-grammar.ts | 954929a56d508c361d04b07809f5609fc033ce8f | 3c639989c442311606c49574b6fd51eee61203f7 | +1 −1 |
| tests/FLOOR | a4a445d2a558c6292152a195d2ada75809fa1cff | 12ac2f5ef1f1b1eced732b35165fb748c97bd8c6 | +1 −1 |
| tests/art/n-1-ramps.test.ts | new | 853e0d7d0bb11323cfa9a784b5f1fba095b5315c | +137 |
| tests/art/re1a-bake-core.test.ts | 0455112c8270cd10036ba095812f8555386adf4b | f72844ee3ed15f7cd01b26dee407d261ccacfbd7 | +1 −1 |
| tests/fixtures/n-1/neon-ramps.json | new | 95e5523e23f22b6154d3842c3cc5dc0d40ef4a12 | +1 |
| tests/tools/art1a-bake.test.ts | db66563b12d49cc7b7b4839ef298dd58e2b1331f | 68f53a435faee233d1d0832e13f7d11674a48cbd | +1 −1 |
| tests/tools/art1b1-shade-core.test.ts | 3567899bbcdbd70e66aa2443e54c922567b134b0 | 8d38a860c5d25cd83326724fb269384aa7224491 | +1 −1 |
| tests/tools/sb-1b2b-palette-part-b.test.ts | b1541ede380371f92e897caeeecf49d4bff3bb2d | 83a9b7c0a76cc62b386eb4e575fa105b27bdfa26 | +4 −4 |
| tools/art-bake/palette.json | e2f2fb73559048deda5657733e33d314b1ad4bcf | 61e14b76fc939f497f3f354d27336d9621fee3b1 | +8 −1 |

- All 10 files are identical at the code head, the reviewed tip, the merge, current main and in the working tree, and match the Files table in docs/maker/steps/step-n-1.md. scripts/step-size.sh at the code head against 8d930c30 reports 167 changed lines (+156 −11). G7 excludes the 1-line fixture and counts 166.
- **Permanent pins unchanged (7/7)** at 8d930c30, the code head, the reviewed tip, the merge, current main and in the working tree: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a (4/4 verify), .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99.
- **Build law:** the added product lines contain no requestAnimationFrame, timer, clock, random call, new Map or Set, network call, storage access or chess reference. UNIT and TILE pipes are unchanged. No copied chess trees and no new entry or pack. The only product files are the two palette files and src/types/art-recipe-v2-grammar.ts. The seven ramps are fixed data, 34 stops (Law 13), with no new default (Law 12). Both readers accept the fixture without rewriting it (Law 10). git diff --check from 8d930c30 to 79f552f8 is clean.
- **Symlinks and box paths:** the only symlink is the pre-existing tools/maker/catalogue.json. box-paths.ts passes on the handback, the three review docs and the tick folder. A raw grep of the full diff from 8d930c30 to 79f552f8 finds 0 hits.

## 2. Automated gates on main 79f552f8

| Gate | Result |
| --- | --- |
| npm ci | exit 0, 135 packages added |
| npm run green | exit 0; **1833 tests, 1833 pass, 0 fail**, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1833, floor 1833). All five N-1 tests passed |
| tests/FLOOR | 1828 before the merge, **1833** on main: 1828 plus the 5 N-1 tests |
| Focused | node --test on n-1-ramps, re1a-bake-core, art1a-bake, art1b1-shade-core, sb-1b2b-palette-part-b and recipe-parity: exit 0, **30 tests, 30 pass, 0 fail** |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 433 modules, 1457 dependencies, 0 violations. In-green depcruise: 225 modules, 664 dependencies |
| check-law | exit 0; check:law OK (src) |
| check-state | exit 0; check:state OK (src) |
| check-diff on main | exit 0; findings 0 |
| check-diff against 8d930c30 | exit 0; findings 0 |
| check-diff against 27817711 | exit 0; findings 0 |

Browser smokes ran after all automated gates and bake probes, one at a time. Another review was running b2s on a different port earlier; that run had finished before this b2s started. No port or load collision occurred.

| Smoke | Result |
| --- | --- |
| b2s, port 9751 | **One solo run, exit 0; 37 ok, 0 fail, SMOKE PASS.** No rerun needed |
| b2s check 11 at 390 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1216×2048 unchanged, **2D canvas resizes 0** |
| b2s check 11 at 360 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1088×1920 unchanged, **2D canvas resizes 0** |
| f4b1, port 9752 | exit 0; **14 ok, 0 fail, SMOKE PASS** |

## 3. Palette, sprites, goldens and regressions

**Palette:** src/art/palette.json and tools/art-bake/palette.json parse to the same content, 45 ramps. RECIPE_V2_RAMPS has the same 45 names, order and step counts. Removing the appended ramps from each palette file restores the base file byte for byte. The first 38 ramps remain, with chimney at index 37. The new ramps are indices 38–44: neon_cyan 6, neon_magenta 5, neon_amber 5, neon_lime 5, asphalt_night 6, indigo_robe 5 and teal 2, with 34 stops.

All **45 of 45 ramps in both palette files rise strictly** in Rec.709 integer luma, with no #000000 or #ffffff. neon_cyan is #0b2238, #125070, #1ea8c8, #4fd8f0, #48f4ff, #e8fdff, luma **31 < 69 < 141 < 189 < 208 < 249**, matching docs/maker/n-1-ramps-decision.md. #48f4ff is step 4, 0-based.

**Fixture:** tests/fixtures/n-1/neon-ramps.json bakes at 34×22. Lint score **100**, paletteLock pass.

**Sprite previews:** the eight Sketchbook PNGs stored on main under handback/step-n-1/r1/ were decoded and viewed. They are unchanged from the reviewed tip. Each sprite was aligned to its box and compared, across every screen pixel of each 4× art pixel, with a fresh bake from main 79f552f8.

| Preview | Opaque art pixels | Mismatched opaque screen pixels | Unexpected pixels where the bake is transparent |
| --- | ---: | ---: | ---: |
| Fixture at 390×844 | 352 | **0** | **0** |
| Fixture at 360×800 | 352 | **0** | **0** |
| Fantasy stone-lantern@2 at 390×844 | 365 | **0** | **0** |
| Fantasy stone-lantern@2 at 360×800 | 365 | **0** | **0** |

The kit 1x fixture PNG and the kit Fantasy before and after 1x PNGs also match the main bakes, 0 differing pixels. Viewed at both sizes: the fixture shows the neon ramp columns, the Fantasy preview is the stone lantern, and the palette shows 45 ramps with the new ramps in order.

**Recipes and goldens:** 31 existing recipes baked at tiles 32 and 48 give 62 bakes. All are byte-identical between base 8d930c30 and main 79f552f8, including the full baked result. The combined golden digest is **9e22cbae5b10872545dd3522a22ddfbc2745606dac0b5b810e70f128fc1fe7d2** on both. The pelican at tiles 32 and 48 and moss-crate lifted to v2 are also identical.

| Golden | SHA-256, same on base and main |
| --- | --- |
| v1 moss-crate | 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 |
| moss-crate lifted to v2 | 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 |
| CRATE_32 | 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88 |
| CRATE_48 | 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984 |

The existing golden tests, including A1-1a through A2-1m2 and the demo-template parity test, passed in green. No stored data or golden file changed between 8d930c30 and main.

**Demo map:** objectsWithRecipes on data/templates/demo.tileproj gives **c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da**, 4 objects, on both base and main. No render, frame, play-stage or runtime file changed. b2s check 17 finds the drawn play-stage picture 0 px off at 390 and at 384. A2-1k holds, so no phone rows are required.

The step is non-UI and adds no Maker or play-stage surface, so no separate UI smoke was run.

## 4. Checklist tick

- n-1-docs-v2/checklist-tick-n-1-after-merge.patch, sha256 f5c0893ff6ce6a7dca588c22d18e71e15bf236394cd6d9c044ecc8848ecb4516, matches its SHA256SUMS.
- The wording patch n-1-wording-in-place.patch is already on main: git apply --reverse --check on 79f552f8 exits 0.
- The tick contains one **<PR>** placeholder and one **<SHA>** placeholder. Replace <PR> with **255** and <SHA> with **27817711**.
- On 79f552f8, git apply --check exits 0 for the original patch and for a filled copy. The filled copy has sha256 497ea048c9443f2ef3123dcfff7ad73e5fcccaa59b5ea83ec1df4a7fea45332e and no remaining placeholders.
- The filled copy was applied only to a separate index. It changes only docs/maker/phase-1c4-checklist.md (+1 −1), marking N-1 on line 32 as done: "- [x] **N-1** (merged PR #255 `27817711`, `FLOOR` 1833)". The checklist stays 164 lines and the plan stays 400. The shared patch was left unchanged.

## 5. End state

Remote main was 79f552f8c670a764ad3052bd808eece1ec15ad6f at the start and at the end. gh-pages was still d1ba6d570ada9bb02cd916067ec0ef78e9d243c7. The working tree remained clean.

## 6. Non-blocking notes

1. Fill the two placeholders in the tick with PR 255 and SHA 27817711 before pushing.
2. scripts/step-size.sh on current main against 8d930c30 reports 312 changed lines because it also counts the 145-line build review. The product step itself is 167.
3. npm ci reported 10 vulnerabilities (9 moderate, 1 critical). package.json and package-lock.json are unchanged by this merge.

**PASS.**
