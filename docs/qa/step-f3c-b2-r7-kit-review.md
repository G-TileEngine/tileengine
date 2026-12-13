# QA review: F3c-b2 r7 kits (F3c-b2s r7 and F3c-b2t r7 on F3c-b2 r6, unchanged): the GL pane shown under the board, batch

QA & Build Guard, 2026-12-13 (London). One review of EA's r7 share (the fix for the r6 phone FAILs F1 to F6 in `step-f3c-b2-r6-phone-tables.md` and addenda 1 and 2), by the same method as the r6 three-kit review (`step-f3c-b2-r6-kit-review.md`, sha256 `6611d513…`). QA read `QA-DESIGN-NOTE-r7.md` (sha256 `8fcda1f1…`) first. Nothing in the share folder was edited. Nothing was committed, pushed, merged or published. EA's `verify-*.sh` scripts were not run, and EA's own runs are not counted: every number below is QA's own rerun.

## Verdict
**F3c-b2 r6 (A): unchanged, PASS. #155 (`9d88aa4e`) stands; nothing to resend.**
**F3c-b2s r7 (B): FAIL, rework. Not OK TO SEND yet.** The code does what the design note says for F1, F3, F4 and F5, and every gate QA ran is green. But B's `page.ts` leaves the new clip box over the maker after "Back to maker" (R1, a user-visible regression from r6), and the phone checklist doesn't yet hold the on-screen check and the two loosened rules that EA's rulings 5, 7 and 8 rely on (R2). R3 asks EA to fix, or show to be headless-only, a 1 device px misplacement of the pane at some sub-art-px pans.
**F3c-b2t r7 (on B): PASS on its own code, HOLD.** Send it after B's rework lands. It stacks on B and edits the same `page.ts`, so its base tree and that file's blob move with R1.
**Rework items: R1, R2 and R3** (one round). Notes N1 to N7 don't block.
This review judges the kits and the headless proxy only. **Whether r7 clears F1 on the Red Magic WebView is not known until the phone rows.** Nothing below is a phone result.

## What QA checked itself
| Check | A: F3c-b2 r6 | B: F3c-b2s r7 | F3c-b2t r7 |
|---|---|---|---|
| Share sums (root `SHA256SUMS` `982b56c7…`; kit sums) | all OK | all OK; `b2s/SHA256SUMS` `b20b19ec…`, kit folder `216809e0…` | all OK; `b2t/SHA256SUMS` `8762c3e7…` |
| Patch on main `c6f45d7c` (git am, in order), tree | `f3c-b2-trial.patch` byte-equal to r6's (`f2c0d49b…`); tree `fbaae86a` as the guide says | tree `9bb2feb9` = EA's trial tree | tree `596f77a3` = EA's trial tree |
| Guide's code → same tree | n/a (unchanged) | the guide's diff (L58–472) plus the kit test applied on A gives `9bb2feb9` exactly | `build.ts`, `gate.ts` and `trial.ts` in the guide equal the files byte for byte |
| Files-table blobs | n/a | all 7 equal | all 6 equal |
| Same code as #155 | no diff outside `docs/` and `handback/` between `9d88aa4e` and A's tree | n/a | n/a |
| Counted lines (cap 400) | 396 (r6) | **374** (+287 −87) | **370** (+368 −2) |
| `npm run green` | (r6 review: 1352) | **1357 / 1357**, floor 1357, `check:diff` 0 (base `c6f45d7c`), check:state/law OK, U4 gate 0 px off (worst 2), exit 0 | **1359 / 1359**, floor 1359, `check:diff` 0, exit 0 |
| `tsc -p tools/tsconfig.json`; root tsc | | the three known lines only; root 0 | same |
| Plants | b2 43 / 43 and b1 35 / 35 on A's tree | **b2s 41 / 41**; b1 without M5 34 / 34; F3c-a 38 / 38; T3 21 / 21; T2 18 / 18; T 18 / 18 | V2: QA's own plants, below |
| Kit smoke (`step-f3c-b2s/smoke.mjs`) | | **32 ok, 0 FAIL, SMOKE PASS** (check 15: 64 / 64 in the hole, 0 off, copies 0, at both widths) | n/a |
| 25 smokes (s0 to s11c1), solo, on B's tree | | **25 / 25 SMOKE PASS**, 0 FAIL, each run once solo (`handback/` reset after each). None reads pixels after Back to maker, so none sees R1 | n/a |
| Trial page build (`node tools/f3c-b-trial/build.ts`) | | | exit 0, `trial.js` tag in `index.html` 1 |
| Headless table (EA's 9 sets plus 3 QA probes) | | | every set printed its table (0 NO TABLE in 13 runs); see below |
| Box paths in guides, pastes, PUSH-LISTs, VERIFYs, design note | none (a search for `/home`, `/tmp` and `/workspace` finds only `tools/maker/home.ts`) | none | none |
| Kit modes | dirs 755, files 444 | same | same |

## EA's claims, one by one
- **A unchanged; #155 stands.** True (above).
- **B re-cut, 374 counted, green 1357, replaces #156.** True. B's paste and guide name `step/step-f3c-b2s-r7-chatA` and say they supersede #156.
- **b2t re-cut, tree 596f77a3, 370 counted, green 1359, replaces #157.** True.
- **F1 (WebView copy).** True in the code. `sunGl(pane, …)` draws on the page's `#board-look` (`sun-gl.ts` L156–170: clear, `viewport(0, 0, w, h)`, draw). `sun-gl.ts` has 0 `drawImage`. The driver's only board `drawImage` (`raf-driver.ts` L134) draws the 2D art canvas, and only while the look isn't shown. A graded frame clears the board and draws only the HUD band, and only when its key changes (L141–151). A reused frame (`same`, L104) makes no upload and no GL pass. The style is written only when it changes (`put`, L83–87). **GL to 2D copies: 0 in all 13 QA runs and in the kit smoke.** `present p95` is n/a on every look-on row: Test has no HUD band, so the board is never redrawn once graded. Whether this removes the 8–10 ms on the Red Magic WebView is the phone rows' question.
- **F2 (seat race).** True in the trial. The rAF wrapper holds every page callback until the trial has seated Test (`trial.ts` L161–168). From the seat on, `cam.s` is an accessor that takes only the trial's own writes (L33–42). Pre-seat allocs (textures plus pane sizes) are counted from page open (L80, L123–130). QA's runs: first drawn frame at the seat in all 13 runs, including `RACE=1 ?cap=60`, `RACE=1 ?cap=60` throttled ×4, `?seatlate=3&cell=48&kx=3` and QA's resize at 6 s. GPU allocs before the seat were 0 everywhere. See "Do the plants catch F2" below.
- **F3 (size frame).** True. The pane is sized before `getContext` (`sun-gl.ts` L141–144), and stage `size` only polls unless there's a regrow (L120). QA's headless `size` frame: 0.5–0.8 ms unthrottled and 1.7–1.9 ms at CPU ×4. The r6 figure was 4.2–5.9 ms.
- **F4 (zoom gate one-sided).** True. `gate.ts` `stepOk` compares the printed tenths, steps − other ≤ 1 ms; steps below the other frames pass. The boundary tests pass (5.0 vs 4.0 passes, 5.4 vs 4.0 fails, 4.96 vs 4.0 passes).
- **F6 (dropped gate).** True. `dropOk` is `drop × 100 ≤ DROP_PCT × frames`; the tests check 6/600 passes, 7/600 fails, 0/0 and 1/99. The rows print raw counts (`dropped 2/600 0.3%`).
- **Look-off zoom rows print n/a.** True: `… n/a (no graded frames: look off)`.
- **Phone list (WebView set, a clean 120 Hz Chrome rerun, portrait only, UA kind in the readout).** True in the B guide's § Phone-run checklist and b2t Rulings 3 and 10. The header printed `Chrome` in QA's runs. See N6.
- **N2 and N5 folded in.** True. The N2 carry is in B's "Not in this step". b2t Ruling 4 now says art then mask, Ruling 6 says at most `REGROW_ALLOCS` with none in a frame that draws anew, and Ruling 9 lists `REGROW_ALLOCS`. B's VERIFY expects `texStorage2D` 2.

## Rework (one round)
- **R1 (B, must fix). After "Back to maker" the clip box stays on the page and covers the stage editor with a dark box.** `tools/play-stage/page.ts` L24–29 makes `#board-clip` (position fixed, background `#0d1220`, the board's box) and L89–90 places it. `stop()` (L94) disposes the driver, which hides only the pane (`raf-driver.ts` L239, `put("hidden", tf)`). The maker's `out()` (`tools/maker/home.ts` L164) removes `#board` and `#hud`, but not the clip. Because the clip is `pointer-events: none`, taps still go through to the editor, but the user can't see what they tap. Every smoke passes for that reason: nothing reads pixels after Back.
  **Repro:** open the maker at 390 × 844 (any dpr) → New project → Continue → Create → Test, wait for the graded picture → Back to maker. The area from y 48 to 712 CSS px stays `rgb(13, 18, 32)`. `#board-clip` is still in `body`, `display: block`, `visibility: visible`, 390 × 664, with the stage grid under it. QA's headless probe shows this at dpr 3, 2.8125 and 2.625, and the screenshot shows the whole stage editor blacked out between the top bar and the bottom tabs. **On A's tree (r6) the same steps leave no clip, and the pixel there is the maker's white**, so r7 introduced it. The same box also stays after a Test where WebGL2 is denied, since `page.ts` makes the clip whatever the look does.
  **Fix (EA's call):** hide the clip in `stop()` and show it again in `startMatch`, keeping the one pane, since open 2's zero setup depends on `#board-look` surviving. Add a check to the kit smoke: after Back to maker, nothing from Test covers the maker (`#board-clip` hidden, or a screenshot pixel equal to the maker's).
- **R2 (B guide, must fix before the phone runs). The phone checklist must carry what EA's rulings 5, 7 and 8 assume.** Today those rulings exist only in "Open points for QA". The checklist (guide § Phone-run checklist) still says "every row PASS" and asks only for "a screenshot of the whole table".
  - (a) **The on-screen check (ruling 5).** Name the screenshot the CEO sends per set, its timing and URL, and what QA compares. For example: the board with the look on and with `?look=off` at the same seat before the rows start, checked for no blur, no half-px seam at the view's edge and no offset between the two. Without it nothing on the phone checks what is actually shown (QA judgement on ruling 5, below).
  - (b) **The stall rule (ruling 7)** and **(c) the zoom rerun (ruling 8)**, with the bounds in QA's judgement below, so CoS grades from the checklist alone.
- **R3 (B, fix or prove headless-only). At some sub-art-px pans the pane shows 1 device px off its intended place.** Headless Chrome with the board at real backing size (QA's probe drops `devicePixelContentBoxSize`, as EA's `trial-run.mjs` does). Pan Test by a fraction of an art px with the play clock held, take a device screenshot, and compare every board px in the hole with the GL output placed by the pane's own transform.
  - dpr 3, s 7: pans of +0.25 and +0.75 art px (translate −2 and −5 board px) are exact. Pans of +0.5 and +1.5 (translate −4 board px, −1.33333 CSS px) show the whole view 1 device px left. 176 622 px are off by more than 2 (worst 151), all on art-px edges. A shift sweep gives 0 mismatches only at −1, 0.
  - dpr 2.8125, s 6: +0.25 (−2 board px) gives 126 336 px off, all on edges (worst 170); +0.5, +0.75 and +1.5 are exact.
  - Whole-art-px pans are exact at dpr 3, 2.8125 and 2.625: 0 px off out of 2.0–2.3 million.
  So colours are exact; placement isn't. It costs about 1/3 of a CSS px at some pan offsets, which can show as a one-pixel shimmer while panning. The plain picture, drawn with `drawImage` at whole board px, never does this. **Fix** (EA's call): keep the pane's translate on whole device px, for example by snapping the CSS translate so translate × k is an integer after the browser's rounding, or by moving the sub-px remainder into the GL viewport. **Or** show it is headless-only with a phone check (a held sub-art-px pan screenshot, under R2(a)). This is also the clearest example of why ruling 5's gate is hollow on its own.

## EA's rulings: QA judgement
1. **Pane under the board, with a clear hole: safe**, apart from R1. The HUD stays on the board above the picture. QA's probe: `elementFromPoint` at the board's centre and corners is `#board`, and a touchscreen tap at the centre reaches the board's `pointerdown`, at dpr 3, 2.8125 and 2.625. Pane and clip are `pointer-events: none`, and the board keeps `touch-action: none` (`page.ts` L89). The stacking relies on DOM order (clip just before the board, both `z-index: auto`), and the kit smoke check 15 pins it. The reveal is a paint, not a layout change.
2. **GL backing = capacity in art px, scaled by CSS with `pixelated`: safe for colour, and the performance reason is sound** (about s² less fragment work). At whole-art-px pans the screen equals the GL output with 0 px off, including at dpr 2.8125. The ≤ 2 px rule isn't broken by fractional dpr: nearest scaling never mixes colours, and s/k × k = s whole device px per art px. Placement at sub-art-px pans is R3.
3. **Zero-copy counter only in tests, smoke and the trial readout: safe.** `src` keeps no counters (law). The shipped test asserts no `drawImage` of the GL canvas, and the code has none (QA grep). The trial counts every 2D `drawImage` whose source is a WebGL canvas, from page open.
4. **The page paints the letterbox: safe for play-stage.** The clip's background and the driver's clear are the same constant (`CLEAR = "#0d1220"`, `page.ts` L28–29, L61), so plain and graded letterboxes match. Test's board colour is fixed in both light and dark mode, as in r6, so there's no dark-mode change during Test. The leftover box after Back (R1) shows in both modes. Naming the contract only in `SEE_THROUGH`'s comment is acceptable while play-stage is the only host that passes `sunPane`. A second host must paint it.
5. **Pixel exactness left to the compositor: not safe as the only gate.** The on-device line `GL vs the JS reference` reads the pane's drawing buffer with `readPixels` (`trial.ts`, Ruling 8). It proves the phone's shader grades like the JS chain, which is still needed. It does **not** see what the compositor puts on screen: scaling filter, placement (R3), the edge of the view, the stacking. Now that the picture is composited rather than drawn into the board, **that gate is hollow for what the player sees**. The kit smoke's check 15 is a real on-screen check, but it is headless only, samples the centres of 64 art px, and runs with the board at 1 backing px per CSS px (N2), so the CSS scale it tests is a whole number. Keep the GL vs JS gate, and add the phone screenshot compare (R2a). QA reads it per set.
6. **Headless is a proxy: agree.** QA's throttled sets (CPU ×4) still print `first graded frame` FAIL (9.7 and 10.9 ms; the worst other setup frame is warm at 7.6 ms). As with r6, the phones decide.
7. **"No table" stall: reload and note, FAIL only if it repeats: acceptable, bounded.** The bounds: one reload per set; a second stall on the same set, or stalls in two sets in one session, is a FAIL for EA to place; the CEO screenshots the stalled page. QA saw 0 stalls in 13 headless runs (plus 4 plant runs).
8. **Zoom one-sided FAIL → one immediate rerun: acceptable only bounded as follows.**
   - It applies to the zoom one-sided verdict alone, never to frame p95, dropped, allocs, setup, copies or the first-frame line.
   - Every other gate on that row and set must pass in the first run.
   - There is exactly one rerun, of the same URL on the same phone and browser, and both tables are recorded.
   - A FAIL on the rerun is a FAIL.
   - If the one-sided verdict fails the first run on two or more sets of one phone's run, that is a FAIL whatever the reruns say: it is F4 coming back, not noise.
   It loosens a gate that EA's note 8 rightly calls thin (a p95 over 33 steps is about the second-worst step). A better long-term gate would compare medians, but that is a CEO and QA ruling, not this round's.

## Check with care
- **Build law.** One clock/rAF: no `requestAnimationFrame`, timer, `Date`, `performance`, random or read-back added in `src/` (QA grep on B's added lines). The trial's rAF wrapper is in the trial tool only. UNIT and TILE stay the only pipes: `src/core` and `src/sim` are unchanged, and no `src` line imports `tools/`. No copied chess trees. Own entry and pack: the trial builds from `tools/f3c-b-trial/build.ts`. Scope: B is the r7 rulings plus r6's carried code; b2t is page and table only, plus one `page.ts` line. 400 cap: 374 and 370.
- **Mobile touch.** Unchanged hit-testing (ruling 1 above). `touch-action: none` intact. The pane and clip take no events.
- **Pan and zoom sync.** The transform write and the GL draw happen in the same rAF callback (`raf-driver.ts` L119 and L139–140). A pan within one art px is a reused frame that writes only the transform. A scale step redraws GL and writes the transform in the same frame. In Test the board is fully clear (no HUD band), so there's nothing on the board to drift against. Headless shows no lag; lag or tearing on a phone compositor can only be seen on the phone (the CEO's eye on a pan). Placement: R3.
- **Resize.** The clip follows `place()` on `resize`, and the transform uses k = backing / `clientWidth` each drawn frame. QA's probe fired a window resize at 6 s in a plain 390 run: Test stayed at s 7 through every row (r6's N1 is gone), and the table passed.
- **Dark mode and letterbox.** Ruling 4 above; R1.
- **Fractional dpr 2.8125.** Ruling 2 above (colour exact). R3 (placement). The trial at 384 × 853 dpr 2.8125: seat s 6, every row PASS, GL vs JS 0 px off.
- **Do the plants catch F2?** **Yes, for the load race that F2 was.** QA's plants were built as throwaway commits in a scratch tree, which was reset to `596f77a3` after each:
  - **Hold removed:** with `?seatlate=3`, `first drawn frame at s 12, the trial's seat s 7 … FAIL`. Without `?seatlate` it passes, because the seat then lands in the first callback anyway, so this plant needs `?seatlate` as EA runs it.
  - **Pin removed with `RACE=1 ?cap=60`:** FAIL. The scale log shows 45 frames drawn at s 12 before s 7.
  - **Pin removed with one resize at 6 s instead:** `first drawn frame … PASS`, and every row PASS, though QA's scale log shows Test at s 12 from draw 310 until the zoom row. So nothing in the table guards the late-resize path. Today the pin covers it by construction (N1).
  - In every plant, `GPU allocs before the seat` stayed 0: no frame sets up the look before the seat, even when it draws. The first-frame line is the real catch, and the pre-seat counter is a belt-and-braces check.
- **Can "sized before getContext" still realloc later?** Yes, but only on a regrow (`ready` L139 → stage `size` L120 → `size()` L88–96). It runs when a view passes the capacity: `?cell`/`?kx` past the pinch floor, or a board that grows past the capacity, such as rotation or split screen. It runs only in frames that draw nothing, and the plain picture shows meanwhile. A context restore also re-sizes before its new `getContext`, since `cap` resets to 0. The regrow resizes the on-screen pane, which is the same buffer reallocation that cost r6's `size` frame. Headless: the `?cell=48` zoom row's regrow showed 2 texture allocs, 0 in drawn frames, and no frame over 8 ms in QA's solo run. On phones it lands in an undrawn frame of the zoom row. Portrait-only runs keep rotation out of the rows.
- **Doc-vs-code drift:** N3 to N5.

## QA trial rows (headless desktop, SwiftShader GL, proxy only; QA's own runner and build of F3c-b2t r7 at `596f77a3`)
Every row has ≥ 600 frames, no page error and no context loss. Every run has GL to 2D copies 0, GPU allocs before the seat 0, the first drawn frame at the seat, and Test open 2 PASS with 0 GL setup calls. Setup is the worst other setup frame; the context frame is reported, not gated.
| Set | Seat | Context frame | `size` frame | Worst other setup | First graded | Rows | Zoom: steps / other graded p95 (one-sided) | Allocs (rows) | GL vs JS |
|---|---|---|---|---|---|---|---|---|---|
| plain 390 × 844 dpr 3 | s 7 | 17.4 | 0.8 | 2.3 PASS | 3.6 PASS | 4 / 4 | 1.8 / 1.7 PASS | 0 | 0 off |
| `?cap=60` | s 7 | 6.7 | 0.6 | 2.1 PASS | 2.5 PASS | 4 / 4 | 2.1 / 2.9 PASS | 0 | 0 off |
| `?cell=48` (batch) | s 7 | 20.9 | 0.7 | 2.1 PASS | 2.6 PASS | 3 / 4 (floor: dropped 33/600 under QA's concurrent plants) | 4.6 / 5.7 PASS | zoom 2 | 0 off |
| `?cell=48` (solo rerun) | s 7 | | | | | **4 / 4** (dropped 0 on every row) | 1.9 / 1.7 PASS | zoom 2 (0 drawn) | |
| `?look=off` | s 7 | n/a | n/a | n/a | n/a | 4 / 4 (present p95 0.4–0.5) | 1.3 / n/a (look off) | 0 | n/a |
| `?cell=48&kx=3` 1170 × 2160 dpr 1 | s 7 | 7.4 | 0.7 | 4.2 PASS | 3.2 PASS | 4 / 4 | 2.3 / 3.2 PASS | 0 | 0 off (worst 1) |
| plain 360 × 780 | s 6 | 6.5 | 0.6 | 2.0 PASS | 2.4 PASS | 4 / 4 | 1.3 / 1.6 PASS | 0 | 0 off |
| plain 372 × 681 dpr 3, CPU ×4 | s 6 | 15.7 | 1.7 | 7.6 PASS (warm) | **9.7 FAIL** | 4 / 4 (4 ms target missed) | 6.4 / 6.5 PASS | 0 | 0 off (worst 1) |
| `RACE=1 ?cap=60` | s 7 | 5.6 | 0.7 | 2.2 PASS | 2.6 PASS | 4 / 4 | 1.4 / 3.1 PASS | 0 | 0 off |
| `?seatlate=3&cell=48&kx=3` | s 7 | 5.1 | 0.6 | 2.1 PASS | 3.0 PASS | 4 / 4 | 2.3 / 2.1 PASS | zoom 2 | 0 off |
| QA: plain 384 × 853 dpr 2.8125 | s 6 | 5.3 | 0.5 | 2.0 PASS | 2.7 PASS | 4 / 4 | 1.6 / 1.5 PASS | 0 | 0 off |
| QA: plain, one window resize at 6 s | s 7 (kept through the rows) | 5.1 | 0.5 | 1.7 PASS | 2.4 PASS | 4 / 4 | 2.1 / 1.9 PASS | 0 | 0 off |
| QA: `RACE=1 ?cap=60` 372 × 681, CPU ×4 | s 6 | 17.1 | 1.9 | 7.6 PASS (warm) | **10.9 FAIL** | 4 / 4 (4 ms target missed) | 5.9 / 8.0 PASS | 0 | 0 off (worst 1) |
The throttled first-graded FAILs repeat r6's N4 (proxy only; EA's throttled table shows 8.0–11.4). The warm stage is now the worst other setup frame at CPU ×4 (7.6 ms, close to the 8 ms line). On the phones, watch `warm` in the setup line.

## Notes (not blocking)
- **N1 (b2t). No per-frame scale guard.** The pin answers r6's N1 by construction. If it ever regresses, only a resize at load is caught (QA's late-resize plant passes every line). Later touch: a "drawn frames off the row's scale: 0" column.
- **N2 (B smoke). The kit smoke runs the board at 1 backing px per CSS px** (headless reports `devicePixelContentBoxSize` in CSS px; check 15 prints `matrix(2, 0, 0, 2, …)`). Its on-screen check therefore never sees a fractional CSS scale or k ≠ 1. EA's `trial-run.mjs` already drops that field. The smoke should do the same for check 15, with every hole px compared rather than 64 centres. This would have caught R3. It can ride with R1's smoke check.
- **N3 (design note drift).** "Reused frames make no GL call, no board draw and no style write": a reused frame that pans within one art px does write the transform. The code comment says so ("a reused frame that does not pan writes nothing"). The note overstates it.
- **N4 (b2t Ruling 6 drift).** The per-row `GPU allocs` column counts `texStorage2D` only. A regrow's pane resize, the buffer reallocation behind F3, is counted only in the header's "since page open". Reading only the row column, a `?cell=48` zoom row shows 2 where 4 GPU allocations happened.
- **N5 (B guide).** Rulings 5, 7 and 8 live under "Open points for QA", not in the rules CoS grades by. R2 moves them.
- **N6 (b2t Ruling 10).** The kind is read from `; wv)` in the UA. If the Red Magic stock Browser's UA lacks it, the header will say `Chrome`. The header also prints the UA's platform part, so QA can still tell. If that happens, it is a labelling slip, not a failed set.
- **N7 (performance, phones).** The board is now see-through over a second composited layer, so every frame blends two full-board layers. That blend is the new WebView cost the phone rows must show to be below the r6 copy. The look-off rows (one opaque layer) are the baseline.

## Old carries
Unchanged from the r6 review: the FX lights redraw carry (owner FX/lighting slice, N2 wording now in B's guide) and the s6c checkpoint fixture order in the smokes (base). The Red Magic look-off zoom gap from r5 isn't something this step claims to fix.
