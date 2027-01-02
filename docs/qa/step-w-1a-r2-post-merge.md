# Step W-1a r2 Post-Merge Check — PR #257, art-recipe v2 clips and idle/walk atlas bake

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Checked commit:** origin/main 07e873049b562073fa28ff0ca665ca111d1b8416
- **Setup:** fresh anonymous full-history clone over HTTPS, temporary files in a separate folder beside the clone, and the system Chrome.

## Verdict

**PASS.** Every reference claimed for PR #257 matches. The merged tree equals the reviewed tip tree, and the only change after the merge is the W-1a r2 build review. All gates, both browser smokes, the loop and atlas checks, N-1 and P-2 behaviour, and the recipe and golden regressions pass.

## 1. Refs and trees

| Check | Result |
| --- | --- |
| PR #257 | Public GitHub API: closed, merged true, merged at 2027-01-02 02:57:31 Europe/London. Base main, head step/w-1a-r2-chatA at 7440bc66, merge commit 44da265a |
| Merge | 44da265aba8e31310538b0c413bd95566baa9309, "Merge PR #257: Phase 1c.4 W-1a r2: recipe clips format and idle/walk atlas". Tree **0a95d76a63860347d2d4faa727d202908d18cd25** |
| Parents | First: a43fae0543ff7791e95a9f3af260a486f1ca9938. Second: reviewed tip 7440bc66742ece822e3808cb4d3d8bd814261abf. True merge with two parents |
| Pre-merge main | a43fae05 has the kit base 644bf4afc8309a6ef96088be4b3ac88c51da5165 as its only parent and adds only docs: the W-1a guide, the CN-043 wording updates and the four kit reviews |
| Reviewed tip | 7440bc66742ece822e3808cb4d3d8bd814261abf, parent is the code head. Tree **0a95d76a63860347d2d4faa727d202908d18cd25**, **equal to the merged tree**. git diff between the tip and the merge is empty |
| Code head | 763dc9b6ad85e2d47e2e488db55d899ba7a9d711, parent a43fae05. Tree **a41ab2eaaafe87e6a293d54e6cf47f1efca09a4e** |
| Reviewed diff | git diff --abbrev=7 a43fae05 763dc9b6 is byte-identical to the r2 v2 kit diff, sha256 0a0653d42e7f12ab72516561a812258313b98614b58d4ffa8991ac2eef298ae5 |
| Recomputed trees | In a separate index, 644bf4af plus the kit diff writes the kit trial tree 9412b119417b21bb5e6e8721fdf70e8d01386573. The same diff on a43fae05 writes a41ab2eaaafe87e6a293d54e6cf47f1efca09a4e. git merge-tree --write-tree on the two parents writes 0a95d76a |
| Handback | The tip adds only 5 files under handback/step-w-1a/r2/: HANDBACK.md, changed-files.txt, stat.txt and two atlas PNGs. HANDBACK.md sha256 9ea5519899452c6385219297fe28968c9d6f93c391bb83636138775fdbec297a, as reviewed. changed-files.txt and stat.txt equal the code diff |
| Identity | Author and committer of the base, code head, tip, merge and main are G-TileEngine <G-TileEngine@users.noreply.github.com> |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7 at the start and at the end, unchanged |

### Docs commit after the merge

07e873049b562073fa28ff0ca665ca111d1b8416, "docs(qa): add step W-1a r2 build review", has the merge 44da265a as its only parent. Its tree is c9589a2d420f8391784fdd68b79c8f81ba0a225a. It adds only docs/qa/step-w-1a-r2-build-review.md.

| File on main | Blob | SHA-256 |
| --- | --- | --- |
| docs/qa/step-w-1a-r2-build-review.md | e383fddb81a1e83aeec11e242aa3e23642251aa8 | e6991db0482584353dc102da62453f846afc473484a36fefc0d60302d905572d |
| docs/qa/step-w-1a-r1-kit-review.md | 01f04c03e579132877f34965c206d901b8e4fc67 | aecc501cc33a12b68a69e0400e9df933581d43aafea0a6f91c6d6dd8879f6ee2 |
| docs/qa/step-w-1a-r1-kit-review-v2.md | 1e35005e750b289ff10e608b37924c85a7980c2b | e8f603f2a3fb343c1f12b72dd1aecb5f5a0fca226b55b128ec72b9dd18fb0404 |
| docs/qa/step-w-1a-r2-kit-review.md | 3652dceda2bc6c402fdc8e046ae872f342524e3f | 6a0720584c554ce2005932bfb9ec85a84871edc7bbce500c26b0a1435912008f |
| docs/qa/step-w-1a-r2-kit-review-v2.md | bc9835bcb4348f27ce010abd09f5c55db0f4009e | 3b6cc4f92306b52a0440e0135588589e026215807699bc613163459ee1178f90 |
| docs/maker/steps/step-w-1a.md | e95c081794489353d821ec2ae9ed8d2fa45d8eab | 7ab9bfb3fe52a79d7c762247f0a74443790899cea00862fe67693fbbc71d325b |

- Every file above is byte-identical to its shared copy.
- The four W-1a kit reviews and the r2 v2 guide are unchanged from a43fae05 through the code head, the tip, the merge and current main.
- The merge-to-main difference is exactly the build review. **No src or test file changed after the merge**, and neither did any tools, data, script or package file.

### Merged files and build law

| File | Base blob | Merged blob | Lines |
| --- | --- | --- | --- |
| src/art/index.ts | 63cf6060a6a2f8ee6289e9421f21e1ce2799726d | 4ebc2bd5c95020b6e0b457fb9941f4a3f9ff92cb | +1 −0 |
| src/art/recipe-clips.ts | new | f8b9d6661316d5599c8f297e062f2182954fa452 | +108 −0 |
| src/project/read/recipe.ts | 42c1e7145ac3a64fb24816d071c726d4424234c8 | 058e676551b125ee1a45ab3d74fdfff288e45179 | +18 −2 |
| src/types/art-recipe-v2-grammar.ts | 5f8c0e20a88894834e3aaa32ac1dd2a14bf90cda | d2c1caebdfa3fffa645053395c0653af316dd0e2 | +83 −3 |
| tests/FLOOR | c5a86fa8bb561d8ec9b0f893ab9be4bf8e525099 | f625eb6ab6abaebfe94176fa9c5ad9b74e049598 | +1 −1 |
| tests/art/w-1a-recipe-clips.test.ts | new | d658ff7e9b32f8fd45e5101dda1036da29a85dfd | +173 −0 |
| tests/fixtures/recipe-parity/cases.json | 4c85d146c09e815880ff4d1c1cfc4f78c7e9ae51 | a682b3076cf9ae67434045e672695fb95d3fcef7 | +7 −1 |
| tests/fixtures/w-1a/synthetic-clips.json | new | 3b37bd041dc4e3650a9cde5fcddcc869af9d742c | +1 −0 |
| tests/fixtures/w-1a/synthetic-noclips.json | new | e1a0bd86d01086cd4e4bc8871028627940b199bb | +1 −0 |

- All 9 files are identical at the code head, the reviewed tip, the merge, current main and in the working tree, and match the Files table in docs/maker/steps/step-w-1a.md. The nine sha256 values in HANDBACK.md match the shipped files.
- The code commit against a43fae05 changes 400 lines (+393 −7). G7 excludes synthetic-clips.json 1, synthetic-noclips.json 1 and recipe-parity cases.json 8 (+7 −1), 10 fixture lines, so the counted size is **390**. That passes the 400 counted cap, leaving 10 counted lines and, as noted in the kit review, effectively no headroom.
- **Permanent pins unchanged (7/7)** at 644bf4af, a43fae05, the code head, the reviewed tip, the merge, current main and in the working tree: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a (4/4 verify), .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99.
- **Build law:** the added product lines contain no requestAnimationFrame, timer, clock, Math.random, network call, storage access or chess reference. UNIT and TILE pipes are unchanged. No copied chess trees and no new entry or pack. The only product files are src/art/index.ts, src/art/recipe-clips.ts, src/project/read/recipe.ts and src/types/art-recipe-v2-grammar.ts. The new Map in the bake is local to one bake and is used for deduplication. RECIPE_ATLAS_CACHE_MAX = 32 is declared and unused; no atlas cache or LRU was added (Law 13). No W-1b runtime, loader or export wiring was added. git diff --check from a43fae05 to 07e87304 is clean.
- **Symlinks and box paths:** the only symlink is the pre-existing tools/maker/catalogue.json. box-paths.ts passes on the handback, the five review docs and the tick folder. A raw grep of the full diff from a43fae05 to 07e87304 and of the commit messages finds 0 hits.

## 2. Automated gates on main 07e87304

| Gate | Result |
| --- | --- |
| npm ci | exit 0, 135 packages added |
| npm run green | exit 0; **1843 tests, 1843 pass, 0 fail**, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1843, floor 1843) |
| tests/FLOOR | 1839 before the merge, **1843** on main: 1839 plus the 4 W-1a tests |
| Focused | node --test on tests/art/w-1a-recipe-clips.test.ts and tests/recipe-parity.test.ts: exit 0, **6 tests, 6 pass, 0 fail**. Four are W-1a tests and two are recipe-parity tests |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 434 modules, 1462 dependencies, 0 violations. In-green depcruise: 226 modules, 669 dependencies |
| check-law | exit 0; check:law OK (src) |
| check-state | exit 0; check:state OK (src) |
| check-diff on main | exit 0; findings 0 |
| check-diff against a43fae05 | exit 0; findings 0 |
| check-diff against 44da265a | exit 0; findings 0 |

Browser smokes ran after all automated gates and bake probes, one at a time. No other test run or browser smoke was running when each started, and each used a free port.

| Smoke | Result |
| --- | --- |
| b2s, port 9761 | **One solo run, exit 0; 37 ok, 0 fail, SMOKE PASS.** No rerun needed |
| b2s check 11 at 390 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1216×2048 unchanged, **2D canvas resizes 0** |
| b2s check 11 at 360 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1088×1920 unchanged, **2D canvas resizes 0** |
| f4b1, port 9762 | exit 0; **14 ok, 0 fail, SMOKE PASS** |

## 3. Clips, goldens and regressions

**Loop:** baking tests/fixtures/w-1a/synthetic-clips.json after deleting loop from idle and walk_down exports **loop: true** for both clips. Setting both to **loop: false** exports **false** for both. Explicit true exports true. src/art/recipe-clips.ts line 94 emits loop as `clip.loop ?? RECIPE_CLIP_DEFAULTS.loop`. Baking did not rewrite the input documents. The stored fixture itself declares loop true.

**Atlas:** the fixture bakes into one **96×28** atlas, RGBA sha256 5788c29da2a6972905673982d3a3b00cf000780f972b66a38bbcceafaf992c7d. A repeat bake is byte-identical. idle_0 is 24×28 at x 0, walk_down_0 is 36×28 at x 24, and walk_down_1 is 36×28 at x 60. Each atlas crop differs **0 px** from its separately baked frame. Anchor is [12, 26], and walk_down exports offsets [[-6, 0], [-5, -1]].

**Screenshots:** the two handback PNGs stored on main were decoded and viewed. They are 1170×2531 for 390×844 and 1080×2399 for 360×800. Both show the label "idle + walk_down atlas 96x28" and the three figures: idle, then the two walk_down poses.

**Recipes and goldens:** 31 existing recipes baked at tiles 32 and 48 give **62 bakes**. All are byte-identical between base a43fae05 and main 07e87304, including the full baked result. The combined golden digest is **9e22cbae5b10872545dd3522a22ddfbc2745606dac0b5b810e70f128fc1fe7d2** on both, the same as at the P-2 post-merge check. The pelican at tiles 32 and 48 is identical as well.

The 62 entries in tests/fixtures/p-2/existing-recipes.sha256 were recomputed on base and main: **62 checked, 0 differences** in bake, lint and Roll 4 on either commit.

| Golden | SHA-256, same on base and main |
| --- | --- |
| v1 moss-crate | 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 |
| moss-crate lifted to v2 | 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 |
| CRATE_32 | 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88 |
| CRATE_48 | 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984 |

No stored data or golden file changed between a43fae05 and main. The only new PNGs are the two handback screenshots.

**N-1 ramps:** **45 ramps unchanged.** src/art/palette.json stays bfd10bf9029ec9a94ed5ac4c4ce056827655d529 and tools/art-bake/palette.json stays 61e14b76fc939f497f3f354d27336d9621fee3b1, byte-identical from N-1 main 79f552f8 through the W-1a base, tip, merge and current main. Both files parse to the same 45 ramps. RECIPE_V2_RAMPS is identical between base and main.

**P-2 behaviour:** src/art/recipe-bake.ts and src/art/recipe-vary.ts are unchanged. deriveVaryMaterials at seed 0 returns the authored materials. At tiles 32 and 48, the vary fixture at seed 0 and with the seed omitted, the same fixture without vary.materials at seed 0 and with the seed omitted, and the original hooded-mage fixture at seed 0 all give SHA-256 9cd67c270b91220e0e0bb8d6bb1ff95c00fc11c80117e4dd811228e867f430dd.

| Base seed | Variant 1 | Variant 2 | Variant 3 | Variant 4 |
| --- | --- | --- | --- | --- |
| 0 | team_blue / water, 59671488d737 | team_blue / glow, 9cd67c270b91 | team_blue / glow, 9cd67c270b91 | team_blue / glow, 9cd67c270b91 |
| 10 | petal_purple / glow, 5e057a1bab37 | team_blue / petal_pink, 094a09fc60f0 | team_blue / glow, 9cd67c270b91 | team_red / glow, 5a20258485cb |

The cells show robe / orb and the start of the bake hash. Rolling the same base seed again gives the same four variants. Both readRecipeDoc and validateArtRecipe accept the valid fixture and reject an unknown vary key, an unknown top-level key, an undeclared material, an unknown ramp, an empty choice list and 17 choices, without changing the stored document. The full probe output is identical on base and main and matches the P-2 post-merge check.

**Demo map:** objectsWithRecipes on data/templates/demo.tileproj gives **c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da**, 4 objects, on both base and main. No render, frame, play-stage or runtime file changed. b2s check 17 finds the drawn play-stage picture 0 px off at 390 and at 384. A2-1k holds, so no phone rows are required.

The step is non-UI and adds no Maker or play-stage surface, so no separate UI smoke was run.

## 4. Checklist tick

- w-1a-r2-docs-v2/checklist-tick-w-1a-after-merge.patch, sha256 438d123ffa3453f13391359ad0548fb06f93ebfe68a5f42c9f958b8716616d58, matches its SHA256SUMS (5a5d1c3f44cf465015c64320708fdb2dfe9f345801eb66514f3a6e080c98425e).
- The wording patch w-1-wording-cn-043.patch, sha256 e3e3bb207e5ef280834f81bbbc549dcc8de3f998e4d987138860831ca72c6c4d, is already on main: git apply --reverse --check on 07e87304 exits 0.
- **The tick has no placeholders.** The only angle-bracket text is the pre-existing description term `walk_<direction>`.
- On 07e87304, git apply --check exits 0 for the tick as given. It was applied only to a separate index. It changes only docs/maker/phase-1c4-checklist.md (+1 −1). Line 39 becomes `- [ ] **W-1** (Part 1 W-1a merged; Part 2 W-1b open) — …`. This marks W-1a merged and leaves the W-1 checkbox unchecked, so W-1 stays open. No other text on that line or in the file changes. The checklist stays 164 lines and the plan stays 400. The shared patch was left unchanged.

## 5. End state

Remote main was 07e873049b562073fa28ff0ca665ca111d1b8416 at the start and at the end. gh-pages was still d1ba6d570ada9bb02cd916067ec0ef78e9d243c7. The working tree remained clean.

## 6. Non-blocking notes

1. scripts/step-size.sh on current main against a43fae05 reports 543 changed lines because it also counts the 143-line build review. The product step itself is 400, or 390 without the fixture lines.
2. npm ci reported 10 vulnerabilities (9 moderate, 1 critical). package.json and package-lock.json are unchanged by this merge.
3. As recorded in the build review, the two handback screenshots are one pixel shorter than the device-scale viewport height, and the drawn canvas does not match the CSS box written in HANDBACK.md. The atlas bytes and the frame comparisons pass.

**PASS.**
