# QA review: F3c-b2t kit r2 (QA & Build Guard, 2026-12-10)

**Verdict: OK TO SEND.** QA's r1 must-fix (review `fb3eede1…`) landed. F3c-b2 kit r2 is unchanged (kit sums `cd908995…`, guide `96c24374…`, patch `c3198f85…`) and stays OK TO SEND.

Kit: root SHA256SUMS sha256 `9fdf263d3fed6356dfdcae33879b32a73c5d03e376c87e983a137571944cb500` (123 files, every sum verifies; dirs 755, files 444). F3c-b2t sums `d253c914…`, guide `c0dda2a5…`, paste `8dde1358…` (first two lines exact), patch `21a9f51f…`. No box paths in the b2t docs.

## What QA ran itself

Fresh worktree from main `9f9e70b4`, with F3c-b1, F3c-b2 r2 and F3c-b2t r2 applied by `git am`. F3c-b2's tree is `4369eede…`, the same as in QA's r2 review.

- Counted: 141 lines (build.ts +31, trial.ts +110) against the 152-line limit. Only the two tools/f3c-b-trial files changed.
- `eslint --max-warnings 0` on tools/f3c-b-trial: clean. tools tsc: 0 errors in tools/f3c-b-trial.
- The trial build exits 0. QA's own headless rows at 390 × 844, dpr 3:
  - plain: still, pan, zoom and floor (a pan at s 3) all PASS.
  - `?cell=48`: still, pan and zoom PASS. **floor (pan at s 1, 391 × 665 art px) FAIL: frame p95 16.8 ms, look p95 16.2 ms**, 413 graded frames, 5.2 MB. This matches EA's finding (18.1 and 17.0 ms).
- Not rerun by QA: green (no src or test change; EA reports 1356), `?cap=60`, the `?cell=48&kx=3` set, and Rule 8 (as EA reported).

## The r1 must-fix

(a) **Fixed.** A fourth row, `floor`, pans at `floorS(kx, cell)` for at least 600 frames, gated like the other rows.
(b) **Fixed.** § Open CEO question asks in plain words whether F3c-b2 merges now with the fix in a later step, or waits for the fix, with the floor numbers. It names the possible fixes as options only. It says F3c-b2 doesn't merge until he answers and the phone rows are in, which settles the conflict between the two guides. The guide also corrects b2's "about 10 ms" figure and tells the builder not to tune the page or its gate.

## Non-blocking notes

1. **The plain-words line overstates a little.** It says the look takes "about 15.3 to 17.0 ms of every frame". Those are p95 figures; the floor row's median frame is about 11 ms. Either way it misses 8.3 ms, so the question stands. QA accepted the drift. Not blocking, no edit required.
2. **A slice at the ceiling.** In QA's `?cell=48` zoom row, the worst build slice was 8.0 ms on desktop, right at the CEO's Ruling 10 ceiling. The guide's slice note (4 ms plus one row) and the worst-slice column carry this to the CEO with his other question. Phones are likely slower.

## Next

CoS pushes this review, with `fb3eede1…` and `72fce060…`, alongside the F3c-b2 and F3c-b2t kits. Publishing the trial at `f3c-b/` needs the CEO's typed OK naming the commit. F3c-b2's merge waits on F3c-b1's merge, the phone tables, and the CEO's answers to both open questions.
