# Addendum: QA review of step G1 gates hand-back r1 (PR #142)

This corrects `step-g1-gates-handback-r1-review.md` (sha256 d25b7821). That review is pushed, so it is not edited.

The review gives F3c-a's floor as 1332. That number was right for F3c-a kit r1, which added 6 tests. Kit r2 adds 7, so the floor with G1 merged is **1333** (1326 + 7), as QA's F3c-a r2 recheck (032718c2) and the G1 postmerge doc (bd6c264f) say. The G1 record and README row 62 correctly use 1333.
