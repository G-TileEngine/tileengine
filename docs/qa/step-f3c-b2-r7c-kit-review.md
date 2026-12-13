# QA kit review: F3c-b2 r7c (new cut; one review plus at most one rework round)

QA & Build Guard, 2026-12-13 (London). This reviews EA's r7c cut against QA's r7b recheck (`docs/qa/step-f3c-b2-r7b-recheck.md`, sha256 `8a184a7f…`, on main at `6e8b6acf`) and QA's r7 review (`db0addb0…`). Neither earlier doc is edited.
Share as handed: root `SHA256SUMS` `896833b8…`, b2s `ad42644e…`, b2t `5efdac04…`, kit `bc7ab1cf…`, design note `QA-DESIGN-NOTE-r7c.md` `9f5f109d…`; every listed file checks OK. The A patch is byte-identical to r7b's. QA edited no kit, ran neither of EA's `verify-*.sh` and pushed nothing.

## Verdicts
| Kit | Verdict | Tree, counted lines |
|---|---|---|
| A: F3c-b2 r6 (PR #155, head `9d88aa4e`) | **PASS, unchanged** | `fbaae86a`, 382 + 14 = 396 |
| B: F3c-b2s r7c | **PASS: OK TO SEND** | `77ff62f7`, 308 + 92 = 400 (cap 400) |
| b2t: F3c-b2t r7c | **PASS: OK TO SEND** | `9223cd4b`, 374 + 2 = 376 |

R4 and R2b are fixed. Nothing blocks. The notes below are carries or wording, and none needs a rework round. Under the r7 ruling, A and B still merge together, and only after the CEO's phone rows pass.

## R4 (board background over the pane): fixed
- **Change.** `tools/play-stage/index.html` drops `background:#0d1220` from `#board`; `html,body` keep theirs, which sits under the clip box. The letterbox stays on `#board-clip` (`CLEAR` in page.ts).
- **QA's own grep** (every `.html` and `.css` under `tools/` and `src/`, plus JS that sets `background`, `backgroundColor` or `cssText`) finds no other opaque background above a pane:
  - `tools/play-stage/index.html` is fixed.
  - `tools/export/game.ts` ships that same `index.html`; `markPage` only adds `data-game`.
  - `tools/play-stage/page.ts` sets a background only on the clip.
  - `tools/play-stage/hud.ts` sets backgrounds only on the HUD top band, its buttons and the banner, which are HUD by design and cover the plain picture equally.
  - The maker's CSS has no `canvas` or `#board` rule, and `tools/maker/home.ts` makes its board with no style.
  - `tools/baseline/index.html` has a translucent `#read` readout over the top of the board. That is a base dev page and covers both modes equally, so it is not an R4 case.
  - The trial's table `pre` appears only after the rows.
- **QA's r7b repro, rerun** (trial page, 390 × 844, dpr 3, still row, 1.5 s after the first draws): look on shows `#board` background `rgba(0, 0, 0, 0)`, the pane visible, 1877 distinct colours in the board's box, and the graded map. `?look=off` shows 30 colours and the plain map with the same landmarks at seat s 7, camera 0, 0. QA's own plant (background restored, trial rebuilt) gives 1 colour, the r7b defect.
- **Export from the maker** (s11a's flow at dpr 3: new project, Build, unzip, serve, open `index.html`): the zip's `#board` rule has no background. The board's box on screen shows the graded look (5712 colours; units, pond and grass in place; 0 page errors). With the old background injected into the same export there is 1 colour, so the probe catches the defect. QA built no APK; it ships the same `index.html`.
- **Kit smoke check 17, run by QA:**
  - On the standalone play page at 390 dpr 3 and 384 dpr 2.8125: 0 off of 2 324 664 and 2 042 547 hole px, 1806 and 1794 colours against look-off's 24, luma correlation 0.910 and 0.913.
  - On the trial page with `?hold=1` (`SMOKE_PLAY`, `SMOKE_QUERY`; this is the line that died in EA's run, rerun here in full): 0 off at both widths, SMOKE PASS.
  - The same on QA's R4-planted trial page: **FAIL at both widths** (1 colour; 1 693 456 and 1 358 316 px off), SMOKE FAIL.
- **Plants.** Plant R4 is CAUGHT inside `plants-f3c-b2s.py`, 46/46.

## R2b (the screenshot moment): fixed with `?hold=1`
- **Code** (b2t `trial.ts`, +6 counted lines): `HOLD_KEY = "hold"`, `HOLD_ON = "1"`, `HOLD = q.get(HOLD_KEY) === HOLD_ON`. Only when `HOLD` is true does the page, after its idle wait, poll until the look has graded (skipped with the look off), then wait for one `pointerdown` on the window before the rows.
- **Default runs are untouched:** the default path is unchanged line for line. Nothing in `src/` or the B tree changed (b2t's diff against r7b is these 6 lines only). It adds no rAF and no clock; the page's one rAF and the play clock are unchanged.
- **QA's own hold run** (390 × 844, dpr 3):
  - At +1.5 s and again 20 s later: seat s 7, camera 0, 0, no `pre`, no overlay element, pane visible, about 1870 board colours (the graded picture).
  - `?hold=1&look=off`: the same seat, pane hidden, plain picture.
  - One Playwright touchscreen tap on the board released both. The table followed (5 PASS lines each, 0 page errors).
  - The board keeps `touch-action: none` and the pane and clip `pointer-events: none`, so a phone tap reaches the window listener.
- **Checklist.** Item 5 now takes `?hold=1` and `?hold=1&look=off` on separate loads, adds the flat-board FAIL (R4) to blur, seam and offset, and says not to tap. Item 10 carries the dpr 2.625 resample note as QA wrote it. Ruling 11 marks R3 withdrawn by QA's recheck and keeps the snap as ruled. The text is right.

## EA's open questions
1. **Is "no opaque background above the pane", with check 17 and plant R4, enough?** Yes. The rule is stated (B Ruling 12). Check 17 runs on a page built from the play-stage `index.html` at two ratios and on the trial page with `?hold=1`. Plant R4 fails it on both. QA's grep and the export check found nothing else. A carry, not a condition: the export path has no automated look-on check; QA checked it by hand.
2. **Is the still-row seat right for the hold screenshots?** Yes. Both loads hold seat s 7 at camera 0, 0 with nothing over the board. Units keep their idle animation during the hold (board colours drift slightly), so QA reads offset from static landmarks (tile corners, the house, the pond edge), not units, as item 5 already suggests.
3. **Is tap-to-release acceptable?** Yes. The release tap also reaches the game (a tap can select a unit) before the rows. That is harmless, because a hold load's table is not recorded. See note N3.

## What QA reran (main `c6f45d7c` plus the three patches)
- **Trees, blobs, counts.** A `fbaae86a`, B `77ff62f7`, b2t `9223cd4b`. Every Files-table blob matches, B's new `tools/play-stage/index.html` row included (`58de0c51…`), and Must NOT now names that file. Counted = numstat + and − over the Files-table files (the r6, r7 and r7b method): 396, 400, 376. b2t's `build.ts`, `gate.ts` and gate test are byte-identical to r7's. `trial.ts` is r7's plus the 6 hold lines only.
- **How B paid for R4 (2 lines).**
  - The R1 comment above `stop()` moved into the existing `CLEAR` comment; that is wording only.
  - The last `r.driver.dispose()` in the R3 snap test was dropped. No assertion was lost (the test never asserted dispose; its five-pan whole-device-px assertion is intact at dpr 3 and 2.8125). The fake rig's rAF is a local queue, so nothing leaks into other tests. See note N1.
- **Green:** B 1358/1358 and b2t 1360/1360, 0 failing. FLOOR OK, check:diff 0, U4 gate 0 px off by more than 2. tools tsc shows only the three known lines. `src/core` and `src/sim` are untouched.
- **Plants:** F3c-b2s 46/46 (R1a, R1b, R4, R3b, P11 included); b1 without M5 34/34; F3c-a 38/38; T3 21/21; T2 18/18; T 18/18.
- **Kit smoke:** 37 ok, SMOKE PASS (checks 15, 16 and 17).
- **The 25 smokes:** **25/25 SMOKE PASS on the first run**, 0 FAIL lines. s6c-checkpoint passed first time here (18 ok), so EA's one rerun was the known fixture carry.
- **Box paths in the share:** the same 3 accepted files only, all quoted checker patterns: `gen/gen-r7c.py` (2 asserts), the b2s verify script's hand-back fixture, and `handback-paths.py`'s pattern.
- **Headless table** (trial page, Chrome, SwiftShader, pane now visible; proxy only): 12 sets, 48 rows. All 48 PASS once two runs were repeated alone:
  - The RACE `?cap=60` floor row hit the 30 s cap at 51 frames in the batch. Run alone, it gave 4/4 PASS with 0 dropped.
  - Every set: first drawn frame at the seat, GPU allocs before the seat 0, GL to 2D copies 0, Test open 2 setup 0, GL check 0 px off by more than 2. Rows p95 0.8 to 2.0 ms at CPU × 1 and 3.2 to 6.3 ms at CPU × 4.
  - Setup lines: all PASS except the throttled RACE set's first graded frame (15.7 ms, and 15.0 ms alone). That is the known CPU × 4 proxy pattern (r7 10.9, r7b 12.8). EA's own CPU × 4 table shows 7.2 to 20.4 ms first graded frames too. The gate is the phone.

## Notes (carries; no rework)
- **N1.** The R3 snap test is now the one driver test that leaves its two drivers undisposed. It is harmless with the fake rig, but it is a line dropped to fit the cap. Restore it at the next touch of that file.
- **N2.** The b2t guide has two rules numbered 13 (the zoom row's one-sided verdict, and `?hold=1`). Renumber at the next touch.
- **N3.** A hold load's table header does not say it was a hold load. The checklist says not to record it. CoS should discard any table from a `?hold=1` URL.
- **N4.** The export path has no automated look-on check; QA's manual export check passed. A later touch could run check 17 on an exported build.

## Doc-vs-code drift
None that matters. The design note, guides, Files tables, counts, FLOOR (1358, 1360) and checklist items 5 and 10 agree with the code. Apart from N2, the only gap is wording: the design note says the dropped line was "a `dispose()` in the R3 test", which is accurate.
