# Step P-1 r1 Post-Merge Check — PR #252, unarmed readability gate

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Checked commit:** origin/main 23be4f411907ea96e2aa8eafacb79727934382a2
- **Setup:** fresh anonymous clone with no credentials, temporary files in a separate folder beside the clone, and the system Chrome. No Engine Architect verify script was run.

## Verdict

**PASS.** Every reference claimed for PR #252 matches. The merged tree is exactly the docs-only main commit plus the reviewed diff and the handback. All gates, both browser smokes and the Art Health smoke pass.

## 1. Refs and trees

| Check | Result |
| --- | --- |
| Merge | 328cc69a956b2207cdabb3da9f272906387adefe, "Merge PR #252: Phase 1c.4 P-1 r1: unarmed readability gate". Tree 026d0af0000d0908e951b0ba63b2b3a7d51b15d4 |
| Parents | First: 6db6382c9e5745fa29197621fdd428c82813d46b. Second: reviewed tip 702f5d65bc0d893d74b14f1896c6fa94c39030e3, tree 7a9a5fa94acd54c471a284b985438f341d068f40. A true merge, not a fast-forward |
| First parent | 6db6382c is on b5ea5de2cfed930ffbfadc670dde2b7161bb3b9f and changes only 9 documentation files: 5 under docs/maker and docs/qa, and 4 change notices under handoff/change-notices |
| Code head | 75c4641f8f6fba1d221dc82aa88c887b7a79b4ea, parent b5ea5de2, tree 6695fe9159ba58eb0fde8b1597fabe562ee32b78, matches |
| Reviewed diff | git diff --abbrev=7 b5ea5de2 75c4641f is byte-identical to the passed p-1-reference.diff, sha256 77430634a2df112d448a5aa8bb02655ba644b996d05cce50880fde2226f02352 |
| Recomputed tree | In a separate index, 6db6382c plus the reviewed diff writes 5644969224907796573f0ece7d2cdbbb15cec893. Adding the handback diff from 75c4641f to 702f5d65 writes **026d0af0000d0908e951b0ba63b2b3a7d51b15d4**, equal to the merged tree. git merge-tree --write-tree on the two parents gives the same tree |
| Content | The merge adds to 6db6382c exactly the 4 reviewed files and 24 handback files. The reviewed tip and the merge differ only in the 9 documentation files from 6db6382c. Current main has no difference from the code head under src, tests, tools or data. Nothing extra or missing |
| Main | 23be4f411907ea96e2aa8eafacb79727934382a2, tree 44022492cc0405b8c823e07a05d572668231b5ec. Its only parent is the merge, and it adds only docs/qa/step-p-1-r1-build-review.md |
| Build review | sha256 36dea90de723fa004825e252432612db199424203aaed595739c7e6d9cfde984, byte-identical to the local locked review |
| PR #252 | Public GitHub API: closed, merged true, merged at 2027-01-01 05:42:47 Europe/London. Base main, head 702f5d65, merge commit 328cc69a |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7 at the start and at the end, unchanged |

| Reviewed file | Base blob | Merged blob | Lines |
| --- | --- | --- | --- |
| src/art/readability.ts | 3e352fd27fdfc53dfc30c563406d1588dcde782c | 1998b36ba67d84c33ca585f2e1bf7e8bba503712 | +4 −1 |
| tests/FLOOR | 8522d8c37137a8d33d4a51ed3bd5e8bc3436dc46 | b4a9699cfcab1ee4145ff528b45b79a9cb626b76 | +1 −1 |
| tests/art/p-1-unarmed-readability.test.ts | new | 6964cf0f7cbe2863d0ef044be6133da71c30ada9 | +253 |
| tests/fixtures/p-1/body-base-b1@1.json | new | a44949f750402e8a71f0baee7f87dc77b1a64048 | +340 |

- **Handback:** handback/step-p-1/r1/changed-files.txt equals git diff --name-status, and stat.txt equals git diff --stat, for b5ea5de2 to 75c4641f. git diff --check from 6db6382c to 23be4f41 is clean.
- **Permanent pins unchanged (7/7)** in the working tree and at b5ea5de2, 6db6382c, the code head, the reviewed tip, the merge and current main: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a (4/4 verify), .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99.
- **Build law:** the only product change is src/art/readability.ts. It skips the dark-pixel weapon fallback only when a recipe declares roles and none is weapon. No clock, requestAnimationFrame, timer, random call, new cache or copied chess tree. UNIT and TILE pipes are unchanged. The named constants WEAPON_ROLE and UNDECLARED_ROLES remain. The Law 10 storage test passed. No new entry or pack.
- **Symlinks:** only the pre-existing tools/maker/catalogue.json.
- **Box paths:** box-paths.ts passes on the handback, the build review, the changed product files and the tick folder. A raw grep of the full diff from 6db6382c to 23be4f41 finds 0 hits.

## 2. Automated gates on main 23be4f41

| Gate | Result |
| --- | --- |
| npm ci | exit 0, 135 packages added |
| npm run green | exit 0; **1813 tests, 1813 pass, 0 fail**, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1813, floor 1813) |
| tests/FLOOR | 1806 before the merge, **1813** on main |
| Focused | node --test on the nine files in docs/maker/steps/step-p-1.md line 142: exit 0, **48 tests, 48 pass, 0 fail** |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 433 modules, 1457 dependencies, 0 violations |
| check-law | exit 0; check:law OK (src) |
| check-state | exit 0; check:state OK (src) |
| check-diff against 6db6382c | exit 0; findings 0 |
| Maker build | exit 0, built at 23be4f41 |

Browser smokes ran after all automated gates, one at a time. Another agent's browser smoke was running, so this check waited until no other smoke or headless Chrome remained. The waiting attempt that reached its time limit did not start b2s. Before each smoke started, there were 0 other test processes and the port was free.

| Smoke | Result |
| --- | --- |
| b2s, port 9622 | **One solo run, exit 0; 37 ok, 0 fail, SMOKE PASS.** No rerun needed |
| b2s check 11 at 390 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1216×2048 unchanged, **2D canvas resizes 0** |
| b2s check 11 at 360 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1088×1920 unchanged, **2D canvas resizes 0** |
| f4b1, port 9623 | exit 0; **14 ok, 0 fail, SMOKE PASS** |

The flaky first run recorded in the build review did not recur.

## 3. B1 readability and demo map

The same probe ran on 6db6382c and on 23be4f41 with the same fixture bytes, sha256 506a3181a45e3cbd355e7c5c2abc1c28241aa2043caae63facd379d55cddcbb9.

| Recipe | Base 6db6382c | Main 23be4f41 |
| --- | --- | --- |
| Unarmed B1 | Character lint 75; gateReadability1x fails with weaponMerged | **Character lint 100; gateReadability1x passes**, no reasons. Face checked and passing; weapon not checked |
| Weapon-role copy | Gate digest 73bd02460f48cda021911c825eb67d2f1cc3d97eebd95ec4a2e97777c847a106 | Same digest; weapon still checked |
| Role-less copy | Gate digest 83ce01af17458403a669bf1f571d9ef531d289db255bdfac1e7bce35f3fd6d73; character lint d2ff57daec1b5e7c6f304870f2157e4ea1ce60944a2c1be88e91743acbea2a5b | Same digests; fallback kept |
| Demo map | Digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects | **Same digest**, 4 objects |

All three B1 versions bake to the same 24×28 pixels on base and main, sha256 8b6e78ca67fd6b1c37c40b6a9ffc204590e351387872a9f0a514d906aaaecace. No recipe was rewritten. The focused run also confirms that the bake, lint and Roll 4 output of all 31 existing recipes match their pins.

The demo map's recipe pixels are moss-crate@1, 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6. No render or frame file changed, and neither src/runtime nor tools/play-stage references the readability module. b2s check 17: the drawn play-stage picture is 0 px off. Drawn play-stage pixels are unchanged, so no phone rows are required.

## 4. Art Health smoke

Maker built from 23be4f41 and served on port 9621. The three B1 recipes were added only to the templates served by the local server. Headless Chrome 157.0.8103.78, touch, 390×844 and 360×800, DPR 3. Each of the three recipes was measured with Art Health open and collapsed, after one second idle.

| Viewport | Recipes | States | Controls per view | Smallest width | Smallest height | Overflow | Idle rAF | Page errors | Console errors |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 390×844 | unarmed, weapon role, no roles | open, collapsed | 15 | 48 | 44 | 0 | 0 | 0 | 0 |
| 360×800 | unarmed, weapon role, no roles | open, collapsed | 15 | 48 | 44 | 0 | 0 | 0 | 0 |

In all 12 views Art Health shows **100**, **1× OK**, and, when open, **15 checks pass**. The open card is 366×106 at 390 and 336×106 at 360. Screenshots of the unarmed B1 at both widths were viewed and match these measurements.

## 5. Checklist tick

- p-1-docs/checklist-tick-p-1-after-merge.patch, sha256 5542963b707562d887f62b207ffc15fb3e64cedc4e46a0a5c3b56fedbefb234b, matches its SHA256SUMS.
- It contains the placeholders `<PR>` and `<SHA>`, once each. Replace `<PR>` with **252** and `<SHA>` with **328cc69a**.
- On 23be4f41, git apply --check exits 0 for the original patch and for a filled copy. The filled copy has sha256 279a230db6fed5b2f95f1dba243d5539e4bb07971fbe004bfec21ed49fc43197 and no remaining placeholders.
- The filled copy was applied only to a separate index. It changes only line 35 of docs/maker/phase-1c4-checklist.md, ticking P-1 with FLOOR 1813. The shared patch was left unchanged.

## 6. End state

Remote main was still 23be4f411907ea96e2aa8eafacb79727934382a2 and gh-pages was still d1ba6d570ada9bb02cd916067ec0ef78e9d243c7. The working tree remained clean.

## 7. Non-blocking notes

1. Fill the two placeholders in the tick before pushing.
2. P-1 merged first and set FLOOR to 1813. A2-1m1, which adds 8 tests, must set FLOOR to **1821** when it rebases onto this main.
3. The build review's non-blocking handback notes remain in the merged historical handback: Art Health card height 102 there versus 106 measured here, and thumbnail filenames that do not match the highlighted recipe.
4. The step is 600 changed lines (+598 −2), or 260 counted after excluding the 340-line fixture under G7, as accepted before the merge. Running scripts/step-size.sh on current main against 6db6382c also counts the 143-line build review and reports 743.
5. At 360, the "Copy Macros for AI" label wraps onto two lines. The button is still at least 44×44 and does not overflow. This merge did not change that UI.
6. npm ci reported 10 vulnerabilities (9 moderate, 1 critical). package.json and package-lock.json are unchanged by this merge.

**PASS.**
