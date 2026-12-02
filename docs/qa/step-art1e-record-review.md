# QA record review: step ART1e (docs/rebuild/step-art1e.md, README row 48)

Verdict: **OK TO PUSH after the three edits below.** No recheck needed beyond the new sha256.

Draft: `step-art1e.md` sha256 `76a71c031f17c3566f8d782f95e13b5c7c9b5e93ea41bc6491c22d0b4b0d8573` (471 lines), `README.md` sha256 `a50612a17b3f8b26d3a0442a59ccb3155addc59a698e4fd72f323a33f7983728` (93 lines).

## Postmerge (for the placeholder row)

`qa-postmerge.sh 0dc9ec98 d40d32ba --qa-tree 849a766a --floor 1238`: **RESULT PASS merge 0dc9ec98 (1 warning)**. Tree matches QA merge-tree `849a766a`, parent2 = picked tip, noreply author and committer, src/tests/tools diff merge-base..tip == parent1..merge, merge vs tip nothing else, pins 5/5 unchanged, green 1238 pass / 0 fail (floor 1238), smoke 0 failed. The warning is "main moved: 1 commit": that commit is `7f7a27ba`, the docs-only QA r1 review (`docs/qa/step-art1e-r1-review.md`, sha256 `e96068ca…`, 49 lines, the only change).

## Checked

- README: against main `7f7a27ba` the only change is the new row 48. Its shas (`79d2756e`, `0c8cd0b8`, `5d833671`, `0dc9ec98`), PR #128, 1238 tests, 1177 cases / 1 difference, 337 vs 333 and the throw-message carry all match.
- Appendix: the three FULL blocks equal `git show 0dc9ec98:<path>` byte for byte.
- Blob check: `stamps-flower.ts` `4fe30c19…`, `ground.ts` `2744f5bd…`, the test `5a80c121…` equal `git rev-parse 0dc9ec98:<path>`.
- Every 40-hex id resolves except the trial commit `60d5f03f…`, which the record itself says is not in the clone and is recovered as tree `5d833671…` from the kit patch. I re-applied it and got that tree.
- Base `79d2756e`: tree `540879ec…`, 2 Dec 19:42:24. Guide blob `c5869854…`, kit SUMS blob `0daa8199…`. HANDBACK sha256 `af380c33…`, blob `54221b08…`, 115 lines. Paste `65c702a8…` (11 lines), send-ready copy `c09f4a12…` (12 lines). All correct.
- (b) numstat 40/200/97 = 337, caps and "on cap" correct. (c) `pv` lattice `mod` by `floor(32 / sc)` matches the code. The (c) list of differences from the trial and QA's 1177-case result match my r1 review.
- The non-blocker section quotes both of my notes correctly: the throw-context carry, and that out-of-type kinds aren't refused at run time.
- No box paths. The only scratch path is the `/tmp/b` bake folder, which is accepted precedent.

## Edits before push

1. **Postmerge row:** replace the placeholder with the result above.
2. **Dangling pointer:** at L49, L59 and L64 the text says QA's "Flag 1 ruling in (a)". Table (a) has no such row. Either add a QA r1 review row to (a), covering OK TO MERGE, both flags accepted, 1177 cases / 1 difference and the doc, or point the three places at (d) 1.
3. **(e) third bullet** ("A later step's trial that sits on an unpublished predecessor trial is void…") is carried over from an earlier record. It doesn't apply to ART1e, whose trial sat on the real base `0c8cd0b8`. Drop it, or say plainly that it isn't from this step.
