# step-f6: tap-path check, C-F5-1 demo effect seed, and CEO phone walkthrough (maker overhaul plan F6)

The rebuild record for F6 (`step-f6`), merged as PR #167. F6 closes the maker overhaul before Milestone 1 (RE). It puts one saved effect, "Archer spark", into the demo game and points the Archer's Line Shot at it (carry C-F5-1), so on a fresh demo the Effects menu shows "Effects 1", "Archer spark" and "Used by · 1". It ships one tap-path check (`handoff/steps/tests/step-f6/tap-path.mjs`, in the kit) that walks every row of the screen-map table at 390×844 and 360×800 and fails if a feature takes more taps than listed. It also gives the CEO a plain-words phone walkthrough checklist in the guide. No `src/**` or `tools/**` file changes.

**Outcome.** F6 r1 merged as PR #167 on 18 Dec 2026 at 00:37 London, merge `6b2f4c21`, after QA's review **PASS, OK TO OPEN PR & MERGE pending CEO typed merge OK, no must-fix** and the CEO's typed merge OK. Green on the merge: 1385 pass / 0 fail, `tests/FLOOR` **1385**. One builder round, no rework. QA's post-merge check **PASS, no findings** at `53c0c8fe`: `docs/qa/step-f6-postmerge-check.md`. No gh-pages publish: `gh-pages` stays `081c9b94`.

Guide: `docs/maker/steps/step-f6.md` (EA kit r1, 2026-12-17, sha256 `1c6c8fd6599d9377432e9da69a9c74404f8294da5f8eb20cb0557e1238b60e76`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| F5 post-merge docs | `8358e3e8d4d605b34bedf5506d7a31f5bf641b5f` (17 Dec 21:27:44), tree `f1bbb74bd6e0c7790f6e9c0f2219f14f051a608f`: QA's F5 post-merge check and the F5 record update, docs only |
| F6 kit-push and branch base | `42f2f3da43391cf20c185205560e7337d844ec19` (17 Dec 23:28:42), tree `5354798ed02aa333526cbdea5fccaedbebc17f0d`, parent `8358e3e8`: the F6 guide r1, `handoff/steps/tests/step-f6/` (`tap-path.mjs`, `plants-f6.py`, `SHA256SUMS`) and QA's kit review `docs/qa/step-f6-kit-review.md` sha256 `668f4b1e5042c539f6c78c2b6371c3902d1988738d4181b2ef9f17c07f2f7ad1`, **OK TO SEND**. Pushed by Chief Of Staff; `verify-push` PASS. The kit base is `79e55caa`; `8358e3e8` touches none of the kit paths |
| F6 r1 branch | `step/f6-r1-chatA` from `42f2f3da`. Code head `a53192a68c87c370a65a0567c365aee387e2bb5f` (17 Dec 23:35:39, tree `cebbd1e323fa716450f2b336e3e627b585844934`); tip `787cfc52b02d06beb752e4c09e4ab523c282d879` (17 Dec 23:53:50, tree `e331bfd049f9847588a3ae9b826d073799fd4965`) with the hand-back. Counted 124 (+105 −19). The data, fixtures, tests, src and tools trees of the code head equal those of EA's trial tree `fff2e7cf` (QA) |
| Chief Of Staff verify | PASS before PR #167: remote tip and tree match, merge-base `42f2f3da`, ancestry (2 commits, no merges), code diff only the 12 Files-table paths and every before and after blob equal to the table, hand-back commit adds only `handback/step-f6/r1/`, green 1385 / 0 and `tests/FLOOR` 1385, check:floor, check:law and check:state OK, `check:diff` findings 0 against `42f2f3da`, eslint clean, tools tsc only the three known lines, step size 124 (+105 −19), tap-path 42 ok **SMOKE PASS**, plants **PLANTS PASS** with 5 CAUGHT (a–e) and restored clean, B kit smoke 37 ok **SMOKE PASS**, pins unchanged, handback paths 0 hits, no box paths and no tokens in the diff, merge-tree `e331bfd0` |
| PR #167 | Opened by Chief Of Staff from `step/f6-r1-chatA` into main, not merged then |
| QA review, F6 r1 | `docs/qa/step-f6-r1-review.md` sha256 `4ade925ea4e74e31771f40d8cb237c00f2aea5560eb882b2bc81f4355c88c2e3`, **PASS, OK TO OPEN PR & MERGE pending CEO typed merge OK, no must-fix**. QA reran everything from a fresh anonymous clone; the code diff is byte-equal to the approved guide diff. No phone rows for this step: no page is published, and the guide does not ask for them |
| CEO merge OK | 18 Dec 00:33, "Okay to merge", typed by the CEO in QA's chat. Chief Of Staff verified it first-hand in QA's transcript |
| Merge #167 (F6 r1) | `6b2f4c2199b8664b3059f2f856d0c826f02f873f` (18 Dec 00:37:17), tree `e331bfd049f9847588a3ae9b826d073799fd4965`. Parents `42f2f3da43391cf20c185205560e7337d844ec19` and `787cfc52b02d06beb752e4c09e4ab523c282d879`. `merge-pr.sh` with `--expect-tree e331bfd0…` (the `git merge-tree` result, equal to the branch tip's tree because main had not moved); branch kept. `verify-merge` **PASS**, floor 1385: parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip by nothing, tree matches, pins 5/5 unchanged, green 1385 / 0, smoke 0 failed |
| QA post-merge | `docs/qa/step-f6-postmerge-check.md` sha256 `55740a8c46341a6c0de71cfac7df5a6fcb1c1b455fd32e96fbf75f9d03d229fc`, **PASS, no findings**, checked at `53c0c8fe` |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f` |
| Tests | Main before F6: 1383. F6 adds 2: **1385 pass / 0 fail**, `tests/FLOOR` **1385** |
| Publish | No gh-pages publish. `gh-pages` stays `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. Any phone-walkthrough page is a separate publish that needs the CEO's typed OK |

## (b) Files

| File | + / − | Landed at `6b2f4c21` (blob) |
|---|---|---|
| `data/templates/demo.tileproj/effects/effect_01JDF5DEM00000000000000001.json` (new) | +1 −0 | `13a915730e474748659921e397b7d912f6e0046f` |
| `data/templates/demo.tileproj/setups/setup_01JDAT00000000000000000005.json` | +3 −2 | `392253fd83e4d4f7fcbb9effe7fe9522cf94a25b` |
| `fixtures/demo.tileproj/effects/effect_01JDF5DEM00000000000000001.json` (new) | +1 −0 | `13a915730e474748659921e397b7d912f6e0046f` |
| `fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000005.json` | +3 −2 | `392253fd83e4d4f7fcbb9effe7fe9522cf94a25b` |
| `tests/FLOOR` (1385) | +1 −1 | `7a1ed495c142a378abe13a1e144d3586015a7833` |
| `tests/editor/effects-10c.test.ts` | +3 −3 | `259839229778dec28f943e565ad9d105b1ca7885` |
| `tests/editor/project-home.test.ts` | +1 −1 | `4098ac84f9316ff81dd03c9fabd25d6a6991b8e4` |
| `tests/project/budgets-11c1.test.ts` | +5 −5 | `7f736a11ed05a122bfb816d6dfa8b87ae869e01b` |
| `tests/project/effects-slot.test.ts` | +3 −1 | `f6b2a9d110e6fb99ae45f4ec716a6f5137650048` |
| `tests/rules/wired.test.ts` | +2 −2 | `f365c78bdf381f3b5668429d958a509fc159fd17` |
| `tests/tools/f5-abilities-effects.test.ts` | +2 −2 | `ed6bcdccb5741ec756a2208e34ba142d660f8050` |
| `tests/tools/f6-tap-path.test.ts` (new) | +80 −0 | `be69da1651e0c3168fa2a5845897a6001beb8836` |
| **Total** | **124 (+105 −19)** | |

All 12 blobs equal the guide's Files table. Hand-back: `handback/step-f6/r1/` (3 files: `HANDBACK.md` `b671a25e`, `changed-files.txt` `d698b393`, `stat.txt` `02be15af`).

## (c) Key code and git commands

- **C-F5-1 demo effect seed.** Both demo folders gain the byte-equal one-line `effects/effect_01JDF5DEM00000000000000001.json` ("Archer spark", one 0.25 s stamp step), and both `setups/setup_01JDAT00000000000000000005.json` files point the Archer's Line Shot at it with `defaultRef.rev` 8 (EA ruling 1, approved by Data & Save Keeper).
- **Test pins.** Ten tests in six files that assumed the demo had no saved effect now expect the seeded effect; no assertion is dropped (EA ruling 3). In `tests/rules/wired.test.ts`, the Effect knob is checked through `playDocsOf`, and `"effect"` is not added to `WIRED`.
- **New tests.** `tests/tools/f6-tap-path.test.ts` adds 2 tests.
- **Screen-map row 3.** The smoke gates row 3 (☰ Units) at 2 taps, not the listed 1 (EA ruling 2). The plan was not edited.
- Full diff: `git diff 42f2f3da 6b2f4c21 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. The builder's plants run used a throwaway reporter shim on its Node v22, so the kit's fail counter saw the failures. The shim was not committed: the branch adds no executable. QA ran `plants-f6.py` as written with no shim, and all five plants were CAUGHT.
2. Nothing else went wrong. One builder round, no rework; QA found no must-fix on F6 r1.

## (e) Do it right first time

- Run the kit plants script as written; if the reporter format hides fail counts, record the exit code and the reporter, and do not commit a shim.
- Work out the expected merge tree with `git merge-tree` first and pass it as `--expect-tree`.

## Carry (owner EA, not in F6)

- **Carry 21 (automated sunny-look check on exported builds):** recorded in `docs/maker/steps/step-f6.md` § Carry (EA ruling 4). Stays with the EA.
- **F2b My games toast:** observed by the F6 smoke, row 14 (toast count 0 at 390 and at 360). No fix in F6.

## Notes (not blocking), from QA

1. The two wording notes from the F6 kit review still stand: EA ruling 2 says the smoke records row 3's listed 1 (only the guide does), and guide L362 says row 4 is "at most 3" while the smoke gates it at 2.
2. The builder's reporter shim is the same Node v22 behaviour seen in F5. It does not affect the result, because QA's unshimmed run caught all five plants.
3. HANDBACK's header says "PR: opened by Chief Of Staff from the branch", template wording written before the PR existed.

## (f) Rebuild check

From a worktree at `6b2f4c21`:

```
npm ci && npm run green
# 1385 pass / 0 fail
# check:floor OK (pass 1385, floor 1385)
sh scripts/step-size.sh 42f2f3da
# step-size: 124 changed lines (+105 -19) against 42f2f3da
python3 handoff/steps/tests/step-f6/plants-f6.py .
# PLANTS PASS
git rev-parse HEAD:tools/art-bake/body.ts
# 4977e22cad7ab3a146442c6eca93aadbef3cdef6
git show HEAD:handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256sum
# cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
git show HEAD:src/types/core-types.ts | sha256sum
# 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f
```

The tap-path smoke needs `PLAYWRIGHT_CORE` and `CHROME`: `node handoff/steps/tests/step-f6/tap-path.mjs .` prints 42 ok and `SMOKE PASS`.

## Blob check

Each product file must have the git blob id in the "Landed" column in (b) at `6b2f4c21`.

## Next

RE, Milestone 1, design pass first, by the builder order in the maker overhaul plan.
