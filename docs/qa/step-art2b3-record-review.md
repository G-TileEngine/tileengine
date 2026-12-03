# QA record review: ART2b3 (step-art2b3.md, README row 52)

QA & Build Guard, 2026-12-03 London. These were reviewed:

- the record draft `docs/rebuild/step-art2b3.md`, sha256 `33a6b6afb883e1a1c94ec71ac5f31260ed401c3918e7907fdd78fbd3752a83e8`, 882 lines;
- README row 52, sha256 `8efb647a1ac434d98f7a6a2007dcce788319a990e0a61f5bbfae30779e505dbc`, 97 lines. Main's README plus this row only.

Verdict: **OK TO PUSH after the 2 edits below.** README row 52 needs no change. origin/main was still `b1ae2d89` at this review.

## Postmerge

`qa-postmerge.sh c008199510063c9d86112f4c1f86cd7733b9ff60 88b3e3fabbbc33491dd8ae031167b5f8b222a6cd --qa-tree 54ceb69fa7f76c5f6c9d68ab805d85b8f7b66526 --floor 1264` gave **RESULT PASS** with 1 warning:

- The merge's parents are `092115ca` and `88b3e3fa`. Parent 2 is the picked tip.
- Author and committer are noreply (`G-TileEngine <G-TileEngine@users.noreply.github.com>`).
- The product diff from the merge base to the tip equals the diff from parent 1 to the merge.
- Merge versus tip differs by nothing else.
- The tree matches the QA merge-tree `54ceb69f`.
- Pins are 5/5 unchanged.
- npm green: 1264 pass, 0 fail, at the floor of 1264.
- Smoke: 0 failed.
- The warning is that main moved by 1 commit, `b1ae2d89`. That commit is docs-only (the QA r1 review, sha256 still `5c52aa64…e103`, 80 lines, blob `1aae9a06`). Product still equals the merge.

Own check on the merge worktree at `c0081995`: pack.ts prints 10 lines (wolf RGBA `a36b5b5d…`) and git is clean except the local `node_modules` symlink; bake 32/48 prints 26 lines, hash `7ae71cfa`; the 9 earlier pack PNG blobs equal `3a136964` and `092115ca`; only `wolf-32.png` is new (blob `9abcaf13`, file sha256 `d31101b5…`, 617 bytes); tools tsc has only the 3 base errors; `??` in `tools/art-bake` is still 8.

## Checked and correct

- The appendix FULL blocks equal `git show c0081995:<path>`: `body.ts` (201), `quad.ts` (34), `recipes/wolf.ts` (8), `recipes/folk.ts` (59), `pack.ts` (143), `art2b2-folk.test.ts` (112), `art2b3-wolf.test.ts` (112) and `package.json` (7). `pack-manifest.json` is a pointer to blob `953c9a46` (2476 lines), not a dump. The Pack PNG lines match blob `9abcaf13`, file sha256 `d31101b5…` and RGBA `a36b5b5d…`.
- Every blob in the Blob check table matches `git rev-parse c0081995:<path>`, including `package.json` `610c4b65` (7, unchanged) and manifest `+65 / −1`. Guide `cb16001c…` blob `2847f8a9` (254 lines), kit SUMS `2077a16f` blob `ff0a1e6e` (7 lines), plants `c7b1efc7` blob `08ad2677` (64 lines, 35 plants), kit review `a1213951` blob `3fc67424` (24 lines), QA r1 review blob `1aae9a06` at `b1ae2d89` (80 lines, sha256 `5c52aa64…`), HANDBACK blob `4124c507` (152 lines, sha256 `d4da7d6c…`).
- 28 of the 29 full 40-hex ids in the record resolve. The one that does not is trial commit `44f43bf5`, which the record already says is not in this clone. Trial tree `04205132` resolves. `pack.ts` sha256 `d7d05382…` equals manifest `script.sha256`.
- These times match git (Europe/London): `88c12709` 06:35:07, `092115ca` 06:39:15, code `368b5ffc` 11:39:31, tip `88b3e3fa` 11:41:49, merge `c0081995` 12:13:50, review push `b1ae2d89` 12:15:13 (tree `6c88a93c`, parent `c0081995`). Tip versus code head is the 6 handback files only. Merge subject matches.
- The (b) counts equal `git diff --numstat 092115ca c0081995` excluding handback, lockfile and the manifest (`+179 −21` = 200). Name-status is the 9 Files-list paths plus the 6 handback files. Caps match the guide Size table. `src/` is unchanged. Product (`src/`, `tests/`, `tools/`) is identical on `3a136964`, `051459a2`, `88c12709` and `092115ca`.
- Trial tree `04205132`: `recipes/folk.ts`, both shipped tests and all 10 pack PNGs are the same bytes as the merge. Trial `body.ts` is also 201 lines; trial `pack.ts` is also 143. Landed `quad.ts` 34 vs trial 37; `wolf.ts` 8 vs 10.
- Paste sha256 `a0452d53…` (11 lines) and sent copy `40b6bfb1…` (12 lines, EA paste plus the CoS note to branch from `092115ca`) match the local copies. The sent copy cites guide `cb16001c`.
- On the merge, guide L190–L193 parsed as CommonMark code spans equal the plant strings, and each span appears exactly once in its file. Plant B5 is `"head", `unit "${u.name}"``. Plant B6 is ` && s.notch !== 0 &&`.
- The QA r1 summary in (a), (c), (d) 2–3, (e) and the non-blockers matches `docs/qa/step-art2b3-r1-review.md`. Wording is "QA accepted the drift". QA's equiv figures stay 305 / 305 / 13, 0 diffs. CoS's 64 and the EA's 300 stay theirs. OQ 1–3 stay open; keep-shared is UX's fallback, not a close of OQ1. The `/tmp` strings are only the rebuild bake command and the handback-logs note. No box paths.
- The F3 / F3b closing sentence matches the landed ART2b2 record.
- The README diff against main adds row 52 only. Its drift, Object.assign, count, OQ and idle-gate wording matches the r1 review.

## Edits

1. **The (a) Postmerge row is a placeholder.** Replace it with: "QA ran `qa-postmerge.sh c0081995… 88b3e3fa… --qa-tree 54ceb69f… --floor 1264`: **PASS**. The tree matches, pins are 5/5, green is 1264/0 and smoke is 0 failed. One warning: main moved by `b1ae2d89` (the docs-only QA r1 review, sha256 still `5c52aa64…`). `docs/qa/step-art2b3-record-review.md`."

2. **Section (d) item 1, and the (a) Kit reviews cell, overstate Note 1.** QA's kit Note 1 was under "not blocking, no edit required". It compared the L190 *source* to plants B5 and B6. Parsed as CommonMark, both quotes on the reviewed guide `71160927…` already equal the plant strings. B5 has one wrapper space each side (required, because the plant ends in a backtick). B6 has two leading spaces and one trailing; CommonMark strips one from each end. The kit-push `88c12709` (guide `b56bcb25…`) removed those spaces from both quotes. That was right for B6. It was wrong for B5: without the wrappers the double-backtick span does not close, and the parsed text is not the plant. `092115ca` restored only the B5 wrapping spaces. That guide is `cb16001c…` (blob `2847f8a9`). It differs from `b56bcb25` only by those B5 spaces. Replace (d) item 1 with:

   "1. **Kit-push `88c12709` over-stripped the L190 B5 wrapper spaces.** QA's kit-review Note 1 (not a must-fix) compared the L190 source on guide `71160927…` to plants B5 and B6, and asked for the quotes to be fixed before the push. Parsed as CommonMark code spans, both quotes on that guide already equal the plant strings. B5 needs one wrapper space on each side, which CommonMark strips, because the plant ends in a backtick. B6 on that guide has two leading spaces and one trailing; CommonMark strips one from each end, leaving the plant. The kit-push `88c12709` (guide `b56bcb25…`) removed those spaces from both quotes. That was right for B6 (` && s.notch !== 0 &&`). It was wrong for B5: without the wrapper spaces the double-backtick span does not close, and the parsed text is not the plant. **Fix:** `092115cac4003a546f1e1b59b5bbe8818b1dc0e2` restored only the B5 wrapping spaces (one file, `docs: ART2b3 kit r1 guide L190 B5 quote (CommonMark), QA Note 1`), before ChatA started. The guide is then sha256 `cb16001c…` (blob `2847f8a9`, 254 lines) and differs from `b56bcb25` only by those B5 spaces. On that guide and the merge, L190 to L193 parsed as CommonMark equal the plant strings, and each appears exactly once in its file. The QA kit review still cites `71160927…` and was not edited."

   In the (a) Kit reviews cell, replace "Its Note 1 (the L190 plant-anchor quotes) is the edit in (d)." with "Its Note 1 compared the L190 source to B5 and B6 and was not a must-fix. The kit-push then over-stripped the B5 wrapper spaces; `092115ca` restored them. See (d)."

## Notes (not blocking, no edit required)

- Record (d) calls `cb16001c` "the EA's corrected guide". QA did not verify who wrote that file. The commit and the `git diff` of `88c12709..092115ca` are as stated.
- `(f)`'s numstat also excludes `docs/**`. Docs did not change from parent 1 to the merge, so the counted 200 is the same.
- README row 52's "one docs-only guide edit to the L190 plant-anchor quotes" is true of `092115ca`. The detail is in record (d).
