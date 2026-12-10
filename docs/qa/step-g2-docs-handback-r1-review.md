# QA review: G2 docs hand-back r1 (PR #144, `step/step-g2-docs-r1-chatA`)

Verdict: **OK TO MERGE.** Tip 2367ebc1 (tree 7e335cd9), code head 34f1dd2a (tree 7bd14f54), kit base 65fa47ad (it differs from 867c445b only in docs and kit folders). The PR's base is main b5f6a6c5.

QA reran:
- 9 counted paths. Every blob at the code head matches the guide's Files table (BUILD_GUIDE f82984fe, host-guide c985a34e, checklist c3ba3a8c, HAND-BACK 34161cae, doc-cites.ts 18ff1e42, step-size.sh 0b2f90a6, FLOOR 7ae5be65, docs-cites test 2c0b7432, step-size test 2d6302d7). The hand-back commit touches only `handback/step-g2-docs/r1/`.
- Size: `sh scripts/step-size.sh 65fa47ad` at the code head prints 172 (+147 −25), the normal band, under the 182 limit.
- Merge onto b5f6a6c5: `git merge-tree` gives 074fe799, the expected tree, with no conflicts.
- On that merge tree: the kit sums verify, both shipped tests are byte-identical to the kit's, and `handback-paths.py` prints 0 hits.
- `npm run green` exits 0: tests 1329, pass 1329, fail 0; check:floor OK (pass 1329, floor 1329); check:state OK; check:law OK; check:diff findings 0 (base b5f6a6c5).
- plants-g2.py: 21/21 caught, exit 0, tree clean.
- HANDBACK Green section quotes the summary only, with the code head sha and tree.

Accepted drift (QA accepted the drift. Not blocking, no edit required):
- The tip commit message doesn't quote the tip sha, and the HANDBACK doesn't claim it does.
- The checklist diff rewrites two older lines that named box or out-of-repo paths into repo-relative wording. This is inside the Files table blob and an improvement.
- Run on a merge commit with an older explicit base, `step-size.sh` counts everything since that base (788 lines against 65fa47ad on the merge tree). It's meant for a step branch against its own base, as the guide says.

FLOOR: whichever of PR #144 and PR #143 (F3c-a, held) merges second re-sums `tests/FLOOR` to 1336 and must rerun green. T3 (kit on main, not yet built) re-sums by Ruling 9 the same way.

Next: the post-merge check after CoS merges with the CEO's OK.
