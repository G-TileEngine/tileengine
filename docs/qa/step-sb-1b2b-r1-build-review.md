# Step SB-1b2b r1 Build Review — ChatA handback, Palette tab part B

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Branch:** step/sb-1b2b-r1-chatA
- **Tip:** f03ebe8a15554cd8934b3fd0f1a5ac4ef54e3065 (tree 1e3fd4787a252627fa1d2d63d5859081da143c3e)
- **Code head:** 0b6050b34a18615cf2634c51cff6f1954f817727 (tree 34a4dc137319d696d1bd27747901a3953e619210)
- **Base:** origin/main 47d0efa20411d4aaab0cad051005b917e8912530, parent ff31ea7fceda8e9290ffab25ad653a34e5ff9046
- **Kit review:** step-sb-1b2b-r2-kit-review.md, the passed v4 kit

## Verdict

**OK TO OPEN PR & MERGE.** No must-fix.

The code diff is byte-identical to the passed v4 kit diff. Removing the three kit docs from the code-head tree gives the kit trial tree. All gates, smoke tests, UI checks and release-once checks pass. The handback's claims match the code. The back-button width difference is the DejaVu Sans fallback.

## Must-fix

None.

## 1. Refs, history and tree mapping

| Check | Result |
| --- | --- |
| Remote refs | main 47d0efa20411d4aaab0cad051005b917e8912530; gh-pages d1ba6d570ada9bb02cd916067ec0ef78e9d243c7; branch tip f03ebe8a15554cd8934b3fd0f1a5ac4ef54e3065 |
| Commits | Exactly 2 on main: code commit 0b6050b3 on 47d0efa2, then handback commit f03ebe8a. Tip tree 1e3fd478…, code tree 34a4dc13… |
| Kit commit | 47d0efa2 adds only docs/maker/steps/step-sb-1b2b.md, docs/qa/step-sb-1b2b-kit-review.md and docs/qa/step-sb-1b2b-r2-kit-review.md. All three are identical to the reviewed copies |
| Trial tree | Removing those three docs from the code-head tree gives exactly **aaeda838aa024a084e2710e69172b19e458ebbbc** |
| Product diff | 6 files, all mode 100644. Byte-identical to sb-1b2b-v4/sb-1b2b-reference.diff, including the index lines. Blobs match the guide Files table and the handback |
| Scope | No src/, docs/ or data/ change beyond the kit docs already on main. Tip adds only 18 files under handback/step-sb-1b2b/r1/: HANDBACK.md, changed-files.txt, stat.txt and 15 PNGs |
| Symlinks | No symlink added. The only symlink is the pre-existing tools/maker/catalogue.json |
| Step size | step-size.sh: **379 changed lines (+326 −53)** against 47d0efa2 |
| FLOOR | 1790 → 1796 |
| 7 pins | 7/7 unchanged: 4977e22c, 04c152c4, 879c838a, 6fa4688e, 6c78dd73, 31fad1cf, 85b42f99 |
| Merge | origin/main is an ancestor of the tip. merge-tree gives 1e3fd4787a252627fa1d2d63d5859081da143c3e, a fast-forward |

The 15 builder PNGs total 1,702,132 bytes and decode at 1170×2532, 1080×2400 and 360×800, five at each viewport. They contain only IHDR, IDAT and IEND chunks.

## 2. Gates

Fresh anonymous clone, temporary directory beside the clone, Chrome from the system binary, on the tip. QA's own scripts.

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0; 1796 tests, 1796 pass, 0 fail; check:floor OK (pass 1796, floor 1796) |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| npm run lint | exit 0 |
| bash scripts/check-law.sh | exit 0; check:law OK (src) |
| npm run check:state | exit 0; check:state OK (src) |
| npm run check:diff | exit 0; findings 0 (base 47d0efa2) |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 432 modules, 1452 dependencies, 0 violations |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at **0 resizes at 390 and at 360** |
| f4b1, solo, after b2s | exit 0; 14 ok; SMOKE PASS |

## 3. UI

Google Chrome 157.0.8103.78, headless, mobile touch. QA used its own reference picture. QA decoded and viewed its screenshots and all 15 builder PNGs.

| Viewport | Empty controls | Accordion | Loaded controls | Smallest control | Back button |
| --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 7 | 38 rows, 5 used, inner 148/1374 | 14 | 48×44 | 48×44 |
| 360×800 DPR 3 | 7 | 38 rows, 5 used, inner 148/1374 | 14 | 48×44 | 48×44 |
| 360×800 DPR 1 | 7 | 38 rows, 5 used, inner 148/1374 | 14 | 48×44 | 48×44 |

- 0 page errors, 0 console errors, 0 disabled controls, 0 controls under 44 px, 0 overlapping control pairs, 0 controls outside the viewport, no page scroll, no sheet overflow.
- Used ramps on Pagoda: leaf, glass, stone, glow, petal_pink.
- Accordion focus: Enter opens, Space closes, Enter opens again, and focus stays on sb:pal:lock at all three viewports.
- Copy toast "Copied 38 ramps for AI." and "Copied 6 ramps for AI." has **0 Undo buttons**.
- Inline fallback, clipboard rejected and execCommand false: the textarea is read-only, the message is "Select and copy the ramps below.", and there is no toast. The ramp list scrollTop is kept: **33 → 33** at 390 and **70 → 70** at both 360 viewports.
- "Deleted · Undo" shows **1 Undo button, 75×48**, at all three viewports. Undo restores "My game" and the toast goes away.
- Sketch recipe button is **48 px** high, and "Stone Lantern (Pagoda)" has **0 px** horizontal clip at all three viewports. The name wraps inside the button.
- Idle: 0 animation frames, 0 timeouts and 0 intervals on the empty Palette, and again after the copy toast expires. While a toast is showing, the one live timeout is the existing 6000 ms toast timer.
- The 390 and 360 DPR 3 empty QA screenshots are pixel-identical to the v4 kit PNGs. Accordion shots differ only around the keyboard focus ring.
- All 15 builder PNGs show the right state: empty Palette, open accordion, loaded Palette with the selected-ramp subtitle, inline fallback, and the delete toast with Undo. Pixel differences from QA are the builder's font and its different reference picture. The builder's loaded shots ellipsize shirt_green in the ramp-name column, which the handback says was not changed.

## 4. M2 release and heap

Headless Chrome, 390×844 DPR 3. Release counts come from a copy of the built sketchbook with the release function logged. "Held" means a heap snapshot after forced garbage collection still contains the reference file name.

| Case | Result |
| --- | --- |
| Clear, Copy, expiry, forced GC | Copy replaces "Reference cleared · Undo" with "Copied 38 ramps for AI." and 0 Undo. Release ran once. Reference absent from the heap |
| Clear, then expiry | Release once; reference absent |
| Clear, then swipe away | Toast dismissed; release once; reference absent; Sketch shows "No reference" |
| Clear, then close the Sketchbook | Toast gone; reference absent. Close drops the held reference, and the later release finds nothing held |
| Clear, then Undo | Reference restored before release. The release finds nothing held. Reference stays, as it should |
| Copy, then Clear | Copy toast 0 Undo; Clear toast 1 Undo |

0 errors. Heap with forced GC, accordion toggles:

| Viewport | 0 | 30 | 60 | 90 |
| --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 6.34 MiB | 6.40 | 6.45 | 6.48 |
| 360×800 DPR 3 | 6.33 MiB | 6.39 | 6.45 | 6.48 |
| 360×800 DPR 1 | 6.34 MiB | 6.40 | 6.46 | 6.48 |

DOM nodes settle at 902 and listeners at 47 from 30 toggles onward. Heap levels off. Law 13 holds.

## 5. Back button

The 45.41×44 size is caused by **DejaVu Sans**, not a product defect.

| Font | Back button at all 3 viewports |
| --- | --- |
| QA default (Segoe UI, system-ui, -apple-system, sans-serif) | 48×44 |
| DejaVu Sans forced on the button | **45.41×44** |
| Liberation Sans | 48×44 |
| Arimo | 48×44 |

The arrow glyph is 13.41 px wide in DejaVu Sans and 16 px in the other three. With 14 px padding on each side, that is the 45.41 px width. The button stays at least 44×44. The builder's Undo width of 78.83×48, against QA's 75×48, is the same kind of font difference. Both stay above 44 px.

## 6. Handback drift

changed-files.txt and stat.txt match git. Recorded commits, trees and blobs match. The handback files pass box-paths, including copies under a text extension, and a raw grep finds 0 box paths.

Non-blocking wording:

- HANDBACK.md says that on the code commit, `git rev-parse HEAD^^{tree}` is the code tree. On the code commit the tree is `HEAD^{tree}`. From the tip, the code tree is `HEAD^` plus `^{tree}`. The recorded tree 34a4dc13 is correct.
- The handback notes that npm ci was not rerun because node_modules was already installed. QA ran a fresh npm ci.
- Scroll kept at 30 and 67 in the handback, against QA's 33 and 70, is the font difference the handback already describes. Both keep the value.
- The handback's deps line of 225 modules is the npm deps script, which cruises src. The separate depcruise src tools run is 432 modules, and the handback reports that too.

## Notes

- Apply the checklist tick only after SB-1b2b has merged.
- gh-pages is unchanged at d1ba6d57.
