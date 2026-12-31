# Step SB-1b1 r2 Build Review — ChatA handback, Sketchbook Debug tab

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Branch:** step/sb-1b1-r2-chatA
- **Tip:** c6e6fe88242a3a6ce12b809c8e0d34fae8bcd886 (tree 608d0877bf867f2fe30ed0a63f403629f7e26721)
- **Code head:** f2e5ffc4c722772561b2877437324ea30b49ef58 (tree 75b4d91199f9e18c235fab1e00659f06f591896a)
- **Base:** origin/main 8171c5bb0238142977677dcaa8d97df889412ae4
- **Kit review:** step-sb-1b1-r1-kit-review-v2.md, sha256 094573a436085728aa36eae3ab90010ed3be5f5e01afadaacc61fcef30fa0cef

## Verdict

**OK.** No must-fix.

The code diff is byte-identical to the passed v2 kit diff. All gates pass, and the Debug tab keeps its scroll position across panel switches. All 48 QA screenshots are pixel-identical to the v2 kit review.

## 1. History and scope

| Check | Result |
| --- | --- |
| Commits | Exactly 2: code commit f2e5ffc4 on 8171c5bb, then handback commit c6e6fe88 |
| Code diff | 9 files, +366 −19. The full diff is byte-identical to sb-1b1-v2/sb-1b1-reference.diff (0e962fe6…). No src/ edits |
| Tip | Adds only 27 files under handback/step-sb-1b1/r2/: HANDBACK.md, changed-files.txt, stat.txt and 24 PNGs |
| Kit commit | cc7ef9c2..8171c5bb adds only the guide step-sb-1b1.md (a0a95e88…) and the two kit reviews, 864 lines. All three match the reviewed files byte for byte |
| Trial tree from code | Removing the guide and both kit reviews from the code tree gives 1383bd1cc0c082b70369561b0803d9a5d17d1a90 |
| Trial tree from kit | Applying the kit diff to cc7ef9c2 gives the same 1383bd1cc0c082b70369561b0803d9a5d17d1a90. All 9 files match in mode and blob |
| 7 pins | 7/7 unchanged at the permanent blobs: 4977e22c, 879c838a, 04c152c4, 6fa4688e, 6c78dd73, 85b42f99, 31fad1cf |
| Merge | origin/main is an ancestor of the tip. merge-tree gives 608d0877bf867f2fe30ed0a63f403629f7e26721, a fast-forward |
| Step size | 385 changed lines (+366 −19) against 8171c5bb, inside the 400 hard cap |
| FLOOR | 1787 |

No new clock, entry or pack. No requestAnimationFrame, timer or interval was added. No scope creep.

## 2. Handback PNG size

The 24 PNGs total **1,608,974 bytes** (1,571 KiB, 1.53 MiB): 8 at 360×800, 8 at 1080×2400 and 8 at 1170×2532.

Committing PNGs in handbacks is **not new**. The base already had 233 PNGs under handback/, totaling 13,952,335 bytes, in 33 folders. For example, handback/step-f4a-tools/r1/shots contains 28 PNGs totaling 1,938,445 bytes. The guide's handback item names only HANDBACK.md, changed-files.txt and stat.txt, but it does not forbid extra screenshots, and step-size excludes handback/. No repo check or law forbidding these images was found. The images still add 1.53 MiB to git history. Not a must-fix.

## 3. Gates

Fresh anonymous clone, npm ci, run on the tip.

| Gate | Result |
| --- | --- |
| npm run green | exit 0; 1787 pass / 0 fail; check:floor OK (pass 1787, floor 1787); eslint 0; check:state OK; check:law OK; check:diff findings 0 (base 8171c5bb) |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 431 modules, 1447 dependencies, 0 violations |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| Focused tests, 5 files | 30 pass / 0 fail |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at 0 resizes at 390 and 360 |
| f4b1, solo, after b2s | exit 0; 14 ok; SMOKE PASS |

## 4. M1 scroll intent and keyboard

Google Chrome 157.0.8103.78, headless, mobile touch. Positions are [left, top].

| Check | 360×800 DPR 3 | 360×800 DPR 1 | 390×844 DPR 3 |
| --- | --- | --- | --- |
| Wide Wall 80×32, 1× / 4×, set left to 12 → Onion → back | [12, 0] → [0, 0] → **[12, 0]** | same | [0, 0] → [0, 0] → [0, 0] |
| Wide Wall, set left to 12 → Silhouette → back | [12, 0] → [0, 0] → **[12, 0]** | same | [0, 0] throughout |
| Wide Wall, touch swipe → Onion → back | [12, 0] → [0, 0] → **[12, 0]** | same | [0, 0] throughout |
| Wide Wall, touch swipe → Silhouette → back | [12, 0] → [0, 0] → **[12, 0]** | same | [0, 0] throughout |
| 40×140, set top to 61 → Grey → Silhouette → Onion → 1× / 4× → Silhouette | **[0, 61]** on every panel | same | **[0, 17]** on every panel |
| Sketch then Debug; Pagoda then Wide Wall | [12, 0] | [12, 0] | [0, 0] |
| Close and reopen | **[0, 0]**; Sketch tab; Debug starts on Silhouette | same | same |

At 390, the 320 px Wide Wall panel fits in the 338 px stage, so setting 12 gives 0. The 40×140 vertical position clamps from 61 to 17. Both match the handback.

Keyboard at all three viewports: ArrowLeft selects Sketch, End selects Debug, Home selects Sketch and ArrowRight selects Debug, moving focus to the selected tab each time. Tab and Shift+Tab wrap within the Sketchbook, and both stay inside the recipe picker. The first Escape closes only the picker; the second closes the Sketchbook.

## 5. Visual check

48 panel views: Pagoda and Kasuga 23×30, Wide Wall 80×32 and Tall Pine 32×40, 4 panels each, at 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1. Shots are in sb-1b1-build-qa-shots beside this review.

- **48/48 screenshots are pixel-identical** to the v2 kit-review shots.
- Every canvas matches its decoded integer-scaled panel: **0 pixel mismatches**.
- Every control is at least 44 px; the smallest is 48×44. Tabs are 175×44 at 390 and 160×44 at 360.
- No overlap, no control outside the viewport, no page scroll, no thumb bar or reference strip on Debug, no page errors and no console errors.

The 24 handback PNGs match real renders of the named recipe, panel and viewport. With default fonts they differ from QA's screenshots because the builder used a different font. With a temporary DejaVu Sans override in QA's browser, **all 8 DPR 1 handback PNGs are pixel-identical** to the rendered page. At DPR 3, the remaining differences in all 16 images are confined to text and icon glyphs; the stage area has **0 differing pixels in all 24** handback PNGs, even against QA's default screenshots. No product defect.

## 6. Idle and leaks

At 360×800 DPR 3, after warmup, after 60 switches and after another 60 switches, idle periods of 1 second recorded **0 animation frames, 0 timeouts and 0 intervals**. After garbage collection, all three samples had **1 document, 1,064 DOM nodes and 52 event listeners**. The current stage had exactly one scroll listener. JS heap was 6.99, 7.00 and 7.02 MiB. The scroll position stayed [12, 0], and OPFS contents were unchanged.

## 7. Handback docs

No blocking drift. HANDBACK.md, changed-files.txt and stat.txt agree with git on commits, trees, files, step size, pins and hashes. changed-files.txt matches git diff --name-status, and stat.txt matches git diff --stat. All listed sha256 values and blobs match the files. The eight b2s lines quoted in the handback are identical to QA's run. The 1,249 lines counted against cc7ef9c2 are the 385 product lines plus 864 lines of kit docs. The remote gh-pages tip is still d1ba6d57, as the handback says.

All 27 handback files pass box-paths, and a raw grep finds no box paths in any of them. The PNGs contain only image chunks (IHDR, IDAT, IEND), with no metadata.

## Must-fix

None.

## Notes

- **Resize loses the saved position**, as accepted in the kit review and acknowledged in the handback. At 360×800, scrolling Wide Wall 1× / 4× to [12, 0], resizing to 390×844 and resizing back gives [0, 0]. Not a blocker for this build.
- HANDBACK.md line 59 says the 360 shot shows the truncated name as "Stone Lante…". The builder's own 360 shots show "Stone Lantern (…", as the font there allows. The name is truncated by the existing ellipsis in both environments. Wording only.
- HANDBACK.md line 3 calls 8171c5bb "the SB-1b1 r2 kit commit". That commit's subject and the committed reviews call it r1; r2 is the builder branch name. The commit hash is correct.
- HANDBACK.md line 6 repeats the earlier wording error: on the code commit, the code tree is git rev-parse HEAD^{tree}. From the tip, it is HEAD^^{tree}. The recorded tree is correct.
- HANDBACK.md line 22 attributes the older 430-module dependency count to the guide. The guide does not state that number; the previous AR-1b build review recorded 430 modules. The current count, 431 modules and 1,447 dependencies, is correct.
- The builder ran its gates without rerunning npm ci. QA ran a fresh npm ci on the tip and got the same results.
- Apply the SB-1b1 checklist tick only after SB-1b1 has merged.
