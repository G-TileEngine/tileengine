# Step SB-1b1 r1 Kit Re-review — v2, Debug tab scroll fix

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Previous review:** step-sb-1b1-r1-kit-review.md, sha256 6a3a105094024e93a9b242b835ff143489110dca60f95350da1f46647ae6314b
- **Kit:** sb-1b1-v2
- **Base:** origin/main cc7ef9c2904393fcfe42ed53b4e81db9894a35a8

## Verdict

**OK TO SEND.** No must-fix. M1 is fixed: switching Debug panels keeps the saved horizontal and vertical scroll.

## 1. Kit, base and tree

- SHA256SUMS is ee771e8370dabf9486ee7f792cdaccc9a2d5f9ab0025cb94b4c82157be60ccb3; all 9 entries verify. The r1 kit folder is unchanged and still verifies against 60796fcd….
- step-sb-1b1.md: 644 lines, a0a95e883f3873dc3c7abc1c0af18507f9d5559990a2ef6d4a8a248bdca85f11.
- paste-chatA.txt: 2bf9bbef9f479bf735df24ca62d9c612547e97c3ce3b787bf5e8e24cb50ed74c.
- sb-1b1-reference.diff: 0e962fe6a0092342082c9a108dc698c2a6ab4b896abe6973dd1aeb2d8439f987, identical to the diff embedded in the guide.
- origin/main has not moved; it is still cc7ef9c2.
- Fresh anonymous clone plus the v2 diff gives trial tree **1383bd1cc0c082b70369561b0803d9a5d17d1a90**. All 9 file blobs match the guide.
- Step size **385 changed lines (+366 −19)**, 9 files. Above the 350 target, 15 lines under the 400 hard cap. FLOOR **1783 → 1787**.
- No src/ edits. 7/7 permanent pins unchanged.
- The delta from the r1 trial tree 98ffc03f to v2 is byte-identical to the supplied r1-to-v2 diff.

## 2. Gates

| Gate | Result |
| --- | --- |
| npm run green | exit 0; 1787 pass / 0 fail; floor 1787; eslint 0; check:state OK; check:law OK; check:diff findings 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 431 modules, 1447 dependencies, 0 violations |
| Both tsc runs | exit 0 |
| Focused tests, 5 files | 30 pass / 0 fail; the new test file has 4 tests |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at 0 resizes at 390 and 360 |
| f4b1, solo, after b2s | exit 0; 14 ok; SMOKE PASS |

## 3. M1 and edge cases

Google Chrome 157, mobile touch. The following results were the same at 360×800 DPR 3 and DPR 1. Positions are [left, top].

| Check | Result |
| --- | --- |
| M1, set scrollLeft to 12 on Wide Wall 1× / 4× → Onion → back | 12 → 0 → **12** |
| M1, set scrollLeft to 12 → Silhouette → back | 12 → 0 → **12** |
| M1, CDP touch swipe to 12 → Onion → back | 12 → 0 → **12** |
| M1, CDP touch swipe to 12 → Silhouette → back | 12 → 0 → **12** |
| Touch swipe back to 0, then switch away and back | stays **0** |
| Restore events | Detached stages and events that match the restored position are ignored. After clamped intermediate panels, 1× / 4× still shows 12 |
| 40×140, scrollTop 61 | **61** kept across Silhouette, Grey, Onion and 1× / 4×, both by setting the value and by touch |
| Both axes, 80×200 | 1× / 4× at [12, 61]. Silhouette can scroll only vertically and showed [0, 61]. A vertical touch moved it to 36. Back on 1× / 4×: **[12, 36]** |
| Reverse axis | From [12, 30] to the horizontal-only Wide Wall, changing left to 6 and returning to 80×200 gave **[6, 30]** |
| Rapid switching | 40 consecutive switches in one task; every return to 1× / 4× was 12 |
| Recipe switch | 12 → Pagoda shows 0 because it fits → back to Wide Wall shows **12**. Another 80×32 recipe also shows 12 |
| Close and reopen | **[0, 0]** after the close button and after Escape |
| Keyboard | ArrowLeft, ArrowRight, Home and End select the right tab and move focus. Tab and Shift+Tab stay in the picker and in the Sketchbook. Escape closes the picker, then the Sketchbook |
| Resize 360 → 390 → 360 | **Saved position is lost** if the larger viewport clamps it. See notes |

## 4. Ruling and laws

The guide and paste label SB-1b1-R1 as an **EA ruling**. SB-1b1-UX1..4 remain UX rulings.

- Law 12: one saved {left, top} intent; the default is the frozen named constant SB_DEBUG_DEFAULTS.defaultScroll = {left: 0, top: 0}. check:diff findings 0.
- Each scroll event writes only the axis that differs from the position shown after restore. Repaint writes the stage, not the intent.
- Law 13: the module holds one current stage reference and one shown position. Both are replaced on mount; the stage reference is cleared when the Sketchbook is closed. Only one stage is connected, and it has one scroll listener.
- No requestAnimationFrame, timer, interval or loop was added.

Idle and leaks at 360×800 DPR 3: 0 animation frames, 0 timeouts and 0 intervals while idle, before and after switching. After garbage collection, 572 DOM nodes and 46 event listeners were counted after warmup, after 60 switches and after another 60 switches. JS heap was 6.55, 6.60 and 6.66 MiB. OPFS contents were unchanged.

## 5. Visual check

48 panel views: Pagoda and Kasuga 23×30, Wide Wall 80×32 and Tall Pine 32×40, 4 panels each, at 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1. **0 pixel mismatches** against the decoded integer-scaled panels. Every control is at least 44 px; the smallest is 48×44. Tabs are 175×44 at 390 and 160×44 at 360. No overlap, no page scroll, no thumb bar on Debug, no errors.

All 36 screenshots that exist from the r1 review are pixel-identical to v2. CSS is unchanged. Shots are in sb-1b1-v2-qa-shots beside this review.

## 6. Size and scope

Growth from 325 to 385 is **+60 lines**: +11 product lines and +49 test lines. FLOOR stays two counted lines.

| From r1 to v2 | Counted lines |
| --- | --- |
| tools/maker/sketchbook.ts | +11 (58 → 69) |
| tools/maker/sketchbook-debug.ts | +1 |
| tools/maker/home.ts | −1 |
| tests/tools/sb-1b1-debug-tab.test.ts | +49 |

Same 9 files. All changes implement, remove the old capture code for, or test the scroll fix. No scope creep.

## 7. Docs, paste and tick patch

No drift found. The guide, paste and code agree on the base, branch, handback folder, 9 files, 385 lines, FLOOR 1787, 30 focused tests and the scroll behaviour. The paste quotes the v2 guide's line count and sha256. The scroll values in the guide's table match QA's measurements.

Docs tick v2: checklist-tick-sb-1b1-after-merge.patch, sha256 78bd549b0b097c82b488eb585b8df04ad6ef08b67636981bbdb79ac5945964fd; its SHA256SUMS is 70273dec8258e5e11b4dedb35ccaa419a9db2170f9ff620bcc9d0dfa3f96f47e and verifies. It applies to the base. The only change from the previous tick is FLOOR 1786 → 1787. Apply it only after merge and fill in the PR number and commit.

## Must-fix

None.

## Notes

- **Resize loses the saved position.** Repro: at 360×800, scroll Wide Wall 1× / 4× to [12, 0] by touch or by script. Resize to 390×844; the panel fits and the browser clamps to 0 and fires a scroll event. Resize back to 360×800; the position is [0, 0]. The 40×140 recipe at [0, 61] becomes [0, 17] at 390×844 and stays [0, 17] back at 360. A resize that does not clamp keeps the position. The scroll listener treats every change on the current stage as user input, including a clamp caused by resizing. This also happened in QA's rerun of r1, so it is not a regression. The original M1 and Done means 7 concern switching panels, which now works. While the larger viewport is shown, the whole panel or more of it is visible. Follow-up for a later slice if EA wants the intent to survive rotation as well.
- If a script sets the scroll position and switches panels in the same JavaScript task, before the browser delivers the scroll event, that last change is not recorded. A switch 60 ms after scrolling recorded it.
- **Branch naming, note only.** The guide and paste use step/sb-1b1-r2-chatA and handback/step-sb-1b1/r2/. This is the rework round of the r1 kit, and no r1 branch exists on the remote, so step/sb-1b1-r1-chatA and handback/step-sb-1b1/r1/ would keep the builder's first submission named r1. The current names are consistent with each other and mark the reworked kit, so either is workable. Do not change only one of the guide, paste or handback folder.
- The 80×32 horizontal overflow at 360 remains acceptable, as in the previous review.
