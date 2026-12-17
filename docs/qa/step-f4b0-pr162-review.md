# Step F4b0 r1 PR #162 review (QA & Build Guard)

PR #162, "Step F4b0 r1: sheet alpha at load (fixes F1 on #161)". Branch step/step-f4b0-r1-chatA.
Tip 7de20462 (tree 7470bd9c), code head cf23b8d1 (tree a0f1b5c4), base main 61d81262 (the F4b0 kit commit).
All checks were rerun by QA from a fresh clone. CoS's and the builder's greens were not used, and EA's verify scripts were not run.

## Verdict: PASS

There are no must-fixes. F4b0 r1 meets the guide's Acceptance 1-8. It can go to the CEO for merge OK. See the rows recommendation below.

## 1. PR, commit chain, base

| Check | Result |
|---|---|
| PR state | open; base main at 61d81262; head 7de20462 |
| Chain | 4820c014 -> 61d81262 (kit commit: guide step-f4b0.md, docs/qa/step-f4b0-kit-review.md, kit readback.mjs and SHA256SUMS) -> cf23b8d1 (code) -> 7de20462 (hand-back). Two PR commits, no merges |
| main tip | still 61d81262 |
| Kit in base | guide 78f48032, QA kit review ba0f5b2e (same as QA's own doc), kit SHA256SUMS 4f4daafe, readback.mjs 622ba923 |

## 2. Code tree, blobs, hand-back

| Check | Result |
|---|---|
| Code tree vs EA trial | QA applied the kit's f4b0-trial.patch to 61d81262 and got tree a0f1b5c4, identical to the code head. The PR code diff vs 61d81262 is identical to QA's earlier kit-review apply on 4820c014 |
| Files touched | exactly the 4 Files-table paths, outside handback/ |
| Blobs | raf-driver 2072ec16 -> 0a008e18, page.ts 0c8a51cd -> 2b0972aa, sun-driver.test 35298c89 -> 0ea5bb79, FLOOR f9ec74ed -> 5a57e1b8 (1361). All match the table |
| Tip vs code head | identical outside handback/. The guide, kit and docs are untouched |
| Hand-back commit | adds only handback/step-f4b0/r1/ (HANDBACK.md 72 lines, changed-files.txt, stat.txt). changed-files.txt and stat.txt match the real diff |
| Box paths | handback-paths.py prints "handback paths: 0 hits"; a path grep over the hand-back diff finds 0 |
| Accuracy | HANDBACK.md matches QA's reruns: green 1361/0, 46 lines, plant fail 1, readback NOT EXERCISED exit 3, B smoke 37 ok, the 3 known tsc lines, both pins. It marks the headless figures correctly and claims no phone result. No overclaim found |

## 3. Reruns at the code head cf23b8d1 (fresh clone)

| Check | QA result |
|---|---|
| npm ci / green | exit 0; 1361 pass, 0 fail; check:floor OK 1361; check:state OK; check:law OK; check:diff findings 0 (base 61d81262); eslint clean; exit 0 |
| tools tsc | exit 2 with only the 3 known lines: effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053 |
| Step size | 46 changed lines (+34 -12) against 61d81262 |
| Pins | body.ts blob 4977e22c; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f |
| B kit smoke | 37 ok, SMOKE PASS, exit 0 |
| Unit plant (drop the alpha fallback in alphaOf) | the F4b0 test fails, exit 1; restored to 0a008e18, tree clean |
| readback on the built page (bundled fixture) | SLOW=200: 0 in frames, 0 outside, NOT EXERCISED, exit 3. SLOW=0: same, exit 3. As guide D8 expects |

## 4. F4b1 r2 rebased onto the PR code, and the main page path

Rebase: git rebase --onto cf23b8d1 b9e1b4b0 faea7c6c. FLOOR conflicted in the r1 commit 16905015 only. QA then set FLOOR to 1368.

| Check | QA result |
|---|---|
| Tree | bdee8d15. This is not 47488372, and that is expected: 47488372 was the r3 trial on 4820c014, before the kit commit. QA rebuilt that r3 from the kit patch on 4820c014 and got 47488372 again. The two trees differ only by the 4 files the kit commit added (guide, QA kit review, kit sums, readback.mjs). Code, tests and data are identical |
| Size | 395 (+367 -28) against cf23b8d1 |
| green | 1368 pass, 0 fail; floor 1368; check:state/law OK; check:diff 0 |
| Build | 159 files, demo project |
| served.mjs | PASS at 390 and 360: 3 of 3 objects, cast chunk draws 10 / 17, quiet |
| readback SLOW=200 (x2) | PASS: 0 in frames, 9 outside; warm 3.1 / 2.3 ms |
| readback SLOW=0 (x2) | PASS: 0 in frames, 9 outside; warm 1.2 / 0.9 ms |
| Plant P1 (drop the alpha fallback) | readback FAIL: 8 reads in the warm frame at SLOW=200, 8 in frame 71 at SLOW=0 |
| Plant P2 (drop the alpha option in page.ts) | readback FAIL: 8 reads in the warm frame at SLOW=200, 8 in frame 71 at SLOW=0 |
| Full headless trial, r3 page | 390: 6/6 PASS, worst other setup 3.0 ms, first graded 5.4 ms. 360: 6/6 PASS, 2.7 / 5.0 ms. 0 errors |

Main page path (main+F4b0 against main and the live f3c-b/):

| Page | 390 | 360 |
|---|---|---|
| main+F4b0 build | 6/6 PASS, warm 1.5 ms, worst other setup 2.3 ms, first graded 2.2 ms, 0 errors | 6/6 PASS, warm 1.8 ms, worst 2.0 ms, first graded 2.8 ms, 0 errors |
| main 61d81262 build | 6/6 PASS, warm 2.0 ms, worst 2.0 ms, first graded 2.9 ms | 6/6 PASS, warm 2.1 ms, worst 2.1 ms, first graded 3.1 ms |
| live gh-pages f3c-b/ (e4f92472) | 6/6 PASS, warm 2.3 ms, worst 2.3 ms, first graded 3.1 ms | 6/6 PASS, warm 1.7 ms, worst 1.9 ms, first graded 2.4 ms |

main+F4b0 behaves like main and like the live f3c-b/, with every setup frame other than context at most 8 ms. readback on the main build and on live f3c-b/ gives NOT EXERCISED, exit 3, because neither has pictures.

All headless numbers are a proxy, not phone figures.

## Build law

- One clock: no new rAF, timer or loop. The alpha read is in the picture load callback, outside frames.
- Pipes: one optional driver option. No core or sim change in F4b0. UNIT/TILE stay the only pipes.
- No copied chess trees. Own entry and pack are unchanged.
- No scope creep: 4 files, 46 lines.
- Mobile: the change moves 8 whole-sheet reads out of the first frames. The rebased r3 shows 0 reads in frames.

## 5. Recommendation on served or phone rows before the F4b0 merge

QA recommends merging F4b0 after this headless PASS and the CEO's own merge OK, with no separate F4b0 served or phone row. The phone proof of F1 then comes from F4b1 r3's published f4b/ page.

Reasons:
1. A phone row on F4b0 alone cannot test the fix. Main's trial page and live f3c-b/ open the bundled fixture, which has no pictures. readback says NOT EXERCISED on both. A phone run would only repeat the f3c-b/ baseline.
2. The regression risk to the f3c-b/ lit-look baseline is low, and it is bounded:
   - With no pictures, the page never fills the alphas map, so alpha(id) returns undefined and alphaOf falls through to the old path. The f3c-b/ page runs the same code as before.
   - The driver change only adds an optional lookup.
   - The headless trial on main+F4b0 matches main and live f3c-b/ (table above).
   - If an f3c-b/-type page did load unit pictures, the new load-time read happens outside frames, so it cannot slow a frame.
3. F4b0 is not published on its own. The next publish is F4b1 r3's f4b/, which carries F4b0's code together with the demo pictures. That is where readback, served and both phones can show the fix. QA already showed it headless on the rebased r3: readback PASS at SLOW=200 and 0, plants caught.
4. Holding F4b0's merge until the r3 phone rows pass does not work as a sequence. r3 is rebased onto main after F4b0 merges, so its publish and phone rows come after. Holding would mean building r3 on the F4b0 branch and publishing from there. That adds a branch publish without adding proof that r3's own phone rows won't give.

The standing rule still applies: merges need every phone row passing plus the CEO's own merge OK. For F4b0 there is no phone row it can pass or fail on its own. QA suggests recording that F4b0 has no phone row of its own, and that F1's phone gate is checked on F4b1 r3. The CEO decides. This is a QA recommendation, not a ruling.

## Notes (not blocking)

1. readback printed "warm frame 15.5 ms" once, on the main+F4b0 page at SLOW=0. The full trial on the same build measured the warm stage at 1.5-1.8 ms, and the other readback runs were 1.5-2.5 ms. It looks like a one-off headless stall. readback does not gate frame time.
2. The rebased r3 tree differs from 47488372 only by the kit commit's 4 docs and kit files. The r3 paste should name the expected tree on the new base, or say "same code as 47488372 plus the kit commit's files", so nobody reads the difference as drift.
3. served.mjs on a main+F4b0 build fails with 0 of 3 objects. That is expected, because served.mjs checks the demo project and main's page has none. Use the full trial for the main page path.
4. On rebase, FLOOR conflicted in the r1 commit only this time. The r3 paste should still expect FLOOR conflicts and end at 1368.

## Next steps

1. CEO merge OK for F4b0 (PR #162). CoS merges.
2. Builder rebases F4b1 r2 to r3 on main with F4b0 (FLOOR 1368, 395 lines), then QA reviews.
3. served.mjs and readback at SLOW=200 and 0 on the exact folder to publish.
4. gh-pages publish to f4b/ only after the CEO's typed OK.
5. Served check on the live page, then the CEO's phone rerun (S21 Chrome, Red Magic WebView): setup frames other than context at most 8 ms, first graded at most 8 ms. This is F1's real proof. Then the CEO's merge OK for F4b1.

## Repro (QA)

- Clone main, fetch PR #162. Check the chain with git log. Apply the kit's f4b0-trial.patch to 61d81262 and compare trees with cf23b8d1. Compare blobs with the guide's Files table. Run handback-paths.py on handback/step-f4b0.
- At cf23b8d1: npm ci, npm run green, tools tsc, step-size against 61d81262, the pins, the B kit smoke, the unit plant, and readback.mjs (expect exit 3).
- Rebase: git rebase --onto cf23b8d1 b9e1b4b0 faea7c6c, resolve FLOOR, set FLOOR 1368. Build with tools/f3c-b-trial/build.ts, then run served.mjs and readback at SLOW=200 and 0. Plants: commit each plant in a separate worktree, build, and run readback (expect FAIL with 8 reads).
- Main page path: build the trial page from cf23b8d1 and from 61d81262, and take live f3c-b/ from gh-pages. Run the full headless trial at 390 and 360 on each.
