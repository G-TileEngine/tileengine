# Step F4b2b kit r2 recheck (QA & Build Guard)

Kit: share folder f4b2b-r2 (guide step-f4b2b.md r2, paste step-f4b2b-r2-paste.md, scope card step-f4b2.md r4, roadmap.md, PUSH-LIST, VERIFY, QA note, trial patch, kit/step-f4b2b tap-path smoke and plants). Base: main e4572e21. The r1 kit folder is untouched (its SHA256SUMS is still 19f1a027...).
Single rework round after QA's r1 review (NOT OK TO SEND, F1). All checks were rerun by QA on fresh worktrees of a fresh anonymous clone. EA's verify script was not run, no kit file was edited, nothing was pushed and no one was messaged.

## Verdict: OK TO SEND

F1 is fixed. All three F1 cases and the extra variants pass on r2 at 390x844 and 360x800, and a still long press still acts. Every EA claim reproduces. No new findings; two small wording notes below are not blocking.

## F1 recheck (QA probe, touch, demo project, red house picked)

| Case | r1 code | r2 code (390 and 360) |
|---|---|---|
| C1: no ghost; slow 14 px out-and-back slide, 900 ms, on empty (3,1) | ghost shown on (3,1) | no ghost: PASS |
| C2: ghost on (1,1); same slow slide on (4,1) | ghost moved to (4,1) | ghost stayed on (1,1): PASS |
| C3: Move mode; same slow slide on (4,1) | house moved from (1,1),(2,1) to (4,1),(5,1) | house stayed, Move still on: PASS |
| V1: slow slide from (3,1) ending on (4,1), 900 ms, no ghost before | ghost shown | no ghost: PASS |
| V1b: fast slide from (3,1) ending on (4,1), 200 ms | ghost shown | no ghost: PASS |
| V2: ghost on (1,1); slow slide (4,1) to (3,1) | ghost stayed on (1,1) | ghost stayed: PASS |
| V3: ghost on (1,1); pinch, then the first finger held 800 ms on (4,1) | ghost moved to (4,1) | ghost stayed: PASS |
| V4: Move; slow slide (4,1) to (3,1) | (move already ended by C3 on r1) | house stayed, Move still on: PASS |
| V5: Move; pinch, then hold 800 ms on (4,1) | (move already ended by C3 on r1) | house stayed, Move still on: PASS |
| S1: still long press 800 ms on (1,1) | ghost shown | ghost shown and "Place here": PASS, long press still acts |
| S2: ghost on (1,1); still long press 800 ms on (4,1) | ghost moved to (4,1) | ghost moved to (4,1): PASS, acts as a tap |
| S3: Move; still long press 800 ms on (4,1) | house moved | house moved to (4,1): PASS, acts as a tap |
| Page errors | 0 | 0 |

- Fix: tools/maker/home.ts, the long-press pointerup now needs held.act === act, 500 ms or more, and !board.dirty. The guard's tracker listens in the capture phase, so board.dirty is set before this listener runs. The ?? "" to || "" change reads the same for a missing attribute (getAttribute gives null or a string).
- Code diff r1 trial to r2 trial: only that one line in tools/maker/home.ts.

## Integrity

| Check | Result |
|---|---|
| Root SHA256SUMS | 01c582f2957dc06f..., matches; 26 entries, all OK |
| Kit SHA256SUMS | 8fa60641..., matches; tap-path.mjs f8d7f710 and plants-f4b2b.py dca13462 OK |
| Claimed hashes | all match: guide 7d869338 (670 lines), paste 8ed296cd, scope r4 5426dd69, roadmap 42dc9459, PUSH-LIST 7e7cb427, VERIFY 6b1306df, QA note 10c7b906; trial patch fadc7db1 matches PUSH-LIST |
| Modes | folders 755, files 444 |
| Box paths | 0 hits for /workspace, /tmp, /home in the whole kit folder |
| Guide diff vs trial patch | the embedded diff is the r2 code; applying it gives the trial tree below |
| origin/main | still d2b5287d, parent e4572e21; changes only docs/qa/step-f4b2a-postmerge-check.md and docs/rebuild/step-f4b2a.md, no overlap with the 6 push-list paths. The guide diff applies cleanly on d2b5287d, and the kit files drop in cleanly |
| gh-pages | 081c9b94, unchanged |

## r1 to r2 changes

- Code: one line in tools/maker/home.ts (the F1 fix). The other 8 files are byte-identical to r1.
- tap-path.mjs: adds row 10c (slow 14 px slide, 3 x 300 ms) with the three checks, plus objCells and moving in look().
- plants-f4b2b.py: plant f now replaces the whole ghostLine body with valid TypeScript; new plant g removes "&& !board.dirty".
- Guide r2: revision line, scope card r4 named, 397 lines, home.ts blob c2a38d26 and +23 -2, the "Tap another tile" bar text (UX detail 3), the long-press fix (detail 5), 13 rows / 26 ok, row 10c, seven plants, the committed-tree note, acceptance 3 and 5 updated.
- Scope card r4: new section "Deferred F4b2a nits (scope r4, owner EA)" recording nits 3 and 4 for a later carries step; F4b2b size updated to 397.
- Paste: r2 go-line, guide r2 sha and 670 lines, trial tree 38b057fa, 26 ok, seven plants, 397 lines. L1-2 unchanged; ChatA only.
- VERIFY: 26 ok, plants a to g, and the note that plants report "restored: DIRTY" on a staged uncommitted tree.
- Roadmap: unchanged from r1 (42dc9459).
Nothing else changed beyond the stated items.

## Apply and reruns (fresh worktrees at e4572e21)

| Check | QA result |
|---|---|
| Apply guide diff on e4572e21 | clean; tree 38b057fa2a434dcf9d50bbc3ba2cc5c5b21e2f3f, matches EA's trial tree |
| Simulated docs-only kit commit on e4572e21 | 05df378f, 6 files; guide diff applies and commits cleanly (tree 0d17bec8) |
| Files and blobs | exactly the 9 Files-table paths; every blob matches the table |
| Step size | 397 changed lines (+380 -17) against e4572e21, and 397 (+380 -17) against the simulated kit commit; under 400 |
| FLOOR | 1378 |
| green | 1378 tests, 1378 pass, 0 fail; check:floor OK 1378; check:state OK; check:law OK; check:diff findings 0 (base e4572e21); exit 0 |
| check:diff against the kit commit | findings 0 |
| eslint --max-warnings 0 | exit 0 |
| tools tsc | exit 2, only the 3 known lines |
| Tap-path smoke on r2 | 26 ok (13 rows at 390x844 and 13 at 360x800, including 10c), SMOKE PASS, exit 0 |
| Tap-path smoke (r2 kit) on r1 code | FAIL 10c at 390 and at 360 ("a slow slide showed the ghost"), SMOKE FAIL (2), exit 1: the new row catches F1 |
| Plants (committed trial) | a-d CAUGHT (unit, 1 failing each); e CAUGHT (4 failing); f CAUGHT (14 failing); g CAUGHT (2 failing); restored: clean; PLANTS PASS; exit 0 |
| Plant f alone | planted tool-bar.ts is valid TypeScript; tools tsc still 3 known lines; eslint on the file exit 0; smoke 14 FAIL lines, 0 SyntaxError: caught by behaviour |
| Plant g alone | FAIL 10c at both sizes |
| b2s smoke | 37 ok, SMOKE PASS, exit 0 |
| Pins | body.ts blob 4977e22c; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; core-types.ts sha256 897d51db...; PNG changes 0 |
| Tree after | clean |

## Build law and docs

- One clock / rAF: no new rAF, timer or clock. Pipes, chess trees, entry and pack: unchanged from r1, no issue. Scope: same 9 files, no creep.
- Mobile: the fix closes the slow-slide path on the long-press release; "Place here" stays 48 px.
- Docs against code: the guide's detail 5 describes the fix correctly; detail 3 now names "Tap another tile". Done means says 397 counted lines and seven plants, matching.
- Branch name: the paste, guide and scope card all say step/f4b2b-r1-chatA, with hand-back handback/step-f4b2b/r1/. The branch has not been pushed yet, and this is the builder's first round (the r2 is the kit's revision), so the name is consistent and not misleading.
- Earlier notes: QA nits 3 and 4 are now recorded in scope card r4, which lands on main, with owner EA. Plant f is fixed. The "Tap another tile" text is documented. All closed.

## Notes (not blocking)

1. Scope card r4 calls docs/qa/step-f4b2a-pr164-review.md "QA's F4b2a post-merge review". That file is QA's PR #164 review; the post-merge check is docs/qa/step-f4b2a-postmerge-check.md. Both list the same nits, so the content is right; only the label is off.

## Repro (QA)

- In the kit folder: sha256sum SHA256SUMS; sha256sum -c SHA256SUMS; (cd kit/step-f4b2b && sha256sum -c SHA256SUMS); modes; scan for box paths; diff against the r1 kit folder.
- Fresh clone: git ls-remote origin main gh-pages; git diff --name-status e4572e21 origin/main; apply the guide diff on e4572e21 and on d2b5287d; compare the tree with 38b057fa.
- Simulated kit commit with the 6 push-list files; apply and commit the guide diff; sh scripts/step-size.sh against each base; compare blobs with the Files table.
- npm ci; npm run green; npx eslint --max-warnings 0 .; node scripts/check-diff.ts <kit commit>; npx tsc -p tools/tsconfig.json --noEmit; tap-path.mjs; plants-f4b2b.py on the committed tree; b2s smoke; pins.
- r1 code with the r2 tap-path.mjs: row 10c fails at both sizes.
- F1 probe: CDP touch gestures as in the table (slow 14 px out and back over 900 ms; slide to the next cell; pinch then hold; still long press 800 ms), reading the ghost, object cells and dock text.
