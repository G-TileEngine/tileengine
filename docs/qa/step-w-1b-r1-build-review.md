# Step W-1b r1 Build Review — ChatA handback, action clips, atlas cache and loader caps

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Branch:** step/w-1b-r1-chatA
- **Tip:** 4b67162a35cc0cb80a620a884aa282f41a9509c9 (tree 86b2cff302c986cc90365a42744946cc2109bf70)
- **Code head:** b7d15b6d2cbfa381f8bf65b925a0b99e8be1b9ae (tree d10e8f0f50af994aea511d8e879d9282e167edc5)
- **Base:** origin/main a5ec3387de2a40e0a728f750e1c2209f9c14031f, the W-1b r1 kit-docs commit
- **Kit review:** step-w-1b-r1-kit-review.md, sha256 c6811396d51e21220a1746e95b8cd4b4c486129b25668074fa16e44b460fe2b8
- **Kit diff:** b9d878687dfa9371ef5a18b06d4440122b84123e75293c3af49df37f62856867
- **Kit trial tree:** 61c085782c5c89db6bd6865668d5d255dd2942bd

## Verdict

**OK.** No must-fix. OK to open the PR and merge.

The product diff from a5ec3387 to the code head is byte-identical to the kit diff b9d87868. All 17 blobs match the kit Files table. Applied on 99b3ccd5 the diff writes 61c08578. Applied on a5ec3387 it writes d10e8f0f, the code-head tree. Size is 385 raw and 384 counted. FLOOR is 1847. Gates rerun on the tip from a fresh npm ci pass, including green 1847/0, both tsc runs, the focused set 41/41, b2s 37 ok solo with check 11 at 0 resizes at 390 and 360, and f4b1 14 ok. Both browser smokes were run in this review. The demo-map digest is c6fefba2, and the 62 goldens and recipe bakes are byte-identical to the base, so A2-1k holds and there are no phone rows. world-scene note() is still called only when the scene is not reused. The 7 pins are unchanged. N-1, P-2 and W-1a behaviour are preserved, including the loop default true and the W-1a 96×28 atlas. The action-clips atlas is 168×28, and each of the five frames differs 0 px from its separate bake. Both cache bounds are enforced. Done means for W-1b is met, and W-1 is fully met across W-1a and W-1b. No PR exists for this branch.

## Must-fix

None.

## 1. Refs, history and tree mapping

| Check | Result |
| --- | --- |
| origin/main | a5ec3387de2a40e0a728f750e1c2209f9c14031f, "docs(maker): W-1b r1 kit guide and QA kit review". Parent 99b3ccd5de75beecd9f7b4624be6ade609df0bae. The stated base is origin/main |
| 99b3ccd5..a5ec3387 | Docs only. Adds docs/maker/steps/step-w-1b.md and docs/qa/step-w-1b-r1-kit-review.md. The kit review on main equals the shared review c6811396 |
| Clone | Full history, not shallow. Anonymous clone of the public repo |
| Branch tip | 4b67162a35cc0cb80a620a884aa282f41a9509c9, "docs(handback): step W-1b r1". Parent is the code head. The remote branch is this tip |
| Code head | b7d15b6d2cbfa381f8bf65b925a0b99e8be1b9ae, tree d10e8f0f50af994aea511d8e879d9282e167edc5. Parent is a5ec3387 |
| Fast-forward | The branch fast-forwards from main. Two commits: code head, then handback |
| Product diff | git diff --abbrev=7 a5ec3387 b7d15b6d is byte-identical to the kit reference diff, sha256 b9d87868 |
| Outside the kit | Nothing outside the seventeen Files-table files changed between the base and the code head |
| Trial trees | The kit diff applied on 99b3ccd5 writes 61c085782c5c89db6bd6865668d5d255dd2942bd. Applied on a5ec3387 it writes d10e8f0f50af994aea511d8e879d9282e167edc5 |
| Tip adds | Only handback/step-w-1b/r1/: HANDBACK.md, changed-files.txt, stat.txt, atlas-390x844.png and atlas-360x800.png. changed-files.txt and stat.txt match the code diff |
| Identity | Author and committer of the base, the code head and the tip are G-TileEngine <G-TileEngine@users.noreply.github.com> |
| PR | Public GitHub API, pulls?state=all&head=G-TileEngine:step/w-1b-r1-chatA: 0 pull requests. The latest pull request is #257, none for this branch |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Size | scripts/step-size.sh against a5ec3387: 385 changed lines (+368 −17), exit 0, 150-400: normal. G7 excludes the 1-line fixture synthetic-action-clips.json, so the counted size is 384 |
| FLOOR | 1843 to 1847 |
| Files table | All 17 blobs match: index.ts c52db13f, recipe-cache.ts 869af0dc, recipe-clips.ts e7ac5a97, read/index.ts ff7fd5d6, project-recipes.ts ad33da52, recipe.ts 233c8d90, frames.ts e10dced0, render/index.ts 4cfa8885, types.ts 797d52a4, world-scene.ts 95682de3, FLOOR e1d33be0, w-1b test 611fbc96, synthetic-action-clips.json dca6b62d, bake-recipes.ts 576dc8fb, project-files.ts 863cf640, store.ts 1326d04c, play-stage art.ts 2164b02d. The seventeen sha256 values listed in HANDBACK.md match the shipped files. The action fixture sha256 is 4df0a54c, matching the guide |
| Pins | Unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| N-1 palettes | src/art/palette.json bfd10bf9 and tools/art-bake/palette.json 61e14b76, unchanged. RECIPE_V2_RAMPS still lists 45 ramps |
| Box paths | The branch diff has 0 hits for the raw path prefixes |
| Symlinks | No new symlink. The only symlink is tools/maker/catalogue.json, already on the base |

## 2. Gates rerun on the tip

| Gate | Result |
| --- | --- |
| npm ci | exit 0, fresh install |
| npm run green | completed through check:diff. 1847 tests, 1847 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo. check:floor OK (pass 1847, floor 1847) |
| Focused | W-1b, W-1a, RE1c1 cache, RE1c1 recipe doc, RE1c2 project recipe, recipe-parity, world-scene and RE1d recipe fixes: exit 0, 41 tests, 41 pass, 0 fail |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 434 modules, 1466 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0, base a5ec3387, on the tip |
| b2s, solo | exit 0. 37 ok, 0 FAIL, SMOKE PASS. No other browser process was running, and the port was free. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, 0 FAIL, SMOKE PASS. Run after b2s, with no other browser process |
| Goldens and recipes | 62 bake entries, byte-identical between a5ec3387 and the tip. The pinned existing-recipes list: 62 checked, 0 differences in bake, lint and Roll 4. No data or golden file changed, apart from the new W-1b fixture |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on the base and the tip. note() is still behind if (!reuse). A2-1k holds, so no phone rows |

## 3. Behaviour

| Check | Result |
| --- | --- |
| P-2 | Pass. deriveVaryMaterials at seed 0 returns the authored materials. Base seed 0 gives 2 distinct bakes. Base seed 10 gives four distinct bakes |
| W-1a atlas | Pass. synthetic-clips.json still bakes 96×28, sha256 5788c29da2a69729…, with the same three frames |
| Loop default | Pass. With loop deleted, both W-1a clips export loop true. With loop false, both export loop false |
| Action atlas | Pass. synthetic-action-clips.json bakes 168×28, sha256 ee775fa0c6820f5e…, and a repeat bake is byte-identical. Frames: idle_0 24×28 at x 0, slash_0 36×28 at x 24, slash_1 36×28 at x 60, walk_down_0 36×28 at x 96, walk_down_1 36×28 at x 132. Slash playback is [1, 2, 1], loop false, hitStop step. Each crop differs 0 px from the separately baked frame. Opaque counts: 248, 318, 343, 305, 305 |
| Cache entry bound | Pass. After 40 distinct refs, stats are entries 32, bytes 602112 |
| Cache byte bound | Pass. With maxBytes 20000, after 8 refs, stats are entries 1, bytes 18816, which is one 168×28 atlas and under 20000 |
| Cache isolation | Pass. Mutating a returned atlas does not change the next hit. The next hit hash equals the original ee775fa0 |

## 4. Done means

| Done means | Result |
| --- | --- |
| Action fixture bakes idle, slash and walk_down into one 168×28 atlas, slash deduplicated to [1, 2, 1], 0 pixel diff, Law 10 keeps stored text | Met. Frame diffs are 0. The W-1b atlas and warning test passed |
| Clip hitStop and offsets, defaults, whole-array rejection, mirror negates x only | Met. The runtime helper test passed |
| clipsOf preserves hitStop and offsets only when present | Met. Covered by the W-1b runtime test, which passed |
| world-scene emits clipHitStopInvalid and clipOffsetsInvalid once per sprite clip, silent on tilesets, stored values unchanged | Met. The warning test passed. note() stays non-reuse only |
| createRecipeAtlasCache enforces 32 entries and 32 MiB, with buffer isolation | Met, as in section 3 |
| 256 KiB pre-read and pre-parse checks wired through Maker store, parseProject, readProjectRecipes, Sketchbook and Export | Met. The loader test passed |
| A2-1k, depcruise, green FLOOR 1847, decoded-pixel comparison and screenshots | Met. Gates pass. The handback screenshots are checked below |
| W-1 across W-1a and W-1b | Met. W-1a format, caps and idle/walk atlas are unchanged, and W-1b adds action clips, warnings, the atlas cache and loader caps. Play-stage playback stays out of scope for W-2 |

## 5. Handback images

The two handback PNGs were decoded and viewed. Both show the label "idle slash walk atlas 168x28" and five figures on a black canvas, left to right: idle, slash with a pale blade to the left, slash with the blade to the right, and two walk_down frames.

The PNG sizes are 1170×2531 and 1080×2399, one pixel short of 390×844 and 360×800 at deviceScaleFactor 3. The black canvas starts near device 20, 58 at 390 and 18, 53 at 360.

Opaque atlas colours are present in both screenshots. At 360, the centre of every opaque atlas pixel matches at scale 2.2 from origin 18, 53: 0 mismatches of 1519. At 390, the centres match at scale 2.38 from origin 20, 57: 0 mismatches of 1519. The handback says the atlas was drawn nearest-neighbour at 2×, and the canvas CSS box is 16, 48, 336 × 56. The decoded display scale is close to 2, not an exact integer block, which fits the capture. The product comparison on the tip is diffPx 0 for all five frames.

## 6. Docs tick

The tick 2edcefaa applies on current main a5ec3387. It changes one checklist line. The W-1 checkbox changes from unchecked to checked, and the line becomes "(Part 1 W-1a merged PR #257 `44da265a`; Part 2 W-1b merged, `FLOOR` 1847)". That closes the W-1 row. The tick has no `<PR>` or `<SHA>` placeholders. Plan stays 400 lines. Checklist stays 164.

## 7. Handback wording

HANDBACK.md is 124 lines, sha256 b9d83229a4ed4105d8fdaa469bfcebdfb9af147adfdeb4d4bf1f15c141211a0d. It matches the code on the base, the code head, the tree, the seventeen blobs, size 385 and counted size 384, FLOOR 1847, green 1847/0, depcruise 434/1466, the demo digest, the pins, the fixture hash, and the five frame diffs.

Wording drift, non-blocking:

- The header says "PR: opened by Chief Of Staff from the branch". No pull request exists for step/w-1b-r1-chatA. Read as a statement of who opens the PR, it is the usual handback line. Read as a claim that a PR was opened, it is not true.
- The tree check says `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. Those commands give the code head and the code tree only when HEAD is the handback commit. The named tree d10e8f0f is the code-head tree, and it matches.
- The handback says the focused run was the W-1b file, the W-1a file and recipe-parity: 10 tests. That is true of those three files. The kit-review focused set is 41 tests, and this review reran that set at 41/41.
- The handback says node_modules was already installed, so npm ci was not re-run for its own gates. This review ran npm ci on a fresh clone, and green was 1847/0. The reused install does not matter for this verdict.
- The visual table gives one CSS box, 16, 48, 336 × 56, for both sizes. The screenshots show the atlas, and the opaque centres match the bake, but the captured scale is about 2.2 at 360 and 2.38 at 390 rather than a clean 2× device block.

Other notes, non-blocking:

- The product diff adds one blank line in src/runtime/scene/world-scene.ts, after the SceneLink type. It is not a trailing blank line at EOF. check-law and check-diff are OK.
- src/project/read/project-recipes.ts still ends with a blank line that was already on the base. The handback says so.
- After the code commit, the handback reports check-diff against 99b3ccd5, findings 0. This review ran check-diff against a5ec3387, findings 0.
- The tick records "Part 2 W-1b merged" without a PR number or merge SHA, because it has no placeholders. The W-1a half already names PR #257 and 44da265a.

## 8. Build law

- One clock: no requestAnimationFrame, timer or clock change in the product diff. Clip playback on the shared clock is W-2 and was not started.
- UNIT and TILE: unchanged.
- No copied chess trees.
- Own entry and pack: no new entry or pack.
- Scope: the seventeen Files-table files, plus the handback folder at the tip.
- Law 10: stored clip values stay unchanged. The warning test passed.
- Law 12: check-diff findings 0.
- Law 13: the atlas cache is bounded by 32 entries and 32 MiB.
- Non-UI step. No UI file changed.

## Repro

1. Confirm origin/main is a5ec3387 and that 99b3ccd5..a5ec3387 adds only the two docs files.
2. Compare git diff --abbrev=7 a5ec3387 b7d15b6d with the kit reference diff. Apply that diff on 99b3ccd5 and compare the written tree with 61c08578. Apply it on a5ec3387 and compare the written tree with d10e8f0f.
3. Compare the seventeen code-head blobs with the guide Files table. Run bash scripts/step-size.sh a5ec3387 and subtract the 1 G7 fixture line.
4. On the clean tip, npm ci, npm run green, the focused set of eight files, both tsc commands, eslint, depcruise src tools, check-law, check-state and check-diff.
5. Run the b2s smoke alone, then f4b1.
6. Compare the 62 goldens and recipe bakes, and the demo-map digest, with a5ec3387. Confirm note() is called only when reuse is false.
7. Bake the W-1a fixture and the action fixture. Compare each action frame crop with the separately baked frame. Fill the atlas cache past 32 entries, and past a byte cap smaller than two atlases.
8. Decode the two handback PNGs and view them.
9. git apply --check the tick on a5ec3387 and read the checklist W-1 line.
10. Query the public pulls API for head G-TileEngine:step/w-1b-r1-chatA.
11. git diff --name-only b7d15b6d 4b67162a and confirm every path is under handback/step-w-1b/r1/.
