# Step P-1 r1 Build Review — ChatA handback, unarmed readability gate

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Branch:** step/p-1-r1-chatA
- **Tip:** 702f5d65bc0d893d74b14f1896c6fa94c39030e3 (tree 7a9a5fa94acd54c471a284b985438f341d068f40)
- **Code head:** 75c4641f8f6fba1d221dc82aa88c887b7a79b4ea (tree 6695fe9159ba58eb0fde8b1597fabe562ee32b78)
- **Base:** origin/main b5ea5de2cfed930ffbfadc670dde2b7161bb3b9f, parent 8d89ed077072625b9465a6b1d01bf1a68590c337
- **Kit review:** step-p-1-kit-review-v2.md, sha256 243d80e3d51457c9d9121ef1d91d369ebdf85129766bd2d871a24c25364692f3

## Verdict

**OK TO OPEN PR & MERGE.** No must-fix.

The code-head diff is byte-identical to the passed P-1 reference diff. Removing the two kit docs from the code-head tree gives the kit trial tree. Gates, the rerun b2s smoke, f4b1, heap and the three viewports pass on the code head. The handback reports both the 600 raw and 260 counted sizes. Non-blocking evidence notes are listed below.

## Must-fix

None.

## 1. Refs, history and tree mapping

| Check | Result |
| --- | --- |
| Remote refs | main b5ea5de2cfed930ffbfadc670dde2b7161bb3b9f; gh-pages d1ba6d570ada9bb02cd916067ec0ef78e9d243c7; branch tip 702f5d65bc0d893d74b14f1896c6fa94c39030e3 |
| Kit commit | b5ea5de2 is "docs(maker): P-1 kit guide and QA kit review v2". Against 8d89ed07 it adds only docs/maker/steps/step-p-1.md (sha256 75d9192b699453bed1326f6d0a9a417a30610957c052012cd3461786998869a2) and docs/qa/step-p-1-kit-review-v2.md (sha256 243d80e3d51457c9d9121ef1d91d369ebdf85129766bd2d871a24c25364692f3). Both match the reviewed copies. Neither docs path changes on the branch |
| Commits | Exactly 2 on main: code commit 75c4641f on b5ea5de2, then handback commit 702f5d65 |
| Fast-forward | main is an ancestor of the tip |
| Identity | Both branch commits, author and committer, are G-TileEngine with the noreply address |
| Reference diff | 77430634a2df112d448a5aa8bb02655ba644b996d05cce50880fde2226f02352 applied on b5ea5de2 writes tree **6695fe9159ba58eb0fde8b1597fabe562ee32b78** |
| Trial tree | Removing the 2 kit docs from the code-head tree gives **2b240f8c38a74b794ea7ef910d5ec9dd1f96c86e** |
| Product diff | git diff --abbrev=7 b5ea5de2 75c4641f is byte-identical to p-1-reference.diff (cmp), sha256 77430634…. 4 files, all mode 100644: src/art/readability.ts 3e352fd2 to 1998b36b, tests/FLOOR 8522d8c3 to b4a9699c, new test 6964cf0f, new fixture a44949f7 |
| Tip scope | The tip adds only 24 files under handback/step-p-1/r1/, all mode 100644: 19 PNGs, HANDBACK.md, changed-files.txt, stat.txt, pixel-comparison.json and ui-bounding-boxes.json. No product file differs between the code head and the tip |
| Size | step-size.sh against b5ea5de2 on the clean code tree: **600 changed lines (+598 −2)**, exit 1. Against 8d89ed07: 1528 (+1526 −2), which also counts the kit docs. G7 excludes the verbatim fixture, so counted size is **260 (+258 −2)** |
| Fixture | 9289 bytes, sha256 506a3181a45e3cbd355e7c5c2abc1c28241aa2043caae63facd379d55cddcbb9, no final newline, byte-identical to the People study source |
| FLOOR | 1806 on main, 1813 at the code head and the tip |
| 7 pins | Unchanged on main, the code head and the tip: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| Symlinks | The only symlink in the tip tree is the pre-existing tools/maker/catalogue.json |
| Box paths | The P-1 handback folder passes tools/checks/box-paths.ts, including copies under text names. The raw grep for the box-path prefixes finds no hit in the handback files, the branch diff, or the commit messages. The four product files pass the checker |

## 2. Gates rerun on the code head

Fresh anonymous clone, fresh npm ci.

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0, **1813 pass / 0 fail**, check:floor OK (pass 1813, floor 1813) |
| focused, nine named files | exit 0, **48 pass / 0 fail** |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0, **433 modules, 1457 dependencies**, no violations |
| check-law | check:law OK (src) |
| check-state | check:state OK (src) |
| check-diff | findings 0 (base b5ea5de2) |
| maker build | exit 0 |
| b2s smoke | First run exit 1: check 11 at 390 reported 2D canvas resizes 4, 36 ok. The same 390 walk failed once in the builder's own first run. Solo rerun: exit 0, **37 ok**, SMOKE PASS. Check 11 at 390 and at 360: 2D canvas resizes 0 |
| f4b1 smoke | exit 0, **14 ok**, SMOKE PASS |

## 3. Claims

Independent comparison of main b5ea5de2 and the code head, with the same fixture bytes on both.

| Claim | Result |
| --- | --- |
| Unarmed B1 75 to 100, passes gateReadability1x | Base: character lint 75, gate fails weaponMerged. Code head: character lint 100, gate passes, weapon unchecked. Pixels stay 8b6e78ca67fd6b1c37c40b6a9ffc204590e351387872a9f0a514d906aaaecace |
| Weapon-role copy | Gate digest 73bd02460f48cda021911c825eb67d2f1cc3d97eebd95ec4a2e97777c847a106 on both. Weapon stays checked |
| Role-less copy | Gate digest 83ce01af17458403a669bf1f571d9ef531d289db255bdfac1e7bce35f3fd6d73 and character-lint digest d2ff57daec1b5e7c6f304870f2157e4ea1ce60944a2c1be88e91743acbea2a5b on both. Direct gate still fails eyeTooSmall and weaponMerged |
| All 31 recipes | Bake, default lint, character lint and Roll 4 digests identical. 0 differences |
| A2-1k demo map | Digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da on both, 4 objects |
| 3 bakes | Unarmed, weapon-role and role-less bakes are 24×28. Each differs from the base bake by 0 of 672 pixels, and the three differ from each other by 0 |
| Play-stage pixels | Only src/art/readability.ts changes in src. Play stage does not import it. No clock or animation-frame change. b2s check 17 matches the graded play-stage picture, 0 off. Drawn play-stage pixels are unchanged, so no phone rows |

## 4. Done means and build law

The product bytes are the passed kit, so the Done means line is the code the kit review passed. Rechecked on the code head: unarmed B1 lints 100 and passes the 1× gate; the weapon-role copy keeps the weapon checks; the role-less copy keeps the fallback and its previous report; the 31 recipes and the demo-map bakes stay byte-identical; the Law 10 test is in the focused run and passes.

- One clock and one rAF: no clock or animation-frame change.
- UNIT and TILE as the only pipes: unchanged.
- No copied chess trees.
- No scope creep: four product files, plus handback files at the tip.
- Law 10: stored recipes are not rewritten.
- Law 12: the new strings are the named constants WEAPON_ROLE and UNDECLARED_ROLES.
- Law 13: heap below. No new cache.

## 5. UI at three viewports

Headless Chrome on the built Maker from the code head. A Demo project was given the pinned fixture and the two in-memory copies in the served build only. Art Health was read after Bake, so Debug shows the selected recipe.

| Viewport | Overflow | Targets under 44×44 | Idle rAF | Page errors | Art Health card | Preview |
| --- | --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 0 | 0 | 0 | 0 | 12, 475, 366×106; 100, 1× OK, 15 checks pass | 147, 366.5, 96×112 |
| 360×800 DPR 3 | 0 | 0 | 0 | 0 | 12, 475, 336×106; 100, 1× OK | 132, 344.5, 96×112 |
| 360×800 DPR 1 | 0 | 0 | 0 | 0 | same as 360 DPR 3 | 132, 344.5, 96×112 |

All three B1 versions show 100 and 1× OK. The card height 106 matches the kit guide, not the handback's 102.

Own DPR 2 screenshots: the unarmed preview at 390 and at 360 is pixel-identical to the kit PNG (0 differing pixels). The unarmed Art Health shot at 390 is pixel-identical to the kit PNG. The armed and role-less previews and Art Health shots differ from the kit by about 6,000 to 9,000 pixels, in the recipe-name text, because the kit used longer copy names. The painted body and the Art Health result are the same.

## 6. Handback PNGs

All 19 handback PNGs were viewed and decoded. The 18 screenshots are 780×1688 and 720×1600, DPR 2. They show the painted B1 on Sketch, the recipe picker, and Debug Art Health at 100 with 1× OK.

They are not pixel-identical to the kit PNGs or to this review's screenshots. Preview and Art Health differences are tens of thousands of pixels, from font rendering and from the shorter copy names. Thumbnail differences are larger because the picker rows and the highlighted current recipe differ. The product blobs are the kit blobs, so this is not a product difference.

The handback pixel-comparison.png is 848×256 and shows the three B1 copies at one scale, with a blank fourth panel. The kit comparison is 870×550 and also shows the study sheet and 1× row. The handback JSON records 0 differing pixels among the three copies and the pinned pixel hash. That agrees with the independent bake comparison.

## 7. Heap (Law 13)

CDP used heap after three forced collections, 390×844 DPR 3, cycling the three B1 recipes on Debug.

| Round | Base MiB | Code head MiB | Base nodes / listeners / canvases | Code head nodes / listeners / canvases |
| --- | --- | --- | --- | --- |
| 0 | 6.140 | 6.112 | 502 / 32 / 1 | 488 / 32 / 1 |
| 5 | 6.387 | 6.385 | 488 / 32 / 1 | 488 / 32 / 1 |
| 8 | 6.476 | 6.469 | 488 / 32 / 1 | 488 / 32 / 1 |
| 9 | 6.482 | 6.474 | 502 / 32 / 1 | 488 / 32 / 1 |
| 10 | 6.491 | 6.482 | 488 / 32 / 1 | 488 / 32 / 1 |
| closed | 6.438 | 6.429 | 414 / 31 / 0 | 414 / 31 / 0 |

The code head stays at or under the base and flattens by round 10. Closing Sketchbook drops the canvas. No heap fix is needed.

## 8. Handback drift

- HANDBACK.md reports both sizes: 600 raw (+598 −2) against the kit commit, and 260 counted (+258 −2) under G7 after excluding the 340-line fixture. It also reports 1528 against 8d89ed07, which includes the kit docs. These match this rerun.
- Head, tree, base, guide sha, FLOOR, fixture hash, pins and shipped file hashes match the repository.
- changed-files.txt and stat.txt match the 4-file diff.
- "CSS was not changed" is true here: tools/maker/app.css is not in the diff.
- The header says "PR: opened by Chief Of Staff from the branch". No pull request exists for this branch. The phrase reads as who opens it, not as a claim that one is open. Non-blocking.
- Art Health card height is 102 in the handback and 106 in the guide and in this browser. The handback already says the height differs from the guide's browser and was not chased. Non-blocking.
- Thumbnail filenames do not match the highlighted current recipe: unarmed-thumbnail highlights B1 no roles, armed-thumbnail highlights Painted Body Base B1 (Standard), and legacy-thumbnail highlights B1 weapon role, at both sizes. The bounding-box JSON still names the intended recipe and row. Non-blocking evidence labelling.
- The first b2s run here failed check 11 at 390 with 4 resizes, as the handback's own first run did. The solo rerun passed with 0 resizes.

## Repro

1. Check out b5ea5de2, apply the P-1 reference diff, and compare the written tree to 6695fe9159ba58eb0fde8b1597fabe562ee32b78. Remove the two kit docs and compare to 2b240f8c38a74b794ea7ef910d5ec9dd1f96c86e.
2. cmp git diff --abbrev=7 b5ea5de2 75c4641f with the reference diff.
3. On the clean code tree, bash scripts/step-size.sh b5ea5de2.
4. npm ci, npm run green, the focused nine test files, both tsc commands, lint, depcruise src tools, check-law, check-state, check-diff, then b2s and f4b1. If b2s check 11 at 390 reports resizes, rerun b2s alone.
5. git diff --name-only 75c4641f 702f5d65 and confirm every path is under handback/step-p-1/r1/.
6. Build the Maker, add the fixture and its two copies to the served Demo template only, open Bake Sketchbook, Bake, then Debug, and measure the three viewports.
7. Decode the 19 handback PNGs and compare them with the kit PNGs and the review screenshots.
