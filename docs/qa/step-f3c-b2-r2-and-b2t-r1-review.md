# QA review: F3c-b2 kit r2 and F3c-b2t kit r1 (QA & Build Guard, 2026-12-10)

**Verdicts.**
- **F3c-b2 kit r2: OK TO SEND.** Both r1 must-fixes landed. This was the step's one rework round.
- **F3c-b2t kit r1: NOT OK TO SEND, 1 must-fix** (below). One rework round is allowed.

Kit folder: root SHA256SUMS sha256 `32817a13fe78137b1d960b3c3327b3799e65368c6de9bee5604ec1f3ce5b5769` (123 files, every sum verifies; dirs 755, files 444). F3c-b2 guide `96c24374…` (538 lines), paste `0ee01de2…`, kit sums `cd908995…`, patch `c3198f85…`. F3c-b2t guide `9fbb5714…` (243 lines), paste `142107c7…`, patch `733363d8…`. Both pastes' first two lines are exact. No box paths in either step's docs.

## What QA ran itself (fresh worktree from main `9f9e70b4`)

Applied F3c-b1's patch, then F3c-b2's, then F3c-b2t's, with `git am`. Trees: after F3c-b2 `4369eede…`, after F3c-b2t `55ee72f0…`, both equal to the trees in EA's verify-out, which match trial trees `e982c6c7…` and `6f0fde14…` on the counted paths.

- Counted lines: F3c-b2 399 (+371 −28, under the 400 limit); F3c-b2t 140 (limit 152). Nothing changed in src/core, src/sim, src/project, src/rules, tools/maker, tools/art-bake, tools/export, tools/f3c-trial, data, fixtures or docs.
- `npm run green` on the full stack: tests 1356, pass 1356, fail 0; `tests/FLOOR` 1356; `U4 gate: 0 px off by more than 2, worst 2`; check:diff findings 0.
- Kit: `sha256sum -c` OK; `sun-driver.test.ts` is verbatim; the s8c replacement's blob is `dfc54ec7…`.
- Plants: F3c-b2 20/20, F3c-b1 35/35, F3c-a 38/38, F3c-T3 21/21.
- Kit smoke at 390 and 360: 12 ok, SMOKE PASS. HUD 0 of 631800 (390) and 583200 (360) px differ outside the board. PROXY frame p95 6.8 and 6.7 ms; look p95 5.1 and 4.5 ms.
- The 25 smokes on the trial with s8c v2: 25/25 pass at 390 and 360 (s8c-baseline-walk ok=8, s6c-checkpoint ok=18).
- Trial page (built from the stacked tree), QA's own headless rows:
  - `?cell=48` at 390 × 844, dpr 3: still, pan and zoom all PASS; zoom 5 builds in 30 slices, worst slice 4.1 ms, 5.2 MB, **look p95 10.5 ms**.
  - `?cell=48&kx=3` at 1170 × 2160, dpr 1: all PASS; zoom walks s 18 down to 3, 19 builds in 76 slices, worst slice 4.7 ms, 7.9 MB.

Not rerun by QA: the ten solo s8c runs, the base-side 25 smokes, and the stale-set lanes (EA's numbers, as reported).

## F3c-b2 r2: the r1 must-fixes

1. **Memory at every zoom Test allows: fixed.** The tables are packed at 8 B per art px with the same pixels (test 8). `LOOK_BYTES_MAX` is 8 × 2^20 B and counts all kept fits plus the view buffers and any build in progress; least recently used fits leave first and the one being built is never dropped (tests 4–6, plants C1–C4, D1, D2). Ruling 5 states the bound in bytes. The trial's `?cell=48&kx=3` row walks 18 down to 3 and peaks at 7.9 MB in QA's run.
2. **Fit builds and the CEO's 8 ms: fixed.** The "outside Ruling 10" wording is gone. Builds are sliced at `FIT_BUILD_SLICE_MS` 4, and the guide's § Open CEO question says plainly that the merge waits on his answer.

## F3c-b2t r1: must-fix

**1. The phone table can't show a pan at Test's largest view, but F3c-b2's guide says the phone rows decide that.** F3c-b2's open point 5 says the largest view (391 × 665 art px at the 48 px pinch floor) takes about 10 ms for the look pass alone, so a pan there can't meet the 8.3 ms frame gate, and "the phone `?cell=48` rows decide". QA's own zoom row agrees (look p95 10.5 ms). But the pan row always runs at the play zoom (s 2 here), and the zoom row spends most of its frames at small views or reusing the graded image, so its frame p95 stays low (4.5 ms) and it passes. The phone rows will PASS while panning at the farthest zoom-out fails the gate. The two guides also disagree about what happens then: F3c-b2's checklist says any failed row stops the merge, while open point 5 says the fix goes to a later step.
- Repro: build the trial page, open `?cell=48` at 390 × 844 dpr 3, and compare the pan row (play zoom) with the zoom row's look p95.
- **Done means:** (a) the trial prints a pan row at Test's pinch floor (Test's largest view), with at least 600 frames, gated like the others, within the 152-line limit (how is EA's call); (b) the F3c-b2t guide puts it to the CEO as a plain question, for CoS to raise with the phone tables: if panning at the farthest zoom-out with big tiles misses the 8.3 ms gate, does F3c-b2 merge now with the fix in a later step, or wait for the fix?

F3c-b2's guide (locked, OK TO SEND) keeps its open point 5 wording. QA accepted the drift. Not blocking, no edit required. The F3c-b2t guide carries the correction.

## Non-blocking notes

1. **Slice overshoot.** A slice is up to `FIT_BUILD_SLICE_MS` plus one row, since the timer is checked after each row. QA's kit smoke saw a 7.4 ms worst slice at 360 on desktop (with plants running alongside); EA saw 6.7 ms. A phone has little room under 8 ms. The checklist records the worst slice against 8 ms with the CEO question, which is enough for this step.
2. **Two "Ruling 10"s.** The F3c-b2 guide's own Ruling 10 is "One clock", while the CEO's Ruling 10 is the 8 ms ceiling (smoke check 6 says "Ruling 10's 8 ms"). Later docs should say "the CEO's Ruling 10" for the ceiling. QA accepted the drift. Not blocking, no edit required.
3. **Board backing.** In headless Chrome at dpr 3, Test's board settles at 390 × 664 (kx 1). QA's r1 review cited a 1170 × 1992 board, which came from the r1 trial page. The trial now measures kx the same way Test's touch box does, so the phone run uses whatever backing the phone really gives. Test 6 covers both kx 1 and kx 3.
4. **Desktop windows.** On a large desktop window at kx 1, one fit alone can exceed 8 MiB (EA's open point 1); only the current fit is kept and `sun.bytes` reports it. The 8 MB gate is a phone gate. QA accepted the drift. Not blocking, no edit required.
5. **`HostEnv.now`.** The driver reads a work timer only to end a build slice and to report `sliceMs`, never for game time or pacing (guide Ruling 10). It isn't a second clock under the build law.

## Next

- F3c-b2t r2: QA reviews the must-fix and reruns the trial rows.
- F3c-b2's merge still waits on F3c-b1's merge, the CEO's phone tables, and his answers to the Open CEO question (and to the F3c-b2t question above). Publishing `f3c-b/` needs the CEO's typed OK.
