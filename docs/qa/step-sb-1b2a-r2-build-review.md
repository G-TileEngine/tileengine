# Step SB-1b2a r2 Build Review — ChatA handback, Sketchbook Palette tab part A

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Branch:** step/sb-1b2a-r2-chatA
- **Tip:** 278302e1712d93a0cad86c75fb3af7ce5d5dadb5 (tree 311c03acc04d0b88ad91c546a678965aa0ba177c)
- **Code head:** a89e756cca626daf54532a925081b431478b6e08 (tree 3df3cd26a8c79bae42fb4e3ac5823746d75474a1)
- **Base:** origin/main 323d0254e807c42a0a8ab2beb4a4af90ec416b48
- **Kit review:** step-sb-1b2a-r2-kit-review.md, sha256 afa67dd62150802ef5211cf8c13a0a1c60dd1a2702b504f8b395b26267b464da

## Verdict

**OK TO OPEN PR & MERGE.** No must-fix.

The code diff is byte-identical to the passed v2 kit diff and maps exactly to the kit's trial tree. All gates, smoke tests and UI checks pass. The builder's notes are a font difference, uncollected heap and non-blocking handback wording drift.

## 1. Refs, history and tree mapping

| Check | Result |
| --- | --- |
| Remote refs | main 323d0254e807c42a0a8ab2beb4a4af90ec416b48; gh-pages d1ba6d570ada9bb02cd916067ec0ef78e9d243c7; branch tip 278302e1712d93a0cad86c75fb3af7ce5d5dadb5 |
| Commits | Exactly 2: code commit a89e756c on 323d0254, then handback commit 278302e1 |
| Code diff | 10 product files, all mode 100644, +319 −30. Byte-identical to sb-1b2a-v2/sb-1b2a-reference.diff (01474953…). No src/ edits |
| Tip | Adds only 15 files under handback/step-sb-1b2a/r2/: HANDBACK.md, changed-files.txt, stat.txt and 12 PNGs |
| Kit commit | 323d0254, on d7d8e215, adds the guide and two kit reviews, identical to the reviewed copies, and applies the v2 plan-split patch identically |
| Trial tree | Removing docs/maker/steps/step-sb-1b2a.md, docs/qa/step-sb-1b2a-kit-review.md and docs/qa/step-sb-1b2a-r2-kit-review.md from the code tree, then restoring docs/maker/phase-1c4-slice-plan.md and docs/maker/phase-1c4-checklist.md from d7d8e215, gives exactly **c61e59ccef8d20ebc90e1f4152dc6acffa680c40** |
| Symlinks | No symlink added. The only symlink is the pre-existing tools/maker/catalogue.json |
| Step size | 349 changed lines (+319 −30) against 323d0254, inside the 400 hard cap |
| FLOOR | 1787 → 1790 |
| 7 pins | 7/7 unchanged: 4977e22c, 04c152c4, 879c838a, 6fa4688e, 6c78dd73, 31fad1cf, 85b42f99 |
| Merge | origin/main is an ancestor of the tip. merge-tree gives 311c03acc04d0b88ad91c546a678965aa0ba177c, a fast-forward |

The handback's 12 PNGs total 1,093,895 bytes. They decode at the expected sizes: four each at 1170×2532, 1080×2400 and 360×800. They contain only IHDR, IDAT and IEND chunks.

## 2. Gates

Fresh anonymous clone with the temporary directory set beside the clone, run on the tip using QA's own scripts.

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0; 1790 tests, 1790 pass, 0 fail, 0 cancelled, 0 skipped; check:floor OK (pass 1790, floor 1790) |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| npm run lint (eslint --max-warnings 0 .) | exit 0 |
| bash scripts/check-law.sh | exit 0; check:law OK (src) |
| npm run check:state | exit 0; check:state OK (src) |
| npm run check:diff | exit 0; check:diff findings 0 (base 323d0254) |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 432 modules, 1452 dependencies, 0 violations |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at **0 resizes at 390 and at 360** |
| f4b1, solo, after b2s | exit 0; 14 ok; SMOKE PASS |

The builder's 4 resizes occurred only in its earlier shared run. The solo run did not reproduce them. All 8 quoted b2s lines are identical to QA's run.

## 3. UI

Google Chrome 157.0.8103.78, headless, mobile touch. QA used its own six-colour reference picture. Shots are in sb-1b2a-build-qa-shots beside this review. QA decoded and viewed its screenshots and all 12 builder PNGs.

| Viewport | Tabs | Empty controls | Loaded controls | Cleared | Undo controls | Guide default |
| --- | --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 115.33×44 | 5 | 12 | 5 + Undo | 12 | Off |
| 360×800 DPR 3 | 105.33×44 | 5 | 12 | 5 + Undo | 12 | Off |
| 360×800 DPR 1 | 105.33×44 | 5 | 12 | 5 + Undo | 12 | Off |

- In empty, loaded, cleared and undo states at all three viewports: **0 controls under 44 px, 0 overlap** (including the undo toast), **0 page errors and 0 console errors**, no page scroll, no sheet overflow, 0 controls outside the viewport or sheet, and 0 disabled controls.
- All 12 QA Palette screenshots are **pixel-identical** to the corresponding kit-review screenshots.
- All 12 builder PNGs show the correct empty, loaded, cleared and undo states. They differ in pixels because the builder used a different font and a different reference picture.
- Guide on Sketch defaults to Off after loading. Guide On and the selected first ramp persist across a switch to Debug and back. Clear immediately empties Palette and shows "Reference cleared · Undo". Undo restores the reference, Guide On and the selected first ramp at all three viewports.
- Go to Sketch switches to Sketch and pulses Change once without opening the picker. Under reduced motion the animation is none and Change has a solid 3 px gold outline.
- Keyboard at all three viewports, starting on Palette: ArrowRight → Debug; ArrowLeft → Palette; ArrowLeft → Sketch; End → Debug; Home → Sketch; ArrowLeft from Sketch → Debug; ArrowRight from Debug → Sketch. Focus follows the selected tab every time.
- OPFS contents were unchanged.

### Stone ramp highlight on Sketch

Stone Lantern (Pagoda), stone ramp, 4× zoom, with normal and reduced motion:

| Viewport | Motion | Expected outline pixels | Changed pixels | Unexpected | Static after 700 ms | After deselect |
| --- | --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | normal | 566 | 566 | 0 | yes | original image |
| 390×844 DPR 3 | reduced | 566 | 566 | 0 | yes | original image |
| 360×800 DPR 3 | normal | 566 | 566 | 0 | yes | original image |
| 360×800 DPR 3 | reduced | 566 | 566 | 0 | yes | original image |

The gold outline follows only the boundaries of stone pixels and stays inside the stage. Screenshots taken 700 ms apart are identical, and there are 0 running animations. The rendered colours are the specified gold blend within one level of rounding; 50 corner pixels, where two edges meet, receive the same gold blend twice and are slightly stronger. The only console warnings in these highlight runs were Chrome's readback warnings caused by QA's own repeated getImageData calls.

## 4. Builder notes

### Back button

The difference is caused by **DejaVu Sans**, not Liberation Sans, and is not a defect.

| Font | Back button at all 3 viewports |
| --- | --- |
| QA default (the page asks for Segoe UI, system-ui, -apple-system, sans-serif; Chrome renders the arrow with Arimo) | 48×44 |
| DejaVu Sans | **45.41×44**, exactly the builder's size |
| Liberation Sans | 48×44 |

The pre-existing button sizes itself to its content. It is at least 44×44 in every case.

### Heap and Law 13

At 360×800 DPR 3, with forced garbage collection before each sample:

| Sample | Heap | DOM nodes | Event listeners |
| --- | --- | --- | --- |
| Palette loaded | 5.89 MiB | 694 | 48 |
| After 30 Sketch/Palette switches | 6.06 MiB | 694 | 48 |
| After 30 more Debug/Palette switches | 6.13 MiB | 694 | 48 |

This matches the kit review (5.87 → 6.10 → 6.12 MiB). The builder's 14.88 → 16.02 → 18.99 MiB was read without forced collection and is not a leak.

Clear keeps one reference until Undo, the end of the existing 6000 ms toast, dismissal of the toast, or closing the Sketchbook. Weak references show the cleared reference, its extracted data and its thumbnail still alive while the toast is visible. **All are released** after the toast expires, after closing the Sketchbook while the toast is visible, and after swiping the toast away. Four further load, clear and close cycles also released every reference. Law 13 holds.

### CSS wording

Drift, non-blocking. tools/maker/app.css changed by **+25 −1**, exactly as in the passed trial tree. HANDBACK.md line 100 states without qualification, "CSS was not edited." Lines 61 and 64 also say "CSS was not changed", in the narrower context of the back-button width and the existing toast.

## 5. Idle and build law

Idle 1-second periods on loaded Palette at all three viewports, and before and after switching and repeated clearing, recorded **0 animation frames, 0 timeouts and 0 intervals**. The diff adds no requestAnimationFrame, interval or clock. The only added setTimeout is the reuse of the existing 6000 ms toast timer, which is cleared on Undo and on closing. No copied chess tree, no new entry or pack, and no scope creep into SB-1b2b.

## 6. Handback docs

All 15 handback files pass box-paths, including when the PNGs are copied to files with a text extension, and a raw grep finds 0 box paths. changed-files.txt and stat.txt match git. All recorded commits, trees, sha256 values and blobs match.

## Must-fix

None.

## Notes

- **CSS drift:** HANDBACK.md line 100 says "CSS was not edited." This is inaccurate as a description of the step, because app.css is +25 −1. Line 61 says CSS was not changed to chase the back-button numbers, and line 64 says CSS was not changed in the paragraph about the existing toast at 360. Those two narrower statements are readable as referring to extra edits made by the builder. The CSS itself is the approved trial CSS. Correct the wording in a later docs update; no product rework is needed.
- With DejaVu Sans at 360, the two column headings "FROM REFERENCE · 6 RAMPS" and "NEAREST LOCKED" are only 3.47 px apart; with QA's default font the gap is 44.34 px. The builder's font also wraps the guide label onto three lines, truncates shirt_green to "shirt_gr…" and wraps the toast message. Nothing overlaps and all text remains readable. Non-blocking cosmetic point for a later UI pass.
- Repeatedly closing and reopening the Sketchbook increases detached DOM nodes by about 73 and adds one event listener per cycle; attached DOM stays constant. **This already exists on main 323d0254**: after 8 plain close/reopen cycles, main went from 483 to 1,051 nodes and this build from 485 to 1,069, both from 44 to 52 listeners. The references themselves are released. Not caused by this step; worth a separate investigation.
- HANDBACK.md line 6 repeats the earlier wording error: on the code commit, the code tree is git rev-parse HEAD^{tree}. From the tip, it is HEAD^^{tree}. The recorded tree is correct.
- HANDBACK.md line 66 says no new setTimeout was added. Read as no new timer mechanism, this is consistent; the diff does add a reuse of the existing toast timer, as line 64 and the code show. Minor wording only.
- In f4b1, checks 3 and 5 report 11 chunk draws at both widths in QA's run, against the builder's 13 at 390 and 12 at 360. Both runs pass all 14 checks, with 0 chunks lightening the board.
- The builder ran its gates without rerunning npm ci. QA ran a fresh npm ci on the tip.
- Apply the checklist tick only after SB-1b2a has merged.
