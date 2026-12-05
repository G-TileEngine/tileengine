# QA review: F3c-T rebuild record and README row 60

Verdict: **FIXES** (two one-line edits). After those it is OK TO PUSH.

Files reviewed: `docs/rebuild/step-f3c-t.md` sha256 af0cf368…3e8f (820 lines), `docs/rebuild/README.md` e77ef934…dca4 (105 lines, the diff adds row 60 only), push list 1384d1c0…89e5. The base is main e587949a.

## What QA checked
- All six new files in the appendix are verbatim at merge 7023f435. Every + and − line of the src diff is in the record.
- The Blob check table is right for all 9 rows, and the line counts are right. The guide blob 6a1ac560 is on e587949a.
- Merge facts are right: tree 38906bd9, parents d3aa6de6 and 5b04d3a5, 1311 tests.
- The line counts for the QA docs are right (26, 10 and 21), and the quotes of QA's verdicts and notes are accurate.
- The `DrawOp` line and the `paint` description match the code (L41 and L46).
- There are no box paths in the record or the row.

## Required
1. Record L76, section (d) item 4: "The builder, Chief Of Staff's verify and QA's postmerge all passed `s6a` on the first run." is false for QA. QA's postmerge runs green and the pixel-suite smoke, not the 25 maker smokes, so QA never ran `s6a` on this step. Replace it with: "The builder and Chief Of Staff's verify passed `s6a` on the first run; QA's postmerge runs green and the pixel-suite smoke, not `s6a`."
2. Record L92, carry 3, attribution: "(CEO 5 Dec)" becomes "(CEO 5 Dec, via Chief Of Staff)". This is the same fix made in the F4a record. The guide's L502 has the same wording, but the guide is locked, so the fix goes in this record only.

## Phone build pre-check (not the served-build check)
QA checked `f3c-t-phone/build` (149 files) before publish:
- SHA256SUMS: 149/149 OK.
- `build.json` names 7023f435.
- No `tools/maker` folder, and nothing references it.
- No `window.__*` globals.
- The only window hook is the trial's `trial` and `crop4` in `tools/f3c-trial/page.js`, which is allowed for this trial.

The fixture `catalogue/slice.json.js` and `src/rules/behaviours/catalogue.js` are demo and engine modules, not the refused `catalogue.json`. This is not blocking and needs no edit.

The publish still needs the CEO's own typed OK in QA's chat naming 7023f435. QA runs the served-build check on the gh-pages sha after the publish.
