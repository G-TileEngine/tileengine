# QA review: step ART1d3 record and README row 47

Verdict: **OK TO PUSH** onto main `15b02d16`, exactly 2 paths: `docs/rebuild/step-art1d3.md` (sha256 `7529df7a…`, 1048 lines) and `docs/rebuild/README.md` (sha256 `ebc1a0f7…`, 92 lines).

## What I checked

- README: against `15b02d16` the only change is the added row 47. Its wording matches my r1 review.
- Appendix: all 15 code blocks equal the merged code at `b8a0b2e3`. The 10 full blocks equal `git show b8a0b2e3:<path>`, and the 5 diff blocks equal `git diff a5dd77cc b8a0b2e3 -- <path>`.
- Blob table: all 9 blob ids and line counts match `b8a0b2e3`.
- Ids: 26 of 27 full commit ids resolve. The one that doesn't is the EA trial commit `888cdb02`, and the record already says it is not in the clone.
- Hygiene: there are no box paths and no tokens. The only `/tmp` is the bake output folder in the rebuild command, which follows the ART1d2 record. The handback's scratch log paths are not copied.
- Attribution: both flags are cited as QA rulings from `docs/qa/step-art1d3-r1-review.md`, and no CEO ruling is claimed.

## Correction to my r1 review

My pushed r1 review gave the count as "263 added, 8 removed". The numstat is **262 added, 9 removed**, and the total of 271 is unchanged. The record's "262 / 9 = 271" is correct. The r1 doc stays as pushed, and this note is the correction.
