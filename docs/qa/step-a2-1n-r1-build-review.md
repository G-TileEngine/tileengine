# Step A2-1n r1 Build Review — ChatA handback

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Branch:** step/a2-1n-r1-chatA
- **Tip:** cc6627ecb892a1a5897f8f132e46421a6a2b5b1a (tree 9c0727914310b1ce5a1d96a74a85c44ba761b095)
- **Code head:** a4ef66d4be18251348aa81465021dc2013d69b16 (tree 1f3abff1e1a2b6313194dbd8edbff63acd615ace)
- **Base:** 643bde8220272c449898c2c6d323d19dc38bf2a9 (main, includes the A2-1n kit docs)
- **Kit review:** step-a2-1n-r1-kit-review.md, sha256 a076fd09a8ab1dfa42958c337b37bbfd4ddc1594fee06d532f4379381634d1c0, OK TO SEND

## Verdict

**OK.** The handback is the approved kit, byte for byte. No must-fix.

## 1. History and scope

Fresh anonymous clone.

| Check | Result |
| --- | --- |
| Commits | exactly 2: a4ef66d4 (code), parent 643bde82; cc6627ec (handback), parent a4ef66d4 |
| Code diff | 4 files, +134 −6. Byte-identical to the kit's a2-1n-reference.diff |
| Tip adds | only handback/step-a2-1n/r1/HANDBACK.md, changed-files.txt and stat.txt |
| Trial tree | code tree minus docs/maker/steps/step-a2-1n.md, docs/qa/step-a2-1n-r1-kit-review.md and docs/qa/step-sb-1r-r1-post-merge.md = 0171c5a2e7e579b25cadcaf38b627a30cb72b392 |
| Kit applied to 3ae8c68a | 0171c5a2e7e579b25cadcaf38b627a30cb72b392. All four blobs match the code head and the tip |
| Blobs | debug-panels.ts d280bad4; recipe-lint.ts c68303b4; tests/FLOOR 68194d97; tests/art/a2-1n-roll4-gate.test.ts 3b9668c0 |
| 7 pins | unchanged on 3ae8c68a, 643bde82, code head and tip: 4977e22c, 879c838a, 04c152c4, 6fa4688e, 6c78dd73, 85b42f99, 31fad1cf |
| Merge | origin/main is still 643bde82 and is an ancestor of the tip. merge-tree gives 9c0727914310b1ce5a1d96a74a85c44ba761b095: fast-forward |
| Step size | 140 changed lines (+134 −6) against 643bde82: under 150: below the normal band; exit 0, under the 400 cap |
| FLOOR | 1775 → 1781 |

## 2. Gates

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0; 1781 tests, 1781 pass, 0 fail; check:floor OK (1781/1781); check:state OK; check:law OK; check:diff findings 0; depcruise src 225 modules, 664 dependencies |
| tsc -p tsconfig.json; tsc -p tools/tsconfig.json | both exit 0 |
| depcruise src tools | exit 0; 430 modules, 1443 dependencies, no violations |
| Focused tests | 28 pass / 0 fail |
| b2s, 3 solo runs, ports 9581–9583 | exit 0 each; 37 ok, 0 FAIL, SMOKE PASS; check 11 at 0 resizes at 390 and 360 |
| f4b1, port 9584 | exit 0; 14 ok, 0 FAIL, SMOKE PASS |

## 3. A2-1k gate

Before is main 643bde82; after is the code head.

| Proof | Result |
| --- | --- |
| Demo map | objectsWithRecipes with the demo project's recipes: 4 objects, 1 recipe asset recipe:["moss-crate@1",null,null,32], 19×27, 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6. Serialized objects, assets and pixels byte-identical (sha256 c6fefba2…18da) |
| 26 recipes | 24 BG-1a fixtures plus moss-crate@1 and stone-lantern@1, tiles 32 and 48, seeds 0, 1, 7: 156 bakes, 0 mismatches |
| moss-crate@1 | tile 32: 19×27, 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6; tile 48: 27×40, 6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9 |
| Frame path | no edits to tools/, src/runtime/ or play-stage modules. Play-stage build differs only in debug-panels.js, recipe-lint.js and build.json. Play stage does not call rollVariants, debugPanels, recipeReadGate or lintRecipe |

Phone rows are not required.

## 4. Keeper flips, lint and pixels

All four candidates agree in each row below, at tiles 32 and 48.

| Fixture | Before | After |
| --- | --- | --- |
| hardened/treasure-chest | ✕ weaponMerged | ✓ |
| hardened/knight, hardened/dual-blade-rogue | ✕ paletteCount, eyeTooSmall | ✓ paletteCount |
| naive/dual-blade-rogue | ✕ eyeTooSmall | ✓ |
| naive/tavern | ✕ lumaContrast, weaponMerged | ✓ lumaContrast |
| naive/boss-monster | ✓ | ✕ eyeTooSmall, speckle |
| naive/skeleton | ✓ | ✕ eyesMerged |
| naive/slime | ✓ lumaContrast | ✕ lumaContrast, faceTooSmall, eyeTooSmall, eyeContrast, speckle |
| naive/knight | ✕ faceTooSmall, weaponMerged | ✕ eyesMerged, weaponMerged |

These match plan row 7. The other 15 BG-1a fixtures, stone-lantern@1 and moss-crate@1 are unchanged. The full serialized lint reports of all 24 BG-1a fixtures are byte-identical (64220 bytes), and the two starters' lint reports are unchanged too. Roll 4 candidate pixels are identical on all 26 docs at both tiles. All comparison results equal the approved kit trial.

**Mutation:** in rollVariants only, removed the skip so the gate always runs. The A2-1n tests failed 3 of 6: the treasure-chest repro, the keeper pins and skip parity. Restored; the working tree is clean and matches tree 1f3abff1.

## 5. Timing

Headless Node, 24 BG-1a fixtures, one rollVariants each, median of 20 rounds after 5 warm-up rounds. Main 643bde82 against the code head, with no smokes running.

| Run | Before (ms) | After (ms) | Ratio |
| --- | ---: | ---: | ---: |
| 1 | 170.03 | 157.13 | 0.924 |
| 2 | 161.46 | 151.93 | 0.941 |
| 3 | 191.96 | 182.50 | 0.951 |

All at or under 1.1.

## 6. Visual check

Shots: a2-1n-build-qa-shots, 14 files.

- At 390×844 and 360×800, the hardened treasure-chest strip changes from 4 dimmed ✕ to 4 ✓, and the naive boss-monster strip changes from 4 ✓ to 4 dimmed ✕. The naive knight strip stays dimmed ✕. The sprite pixels look the same before and after.
- These strips use the rollStripHtml output of each tree, the maker CSS and the actual candidate pixels.
- The full maker screen, rolling Moss Crate, is pixel-identical to the kit review screenshots at both viewports.
- Tiles are 87×80 at 390 and 79.5×80 at 360. No control is under 44×44. 0 page errors.

## 7. Handback docs vs code

The handback's commits, trees, blobs, hashes, file lists, step sizes and gate results match this rerun. The step size against 3ae8c68a, 764 lines, is correctly explained as 140 product + 131 post-merge note + 493 kit docs. The three handback files contain no box paths.

Note: the handback's timing section says the timings were "measured on the kit tree and then on this tree". The kit tree already has the fix, so that wording does not describe a before/after comparison with the old code. The same paragraph labels the columns before and after. This is only a wording issue; QA's comparison against main passes.

## 8. Notes

1. CoS still needs to push DSK guide r3.2 with the merge (A2-1n-R2). The builder correctly left the authoring guide alone.
2. The timing wording in the handback, above, needs no product change.
