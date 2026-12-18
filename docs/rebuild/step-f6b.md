# step-f6b: colour chips change the effect (maker overhaul plan F6b)

The rebuild record for F6b (`step-f6b`), merged as PR #168. Picking one of the 8 colour chips on an effect page (grass, dirt, stone, water, fire, frost, holy, venom) recolours the effect's stamp to that chip's middle stop, in the Effects preview, in the ability's Effect row preview and in Test, through a new `tn#rrggbb` look tag on stamp pieces only, after the turn tag and before `hw:` and `ol#`. An effect with no colour chip draws exactly as before. Test and the preview share one table of the 8 chip ramps (`CHIP_RAMPS`), and the Effects colour row shows exactly those 8 chips in two rows of 4, hiding rock and bloom (Editor & UX Designer ruling, UX Option 1).

**Outcome.** F6b r1 merged as PR #168 on 18 Dec 2026 at 04:28 London, merge `d7ab66b3`, after QA's review **PASS — OK TO OPEN PR & MERGE, no must-fix** and the CEO's typed merge OK. Green on the merge: 1391 pass / 0 fail, `tests/FLOOR` **1391**. One builder round, no rework. QA's post-merge check **PASS, no findings** at `cb17d73f`: `docs/qa/step-f6b-postmerge-check.md`. No gh-pages publish: `gh-pages` stays `081c9b94`.

Guide: `docs/maker/steps/step-f6b.md` (EA kit r1, 2026-12-18, sha256 `d0027b9e68dd76bb056d23a37405a21933d3ee68fdf26008ef0e7f7296b54c62`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| F6 post-merge docs | `0a360fafbe9e60d7202faf238f1d1cb18e1c5b9b` (18 Dec 01:00:27), tree `0cc0d3bba5c8b9be9b11c7068cf24a06e8b597ad`: QA's F6 post-merge check and the F6 record update, docs only |
| F6b kit-push and branch base | `e3388381ae68f8e83270602ce2cb2aba52748b9e` (18 Dec 02:54:05), tree `a2e786d54b906b49dd8ece7e9f32f8003d013e8d`, parent `0a360faf`: the F6b guide r1, `handoff/steps/tests/step-f6b/` (`smoke-f6b.mjs`, `plants-f6b.py`, `SHA256SUMS`) and QA's kit review `docs/qa/step-f6b-kit-review.md` sha256 `2406b2dc7556c49e7b775ca9fa186e85f789ca074ef8113d99b6f26aae577c91`, **OK TO SEND**. Pushed by Chief Of Staff; `verify-push` PASS. The kit base is `53c0c8fe`; `0a360faf` touches none of the kit paths |
| F6b r1 branch | `step/f6b-r1-chatA` from `e3388381`. Code head `325f005f333de7470ce8692bcca8a31789832a04` (18 Dec 03:00:11, tree `3ae5f5c108930dcbf0c897137b955364648e7186`); tip `11ce3921bef362af1b9831ae2dd3e32c7c591d3b` (18 Dec 03:31:09, tree `ffd987688608f6dc067aa576828c74a562258979`) with the hand-back. Counted 159 (+142 −17). The data, fixtures, tests, src and tools trees of the code head equal those of EA's trial tree `7e495f76` (QA) |
| Chief Of Staff verify | PASS before PR #168: remote tip and tree match, merge-base `e3388381`, ancestry (2 commits, no merges), code diff only the 10 Files-table paths and every before and after blob equal to the table, hand-back commit adds only `handback/step-f6b/r1/`, green 1391 / 0 and `tests/FLOOR` 1391, check:floor, check:law and check:state OK, `check:diff` findings 0 against `e3388381`, eslint clean, tools tsc only the three known lines, step size 159 (+142 −17), F6b smoke 27 ok **SMOKE PASS**, plants **PLANTS PASS** with 6 CAUGHT (a–f) and restored clean, F6 tap-path 42 ok **SMOKE PASS**, B kit smoke 37 ok **SMOKE PASS**, pins unchanged, handback paths 0 hits, no box paths and no tokens in the diff, merge-tree `ffd98768` |
| PR #168 | Opened by Chief Of Staff from `step/f6b-r1-chatA` into main, not merged then |
| QA review, F6b r1 | `docs/qa/step-f6b-r1-review.md` sha256 `89cf6c47fc2bad3bc858a10511892426adf5ed4d92cdd0d112f2a182943bc234`, **PASS — OK TO OPEN PR & MERGE, no must-fix**. QA reran everything from a fresh anonymous clone; the code diff is byte-equal to the approved guide diff. No phone rows for this step: no page is published, and the guide does not ask for them |
| CEO merge OK | 18 Dec 04:25, "Ok to merge", typed by the CEO in QA's chat. Chief Of Staff verified it first-hand in QA's transcript |
| Merge #168 (F6b r1) | `d7ab66b3cd619813efb31e24c8d7ff63b2a9fd71` (18 Dec 04:28:45), tree `ffd987688608f6dc067aa576828c74a562258979`. Parents `e3388381ae68f8e83270602ce2cb2aba52748b9e` and `11ce3921bef362af1b9831ae2dd3e32c7c591d3b`. `merge-pr.sh` with `--expect-tree ffd98768…` (the `git merge-tree` result, equal to the branch tip's tree because main had not moved); branch kept. `verify-merge` **PASS**, floor 1391: parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip by nothing, tree matches, pins 5/5 unchanged, green 1391 / 0, smoke 0 failed |
| QA post-merge | `docs/qa/step-f6b-postmerge-check.md` sha256 `14890c2f9808798f39c5ab06e711f26a075a30a8eb958adf05bc72596caef6b7`, **PASS, no findings**, checked at `cb17d73f` |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f` |
| Tests | Main before F6b: 1385. F6b adds 6: **1391 pass / 0 fail**, `tests/FLOOR` **1391** |
| Publish | No gh-pages publish. `gh-pages` stays `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. Any phone page is a separate publish that needs the CEO's typed OK |

## (b) Files

| File | + / − | Landed at `d7ab66b3` (blob) |
|---|---|---|
| `src/runtime/render/fx-live.ts` | +1 −1 | `44d3ac8b81c8d2cc99026e219b8c21eb61d99840` |
| `src/runtime/render/fx-look.ts` | +25 −3 | `53e65a883571a5fbff5f780fe5ec3af703a7a8da` |
| `tests/FLOOR` (1391) | +1 −1 | `700bb6889fe9dd8bcc6450df2cd60265e27f2e60` |
| `tests/runtime/scene/fx-particles.test.ts` | +1 −1 | `232b7499600143bd1424f795f8d146033cb6fd0e` |
| `tests/tools/f6b-colour-chips.test.ts` (new) | +82 −0 | `952b4a0108e76ffab271abf85df0e9d85712116f` |
| `tools/maker/app.css` | +5 −0 | `645b747d62aaeca969130faa1eebcce02390207d` |
| `tools/maker/effects.ts` | +9 −1 | `1b74faf107903f855ad96c2d73aecd7980f4ad00` |
| `tools/maker/fx-preview.ts` | +5 −7 | `4865e9bb3a71e51fb27bbb89d03d231346eefa84` |
| `tools/maker/fx-strip.ts` | +8 −2 | `3071b7ac53b171828fdb6e539d747c9ddaf0a1fd` |
| `tools/play-stage/looks.ts` | +5 −1 | `fedb7372c47a820f2b94fa1980ae8c5862853653` |
| **Total** | **159 (+142 −17)** | |

All 10 blobs equal the guide's Files table. Hand-back: `handback/step-f6b/r1/` (3 files: `HANDBACK.md` `d50a3ee0`, `changed-files.txt` `e4b11d8a`, `stat.txt` `9214e286`).

## (c) Key code and git commands

- **Tint tag.** `src/runtime/render/fx-look.ts` adds `middleStop` and pushes `tn#` with the ramp's middle stop on stamp pieces only, after the turn tag and before `hw:` and `ol#`; `src/runtime/render/fx-live.ts` passes `p.kind === "stamp"`.
- **Shared ramps.** `tools/play-stage/looks.ts` adds `CHIP_RAMPS` (8 ramps), which Test's `dress` passes as `style.ramps`; the preview's `PLAY_RAMPS` and `SWATCHES` are the same table.
- **Preview.** `tools/maker/fx-strip.ts` gives the preview link a frame source, and `load` asks `link.pixels(id)` for look pictures (ruling 5).
- **Chip row.** `tools/maker/effects.ts` and `tools/maker/app.css` show the 8 chips in two rows of 4 (UX Option 1).
- **Tests.** `tests/tools/f6b-colour-chips.test.ts` adds 6 tests. The RotSprite pin in `tests/runtime/scene/fx-particles.test.ts` changes one expected string to `r4|tn#a04080|ol#402040`; no assertion is dropped (ruling 6).
- Full diff: `git diff e3388381 d7ab66b3 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. The builder's first F6b smoke run failed one check at 360: the Venom chip was 2 px over (`cut` 1) on the builder machine's default sans, which has no Segoe UI face. The counted run resolved the page's first family, Segoe UI, to Liberation Sans, and printed 27 ok. No product file or font change was committed.
2. The builder's plants run used a throwaway reporter shim on its Node v22, so the kit's fail counter saw the failures. The shim was not committed. QA ran `plants-f6b.py` as written with no shim, and all six plants were CAUGHT.
3. Nothing else went wrong. One builder round, no rework; QA found no must-fix on F6b r1.

## (e) Do it right first time

- Run the kit smokes and plants as written, and record the font the browser actually used when a label-width check fails.
- Run the kit plants script as written; if the reporter format hides fail counts, record the exit code and the reporter, and do not commit a shim.
- Work out the expected merge tree with `git merge-tree` first and pass it as `--expect-tree`.

## Notes (not blocking), from QA

1. 360 px Venom chip font note: on a device whose sans-serif is as wide as DejaVu Sans, the Venom chip at 360 px is tight against its border (scroll/client 74/72), but the label stays readable. Android WebView uses Roboto, where Venom has room, so this is not a bug on the CEO's Android phones. A later polish could shrink the chip padding or font slightly; nothing is needed for F6b.
2. HANDBACK's header says "PR: opened by Chief Of Staff from the branch", template wording written before the PR existed.
3. The kit review's notes still stand: effect lights follow `tint_ramp` now that Test knows the 8 chip ramps, and a saved rock or bloom shows no pressed chip.

## (f) Rebuild check

From a worktree at `d7ab66b3`:

```
npm ci && npm run green
# 1391 pass / 0 fail
# check:floor OK (pass 1391, floor 1391)
sh scripts/step-size.sh e3388381
# step-size: 159 changed lines (+142 -17) against e3388381
python3 handoff/steps/tests/step-f6b/plants-f6b.py .
# PLANTS PASS
git rev-parse HEAD:tools/art-bake/body.ts
# 4977e22cad7ab3a146442c6eca93aadbef3cdef6
git show HEAD:handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256sum
# cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
git show HEAD:src/types/core-types.ts | sha256sum
# 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f
```

The F6b smoke needs `PLAYWRIGHT_CORE` and `CHROME`: `node handoff/steps/tests/step-f6b/smoke-f6b.mjs . <port>` prints 27 ok and `SMOKE PASS`.

## Blob check

Each product file must have the git blob id in the "Landed" column in (b) at `d7ab66b3`.

## Next

RE, Milestone 1, design pass first, by the builder order in the F6b guide.
