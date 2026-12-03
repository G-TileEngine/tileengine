# QA record review: ART2b1 (step-art2b1.md, README row 50)

QA & Build Guard, 2026-12-03 ~01:45 London. These were reviewed:

- the record draft `docs/rebuild/step-art2b1.md`, sha256 `b3e12c72…794c7`, 802 lines;
- README row 50, sha256 `e80e8eed…874f`.

Verdict: **OK TO PUSH after the 4 edits below.** The edits are wording only, and none of them needs a re-check of the code.

## Postmerge

`qa-postmerge.sh 2ae725c9 5a79222d --qa-tree 49456f2b --floor 1249` gave **RESULT PASS** with 1 warning:

- The merge's parents are `d1c275c7` and `5a79222d`. Parent 2 is the picked tip.
- Author and committer are noreply.
- The product diff from the merge base to the tip equals the diff from parent 1 to the merge.
- Merge versus tip differs by nothing beyond the main-only commit.
- The tree matches the QA merge-tree `49456f2b`.
- Pins are 5/5 unchanged.
- npm green: 1249 pass, 0 fail, at the floor of 1249.
- Smoke: 0 failed.
- The warning is that main moved by 1 commit, `26ee6d43`. That commit is docs-only (the QA r1 review).

## Checked and correct

- The appendix FULL blocks equal `git show 2ae725c9:<path>`. That covers `pack.ts` (124 lines), `ground.ts` (257), `art2-pack.test.ts` (128), `art2b1-terrains.test.ts` (106) and `package.json` (7).
- Every blob in the Blob check table and in the Kit, Guide and QA rows matches `git rev-parse 26ee6d43:<path>`.
- The `ground-32.png` sha256 is `ce567257…`, and the manifest has 2092 lines.
- All 29 full 40-hex ids resolve.
- These times match git: `76fba607` 00:12:07, `d1c275c7` 00:16:03 and the merge 01:24:17.
- The (b) counts equal `git diff --numstat` (180 + 17 = 197), and the caps match the guide.
- The QA r1 summary in (a), (c) and (e) matches `docs/qa/step-art2b1-r1-review.md`.
- The README diff against main adds row 50 only.

## Edits

1. **The (a) Postmerge row is a placeholder.** Replace it with: "QA ran `qa-postmerge.sh 2ae725c9… 5a79222d… --qa-tree 49456f2b… --floor 1249`: **PASS**. The tree matches, pins are 5/5, green is 1249/0 and smoke is 0 failed. One warning: main moved by `26ee6d43` (the docs-only QA r1 review). `docs/qa/step-art2b1-record-review.md`."
2. **The (a) Branch r1 row says "QA's Flag rulings".** QA made no flag rulings on this PR. Say "QA's drift ruling". In the same spirit, README row 50 says "QA accepted both flags". Say "QA accepted the drift".
3. **(d) item 2 ends with "and no rows were joined to dodge a cap."** QA did not check or rule on that. Drop the clause, or credit it to whoever checked it.
4. **The gate name.** Three places say "at the ART2b3 gate": (e), "QA non-blockers" item 3, and README row 50. The "To ART2b2" paragraph already has it right. The plan and guide make the gate its own stage after ART2b3, not part of it. Say "at the idle gate after ART2b3".
