# QA review: step-f3c-b2 r3 hand-back (PR #149)

Verdict: **PASS** for the builder branch. CoS may send the b2t r3 paste (51e4a0d4). **Merge still waits** on the phone rows (below).

## What was checked
- Tip 38eb445a (tree c0bdd854); code head 2e16118b (tree 906a0f75); base bee8d1d0 = main.
- Two commits: code (9 paths) then hand-back (handback/step-f3c-b2/r3 only). No handoff/ or docs/ edits.
- `src`, `tests`, `tools`, `package.json` in 906a0f75 equal EA's trial tree ef0ff09d byte for byte (`git diff ef0ff09d 906a0f75 -- src tests tools package.json` empty). The only tree differences are the kit folder, which the trial tree held at r2 on 79e8bcf.
- stat: 9 files, +382/−13. tests/FLOOR 1346 → 1353.

## QA reruns (on 38eb445a, own worktree)
| Check | Result |
|---|---|
| green | 1353 pass / 0 fail |
| check:floor / diff / state / law | OK (1353/1353) / 0 findings vs bee8d1d0 / OK / OK |
| U4 gate | 0 px off by more than 2, worst 2 |
| tsc (root) | 0 errors |
| lint | clean |
| F3c-b2 plants | 25/25 caught |
| handback-paths.py on r3 folder | 0 hits; no token |
| kit smoke | SMOKE PASS, 18 ok at 390 and 360; GL vs JS reference 0 px off by more than 2 (worst 0–1); read-back +0 over the pan; no-WebGL2 and lost-context paths say "ungraded" once and regrade after restore |
| headless proxy (SwiftShader, not a phone number) | rAF p95 4.00 ms @390, 3.50 ms @360; composite p95 2.60 / 2.00 ms; dropped 0% |
| 25 smokes | 25/25 PASS |

Build law: one clock (no clock in src), UNIT/TILE pipes untouched, no copied trees, no new dependency, setting or stored field. Code equals the kit-reviewed trial (QA r3 kit review adbeb1ca), so the kit-review findings carry unchanged.

## Before merge
1. **Phone rows** (plain, cap=60, cell=48, look=off on both phones), each foot showing the GL check at 0 px off by more than 2. Read the composite column first (small-canvas CPU read-back risk from the kit review).
2. **Open CEO question 3** (plain picture for the first frames, then the look turns on) has no recorded answer. CoS recorded answers to 1 and 2 only. Record 3 too.
3. Questions 1–2 were decided by CoS after the CEO typed "Whichever option is best". Record them as CoS decisions under that delegation, not as CEO rulings.

## Drift
HANDBACK.md and the step doc say "three Open CEO questions"; CoS's note says "two". Not a code issue; fix in the record when 3 is answered.
