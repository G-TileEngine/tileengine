# QA post-merge check: step F3c-a shadows (PR #143)

Verdict: PASS.

## The merge commit
- Merge eab94f4084a210ba8bf18f3c364c9221307a9c90, tree 514caea60580118b3cc83513d8c18ff2a7b4f2f0 (the expected tree).
- Parents f1515c862880ef09b7c77983e485b8fc6660912b and 5712037346a465d78c4eeb7e7b6f2d7fc7f346d7 (the reviewed tip). Noreply.
- The src/, tests/ and tools/ diff from merge-base to tip equals the diff from parent 1 to the merge.
- The merge compared with the tip: nothing else changed.
- Pins 5/5 unchanged. npm green exit 0, pass 1339, fail 0. Smoke: 0 failed.

## Warning, accepted
- The check warned "main moved: 1 commits". That commit is 420ce116698c855d231acd4049f2b6faacac1078, a noreply docs-only push on top of the merge.
- It touches 3 paths: docs/qa/step-f3c-a-handback-r1-refresh-review.md (byte-equal to QA's 255802ec), docs/rebuild/step-f3c-a.md and docs/rebuild/README.md.
- The step record has no box paths. QA accepted the drift. Not blocking, no edit required.
