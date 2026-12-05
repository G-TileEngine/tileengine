# QA hand-back review: step-f3b-pack r1 (PR #139)

Verdict: **OK TO MERGE**.

- Branch step/step-f3b-pack-r1-chatA: tip 9c379508 (tree 805f59f7), code head 0917c440 (tree b0d26748), base a6889195 (the kit push; its code is equal to 34e39997).
- The code commit equals the tree QA verified in the kit review byte for byte. The only differences are docs files from the kit push. So QA's full fresh run applies as is: green 1304/0, tools tsc exactly the 3 known errors, Rule 8 at 0, all 8 plant sets with the tree clean (f3b 32/32), 25/25 smokes, both tap-paths SMOKE PASS, and coherence with 15 rows.
- The tip only adds handback/step-f3b-pack/r1/ (HANDBACK.md bf38bed7, changed-files, stat, coherence PNGs, 14 shots). The path gate reports 0 hits. No test-output log is committed.
- HANDBACK has every guide section. Green is summary only. The Size section gives 386 of 398 plus the separate stat of the generated files (18 files). Decisions names every Law 12 default, including the r2 fallbacks. Helpers & self-review lists each helper and script. The smoke counts match the guide; s8c shows 4 ok at each width.
- Expected merge tree: 805f59f7 if main is still a6889195. Floor 1304, no pin.

## Notes (not blocking, no edit required)
- coherence-map-390.png is committed twice, under r1/ and r1/shots/, with identical bytes.
- s6c's smoke rewrites handback/step-06c-checkpoint/r1/checkpoint.tileproj and doesn't restore it, so s6d, s8c and s9c had to be rerun after a restore. This is a smoke-runner carry for a later kit: s6c should put the file back.

## Carries (from the kit review)
- D2 runtime tileFor for non-edge 47-cell uploaded types.
- F4b gets the size-meta Law 12 item (`String(got.map["cols"])`, about stage.ts L122) plus moreRow.
- Art drift finding: the cleric, villager, merchant and wolf read far from the house.
