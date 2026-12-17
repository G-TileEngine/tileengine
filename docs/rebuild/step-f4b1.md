# step-f4b1: placed objects in Test, live footprints and the per-chunk cast layer, on top of F4b0 sheet alpha at load (maker overhaul plan F4b, part 1 of 2)

The rebuild record for F4b0 (`step-f4b0`) and F4b1 (`step-f4b1`), merged as PR #162 and PR #163. F4b1 puts the three demo objects (two oaks and the house) into Test and the phone trial page, with live footprints and a per-chunk cast layer for their shadows. F4b0 is a small prerequisite split out of F4b1: the play page reads each unit or object picture's alpha once as it loads, outside any frame, and passes it to the driver, so the sun pass no longer reads 8 picture sheets back from the GPU inside the setup warm frame.

**Outcome.** F4b0 merged as PR #162 on 17 Dec 2026 at 02:59 London, merge `67dc8c8e`. F4b1 r3 merged as PR #163 on 17 Dec 2026 at 04:41 London, merge `ec571f84`, after QA's review **PASS, 0 must-fixes** and the phone rows **PASS on both gated phones**. Green on the merge: 1368 pass / 0 fail, `tests/FLOOR` **1368**. QA postmerge **PASS, no findings**. **QA F1 is closed.**

Guides: `docs/maker/steps/step-f4b0.md` (EA kit r1, 2026-12-17, sha256 `78f48032…`) and `docs/maker/steps/step-f4b1.md` (r2, sha256 `a776f217…`).

Note: no separate F4b0 post-merge record or README row was written after #162, so this record covers both steps, in merge order.

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| F4b kit-push | `b9e1b4b0b53d807d7ac4e265fbc48bf1a0a3ce69` (16 Dec 12:08:14), the F4b1 guide and kit. F4b1 r1 and r2 branches were cut from it |
| F4b1 r1 | `step/step-f4b1-r1-chatA`, tip `361023456c138c306810a47cd025f00e7d5438b9` (16 Dec 15:24:11). PR #160, later closed as superseded by #163 |
| F4b1 r2 | `step/step-f4b1-r2-chatA`, code head `b25ec2de` (tree `f197ec90`), tip `faea7c6cdde67ea9c403a92633799368157da667` (16 Dec 22:08:05, tree `c4119ab0`). PR #161, later closed as superseded by #163. Its trial page on gh-pages `f4b/` (`893d2570`, CEO typed OK 16 Dec 22:46) failed the phone setup gate: see (d) |
| F4b0 kit-push and branch base | `61d812626f9838f2e538a33ea7249a42107f3499` (17 Dec 01:30:23, tree `5ce7cbff701555072a7d53548f669aacb001c5e4`): the F4b0 guide, `handoff/steps/tests/step-f4b0/` (`readback.mjs`, `SHA256SUMS`) and QA's kit review. Pushed by Chief Of Staff on main `4820c014`; `verify-push` PASS at floor 1360 |
| F4b0 branch | `step/step-f4b0-r1-chatA` from `61d81262`. Code head `cf23b8d15baacab949270cd6608616a0e61d04f4` (tree `a0f1b5c433f5e08c5e113ea24c3e314107711db0`); tip `7de204628b3871e5ecd30d82c471fe76a2f3fb1a` (17 Dec 01:50:27, tree `7470bd9c28cc6d40acee1a57c61da0367920e99a`). Counted 46 (+34 −12). The code tree equals EA's trial patch applied on the kit commit |
| Chief Of Staff verify, F4b0 | PASS before PR #162: ancestry, 4 files only, all blobs equal the guide's Files table, green 1361 / 0, step size 46, tools tsc only the three known lines, unit plant fail 1 then restored, `readback.mjs` NOT EXERCISED exit 3 (main's trial page has no pictures, guide D8), B kit smoke 37 ok SMOKE PASS, pins unchanged, handback paths 0 hits. `docs/qa/step-f4b0-cos-handback-verify.md` sha256 `c0a7334c…` |
| QA review, PR #162 | `docs/qa/step-f4b0-pr162-review.md` sha256 `0b3dce96…`, **PASS, no must-fixes** |
| Merge #162 (F4b0) | `67dc8c8e4e95d98dbe040c858470aa824a0d3f82` (17 Dec 02:57:00), tree `6188309984159c1f431bc51af5c3b77154abadae`. Parents `26e81238` and `7de20462`. CEO merge OK 17 Dec 02:53, "OK merge #162, phones on r3." `merge-pr.sh` with `--expect-tree`; `verify-merge` **PASS**; green 1361 / 0, `tests/FLOOR` 1361 |
| F4b0 post-merge | QA `docs/qa/step-f4b0-postmerge-check.md` sha256 `bd9d6d45…`, **PASS** |
| F4b1 r3 paste | QA `docs/qa/step-f4b1-r3-paste-check.md` sha256 `8c9f27d0…`, **OK TO SEND**, no must-fixes |
| F4b1 r3 branch | `step/step-f4b1-r3-chatA` from the F4b0 merge `67dc8c8e`. PR #161's four commits replayed in order: `02a49b69` (r1 code), `6860e0c6` (r1 hand-back), `569bec6166ca18c4a7592c6544426efd5bf21b85` (r2 code, the code head, tree `8a43afa778bb20c67968d30ae4b1de936969f4f7`), `a7eb81926204df7dad8759b28256f47ac740f1c5` (r2 hand-back, tree `0cb9a6d420aad0fb3fadd984b7089d7f8ccd4dc0`). `tests/FLOOR` was the only conflict, set to 1368 both times. Tip `b8869892e8afe4951772a6493bc15bc1de4cdf4b` (17 Dec 03:50:00, tree `2a4df91de15533774d75768a311be211efc0ffda`) with the r3 hand-back. Counted 395 (+367 −28) against `67dc8c8e`, under 400. No F4b1 code change |
| Chief Of Staff verify, F4b1 r3 | PASS before PR #163: ancestry (4 replayed commits plus the r3 hand-back, no merges), replayed r2 hand-back tree `0cb9a6d4`, range-diff against PR #161 differs only in `tests/FLOOR` and F4b0's neighbouring test context, `b25ec2de` plus F4b0's code plus FLOOR 1368 equals the code head under src, tools, tests, fixtures and data, green 1368 / 0, step size 395, served PASS, readback PASS at SLOW=200 and SLOW=0, pins unchanged, no docs or kit edits, handback paths 0 hits. `docs/qa/step-f4b1-r3-cos-handback-verify.md` sha256 `2733771a…` |
| QA review, PR #163 | `docs/qa/step-f4b1-r3-pr163-review.md` sha256 `0fb481f2…`, **PASS, 0 must-fixes** |
| Trial page | Published to gh-pages `f4b/` on the CEO's typed OK (17 Dec 04:16, "OK publish b8869892 to gh-pages f4b/"). Staged build 159 files, sums sha256 `28ff6a22…`, byte-identical to QA's list; against the r2 build only `build.json`, `trial.json`, `raf-driver.js` and `page.js` differ. gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (17 Dec 04:20:59), built from `b8869892`; only `f4b/` changed. Live check: 159 of 159 files match. QA `docs/qa/step-f4b1-r3-live-check.md` sha256 `588f7586…`, **PASS** |
| Phone rows | `docs/qa/step-f4b1-r3-phone-rows.md` sha256 `4e8cdb9c…`, **PASS on both gated phones**. Red Magic 9 Pro Game Space WebView PASS on its first run, warm 4.4 ms (r2: 8.9 ms). S21 Ultra Chrome: run #1 failed the one-sided zoom check, the one allowed rerun **PASS**, warm 5.1 ms (r2: 31.7 ms). Red Magic Chrome (report-only) not run, optional. **QA F1 closed** |
| CEO merge OK | 17 Dec 04:31, "OK", in QA's chat, in reply to "PR #163 is ready to merge on your OK. Merging it also closes the two older F4b1 PRs, #160 and #161." |
| Merge #163 (F4b1 r3) | `ec571f8474f6fc9d1513252125859fdf5c22d0c7` (17 Dec 04:38:34), tree `daaf736a170e761f4f192d5e73ab665c603cc0e1`. Parents `a3e247c8` and `b8869892`. `merge-pr.sh` with `--expect-tree` (the `git merge-tree` result); `verify-merge` **PASS**, floor 1368; green 1368 / 0; pins 5/5 unchanged; the merge differs from the tip only by the 6 QA docs main gained after `67dc8c8e` |
| Superseded PRs | #161 and #160 closed without merging, 17 Dec 04:44, each with "Superseded by #163 (F4b1 r3), merged as ec571f84…". No branches deleted |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` |
| Post-merge docs | `a3e247c8` (04:32:06) pushed the phone rows. QA postmerge `docs/qa/step-f4b1-r3-postmerge-check.md` sha256 `df844b7afcb74a14a2c1870a0bb7d626708e53d283f588883c2c1e7a0dff0235`, **PASS, no findings**, pushed with this record and README row 68 |
| Tests | Main before F4b0: 1360. F4b0 adds 1: 1361. F4b1 adds 7: **1368 pass / 0 fail**, `tests/FLOOR` **1368** |

## (b) Files

| File | F4b0 + / − | F4b1 + / − | Landed at `ec571f84` (blob) |
|---|---|---|---|
| `src/runtime/host/raf-driver.ts` | +4 −2 | | `0a008e182de723311c7578ba503e103620c4c1be` |
| `tools/play-stage/page.ts` | +11 −5 | | `2b0972aa737531a296d17f6226815f11eaa2749c` |
| `data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json` | | +38 −0 | `1165234f` |
| `fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json` | | +5 −0 | `d07018a5` |
| `src/core/grid/grid.ts` | | +27 −3 | `3332effd` |
| `src/runtime/render/cast.ts` (new) | | +73 −0 | `686b290f` |
| `src/runtime/render/index.ts` | | +1 −0 | `05e73dd3` |
| `src/runtime/scene/world-scene.ts` | | +53 −5 | `dc2a3e35` |
| `tests/FLOOR` | +1 −1 (1361) | +1 −1 (1368) | `8a055dcf` |
| `tests/core/grid.test.ts` | | +10 −3 | `5cd07be6` |
| `tests/project/map.test.ts` | | +1 −1 | `49dad26d` |
| `tests/runtime/render/f4b-cast.test.ts` (new) | | +33 −0 | `f9b3de83` |
| `tests/runtime/render/sun-driver.test.ts` | +18 −4 | +1 −0 | `76df3a5f` |
| `tests/sim/bot.test.ts` | | +1 −1 | `98f19132` |
| `tests/sim/exploit-levels.test.ts` | | +2 −2 | `49711814` |
| `tests/sim/levels.test.ts` | | +3 −3 | `13c15c17` |
| `tests/sim/player.test.ts` | | +1 −1 | `210811f7` |
| `tests/sim/script.test.ts` | | +1 −1 | `99ba3633` |
| `tests/sim/world.test.ts` | | +1 −1 | `55a099cb` |
| `tests/tools/f4b1-objects.test.ts` (new) | | +47 −0 | `e019b832` |
| `tests/tools/f4b1-trial-page.test.ts` (new) | | +13 −0 | `e4263e63` |
| `tools/f3c-b-trial/build.ts` | | +19 −3 | `a86bce33` |
| `tools/play-stage/art.ts` | | +3 −1 | `ded72e60` |
| `tools/play-stage/board.ts` | | +6 −2 | `8cd693bb` |
| `tools/play-stage/objects.ts` (new) | | +27 −0 | `5927ce79` |

Hand-backs: `handback/step-f4b0/r1/` (3 files), `handback/step-f4b1/r1/` (6), `r2/` (8) and `r3/` (8).

## (c) Key code and git commands

- F4b0: `tools/play-stage/page.ts` reads a unit or object picture's pixels once on a CPU canvas as it loads and passes them through a new optional `alpha` option; `src/runtime/host/raf-driver.ts` asks `pixels ?? alpha` and keeps its old one-time sheet read only as the fallback. One new test in `tests/runtime/render/sun-driver.test.ts`.
- F4b1: new `src/runtime/render/cast.ts` (per-chunk cast layer), new `tools/play-stage/objects.ts`, object placement in the demo maps, and `tools/f3c-b-trial/build.ts` opens the demo project Test opens.
- Full diffs: `git diff 61d81262 67dc8c8e -- . ':!handback'` (F4b0) and `git diff 67dc8c8e ec571f84 -- . ':!handback' ':!docs'` (F4b1).

## (d) What went wrong, in order, and the fix

1. F4b1 r1 (PR #160): the built `f4b/` trial page drew neither oak, nor the house, nor their shadows, because the bundled fixture has no assets. Fixed in r2 (PR #161): the trial page opens the demo project Test opens.
2. F4b1 r2 phone rows (16 Dec 23:15) FAILED QA F1: the setup warm frame broke the 8 ms gate (S21 Chrome 31.7 ms, Red Magic Game Space 8.9 ms), because the sun pass read 8 picture sheets back from the GPU inside that frame. Fixed by F4b0 (PR #162), split out so F4b1 stays under the 400-line cap. F4b1 r3 then replayed PR #161's commits unchanged onto the F4b0 merge.
3. F4b1 r3, S21 Chrome run #1 failed the one-sided zoom check; the one allowed rerun passed.

## (e) Do it right first time

- Check a phone gate on the exact page that will be published, with pictures loaded; a page with no pictures cannot show a read-back.
- When a fix is needed mid-step, split it into a small prerequisite step rather than pushing the step over its cap, and rebase the step unchanged onto it.
- Work out the expected merge tree with `git merge-tree` first and pass it as `--expect-tree`.

## QA non-blockers carried forward

- Open EA note, not blocking: on the S21, Test open 2 had a single-frame max of 71.8 ms (run #1) and 77.2 ms (run #2), against 27.2 ms on the Red Magic WebView. Test open 2 is p95-gated, so both PASS.
- QA note: `sh scripts/step-size.sh 67dc8c8e` on main prints 857 changed lines, the step's 395 plus 462 lines of later `docs/qa` files. The F4b1 step size stays 395 (+367 −28).

## (f) Rebuild check

From a worktree at `ec571f84`:

```
npm ci && npm run green
# 1368 pass / 0 fail
# check:floor OK (pass 1368, floor 1368)
git rev-parse HEAD:tools/art-bake/body.ts
# 4977e22cad7ab3a146442c6eca93aadbef3cdef6
git show HEAD:handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256sum
# cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
```

QA's own runs on `ec571f84` are in `docs/qa/step-f4b1-r3-postmerge-check.md`.

## Blob check

Each product file must have the git blob id in the "Landed" column in (b) at `ec571f84`.

## Next

F4b part 2 (F4b2), then F5 and F6, by the builder order in the maker overhaul plan.
