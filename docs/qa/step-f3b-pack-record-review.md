# QA review: step F3b pack rebuild record (draft for docs/rebuild/)

Verdict: **FIXES** (one word, one required edit). OK TO PUSH once it is applied; no re-review needed if nothing else changes.

Reviewed: `docs/rebuild/step-f3b-pack.md` sha256 7be60affabdf829a75ede7a01ff742bddd1d803fbb637e04d843a74baab652e4 (5211 lines) and `docs/rebuild/README.md` sha256 4f2e0877eb9f64c21ab2e0301b49437e4af171cafcd671251d3d20d949d453cd (104 lines), base main f627ac5c.

Checked, all pass:
- README diff against f627ac5c adds only row 59, after row 58. `step-f3b-pack.md` is new on f627ac5c.
- Appendix: 45 file sections. All 41 diff blocks equal `git diff a6889195 54d461ce -- <path>` byte for byte. All 40 full-file blocks (32 ts, 1 css, 7 json) equal the 54d461ce blobs byte for byte. Each section's stated blob id and sha256 match the merge.
- Blob tables: 66 rows, each blob id equal at 54d461ce and at f627ac5c (132 checks, 0 bad); every stated line count matches. project.json, the map, the six unit JSONs and the 10 pack PNGs are pinned by blob and sha256 and match.
- Merge facts: merge 54d461ce, tree 805f59f7, parents a6889195 and 9c379508, 13:10:31 London; f627ac5c parent 54d461ce, docs/qa only.
- Carry sites: stage.ts L115 (size meta) and L208 (moreRow mapRef) at 54d461ce are the two `String()` fallbacks named.
- No box, temp or home paths; every CEO cite carries "via Chief Of Staff".

Required edit:
1. Section (a), row "QA r1 review": "with expected merge tree `805f59f7` (fast-forward)" -> delete " (fast-forward)". QA's review says only "Expected merge tree: 805f59f7 if main is still a6889195", and the merge is a two-parent --no-ff commit (the record's own Merge row says so).

Not blocking, no edit required:
- Section "QA non-blockers carried forward", item 5: "had to be reran" reads better as "had to be rerun".
