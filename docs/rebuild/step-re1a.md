# step-re1a: browser-safe bake core in src/art/ + dep rules + art-style.md §(j) wording fix (RE Milestone 1, RE1a)

The rebuild record for RE1a (`step-re1a`), merged as PR #169. RE1a adds a pure browser-safe bake core in new `src/art/`: palette ramps and `outlineBy` (`palette.ts`, `palette.json`), deterministic `hash2`/`vnoise`/`fbm` noise and declarative `ShadeSpec` shading (`blocks.ts`), sprite and canvas ops including `place` with a legend and `keep` material mask, `outlineOf` and `colourise` to RGBA (`sprite.ts`), and the built-in `crate` base with `BASES` (`bases.ts`), re-exported by `index.ts`. `.dependency-cruiser.cjs` adds three rules: `art-imports-only-types`, `art-no-node-or-io` and `only-runtime-editor-import-art`. `docs/maker/art-style.md` §5 (the plan's §(j) port check) now says the offline Node/CLI/PNG-I/O port stays in `tools/art-bake/` while a thin browser-safe bake core lives in `src/art/`. No other `src/` file imports `src/art/` yet, so nothing visible changes.

**Outcome.** RE1a r1 merged as PR #169 on 18 Dec 2026 at 12:43 London, merge `1d1c0893`, after QA's review **PASS — OK TO OPEN PR & MERGE, no must-fix** and the CEO's typed merge OK. Green on the merge: 1397 pass / 0 fail, `tests/FLOOR` **1397**. One builder round, no rework. QA's post-merge check **PASS, no findings** at `6a548c6b`: `docs/qa/step-re1a-postmerge-check.md`. No gh-pages publish: `gh-pages` stays `081c9b94`.

Guide: `docs/maker/steps/step-re1a.md` (EA kit r1, 2026-12-18, sha256 `9496bcfd51bd8d7af086d029495a5c8ebf39dec7b49e938bdc385c5dc8505368`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| F6b post-merge docs | `edf485a810827819f589388221289f8c4df13c83` (18 Dec 05:00:49), tree `dd60ebba2e99f67e6c8a8475a1d3cda45e0c1465`: QA's F6b post-merge check and the F6b record update, docs only |
| RE1a kit-push and branch base | `4efb0e7f62470d0fef1259f1af1316d30111ca56` (18 Dec 05:35:16), tree `40361e356ce3be20c343f06fdaa18d4c080c5208`, parent `edf485a8`: the RE1a guide r1, `handoff/steps/tests/step-re1a/` (`plants-re1a.py`, `SHA256SUMS`) and QA's kit review `docs/qa/step-re1a-kit-review.md` sha256 `855d3a198206e2213fc06bc099eb14bf0bb28b045d2dd6c30f4f2cb62c7d8a7d`, **OK TO SEND**. Pushed by Chief Of Staff |
| RE1a r1 branch | `step/re1a-r1-chatA` from `4efb0e7f`. Code head `72391493a79d343701cf4ef4935e16f018d738e8` (18 Dec 11:18:17, tree `a0e007008262bbeb7f60961e7fbd3dcc0fa83a79`); tip `2babf0e8319063018a66ac6ab86080141a916e6b` (18 Dec 11:28:02, tree `e629b4e9508a19a22d65809104f6a1502b50d5bb`) with the hand-back. Counted 366 (+364 −2). The `src`, `tools`, `data`, `fixtures` and `tests` trees of the code head equal those of EA's trial tree `b17d95c6` (QA) |
| Chief Of Staff verify | PASS before PR #169: remote tip and tree match, merge-base `4efb0e7f`, ancestry (2 commits, no merges), code diff only the 10 Files-table paths and every before and after blob equal to the table, hand-back commit adds only `handback/step-re1a/r1/HANDBACK.md`, green 1397 / 0 and `tests/FLOOR` 1397, check:floor, check:law and check:state OK, `check:diff` findings 0 against `4efb0e7f`, depcruise 0 violations, eslint clean, tools tsc only the three known lines, step size 366 (+364 −2), plants **PLANTS PASS** with 6 CAUGHT (a–f) and restored clean, b2s smoke 37 ok **SMOKE PASS**, the three merge-guard pins unchanged, handback paths 0 hits, no box paths and no tokens in the diff, merge-tree `e629b4e9` |
| QA review, RE1a r1 | `docs/qa/step-re1a-r1-review.md` sha256 `866d65b02fe4ca0a31ce199cb5005fe2d89f3063f2c3afca8a2892e13a6e36b4`, **PASS — OK TO OPEN PR & MERGE, no must-fix**. QA reran everything from a fresh anonymous clone; the code diff is byte-equal to the approved guide diff. No phone rows for this step: RE1a changes no visible screen |
| QA review docs push | `59851e9043a826c58dc3a0fc9307a6898e818866` (18 Dec 12:31:14), tree `cb09a7bbf26333781422a76118b5ade248284f8f`, parent `4efb0e7f`: the QA review and rebuild README row 74, docs only. `verify-push` **PASS** at main's floor 1391 |
| PR #169 | Opened by Chief Of Staff from `step/re1a-r1-chatA` into main (`59851e90`), not merged then |
| CEO merge OK | 18 Dec 12:39, "Ok to merge", typed by the CEO in QA's chat, verified first-hand before this merge |
| Merge #169 (RE1a r1) | `1d1c0893fe478f3a13bd9cfce2c3ca9d22f0393f` (18 Dec 12:43:22), tree `05a097d97fea75c25d50f1c84f7c61e3be064e68`. Parents `59851e9043a826c58dc3a0fc9307a6898e818866` and `2babf0e8319063018a66ac6ab86080141a916e6b`. `merge-pr.sh` with `--expect-tree 05a097d9…` (the `git merge-tree` result of main and the tip; it differs from the tip tree `e629b4e9` only by the two docs files on main); branch kept. `verify-merge` floor 1397: parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip only by the 2 docs files from main, tree matches, green 1397 / 0, smoke 0 failed. Its one FAIL is the default pin on `.dependency-cruiser.cjs`, which RE1a changes by design: the merged blob `6fa4688e` is the guide's Files-table "after" blob. The three merge-guard pins are unchanged |
| QA post-merge | `docs/qa/step-re1a-postmerge-check.md` sha256 `b8f9a05c0c4ed095bbc3f57398b78ab0c7fc025030d096269a0d3e5e3e33d16a`, **PASS, no findings**, checked at `6a548c6b` |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f` |
| Tests | Main before RE1a: 1391. RE1a adds 6: **1397 pass / 0 fail**, `tests/FLOOR` **1397** |
| Publish | No gh-pages publish. `gh-pages` stays `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. Any phone page is a separate publish that needs the CEO's typed OK |

## (b) Files

| File | + / − | Landed at `1d1c0893` (blob) |
|---|---|---|
| `.dependency-cruiser.cjs` | +3 −0 | `6fa4688e86cd71b71224138fc0c0657755b19780` |
| `docs/maker/art-style.md` | +1 −1 | `81a587ee5e67e9f7e3b2d60ba31db5bbd25754ad` |
| `src/art/bases.ts` (new) | +47 −0 | `97448058482a07a31f63f7ab922bb1f365e5ffaa` |
| `src/art/blocks.ts` (new) | +63 −0 | `27599df5698d8a8aeacb9b20d6ebaee210db6e69` |
| `src/art/index.ts` (new) | +4 −0 | `389674ea17d2c70f3ee78a01a8e16845b367abff` |
| `src/art/palette.json` (new) | +1 −0 | `de27468ef3e1a36cf17943cc5b727519bc8d3a70` |
| `src/art/palette.ts` (new) | +34 −0 | `44f2a294afa15321afbbcd2c447b88e7f875f12b` |
| `src/art/sprite.ts` (new) | +124 −0 | `8f268bff0e6f21a4f7e49631e30d21d9ab909066` |
| `tests/FLOOR` (1397) | +1 −1 | `1a7d37eec18f9ba06931ef29649addac190ac0c5` |
| `tests/art/re1a-bake-core.test.ts` (new) | +86 −0 | `0455112c8270cd10036ba095812f8555386adf4b` |
| **Total** | **366 (+364 −2)** | |

All 10 blobs equal the guide's Files table. Hand-back: `handback/step-re1a/r1/HANDBACK.md` (`2d03631f`), the only file the guide asks the final commit to add.

## (c) Key code and git commands

- **Palette.** `src/art/palette.ts` reads `./palette.json`, gives `ramp`, `stepOf` and `outlineRgb` with `outlineBy`.
- **Noise and shading.** `src/art/blocks.ts` gives integer-hash `hash2`, `vnoise`, `fbm`, `sphere`, `lightShift`, `roundEven` and a declarative `ShadeSpec` with noise jitter.
- **Sprites.** `src/art/sprite.ts` gives `Grid`/`Canvas`, `put`, `rect`, `ellipse`, `stamp`, `stampAt`, `place` with legend and `keep` mask, `outlineOf`, `colourise` to RGBA, and `Shadow`.
- **Bases.** `src/art/bases.ts` gives the crate grid and base and `BASES = { crate: crateBase }`.
- **Dep rules.** `.dependency-cruiser.cjs` adds `art-imports-only-types` (`src/art` may import only `src/art` and `src/types`), `art-no-node-or-io` (no core, npm or unknown dependency from `src/art`) and `only-runtime-editor-import-art` (only `src/art`, `src/runtime` and `src/editor` may import `src/art`).
- **Tests.** `tests/art/re1a-bake-core.test.ts` adds 6 tests, including parity of `vnoise`/`fbm` with `tools/art-bake/blocks.ts` and the crate outlined RGBA sha256 at 32 px and 48 px.
- Full diff: `git diff 4efb0e7f 1d1c0893 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. The builder's plants run used a throwaway spec-reporter shim on its Node v22, and its b2s smoke used a Chromium headless shell because google-chrome was not on its PATH. Neither was committed: the branch adds no mode 100755 file. Chief Of Staff and QA ran `plants-re1a.py` as written with no shim, and all six plants were CAUGHT.
2. The hand-back commit adds only `HANDBACK.md`, where F5, F6 and F6b also added `changed-files.txt` and `stat.txt`. The RE1a guide asks only for `HANDBACK.md`, and its "Changed files" section lists the 10 paths. Not a must-fix.
3. Nothing else went wrong. One builder round, no rework; QA found no must-fix on RE1a r1.

## (e) Do it right first time

- Measure step size from the kit commit on main, not from the kit's own base, or the kit docs are counted.
- Run the kit plants script as written; if the reporter format hides fail counts, record the exit code and the reporter, and do not commit a shim.
- When docs land on main between the branch and the merge, work out the expected merge tree with `git merge-tree` of current main and the tip, and expect `verify-merge` to flag a default pin that the step changes by design; check that blob against the guide's Files table.

## Notes (not blocking), from QA

1. The hand-back commit has only `HANDBACK.md`; the guide asks only for that file. Chief Of Staff can decide whether to ask for `changed-files.txt` and `stat.txt` in later steps.
2. HANDBACK.md quotes the code head `72391493` and its tree `a0e00700` rather than the tip, and explains why; the tip is on the branch.
3. HANDBACK's header says "PR: opened by Chief Of Staff from the branch", template wording written before the PR existed.
4. The kit review's non-blocking notes still stand: `put()` has no bounds check; the dep-check test uses the system temp folder; runtime/editor may import `src/art/`; the new §(j) wording differs from the plan's proposed sentence.

## (f) Rebuild check

From a worktree at `1d1c0893`:

```
npm ci && npm run green
# 1397 pass / 0 fail
# check:floor OK (pass 1397, floor 1397)
sh scripts/step-size.sh 4efb0e7f
# step-size: 366 changed lines (+364 -2) against 4efb0e7f
python3 handoff/steps/tests/step-re1a/plants-re1a.py .
# PLANTS PASS
git rev-parse HEAD:tools/art-bake/body.ts
# 4977e22cad7ab3a146442c6eca93aadbef3cdef6
git show HEAD:handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256sum
# cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
git show HEAD:src/types/core-types.ts | sha256sum
# 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f
```

The b2s smoke needs `PLAYWRIGHT_CORE` and `CHROME`: `node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>` prints 37 ok and `SMOKE PASS`.

## Blob check

Each product file must have the git blob id in the "Landed" column in (b) at `1d1c0893`.

## Next

RE1b, the next step of RE Milestone 1, by the builder order in the RE1a guide.
