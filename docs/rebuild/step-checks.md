# step-checks: Checks A–C r1, check A (`box-paths`) + shared `tools/checks/report.ts` (checks A–C, part 1 of 3)

The rebuild record for Checks r1 (`checks`), merged as PR #170. Checks r1 adds the first of three hand-run check scripts under new `tools/checks/`: `box-paths.ts` scans the given files or folders recursively (text files only) for the three box path prefixes and prints `box-paths PASS` or `box-paths FAIL (n)`, then one `<path>:<line>: <hit>` line per hit; `--allow <path>` exempts a checker that quotes the patterns; exit codes are 0 PASS, 1 FAIL and 2 usage or input error, and the check never writes to what it scans. `report.ts` holds the shared printer, usage line and exit codes that r2 (check B, `kit-presend`) and r3 (check C, `qa-verify`) reuse. The checks are hand-run tools, never shipped, and reach `npm run green` only through their tests. Nothing in `src/` changes, so nothing visible changes. Checks B and C are not built in r1.

**Outcome.** Checks r1 merged as PR #170 on 18 Dec 2026 at 15:43 London, merge `a7de0c44`, after QA's review **PASS / OK TO OPEN PR & MERGE, no must-fix** and the CEO's typed merge OK. Green on the merge: 1404 pass / 0 fail, `tests/FLOOR` **1404**. One builder round, no rework. QA's post-merge check **PASS** at `0350fd7d`: `docs/qa/step-checks-postmerge-check.md` sha256 `8c9c51353d420bef7f952c6d42dbb72591b83c02e027794264e8347a1fbf4c7d` (pushed as `b01e5de8`). No gh-pages publish: `gh-pages` stays `081c9b94`.

Guide: `docs/maker/steps/step-checks.md` (CoS kit r1, 2026-12-18, sha256 `08624f1f87c79f0aa06760a2132502cfa57838c25c565b4802bdace6fb9d960e`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| RE1a post-merge docs | `78d35b23348df2d49a0dda5ccaecb6669139477d` (18 Dec 13:10:04), tree `a76c26c5592d2c8fe8d471d95d94a63950aa56f7`: QA's RE1a post-merge check, docs only |
| Checks r1 kit push and branch base | `bd4504313e19634c980758e52fd3f1cf49c9e027` (18 Dec 13:30:47), tree `e97b80570f4f50903162729b8fb621673ecb1b60`, parent `78d35b23`: the checks guide r1 and QA's kit review `docs/qa/step-checks-r1-kit-review.md` sha256 `65fcae66f880244dc7b8c8545b1760b70b0d39131fe9f32675147b84b4534949`, **OK TO SEND**, no must-fix. No kit folder. Pushed by Chief Of Staff |
| Checks r1 branch | `step/checks-r1-chatA` from `bd450431`. Code head `b5ad16fef1ff0be8e7924f963e5b5bfe7222c1e7` (18 Dec 14:08:12, tree `d979334a232c24e9e607078fab9f211b4f95bdd7`); tip `900e4daba68714fa86212703697c84b54c03d10d` (18 Dec 14:09:14, tree `92c50db26f226e4ef31f2e16576a65b2bf527094`) with the hand-back. Counted 350 (+349 −1) |
| Chief Of Staff verify | PASS before PR #170: remote tip and tree match, merge-base `bd450431`, ancestry (2 commits, no merges), code diff only the 4 r1 Files-table paths, hand-back commit adds only `handback/checks/r1/` (`HANDBACK.md`, `changed-files.txt`, `stat.txt`), green 1404 / 0 and `tests/FLOOR` 1404, check:floor, check:law and check:state OK, `check:diff` findings 0 against `bd450431`, depcruise 0 violations, eslint clean, tools tsc only the three known lines, step size 350 (+349 −1), b2s smoke 37 ok **SMOKE PASS**, the three merge-guard pins unchanged, handback paths 0 hits, the FAIL line exactly `box-paths FAIL (n)`, tests write temp files only under `TMPDIR`, Acceptance 1–6 each covered by a test, no box paths outside `PREFIXES` in `tools/checks/box-paths.ts` and no tokens, merge-tree `92c50db2` |
| QA review, Checks r1 | `docs/qa/step-checks-r1-review.md` sha256 `a3a4b8e38a4f48e487cae1ac425430694c1f4bae6e545d4444b8ae625c59f4e9`, **PASS / OK TO OPEN PR & MERGE, no must-fix**. QA reran everything from a fresh anonymous clone with `TMPDIR` set, and ran extra cases on the check. No phone rows for this step: the checks are hand-run tools with no screen |
| QA review docs push | `0cb5a9d8e2ad20143a50152a65bdc94a156b2812` (18 Dec 14:49:49), tree `d53b4a0638402ffbca4d21048b537ae7559b1347`, parent `bd450431`: the QA review and rebuild README row 75, docs only. `verify-push` **PASS** at main's floor 1397 |
| PR #170 | Opened by Chief Of Staff from `step/checks-r1-chatA` into main (`0cb5a9d8`), not merged then |
| CEO merge OK | 18 Dec 15:39, "Ok to merge", typed by the CEO in QA's chat (message t1117u), verified first-hand before this merge |
| Merge #170 (Checks r1) | `a7de0c44ab1c05569e9ba7ddb1ac90ba91072e1a` (18 Dec 15:43:26), tree `0e7b90fc532ec76df7764fdb8e97540cbb71496b`. Parents `0cb5a9d8e2ad20143a50152a65bdc94a156b2812` and `900e4daba68714fa86212703697c84b54c03d10d`. `merge-pr.sh` with `--expect-tree 0e7b90fc…` (the `git merge-tree` result of main and the tip; it differs from the tip tree `92c50db2` only by the two docs files on main); branch kept. `verify-merge` floor 1404: **PASS**; parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip only by the 2 docs files from main, tree matches, pins 5/5 unchanged, green 1404 / 0, smoke 0 failed |
| QA post-merge | `docs/qa/step-checks-postmerge-check.md` sha256 `8c9c51353d420bef7f952c6d42dbb72591b83c02e027794264e8347a1fbf4c7d`, **PASS**, checked at `0350fd7d` (pushed as `b01e5de8`) |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f` |
| Tests | Main before Checks r1: 1397. Checks r1 adds 7: **1404 pass / 0 fail**, `tests/FLOOR` **1404** |
| Publish | No gh-pages publish. `gh-pages` stays `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. Any page publish needs the CEO's typed OK |

## (b) Files

| File | + / − | Landed at `a7de0c44` (blob) |
|---|---|---|
| `tools/checks/report.ts` (new) | +27 −0 | `89ea78d34123af44512efb7d564db2f63ba5ee11` |
| `tools/checks/box-paths.ts` (new) | +181 −0 | `38b8d8731b0e46b756767eeb3de2252f44ca4327` |
| `tests/tools/checks-box-paths.test.ts` (new) | +140 −0 | `2e4cc917bd98d6123856d076f0cb0099af04f3dd` |
| `tests/FLOOR` (1404) | +1 −1 | `ed45f450e2506725de6cb2baeda14fb924af4ce6` |
| **Total** | **350 (+349 −1)** | |

The guide's r1 Files table lists these 4 paths and leaves the blobs to the builder; the landed blobs equal those listed in the hand-back. Hand-back: `handback/checks/r1/HANDBACK.md` (`6caf1745`), `changed-files.txt` (`38f2ebd8`) and `stat.txt` (`fa661bbb`).

## (c) Key code and git commands

- **Shared output.** `tools/checks/report.ts` exports exit codes 0, 1 and 2, the usage line printer and `printResult`, which prints `<check> PASS` or `<check> FAIL (<n><tail>)` plus one line per reason.
- **Check A.** `tools/checks/box-paths.ts` holds the three prefixes in `PREFIXES`, treats a file as text by the suffix set `TEXT_EXT` (the kit hand-back checker's set), does not follow symlinks (`FOLLOW_LINKS` false), sorts hits by path, line and position, and passes an empty `A_FAIL_TAIL` so the FAIL line reads `box-paths FAIL (n)`. `--allow` matches the printed path exactly.
- **Tests.** `tests/tools/checks-box-paths.test.ts` adds 7 tests for Acceptance 1–6 plus a missing path and symlinks. It builds the prefixes at run time and makes temp folders only under `TMPDIR`; it throws if `TMPDIR` is unset.
- Full diff: `git diff bd450431 a7de0c44 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. The new tests need `TMPDIR` set, so green fails when it is unset (5 of the 7 tests throw). Runs of green and the verify scripts set `TMPDIR` to a folder with free inodes.
2. Nothing else went wrong. One builder round, no rework; QA found no must-fix on Checks r1.

## (e) Do it right first time

- Set `TMPDIR` before `npm run green`, `merge-pr.sh`, `verify-merge` and `verify-push` once tests depend on it.
- Run `box-paths` with repo-relative paths: hit lines print the path as given.
- Keep `handback-paths.py` for hand-backs; check A covers only the three guide prefixes.

## Notes (not blocking), from QA

1. Check A misses the temp-folder prefix and `/home/<other>`; recorded in Decisions, and `handback-paths.py` stays in use for hand-backs.
2. `npm run green` fails if `TMPDIR` is unset.
3. `--allow` matches only the exact printed path.
4. Text detection is by suffix, so extensionless and UTF-16 files are skipped.
5. The match is a substring with no boundary, so a relative import ending in the third prefix counts as a hit (seen only in `node_modules`).
6. Hit lines print the path as given, so an absolute path argument puts that path in the output.
7. Older files on main hold real box paths: `docs/` 379 hits, of which QA classes 341 as real, and `behaviour-library/behaviours.json` 1046, all real. QA recommends a separate cleanup step; it does not block r1.

## (f) Rebuild check

From a worktree at `a7de0c44`, with `TMPDIR` set:

```
npm ci && npm run green
# 1404 pass / 0 fail
# check:floor OK (pass 1404, floor 1404)
sh scripts/step-size.sh bd450431
# step-size: 350 changed lines (+349 -1) against bd450431
node tools/checks/box-paths.ts handoff/steps/tests/step-f3c-b2s/handback-paths.py
# box-paths FAIL (2)
node tools/checks/box-paths.ts handoff/steps/tests/step-f3c-b2s/handback-paths.py --allow handoff/steps/tests/step-f3c-b2s/handback-paths.py
# box-paths PASS
git rev-parse HEAD:tools/art-bake/body.ts
# 4977e22cad7ab3a146442c6eca93aadbef3cdef6
git show HEAD:handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256sum
# cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
git show HEAD:src/types/core-types.ts | sha256sum
# 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f
```

The b2s smoke needs `PLAYWRIGHT_CORE` and `CHROME`: `node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>` prints 37 ok and `SMOKE PASS`.

## Blob check

Each product file must have the git blob id in the "Landed" column in (b) at `a7de0c44`.

## Next

Checks r2, check B (`kit-presend`), when its kit is sent; it may itself need a split at the 400-line cap.
