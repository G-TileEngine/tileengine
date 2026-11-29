# ART1c2 rebuild record and README row 44: QA review

QA & Build Guard, 2026-11-29 London. Base main `09739e95`. Verdict: **OK TO PUSH.**

- `docs/rebuild/step-art1c2.md` `bc0cbc4281c2b75d8a73e151c5c674a329a16508a9eca23b486592c5425f3371` (1090 lines); `docs/rebuild/README.md` `0f6d5a82407e17d305f201566295e903d9a7ac115c98cd7993e3af2dc33c1a94` (89 lines). SHA256SUMS checks OK.
- README: the only change from main `fd3f7d36` is row 44, after row 43.
- Appendix: 9 sections, one per counted file. New files match `git show 694ace93:<path>`. Each edited file has a block equal to `git diff 014df275 694ace93 -- <path>` and a block equal to the full file at the merge. All 9 blob ids in the Blob check table match `694ace93`.
- Counted lines: numstat gives 235/6 over 9 files = 241, as stated. Shipped test sha `0fc48fba` matches.
- Cited shas match the merge: guide `6c842c1c`, kit SHA256SUMS `8ee4a497`, plants `87fa3d87`, HANDBACK `b96abdbb` (blob `0d33a8ff`), DSK y-down ruling file present. Merge time 29 Nov 20:47:50 and first-parent time 28 Nov 20:02:37 London match git.
- Attribution: the four tools rulings in (a), (c) and (d) are word for word from `step-art1c2-review.md`. The four carries match my review. My postmerge PASS and the docs-commit check are stated as I reported them.
- The plan-line note for ART1d (L87 is now L88, and L152–L156 is now L153–L157) is correct on plan r8.
