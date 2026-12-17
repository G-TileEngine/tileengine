# step-f5: abilities and effects you can see (maker overhaul plan F5)

The rebuild record for F5 (`step-f5`), merged as PR #166. F5 makes abilities and effects visible in the maker. Add ability gets compact ability cards with a 5x5 mini reach diagram, the goal count ("Attack · 2"), "Looks: 10 built-in effects", and an Added pill on abilities the unit already has (tapping it opens that ability). The effect page's colour chips get colour swatches. The effect page and the ability page's Effect row get a live 150 px preview of a sample cast, which shows one still picture and then stops under reduced motion. The effect page lists "Used by" and "Use it on…", so one tap gives the effect to an ability, with Undo.

**Outcome.** F5 r1 merged as PR #166 on 17 Dec 2026 at 20:59 London, merge `f1e533c6`, after QA's review **PASS, OK TO MERGE, no must-fixes** and the CEO's typed merge OK. Green on the merge: 1383 pass / 0 fail, `tests/FLOOR` **1383**. One builder round, no rework. QA's post-merge check **PASS, no findings** at `79e55caa`: `docs/qa/step-f5-postmerge-check.md`.

Guide: `docs/maker/steps/step-f5.md` (EA kit r1, 2026-12-17, sha256 `32606375dae97bfed90d6e5bd1df682382a1cc9b4b429a84ab357aad604b9334`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| F4b2b post-merge docs | `841030ac9155701bb6e556a8d97c7fef1601e2dd` (17 Dec 17:19:26), tree `0cc1721dbc0184bc445672b164475b9cc44a3d1a`: QA's F4b2b post-merge check and the F4b2b record update, docs only |
| F5 kit-push and branch base | `f017c80bf33dce856ac5c4e24cf286db3ac8b1e4` (17 Dec 18:55:43), tree `66d7cecee2d0c14ebea2af406da00e8a8e59c381`, parent `841030ac`: the F5 guide r1, `handoff/steps/tests/step-f5/` (`tap-path.mjs`, `plants-f5.py`, `SHA256SUMS`) and QA's kit review `docs/qa/step-f5-kit-review.md` sha256 `b5484a6eb058c5ba5d4974e0fe657d736cdb0e744d681af52b05ac853841188f`, **OK TO SEND**. Pushed by Chief Of Staff; `verify-push` PASS. The kit base is `e7c3f3a7`; `841030ac` touches none of the kit paths |
| F5 r1 branch | `step/f5-r1-chatA` from `f017c80b`. Code head `a1f09ee2453d75b82f60f469a621e9f45ee3424f` (17 Dec 19:01:39, tree `d10f709ac8104aaaedf84d7ae958ccfb58fb854c`); tip `135b06c2605e7e2153eb463c1c257afeca25dda9` (17 Dec 19:28:54, tree `f47391d1b87df09bf9ee87228d792435b6b1088d`) with the hand-back. Counted 343 (+321 −22). The src, tools and tests trees of the code head equal those of EA's trial tree `616f5499`; the only differences are docs and kit files main gained since `e7c3f3a7` (QA) |
| Chief Of Staff verify | PASS before PR #166: remote tip and tree match, merge-base `f017c80b`, ancestry (2 commits, no merges), code diff only the 18 Files-table paths and every before and after blob equal to the table, hand-back commit adds only `handback/step-f5/r1/`, green 1383 / 0 and `tests/FLOOR` 1383, check:floor, check:law and check:state OK, `node scripts/check-diff.ts f017c80b` findings 0, eslint clean, tools tsc only the three known lines, step size 343 (+321 −22), tap-path 24 ok **SMOKE PASS**, plants **PLANTS PASS** with 8 CAUGHT (a–h) and restored clean, B kit smoke 37 ok **SMOKE PASS**, pins unchanged, handback paths 0 hits, no box paths and no tokens in the diff, merge-tree `f47391d1` |
| PR #166 | Opened by Chief Of Staff from `step/f5-r1-chatA` into main, not merged then |
| QA review, PR #166 | `docs/qa/step-f5-pr166-review.md` sha256 `e4e3ac2a49e2a077a87da4ac2e2ae6c649b2f24139bdae5809aa62f24ea08fa8`, **PASS, OK TO MERGE, no must-fixes**. QA reran everything from a fresh anonymous clone; the PR code diff is byte-equal to the approved guide diff. No phone rows for this step: no page is published, and the guide does not ask for them |
| CEO merge OK | 17 Dec 20:55, "Okay to merge", typed by the CEO in QA's chat. Chief Of Staff verified it first-hand in QA's transcript |
| Merge #166 (F5 r1) | `f1e533c6a0782e25cc427baab1531e0715752fe1` (17 Dec 20:59:41), tree `f47391d1b87df09bf9ee87228d792435b6b1088d`. Parents `f017c80bf33dce856ac5c4e24cf286db3ac8b1e4` and `135b06c2605e7e2153eb463c1c257afeca25dda9`. `merge-pr.sh` with `--expect-tree f47391d1…` (the `git merge-tree` result, equal to the branch tip's tree because main had not moved); branch kept. `verify-merge` **PASS**, floor 1383: parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip by nothing, tree matches, pins 5/5 unchanged, green 1383 / 0, smoke 0 failed |
| QA post-merge | `docs/qa/step-f5-postmerge-check.md` sha256 `80f49a0d4ddd92e16fb44acb61f4e64b9c431974dcd2460725b8d00db4bf2fe3`, **PASS, no findings**, checked at `79e55caa` |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f` |
| Tests | Main before F5: 1378. F5 adds 5: **1383 pass / 0 fail**, `tests/FLOOR` **1383** |

## (b) Files

| File | + / − | Landed at `f1e533c6` (blob) |
|---|---|---|
| `src/editor/effect/list.ts` | +21 −0 | `9d786d2b5484a71648b83195b255a93753f25a0f` |
| `src/editor/unit/add.ts` | +13 −2 | `dc7199dd8173376dc298fdc33cf16a7ca6284131` |
| `tests/FLOOR` (1383) | +1 −1 | `a9b14017bfece605f765e592add93ab041fe5738` |
| `tests/tools/f2a2-menu-kit.test.ts` | +2 −2 | `40fc0267de3644836484d8316ec7d4937093e41f` |
| `tests/tools/f2b-my-games.test.ts` | +1 −1 | `52cd516f9049f3c688563d64d527984dabd25e2d` |
| `tests/tools/f5-abilities-effects.test.ts` (new) | +128 −0 | `1f138cda60278be619971e99eb2319305a4534bd` |
| `tools/maker/ability-panel.ts` | +2 −1 | `60ff9e7c9a6b7d95f13af1b1c1e93c397c2dbabc` |
| `tools/maker/add-ability.ts` | +19 −7 | `a858509429a9eab218278820b801a0a7a448e6ac` |
| `tools/maker/app.css` | +8 −1 | `1d226c81a966b054912870afb89eca2dee401217` |
| `tools/maker/effects.ts` | +6 −3 | `26142bde75b018d03485402dca76a0ff9f1ba952` |
| `tools/maker/fx-preview.ts` (new) | +53 −0 | `a265a16240e79f7192b4df7de08ba8a67cb33109` |
| `tools/maker/fx-strip.ts` (new) | +37 −0 | `07a4ba700aaae1f59f2f04549d4c405c9a17a584` |
| `tools/maker/home.ts` | +17 −1 | `d1fc2295808599af3058d4d847f6c40f0ff02f90` |
| `tools/maker/tokens.css` | +1 −0 | `b7e35c75798d5ee6b30b5fbcff26010721b7347b` |
| `tools/maker/unit-diagram.ts` | +3 −0 | `fd5fd928edb000af67e8e0239a7fd4ee5d17f6e1` |
| `tools/maker/units.ts` | +3 −0 | `d26064db06d6d51135f4637c50ca012a5b5ef8b1` |
| `tools/maker/widgets.ts` | +5 −2 | `0ff4d09cb1394853577b5cc03733b22dc15fd6f7` |
| `tools/play-stage/fx.ts` | +1 −1 | `113e2f023f0164ba9fb5c03a32a391f545d88e34` |
| **Total** | **343 (+321 −22)** | |

Hand-back: `handback/step-f5/r1/` (3 files: `HANDBACK.md` `4f5f1316`, `changed-files.txt` `c0d7e8c3`, `stat.txt` `90b93e42`).

## (c) Key code and git commands

- **Ability cards.** `tools/maker/add-ability.ts` and `src/editor/unit/add.ts` draw the compact cards with the 5x5 mini diagram (`tools/maker/unit-diagram.ts`), the goal count, "Looks: 10 built-in effects" and the Added pill.
- **Preview.** New `tools/maker/fx-preview.ts` and `tools/maker/fx-strip.ts` draw the live preview with the engine clock and the shared driver from `src/runtime/host/raf-driver.ts`. `tools/maker/home.ts` calls `stopPreview()` on every paint, on Test start and on hide, so at most one preview runs. `tools/play-stage/fx.ts` only changes `const FX_SHEET` to `export const FX_SHEET`, so Test draws as before.
- **Swatches, Used by, Use it on…** `tools/maker/effects.ts` and `src/editor/effect/list.ts` add the colour swatches and the "Used by" and "Use it on…" lists with Undo.
- **Eyebrow pin.** The F2a2 and F2b eyebrow pin moves from 3 to 6 because F5 adds three eyebrow headers (guide EA ruling 5).
- Full diff: `git diff f017c80b f1e533c6 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. The first kit push attempt on 17 Dec stopped before staging, because `/tmp` had no free inodes. After old temp folders were cleared, the kit was pushed as `f017c80b`. No content change.
2. The builder's first plants run marked plants a and b MISSED, because its Node printed TAP and the kit counts spec-reporter fail lines. The builder reran with a throwaway reporter shim, which was not committed. QA ran `plants-f5.py` as written, and all eight plants were CAUGHT.
3. Nothing else went wrong. One builder round, no rework; QA found no must-fixes on PR #166.

## (e) Do it right first time

- Check free space and inodes in the temp folder before a push, so a push does not stop halfway.
- Run the kit plants script as written; if the reporter format hides fail counts, record the exit code and the reporter, and do not commit a shim.
- Work out the expected merge tree with `git merge-tree` first and pass it as `--expect-tree`.

## Carry (deferred)

- **C-F5-1 demo effect seed** (owner EA, about 15–25 counted lines). The demo project has no `effects/` folder, so on a fresh demo project the effect list is empty and "Used by" starts at 0 until a maker makes an effect. The carry adds one compact effect file and points the Archer's line shot at it, in `data/templates/demo.tileproj` and `fixtures/demo.tileproj` (which must stay byte-equal), plus any test pins. It is a data change, so Data & Save Keeper sees the format of the one-line file before it is cut. Deferred to EA; not in F5.

## Notes (not blocking), from QA

1. The builder's plants needed a spec-reporter shim on its Node. This does not affect the result: QA's run of the kit script as written caught all eight plants.
2. From the kit review: VERIFY.md says reduced-motion row 4 shows drawn 2, but it prints 12; and changing the OS reduced-motion setting while a preview is open applies only at the next repaint.

## (f) Rebuild check

From a worktree at `f1e533c6`:

```
npm ci && npm run green
# 1383 pass / 0 fail
# check:floor OK (pass 1383, floor 1383)
sh scripts/step-size.sh f017c80b
# step-size: 343 changed lines (+321 -22) against f017c80b
python3 handoff/steps/tests/step-f5/plants-f5.py .
# PLANTS PASS
git rev-parse HEAD:tools/art-bake/body.ts
# 4977e22cad7ab3a146442c6eca93aadbef3cdef6
git show HEAD:handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256sum
# cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
git show HEAD:src/types/core-types.ts | sha256sum
# 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f
```

The tap-path smoke needs `PLAYWRIGHT_CORE` and `CHROME`: `node handoff/steps/tests/step-f5/tap-path.mjs .` prints 24 ok and `SMOKE PASS`.

## Blob check

Each product file must have the git blob id in the "Landed" column in (b) at `f1e533c6`.

## Next

F6, by the builder order in the maker overhaul plan.
