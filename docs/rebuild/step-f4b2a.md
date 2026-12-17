# step-f4b2a: the shared stand rule, the nudge in Test, and the manifest footprint column (maker overhaul plan F4b, part 2, engine part)

The rebuild record for F4b2a (`step-f4b2a`), merged as PR #164. F4b2 was split because the whole step counted 640 lines, over the 400 cap: F4b2a is the engine part, and F4b2b is the maker's Objects tool. F4b2a gives the grid, Test and (later) the maker one stand rule, so Test no longer draws a blocking object that overlaps an earlier blocking one (QA N4). A placed object's `nudge` moves its picture and its cast shadow in Test by integer art px within half a tile; a bad nudge gives `nudgeInvalid` once per object and draws as none. The pack manifest's three object rows carry `footprint`.

**Outcome.** F4b2a r1 merged as PR #164 on 17 Dec 2026 at 12:48 London, merge `d6b472f9`, after QA's review **PASS, OK TO MERGE, no must-fixes** and the CEO's typed merge OK. Green on the merge: 1374 pass / 0 fail, `tests/FLOOR` **1374**. One builder round, no rework. QA's post-merge check **PASS, no mismatches** at `e4572e21`: `docs/qa/step-f4b2a-postmerge-check.md`.

Guide: `docs/maker/steps/step-f4b2a.md` (EA kit r1, 2026-12-17, sha256 `f67ace3c8b8a710c0d4fb094441c0dd0e1ae11efd214ae1c868111113dc56c1d`). Scope card: `docs/maker/steps/step-f4b2.md` r2.

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Format change | `8f99af172f221b74c7d76f656c7fb5762fb10096` (17 Dec 05:09:44): project-format r44 and CN-031 (nudge and footprint), docs only |
| F4b2a kit-push and branch base | `f7ba886185f8544d8a3fed09fbcfd2870491d647` (17 Dec 05:53:16, tree `fd909e0e5e3ff1ca12af2f209c8061f6e07464a8`), parent `8f99af17`: the F4b2a guide, the scope card r2, `handoff/steps/tests/step-f4b2a/` (`plants-f4b2a.py`, `SHA256SUMS`) and QA's kit review `docs/qa/step-f4b2a-kit-review.md` sha256 `457d05ba…`, **OK TO SEND**. Pushed by Chief Of Staff; `verify-push` PASS |
| F4b2a r1 branch | `step/f4b2a-r1-chatA` from `f7ba8861`. Code head `825d69ea48ad4b3a797ab358183cbd74d8ed7c8b` (17 Dec 11:08:17, tree `81e96242e082f1fd9f7a09adc620d4dd9f42b90b`); tip `aa8895245ab14362e85b750c6f9feb6eb29d8bf3` (17 Dec 11:24:23, tree `de5ed1e5387548e9a0558b41db83de610af72644`) with the hand-back. Counted 292 (+229 −63). The code tree differs from EA's trial tree `c67251ba` only by the kit commit's 5 docs and kit files; src, tools and tests are identical (QA) |
| Push | The builder's first push failed with a 401 from an old token; the retry pushed once. The remote branch matched the local tip |
| Chief Of Staff verify | PASS before PR #164: ancestry (`f7ba8861`, code, hand-back, no merges), code diff only the 12 Files-table paths and every blob equal to the table, green 1374 / 0 and `tests/FLOOR` 1374, check:floor, check:law and check:state OK, check:diff 0, tools tsc only the three known lines, step size 292 (+229 −63), plants **PLANTS PASS** with 3 CAUGHT (fail 1, 3, 1) and restored clean, B kit smoke 37 ok **SMOKE PASS**, pins unchanged, baked PNGs unchanged, handback paths 0 hits, no box paths and no tokens in the diff |
| PR #164 | Opened by Chief Of Staff from `step/f4b2a-r1-chatA` into main, not merged then |
| QA review, PR #164 | `docs/qa/step-f4b2a-pr164-review.md` sha256 `ee7ea02a594180a5fedc137bf4cd1b021f53bfa2b4bb5f555f6512e0500cba0b`, **PASS, OK TO MERGE, no must-fixes**. QA reran everything from a fresh anonymous clone; the PR code diff is byte-equal to the guide's embedded diff |
| CEO merge OK | 17 Dec 12:45, "OK merge #164 in QA's chat", typed by the CEO himself in QA's chat. QA confirmed it, and Chief Of Staff checked it first-hand in QA's transcript |
| Merge #164 (F4b2a r1) | `d6b472f9a7d2731bb07a5af71fe905b3be068874` (17 Dec 12:48:59), tree `de5ed1e5387548e9a0558b41db83de610af72644`. Parents `f7ba886185f8544d8a3fed09fbcfd2870491d647` and `aa8895245ab14362e85b750c6f9feb6eb29d8bf3`. `merge-pr.sh` with `--expect-tree de5ed1e5…` (the `git merge-tree` result, equal to the branch tip's tree because main had not moved); branch kept. `verify-merge` **PASS**, floor 1374: parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip by nothing, tree matches, pins 5/5 unchanged, green 1374 / 0, smoke 0 failed |
| QA post-merge | `docs/qa/step-f4b2a-postmerge-check.md` sha256 `76bdd736dcb512646bf696989b9b09c49e0178cb9589d6c804fdc03b3afa28ac`, **PASS, no mismatches**, checked at `e4572e21` |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`. Baked PNGs under `tools/art-bake/pack` unchanged |
| Tests | Main before F4b2a: 1368. F4b2a adds 6: **1374 pass / 0 fail**, `tests/FLOOR` **1374** |

## (b) Files

| File | + / − | Landed at `d6b472f9` (blob) |
|---|---|---|
| `src/core/grid/footprint.ts` (new) | +43 −0 | `668c3611c739003b6d7e2bdf4156a3615f2c076e` |
| `src/core/grid/grid.ts` | +13 −32 | `c48adfb188a3eab8631e91046b50d40d3cc51c3d` |
| `src/core/grid/index.ts` | +1 −0 | `a268c7688531911bd7a44078a3f8ae6db273d03d` |
| `src/project/load/read-project.ts` | +7 −0 | `905ba1a413a4c8354824541c9dd5882f1a5975cd` |
| `src/project/read/placed.ts` (new) | +40 −0 | `64129b47755545ed10a14e241404dcbd523a5ef9` |
| `src/runtime/scene/world-scene.ts` | +12 −6 | `b4c7b15a5b886bece40d2990f860702673db222b` |
| `tests/FLOOR` (1374) | +1 −1 | `74d3d6057fa5d388feed6762e488cc2b9371bc83` |
| `tests/tools/f4b2a-stand-nudge.test.ts` (new) | +75 −0 | `f8807b4a3f3742a20ba34f3afdb20fba1b698114` |
| `tools/art-bake/pack-manifest.json` | +13 −1 | `77991ee6c7ff1b363f27f3ccfbc76ee7208496d7` |
| `tools/art-bake/pack.ts` | +10 −4 | `bd56d59081f0ac0d315fd81b5098a414c77c90e5` |
| `tools/play-stage/board.ts` | +1 −1 | `56a14af183f90775b189ad66a872daea9ad89619` |
| `tools/play-stage/objects.ts` | +13 −18 | `f66f0966cbf1a1c26c346c88e2198bb44c6b9a22` |
| **Total** | **292 (+229 −63)** | |

Hand-back: `handback/step-f4b2a/r1/` (3 files: `HANDBACK.md` `63a1c059`, `changed-files.txt` `a24f85be`, `stat.txt` `766e2d1d`).

## (c) Key code and git commands

- **One stand rule.** New `src/core/grid/footprint.ts` holds `footprintCells` and `standAll`: in list order, `objectOffMap`, `footprintOffMap`, then `footprintOverlap` for a blocking object that meets an earlier standing blocking one. `grid.ts` calls it and gives the same notices and closed cells as before. `footprintCells` checks a footprint by its two corners before it builds any cells.
- **Test uses the same rule.** `tools/play-stage/objects.ts` runs `standAll` over every row, then skips rows with no `assetId`; a row with no asset still holds its cells, as in the grid. So Test no longer draws a blocking object that overlaps an earlier blocking one.
- **The nudge.** New `src/project/read/placed.ts` holds `readNudge` and `nudgeTile` (CN-031 §1–2): integer `x` and `y`, within half the tile, inclusive. The project reader adds one `nudgeInvalid` warning per bad row. `SceneObject` gains `nudge?`; `objectShift` in `world-scene.ts` returns the footprint shift plus the nudge, and the picture and the cast shadow both use it. `board.ts` passes the map's tile size.
- **The manifest column.** `tools/art-bake/pack.ts` adds `footprint: [w, h]` to the three object rows: oaks `[1, 1]`, the red house `[2, 1]`. Unit rows get none. `pack-manifest.json` changes its rows and `script.sha256`; the PNGs do not change.
- Full diff: `git diff f7ba8861 d6b472f9 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. The builder's first push of `step/f4b2a-r1-chatA` failed with a 401 from an old token. The retry pushed once, and the remote branch matched the local tip. No code change.
2. Nothing else went wrong. One builder round, no rework; QA found no must-fixes.

## (e) Do it right first time

- When a whole step counts over the 400-line cap, split it into an engine part and a maker part, each under the cap, and record the split on the scope card.
- Measure the step size from the kit commit when the branch was cut from it, so the kit's docs are not counted.
- Work out the expected merge tree with `git merge-tree` first and pass it as `--expect-tree`.

## Open kit nits (non-blocking), carried forward

From QA's kit review and PR #164 review; all four remain open, and none blocks the merge:

1. Scope card r2 keeps its r1 header lines ("Branch (when unblocked): step/step-f4b2-r1-chatA" and "Blocked on: DSK's format change notice …"), although the split section says the CN is on main. A wording nit for EA's next touch of the card.
2. 292 + 352 = 644, while the whole F4b2 was counted at 640. The 4-line gap is unexplained; EA could add a word if asked.
3. Test 5 checks the drawn standing offsets, not the cast shadow position directly. The cast path uses the same `objectShift`, so it is covered by reading, not by a test.
4. Test's tile size comes from `cellOf`, which ignores a tile side above 4096, while the reader's `nudgeTile` has no upper cap. Only maps with a tile side over 4096 could differ, outside the format's normal range.

## (f) Rebuild check

From a worktree at `d6b472f9`:

```
npm ci && npm run green
# 1374 pass / 0 fail
# check:floor OK (pass 1374, floor 1374)
sh scripts/step-size.sh f7ba8861
# step-size: 292 changed lines (+229 -63) against f7ba8861
python3 handoff/steps/tests/step-f4b2a/plants-f4b2a.py .
# PLANTS PASS
git rev-parse HEAD:tools/art-bake/body.ts
# 4977e22cad7ab3a146442c6eca93aadbef3cdef6
git show HEAD:handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256sum
# cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
git show HEAD:src/types/core-types.ts | sha256sum
# 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f
```

## Blob check

Each product file must have the git blob id in the "Landed" column in (b) at `d6b472f9`.

## Next

F4b2b (the maker's Objects tool, and two F4a carries), after UX rules the ghost; then F5 and F6, by the builder order in the maker overhaul plan.
