# Step N-1 r1 Build Review — ChatA handback, neon and night palette ramps

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Branch:** step/n-1-r1-chatA
- **Tip:** 3a12f5adef22c18c0016ef5cf5e1e4dd3365fd82 (tree 1abe21b9886093668a7115bb8d0323a555239b6b)
- **Code head:** 66b63a57f482a4d10bd74af39fc48f4b25e17c29 (tree 14a068c8cbd0aa98aabcac3d05fbb8077e925dca)
- **Base:** origin/main 8d930c30bb484bfe883ba1dc3d0522ef009816e7, the N-1 v2 kit-docs commit
- **Kit review:** step-n-1-r1-kit-review-v2.md, sha256 dbdf9a143a66ff61ee70313242d1325c715f1a7090b21a08304a1d18929a9b39
- **Kit diff:** 0154f1ff6c8d73025b2d5b7e9695e75eccbf2857dbff471a5283826883f76168
- **Kit trial tree:** faea835a258eeafed4119dd67593674a40aab034

## Verdict

**OK.** No must-fix. OK to open the PR and merge.

The product diff from 8d930c30 to the code head is byte-identical to the v2 kit diff 0154f1ff. All 10 blobs match the v2 Files table. The same diff applied on ad003877 writes faea835a, and removing the kit docs from the code-head tree also writes faea835a. Size is 167. FLOOR is 1833. Gates rerun on the tip pass, including green 1833/0, both tsc runs, b2s 37 ok solo with check 11 at 0 resizes at 390 and 360, and f4b1 14 ok. Both browser smokes were run in this review. The demo-map digest is c6fefba2, so A2-1k holds and there are no phone rows. The 7 pins are unchanged. All 45 ramps rise strictly, and neon_cyan luma matches the memo. The handback sprite previews have 0 mismatched opaque pixels at 390 and 360. Done means for N-1 is met. No PR exists for this branch.

## Must-fix

None.

## 1. Refs, history and tree mapping

| Check | Result |
| --- | --- |
| origin/main | 8d930c30bb484bfe883ba1dc3d0522ef009816e7, "docs(maker): N-1 r1 v2 kit guide, wording updates and QA kit reviews". Parent ad003877813a472fa7d61fafbd44a3a0fcde0260. The stated base is origin/main |
| ad003877..8d930c30 | Docs only. Modifies docs/maker/phase-1c4-checklist.md, docs/maker/phase-1c4-combat-first-order.md and docs/maker/phase-1c4-slice-plan.md. Adds docs/maker/steps/step-n-1.md, docs/qa/step-n-1-r1-kit-review.md and docs/qa/step-n-1-r1-kit-review-v2.md |
| Clone | Full history, not shallow. Anonymous clone of the public repo |
| Branch tip | 3a12f5adef22c18c0016ef5cf5e1e4dd3365fd82, "docs(handback): step N-1 r1". Parent is the code head. origin/step/n-1-r1-chatA is this tip |
| Code head | 66b63a57f482a4d10bd74af39fc48f4b25e17c29, tree 14a068c8cbd0aa98aabcac3d05fbb8077e925dca. Parent is 8d930c30 |
| Fast-forward | The branch fast-forwards from main. Two commits: code head, then handback |
| Product diff | git diff --abbrev=7 8d930c30 66b63a57 is byte-identical to the v2 kit reference diff, sha256 0154f1ff… |
| Outside the kit | Nothing outside the ten Files-table files changed between the base and the code head |
| Trial tree | The v2 diff applied on ad003877 writes faea835a258eeafed4119dd67593674a40aab034. Restoring the six docs paths above to their ad003877 state on the code-head tree also writes faea835a |
| Tip adds | Only handback/step-n-1/r1/: HANDBACK.md, changed-files.txt, stat.txt, and eight Sketchbook PNGs. No product file changes at the tip. changed-files.txt and stat.txt match the code diff |
| Identity | Author and committer of the base, the code head and the tip are G-TileEngine <G-TileEngine@users.noreply.github.com> |
| PR | Public GitHub API, pulls?state=all&head=G-TileEngine:step/n-1-r1-chatA: 0 pull requests. The latest pull requests are #254 and earlier, none for this branch |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Size | scripts/step-size.sh against 8d930c30: 167 changed lines (+156 −11), exit 0, 150-400: normal. G7 excludes the 1-line fixture, so the G7 count is 166 |
| FLOOR | 1828 to 1833 |
| Files table | All 10 blobs match: palette bfd10bf9, grammar 3c639989, FLOOR 12ac2f5e, n-1-ramps test 853e0d7d, re1a f72844ee, fixture 95e5523e, art1a 68f53a43, art1b1 8d38a860, sb-1b2b 83a9b7c0, tools palette 61e14b76. The ten sha256 values listed in HANDBACK.md match the shipped files |
| Pins | Unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| Box paths | The branch diff, both branch commit messages and the handback files have 0 hits for the raw path prefixes |
| Symlinks | No new symlink. The only symlink is tools/maker/catalogue.json, already on the base |

## 2. Gates rerun on the tip

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | completed through check:diff. 1833 tests, 1833 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo. check:floor OK (pass 1833, floor 1833). Both typechecks inside green printed no error. The five N-1 tests passed inside green |
| Focused | the six files named by the guide: exit 0, 30 pass, 0 fail |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 433 modules, 1457 dependencies, 0 violations. In-green depcruise is src only: 225 modules, 664 dependencies |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0, base 8d930c30, on the tip and on the code head |
| b2s, solo | exit 0. 37 ok, 0 FAIL, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, 0 FAIL, SMOKE PASS |
| Recipes | 31 recipes at tiles 32 and 48, plus the pelican: 64 bake lines, byte-identical between 8d930c30 and the tip |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on the base and the tip. No play-stage or render file changed. A2-1k holds, so no phone rows |

## 3. Palette and Done means

Both palette files parse to the same content, 45 ramps. The first 38 ramps are unchanged, and chimney stays index 37. The new ramps are indices 38–44: neon_cyan 6, neon_magenta 5, neon_amber 5, neon_lime 5, asphalt_night 6, indigo_robe 5, teal 2. They have 34 stops. RECIPE_V2_RAMPS appends the same seven names and step counts.

neon_cyan is #0b2238, #125070, #1ea8c8, #4fd8f0, #48f4ff, #e8fdff. Rec.709 integer luma 31 < 69 < 141 < 189 < 208 < 249, matching the memo. #48f4ff is step 4, 0-based.

All 45 ramps in both palette files rise strictly, with no #000000 or #ffffff.

| Done means | Result |
| --- | --- |
| 1. Seven ramps in both palettes and RECIPE_V2_RAMPS, same order and stops; count assertions 38 to 45 | Met. The four named count assertions go from 38 to 45 |
| 2. A test checks strict dark-to-light luma for every ramp in both palette files | Met. The N-1 luma test passed |
| 3. Existing ramps and the 31 recipe bakes stay byte-identical | Met. First 38 ramps unchanged. 64 bake lines identical to the base |
| 4. Fixture uses every new stop, bakes, lint score 100, paletteLock pass; off-palette fails | Met. Fixture lint score 100. The fixture test passed |
| 5. Both readers accept every new ramp and reject an unknown ramp | Met. Covered by the fixture test, which passed |
| 6. Gates, FLOOR 1833, b2s 37, f4b1 14, A2-1k, 7 pins | Met, as in section 2 |
| 7. Visual evidence at 390×844 and 360×800 | Met by the kit images already reviewed, and by the eight handback screenshots checked below |

## 4. Visual check

The eight handback PNGs are deviceScaleFactor 3: 1170×2532 for 390×844, and 1080×2400 for 360×800. They were decoded and viewed.

The fixture preview is Neon Ramps v1, 34×22 at 4×, with the ramp columns. The Fantasy preview is Stone Lantern (Pagoda) v2, 23×30 at 4×. The palette shots show Locked palette, 45 ramps, used here, with steel8, chimney, neon_cyan and neon_magenta. The palette-end shots show neon_lime, asphalt_night, indigo_robe and teal, and 45 ramps. Zoom is 4×. Grid and Foot are off.

Aligned on the half-CSS-pixel box origins named in the handback, every 12-pixel screen block of an opaque art pixel is one colour, equal to the bake:

| Preview | Opaque pixels | Mismatched opaque pixels |
| --- | --- | --- |
| Fixture at 390 | 352 | 0 |
| Fixture at 360 | 352 | 0 |
| Fantasy at 390 | 365 | 0 |
| Fantasy at 360 | 365 | 0 |

Transparent art pixels show only the checker background. The kit 1x fixture PNG matches the fixture bake, and the kit fantasy before and after 1x PNGs match the stone-lantern@2 bake, 0 differing pixels.

## 5. Docs tick

The wording patch 28f8c5ac… is already on current main. The three docs files on 8d930c30 are byte-identical to those files on ad003877 after the wording patch. git apply --check of the wording patch on current main therefore fails, because the old lines are already replaced. That is not a missing wording change.

The tick f5c0893f… applies on current main. It checks checklist line 32 and adds the placeholders "(merged PR #<PR> `<SHA>`, FLOOR 1833)". Plan line count stays 400. Checklist stays 164.

## 6. Handback wording

HANDBACK.md is 112 lines, sha256 35e08122cffc7eadf1bd09b766f48d1de7bac1c9864f3ca30ad062dcaabffb17. It matches the code on the base, the code head, the tree, the ten blobs, size 167, FLOOR 1833, green 1833/0, focused 30/30, depcruise 433/1457, the demo digest, the pins, and the sprite boxes. It says the code tree is not the EA trial tree because the branch includes the kit docs. That is correct.

Wording drift, non-blocking:

- The header says "PR: opened by Chief Of Staff from the branch". No pull request exists for step/n-1-r1-chatA. Read as a statement of who opens the PR, it is the usual handback line. Read as a claim that a PR was opened, it is not true.
- The tree check says: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. Those two commands give the code head and the code tree only when HEAD is the handback commit. On the code commit, HEAD^ is the base. The named tree 14a068c8 is the code-head tree, and it matches.

Other notes, non-blocking:

- The tip adds eight Sketchbook PNGs as well as the three text files. All eleven paths are under handback/step-n-1/r1/, so the tip adds only the handback.
- The handback says node_modules was already installed, so npm ci was not re-run for its own gates. This review ran npm ci on a fresh clone.
- The green section quotes the in-green dependency line of 225 modules and 664 dependencies, and separately reports 433 modules and 1457 dependencies for depcruise src tools. Both match this rerun.
- The handback says each palette row was scrolled on its own, so the y positions are not the guide's y column. The row sizes it gives are 338 × 34 at 390 and 308 × 34 at 360.

## 7. Build law

- One clock: no requestAnimationFrame, timer or clock change.
- UNIT and TILE: unchanged.
- No copied chess trees.
- Own entry and pack: no new entry or pack.
- Scope: the ten Files-table files, plus the handback folder at the tip. No docs, data, goldens, scripts or pin changed in the product diff.
- Non-UI data step. The Sketchbook palette shows the new ramps because the palette data changed, not because Sketchbook UI logic changed.

## Repro

1. Confirm origin/main is 8d930c30 and that ad003877..8d930c30 changes only docs.
2. Compare git diff --abbrev=7 8d930c30 66b63a57 with the v2 kit reference diff. Apply that diff on ad003877 and compare the written tree with faea835a.
3. From the code-head tree, restore the six docs paths changed in ad003877..8d930c30 to ad003877, and compare the written tree with faea835a.
4. Compare the ten code-head blobs with the guide Files table. Run bash scripts/step-size.sh 8d930c30.
5. On the clean tip, npm ci, npm run green, the six focused test files, both tsc commands, eslint, depcruise src tools, check-law, check-state and check-diff.
6. Run the b2s smoke alone, then f4b1.
7. Compare the 31 recipe bakes and the demo-map digest with 8d930c30.
8. Check both palette files for 45 strictly rising ramps and the neon_cyan luma.
9. Decode the eight handback PNGs, align the fixture and Fantasy boxes, and compare opaque art pixels with the bakes.
10. git apply --check the wording patch on 8d930c30, then apply the tick on 8d930c30 and read checklist line 32.
11. Query the public pulls API for head G-TileEngine:step/n-1-r1-chatA.
12. git diff --name-only 66b63a57 3a12f5ad and confirm every path is under handback/step-n-1/r1/.
