# QA post-merge: G2 docs r1 (PR #144)

Verdict: **PASS.**

Merge 5b8ba3f5 (tree 074fe799, the tree QA expected in its review). Parents are b5f6a6c5 and the picked tip 2367ebc1, and author and committer are noreply. The QA post-merge script checked:
- parent 2 is the picked tip;
- the src, tests and tools diff from merge-base to tip equals parent 1 to merge;
- merge versus tip differs only in the allowed handoff paths plus main-only commits;
- pins 5/5 unchanged;
- green exits 0 at pass 1329, fail 0;
- smoke 0 failed.

There was one warning: main had moved by one commit. That commit is 3becd415 (parent 5b8ba3f5), and it is docs only. It adds this step's QA review (sha256 98e1c4bb, matching the review as written), the G2 record `docs/rebuild/step-g2-docs.md` and the README row. No code, test or FLOOR change; main's tests/FLOOR reads 1329.

Carry: PR #143 (F3c-a, held) must re-sum tests/FLOOR to 1336 and rerun green before it merges. F3c-T3 applies Ruling 9 on its base.
