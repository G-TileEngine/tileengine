# Step SB-1b1 r1 Kit Review — Bake Sketchbook Debug tab

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Kit:** step-sb-1b1.md, paste-chatA.txt, sb-1b1-reference.diff, shots, SHA256SUMS
- **Plan:** row 10 SB-1b1. Checklist SB-1b1 row on main.
- **Base:** origin/main cc7ef9c2904393fcfe42ed53b4e81db9894a35a8

## Verdict

**NEEDS REWORK.** One must-fix: switching Debug panels does not keep the preview's horizontal scroll when an intervening panel cannot scroll that far.

Everything else checked passes: trial tree, size, gates, pins, pixels, controls, keyboard, idle, and OPFS. The 80×32 horizontal overflow at 360 is acceptable.

## 1. Kit and base

- SHA256SUMS is 60796fcdb9f1a0a7431f8c0045a83c40a8465d36a942950127266c5bb26256e8; all 9 entries verify.
- step-sb-1b1.md: 566 lines, sha256 042b10873f60db7222cb2a1a0579a4992ce84cb7bed7937ba85a8252cf1256b8.
- paste-chatA.txt: 339e3b7960d85e7c773a4c1c497d9f06eac5f2e413aa442137c5ed2703ca1c51.
- sb-1b1-reference.diff: 86a60e4d0d34f85ca2b088eed1b7ef5330ef2af7f51eeb3533ab1f20e196bd52, identical to the diff embedded in the guide.
- origin/main is cc7ef9c2. Its parent is 3437c494. The commit is docs-only: it adds docs/qa/step-ar-1b-r1-post-merge.md and ticks the AR-1b checklist row.

## 2. Tree, scope and laws

- Applied the kit diff on a fresh anonymous clone: trial tree **98ffc03f51c85a7663f1f5cdc944512c5c7a83c9**.
- Step size **325 changed lines (+306 −19)**, 9 files. FLOOR **1783 → 1786**.
- Files: tools/maker/sketchbook-debug.ts (new), sketchbook.ts, home.ts, app.css, tests/tools/sb-1b1-debug-tab.test.ts (new), sb-1a-sketchbook.test.ts, sb-1b-roll-ref.test.ts, sb-1r-ref-row.test.ts, tests/FLOOR. Blobs match the guide.
- No src/ edits. 7/7 permanent pins unchanged: 4977e22c, 879c838a, 04c152c4, 6fa4688e, 6c78dd73, 85b42f99, 31fad1cf.
- Scope matches row 10: first Sketch · Debug tab bar and the four existing creator panels, read-only. No palette tab, no Op-ID, no name-truncation fix.
- Own entry: the new module is imported by sketchbook.ts. No new pack.
- One clock: the Debug tab adds no requestAnimationFrame, timer or interval. Onion is a static sprite plus foot crosshair, with no banner.
- Law 10: no new hard error. Law 12: scale defaults live in SB_DEBUG_DEFAULTS; check:diff findings 0. Law 13: panels are drawn on demand, with no cache of rendered panels.
- Plan row 10 Done means and the checklist SB-1b1 row agree with the guide's scope.

## 3. UX rulings

The guide quotes SB-1b1-UX1..4 under the heading "UX rulings" and does not call them CEO rulings. The paste calls them "Rulings: SB-1b1-UX1..4".

- UX1: Silhouette default, panel persists across tab and recipe switches, resets on reopen. Covered by the new test.
- UX2: integer fallback 4×, 3×, 2×; header W×H is the real size; 1× / 4× stays native and stacks 1× on top.
- UX3: name plus vN on the left, "<Panel> · W×H" on the right, no stage badge, Onion with no banner.
- UX4: preview grows above the chip row, no thumb bar on Debug; Tab trap; Escape closes the picker then the Sketchbook; arrow keys, Home and End; controls at least 44 px; panel switch keeps preview scroll.
- The name-truncation fix stays parked. The Debug header still ellipsizes "Stone Lantern (Pago…".

## 4. Gates

Fresh anonymous clone, npm ci, trial tree.

| Gate | Result |
| --- | --- |
| npm run green | exit 0; 1786 pass / 0 fail; check:floor OK (pass 1786, floor 1786); eslint 0; check:state OK; check:law OK; check:diff findings 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 431 modules, 1447 dependencies, 0 violations |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| Focused tests, 5 files | 29 pass / 0 fail |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at 0 resizes at 390 and 360 |
| f4b1, solo, after b2s | exit 0; 14 ok; SMOKE PASS |

EA's gate claims match these reruns.

## 5. Visual check

Google Chrome 157.0.8103.78, headless, mobile touch. Viewports 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1. New Demo project, with Wide Wall 80×32 and Tall Pine 32×40 added to the project for the check. Shots are in the SB-1b1 QA shots folder beside this review.

All 36 panel views (3 recipes × 4 panels × 3 viewports) decoded with **0 pixel mismatches** against an integer nearest-neighbour upscale of the matching debug panel. Header text is the real size: 23×30, 80×32 and 32×40.

| Viewport | Tabs | Smallest control | 23×30 Silhouette / Grey / Onion | 23×30 1× / 4× | Wide stage | Wide Silhouette | Wide stacked 1× / 4× |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 175×44 | 48×44 | 92×120 | 116×120 | 338 | 4×, 320×128 | 320×161 |
| 360×800 DPR 3 | 160×44 | 48×44 | 92×120 | 116×120 | 308 | 3×, 240×96 | 320×161 |
| 360×800 DPR 1 | 160×44 | 48×44 | 92×120 | 116×120 | 308 | 3×, 240×96 | 320×161 |

- 0 controls under 44 px, 0 overlaps, 0 controls outside the viewport, no page scroll, no thumb bar on Debug, 0 page or console errors.
- Tall Pine 32×40 draws at 4×, 128×160, and fits the stage.
- Keyboard at all 3 viewports: ArrowLeft selects Sketch and moves focus there, ArrowRight and End select Debug, Home selects Sketch. First Escape closes the picker only; second Escape closes the Sketchbook. Tab from the last Sketchbook control wraps to the close button; Shift+Tab from the first wraps to Roll 4 Variants.
- EA's six PNGs are byte-identical to QA's matching shots.
- Idle: 0 requestAnimationFrame, 0 setTimeout and 0 setInterval calls while Debug is open, and still 0 after 30 tab and panel switches. JS heap did not grow (24.0 MiB before, 16.3 MiB after). OPFS snapshot of 30 files is identical before and after Debug panel, recipe and close actions.

## 6. Scroll position on panel switch

Vertical scroll is kept. At 360×800, a 40×140 recipe draws Silhouette and Grey at 160×560 in a 308×499 stage. scrollTop set to 61 stayed 61 after switching to Grey and back to Silhouette.

Horizontal scroll is not kept across a panel that cannot scroll.

Repro, 360×800 DPR 3 or DPR 1:

1. Open Bake Sketchbook, pick Wide Wall 80×32, open Debug, choose 1× / 4×. The stacked panel is 320×161 in a 308-wide stage.
2. Set .sb-stage scrollLeft to 12.
3. Tap Onion. Onion is 240 wide, so the stage clamps scrollLeft to 0.
4. Tap 1× / 4× again. scrollLeft is **0**, not 12.

The same loss happens after Silhouette. Tapping the already selected 1× / 4× chip keeps 12, so restore itself works when the saved offset is not overwritten. The cause is that each repaint captures the current stage scroll, including a value the browser has clamped, and that replaces the offset saved before the switch.

This fails Done means 7 and SB-1b1-UX4: switching panels must not reset the preview's scroll position.

## 7. 80×32 at 360

**Acceptable. Not a must-fix.**

At 360 the stacked 1× / 4× panel is 320 CSS px wide inside a 308 px stage, so .sb-stage has 12 px of horizontal overflow (scrollWidth 320, clientWidth 308). At 390 the stage is 338 and the same panel fits, with no overflow.

- UX2 says 1× / 4× stays at native scale. Shrinking it to fit would break that ruling. A 12 px scroll is the consequence of keeping native pixels.
- At scrollLeft 0 the left edge of the panel is visible, about 1 px inside the stage. The overflow is on the right. The right side of the 4× view is visibly cut off, which is a cue that more of the panel is there. No scrollbar is painted in the headless shots.
- CDP touch emulation: a horizontal swipe on the stage moves scrollLeft from 0 to 12. After that, the canvas left is −11 and the right edge is at 309, so the hidden right edge is reachable. The swipe does not move the page.

## 8. Docs patch

checklist-tick-sb-1b1-after-merge.patch, sha256 9c81fe8efbc37c8550ce2cb6b68a474e6725a399c621a38ab6a81b62bfa6071b. git apply --check succeeds on the base. It ticks SB-1b1 with placeholders PR #<PR> and <SHA>, and FLOOR 1786. Fine as a post-merge patch, applied only after SB-1b1 merges, with the real PR and commit filled in.

## Must-fix

1. **Panel switch loses horizontal scroll.** Done means 7 and SB-1b1-UX4 require the preview scroll to survive a panel switch. Repro in section 6: at 360, scroll the wide 1× / 4× panel to scrollLeft 12, switch to Onion or Silhouette, switch back, and scrollLeft is 0. Keep the saved offset when the current panel clamps it, and restore it when a later panel can scroll that far.

## Notes

- The guide and paste say set TMPDIR to the system temp folder. That is an environment instruction for the builder, not a product path.
- The wide 80×32 and tall 32×40 recipes are QA fixtures derived from shipped recipes, not shipped files. The wide bake keeps the Pagoda foot, so the stretched result shows extra fragments. That does not affect the scale, size or scroll checks.
- Recipe-button truncation remains parked, as ruled.
