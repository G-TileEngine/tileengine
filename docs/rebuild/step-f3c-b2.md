# step-f3c-b2: the sunny look in Test and exported games, on the GPU (F3c-b2 r6, F3c-b2s r7c and F3c-b2t r7c, merged as one stack; maker overhaul plan F3c, § (i))

The rebuild record for the F3c-b2 stack (`step-f3c-b2`, `step-f3c-b2s`, `step-f3c-b2t`). This is plan row F3c-b, second half: the sunny look from F3c-b1 (`src/runtime/render/sun.ts`) now reaches **Test and exported games**, drawn by one WebGL2 pass. A new `src/runtime/canvas/sun-gl.ts` grades and presents the composed Canvas2D frame on the GPU with no read-back; `raf-driver.ts` sets the GPU up one stage per undrawn frame, waited out by fences, keeps one look per page across Test opens, and falls back to the ungraded frame when WebGL2 is missing. F3c-b2s r7c makes the GPU canvas the picture on screen (shown as it is, copied nowhere). F3c-b2t r7c adds the phone trial page under `tools/f3c-b-trial/` (dev only; nothing of it ships in a game). No `src/core` or `src/sim`, no game rule, no maker change. The r6 phone run failed on the Red Magic's Game Space WebView; the r7c rework fixed it, and the r7c phone rows **PASS** on all three sets.

**Outcome.** Merged as three merge commits on 14 Dec 2026, in the order the CEO approved: PR #155 at 02:57 London, PR #158 at 03:08, PR #159 at 03:18. Green on the last merge: 1360 pass / 0 fail, `tests/FLOOR` **1360** (main's 1346 + 14). QA postmerge **PASS on all six checks** on `3b1d54fd`.

Guides: `docs/maker/steps/step-f3c-b2.md` (r6, sha256 `bcd26e56…`), `docs/maker/steps/step-f3c-b2s.md` (r7c, sha256 `1ccc51a9…`), `docs/maker/steps/step-f3c-b2t.md` (r7c, sha256 `bab0b212…`).

## (a) Start base, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Kit-push and branch base | `1cdc322612af51734ecb7016917090d35a6ff273` (12 Dec 22:31:40, tree `44343706…`), `docs(handoff): step F3c-b2 r6, b2s r6 and b2t r6 kits, QA r6 kit review`. The r7c kits landed later on main as `b5110e3f` (13 Dec 21:53:15, `docs(handoff): step F3c-b2s r7c and F3c-b2t r7c kits`) |
| Branch A, F3c-b2 r6 | `step/step-f3c-b2-r6-chatA` from `1cdc3226`. Code head `98782ce441d19872fad82c0de8acb0ecccfad3fa` (tree `60d0910b…`); tip `9d88aa4e11a0e178681bcbb273e83e712fbddcd7` (tree `ab8643a3…`). Counted 396 of 400. Noreply identity |
| Branch B, F3c-b2s r7c | `step/step-f3c-b2s-r7-chatA` from `9d88aa4e`. Code head `5c8e4d1f3cb0a16232aaa71e68ab0054184e6aa8` (tree `3c5a9341…`); tip `5ce08b15af5341189ec4848e1d0f4cec3e526164` (tree `dd6df81b…`). Counted 400 of 400. Noreply identity. Supersedes #156 (r6 b2s) |
| Branch b2t, F3c-b2t r7c | `step/step-f3c-b2t-r7-chatA` from `5ce08b15`. Code head `d71556754c520ac7a8bf36a0f80b86a87225cc73` (tree `090c56e3…`); tip `e4f924726556db16452a039208dcd1b684123a6b` (tree `4369b86d…`). Counted 376 of 400. Noreply identity. Supersedes #157 (r6 b2t) |
| QA reviews | #155: `docs/qa/step-f3c-b2-r6-handback-review.md` sha256 `90932a2c…`, **PASS, no findings**. #158: `docs/qa/step-f3c-b2-r7c-pr158-review.md` sha256 `864d6743…`, **PASS**. #159: `docs/qa/step-f3c-b2t-r7c-pr159-review.md` sha256 `6b718995…`, **PASS**. r7c kit review (carries N1–N4): `docs/qa/step-f3c-b2-r7c-kit-review.md` sha256 `9f35a851…` |
| Trial page | Published to gh-pages `f3c-b/` on the CEO's typed OK (14 Dec 01:42 London, "OK publish e4f92472 to gh-pages f3c-b."). gh-pages `6330eb6b7887cfd09ac49f5f40e0938722e471c6` (14 Dec 01:43:42); `f3c-b/build.json` and `f3c-b/trial.json` name `e4f92472`. Served check `docs/qa/step-f3c-b2t-r7c-served-check.md` sha256 `9205a0af…`, **PASS** |
| Phone rows | `docs/qa/step-f3c-b2t-r7c-phone-rows.md` sha256 `79fc9ca6c7f397d7cc0b20b7a9abff8042a128dbf4090a8121865e07aa793caf`, pushed as `3b1d54fd`, **PASS** on all three sets (Red Magic 9 Pro Game Space WebView, S21 Ultra Chrome, Red Magic 9 Pro Chrome) and all three hold-screenshot pairs |
| CEO rulings | **Red Magic Chrome, 14 Dec 02:33, "Yes"**: on the Red Magic, in Chrome outside Game Space, the frame-cost rows are report-only; other gates stay. **Merge OK, 14 Dec 02:51, "Okay"**, in reply to "OK to merge PRs #155, #158 and #159, in that order?" (in QA's chat) |
| Merge #155 | `8219b2094b0e52030fb7272d357011b94a64b006` (02:57:19), tree `dd964c42370be8b00dc7ad1cbc494aecf8a66854`. Parents `07685266` (main before the merges, after the art-style L19/L21 edit) and `9d88aa4e`. `merge-pr.sh` tests 1352 / 0. `verify-merge` **PASS**, floor 1352: green 1352 / 0, smoke 0 failed, parent2 = tip, src/tests/tools diff equal, merge vs tip only 4 handoff files and 16 from main-only docs commits |
| Merge #158 | `3fbe9d98ec716f906bfab018c3fae3cd18d820a7` (03:08:03), tree `37f20dd0a613a12e4bf3c6f4be5112c1936416b0`. Parents `8219b209` and `5ce08b15`. Tests 1358 / 0. `verify-merge` **PASS**, floor 1358: green 1358 / 0, smoke 0 failed, same structure checks |
| Merge #159 | `52f9ba90859a046138a318c4c76b28c01384e145` (03:18:01), tree `5a0086aba66e918f169ab1eb5d2ce1875826f260`. Parents `3fbe9d98` and `e4f92472`. Tests 1360 / 0. `verify-merge` **PASS**, floor 1360: green 1360 / 0, smoke 0 failed, same structure checks |
| Merge guard | After each merge: `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `bc7ab1cf3864c1dd…` (main's r7c kit), and `git diff <merge>^1 <merge> -- handoff` empty. No conflicts. The branches carried the r6 kit copy (`cc097708`); each merge kept main's r7c copy, as QA's #158 review intended |
| Expected trees | Each merge tree equalled the tree `git merge-tree` gave beforehand (`dd964c42`, `37f20dd0`, `5a0086ab`), passed as `--expect-tree`. The merges differ from the branch tips only by main's later docs (QA docs, the r7c kits, `docs/maker/art-style.md`), so `--accept-tree-diff` was not needed |
| Retarget | #158 and #159 were stacked (bases `step/step-f3c-b2-r6-chatA` and `step/step-f3c-b2s-r7-chatA`). GitHub did not retarget them on its own; Chief Of Staff set both bases to main before their merges. `gh pr edit` failed twice on #158 with a GitHub GraphQL error, so the base was changed through the REST API |
| Post-merge docs | `3b1d54fd` (03:26:44) pushed the phone rows. QA postmerge `docs/qa/step-f3c-b2t-r7c-post-merge.md` sha256 `4858a7022c7ccf68d50cc6889a1bd9a788c9cd696a0c02c7618575f86b86c88d`, **PASS on all six checks**, pushed with this record and README row 67 |
| Tests | Main before the merges: 1346. The stack adds 14 (the driver tests and the trial gate test): **1360 pass / 0 fail**, `tests/FLOOR` **1360** |

## (b) Files

Counted per step: `git add -N . && git diff --numstat <step base> -- . ':!handback/**' ':!package-lock.json'`.

| File | A (b2 r6) + / − | B (b2s r7c) + / − | b2t (r7c) + / − | Landed at `52f9ba90` (blob) |
|---|---|---|---|---|
| `src/runtime/canvas/canvas2d.ts` | +2 −0 | +1 −0 | | `4299284e377058eb15fc8c918ce924e04ac458a2` |
| `src/runtime/canvas/sun-gl.ts` | +140 −0 (new) | +69 −36 | | `0dfddc8ca8ff8e9daf98ce3455cce7908213b3b5` |
| `src/runtime/host/raf-driver.ts` | +72 −6 | +88 −14 | | `2072ec16070d10171932b2a37ff3263bbbdc9887` |
| `src/runtime/render/index.ts` | +1 −1 | | | `db7f5437a91ce4bbfd5a4ddbb5a22b7fe08c1ec8` |
| `src/runtime/render/sun.ts` | +6 −2 | +4 −1 | | `8f4780016fe93abd1ade6ea1b432521755715f59` |
| `tests/FLOOR` | +1 −1 | +1 −1 | +1 −1 | `f9ec74edf1803ba32d14509adf47867a9d278f48` (1360) |
| `tests/runtime/canvas/canvas2d.test.ts` | +1 −1 | | | `98318490ae6503705c2eac71f05668891d46b57d` |
| `tests/runtime/render/sun-driver.test.ts` | +156 −0 (new) | +126 −35 | | `35298c892bebfea0d3bc7a494a01f3ee4b10b48b` |
| `tests/tools/f3c-b-trial-gate.test.ts` | | | +11 −0 (new) | `386d849cb83edb14b3eb42fbaadd755bca3a1a52` |
| `tests/tools/stage-links.test.ts` | | +1 −1 | | `1816d591df0f3eba819d1ba761f1f22d8a05c85a` |
| `tools/f3c-b-trial/build.ts` | | | +31 −0 (new) | `97ed0079d706252313144b9413e01f16be31d5e9` |
| `tools/f3c-b-trial/gate.ts` | | | +8 −0 (new) | `f382b1856b03c60d947d7e71bc68719ab75a0c4c` |
| `tools/f3c-b-trial/trial.ts` | | | +322 −0 (new) | `602d4ca7a452577d39d8b958b1e8ea6d269ac36a` |
| `tools/play-stage/index.html` | | +1 −1 | | `58de0c513b880c7b12398106870ec6f8caf0ad67` |
| `tools/play-stage/page.ts` | +3 −3 | +17 −3 | +1 −1 | `0c8a51cd91b8561088ba6f4c0e5a366e842af4b4` |

Counted: A **396**, B **400**, b2t **376**, each of 400. Hand-backs: `handback/step-f3c-b2/r6/` (15 files, `HANDBACK.md` sha256 `10efb972…`, 198 lines), `handback/step-f3c-b2s/r7/` (`HANDBACK.md` sha256 `be5393c8…`, 187 lines), `handback/step-f3c-b2t/r7/` (`HANDBACK.md` sha256 `cdab254b…`, 213 lines).

## (c) Key code and git commands

- **The GPU pass (`sun-gl.ts`).** One WebGL2 program grades the composed art frame (grade, vignette, shafts, sky band) and presents it; Canvas2D still composes the world and draws the HUD. Without WebGL2, or on a failed setup, the frame shows ungraded (`SUN_GL_FALLBACK` = `"ungraded"`).
- **The driver (`raf-driver.ts`).** GPU setup is split into stages, one per frame that draws nothing, each ended by a fence; one look per page is kept across Test opens; a drawn frame equal to the last graded one reuses its image.
- **Shown as it is (b2s r7c).** The GPU canvas sits under the board in the board's box, and the board is clear where the graded picture shows, so nothing is copied back. Back to maker hides the clip box.
- **The trial page (b2t r7c).** `tools/f3c-b-trial/` builds the dev page the CEO ran on the phones; `?hold=1` holds the first frame for the look-on / look-off screenshots.

From a worktree at the last merge:

```
git diff --stat 07685266ca6516caf4355dfbb92cd1e2034f58d9 52f9ba90859a046138a318c4c76b28c01384e145 -- src tests tools
git diff --numstat 1cdc3226 9d88aa4e -- . ':!handback/**' ':!package-lock.json'
git diff --numstat 9d88aa4e 5ce08b15 -- . ':!handback/**' ':!package-lock.json'
git diff --numstat 5ce08b15 e4f92472 -- . ':!handback/**' ':!package-lock.json'
```

## (d) What went wrong, in order, and the fix

1. **r6 failed on the phone.** The r6 phone tables failed on the Red Magic's Game Space WebView (the blit). The r7, r7b and r7c kit rounds followed; r7 and r7b did not pass QA. r7c passed, and #156 and #157 were closed as superseded.
2. **A known smoke order flake.** s6d, s8c and s9c fail with `ENOENT` when run straight after s6c, which rewrites its fixture. It reproduces on the base and is not caused by the step; all pass solo on a clean tree.
3. **Stale kit and guides on the branches.** The branches carried the r6 b2s kit and the r6 b2s/b2t guides. The merges kept main's r7c copies; the guard confirmed it after each merge.
4. **Stacked PR bases.** #158 and #159 were not retargeted by GitHub after the PR below them merged; Chief Of Staff retargeted them to main (see (a)).

## (e) Do it right first time

- Before each merge of a stack, check the PR head sha against the verified tip, and retarget the next PR to main if GitHub has not.
- After each merge of a stack, run the handoff guard (`SHA256SUMS` hash and `git diff <merge>^1 <merge> -- handoff`) before the next merge.
- Work out the expected merge tree with `git merge-tree` first, so `--expect-tree` can be checked rather than judged afterwards.

## Carries (from `docs/qa/step-f3c-b2-r7c-kit-review.md`, and the guides' "Not in this step")

- **N1.** The R3 snap test is now the one driver test that leaves its two drivers undisposed. It is harmless with the fake rig, but it is a line dropped to fit the cap. Restore it at the next touch of that file.
- **N2.** The b2t guide has two rules numbered 13 (the zoom row's one-sided verdict, and `?hold=1`). Renumber at the next touch.
- **N3.** A hold load's table header does not say it was a hold load. The checklist says not to record it. CoS should discard any table from a `?hold=1` URL.
- **N4.** The export path has no automated look-on check; QA's manual export check passed. A later touch could run check 17 on an exported build.
- **F4b:** placed props skipped by shafts, oak and house cast shadows, the per-chunk cast layer.
- The `?cell=48` floor pan (the CEO's "fix later"); a Test open after a page reload pays the context again (Ruling 18); WebGL1 or mediump phones get the ungraded look.

## (f) Rebuild check

From a worktree at `52f9ba90` (or `3b1d54fd`, docs only on top):

```
npm ci && npm run green
# 1360 pass / 0 fail
# check:floor OK (pass 1360, floor 1360)
# U4 gate: 0 px off by more than 2, worst 2
# 25 smokes: SMOKE PASS
git diff 52f9ba90^1 52f9ba90 -- handoff
# (empty)
```

QA's own runs on `3b1d54fd` are in `docs/qa/step-f3c-b2t-r7c-post-merge.md`.

## Blob check

Each product file must have exactly this git blob id at `52f9ba90`: the "Landed" column in (b).

## Next

By the builder order in `docs/maker/ux/maker-overhaul-plan.md` L88 (`… → F3b (after his pass) → F3c (right after F3b) → F4b → F5 → F6`), the next step after F3c is **F4b**.
