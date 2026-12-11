# QA review: step-f3c-b2t r3 hand-back (PR #150)

Verdict: **PASS, OK to publish** dba8c1ae to gh-pages f3c-b once the CEO types his OK naming that commit in QA's chat. PR #150 merges only after #149.

## What was checked
- Tip dba8c1ae (tree 70ad997c); code head ad962661 (tree b7724d47); base 38eb445a (PR #149 tip).
- Code commit touches only tools/f3c-b-trial/build.ts (954e9090) and trial.ts (c4362550), +225. Both match the guide's Files table.
- `src`, `tests`, `tools`, `package.json` in b7724d47 equal EA's trial tree 18217b5f byte for byte. Other differences are docs, kits and the b2 r3 hand-back only.
- Hand-back commit stays inside handback/step-f3c-b2t/r3.

## QA reruns (own worktree on dba8c1ae)
| Check | Result |
|---|---|
| green | 1353 / 0; check:floor, state, law OK; check:diff 0; U4 worst 2 |
| tsc (root) | 0 errors; eslint tools/f3c-b-trial clean |
| handback-paths.py on r3 folder | 0 hits; no token |
| build.ts | exit 0, 145 files, trial.json commit = dba8c1ae |

## Headless proxy rows (SwiftShader on QA's box: a proxy, not a phone number)
23 of 24 rows PASS, every row ≥ 600 frames, no context loss, 0 errors. GL setup 3.2–4.0 ms at boot plus 3.0–3.8 ms in one frame. GL vs the JS reference 0 px off by more than 2 on every look-on run (worst 0–1); n/a with look off.

| Run | Worst row |
|---|---|
| plain 390 | floor p95 2.6 ms, PASS |
| ?cap=60 | floor p95 2.7 ms, PASS |
| ?cell=48 | floor p95 8.3 ms (composite 6.1), PASS at the line |
| ?look=off | all p95 ≤ 0.8 ms, PASS |
| ?cell=48&kx=3 (1170×2160 dpr 1) | floor p95 8.4 ms, 1 drop (0.2%): **FAIL** on p95 |
| plain 360 | floor p95 2.7 ms, PASS |

The three machines disagree on the 48 px floor rows (builder: 57.9% drops and capped kx=3 rows; CoS: all pass; QA: one 8.4 ms FAIL). The composite back onto the art view is the dominant cost in every 48 px floor row. This does not block publishing a measuring page. The phone rows decide, and the 48 px floor pan is under the CEO's "fix later". If the phones fail there, read the composite column first. EA's carry (draw the GL canvas straight to the board) is the likely fix.

## Carry (not new)
The built fixtures/demo.tileproj/catalogue/slice.json.js still holds a box path (the known slice.json box-path carry). This is not from this step.
