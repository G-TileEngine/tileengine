# QA review: F3c-b2 r6, F3c-b2s and F3c-b2t r6 kits (GPU look: fenced setup, grow-only, Ruling 6, V2 seat), batch

QA & Build Guard, 2026-12-12 (London). One review of all three stacked kits before CoS pushes them, by the same method as the r5 kit review (`step-f3c-b2-b2t-r5-kit-review.md`). Nothing in the share folder was edited. Nothing was committed, pushed, merged or published. EA's `verify-*.sh` scripts were not run, and EA's greens are not counted: every number below is QA's own rerun.

## Verdict
**F3c-b2 r6 (A): PASS, OK TO SEND. F3c-b2s (B, on A): PASS with notes, OK TO SEND. F3c-b2t r6 (on B): PASS with notes, OK TO SEND** once A and B are sent (it stacks on them, as its PUSH-LIST says).
**No rework items.** The one-rework-round budget is not used.
A is r5's code unchanged, re-cut on main `bfa775e9`, and its smoke fix (check 1's text, checks 8 and 9 at both widths) is in. B's five fixes are in the code. Green, plants, the kit smokes, the 25 smokes and QA's own headless rows reproduce EA's numbers. QA's own plant for V2 is caught.
This review judges the kits and the headless proxy only. Whether r6 clears the phone FAILs from the r5 phone tables (`step-f3c-b2-r5-phone-tables.md`) is **not known until the phone rows**. Nothing below is a phone result. The throttled headless first graded frame still fails (N4), so the phones remain the real test.
All three guides (line 3) and all three pastes say they supersede PR #153 and PR #154.

## What QA checked itself (all rerun by QA; EA's greens not counted)
| Check | A: F3c-b2 r6 | B: F3c-b2s | F3c-b2t r6 |
|---|---|---|---|
| Share sums (root `SHA256SUMS`, 328 lines; kit sums) | all OK; kit `89b3e6b4` | all OK; kit `cc097708` | all OK; `a0916bf7` |
| Trial commit / tree from the patch and from the guide's diff (both on `bfa775e9` or the kit below) | `cd82b5fa` / `7b64ad5f`, both ways | `da5468a9` / `2460aaa4`, both ways | `e0132c9b` / `65852bc5`, both ways |
| Guide / paste sha | `bcd26e56` / `abe7e76d` | `a6ee6624` / `d1cc406a` | `11af88a8` / `12598527` |
| Counted lines (400 cap; b2t's own limit 327) | 396 (numstat equals r5's) | 225 | 315 |
| Same code as r5 | no `src/`, `tests/` or `tools/` diff against r5 `01efeb36`; blobs equal r5's (`sun-gl.ts`, `raf-driver.ts` and the rest) | n/a | trial builds on B; page tree equals EA's held `pages-f3c-b/` except `build.json` and `trial.json` (commit stamp only) |
| `npm run green` | 1352 / 1352, floor 1352, `check:diff` 0, exit 0 | 1355 / 1355, floor 1355, `check:diff` 0, exit 0 | 1355 / 1355, floor 1355, `check:diff` 0, exit 0 |
| Plants | b2 43 / 43; b1 35 / 35 | b2s 30 / 30; b1 without M5 34 / 34; F3c-a 38 / 38 | V2: QA's own plant caught 1 / 1 (below) |
| Kit smoke | `step-f3c-b2/smoke.mjs` 26 ok, SMOKE PASS | `step-f3c-b2s/smoke.mjs` 30 ok, SMOKE PASS | n/a (the page is the test) |
| 25 smokes (s0 to s11c1), solo, on B's tree | (A = r5 code; covered by B, which builds on it) | 25 / 25 SMOKE PASS (s6b 16 ok solo) | n/a |
| Headless trial rows (7 sets plus 2 QA probes) | n/a | n/a | 28 / 28 rows PASS; see the table below |
| Kit files' own paths and modes | dirs 755 (all 68), files 444 | same | same |
| Box paths in guides, pastes, PUSH-LISTs, VERIFYs | none (a search for `/home`, `/tmp` and `/workspace` finds only `tools/maker/home.ts`) | none | none |
| Paste lines | Rulings 1–22, floor +6 (1352), 570 lines; quoted sums match | Rulings 1–8, floor +3 (1355), 506 lines, kit sums `cc097708` | 512 lines, base `2460aaa4`, limit 327 |
| A's kit diff against main's r5b kit | header r6; check 1's detail without `k1`; the `if (width !== 390) continue;` line removed (checks 8 and 9 at both widths). Plants, handback paths and test equal main's. | | |

## The fixes, read in the code (B unless stated)
1. **One fenced GPU piece per frame (size, then art, then mask).** In: `src/runtime/canvas/sun-gl.ts` L116–122 (stages `size`, `art`, `mask`, `upload`, `warm`, `back`, `settle`), each behind `fenced()`, with `gate()` waiting on the last fence or `linkWaitFrames`. **Correction to the summary wording:** "first upload, warm draw and first copy back only in undrawn frames" is true for undrawn frames *and* for frames that reuse the last picture, under Ruling 6 (`raf-driver.ts` L93–95). The guide's Ruling 6 says so. The summary line does not.
2. **Art canvas and mask buffer grow only, in undrawn frames.** In: `raf-driver.ts` L115–122 `grow()`, called from `prep()` L128–131 (undrawn) and L171 (a view past them skips that frame's draw: the last picture stays one frame). B's look-off unit test (forced redraws through s 1, 3, 2 never resize the art canvas) passes in QA's green.
3. **cell=48 capacity sized once, grows at most once, bounded, outside drawn frames.** In: `sun-gl.ts` L127–136 (`ready` resets to `REGROW_AT` and grows straight to `growPx`), L139–143 (`fits` records `want`). **QA headless `?cell=48`: 2 GPU allocations, both in the zoom row, 0 in a frame that drew anew** (the row passes only if `drawnAllocs === 0`, `tools/f3c-b-trial/trial.ts` L180). `?cell=48&kx=3`: 0 allocations (the capacity sized at construction already covered it). Look memory 4.2 MB, under 8. See N3 for what a regrow looks like.
4. **Open 2 at Test's zoom with the page's art.** In: `trial.ts` L227–250 (`again`, L237 `cam.s = seatS`, loads through `host.__load`). **EA's explanation fits the r5 code:** r5's `again()` made the second driver with the camera left at the floor row's scale and no loader, so every frame graded at the floor's art size. QA headless open 2: 0 GL setup calls, frame p95 2.4–3.9 ms, PASS in all 7 sets. Wording: "Test's seat" here is **the trial's seat** (`kitS`, s 7 at 390, s 6 at 360/372), not the page's own fitted seat (s 12 at 390).
5. **V2: the seat inside the rAF wrapper before the first frame.** In: `trial.ts` L144 (seat before `cb(t)`), L158 (`firstS`), L273 (the first-frame line). `page.ts` changes one line, adding `__load` to its dev-only line (L105). QA's scale log (QA's own init script reads `__cam.s` on every drawn frame) shows `s 12` at draw 0, then `s 7` from draw 1, in every set. **QA plant:** seat only once a frame has drawn (`(host.__driver?.stats.draws ?? 0) > 0` added to the seat line in a copy of the built `trial.js`). The line says `first drawn frame at s 12, the trial's seat s 7 … FAIL`. Caught 1 / 1. (Moving the seat line just after `cb(t)` is *not* a V2 fault: the first callback after the camera exists draws nothing yet, and the line rightly stays PASS.) See N1 for what the check does not cover.

## Ruling 6 (a frame that reuses the last picture may run one setup stage): QA judgement
**Safe for the gate as written. It does not reopen V1, and no stage lands in a graded frame. It is a partial fix for the FX-lights starvation, and the carry is recorded.**
- **No stage in a graded frame.** `quiet()` (`raf-driver.ts` L133–136) runs only when the frame's signature equals the last graded one (`same`, L93). That frame does no art redraw, upload or GL pass, only the blit.
- **No V1.** `quiet()` runs only once the art canvas already holds the floor's view (`artC.width > v.artW && artC.height > v.artH`). It never resizes the shown art canvas or changes the view.
- **Cost against ≤ 8 ms.** A reused frame's stage costs the blit (p95 0.1–0.2 ms headless; 0.6 ms throttled ×4) plus the stage. QA's headless worst stage frame is 5.9 ms (`?cell=48&kx=3`, `size`), and 5.3 ms throttled ×4, so a reused frame stays under the 8 ms other-setup gate on the proxy. On phones, the setup rows decide it. The trial tags reused-frame stages the same as undrawn ones, so they are in the "worst other setup frame" figure.
- **Partial fix (N2).** In a page that redraws every frame (Test with FX lights live) and whose seat is above its pinch floor, the art canvas is never sized to the floor's view: `grow()` runs only in undrawn frames or in a draw-skipping frame past the floor. So `quiet()` never qualifies and setup starves, as in r5. QA probe (a throwaway unit test in a scratch copy, deleted after): a page redrawing every frame with `sunFloorS` below the seat ends with `passes 0`, textures 0; with the default floor, `passes 1`. Effect: the look simply never turns on in that Test (the plain picture, no frame-time cost). This is not a hitch.
- **Carry recorded:** B's guide, "Not in this step" (L398): "Test redraws every frame while FX lights are live … Owner: the FX/lighting slice; one key compare would fix it." Ruling 6 itself is listed for CoS in the guide's for-CoS list (L404 (2)).

## QA trial rows (headless desktop, SwiftShader GL, proxy only; QA's own runner and build of F3c-b2t r6)
All rows have ≥ 600 frames, no page error and no context loss. "Setup" is the worst other setup frame; the context frame is reported, not gated.
| Set | Seat (first drawn) | Context frame | Worst other setup | First graded | Rows | Zoom: steps / other graded / reused p95 | GPU allocs (drawn) | GL vs JS | Open 2 |
|---|---|---|---|---|---|---|---|---|---|
| plain 390 × 844 dpr 3 | s 7 (s 7) PASS | 6.4 | 3.7 PASS | 7.7 PASS | 4 / 4 | 2.6 / 2.6 / 2.3 | 0 (0) | 0 px off by > 2 | PASS, 0 setup |
| `?cap=60` | s 7 PASS | 4.0 | 1.6 PASS | 4.7 PASS | 4 / 4 | 3.0 / 2.7 / 2.6 | 0 (0) | 0 | PASS |
| `?cell=48` | s 7 PASS | 5.6 | 2.4 PASS | 5.6 PASS | 4 / 4 | 5.4 / 6.1 / 4.4 | 2 (0) | 0 | PASS |
| `?look=off` | s 7 PASS | n/a | n/a | n/a | 4 / 4 | 0.7 / n/a / 0.7 | 0 | n/a | PASS |
| `?cell=48&kx=3` 1170 × 2160 dpr 1 | s 7 PASS | 4.3 | 5.9 PASS | 6.0 PASS | 4 / 4 | 5.0 / 6.4 / 4.3 | 0 (0) | 0 (worst 1) | PASS |
| plain 360 × 780 | s 6 PASS | 3.9 | 2.7 PASS | 6.4 PASS | 4 / 4 | 3.1 / 5.0 / 2.7 | 0 (0) | 0 | PASS |
| plain 372 × 681, CPU throttled ×4 (QA set) | s 6 PASS | 11.3 | 5.3 PASS | **14.6 FAIL** | 4 / 4 (4 ms target missed) | 6.9 / 5.8 / 5.5 | 0 (0) | 0 (worst 1) | PASS (max 48.9) |
| QA probe: plain, one window `resize` at 6 s | s 7 PASS | 4.5 | 2.5 PASS | 6.0 PASS | 4 / 4 | 2.6 / 2.9 / 2.7 | 0 (0) | 0 | PASS |

## The phone gate (guides against the r5 gate)
B's checklist (guide L381) matches the r5 gate: every row PASS on both phones, plain and capped (p95 ≤ 8.3 ms, dropped ≤ 1%, look ≤ 8 MB, no context loss, ≥ 600 frames). The context frame is reported, not gated. Every other setup frame ≤ 8 ms, first graded ≤ 8 ms, open 2 with 0 GL setup calls, no V1 or V2 (the first-frame line PASS, and no frame at another zoom in the recording). The zoom row's scale steps p95 ≤ 8.3 ms. The CEO's 4 ms target is printed and recorded.
**One intended wording change:** "within 1 ms of its **other graded** frames" where r5 said "other frames". This follows QA's r5 item 2 (r5's "other frames" mixed reused frames into the comparison), and the b2t guide's item 13 (L36) explains it. It is stricter, not looser, since reused frames are cheaper. CoS should read it that way when grading.
**Still read by hand:** the trial's row PASS (`trial.ts` L180) does not apply the zoom-step criterion (p95 ≤ 8.3 and within 1 ms) or the 4 ms target. QA and CoS read those from the `scale steps … other graded …` columns, as for r5. With the look off, "other graded" is n/a, so the zoom-step gate there is p95 ≤ 8.3 alone.

## Rework (one round)
None.

## Notes (not blocking)
- **N1 (F3c-b2t). A window resize after the first frame reseats Test at the page's own fitted scale, and the table does not notice.** `tools/play-stage/page.ts` L82 `onResize` sets `seated = false`. The trial's V2 check looks only at the first drawn frame (`trial.ts` L158, L273), and the header keeps printing the trial's seat. **Repro:** QA's runner fired one `resize` at 6 s in a plain 390 run. The scale log went `s 12 (draw 0) → s 7 (draw 1) → resize at 6003 ms → s 12 from draw 315` and stayed at s 12 until the zoom row set its own scale (draw 1293). The header still said `s 7`, and every row, the first-frame line and open 2 printed PASS. So the still and pan rows were measured at the page's fitted scale. **Guard for the phone runs:** hold the phone in portrait, do not rotate it, use split screen or open the keyboard during a set. The recording's "no frame at another zoom" gate catches it. **For EA (next touch of the page, not this round):** check `__cam.s` against the row's expected scale on every drawn frame, or reseat after a resize.
- **N2 (F3c-b2s). Ruling 6 is a partial fix** (above): Test with FX lights live and a seat above the pinch floor never sets up the look. The picture stays plain, with no frame-time cost. For example, on the S21, seat 9 and floor 8 give art canvas 128 ≤ floor view 135. The carry names the real fix (one key compare in `lighting.plan`, FX/lighting slice). **Ask:** add a clause to that carry line (L398) saying the look may never turn on in such a Test until the fix lands. That edit can ride with the merge or the next touch.
- **N3 (F3c-b2s). A regrow shows the plain picture in drawn frames until the new capacity's stages finish** (`fits()` false → plain, `sun-gl.ts` L139–143). Past the pinch floor (`?cell`, `?kx` only), the zoom walk goes graded → plain → graded for a few frames. This is expected by design, not a hitch, but it will show in the CEO's `?cell=48` recording.
- **N4. The throttled headless first graded frame is still over 8 ms:** 14.6 ms at 372 × 681 dpr 3, CPU ×4 (EA's figure was 14.5). That is the proxy for a slower phone, so the phones remain the real test for "first graded ≤ 8 ms". EA's seven-set table shows 7 / 7 first graded PASS because none of EA's sets is throttled.
- **N5. Doc drifts (no code impact):**
  - b2t guide Ruling 4 (L25) still maps `texStorage2D → alloc`. The code tags `art` then `mask` (diff L156), and Ruling 12 (L35) has the r6 stage list.
  - b2t Ruling 5a (L27) still says GPU allocs "must be 0". Item 13 (L36) allows at most `REGROW_ALLOCS` (2) past the floor, none in a drawn frame.
  - b2t Ruling 9 (L32), the named-values list, omits `REGROW_ALLOCS`, though `trial.ts` defines and uses it.
  - B's `VERIFY.md` L14 expects `texStorage2D calls 1 (make() only)`. B's `fences.txt` and the guide (L440) say 2, which matches the code.
- **N6. B's 25 smokes under load:** EA reported 24 / 25 under load on both sides, with solo s6b at trial 4 / 4 and base 3 / 4. QA's solo run on B's tree: 25 / 25 SMOKE PASS, s6b included. No load flake was seen in QA's run, so the under-load 24 / 25 is not a code signal.

## Old carries
Unchanged from the r5 review, plus B's new carry (the FX lights redraw every frame, owner FX/lighting slice). The Red Magic zoom gap with the look off (r5 phone tables) is not something this step claims to fix. It stays a separate EA item.

## Law check (by reading the diffs)
- **One clock / rAF:** no `requestAnimationFrame`, timer, `Date`, `performance`, random, read-back or `clientWaitSync` added in `src/`. The trial's rAF wrapper is in the trial tool only.
- **UNIT and TILE the only pipes:** `src/core` and `src/sim` are unchanged, and no `src` line imports `tools/`. Only B's 11 listed files changed.
- **No copied chess trees.** **Own entry and pack:** the trial page builds from its own `tools/f3c-b-trial/build.ts`, and the kits have their own folders.
- **No scope creep:** B is the five QA items plus Ruling 6 and the row fill (`sun.ts` `sunTop`, about L63–68, checked equal to the old per-px rule). b2t is page and table only, plus one `page.ts` line.
- **400-line cap:** 396, 225, 315 (b2t limit 327).
- **Mobile touch and performance:** canvas `touchAction: none` is unchanged. Performance is the phone gate above.
