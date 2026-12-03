# QA record review: ART2 Cleric-neck (step-art2-cleric-neck.md, README row 53)

QA & Build Guard, 2026-12-03 London. These were reviewed:

- the record draft `docs/rebuild/step-art2-cleric-neck.md`, sha256 `e2f05c9807799451c49b1d024e1c162c8e40c207ef678a66d01578233c36c4ae`, 652 lines;
- README row 53, sha256 `11d1d2f84df43765d52bdf2823f0184390b0abf634780194de1245b9ae008c04`, 98 lines. Main's README plus this row only.

Verdict: **OK TO PUSH after the 1 edit below.** README row 53 needs no change. origin/main was still `4a7b1c5f` (tree `5a1bad25`, parent `8f810445`) at this review. The record path is not on main.

## Postmerge

`qa-postmerge.sh 8f81044549a7b312d85f193a19903bd966cf123d 254962df653d357de4dea948d3acb385aeb16a1f --qa-tree 5730072e400fdb5bda77277b54e0fd63c50b380f --floor 1268` gave **RESULT PASS** with 1 warning:

- The merge's parents are `850dd8fd` and `254962df`. Parent 2 is the picked tip.
- Author and committer are noreply (`G-TileEngine <G-TileEngine@users.noreply.github.com>`).
- The product diff from the merge base to the tip equals the diff from parent 1 to the merge.
- Merge versus tip differs by nothing else.
- The tree matches the QA merge-tree `5730072e`.
- Pins are 5/5 unchanged.
- npm green: 1268 pass, 0 fail, at the floor of 1268.
- Smoke: 0 failed.
- The warning is that main moved by 1 commit, `4a7b1c5f`. That commit is docs-only (the QA r1 review, sha256 still `9f726dbd…`, 56 lines, blob `05532dda`). Product still equals the merge.

Own check on the merge tree `5730072e`: pack.ts prints 10 lines (Cleric RGBA `e25a47b8…`) and git is clean except a local `node_modules` symlink; bake 32/48 prints 26 lines, hash `7ae71cfa`; A3a only `cleric-32.png` moved (file `3cd679e2…`, 704 bytes, RGBA `e25a47b8…`, blob `e006307c`); the other 9 pack PNG blobs equal `850dd8fd`; manifest differs only in the Cleric `rgbaSha256` / `pngSha256` / `bytes`; `script.sha256` equals pack.ts `d7d05382…`; tools tsc has only the 3 base errors; `??` in `tools/art-bake` is still 8. PR #133 is MERGED as `8f810445`.

## Checked and correct

- PUSH-LIST is 2 paths only, sha256 `7341e7c0…0bb2`. SUMS file sha256 `b98ae94c…`, 43/43 OK. Record and README have no box path.
- README vs main `8efb647a` (97 lines) inserts exactly row 53 after row 52 (new line 68). Nothing else changes. 98 lines.
- Every 40-hex id in the record and README row resolves in this clone (26). Guide on the kit-push and the merge is blob `f3ed2c1b`, sha256 `5cdf3574…`, 231 lines. Kit SUMS sha256 `1b36c7e9…`, 9 lines, blob `45ab0f22`. Plants `a5ce79e7…`, 39 lines, blob `779c959c`, 8 plants N1–N5, M1, M2, Q1. Kit review blob `b69c013a`, 35 lines, sha256 `3e730ddf…`. Paste `72346bcd…`, 11 lines. Trial patch `6584a1f8…`. r1 guide `f988ad2c…` vs r1b differs on L10 only.
- Kit-push `850dd8fd` is 12 files, +685, on `0d62cef9`. Product (`src/`, `tests/`, `tools/`) is identical on `c0081995`, `0d62cef9` and `850dd8fd`, and on `5b9aa9a4`, `254962df`, `8f810445` and trial tree `e113faa2`. Code head vs trial tree is the kit-push's 12 docs and handoff files only. Merge vs tip is empty. Two branch commits, noreply on both.
- Name-status merge vs `850dd8fd` is the 6 Files-list paths plus the 6 handback files. Counted `+93 −5` = 98. Caps exact. Manifest `+3 / −3`, Cleric asset only. Pin diffs are the 3 ruled lines (`3dafab77` → `e25a47b8`, `dcb628f7` → `e837fcc0`, `22a49dce` → `452761ca`). Shipped tests equal the kit blobs. New test has 4 `test(` cases. Base cleric blob `7e7fc3c2`, file `b4538797…`, 726, RGBA `3dafab77…`.
- Blob check table matches `git rev-parse 8f810445:<path>`. Appendix `folk.ts`, both edited tests, the new test and `package.json` equal `git show 8f810445:<path>` exactly. `pack-manifest.json` is a pointer to blob `a5811738` (2476 lines) plus the Cleric asset L2219–L2282, which equals those lines of the merged file. Pack PNG line matches blob `e006307c`, file sha256 `3cd679e2…`, 704 bytes, RGBA `e25a47b8…`.
- Times match git (Europe/London): `0d62cef9` 12:26:36, `850dd8fd` 14:21:44, code `5b9aa9a4` 14:55:34, tip `254962df` 14:58:12, merge `8f810445` 15:38:31, review push `4a7b1c5f` 15:39:53. Merge subject matches. `body.ts`, `pack.ts`, `quad.ts`, `wolf.ts`, `bake.ts` and `package.json` are unchanged vs `850dd8fd`. `src/` is unchanged.
- (a) QA r1 review, Helpers flag not REJECT, OQ 1 open, ART2b3 OQ 1–3 open, not ART2b4, no plan row, sheets not a pass, ref encoding vs pixels, r3 does not change the r2 cite: these match `docs/qa/step-art2-cleric-neck-r1-review.md` and the kit review. "No drift" is the empty git tree diff, which QA checked. Wording does not call the Helpers item a REJECT.
- (d) 1 (r1 lock L10 box path, r1b lock by sha256 only) matches the kit review. (d) 2 F10 retired under Ruling 8 matches the guide. (f) plant commands match the guide's F10 and A10/A25 one-liners.

## Edit

1. **(a) has no Postmerge row.** The Merge row cites CoS `verify-merge.sh` RESULT PASS on `8f810445` (run while that commit was still the tip). The Post-merge docs row cites CoS `verify-push.sh` RESULT PASS on `4a7b1c5f`. Neither is QA's `qa-postmerge.sh`. Insert this row in (a) immediately after the Merge row and before the Post-merge docs row, and change nothing else:

   `| Postmerge | QA ran `qa-postmerge.sh 8f81044549a7b312d85f193a19903bd966cf123d 254962df653d357de4dea948d3acb385aeb16a1f --qa-tree 5730072e400fdb5bda77277b54e0fd63c50b380f --floor 1268`: **PASS**. The tree matches, pins are 5/5, green is 1268/0 and smoke is 0 failed. One warning: main moved by `4a7b1c5f` (the docs-only QA r1 review, sha256 still `9f726dbd…`). `docs/qa/step-art2-cleric-neck-record-review.md`. |`

## Notes (not blocking, no edit required)

1. L18 says trial commit `5bc308ed` is "not in this repo". The object is in this clone (parent `0d62cef9`) and is not on origin/main. The patch sha256 is correct. Same class as a trial that was never pushed.
2. L18 attributes the trial 67/0 to the EA. L86 states the merge 67/0 without saying they are the EA's. They stay the EA's. QA did not run those 67. QA's product equality is the empty git diff of `src/`, `tests/` and `tools/` against trial tree `e113faa2`.
3. (a) Kit reviews says the kit review's 7 notes are in (e). The six QA non-blockers sit in their own section after (e) and merge kit notes with r1 notes. Kit note 3 (unpushed r1 folder names in PUSH-LIST and gen scripts) is omitted; those files were not pushed. Kit note 6 is the 67/0 attribution in note 2 above.
4. The title and README row 53 say "the CEO's idle eye pass (3 Dec 13:15 London, not a pass)" without "via Chief Of Staff". Record L3 and L157, and guide L10, have that via. QA did not hear the CEO. Same class as earlier README rows.
5. L37 names only ART2b3 open question 1. L103 and L114, and the README row, keep open questions 1–3 open.
