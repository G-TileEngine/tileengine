# QA record review: ART2b2 (step-art2b2.md, README row 51)

QA & Build Guard, 2026-12-03 London. These were reviewed:

- the record draft `docs/rebuild/step-art2b2.md`, sha256 `7318869ff255e6a10311d0986d6227780dac5812449ceb1febe343167c6a1c0f`, 1121 lines;
- README row 51, sha256 `5a6b2b8557df5b2f2b3d65f870295a2d3d97d9a39b4f7b2579d20106fededf34`, 96 lines. Main's README plus this row only.

Verdict: **OK TO PUSH after the 1 edit below.** The edit is the Postmerge placeholder. README row 51 needs no change. origin/main was still `e3b0b888` at this review.

## Postmerge

`qa-postmerge.sh 3a136964 6e211dd6 --qa-tree d3f31ff3 --floor 1256` gave **RESULT PASS** with 1 warning:

- The merge's parents are `488b3547` and `6e211dd6`. Parent 2 is the picked tip.
- Author and committer are noreply (`G-TileEngine <G-TileEngine@users.noreply.github.com>`).
- The product diff from the merge base to the tip equals the diff from parent 1 to the merge.
- Merge versus tip differs by nothing else.
- The tree matches the QA merge-tree `d3f31ff3`.
- Pins are 5/5 unchanged.
- npm green: 1256 pass, 0 fail, at the floor of 1256.
- Smoke: 0 failed.
- The warning is that main moved by 1 commit, `e3b0b888`. That commit is docs-only (the QA r1 review, sha256 still `35b4b2f0…`).

Own check on the merge worktree: pack.ts prints the 9 pinned lines and git is clean; bake 32/48 prints 26 lines, hash `7ae71cfa`; the 4 existing pack PNG blobs equal `488b3547`; the 5 new pack PNGs equal the tip; tools tsc has only the 3 base errors; `??` in `tools/art-bake` is still 8.

## Checked and correct

- The appendix FULL blocks equal `git show 3a136964:<path>`: `body.ts` (198), `recipes/folk.ts` (59), `pack.ts` (142), `ground.ts` (260), `art2-pack.test.ts` (128), `art2b2-folk.test.ts` (112) and `package.json` (7). `pack-manifest.json` is a pointer to blob `58f2503f` (2412 lines), not a dump.
- Every blob in the Blob check table matches `git rev-parse 3a136964:<path>`. Guide `2347ecab`, kit SUMS `5719a386`, plants `981ecb72` (99 lines, sha256 `cca83c34…`), kit review `1e269eb6` (50 lines, sha256 `10aea255…`), QA r1 review blob `425be454` at `e3b0b888` (73 lines, sha256 `35b4b2f0…`), HANDBACK blob `6504d8be` (150 lines, sha256 `1a045e40…`).
- All 33 full 40-hex ids in the record resolve. PNG file sha256s and RGBA shas match. `script.sha256` is `3fc54d0d…`, equal to `pack.ts`.
- These times match git: `488b3547` 02:52:17, `fb364f9f` 04:19:45, `6e211dd6` 04:22:36, merge `3a136964` 04:59:13 (Europe/London).
- The (b) counts equal `git diff --numstat 488b3547 3a136964` (393 + 3 = 396). Caps match the r2 guide Size table. Name-status is the 12 Files-list paths plus the 6 handback/r2 files. `src/` is unchanged. Product at `488b3547` equals `3fa29b50`.
- Trial tree `c55a42f2`: `ground.ts`, `package.json`, both shipped tests and all 5 new pack PNGs are the same blobs as the merge. The 4 existing pack PNGs equal the base. Trial `pack.ts` is also 142 lines, counted 19/1.
- Paste sha256 `63af0336…` (11 lines) and send-ready `48c662ed…` (12 lines) match the local copies.
- Folk `from` / `noMirror`, idle clips at 0/1/2 and 150 ms, `or()` only on gap/oz/t0/t1/dz/rz, both throw messages, the seven test titles, and the `art2-pack` 2 ruled lines match the merge. `edgeTile` throws after the water-frame range check when `kind !== "pond"` and `f !== 0`.
- Guide L197 and the plan lines at `d1c275c7` (L80, L157, L159, L162, L176) match the record's cites. "Idle gate after ART2b3" matches the plan.
- The QA r1 summary in (a), (c), (d) and (e) matches `docs/qa/step-art2b2-r1-review.md`. Wording is "QA accepted the drift", not "flags". The `/tmp` strings are only the rebuild bake command and the handback-logs note. No box paths.
- The F3 / F3b closing sentence matches the landed ART2b1 record.
- The README diff against main adds row 51 only. Its drift, Shape, count and carry wording matches the r1 review.

## Edits

1. **The (a) Postmerge row is a placeholder.** Replace it with: "QA ran `qa-postmerge.sh 3a136964… 6e211dd6… --qa-tree d3f31ff3… --floor 1256`: **PASS**. The tree matches, pins are 5/5, green is 1256/0 and smoke is 0 failed. One warning: main moved by `e3b0b888` (the docs-only QA r1 review). `docs/qa/step-art2b2-record-review.md`."

## Notes (not blocking, no edit required)

- The (a) helper list for `body.ts` names `capsule`, `slabHit`, `ellHit`, `rampOf`, `push` and `skinTube`. `sx` and `lerp` were also extracted versus the trial. The r1 review listed all eight.
- "CoS compared the same pair in 197 cases, 0 diffs" is CoS's own check, not QA's. QA's figure remains 79003 nodes, 0 diffs.
- `(c)` says `parts()` throws the ramp error. The throw is in `rampOf()`, which `parts()` calls first. Behaviour is the same.
