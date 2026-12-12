# QA rework check: F3c-b2 r5b and F3c-b2t r5b kits (R1: kit smoke check 1)

QA & Build Guard, 2026-12-12 (London). The one rework round after `step-f3c-b2-b2t-r5-kit-review.md` (sha256 `d57a1210…`, left unedited). Nothing in the share folder was edited; nothing was committed, pushed, merged or published.

## Verdict
**F3c-b2 r5b: PASS with notes, OK TO SEND. F3c-b2t r5b: PASS with notes, OK TO SEND**, its paste going out only after QA's OK on the F3c-b2 r5b builder branch, as its PUSH-LIST says.
R1 is fixed. Check 1 held the play clock across the forced redraws and passed 5/5 at both widths in every QA run (10 of 10 on the b2 tree, 1 of 1 on the b2t tree). It still catches the skip being turned off (QA's own K1: 0/5, SMOKE FAIL). The clock resumes afterwards, and every later check passed in every run. The notes below are not blocking.
This checks the kits and the headless proxy only. The phone result is still unknown until the phone rows.

## 1. Integrity and what changed since r5
QA compared the re-locked share folder against EA's staged r5 copy, whose root SHA256SUMS is `8fd759029f2a…`, the r5 sums QA checked. That copy still verifies.
| Check | Result |
|---|---|
| Root SHA256SUMS | sha256 `0f3e34cef389…`, 268 lines, every file OK; no file missing or extra |
| Modes | 269 files all 444, 57 folders all 755 |
| b2t SHA256SUMS | `3e501dc6866a…`, all OK |
| Kit folder SHA256SUMS | `f9e4e4b0bf35…`, 4 of 4 OK |
| Docs | b2 guide `398caa8a4e85…` (628 lines), b2 paste `1f24a9c1b7ec…`; b2t guide `69edc27d4da5…` (441 lines), b2t paste `f8ceb4890112…`. All as EA says |
| Box paths | "/workspace", "/tmp", "/home" in both guides, both pastes, both PUSH-LISTs, both VERIFYs: **0 hits**. handback-paths.py holds only its own quoted search pattern |
| Changed files, r5 → r5b | `handoff/steps/tests/step-f3c-b2/smoke.mjs` (`133b1343…` → `1905bc3a…`); the kit, root and b2t sums; both PUSH-LISTs; the b2 guide and paste; the b2t guide and paste; 4 `previews/*.png`; `verify-out/smoke.txt`. **Both trial patches byte-identical** (`6312e972…`, `866a3ce4…`) |
| Content of the doc changes | PUSH-LISTs and pastes: hash quotes only. b2t guide: only the quoted b2 guide hash (EA's claim holds). b2 guide: the kit-sums quote on line 22, plus a refreshed expected smoke block (lines 504–531). That block has new timings, frame numbers and counts from EA's rerun, and the new check 1 line and VIEW_B label. No ruling or instruction changed |
| Not pushed | `previews/` and `verify-out/` are EA records, listed as "Not pushed" |
| smoke.mjs diff | only check 1 and its label changed (lines 75–77 → 75–87). Nothing else in the file |
| Trees | patches applied with `git am` on 80f42cbe: b2 **`e08d7b21`**; b2t **`8c75eb95`**, parent tree `e08d7b21` (stacking right). Unchanged from r5 |
| Guide code = trial | both guide diff blocks are byte-identical to r5's, so they still reproduce `e08d7b21` and `8c75eb95` |
| Paste lines | every sha quoted in both pastes matches: guide, kit sums, kit test `3ae91679…`; the trial commits and trees match QA's rebuilt trees; line counts 628 and 441 match |

## 2. Kit smoke, rerun by QA
`PLAYWRIGHT_CORE=… CHROME=… node handoff/steps/tests/step-f3c-b2/smoke.mjs . <port>` on the b2 trial tree with the r5b kit folder copied in. Each run covers 390 and 360.
| Runs | Result |
|---|---|
| 6 solo | **6/6 SMOKE PASS**, 24 ok each, exit 0 |
| 3 under CPU load (6 busy loops on 8 cores; load average rose to 7.4) | **3/3 SMOKE PASS**, 24 ok each |
| b2t tree, 1 spot-check | **SMOKE PASS**, 24 ok |
| Check 1, all 20 width-runs | `with the play clock held, 5 of 5 forced redraws reused it and 0 graded … clock moved 0 ms` |
r5 failed check 1 in 6 of 6 runs on the same box. The label now reads `VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px`, as EA says.

## 3. Is the new check still able to catch a regression?
QA applied each plant's mutation by hand in a separate worktree, ran the kit smoke, then restored the source.
| Plant | Mutation in raf-driver.ts | Kit smoke |
|---|---|---|
| K1 | `const same = false && sig === graded &&` (skip off) | **SMOKE FAIL**: check 1 `0 of 5 forced redraws reused it and 5 graded` at 390 and 360 |
| K2 | draw list left out of the signature | SMOKE PASS |
| K3 | look state left out of the signature | SMOKE PASS |
**Not vacuous for what check 1 tests.** With the clock held, a forced redraw still draws and still runs the skip comparison. If reuse is broken, the redraw grades, and check 1 fails on both `reused === 5` and `passes === 0`. K1 shows this. The check also requires `held.paused`, so a clock that ignored `pause()` would fail it.
**Limit (note):** K2 and K3 are not caught by the kit smoke, before or after R1. A held frame's draw list and look state never change, so those plants only show up when something changes between frames. They stay covered by the kit unit test and the plants script (43/43 in the r5 review). Pausing the clock doesn't weaken this: the old check 1 forced redraws on a held view as well.

## 4. The clock resumes
A probe copy of the smoke (made by QA, not in the kit) logged the clock 0.5 s after check 1. At 390 and 360: `paused=false, clock moved 2000 ms in 2 s, graded +27`, and the run ended SMOKE PASS. The later checks that need a running clock passed in every run: check 3 (the unit walked 0,8 → 0,7 with 12–13 GL passes, both widths) and checks 8, 9 and 12.

## Notes (not blocking)
- **N8:** the old "held frames reuse it" counts (`k1 -> a.skips over the hold`) are still printed in check 1's detail, though they no longer decide it. This is cosmetic.
- **N9:** carries from r5 still stand: the slice.json.js box path in the staged pages build; checks 8/9 at 390 only, by design. The stale "VIEW_B 14 B" label is fixed.
- The r5 phone-gate tightenings and notes (N5–N7) stand as written in the r5 review.
- Publishing the r5 pages build still needs the CEO's typed OK in QA's chat, naming the commit.
