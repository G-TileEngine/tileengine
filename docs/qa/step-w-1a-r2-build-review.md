# Step W-1a r2 Build Review — ChatA handback, recipe clips format and idle/walk atlas

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Branch:** step/w-1a-r2-chatA
- **Tip:** 7440bc66742ece822e3808cb4d3d8bd814261abf (tree 0a95d76a63860347d2d4faa727d202908d18cd25)
- **Code head:** 763dc9b6ad85e2d47e2e488db55d899ba7a9d711 (tree a41ab2eaaafe87e6a293d54e6cf47f1efca09a4e)
- **Base:** origin/main a43fae0543ff7791e95a9f3af260a486f1ca9938, the W-1a r2 v2 kit-docs commit
- **Kit review:** step-w-1a-r2-kit-review-v2.md, sha256 3b6cc4f92306b52a0440e0135588589e026215807699bc613163459ee1178f90
- **Kit diff:** 0a0653d42e7f12ab72516561a812258313b98614b58d4ffa8991ac2eef298ae5
- **Kit trial tree:** 9412b119417b21bb5e6e8721fdf70e8d01386573

## Verdict

**OK.** No must-fix. OK to open the PR and merge.

The product diff from a43fae05 to the code head is byte-identical to the kit diff 0a0653d4. All 9 blobs match the kit Files table. Applied on 644bf4af the diff writes 9412b119. Applied on a43fae05 it writes a41ab2ea, the code-head tree. Size is 400 raw and 390 counted. FLOOR is 1843. Gates rerun on the tip from a fresh npm ci pass, including green 1843/0, both tsc runs, b2s 37 ok solo with check 11 at 0 resizes at 390 and 360, and f4b1 14 ok. Both browser smokes were run in this review. The demo-map digest is c6fefba2, and the 62 goldens and recipe bakes are byte-identical to the base, so A2-1k holds and there are no phone rows. The 7 pins are unchanged. N-1's 45 ramps and P-2 behaviour are preserved. The loop fix holds: an absent loop exports true, and explicit false stays false. The atlas is 96×28, and each frame differs 0 px from its separate bake. The handback PNGs were decoded and viewed. No W-1b runtime wiring or atlas cache was added. Done means for W-1a is met. No PR exists for this branch.

## Must-fix

None.

## 1. Refs, history and tree mapping

| Check | Result |
| --- | --- |
| origin/main | a43fae0543ff7791e95a9f3af260a486f1ca9938, "docs(maker): W-1a r2 v2 kit guide, CN-043 wording updates and QA kit reviews". Parent 644bf4afc8309a6ef96088be4b3ac88c51da5165. The stated base is origin/main |
| 644bf4af..a43fae05 | Docs only. Modifies docs/maker/phase-1c4-checklist.md, docs/maker/phase-1c4-combat-first-order.md and docs/maker/phase-1c4-slice-plan.md. Adds docs/maker/steps/step-w-1a.md, docs/qa/step-w-1a-r1-kit-review.md, docs/qa/step-w-1a-r1-kit-review-v2.md, docs/qa/step-w-1a-r2-kit-review.md and docs/qa/step-w-1a-r2-kit-review-v2.md. The step guide on main equals the kit guide 7ab9bfb3 |
| Clone | Full history, not shallow. Anonymous clone of the public repo |
| Branch tip | 7440bc66742ece822e3808cb4d3d8bd814261abf, "docs(handback): step W-1a r2". Parent is the code head. The remote branch is this tip |
| Code head | 763dc9b6ad85e2d47e2e488db55d899ba7a9d711, tree a41ab2eaaafe87e6a293d54e6cf47f1efca09a4e. Parent is a43fae05 |
| Fast-forward | The branch fast-forwards from main. Two commits: code head, then handback |
| Product diff | git diff --abbrev=7 a43fae05 763dc9b6 is byte-identical to the kit reference diff, sha256 0a0653d4 |
| Outside the kit | Nothing outside the nine Files-table files changed between the base and the code head |
| Trial trees | The kit diff applied on 644bf4af writes 9412b119417b21bb5e6e8721fdf70e8d01386573. Applied on a43fae05 it writes a41ab2eaaafe87e6a293d54e6cf47f1efca09a4e |
| Tip adds | Only handback/step-w-1a/r2/: HANDBACK.md, changed-files.txt, stat.txt, atlas-390x844.png and atlas-360x800.png. changed-files.txt and stat.txt match the code diff |
| Identity | Author and committer of the base, the code head and the tip are G-TileEngine <G-TileEngine@users.noreply.github.com> |
| PR | Public GitHub API, pulls?state=all&head=G-TileEngine:step/w-1a-r2-chatA: 0 pull requests. The latest pull request is #256, none for this branch |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Size | scripts/step-size.sh against a43fae05: 400 changed lines (+393 −7), exit 0, 150-400: normal. G7 excludes synthetic-clips.json 1, synthetic-noclips.json 1 and the cases.json change of 8 lines (7 added, 1 removed), 10 lines, so the counted size is 390 |
| FLOOR | 1839 to 1843 |
| Files table | All 9 blobs match: grammar d2c1caeb, recipe.ts 058e6765, recipe-clips.ts f8b9d666, index.ts 4ebc2bd5, w-1a test d658ff7e, synthetic-clips.json 3b37bd04, synthetic-noclips.json e1a0bd86, cases.json a682b307, FLOOR f625eb6a. The nine sha256 values listed in HANDBACK.md match the shipped files. Fixture sha256 values match the guide: synthetic-clips aa2b4d2a, synthetic-noclips 8e6228ea |
| Pins | Unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| N-1 palettes | src/art/palette.json bfd10bf9 and tools/art-bake/palette.json 61e14b76, unchanged. RECIPE_V2_RAMPS still lists 45 ramps |
| Box paths | The branch diff and both branch commit messages have 0 hits for the raw path prefixes |
| Symlinks | No new symlink. The only symlink is tools/maker/catalogue.json, already on the base |

## 2. Gates rerun on the tip

| Gate | Result |
| --- | --- |
| npm ci | exit 0, fresh install |
| npm run green | completed through check:diff. 1843 tests, 1843 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo. check:floor OK (pass 1843, floor 1843) |
| Focused | tests/art/w-1a-recipe-clips.test.ts and tests/recipe-parity.test.ts: exit 0, 6 tests, 6 pass, 0 fail. Four are W-1a tests |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 434 modules, 1462 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0, base a43fae05, on the tip |
| b2s, solo | exit 0. 37 ok, 0 FAIL, SMOKE PASS. No other browser process was running, and the port was free. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, 0 FAIL, SMOKE PASS. Run after b2s, with no other browser process |
| Goldens and recipes | 62 bake entries, byte-identical between a43fae05 and the tip. The pinned existing-recipes list: 62 checked, 0 differences in bake, lint and Roll 4 |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on the base and the tip. No play-stage or render file changed. A2-1k holds, so no phone rows |

## 3. Behaviour

| Check | Result |
| --- | --- |
| Loop fix | Pass. The fixture stores loop true on idle and walk_down. With loop deleted, both exported clips have loop true. With loop set to false, both exported clips have loop false. The stored documents were not rewritten by the bake |
| Atlas | Pass. bakeRecipeClips of synthetic-clips.json is 96×28, sha256 5788c29da2a69729…, and a repeat bake is byte-identical. Frames: idle_0 24×28 at x 0, walk_down_0 36×28 at x 24, walk_down_1 36×28 at x 60. Each atlas crop differs 0 px from the separately baked frame |
| P-2 | Pass. deriveVaryMaterials at seed 0 returns the authored materials. Base seed 0 gives four variants with 2 distinct bakes. Base seed 10 gives four distinct bakes |
| W-1b | Pass. No src/runtime, play-stage, Maker loader or Export loader file changed. RECIPE_ATLAS_CACHE_MAX = 32 is declared in the grammar file and is not read anywhere. There is no createRecipeAtlasCache and no LRU |

## 4. Done means

| Done means | Result |
| --- | --- |
| Shared CN-043 clips validation in the grammar and the project reader, including the caps | Met. The product blobs are the kit blobs, and the cap test passed |
| Pure packShelf and bakeRecipeClips, shelf-packed atlas, shared repeated frames, timing, W1-R2a offsets, repeat bakes identical | Met. The atlas test passed, and the repeat bake matched |
| Synthetic fixtures pinned; idle and walk_down bake into one 96×28 atlas with 0 pixel diff; clip-less recipe unchanged | Met. Fixture hashes match. Frame diffPx is 0 |
| Over 64 frames, over 16 clips, over 1024 atlas, over 256 KiB raw, and compact over 64 KiB refused; whitespace-padded compact under 64 KiB accepted | Met. The cap test passed |
| Law 10 read, bake and save, including invalid hitStop and unknown clip key | Met. The Law 10 test passed |
| New keys absent: goldens, BG-1a bakes, demo-map bakes, and 62 existing recipe rows byte-identical | Met, as in section 2 |
| A2-1k, depcruise, green FLOOR 1843, decoded-pixel comparison, DOM boxes and screenshots at 390×844 and 360×800 | Met. Gates pass. The kit visual evidence was already reviewed. The handback atlas screenshots are checked below |

## 5. Handback images

The two handback PNGs were decoded and viewed. They show the label "idle + walk_down atlas 96x28" and three figures on a black canvas, left to right: idle facing forward, walk_down with one arm forward, and walk_down with the other arm forward. The same three figures are on the kit visual sheets, which label each frame diffPx 0.

The PNG sizes are 1170×2531 and 1080×2399, one pixel short of 390×844 and 360×800 at deviceScaleFactor 3. The black canvas is about 342×99 device pixels at 390 and about 317×92 at 360, not the 864×252 that a 288×84 CSS box at deviceScaleFactor 3 would give. The handback table says the canvas CSS box is 16, 48, 288 × 84 at both sizes. That box does not match the decoded screenshots.

The opaque atlas colours are present in both screenshots. Sampling the centre of each opaque atlas pixel finds a match: scale about 3.6 from origin 18, 56 at 390, and scale about 3.3 from origin 17, 52 at 360. At those centres, idle_0, walk_down_0 and walk_down_1 each have 0 mismatches. The block edges are not uniform, which fits a non-integer display scale. The separate-bake comparison on the tip itself is diffPx 0 for all three frames.

The box mismatch is a wording and capture note, not a product failure. The atlas bytes and the frame diffs are the Done means check, and they pass.

## 6. Docs tick

The wording patch e3e3bb20 is already on current main. The three docs files on a43fae05 are byte-identical to those files on 644bf4af after the wording patch. git apply --check of the wording patch on current main fails, because the old lines are already replaced. That is not a missing wording change.

The tick 438d123f applies on current main a43fae05. It changes one checklist line. The W-1 checkbox stays unchecked, and the line gains "(Part 1 W-1a merged; Part 2 W-1b open)". That ticks W-1a only and leaves W-1 open. The tick has no `<PR>` or `<SHA>` placeholders. Plan stays 400 lines. Checklist stays 164.

## 7. Handback wording

HANDBACK.md is 111 lines, sha256 9ea5519899452c6385219297fe28968c9d6f93c391bb83636138775fdbec297a. It matches the code on the base, the code head, the tree, the nine blobs, size 400 and counted size 390, FLOOR 1843, green 1843/0, focused 6/6, depcruise 434/1462, the demo digest, the pins, the fixture hashes and the atlas sha prefix 5788c29da2a69729.

Wording drift, non-blocking:

- The header says "PR: opened by Chief Of Staff from the branch". No pull request exists for step/w-1a-r2-chatA. Read as a statement of who opens the PR, it is the usual handback line. Read as a claim that a PR was opened, it is not true.
- The tree check says `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. Those commands give the code head and the code tree only when HEAD is the handback commit. The named tree a41ab2ea is the code-head tree, and it matches.
- The visual table gives the canvas CSS box as 16, 48, 288 × 84 at both sizes. The decoded screenshots do not show that box, as in section 5.
- The handback says node_modules was already installed, so npm ci was not re-run for its own gates. This review ran npm ci on a fresh clone, and green was 1843/0. The reused install does not matter for this verdict.

Other notes, non-blocking:

- The handback says `RECIPE_ATLAS_CACHE_MAX = 32` is an unused constant in the grammar file, inside the expected blob, and is not a cache. That matches this review.
- After the code commit, the handback reports check-diff against 644bf4af, findings 0. This review ran check-diff against a43fae05, findings 0.

## 8. Build law

- One clock: no requestAnimationFrame, timer or clock change in the product diff.
- UNIT and TILE: unchanged.
- No copied chess trees.
- Own entry and pack: no new entry or pack.
- Scope: the nine Files-table files, plus the handback folder at the tip. No docs, data, goldens, scripts or pin changed in the product diff.
- Law 12: check-diff findings 0.
- Law 13: the atlas side cap is 1024. The cache constant is unused, and no cache was added.
- Non-UI step. No Maker UI file changed.

## Repro

1. Confirm origin/main is a43fae05 and that 644bf4af..a43fae05 changes only docs.
2. Compare git diff --abbrev=7 a43fae05 763dc9b6 with the kit reference diff. Apply that diff on 644bf4af and compare the written tree with 9412b119. Apply it on a43fae05 and compare the written tree with a41ab2ea.
3. Compare the nine code-head blobs with the guide Files table. Run bash scripts/step-size.sh a43fae05 and subtract the 10 G7 fixture lines.
4. On the clean tip, npm ci, npm run green, the W-1a test file plus recipe-parity, both tsc commands, eslint, depcruise src tools, check-law, check-state and check-diff.
5. Run the b2s smoke alone, then f4b1.
6. Compare the 62 goldens and recipe bakes, and the demo-map digest, with a43fae05.
7. Bake synthetic-clips.json, delete loop, then set loop false, and read the exported loop values.
8. Compare each atlas frame crop with the separately baked frame. Decode the two handback PNGs and view them.
9. git apply --check the wording patch on a43fae05, then apply the tick on a43fae05 and read the checklist W-1 line.
10. Query the public pulls API for head G-TileEngine:step/w-1a-r2-chatA.
11. git diff --name-only 763dc9b6 7440bc66 and confirm every path is under handback/step-w-1a/r2/.
