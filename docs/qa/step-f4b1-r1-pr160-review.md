# QA review: F4b1 r1 builder hand-back, PR #160

QA & Build Guard, 2026-12-16 (London). This reviews PR #160 (G-TileEngine/tileengine), branch `step/step-f4b1-r1-chatA`, against main `b9e1b4b0` (the F4b kit commit, parent `54a263c3`). The kit and design trial passed in `docs/qa/step-f4b-kit-review.md` (sha `f93059fd…`, trial `bc5cfcf7`, tree `6ff794d2`). QA reran every number below on a scratch checkout of the code head. QA pushed nothing, edited no product code, the branch, the kit or any pushed doc, and did not run EA's verify scripts.

## Verdict: PASS (the code is merge-ready; no must-fix)

| Item | Result |
|---|---|
| Tip `36102345` (tree `609045b6`), code head `16905015` (tree `8688a3a0`), parent `b9e1b4b0` | as claimed |
| History | 2 commits, linear, fast-forward from main; author and committer `G-TileEngine <…users.noreply.github.com>` on both |
| Files changed | code head: the 21 product files vs `b9e1b4b0` (`src` grid, cast, render index, world-scene; `tools/play-stage` art, board, objects; the two map fixtures; FLOOR and 11 test files). Tip: only `handback/step-f4b1/r1/` (6 files, +161). Nothing under `docs/` or `handoff/` |
| Product bytes vs trial `6ff794d2` | every one of the 21 blobs equals the trial's. `git diff 6ff794d2 16905015` shows only the kit commit's docs and handoff files |
| Numstat | equals the kit's `numstat-f4b1.tsv` exactly |
| Counted lines | `sh scripts/step-size.sh b9e1b4b0`: **360** (+335 −25) of 400, normal |
| Green (code head) | 1366 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; floor 1366/1366; typecheck, lint, deps, check:state, check:law OK; check:diff 0 (base `b9e1b4b0`); `npm run green` exit 0 |
| tsc tools | only the three known lines (`effect-designer/page.ts` 101,28 TS18047; tools/maker/home.ts 194,221 and 194,266 TS7053), the same as base; none in `tools/play-stage` |
| Hand-back | 0 path hits (the kit's `handback-paths.py` and QA's search of the added diff) |
| HANDBACK line refs | spot-checked (`cast.ts` 10–15, `grid.ts` 68, `world-scene.ts` 50 and 135, `objects.ts` 4, `art.ts` 1, `board.ts` 104): all match the code |

## Reruns (QA's own, code head, Chrome headless, proxy only)
- **Plants:** `plants-f4b1.py` caught **24/24**; afterwards the tree was `8688a3a0` and 0 files were dirty.
- **F4b1 kit smoke:** SMOKE PASS at 390 and 360. At 390 there were 10 chunk draws of 192×288 and 10/10 darkened. At 360 there were 12 chunk draws and 11/12 darkened, with 0 lightened in either case. Draw order: the cast is chunk draw #0, before the first stamp (#1 at 390, #2 at 360). There is one objects array between frames. Three objects are placed, `[4,2,1,1]`, `[5,5,1,1]` and `[3,6,2,1]`, and 3/3 pictures loaded. The hand-back said 11 chunk draws at 360 and QA counted 12: draws per window vary with frame timing, and the checks are pass/fail, not a count.
- **Smoke plants:** S1 (cast over contact), C6 (normal blend), O1 (no placed objects) and O5 (a new array every frame) were all **4/4 caught**, with 0 dirty.
- **B kit smoke** (main's `step-f3c-b2s/smoke.mjs`, the fixed copy): **37 ok, SMOKE PASS**, exit 0.
- **25 older smokes, solo, in place:** **25/25 SMOKE PASS** on the first run, and the counts match the hand-back line for line (s0 14, s3 18, s6c **18**, s6d 14, s7 20, s8 16 and so on). s6c passed in place first time, so the N7 rerun rule did not trigger. s11c1, s6d, s7 and s8 rewrite screenshots in older handback folders as before; QA restored them after each smoke, and the final tree was clean.
- **gh-pages:** `git ls-remote` gives `6330eb6b`, unchanged.

## Shots and the crop claim
- `390-test.png` is 1170×2532 and `360-test.png` is 1080×2400. Both show the house at (3, 6) beside the wall stone at (5, 6), with the oaks at (4, 2) and (5, 5). The crop `crop-cols2-5-rows4-7-x4.png` is 3072×3072.
- **Claim: "the oak shadow meets the house on the ground, walls not darkened." It holds.** QA rasterised the cast layer from the code tree. It is one chunk, `cast:1~0,0`, 192×288, with 1173 shaded px. The (5, 5) oak's ellipse spans world x 170.5–192. The house's own strip runs along its right edge at x 163–169 (base strip y 226–228). The house art ends at x 168, so the two shadows meet at the house's right edge, on the ground. The cast is painted on fxGround before the standing loop, so it cannot darken the walls, and the crop shows the walls at full colour. In the crop, the grass left of the oak trunk and in the gap between the house wall and the stone is visibly darker.
- **Note (not a must-fix):** the effect is subtle at phone scale, because the oak's own trunk and canopy cover most of its ellipse. Whether it reads well enough is a CEO phone-row call, as Q1 was always going to be.

## Base line in HANDBACK
HANDBACK gives `Base commit: 54a263c3` (the guide's step base) and not `b9e1b4b0`. **This is acceptable.** Line 6 states that the branch is cut from kit commit `b9e1b4b0`, which is current main with parent `54a263c3`, and gives the `HEAD^` check. Its size line names the kit parent. The base is a doc-drift note only. Read literally, `step-size.sh 54a263c3` prints 1353 lines and "rejected", because it counts the kit commit's docs and handoff files. For future guides whose kit lands on main first, EA should have the Base line name the kit commit (or say "main at hand-back").

## Build law
- **One clock:** no timer, rAF or interval is added. The cast is rebuilt only when the objects or assets identity changes, keyed in `world-scene.ts`.
- **UNIT and TILE pipes:** occupancy goes through the grid's footprint (`at` bottom-left, grows right and up), with the notices `footprintOffMap` and `footprintOverlap`. `grid.ts` stays game-agnostic and has no asset or art words.
- **Own entry and pack:** there is no new dependency, page or entry. `tools/play-stage/objects.ts` reads the raw map doc.
- **Scope:** there is no F4b2 work (no nudge, no maker placement), and no docs or handoff changes. The map stays v5.
- **Mobile and performance:** at the map's size the cast is one 192×288 multiply chunk per frame. There is one objects array between frames (the `board.ts` WeakMap memo), and smoke check 7 and plant O5 pin it.

## Docs vs code
No new drift beyond the carries below. The hand-back's claims match the code and QA's reruns.

## Carries (F4b kit review N1–N7)
- **N1** (b2t guide "(Ruling 13)", b2s guide L623): still open, docs only. The branch touches no docs.
- **N2** (Q1–Q3 still listed as open in the guide and card): still open, docs only. The hand-back left Q1 and Q2 as the guide states them.
- **N3** (`core-types.ts` comments say 1×1 only): still open. The branch does not touch `src/types/core-types.ts`; DSK's staged CN covers it.
- **N4** (`objectsOf` draws a blocking overlapper that the grid skips): unchanged, by design for F4b1. Revisit in F4b2 placement.
- **N5** (the cast rebuilds when the assets object changes identity): unchanged. `board.ts` rebuilds `artBox` when a unit's sprite key changes, so the cast rebuilds then too. This is not per frame (check 7 and plant O5). The phone rows are still the gate.
- **N6:** the product test now has `r.driver.dispose()` (`sun-driver.test.ts`, +1). The b2s kit's handoff copy is unchanged, as the guard requires. Closed for the product test; the kit copy remains a carry.
- **N7** (s6c flake): it passed in place first time (18). The carry is unchanged and not reopened.

## Merge guard
- Before and after the merge, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` must print `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`. On the PR tip it does.
- `git diff <main before> <main after> -- handoff docs` must be empty, because the PR changes neither.
- The merge is a fast-forward onto `b9e1b4b0`. If main moves first, rerun green on the merge result.
- After the merge, `git ls-remote origin gh-pages` must still be `6330eb6b`. A publish needs the CEO's typed OK.

## For CoS
1. Merge #160 on the CEO's go. It is review-clean.
2. DSK's staged core-types comment / CN should go in with or straight after the merge (N3).
3. Publishing is not part of this PR; gh-pages stays `6330eb6b` until the CEO gives a typed OK.
4. The phone rows (390 and 360, the house and oak shadow at (3, 6) / (5, 5)) are the CEO's eye check for Q1 and N5.
