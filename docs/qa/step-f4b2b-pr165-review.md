# Step F4b2b r1 PR #165 review (QA & Build Guard)

PR #165, branch step/f4b2b-r1-chatA. Tip 04b95715 (tree 3792ff68), code commit 90ec0d02 (tree 332fbc44), base 8f9de5ba (the F4b2b kit r2 commit, main tip).
Kit: share folder f4b2b-r2, SHA256SUMS 01c582f2..., trial tree 38b057fa (QA r2 recheck: OK TO SEND).
All checks were rerun by QA from a fresh anonymous clone. CoS's and the builder's greens were not used, and EA's verify scripts were not run. Repo branches were not touched and nothing was pushed.
The PR data was read with the public API anonymously; no token was needed.

## Verdict: PASS

OK TO MERGE, pending the CEO's typed merge OK. No must-fixes. All CoS claims reproduced.

## 1. Base, chain, trees

| Check | Result |
|---|---|
| main tip | 8f9de5ba326d689af92fb749712fdf4bef8d9af7, "F4b2b kit r2: step doc, scope card r4, roadmap L123, tap-path and plants kit, QA kit review and r2 recheck", 15:22:50 London. It is on main (it is main's tip) and is the docs-only kit push. Parent d2b5287d, whose parent is e4572e21 |
| Kit commit content | 8 files, all docs or kit: roadmap L123, scope card r4, guide r2, docs/qa/step-f4b2b-kit-review.md, docs/qa/step-f4b2b-r2-kit-recheck.md, and the 3 kit files under handoff/steps/tests/step-f4b2b/. No code |
| Kit docs vs r2 kit | guide 7d869338, scope r4 5426dd69, roadmap 42dc9459, tap-path f8d7f710, plants dca13462, kit SHA256SUMS 8fa60641: all match the r2 kit. The two QA docs match QA's own files (ba18d704, c7ed3ae6). No drift |
| PR | open, not merged; base main; head 04b95715; mergeable true, mergeable_state clean |
| Commits | 8f9de5ba -> 90ec0d02 (code) -> 04b95715 (hand-back). Two commits, no merges |
| Code tree | 332fbc44. Differs from the trial tree 38b057fa only by docs and kit files added to main after e4572e21 (the kit commit's 8 files, plus d2b5287d's 2 docs files). src, tools and tests are identical: 0 differing files. The hand-back says the same |
| Tip vs code head | identical outside handback/: the hand-back commit adds only its 3 files |
| Mergeability | git merge-tree --write-tree origin/main 04b95715 gives 3792ff68, the tip tree, with no conflict. Main has not moved past the base |

## 2. Diff and hand-back

| Check | Result |
|---|---|
| Code diff vs base | exactly the 9 Files-table paths, +380 -17 |
| Blobs | all 9 match the Files table in docs/maker/steps/step-f4b2b.md: objects.ts ce1c0929, FLOOR 30ed602b (1378), test 461659a1, app.css 30071620, home.ts c2a38d26, map-pictures.ts ecab083a, pack-footprints.ts 4c710fe3, stage.ts 94ead47f, tool-bar.ts 4ceb3689 |
| Guide match | the PR code diff (8f9de5ba..90ec0d02) is byte-equal to the r2 guide's embedded diff |
| Off-limits paths | no change under src/core, src/project, src/runtime, src/types, tools/play-stage, tools/art-bake, fixtures, data, docs, handoff, package.json or package-lock.json |
| Hand-back commit | adds only handback/step-f4b2b/r1/: HANDBACK.md aa3152f1, changed-files.txt 5ed6a50f, stat.txt 4ffbac09. changed-files.txt and stat.txt match the real diff |
| "0 handback paths" | handback-paths.py handback/step-f4b2b prints "handback paths: 0 hits". This is the path gate from the guide's Acceptance 9: it checks the hand-back files for local paths, and 0 hits means none were found. It does not mean the hand-back is missing. No contradiction |
| Box paths / tokens | a grep for box-path prefixes and token patterns over the added lines of 8f9de5ba..04b95715 finds 0 |
| Kit sums | (cd handoff/steps/tests/step-f4b2b && sha256sum -c SHA256SUMS): both OK |

The hand-back matches QA's reruns: 1378/0, FLOOR 1378, 397 lines, tap-path 26 ok, plants 7/7, b2s 37 ok, the pins, tools tsc 3 known lines. It quotes the code head 90ec0d02 and tree 332fbc44, and explains that it cannot store its own tip sha. It says plants a to d printed "0 failing" on its run because node --test printed TAP; in QA's run they printed 1 failing each. Either way all seven were CAUGHT. It has the Helpers & self-review section. No overclaim found.

## 3. Reruns at the PR tip 04b95715 (fresh worktree)

| Check | QA result |
|---|---|
| npm ci | exit 0 |
| green | 1378 tests, 1378 pass, 0 fail; check:floor OK 1378; check:state OK; check:law OK; check:diff findings 0 (base 8f9de5ba); exit 0 |
| eslint --max-warnings 0 | exit 0 |
| check:diff 8f9de5ba | findings 0 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts(101,28); tools/maker/home.ts(194,221) and (194,266)) |
| Step size | 397 changed lines (+380 -17) against 8f9de5ba |
| Tap-path smoke | 26 ok, 0 FAIL, SMOKE PASS, exit 0 |
| Plants (kit script) | a-d CAUGHT (1 failing each); e CAUGHT (4 failing); f CAUGHT (14 failing); g CAUGHT (2 failing); restored: clean; PLANTS PASS; exit 0 |
| b2s smoke | 37 ok, SMOKE PASS, exit 0 |
| Pins | body.ts blob 4977e22c; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; core-types.ts sha256 897d51db... |
| PNG diff | 0 changed PNGs since 8f9de5ba |
| Tree after | clean |

## 4. F1 repro on the PR tip (QA probe, touch, demo project, red house picked)

Same results at 390x844 and 360x800:

| Case | Result |
|---|---|
| C1: no ghost; slow 14 px out-and-back slide, 900 ms, on empty (3,1) | no ghost: PASS |
| C2: ghost on (1,1); same slow slide on (4,1) | ghost stayed: PASS |
| C3: Move mode; same slow slide on (4,1) | house stayed, Move still on: PASS |
| Slow slide from (3,1) ending on (4,1), 900 ms and 200 ms | no ghost: PASS |
| Ghost shown; slow slide from (4,1) ending on (3,1) | ghost stayed: PASS |
| Ghost shown; pinch, then first finger held 800 ms on (4,1) | ghost stayed: PASS |
| Move; slow slide ending on another cell; pinch then hold | house stayed, Move still on: PASS |
| Still long press 800 ms on (1,1) | ghost shown and "Place here": PASS |
| Ghost shown; still long press 800 ms on (4,1) | ghost moved there, acts as a tap: PASS |
| Move; still long press 800 ms on (4,1) | house moved there, acts as a tap: PASS |
| Page errors | 0 |

## 5. Build law and drift

- One clock / rAF: no new rAF, timer or clock. The touch guard uses pointer events only.
- Pipes: UNIT and TILE stay the only pipes; the maker reuses F4b2a's standAll and nudge reader, no game rule.
- No copied chess trees. Own entry and pack unchanged.
- Scope: the 9 files are maker, src/editor and tests, as in the guide. Within the Done means line.
- core-types.ts frozen (N3): unchanged.
- Mobile: the tap-path smoke runs touch at 390 and 360, including row 10c; "Place here" is 48 px.
- Docs vs code: the code is the r2 guide's code byte for byte, so no drift from the guide.

## 6. Phone rows

- The guide's Done means line and its 9 Acceptance items do not mention a phone, a device or phone rows. Must NOT says "Never publish a page". The scope card does not ask for phone rows either.
- No page goes up for this step (gh-pages is still 081c9b94), so there is no page to run phone rows on.
- The phone-row gate applies only to steps that have phone rows. F4b2b has none, and its touch behaviour is checked by the tap-path smoke (touch, 390x844 and 360x800, including the slow slide) and by QA's F1 probe. So the merge can go ahead without phone rows.
- The CEO's phone walkthrough stays where the roadmap puts it, at F6.

## Notes (not blocking)

1. Scope card r4 still calls docs/qa/step-f4b2a-pr164-review.md "QA's F4b2a post-merge review" (noted in the r2 recheck). Label only.

## Next steps

1. CEO typed merge OK for PR #165, then CoS merges.
2. QA post-merge check.
3. F5.

## Repro (QA)

- Clone the repo anonymously; git fetch origin pull/165/head. git log for main, the kit commit and the PR chain; read the PR with the public API.
- git diff --name-status for d2b5287d..8f9de5ba, 8f9de5ba..90ec0d02 and 90ec0d02..04b95715; sha256 of the kit docs on 8f9de5ba against the r2 kit; compare the 9 blobs with the guide's Files table; diff 8f9de5ba..90ec0d02 against the guide's embedded diff; diff 38b057fa against 90ec0d02; git merge-tree --write-tree origin/main 04b95715.
- At 04b95715: npm ci, npm run green, eslint, tools tsc, sh scripts/step-size.sh 8f9de5ba, tap-path.mjs, plants-f4b2b.py on the committed tree, the b2s smoke, the pins, the PNG diff, kit sums, handback-paths.py.
- F1 probe: CDP touch gestures as in section 4, reading the ghost, object cells and dock text.
