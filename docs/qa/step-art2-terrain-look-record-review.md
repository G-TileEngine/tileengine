# QA record review: ART2 terrain-look (step-art2-terrain-look.md, README row 54)

QA & Build Guard, 2026-12-03 London. These were reviewed:

- the record draft `docs/rebuild/step-art2-terrain-look.md`, sha256 `d4fdea9622129201d8c058ed99318978da18541867c2854db7535f6f50295b5f`, 1461 lines;
- README row 54, sha256 `687488f02f57abe2763a39e558a5ebd6bd916ab080c03f49a96c3fb21f55cf6a`, 99 lines. Main's README plus this row only.

Verdict: **OK TO PUSH after the 1 edit below.** README row 54 needs no change. origin/main was still `59e155af` (tree `ac1861b2`, parent `01e7c9a2`) at this review. The record path is not on main. Not ART2b4. No plan row. OQs stay open. Look vs UX r3 is not holding. Sheets are not a pass. Human body style is not locked. Do not start robe stills.

## Postmerge

`qa-postmerge.sh 01e7c9a222cc285cedbb0e451eefa835de0ad0b3 6f500b8f8924eb5adfa79813a1abbd2d3beffb75 --qa-tree 30b3e8399a5c640ba4e87e8e175626661eac143a --floor 1271` gave **RESULT PASS** with 1 warning:

- The merge's parents are `5471fe26` and `6f500b8f`. Parent 2 is the picked tip. Two parents, `--no-ff`.
- Author and committer are noreply (`G-TileEngine <G-TileEngine@users.noreply.github.com>`).
- The product diff from the merge base to the tip equals the diff from parent 1 to the merge.
- Merge versus tip differs by nothing else.
- The tree matches the QA merge-tree `30b3e839`.
- Pins are 5/5 unchanged.
- npm green: 1271 pass, 0 fail, at the floor of 1271.
- Smoke: 0 failed.
- The warning is that main moved by 1 commit, `59e155af`. That commit is docs-only (the QA r1 review, sha256 still `c9f11af6…`, 62 lines, blob `24d9a625`). Product still equals the merge. `src/` tree is still `d916a1d6`.

Own check at the merge against `5471fe26` this review: name-status is the 11 Files-list paths plus the 6 handback files. Counted `+206 −90` = 296, each file on its cap. A3a only `ground-32.png` (file `1acb5259…`, 66398 bytes, 512 × 1056, RGBA `47a49aa1…`, 48 of 528 cells differ, all in 472–519), `oak-400-32.png` (file `07aac8f7…`, 585 bytes, 50 × 69, RGBA `7b956066…`) and `oak-417-32.png` (file `fdf4ea32…`, 512 bytes, 46 × 64, RGBA `48af965a…`) move. The other 7 pack PNG blobs equal `5471fe26` (wolf file `d31101b5…`, cleric `3cd679e2…`, house-red `4e35d3f4…`). Manifest is `+9 / −9` (18 lines), those 3 assets' `rgbaSha256` / `pngSha256` / `bytes` only; blob `c271b811`; `script.sha256` equals unedited `pack.ts` `d7d05382…`. QA did not rerun the bake at the merge; the merge tree equals the tip, so the hashes stay as measured on the tip (`[32, 48]` `57bb178c…`, default `[32]` `5a80b053…`). QA did not rerun CoS `verify-push.sh` on `59e155af`. PR #134 is MERGED as `01e7c9a2`.

## Checked and correct

- PUSH-LIST is 2 paths only, sha256 `166ac0aa…e1b2`. SUMS file sha256 `a381396a…fbfb`, 45/45 OK. Record and README have no box path.
- README vs main `11d1d2f8` (98 lines) inserts exactly row 54 after row 53 (new line 69). Nothing else changes. 99 lines. Row 54 names both bake hashes, not ART2b4, not a plan row, look not holding, sheets not a pass, next the robe-family stills then the CEO's eye, and cites the r1 review `c9f11af6`.
- Every 40-hex id in the record and README row resolves in this clone (32). Guide on the kit-push, the merge and main is blob `16ec38c8`, sha256 `c6da83b3…`, 385 lines. Kit SUMS sha256 `c108a832…`, 13/13. Plants `a57656a8…`, 57 lines, blob `fad70aa5`, 27 plants. Paste `3e895b6e…`, 11 lines, not pushed. Trial patch `c27fea76…`. QA kit review `778a36b6…`, 45 lines, still not on main. QA r1 review `c9f11af6…`, 62 lines, blob `24d9a625`, on main unedited.
- Kit-push `5471fe26` is the 15 docs and handoff paths on `9b408469`. Product (`src/`, `tests/`, `tools/`) at the code head `053ff7f0`, the tip and the merge equals trial tree `7d001a0a` except those 15 paths. Merge vs tip is empty. Two branch commits, noreply on both.
- Blob check table matches `git rev-parse 01e7c9a2:<path>`. Appendix `ground.ts`, `oak.ts`, the five shipped tests and `package.json` equal `git show 01e7c9a2:<path>` exactly; their diffs equal `git diff 5471fe26 01e7c9a2 -- <path>` exactly. `pack-manifest.json` is a pointer to blob `c271b811` (2476 lines) plus the exact diff and the ground head/tail and oak-400 / oak-417 asset lines, which equal those lines of the merged file (ground L10–L15 and L1988–L1990; oak-400 L1991–L2016; oak-417 L2017–L2042). Pack PNG lines match the blobs, file sha256s, byte counts and RGBA above. Base blobs `84d2e627`, `b68132be`, `133c7783`. Test sha256s `ec0d849e`, `2a449235`, `8a3a4b77`, `059e0ec5`, `ec77d853` match the merge. New test 148 lines.
- Times match git (Europe/London): kit-push `5471fe26` 18:25:31, code `053ff7f0` 18:51:09, tip `6f500b8f` 18:52:38, merge `01e7c9a2` 19:23:16, review push `59e155af` 19:24:53. Merge subject matches. `body.ts`, `pack.ts`, `stamps.ts`, `recipes/rock.ts`, the bake CLI and `package.json` are unchanged vs `5471fe26`. `src/` is unchanged.
- (a) QA r1 review, Helpers flag not REJECT, no OQ in this step, Cleric-neck OQ 1 and ART2b3 OQ 1–3 and ART2b1 OQ 1–5 stay open, not ART2b4, no plan row, look not holding, sheets not a pass, counted 296, A3a both bake hashes, plants as ruled, four EA notes agreed: these match `docs/qa/step-art2-terrain-look-r1-review.md` and the kit review. "No drift" is the empty git diff of `src/`, `tests/` and `tools/` against trial tree `7d001a0a`. Wording does not call the Helpers item a REJECT. L125 already says the 668/0 on the merge is the EA's run.
- (d) 2 (r1b A3a omitted default `[32]`; r1c Ruling 5 names both hashes; guide differs L20, L27, L52) matches the kit review. (f) plant commands use the ruled F10, B11–B14 / B16–B22, A10 / A25 and T4–T8 / T20–T22 filters.

## Edit

1. **(a) Postmerge row is still the placeholder.** The Merge row cites CoS `merge-pr.sh` / `verify-merge.sh` RESULT PASS, attributed as Chief Of Staff's runs. The Post-merge docs row cites CoS `verify-push.sh` RESULT PASS on `59e155af`. Neither is QA's `qa-postmerge.sh`. Replace line 27 of the record with exactly this row, and change nothing else:

   `| Postmerge | QA ran `qa-postmerge.sh 01e7c9a222cc285cedbb0e451eefa835de0ad0b3 6f500b8f8924eb5adfa79813a1abbd2d3beffb75 --qa-tree 30b3e8399a5c640ba4e87e8e175626661eac143a --floor 1271`: **PASS**. The tree matches, pins are 5/5, green is 1271/0 and smoke is 0 failed. One warning: main moved by `59e155af` (the docs-only QA r1 review, sha256 still `c9f11af6…`). `docs/qa/step-art2-terrain-look-record-review.md`. |`

   After that replace, the record stays 1461 lines and its sha256 changes. Re-cut PUSH-LIST and SHA256SUMS before the push.

## Notes (not blocking, no edit required)

1. (a) Kit reviews says the kit review "carries 6 notes, see QA non-blockers". The QA non-blockers section has 7 items and merges the kit notes with the r1 notes. Kit note 4 (equiv 668/0 and CoS runs stay theirs) is non-blocker 6. Non-blocker 5 is the r1 Helpers flag. Same class as Cleric-neck record note 3.
2. README row 54 and (e) L113 say "the CEO's eye" without "via Chief Of Staff". Record L172 has that via. QA did not hear the CEO. Same class as earlier README rows.
3. L61 and L71 say A3a and both bakes were "measured at the merge". QA confirmed the pack file / RGBA / cell / blob / manifest figures at the merge this review. QA did not rerun the bake at the merge; those two hashes stay as measured on the equal tip tree. Equiv 668/0, the rebuilt-from-base-sprites hash at L96, and "sheets regenerated from the merge equal the kit's sheets" at L113 stay the EA's. CoS `verify-push.sh` on `59e155af` stays Chief Of Staff's.
4. (d) 1 reconstructs the never-pushed r1 lock (guide `bb725a73…`, trial `8812969d…`, tree `97fd5a16…`, counted 262, 19 plants, bake `4d5159b3…`) from the lock folders. The kit review covered r1c only and did not review r1 or r1b. QA did not independently verify those r1 lock figures. They are not in git.
