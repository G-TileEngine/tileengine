# F3c-T2 kit r1: QA review

Verdict: **FIXES** (one must-fix). 5 Dec 2026.

Kit `share/f3c-t2/` checked against its own sums: root SHA256SUMS (72bfd1ba…) 73/73 OK, kit sums (5b8ae137…) OK; guide 3788fe14…, patch 614ef437….

## QA reran (fresh worktree on main ae4098de, `git am` of the patch, kit copied in)
- Tree 9e556c92, matching the trial; 5 counted files, +129 −26; both shipped tests verbatim.
- Green 1314 pass, 0 fail (floor 1311 + 3).
- Plants F3c-T2 18/18; tree clean after.
- Kit smoke SMOKE PASS, 18 ok at 390 and 360 (C chunk rebuild 0.8 / 1.1 ms, headless).
- tools tsc: the 3 base errors only.
QA did not rerun the 25 maker smokes or the older plant sets; no file outside `tools/f3c-trial/` and its tests changes.

## Must-fix
1. **Extra memory goes over the plan's limit and the phone gate can't see it.** `bufs` keeps every chunk's full ImageData on the JS heap. EA's own proxy shows heapMB 6.5 for 0 against 15.6 for C (+9.1 MiB), on top of layerMB 6.8, so C's extra memory is about 16 MiB against plan § (i) "extra memory ≤ 8 MiB over baseline" (L223). Ruling 10's phone gate checks layerMB only, and on the F3c-T phones heapMB read a flat 9.5 for every variant, so the phone tables would not show this. `shadeInto` clears the rect before it redraws and never reads the old pixels, so the retained buffers are not needed. A `shade()` of just the dirty rect, put at (dx, dy), should give the same bytes with no cache. That's EA's call: either drop `bufs`, or keep it and make Ruling 10 and the table count those bytes against the 8 MiB.

## The four points CoS asked about
1. **155 lines against EA's 60–90 estimate.** Within the guide's 162 caps and the 400 gate. About 103 lines are trial code and 52 are tests. Not blocking, but the CEO was told "about 60–90 lines", so the F3c-T2 record should say plainly that it came in at 155. (The must-fix above should shrink it.)
2. **Additions beyond the scope list.** `?variants=` (default 0 then C), the pan ping-pong and `?fast` skipping the frame floor all follow from the approved 600-frame fix: A at 75–150 ms a frame would hit the 30 s cap on every condition, pan has to keep moving past 6 s, and smokes have to stay short. The `f3c-t2/` subpath keeps the live `f3c-t/` page as it is, and publishing still needs the CEO's own typed OK. QA accepted the drift. Not blocking, no edit required.
3. **The frozen F3c-T kit smoke now fails.** Expected, since it asserts A in the default plan. It is not one of the 25 smokes and the postmerge check doesn't run it. Kit folders stay frozen. The guide already marks it superseded; the F3c-T2 record should repeat that. No docs push needed.
4. **The s8c flake.** No maker code or tree outside `tools/f3c-trial/` changes, so this step can't cause it. QA accepted it as a flake. If s8c fails again in the builder's or Chief Of Staff's run, it goes on the carries list for a maker-smoke robustness fix.

## Notes, not blocking
- The panel line says "0 still" even when `?variants=` leaves 0 out (EA noted this). That's fine for the four phone runs, which all include 0.
- The placements sit at chunk centres, so the phones won't exercise a shadow crossing a chunk edge. The shipped test covers that case.
