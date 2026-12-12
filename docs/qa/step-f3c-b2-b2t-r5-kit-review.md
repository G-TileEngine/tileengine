# QA review: F3c-b2 r5 and F3c-b2t r5 kits (GPU look: setup, one look per page, V1, N1), batch

QA & Build Guard, 2026-12-12 (London). One review of both kits before CoS pushes them, by the same method as the r4 kit review (`step-f3c-b2-b2t-r4-kit-review.md`). Nothing in the share folder was edited; nothing was committed, pushed, merged or published.

## Verdict
**F3c-b2 r5: FAIL (kit only, one rework item R1). F3c-b2t r5: PASS with notes, OK TO SEND once F3c-b2 r5 is OK TO SEND** (it stacks on it, as its PUSH-LIST says).
The product code, the guide's diff and the trees are clean. Every fix (a) to (d) is in the code, and green, plants, the 25 smokes and the trial rows reproduce EA's numbers. The one failure is in the kit's own smoke: **check 1 ("held frames reuse it") failed in 6 of 6 QA runs** of `smoke.mjs`, at one width or both. The cause is a timing-sensitive threshold in the check, not the driver (see R1). The builder runs this smoke and must cite its shots, so as shipped it would very likely stop the builder on a false FAIL.
The rework is one kit file (`smoke.mjs`), plus the sums and paste line that quote it. No guide or code change is needed. This is the one rework round.
This review judges the kits and the headless proxy only. Whether r5 fixes the phone setup FAILs is **not known until the phone rows**; nothing below is a phone result.

## What QA checked itself (all rerun by QA; EA's greens not counted)
| Check | Result |
|---|---|
| Share root SHA256SUMS | sha256 `8fd759029f2a…`, 268 lines, every file OK |
| Modes | all 269 files 444, all 57 folders 755 |
| b2t SHA256SUMS | sha256 `d0c3f8c43f6c…`, all OK |
| Kit folder SHA256SUMS | sha256 `ee82fa60fdc4…`, 4 of 4 OK (handback-paths.py, plants-f3c-b2.py, smoke.mjs, tests/runtime/render/sun-driver.test.ts); the test is byte for byte the trial tree's copy (`3ae91679…`) |
| Docs | F3c-b2 guide `cdf8d0421a89…` (628 lines), paste `0c466d87…`; F3c-b2t guide `4c6a2043f990…` (441 lines), paste `85fe6cfe…`; all equal EA's handoff |
| Paste lines | every sha quoted in both pastes resolves: guide, kit sums and kit test to the share files; trial commit and trees to QA's own rebuilt trees. Line counts quoted (628, 441) match. Floor 1352, cap 400 (396 in the trial), base 80f42cbe, branch and handback paths match the guides. `GH_BUILDER_TOKEN` is a placeholder only |
| Box paths | "/workspace", "/tmp", "/home" searched in guides, pastes, PUSH-LISTs and VERIFYs: only the text `tools/maker/home.ts` (matches "/home") and the search pattern inside handback-paths.py. **No box path** |
| Base | origin/main is `80f42cbe`; nothing outside docs and handoff changed since r4's base |
| Trial trees | `f3c-b2-trial.patch` with `git am` on 80f42cbe: tree **`e08d7b21`**; then `f3c-b2t-trial.patch`: tree **`8c75eb95`**, whose parent tree is `e08d7b21` (stacking right) |
| Guide code = trial | the F3c-b2 guide's diff block plus the kit test applied to 80f42cbe: tree `e08d7b21`; then the F3c-b2t guide's diff block: tree `8c75eb95`. Both exact |
| Files tables | all 11 blobs equal the tables (sun-gl.ts `e09c0560`, raf-driver.ts `2cc49e63`, canvas2d.ts `75645cfa`, sun.ts `1afc4f69`, render/index.ts `db7f5437`, page.ts `e59bd44e`, FLOOR `cdd1bbd7`, canvas2d.test.ts `98318490`, sun-driver.test.ts `886fe694`, f3c-b-trial build.ts `954e9090`, trial.ts `767157d6`) |
| Scope | `git diff 80f42cbe` touches only the Files lists: nothing in src/core, src/sim, src/project, src/rules, tools/maker, tools/art-bake, tools/export, tools/f3c-trial, data, fixtures, docs or handoff. **body.ts `4977e22c` unchanged** |
| Counted lines | numstat matches the Files tables and EA's tsv line for line (canvas2d +2, sun-gl +140, raf-driver +72 −6, render/index +1 −1, sun.ts +6 −2, FLOOR +1 −1, canvas2d.test +1 −1, sun-driver.test +156, page.ts +3 −3): b2 396 counted, limit 400; b2t 284 (31+253) |
| Green (QA) | b2 tree and b2t tree: `ℹ tests 1352`, `pass 1352`, `fail 0`, check:floor OK (1352), check:diff findings 0, check:state OK, check:law OK, `green exit 0`. Base 1346/1346 (+6, FLOOR 1352 right). `U4 gate: 0 px off by more than 2, worst 2` |
| tsc | tools tsc: exactly the three known lines (effect-designer/page.ts(101,28); maker/home.ts(194,221) and (194,266)) |
| Plants | F3c-b2 **43/43** caught (V1, N1, N2, S1 to S8 included); F3c-b1 **35/35**; run in a separate worktree with the kit folder copied in, as CoS's push would |
| Handback-paths script | clean sample `0 hits`; a sample naming two box paths `4 hits` |
| Kit smoke | **SMOKE FAIL in 6 of 6 runs** (22 or 23 ok of 24; the only FAIL each time is check 1, see R1). Every other check passes every run: 5 (GL equals the JS reference) 0 px off by more than 2 at s 2 and s 1 at both widths; 8, 9 at 390; 10, 11, 12 at both widths |
| 25 smokes | b2 tree **25/25 SMOKE PASS**, base **25/25**, run one tree after the other (not in parallel, which flaked s6b in r4) |
| s10b repeat | solo, alternating b2 and base, 4 runs each: **8 of 8 SMOKE PASS** (ok=8 each). EA's single 390 fail does not reproduce here; QA reads it as a flake |
| Trial page build | 145 files; 143 byte-identical to EA's staged `pages-f3c-b/`, the other two (`build.json`, `trial.json`) differ only in the commit stamp (QA's am commit) |

## The fixes, read in the code
**(a) One look per page.** `sun-gl.ts` keeps `looks = new WeakMap`, keyed by the realm's `OffscreenCanvas` (else its `document`); `sunGl(key, make, warn)` returns the existing look and only swaps in the new warn. Play-stage's `startMatch` makes a new driver each Test open in the same page, and Back to maker disposes it, so the second open reuses the look. QA trial rows: **Test open 2 makes 0 GL setup calls in 6 of 6 sets** (182 graded of 182 drawn; look=off draws 181 ungraded, as it should); kit smoke check 12: contexts 1→1, shaders 2→2, links 1→1, texStorage2D 4→4 at both widths. Plant S5 catches the per-open look. Side effect, by design: the fallback notice is now said once per page, not once per driver.
**(b) Setup only in frames that draw nothing, bounded waits (N3).** The driver calls `look.ready(...)` from its no-draw branch only, and only while `look.wait` is true; `drawSun` calls `ready` only once `wait` is false, so it never runs a stage. Test's first frame always draws, so setup can't start there. A frame where the art is still building doesn't count as idle either. The link and warm-up each set a fence; "wait" and "settle" poll `getSyncParameter` once a frame (never `clientWaitSync`) and give up at `linkWaitFrames` = 30, so every wait is bounded. The last stage bumps `rev` once for one graded draw. Kit smoke check 10: stages ran in frames 4 to 28 and the drawn frames during setup were 1, 2, 6, 8, 16 (none shared). Plants S1, S2, S4, S7 and S8 catch the regressions.
**(c) V1.** Two things went: the r4 trial page's pre-row floor frame (`cam.s = range.lo; d.touch(); wait 1 s`, which in r4 ran on every set, though its comment said only ?cell and ?kx), and the driver's r4 `AGAIN` redraw on setup frames. The V1 plant covers the driver side ("every setup frame redraws the board"); the trial-page side is covered only by the trial.ts change. With the floor frame gone, the ?cell=48 and ?kx sets now walk past the project's own floor during the rows. So their GPU allocs are printed but not gated (`grew === 0 || PAST`): QA's `?cell=48` zoom row shows **GPU allocs 2** (scale steps p95 8.3 ms, max 16.6 ms). That is fine for the proxy, but phone readers must not count it as a zoom regression.
**(d) N1.** `drawSun` presents the art at `max(view, look.cap)`, so once the GL capacity exists the art canvas stays at that size and a zoom step resizes nothing. Kit smoke check 11: 2D canvas resizes 0 over the 9-step walk at both widths; plant N1. Note: with the look off or dead (`cap` 0), the art canvas still follows the view, so a `?look=off` zoom row still pays the resize. That is fine as a baseline, but it is not like-for-like with look-on.
**(e) Red Magic clock-down:** no code change, as claimed.
**Restore:** `webglcontextrestored` now resets the stages without waking the driver; setup re-runs in idle frames. Kit smoke check 9: passes 13→13 while lost, 30 after `restoreContext`, said once.

## QA trial rows (headless desktop, SwiftShader GL, proxy only)
QA's own build of the b2t tree, `trial-run.mjs`, six sets one after another. **22 of 24 rows PASS**, every row at least 600 frames, no context loss, GL vs the JS reference **0 px off by more than 2 in 5 of 5** (look=off prints n/a), Test open 2 PASS 6 of 6.
| Set | context stage frame | worst other setup frame | first graded frame | still / pan / zoom (steps / other) / floor p95 | Open 2 |
|---|---|---|---|---|---|
| plain 390x844 dpr 3 | 4.9 | 2.1 | 5.8 | 3.6 / 3.6 / 3.0 (3.2 / 3.0) / 3.0 | 0 setup |
| `?cap=60` | 4.8 | 2.1 | 6.3 | 3.6 / 3.5 / 2.7 (2.9 / 2.7) / 2.7 | 0 setup |
| `?cell=48` | 4.8 | 1.4 | 4.7 | 3.5 / 3.4 / 5.4 (8.3 / 5.2) / **8.9 FAIL** | 0 setup |
| `?look=off` | none | none | n/a | 0.9 / 0.9 / 0.8 (0.9 / 0.8) / 0.9 | 0 setup |
| `?cell=48&kx=3`, 1170x2160 dpr 1 | 5.0 | 3.1 | **11.4 (trial says FAIL)** | 5.2 / 5.1 / 5.9 (6.1 / 5.9) / **8.8 FAIL** | 0 setup |
| plain 360x800 | 4.4 | 1.4 | 4.3 | 3.2 / 3.1 / 2.4 (2.5 / 2.4) / 2.8 | 0 setup |
The two row FAILs are the 48 px floor pans that the CEO's "fix later" ruling covers. Worst setup frame outside the context: 1.4 to 3.1 ms; context 4.4 to 5.0 ms (EA: 1.6 to 4.0 and 4.4 to 6.7). The kit smoke's PROXY lines agree: worst non-context 1.3 to 2.0 ms, first graded 4.6 to 7.2 ms. "settle" took one or two frames, never over 0.5 ms. In the kx=3 set the look's composite alone is 3.9 to 6.2 ms p95 in software (plain set 2.1 to 2.5), which explains the 11.4 ms first graded frame.

## The phone gate
QA's gate (agreed with CoS): setup frames over 8 ms only in the context stage, none after Test's warm stage, and no V1 blip. **EA's proposed gate is sound and at least as strict**: every non-context setup frame ≤ 8 ms covers "none after warm" (settle included), and also holds vs, fs, link, wait, check and alloc. **QA accepts it, with three tightenings:**
1. **First graded frame ≤ 8 ms is the right bar on phones.** The 11 ms headless kx=3 case is the software composite (4 to 6 ms p95 here). Phones measured 0.2 to 1.1 ms of composite, so a phone first graded frame over 8 ms would be a real hitch, not an artefact. Keep the bar; don't relax it to the headless number.
2. **"No V1 frame in an S21 cell=48 recording" should be recorded through the maker's real Test open** (and a second open after Back to maker), not only the trial page, because the trial page no longer has the frame that carried V1.
3. **"The Red Magic zoom-step p95 sits with the other frames" needs a number.** QA proposes: scale-step p95 ≤ 8.3 ms and within 1 ms of the other frames' p95 in the same row, read in the plain and `?cap=60` sets only. The ?cell/?kx sets may grow the GPU capacity there and are not gated on allocs.
The context stage "reported, not gated" rests on CoS's choice A (11 Dec), which is a CoS decision, not a CEO ruling. On r4's phones it was 10 to 63 ms. If the CEO hasn't seen that number, it belongs in front of him with the phone rows.

## Rework (one round)
**R1 (F3c-b2 kit, `smoke.mjs` check 1).** Check 1 requires that at least 3 of 5 forced redraws (touch, 50 ms apart) reuse the graded image. The demo board's idle animations step about 13 times a second (QA: 26 graded draws in 2 s with no touch), so whether a forced redraw lands on an animation step is a matter of timing. QA's results:
- **6 of 6 runs `SMOKE FAIL`.** Check 1 gave 2 reuses at 390 in 3 runs and at 360 in 4 runs; the passing widths gave 3 to 5. EA's VERIFY copy shows 4 and 5, so EA's box passes the same check by a margin of one to two.
- **Not a driver regression.** A per-touch probe on the r5 tree and on r4's code (#151's head) under the same page gave **the identical pattern** (reuse or regrade per touch, frame for frame, 4 page opens each). Spaced probes reused 3 to 5 of 5 on both. The reuse logic (signature, `art.busy`) is unchanged from r4, and the kit unit test covers exact reuse.
- **Repro:** on QA's box, with the kit folder copied into a worktree of the trial tree: `PLAYWRIGHT_CORE=<playwright-core> CHROME=<chrome> node handoff/steps/tests/step-f3c-b2/smoke.mjs . <port>`. Expect `FAIL 1 look on the GPU, held frames reuse it @360` (or @390): `then 2 after 5 forced redraws (at least 3 must reuse it …)`, `SMOKE FAIL`, exit 1.
- **Exact ask to EA:** make check 1 independent of animation timing. Two options, either is fine: count reuse only over forced redraws whose frame had no idle step due (reuses must equal those touches), or hold the play clock still across the 5 touches and require 5 of 5. Then re-sum the kit folder, the root SHA256SUMS and the F3c-b2 paste's kit-sums sha, and re-quote the expected smoke output in the guide (line 534 area) if it changes. No code, guide ruling or tree change.

## Notes (not blocking)
- **N5 (fences):** the two fences per setup are never `deleteSync`'d. And the r4 N3 half on textures still stands: `alloc` makes new textures on grow without deleting the old ones. Both are bounded: one per setup or restore, and one per new capacity maximum.
- **N6 (said once per page):** with one look per realm, the fallback notice is said once per page, not per Test open. That is fine; the guide's wording "said once" still holds.
- **N7 (N1 scope):** the N1 fix holds only while the look is live; with the look off or dead the art canvas still resizes on zoom steps (see (d)). Phone readers comparing look-on and look-off zoom rows should know this.

## Old carries
- **slice.json.js box path:** still present in the staged pages build (`fixtures/demo.tileproj/catalogue/slice.json.js` quotes catalogue sources under a "/workspace" path). It comes from main's catalogue text, not this step. Carry stands.
- **"VIEW_B 14 B" label:** check 1's detail still prints `VIEW_B 14 B per art px`, but the code's `VIEW_B` is now 1 (mask) and the art canvas is counted separately (`ART_B` 4, `CAP_B` 9). Stale label; it can be fixed in the R1 edit.
- **Checks 8 and 9 at 390 only:** still `if (width !== 390) continue;`, by design. The VERIFY's 24 ok counts it right.
- Known carries as EA lists them stand: restart reloads the page and pays the context again; a scene that redraws every frame keeps the plain picture until the board idles; #151 and #152 superseded; the r5 pages build unpublished. Publishing it needs the CEO's typed OK in QA's chat, naming the commit.

## Law check (by reading the diff)
- **One clock:** no new `requestAnimationFrame`, timer, `Date`, `performance` or read-back in `src` added lines. Fences are polled, never waited on.
- **UNIT and TILE the only pipes:** nothing in src/core, sim, project, rules; the look keys on view, tile size and draw list.
- **No copied chess trees, own entry/pack:** none added; the trial page stays its own entry under tools/f3c-b-trial.
- **No scope creep:** Files lists only; body.ts unchanged; nothing in tools/maker.
- **Mobile touch and performance:** setup moved out of drawing frames, one look per page, zoom resizes nothing; proxy rows above. Phone rows still pending.
