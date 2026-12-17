# CoS hand-back verify: step F4b1 r3 (objects + cast layer, rebased on F4b0)

Verified by Chief Of Staff, 2026-12-17 (London, UTC+0), in a fresh clone under a temporary folder. Branch `step/step-f4b1-r3-chatA`. Rules taken from the r3 paste (`step-f4b1-r3-paste.md`, sha256 `f0174628…ca68`, sums OK).

## Verdict: PASS (all checks)

| # | Check | Result |
|---|---|---|
| 1 | Tip | PASS: `b8869892e8afe4951772a6493bc15bc1de4cdf4b`, tree `2a4df91de15533774d75768a311be211efc0ffda` (both as claimed) |
| 2 | Code head | PASS: `569bec6166ca18c4a7592c6544426efd5bf21b85` (replayed `b25ec2de`), tree `8a43afa778bb20c67968d30ae4b1de936969f4f7` (both as claimed) |
| 3 | Ancestry | PASS: `67dc8c8e` → `02a49b69` (r1 code, replay of `16905015`) → `6860e0c6` (r1 hand-back, replay of `36102345`) → `569bec61` (r2 code, replay of `b25ec2de`) → `a7eb8192` (r2 hand-back, replay of `faea7c6c`) → `b8869892` (r3 hand-back). Four replayed commits plus the r3 hand-back, each with one parent, 0 merge commits. |
| 4 | Replayed r2 hand-back tree | PASS: `a7eb8192` tree is `0cb9a6d420aad0fb3fadd984b7089d7f8ccd4dc0`, as the paste requires. `tests/FLOOR` is 1368. |
| 5 | Replay fidelity | PASS: `git range-diff` of PR #161 (`b9e1b4b0..faea7c6c`) against `67dc8c8e..a7eb8192`: both hand-back commits are identical (`=`). The r1 code commit differs only in `tests/FLOOR` (1360→1366 became 1361→1368) and in the `sun-driver.test.ts` context line that F4b0 added. The r2 code commit differs only by no longer changing `tests/FLOOR` (already 1368). |
| 6 | Code diff vs PR #161 | PASS: `git diff --name-status b9e1b4b0 faea7c6c -- . ':!handback'` and `git diff --name-status 67dc8c8e a7eb8192 -- . ':!handback'` list the same 23 files. The two full diffs differ only in `tests/FLOOR` (1360→1367 became 1361→1368) and in one `sun-driver.test.ts` hunk header/context line, because F4b0's test now sits next to it; the added line is the same. |
| 7 | src/tools/tests vs `b25ec2de` | PASS: applying F4b0's code delta (`b9e1b4b0..67dc8c8e` under src/tools/tests: `raf-driver.ts`, `page.ts`, `sun-driver.test.ts`, `tests/FLOOR`) onto `b25ec2de` (tree `f197ec90`) and setting `tests/FLOOR` to 1368 gives no difference at all under src, tools, tests, fixtures or data against the code head `569bec61`. The only differences are F4b0's code and FLOOR 1368. |
| 8 | r3 hand-back commit | PASS: `a7eb8192..b8869892` adds only `handback/step-f4b1/r3/`: `HANDBACK.md`, `changed-files.txt`, `stat.txt`, `390-served.png`, `360-served.png`, `390-test.png`, `360-test.png`, `crop-cols2-5-rows4-7-x4.png`. `changed-files.txt` and `stat.txt` match the real diff (23 files, +367 −28). |
| 9 | Hand-back box paths | PASS: `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f4b1` prints `handback paths: 0 hits`. |
| 10 | Green | PASS: `npm ci` exit 0; `npm run green` exit 0, 1368 pass, 0 fail, `check:floor OK (pass 1368, floor 1368)`, `check:state OK`, deps clean, eslint clean. |
| 11 | check:diff / law | PASS: `check:diff findings: 0 (base 67dc8c8e)`; `check:law OK (src)`. |
| 12 | Tools tsc | PASS: exit 2 with only the three known lines: `tools/effect-designer/page.ts(101,28)` TS18047; `tools/maker/home.ts(194,221)` and `(194,266)` TS7053. |
| 13 | Step size | PASS: `sh scripts/step-size.sh 67dc8c8e4e95d98dbe040c858470aa824a0d3f82` prints `395 changed lines (+367 -28)`, under 400. |
| 14 | served.mjs | PASS: 4 runs, each exit 0, `SERVED SMOKE PASS`, 3 of 3 object assets known at 390 and 360. Cast chunk draws: 11/17, 10/17, 10/18, 10/17 (390/360). The gate is more than 0; the count varies with timing, as the builder noted (builder 12/18, EA record 10/17, earlier r2 runs 11/18). |
| 15 | readback.mjs | PASS: `SLOW=200` exit 0, `READBACK SMOKE PASS`, 0 in frames, 9 outside. `SLOW=0` exit 0, `READBACK SMOKE PASS`, 0 in frames, 9 outside. |
| 16 | Pins | PASS: `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`. Kit sums for `step-f4b1-r2` and `step-f4b0` check OK. |
| 17 | Docs / kit untouched | PASS: no change between `67dc8c8e` and the tip under `docs/`, `handoff/`, `scripts/`, `package.json` or `package-lock.json`. Guide `docs/maker/steps/step-f4b1.md` sha256 `a776f217…5c67`. |

## Notes
- main is now `5693aeb6`, two QA docs after the base `67dc8c8e`. The branch is cut from `67dc8c8e` as the paste says; the r3 PR will merge with those two docs, as #162 did.
- `handback/step-f4b1/r3/390-test.png` differs from the r2 copy; the other four pictures are byte-identical to r2's. The paste asks for the Test pictures made again, so this is expected.

## Next
CoS opens the PR (base main, head `step/step-f4b1-r3-chatA`) for QA review. It supersedes #161 and #160, which stay open until this merges. No merge, no publish.
