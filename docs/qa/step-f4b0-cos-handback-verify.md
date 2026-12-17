# CoS hand-back verify: step F4b0 r1 (sheet alpha at load)

Verified by Chief Of Staff, 2026-12-17 (London, UTC+0), in a fresh clone under a temporary folder. Branch `step/step-f4b0-r1-chatA`.

## Verdict: PASS (all checks)

| # | Check | Result |
|---|---|---|
| 1 | Branch tip | PASS: `7de204628b3871e5ecd30d82c471fe76a2f3fb1a`, tree `7470bd9c28cc6d40acee1a57c61da0367920e99a` (both as claimed) |
| 2 | Code head | PASS: `cf23b8d15baacab949270cd6608616a0e61d04f4`, tree `a0f1b5c433f5e08c5e113ea24c3e314107711db0` (both as claimed) |
| 3 | Ancestry | PASS: kit commit `61d812626f9838f2e538a33ea7249a42107f3499` (parent of the code commit), then code commit `cf23b8d1`, then hand-back commit `7de20462`. Two commits, no merges. main tip is still `61d81262`. |
| 4 | Code diff vs base | PASS: exactly 4 files changed: `src/runtime/host/raf-driver.ts`, `tools/play-stage/page.ts`, `tests/runtime/render/sun-driver.test.ts`, `tests/FLOOR`. Numstat +4 −2, +11 −5, +18 −4, +1 −1 = 46 (+34 −12). |
| 5 | Blobs vs guide Files table | PASS: before `2072ec16`, `0c8a51cd`, `35298c89`, `f9ec74ed`; after `0a008e18`, `2b0972aa`, `0ea5bb79`, `5a57e1b8`. All 8 match the table. |
| 6 | EA trial | PASS: EA trial commit `e1d56b3f` is not reachable on the remote, so the trial was rebuilt from the kit's `f4b0-trial.patch`. Applied to `4820c014` it gives tree `fbea3ea8c10a94b9609de7e74f98bbe376a06c9a` (EA's claimed trial tree). Applied to the kit commit `61d81262` it gives tree `a0f1b5c433f5e08c5e113ea24c3e314107711db0`, identical to the code head tree. The code matches EA's trial. |
| 7 | Hand-back commit | PASS: adds only `handback/step-f4b0/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`. The last two are the standard hand-back files listed in `handoff/HAND-BACK.md`, and the guide's Acceptance 1 excludes `handback/`. `changed-files.txt` and `stat.txt` match the real diff. |
| 8 | Hand-back box paths | PASS: `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f4b0` prints `handback paths: 0 hits`. |
| 9 | Green | PASS: `npm ci` exit 0; `npm run green` exit 0, 1361 pass, 0 fail, `check:floor OK (pass 1361, floor 1361)`, `check:law OK (src)`, `check:state OK`, `check:diff findings: 0 (base 61d81262)`, eslint clean. |
| 10 | Step size | PASS: `sh scripts/step-size.sh 61d812626f9838f2e538a33ea7249a42107f3499` prints `46 changed lines (+34 -12)`. |
| 11 | Tools tsc | PASS: `tsc -p tools/tsconfig.json --noEmit` exit 2 with only the three known lines: `tools/effect-designer/page.ts(101,28)` TS18047; `tools/maker/home.ts(194,221)` and `(194,266)` TS7053. |
| 12 | Unit plant | PASS: putting `o.pixels?.(id) ?? o.alpha?.(id)` back to `o.pixels?.(id)` gives `fail 1` on the F4b0 test (exit 1). Restored: blob back to `0a008e18`, tree clean. |
| 13 | readback.mjs | PASS: exit 3, `READBACK SMOKE NOT EXERCISED`, checks 1–3 ok, 0 getImageData in frames and 0 outside (guide D8: main's trial page has no pictures). |
| 14 | B kit smoke | PASS: `handoff/steps/tests/step-f3c-b2s/smoke.mjs` exit 0, 37 ok lines, 0 FAIL, `SMOKE PASS`. |
| 15 | Pins | PASS: `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`. |
| 16 | Kit, guide, docs untouched | PASS: no change between `61d81262` and the tip under `handoff/`, `docs/`, `scripts/`, `package.json` or `package-lock.json`. Guide sha256 still `78f48032…bcc66`; kit `SHA256SUMS` checks `readback.mjs` OK. |

## Next
CoS opens the PR (base main, head `step/step-f4b0-r1-chatA`) for QA review. No merge. F4b0 is the prerequisite for F4b1 r3, which rebases PR #161's code onto main after F4b0 merges.
