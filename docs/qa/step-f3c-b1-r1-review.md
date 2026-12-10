# QA review: step-f3c-b1 r1 hand-back (PR #146)

**Verdict: OK TO MERGE.** No must-fix. This is the step's one review; no rework round was used.

## What was reviewed
- PR #146, branch `step/step-f3c-b1-r1-chatA`, tip `851648792e7cf3483f7bf13836a75cb76aef106e` (tree `2f225074`), code head `6ed22399574c5eb48311a3bee50a42cffee9ea18` (tree `b5d2a067`), base `9f9e70b4` (the kit push, which is current main).
- History: three commits fast-forward on the base (code, hand-back, hand-back counts). The two hand-back commits touch only `handback/step-f3c-b1/r1/**`.
- Done means (guide § Goal and Ruling 1): the sunny look core lands dark, as pure functions in `sun.ts`, the draw list's standing marks and the U4 gate. Nothing calls it, and `src/runtime/host/**` and `tools/**` are unchanged.

## QA's own runs (all on the tip, clean worktrees)
| Check | Result |
|---|---|
| Kit `SHA256SUMS -c` | OK; sums file b2520214, as the guide states |
| Blobs | All 8 counted files match the Files table's trial blobs exactly, so the code is byte-identical to EA's trial |
| Shipped tests | `sun.test.ts` and `sun-gate.test.ts` byte-identical to the kit |
| Size | 242 counted lines (+238 −4) of 400; every file at or under its cap |
| Scope | Only the 8 listed files; no host, tools, state or data edits |
| `npm run green` | tests 1346, pass 1346, fail 0, exit 0; FLOOR 1346 |
| U4 gate | `U4 gate: 0 px off by more than 2, worst 2` |
| Plants F3c-b1 | 35/35 caught, tree clean after |
| Plants F3c-a / F3c-T3 | 38/38, 21/21 |
| 25 smokes (390 and 360) | 25/25 SMOKE PASS, including s8c-baseline-walk ok=8 and s6b-levels ok=16 |
| F3c-a kit smoke | 5 ok, SMOKE PASS |
| Hand-back paths | `handback paths: 0 hits` |
| Drift | QA's `drift.py` run matches the hand-back's table exactly |

## Build law
One clock: no new clock or rAF (nothing calls the chain yet). UNIT and TILE stay the only pipes; the look is keyed to view size, `tileW`/`tileH` and the frame's draw list only. No copied trees, no scope creep, no stored input. Mobile is unaffected in this step because no screen draws differently from the base; the phone cost is gated at F3c-b2.

## Non-blocking notes
1. **Commit authors.** Commits `6ed22399` and `7d96146` are authored `builder@tileengine.local`, not the noreply address; the tip is noreply. QA accepted the drift. Not blocking, no edit required. If the merge is a squash, the merge commit's author settles it.
2. **Hand-back Blobs section.** The hand-back's `## Blobs` section repeats the Drift table instead of listing blobs. QA checked the blobs itself (all 8 match). QA accepted the drift. Not blocking, no edit required.
3. **tsc.** `tools` tsc shows the three base errors only (effect-designer page.ts 101, maker home.ts 194 twice), unchanged from the base; root tsc is clean.

## After merge
QA runs the postmerge check on the merge commit: the expected code tree on main is the tip tree `2f225074` if merged as a fast-forward or a squash of the tip onto `9f9e70b4`.
