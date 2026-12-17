# step-f4b2b: the maker's Objects tool, tap to show the ghost, Place here to confirm (maker overhaul plan F4b, part 2, maker part)

The rebuild record for F4b2b (`step-f4b2b`), merged as PR #165. F4b2 was split because the whole step counted over the 400-line cap: F4b2a is the engine part (PR #164), and F4b2b is the maker's Objects tool. F4b2b adds the object art picker and placing with UX Option A: tap a tile to show the footprint ghost, green or red; tap another tile to move it; the same tile again does nothing; "Place here" places; "Can't stand here" shows with no place button when it doesn't fit; Cancel clears; a pan, pinch or slide never shows or moves the ghost. It also adds the object sheet with Blocks the way, the 4-arrow nudge pad, Move and Delete, and the two F4a maker carries.

**Outcome.** F4b2b r1 merged as PR #165 on 17 Dec 2026 at 16:53 London, merge `ff48c3c2`, after QA's review **PASS, OK TO MERGE, no must-fixes** and the CEO's typed merge OK. Green on the merge: 1378 pass / 0 fail, `tests/FLOOR` **1378**. One builder round, no rework. QA's post-merge check **PASS, no findings** at `e7c3f3a7`: `docs/qa/step-f4b2b-postmerge-check.md`.

Guide: `docs/maker/steps/step-f4b2b.md` (EA kit r2, 2026-12-17, sha256 `7d86933839367c2926bba401c11a45b6d2794482756679ba80041851eaeb434d`). Scope card: `docs/maker/steps/step-f4b2.md` r4.

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| F4b2a post-merge docs | `d2b5287d63d29c47bec271025dc681e14f22bf5a` (17 Dec 13:11:56), parent `e4572e21`: QA's F4b2a post-merge check and the F4b2a record update, docs only |
| F4b2b kit-push and branch base | `8f9de5ba326d689af92fb749712fdf4bef8d9af7` (17 Dec 15:22:50), parent `d2b5287d`: the F4b2b guide r2, the scope card r4, roadmap L123 ("while dragging" to "after tapping a tile"), `handoff/steps/tests/step-f4b2b/` (`tap-path.mjs`, `plants-f4b2b.py`, `SHA256SUMS`), QA's kit review `docs/qa/step-f4b2b-kit-review.md` sha256 `ba18d704…` (r1, NOT OK TO SEND, one must-fix F1) and QA's r2 recheck `docs/qa/step-f4b2b-r2-kit-recheck.md` sha256 `c7ed3ae6…`, **OK TO SEND**. Pushed by Chief Of Staff on `d2b5287d`; `verify-push` PASS. The kit base is `e4572e21`; `d2b5287d` touches none of the kit paths |
| F4b2b r1 branch | `step/f4b2b-r1-chatA` from `8f9de5ba`. Code head `90ec0d022ae5500af20be498447e6a812cbc1483` (17 Dec 15:31:53, tree `332fbc440e4d43dba02b7fc9d7c40b7216a7fc73`); tip `04b95715f7d3f07cb6191dc594823aa3bb1a826e` (17 Dec 15:46:37, tree `3792ff68a1e2c83fe5fbc9bf1848e29cac37c047`) with the hand-back. Counted 397 (+380 −17). The code tree differs from EA's trial tree `38b057fa` only by docs and kit files added to main after `e4572e21`; src, tools and tests are identical (QA) |
| Chief Of Staff verify | PASS before PR #165: remote tip and tree match, merge-base `8f9de5ba`, ancestry (code, hand-back, no merges), code diff only the 9 Files-table paths and every blob equal to the table, hand-back commit adds only `handback/step-f4b2b/r1/`, green 1378 / 0 and `tests/FLOOR` 1378, check:floor, check:law and check:state OK, check:diff 0 against `8f9de5ba`, tools tsc only the three known lines, step size 397 (+380 −17), tap-path 26 ok **SMOKE PASS**, plants **PLANTS PASS** with 7 CAUGHT and restored clean, B kit smoke 37 ok **SMOKE PASS**, pins unchanged, handback paths 0 hits, no box paths and no tokens in the diff |
| PR #165 | Opened by Chief Of Staff from `step/f4b2b-r1-chatA` into main, not merged then |
| QA review, PR #165 | `docs/qa/step-f4b2b-pr165-review.md` sha256 `ba5be3bfd3e8c855737e7f3307831b59bcc17c0c0a81f14067101f1b48aa75d8`, **PASS, OK TO MERGE, no must-fixes**. QA reran everything from a fresh anonymous clone; the PR code diff is byte-equal to the r2 guide's embedded diff. QA's F1 probe (slow slide) passed at 390×844 and 360×800. No phone rows for this step: no page is published, and the guide does not ask for them |
| CEO merge OK | 17 Dec 16:48, "OK merge #165", typed by the CEO in QA's chat. Chief Of Staff verified it first-hand in QA's transcript |
| Merge #165 (F4b2b r1) | `ff48c3c2270de369f04d07eb763938f775fded3d` (17 Dec 16:53:00), tree `3792ff68a1e2c83fe5fbc9bf1848e29cac37c047`. Parents `8f9de5ba326d689af92fb749712fdf4bef8d9af7` and `04b95715f7d3f07cb6191dc594823aa3bb1a826e`. `merge-pr.sh` with `--expect-tree 3792ff68…` (the `git merge-tree` result, equal to the branch tip's tree because main had not moved); branch kept. `verify-merge` **PASS**, floor 1378: parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip by nothing, tree matches, pins 5/5 unchanged, green 1378 / 0, smoke 0 failed |
| QA post-merge | `docs/qa/step-f4b2b-postmerge-check.md` sha256 `2e62e33813e07173c95c58365277f158f7bffdffd6dc9e0e5c99953535d8f459`, **PASS, no findings**, checked at `e7c3f3a7` |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f` |
| Tests | Main before F4b2b: 1374. F4b2b adds 4: **1378 pass / 0 fail**, `tests/FLOOR` **1378** |

## (b) Files

| File | + / − | Landed at `ff48c3c2` (blob) |
|---|---|---|
| `src/editor/stage/objects.ts` (new) | +63 −0 | `ce1c092921f2c3e27e9ee42d81b2d04ab8e95ff4` |
| `tests/FLOOR` (1378) | +1 −1 | `30ed602b91565b01c809fe33b280222b26090e46` |
| `tests/tools/f4b2b-objects-tool.test.ts` (new) | +84 −0 | `461659a1d8b7dad39b8038b7a5e6866c5a2e4d59` |
| `tools/maker/app.css` | +1 −0 | `3007162047030237c77d95dca214a5973b4ade23` |
| `tools/maker/home.ts` | +23 −2 | `c2a38d26094abecb6b0814e400f310cdf8c84abf` |
| `tools/maker/map-pictures.ts` | +13 −0 | `ecab083ab15d4fa23ce6e76c3136ec7a3b3ded9f` |
| `tools/maker/pack-footprints.ts` (new) | +8 −0 | `4c710fe37c3fb011f2fee34b672a777e874c67a7` |
| `tools/maker/stage.ts` | +169 −12 | `94ead47fac7a8f4847b741b2bbc224ef70d1d675` |
| `tools/maker/tool-bar.ts` | +18 −2 | `4ceb3689c5b8075de9bdb6b39cb1badf9302e897` |
| **Total** | **397 (+380 −17)** | |

Hand-back: `handback/step-f4b2b/r1/` (3 files: `HANDBACK.md` `aa3152f1`, `changed-files.txt` `5ed6a50f`, `stat.txt` `4ffbac09`).

## (c) Key code and git commands

- **Objects rules.** New `src/editor/stage/objects.ts` holds the maker's object placement checks, including `objectFits`, which uses F4b2a's `standAll`.
- **Tap to show the ghost.** `objectTap` (`tools/maker/stage.ts`) sets the ghost to the tapped cell; the same cell again does nothing. `ghostBar` puts `ghostLine` (`tools/maker/tool-bar.ts`) in the dock: "Place here" with Cancel when the spot fits, or "Can't stand here" with Cancel when it doesn't.
- **Clean tap.** `tools/maker/home.ts` ignores a board click when the gesture used more than one pointer, was cancelled, or moved 12 css px or more. After QA's kit F1, the long-press release on a board cell also skips the action while that clean-tap guard is set, so a slow slide never shows or moves the ghost or moves an object.
- **Footprints.** New `tools/maker/pack-footprints.ts` gives the default footprints (oaks 1 × 1, red house 2 × 1), kept equal to the manifest column by a test; user art is 1 × 1.
- **F4a carries.** More's size shows nothing for a map with no size, and Resize refuses a stage with no mapRef with "Can't open this map".
- Full diff: `git diff 8f9de5ba ff48c3c2 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. QA's F4b2b kit r1 review was NOT OK TO SEND, with one must-fix (F1): the older long-press listener acted on release without checking the clean-tap guard, so a slow slide could show or move the ghost or move an object. Fixed in kit r2 before the builder started: the long-press release skips a board cell while the guard is set, tap-path row 10c covers the slow slide, and plant g removes the fix. QA's r2 recheck was OK TO SEND.
2. Nothing went wrong in the builder round. One round, no rework; QA found no must-fixes on PR #165.

## (e) Do it right first time

- A touch guard must cover every path that acts on a board cell, including the long-press release, not only the click.
- Name the kit commit by the command that finds it, and say which commit it sits on when docs-only commits landed after the kit base.
- Work out the expected merge tree with `git merge-tree` first and pass it as `--expect-tree`.

## Open nit (non-blocking)

1. Scope card r4 (`docs/maker/steps/step-f4b2.md`) calls `docs/qa/step-f4b2a-pr164-review.md` "QA's F4b2a post-merge review"; it is QA's PR review. Label only (QA's r2 recheck and PR #165 review).

Carried from F4b2a, deferred to a later carries step (owner EA), per scope card r4: F4b2a nit 3 (Test 5 checks the drawn offsets, not the cast shadow position) and F4b2a nit 4 (the nudge reader has no 4096 tile-side cap).

## (f) Rebuild check

From a worktree at `ff48c3c2`:

```
npm ci && npm run green
# 1378 pass / 0 fail
# check:floor OK (pass 1378, floor 1378)
sh scripts/step-size.sh 8f9de5ba
# step-size: 397 changed lines (+380 -17) against 8f9de5ba
python3 handoff/steps/tests/step-f4b2b/plants-f4b2b.py .
# PLANTS PASS
git rev-parse HEAD:tools/art-bake/body.ts
# 4977e22cad7ab3a146442c6eca93aadbef3cdef6
git show HEAD:handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256sum
# cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
git show HEAD:src/types/core-types.ts | sha256sum
# 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f
```

The tap-path smoke needs `PLAYWRIGHT_CORE` and `CHROME`: `node handoff/steps/tests/step-f4b2b/tap-path.mjs .` prints 26 ok and `SMOKE PASS`.

## Blob check

Each product file must have the git blob id in the "Landed" column in (b) at `ff48c3c2`.

## Next

F5, then F6, by the builder order in the maker overhaul plan.
