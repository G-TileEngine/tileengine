# QA review: F3c-b2 r3 and F3c-b2t r3 kits (GPU look), batch

QA & Build Guard, 2026-12-10 (London). One review of both kits before CoS pushes them.

## Verdict
**F3c-b2 r3: OK TO SEND. F3c-b2t r3: OK TO SEND** (its paste goes out only after QA's OK on the F3c-b2 r3 builder branch, as its PUSH-LIST says).
The merge of F3c-b2 still waits on the CEO's phone rows (guide § Phone-run checklist) and his answers to the guide's three Open CEO questions. Publishing the r3 trial page needs the CEO's typed OK in QA's chat naming the commit. r2's PR #147 (and #148) are superseded and close unmerged.

## What QA checked itself (all rerun by QA, nothing taken from EA's greens)
| Check | Result |
|---|---|
| Share-folder root SHA256SUMS | sha256 `11d83ecd…`, every file OK |
| F3c-b2 kit folder SHA256SUMS | sha256 `783584e8…`, 4 of 4 OK; guide `a8f9c64d…` (585 lines), paste `2ef9b23c…`, trial patch `bf402068…` |
| F3c-b2t | SHA256SUMS `485655c8…` all OK; guide `1192d559…` (372 lines), paste `51e4a0d4…`, trial patch `18aceeaa…` |
| Base | main `79e8bcf` (F3c-b1 merged, QA docs on top) is the current origin/main |
| Trial trees | F3c-b2 patch on `79e8bcf` gives tree `ef0ff09d`; F3c-b2t patch on that gives tree `18217b5f`. Both equal EA's |
| Guide code = trial | QA applied the F3c-b2 guide's diff block plus the kit test to `79e8bcf`: tree `ef0ff09d`. Then the F3c-b2t guide's code block: tree `18217b5f`. The guides reproduce the trials exactly |
| Files tables | every blob in both tables equals the trial blob; `tools/art-bake/body.ts` stays `4977e22c`; F3c-b2t `build.ts` is r2's `954e9090` byte for byte |
| Counted lines | F3c-b2 395 of 400 (147 the shipped test); F3c-b2t 225 (limit 237) |
| Green | `ℹ tests 1353`, `ℹ pass 1353`, `ℹ fail 0`, check:floor OK (1353), check:diff findings 0, exit 0 |
| U4 gate | `sky band off for gate run`, `U4 gate: 0 px off by more than 2, worst 2` |
| tsc / lint | tools tsc: exactly the three known lines; root tsc 0; eslint `--max-warnings 0` clean |
| Plants | F3c-b2 r3 25/25; F3c-b1 35/35 |
| Kit smoke (r3 kit) | 18 ok at 390 and 360, `SMOKE PASS`. GL vs JS reference: 0 px off by more than 2 at s 2 and s 1 at both widths (worst 0–1). Read-back over a 4 s pan: +0. No-WebGL2 and lost-context fallbacks said once; graded again after restore. HUD: 0 px differ outside the board with the look on and off |
| 25 smokes | 25 of 25 `SMOKE PASS` on the trial tip (390 and 360) |
| Fences | no `getImageData`, `putImageData`, `readPixels`, `willReadFrequently`, clock, timer or randomness in `sun-gl.ts`, `sun.ts` or `raf-driver.ts`; no new rAF (one clock); nothing in `src/core` or `src/sim`; the sheet-alpha reads use their own scratch canvas, never the art canvas |

## QA trial rows (headless desktop, SwiftShader GL, proxy only, 390x844 dpr 3)
23 of 24 rows PASS, all ≤ 3.5 MB, no context loss, GL vs reference 0 px off on every look-on set.
| Set | still p95 | pan p95 | zoom p95 | floor p95 |
|---|---|---|---|---|
| plain | 3.6 | 3.5 | 3.2 | 3.0 |
| `?cap=60` | 3.8 | 3.9 | 2.9 | 3.0 |
| `?cell=48` | 4.1 | 3.8 | 6.2 | **9.7 FAIL** |
| `?cell=48&kx=3` | 4.2 | 3.8 | 3.3 | 3.0 |
| `?look=off` | 1.0 | 1.0 | 0.9 | 1.0 |

The one failure is the 48 px floor pan, which the CEO's "fix later" ruling covers. EA saw 2 failures; the second 48 px row passed for QA. GL setup: 3.5–4.7 ms at boot, plus 3.4–4.0 ms in one frame (no parallel compile in headless). That is Open CEO question 1. In every row the composite (GL canvas drawn back onto the art view) is most of the look's cost: 2.0–6.9 ms.

## EA's open points
1. **Law-test list entry (Ruling 10):** correct. It adds exactly `runtime/canvas/sun-gl.ts`, which does touch the canvas (context and events).
2. **GL to art to board (Ruling 3):** accepted for this step, because it keeps the HUD at art resolution as UX ruled. It is also the main phone risk (see below).
3. **Constants written into the shader source from sun.ts's named constants (Ruling 5):** accepted. There is one source of truth, and the GL-vs-reference checks at s 1 and s 2 hold it. Note: EA's message called them "fixed copies"; the guide is right that they are written in when the module loads. QA accepted the drift. Not blocking, no edit required.
4. **`JSON.stringify` in the skip signature:** accepted. The look-off rows, which pay that cost and nothing else of the look, hold at 1.0 ms p95.

## Risk for the phone run (not blocking)
On the phones the art view is small. At s 2 and dpr 3 it is 131x222 art px; at 390 CSS px it is 196x333. Chrome has kept small 2D canvases (below about 256x256 px) on the CPU in the past. If a phone does that with the art canvas, drawing the GL canvas back onto it is a GPU read-back hidden inside the composite. The trial page's composite column will show this. The guide's carry already names the fix: draw the GL canvas straight to the board and the HUD after it at board scale (a UX ruling), or keep the art view as a texture. If a phone fails, read the composite column first.

## Phone run (unchanged gates)
Rows on the F3c-b2t r3 builder head after the CEO's typed publish OK: plain, `?cap=60`, `?cell=48` and `?look=off` on the Red Magic and the S21. The gates are frame p95 ≤ 8.3 ms, dropped ≤ 1% (read the @60Hz column), look ≤ 8 MB, no context loss, ≥ 600 frames. The foot must say `0 px off by more than 2` on each phone; anything else goes to EA before any merge. The look eye check needs a real art map (the squares map can't answer it).
