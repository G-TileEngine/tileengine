# F3c-T2 kit r2: QA recheck

Verdict: **OK TO SEND**. 5 Dec 2026.

Kit `share/f3c-t2/`: root SHA256SUMS fe401f7a… 75/75 OK, kit sums dc5a8303… OK; guide db605bc5…, patch 58fade77…, r1→r2 diff 352b81c8….

## QA reran (fresh worktree on main ae4098de, `git am` of the patch, kit copied in)
- Tree 14f112be matches the trial. The same 5 files change and both shipped tests are verbatim.
- Green 1314 pass, 0 fail (floor 1311 + 3).
- Plants F3c-T2 18/18, tree clean after.
- Kit smoke SMOKE PASS at 390 and 360 (C chunk rebuild 0.8 / 0.7 ms headless, layerMB 6.8 / 6.7).
- tools tsc: the 3 base errors only.

## r1 must-fix: cleared
`bufs` and `shadeInto` are gone. A placement now runs `shade()` on just the casters that meet the dirty rect, sized to the rect, and calls `putImageData(img, dx, dy)` on the existing chunk canvas. The only new object per touched chunk is a small rect-sized ImageData, which the guide allows. No pixel cache is held on the JS heap. The byte-equality tests against a crop of a full `shade()` are kept. `boxOf` with no shapes now returns `[0, 0, 0, 0]`, which touches no chunk.

## heapMB now read at the end of each variant
QA accepted the change from a running maximum to the reading at the end of each variant. That reading is the steady-state number the 8 MiB limit is about, and a peak would also count temporary boot rasters that are waiting to be collected. The guide names it under Decisions (L205). Not blocking, no edit required. On the phone tables QA will read C's extra memory as layerMB plus C's heapMB minus variant 0's heapMB, even though Ruling 10's gate line names only layerMB. On the F3c-T phones heapMB read a flat 9.5, so it may not tell us much.

## Record items
144 counted lines, over the 60–90 the CEO was told. The guide's trial record says so and explains that about half are tests. The superseded F3c-T kit smoke, the scope drift and the s8c flake notes are kept.
