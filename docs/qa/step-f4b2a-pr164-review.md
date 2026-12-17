# Step F4b2a r1 PR #164 review (QA & Build Guard)

PR #164, branch step/f4b2a-r1-chatA. Tip aa889524 (tree de5ed1e5), code commit 825d69ea (tree 81e96242), base f7ba8861 (the F4b2a kit commit, main tip).
Kit: share folder f4b2a, SHA256SUMS 5873f51e..., trial tree c67251ba.
All checks were rerun by QA from a fresh anonymous clone. CoS's and the builder's greens were not used, and EA's verify scripts were not run. Repo branches were not touched and nothing was pushed.
The PR data was read with the public API anonymously; no token was needed.

## Verdict: PASS

OK TO MERGE, pending the CEO's typed merge OK. No must-fixes.

## 1. Base, chain, trees

| Check | Result |
|---|---|
| main tip | f7ba8861, "F4b2a kit: step doc, scope card r2, plants kit, QA kit review", parent 8f99af17 |
| Kit commit content | 5 docs/kit files: scope card r2 (4ee1b3aa), guide (f67ace3c), QA kit review (457d05ba, same as QA's doc), kit SHA256SUMS (6f4f3217), plants (8a45347d). All match the kit |
| PR | open; base main f7ba8861; head step/f4b2a-r1-chatA at aa889524 |
| Commits | f7ba8861 -> 825d69ea (code) -> aa889524 (hand-back). Two commits, no merges |
| Code tree | 81e96242. Not equal to the trial tree c67251ba, and that is expected: the trial was cut from 8f99af17, before the kit commit. Rebuilding the trial on 8f99af17 gives c67251ba. The code commit differs from it only by the kit commit's 5 docs/kit files; src, tools and tests are identical (diff 0 lines). The hand-back says the same |
| Tip vs code head | identical outside handback/ |

## 2. Diff and hand-back

| Check | Result |
|---|---|
| Code diff vs base | exactly the 12 Files-table paths, +229 -63 |
| Blobs | all 12 match the Files table (footprint.ts 668c3611, grid.ts c48adfb1, index.ts a268c768, read-project.ts 905ba1a4, placed.ts 64129b47, world-scene.ts b4c7b15a, FLOOR 74d3d605 = 1374, test f8807b4a, pack-manifest.json 77991ee6, pack.ts bd56d590, board.ts 56a14af1, objects.ts f66f0966) |
| Guide match | the PR code diff is byte-equal to the guide's embedded diff |
| Off-limits paths | no change under tools/maker, src/editor, src/sim, src/types, fixtures, data, docs, handoff, package.json or package-lock.json |
| Hand-back commit | adds only handback/step-f4b2a/r1/: HANDBACK.md, changed-files.txt, stat.txt. The guide's Acceptance allows the hand-back folder, and the earlier F4b0 hand-back had the same three files. changed-files.txt and stat.txt match the real diff |
| Box paths / tokens | handback-paths.py prints "handback paths: 0 hits"; a grep for box-path prefixes and token patterns over the added lines of the whole PR finds 0 |

The hand-back matches QA's reruns: 1374/0, 292 lines, plants CAUGHT, b2s 37 ok, the pins, no PNG diff. It explains that the code tree differs from the trial tree only by the kit docs. It notes that the plants script printed "no count" on its run; in QA's run the script printed the fail counts (1, 3, 1). Either way all three plants were CAUGHT. No overclaim found.

## 3. Reruns at the code commit 825d69ea (fresh worktree)

| Check | QA result |
|---|---|
| npm ci | exit 0 |
| green | 1374 tests, 1374 pass, 0 fail; check:floor OK 1374; check:state OK; check:law OK; check:diff findings 0 (base f7ba8861); exit 0 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts(101,28); tools/maker/home.ts(194,221) and (194,266)) |
| Step size | 292 changed lines (+229 -63) against f7ba8861 |
| Plants (kit script) | a CAUGHT (fail 1), b CAUGHT (fail 3), c CAUGHT (fail 1); restored: clean; PLANTS PASS; exit 0 |
| B kit smoke | node handoff/steps/tests/step-f3c-b2s/smoke.mjs: 37 ok, SMOKE PASS, exit 0. The F4b2a kit has no served.mjs; the guide's Acceptance 6 names this smoke |
| Pins | body.ts blob 4977e22c; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; core-types.ts sha256 897d51dbb6cd4056... |
| PNG diff | 0 changed PNGs; git diff --stat over tools/art-bake/pack is empty |
| Tree after | clean |

All CoS claims reproduced. No mismatch.

## 4. Build law and drift

- One clock / rAF: no new rAF, timer or clock in the diff.
- Pipes: footprint.ts handles cells, footprints and blocks only. UNIT and TILE stay the only pipes.
- No copied chess trees. Own entry and pack unchanged.
- Scope: the 12 files are engine, Test and the pack writer. No F4b2b maker code. Within the guide's Done means line.
- core-types.ts frozen (N3) and b2s SHA256SUMS cb9e37b4: both unchanged.
- Mobile: the stand rule runs at load, checks footprints by their corners, and holds at most one cell set. The nudge is a draw offset. No per-frame cost added.
- Docs vs code: the code is the guide's code byte for byte, so no drift from the guide. The nudge and stand rules match CN-031 and project-format r44, as in the kit review.

## Kit review nits (non-blocking), status

1. Scope card r2 keeps its r1 header ("Blocked on: DSK's format change notice", old branch name): **remains**. The kit commit pushed the card unchanged (4ee1b3aa).
2. 292 + 352 = 644 against the whole F4b2 counted at 640, unexplained: **remains**.
3. Test 5 checks drawn offsets, not the cast shadow position directly: **remains** (test unchanged, blob f8807b4a).
4. cellOf ignores a tile side above 4096 while the nudge reader has no cap: **remains**.

None blocks the merge.

## Next steps

1. CEO typed merge OK for PR #164, then CoS merges.
2. QA post-merge check.
3. F4b2b (maker Objects tool) after F4b2a merges and UX rules the ghost.

## Repro (QA)

- Clone the repo anonymously; git fetch origin pull/164/head. Check git log for main, the kit commit and the PR chain; read the PR with the public API.
- Rebuild the trial: git am the kit's f4b2a-trial.patch on 8f99af17, compare with c67251ba, then diff that tree against 825d69ea.
- Compare the 12 blobs with the guide's Files table; diff the PR code against the guide's embedded diff.
- At 825d69ea: npm ci, npm run green, tools tsc, sh scripts/step-size.sh f7ba8861, python3 handoff/steps/tests/step-f4b2a/plants-f4b2a.py ., the b2s smoke, the pins, the PNG diff.
- Hand-back: python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f4b2a; grep the PR diff for box-path and token patterns.
