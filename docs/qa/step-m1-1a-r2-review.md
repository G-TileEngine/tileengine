# QA branch review: Step M1-1a r2 hand-back (step/m1-1a-r2-chatA, PR not yet opened)

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. Nothing pushed, merged, edited or published.

## Verdict: OK TO OPEN PR & MERGE

The branch lineage, trees and 11-file diff match the claims, the code diff is byte-equal to the guide's r2 reference diff, every gate reproduces on the tip, b2s passes 37/37 in 3 of 3 runs, and a live Chrome check on the tip shows the r2 identical-repaint skip working. No must-fixes.

## 1. Lineage, commits and diff

| Item | Result |
|---|---|
| Remote refs | main `2a699e52128f8e3fd7d3d2cc9a3626207b4342a3` (the M1-1a r2 kit commit); branch `55dbe5dca48d31e342ec024d05925d8c97efe0b1`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`; no PR head points at the tip |
| Base | 2a699e52 is origin/main itself; parent 767ff915; it adds only docs/maker/steps/step-m1-1a.md, sha256 `a0d7ac1fe5d0f0169c4778eb9ac5ce4214b4e2597fb2dd5d47f9c43a98064354`, 644 lines, byte-equal to the r2 kit guide |
| Commits | 2, 0 merges, noreply author. Code head `59c67c4b29a7b49979e5ec3e3b7a7e60cc42e685`, tree `c8166dbd6d44bd75203faf3d80c0fa371a28cddc`, parent 2a699e52, 07:06:46 London. Tip `55dbe5dc`, tree `8ec45ee903cf24afc4f288548b7af97963787876`, 07:13:23 London |
| Code diff | 2a699e52..59c67c4b touches exactly the 11 Files-table paths: 8 modified, 3 added. All 11 blobs match the table: FLOOR 6991c76, m1-1a-shell test 5eef3da, app.css b04e5d1, effects 4be07fe, home 01d67b1, project-files a58f1f5, registry 6bc74e0, rooms f42cd21, stage c4e1d70, studio ce4a129, units e3c97e8 |
| Reference diff | `git diff 2a699e52 59c67c4b` is byte-equal to the reference diff in the guide (both sha256 0346557a...); no delta |
| Step size | `scripts/step-size.sh 2a699e52`: 387 changed lines (+372 -15), under the 400 cap |
| Hand-back commit | adds only handback/step-m1-1a/r2/HANDBACK.md (eec0a9bb), changed-files.txt (25dd77aa), stat.txt (9409acc3); no guide or code edit |
| Hand-back paths | box-paths PASS on the hand-back folder and changed files; raw grep 0 hits; handback-paths.py: `handback paths: 0 hits` |
| Merge tree | `git merge-tree --write-tree origin/main 55dbe5dc` = 8ec45ee9, the tip tree, clean |

## 2. Reruns on the tip 55dbe5dc (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1454 tests, 1454 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (1454, floor 1454); tests/FLOOR 1454 |
| root tsc / typecheck:tools | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 2a699e52 |
| Empty-TMPDIR npm test | fresh empty folder: 1454/1454 pass, then 0 entries left |
| Checks r1 tests | 7/7 |
| M1-1a tests | 11/11 |
| Status | clean after all runs |

## 3. b2s smoke

Three runs on the tip, Google Chrome, ports 19131, 19132, 19133: each 37 ok, 0 FAIL, exit 0, SMOKE PASS. Check 11 at 390: texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0. At 360: texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0. b2s SHA256SUMS checks OK and is unchanged (cb9e37b4...).

## 4. Live Chrome spot check on the tip (390x500, demo project)

- My games, identical repaint: 0 #app innerHTML writes, same node kept.
- Stage, identical repaint with scroll 80: 0 writes, same node kept, scroll 80 kept.
- Stage, changed repaint (cell tap): 1 write, node replaced, scroll 80 kept.
- Map menu sheet has the Stages shortcut; the Effect editor shows "← Back to Stage".
- A missing project shows "Can't open", and Back returns to My games.
- No page errors.

## 5. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780` (sha256 fe8dcf6c...)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`
- tools/f3c-trial (9ca3f329), tools/f3c-b-trial (2f26cb95), src/core (711040ec), src/sim (c1c58bfc) trees equal the base 2a699e52.

## Hand-back claims against the code

HANDBACK.md, changed-files.txt and stat.txt match the branch: base, code head, tree, the 11 files, green counts, step size 387, tools tsc 0, b2s 37 ok, the pins, and the shipped test sha256 cd8e67b0 (blob 5eef3da4). Every line cite checks out: home.ts:56 mountHtml, :68 forgetMount, :278 then; studio.ts:11, :17, :39, :45; project-files.ts:17; stage.ts:104 and :243; registry.ts:33, :38, :43, :57; rooms.ts:76 and :100; app.css:119.

Build law: no requestAnimationFrame, timer or clock and no chess in added lines; the parsed-project cache and the last-HTML record are one slot each; Law 12 holds (check:diff 0); 387 lines.

## Notes (not blocking)

1. HANDBACK says the builder used Node v22, did not re-run npm ci, and ran b2s with Playwright 1.66 on a Chromium headless shell because google-chrome was not on its PATH. Nothing of that is committed. My reruns used Node v24, a fresh npm ci and google-chrome, with the same results.
2. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording; no PR is open.
3. Carried from the r2 kit review: any future code that writes #app outside mountHtml must call forgetMount().

## Repro

1. Fresh anonymous clone; fetch step/m1-1a-r2-chatA; git ls-remote origin main gh-pages step/m1-1a-r2-chatA and pull refs; git log of the branch and main.
2. Compare the committed guide with the r2 kit guide; git diff 2a699e52 59c67c4b and compare with the guide's reference diff block; compare blobs with the Files table; bash scripts/step-size.sh 2a699e52 on the tip; git diff 59c67c4b 55dbe5dc; box-paths and handback-paths on the hand-back; git merge-tree --write-tree origin/main 55dbe5dc.
3. On the tip: npm ci; npm run green; npx tsc -p tools/tsconfig.json --noEmit; npx tsc --noEmit; eslint; node scripts/check-diff.ts 2a699e52; Checks r1 tests; M1-1a tests; npm test with TMPDIR at a fresh empty folder, then count entries.
4. Run the b2s smoke three times on non-zero ports with the full Chrome path; pins and do-not-touch trees.
5. Build the Maker site through tools/maker/build.ts, serve it, and in Chrome wrap the #app innerHTML setter and tag nodes to check identical and changed repaints and scroll.
