# QA recheck: F3c-b2 r7b (the one rework round; verdict final)

QA & Build Guard, 2026-12-13 (London). This rechecks EA's r7b against QA's r7 kit review (`docs/qa/step-f3c-b2-r7-kit-review.md`, sha256 `db0addb0…`, pushed on main at `da4d730f`). That review is not edited; this doc supersedes its verdicts.
Kits as handed: root `SHA256SUMS` `6840f7a8…`, design note `QA-DESIGN-NOTE-r7b.md` `53e5ef86…`, F3c-b2s kit `54af58bc…`, B patch `de5c9df5…`, b2t patch `e903c053…`, A patch `f2c0d49b…` (unchanged). Every sum checks OK. QA edited no kit, ran none of EA's verify scripts and pushed nothing.

## Verdicts
| Kit | Verdict | Why |
|---|---|---|
| A: F3c-b2 r6 (PR #155, head `9d88aa4e`) | **PASS** (unchanged) | Tree `fbaae86a` again. r6 copies the look onto the board, so R4 below does not touch it. |
| B: F3c-b2s r7b | **FAIL** | New blocker **R4**: on every page built from the play-stage page (the standalone play page, the trial page, exported games and APKs), the board's CSS background covers the GL pane, so with the look on the board shows only the HUD and nothing of the game. R1 is fixed. R3 is withdrawn (it was QA's error). R2's bounds are in, word for word, but item 5's screenshot moment cannot work (R2b). |
| b2t: F3c-b2t r7b | Code **PASS**, **NOT OK TO SEND** | The code is byte-identical to r7's. But the page is the play-stage page, so on phones its look-on rows would time a screen that shows no look (R4), and checklist item 5 cannot be followed on it (R2b). |

This was the one rework round, so the r7b round closes **FAIL**. Neither A, nor B, nor the trial page goes to the phones, gh-pages or a merge from r7b. Per the r7 ruling, A merges only together with B. R4 and R2b go back to EA as a new cut.

## R4 (new; blocker): with the look on, the board is blank on every play-stage page
**What.** `tools/play-stage/index.html` (a base file that B leaves untouched) styles the board as `#board{display:block;width:100%;height:100%;background:#0d1220;…}`. r7 moved the graded picture onto the GL pane **under** the board and made the board a clear hole over it. A CSS background is painted beneath the canvas's own pixels but above anything behind the element. So the hole shows `#0d1220`, not the pane. The look's frames are still drawn, timed and checked (`readPixels` reads the GL buffer), so every gate passes while nothing shows. The maker's Test makes its own `#board` with no background (`tools/maker/home.ts`, search `canvas.id = "board"`), which is why the kit smoke (driven through the maker) never saw it. `tools/export/game.ts` ships the play-stage `index.html` (search `markPage(body)`), so exported games and APKs are affected too. r7 had the same defect, and **QA's r7 review missed it**: QA timed the trial page's numbers and checked placement only in the maker.

**Repro** (b2t tree; any browser, phone or desktop):
1. `node tools/f3c-b-trial/build.ts <out>`. Serve `<out>` and open `/` at 390 × 844, dpr 3. For headless Chrome, drop the `devicePixelContentBoxSize` field from ResizeObserver entries, as EA's `trial-run.mjs` does.
2. During the still row (1 to 3 s after the board first draws), take a device-px screenshot. The board's box is one colour, `rgb(13, 18, 32)`. `#board-look` is `visibility: visible` with `translate(0px, -81px) scale(2.33333)`. All 24 028 sampled board px have alpha 0. `getComputedStyle(#board).backgroundColor` is `rgb(13, 18, 32)`.
3. `?look=off` at the same moment shows the plain map (seat s 7, camera 0, 0).
4. In the look-on page, set `#board`'s `style.background = "transparent"`. The graded picture appears at once, in place, with the same landmarks as in step 3.
5. A test that clears the pane to red after `dispose()` (pane set visible) also shows nothing. The element is covered; the GL itself is fine.

**What a fix must prove (EA designs it; B sits at 400 of 400).** Whenever the pane is in use, the board has no opaque CSS background on any page that hosts the look. The check must run on a page built from `tools/play-stage/index.html` (the trial page or the play-stage build), not only the maker: a look-on screenshot shows the graded picture, and the look-on and look-off boards share landmarks. A plant that restores the background must fail it.

**Effect on the tables.** EA's 36 rows and QA's 48 rows below were all timed on a page whose pane was covered. A browser may skip compositing work for a layer it cannot see, so the look-on rows do not show the cost of the two-layer blend (N7). On WebView, that blend is the exact cost the phone run exists to measure.

## R2b (new): checklist item 5's screenshot moment cannot work
Item 5 says to take the two screenshots "once its table is printed". At that point:
- the page's own driver is disposed (Test open 2 replaced it, then disposed too), so the pane is `visibility: hidden`;
- the table (`pre`, fixed, bottom 0, `#000c`) covers the whole board at 390 × 844.

Headless, with the table hidden, the look-on board is one flat colour and the look-off board shows the map. Even with R4 fixed, the look-on screenshot after the table shows no look.

The still row works without a trial change. In both `/` and `?look=off` it holds the seat (s 7, camera 0, 0, measured headless 1 to 3 s after the first draw). So item 5 can read: a **separate** load of each URL, screenshots during the still row (the first seconds after the picture appears), and that load's table not recorded, because an OS screenshot during a row can add a dropped frame. EA may prefer a trial change instead.

## The r7 findings
**R1 (Back to maker leaves the clip box): fixed.** `stop()` now sets `clip.style.display = "none"` after `dispose()`, and `place()` sets `display: "block"`.
- QA's own Back-to-maker probe at 390 × 844 dpr 3, 384 × 853 dpr 2.8125 and 412 × 915 dpr 2.625: the clip is `display: none` with a 0 × 0 box, the board is removed, the pane is kept and hidden, the screen pixel at the old board's centre is white (the maker), and there are 0 page errors.
- With WebGL2 denied, the same at all three: clip `display: none`, white pixel.
- Kit smoke check 16 (390 and 360): Test again shows the clip with the same pane and 1 GL context. Check 12: Test open 2 after Back has setup 0 (contexts 1 → 1, shaders 2 → 2, links 1 → 1, `texStorage2D` 4 → 4) and every drawn frame graded.
- Plants R1a and R1b are both caught.

**R2 (rulings 5, 7, 8 with QA's bounds): the bounds are in, word for word.** Items 6 and 7 match QA's r7 wording on stalls (one reload per set; a repeat on the same set, or stalls in two sets in one session, is a FAIL; the CEO screenshots the stalled page) and on the zoom one-sided rerun (that verdict only; every other gate passes in the first run; exactly one rerun on the same URL, phone and browser; both tables recorded; a rerun FAIL is a FAIL; first-run one-sided FAILs on two or more sets of one phone's run is a FAIL). Items 8 and 9 carry N7 and N6. Item 5's compare criteria (blur, half-px seam, offset) are right, but its moment is not (R2b), and on this page it would show nothing (R4).

**R3 (1 device px pane offset): withdrawn. QA was wrong.** EA's reading is correct. QA's r7 reference took the translate from the serialized `pane.style.transform`, about 6 significant digits (−1.33333 × 3 = −3.99999; −0.711111 × 2.8125 = −1.9999997), then floored it. That moves exactly one device px column at every art-px edge, and only where the printed value rounds toward zero, which is the pattern QA reported.

QA's new probe takes the reference from the pan arithmetic instead. On these pages r7's camera already lands the view on whole board px (ox = −(round(pan × s) mod s): −2, −4, −5, −4 at s 7), and with k = dpr that means whole device px. It compares every hole px of a device-px screenshot:

| Tree | Set | Pans (art px) | Arithmetic reference | QA's r7 style-string reference |
|---|---|---|---|---|
| r7 (no snap) | 390 × 844 dpr 3, s 7 | 0, +0.25, +0.5, +0.75, +1.5 | **0 off** of 2 328 300 px at each | 176 370 off at +0.5 and 175 918 at +1.5, all on art-px column edges; 0 at the others |
| r7 (no snap) | 384 × 853 dpr 2.8125, s 6 | 0, +0.25, +0.5, +0.75, +1.5 | **0 off** of 2 043 360 px at each | 154 350 off at +0.25, all on edges; 0 at the others |
| r7b (snap) | both sets above | same | **0 off** at each | the same false errors as on r7 |

The same false errors appear on r7b's snapped code, which settles it. The snap is harmless and is kept, as ruled.

At 412 × 915 dpr 2.625 the board's backing is 1082 px over 1081.5 device px (k 2.6262 ≠ dpr). About 65 000 of 2.08 M px differ at every pan, 0 included, so this is the compositor resampling the board's box (the plain board gets the same treatment), not placement. A probe like this can't settle it; only a phone screenshot can (item 5, once R4 and R2b are fixed). It matters if a phone reports dpr 2.625 with a backing that is not a whole number of px.

**N1 to N7.** N3 is fixed (the note now says a sub-art-px pan writes only the transform). N4 is in b2t Ruling 6 (the column counts `texStorage2D` only; pane sizes are in the header). N5 is covered by R2. N6 and N7 are in checklist items 8 and 9 and b2t Ruling 10. N1 is left under b2t § Not in this step; QA accepts that. N2 is done: kit smoke check 15 runs at the real backing size (390 and 360 at dpr 3, 384 at dpr 2.8125), every hole px, whole device px, 0 off.

## Open questions
1. **R3's proof: plants as the catch, the phone screenshot as the on-device check?** The plants yes: P11 and R3b are caught, and QA's R3 was an artefact. The phone screenshot is not acceptable as written: on the trial page it shows nothing with the look on (R4), and after the table it cannot (R2b). It becomes the right on-device check once both are fixed, with item 5 also naming the 2.625-type case above.
2. **The `stage-links.test.ts` assertion (+1 −1): acceptable.** It pins `stop()`'s exact text by design. The new text keeps its intent (one `dispose()`, the resize listener removed) and only adds the clip line. It is listed in the Files table and as the one exception in Must NOT. Changing it beats hiding the clip in three callers.
3. **After-table seat: no.** See R2b. After the table the page's driver is gone, the pane is hidden and the table covers the board. Use the still row on a separate load, or hold a seat in the trial.
4. **N1 left: yes.** The seat pin closes the known case, and QA's plants catch a removed hold or pin at load. A resize at 6 s is still not caught; that stays a carry.

## What QA reran (all on main `c6f45d7c` plus the patches)
- **Trees and size.** A `fbaae86a`, B `8af4c956`, b2t `aad801da`; every Files-table blob matches. Counted lines (numstat + and −, every file in the Files table, the same method as r6 and r7): B 309 + 91 = **400**, b2t 368 + 2 = **370**. The kit's `sun-driver.test.ts` is the tree's copy, verbatim.
- **b2t against r7:** `build.ts`, `trial.ts`, `gate.ts` and `f3c-b-trial-gate.test.ts` blobs are identical. `page.ts`'s one dev line and FLOOR 1360 are the only re-cut changes.
- **Green:** B 1358/1358 and b2t 1360/1360, 0 failing. FLOOR OK, check:diff 0, U4 gate 0 px off by more than 2. tools tsc shows the three known lines only.
- **Plants:** F3c-b2s 45/45 (with R1a, R1b, R3b, P11); b1 without M5 34/34; F3c-a 38/38; T3 21/21; T2 18/18; T 18/18.
- **Kit smoke:** 35 ok, SMOKE PASS (checks 15 and 16 as above). **The 25 smokes:** 25/25 SMOKE PASS, 0 FAIL lines.
- **Build law:** `src/core` and `src/sim` untouched. One rAF (the driver's). No `drawImage` of a GL canvas (GL to 2D copies 0 on every row). The pane and clip have `pointer-events: none`; a tap at the board's centre reaches `#board`, which keeps `touch-action: none`. No dependency, no new entry. Scope is as ruled, apart from R4.
- **Headless table (trial page, Chrome, SwiftShader; proxy only; the pane covered, see R4):** 12 sets, 48 rows. 47 PASS in the batch. The one FAIL was the throttled 372 × 681 zoom row (dropped 10/600) with the plants and smokes running alongside. Rerun alone, that set is 4/4 PASS with setup 5.5 ms and first graded 4.5 ms. The throttled RACE set's setup line (9.1 and 12.8 ms) stays the r7 proxy pattern. First drawn frame at the seat, GPU allocs before the seat 0, GL to 2D copies 0, and Test open 2 setup 0 in every set. EA's 360 × 800 still-row FAIL (8/600) did not recur: 360 × 780 gave 3/600.

## Doc-vs-code drift
- Design note, "the page paints the letterbox under the pane": true only for the maker's board. On the play-stage page the page paints the board's box, R4.
- B guide item 5 and design-note open question 3: the "same seat after the table" does not exist (R2b).
- B guide Ruling 11 and the note: "the R3 gate on the phones is R2's screenshot compare". That gate cannot run as written (R4, R2b).
- Nothing else found: the Files table, counts, FLOOR, the rulings' text and the code agree.
