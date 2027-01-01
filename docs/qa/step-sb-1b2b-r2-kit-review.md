# Step SB-1b2b Kit Review — rework v4 (the one rework round)

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Kit:** sb-1b2b-v4, base ff31ea7fceda8e9290ffab25ad653a34e5ff9046 (current origin/main)
- **Against:** step-sb-1b2b-kit-review.md, sha256 2a64a1677a907d7174a28facb16c6dca913ab13a2755071fa39f9fd8ea0e20e7 (left unedited)
- **Branch named by the paste:** step/sb-1b2b-r1-chatA

## Verdict

**OK TO SEND.** Both must-fixes from the previous review are fixed. The two new tests fail on the v2 product code and pass on v4. Accordion focus stays on the toggle. Gates, pins, size cap, docs tick and the three viewports pass. No must-fix.

## Must-fix

None.

## 1. Kit, base, tree and docs

| Check | Result |
| --- | --- |
| Kit SHA256SUMS | acd98b3befcb86a709f970a37e1e75686d66d0dbb549281f597bb520d72312cb, 11 entries, all verify |
| paste-chatA.txt | 62aeef544352284df62f1e4934ba48000c343ddca1b5f3eb75b5d2205a098825 |
| step-sb-1b2b.md | 3e26e0948321621ed2eef5ae6cf7194bad0dfa554426f24ff958009a5b0d797d, 682 lines |
| diff | 694e73687d702c5e47821e38bf253a0cbb492e79695e1a3df82c287a5ac6f4a6 |
| Embedded diff | Byte-identical to sb-1b2b-reference.diff |
| origin/main | ff31ea7fceda8e9290ffab25ad653a34e5ff9046, "docs(plan): Phase 1c.4 people plan v11b and QA docs reviews". Since a557a5fb it changes only docs (checklist, slice plan, two docs/qa reviews). gh-pages is still d1ba6d57 |
| Trial tree | **aaeda838aa024a084e2710e69172b19e458ebbbc** |
| Files | 6 product files, all mode 100644, blobs match the Files table. No symlink added; the only symlink in the tree is the pre-existing tools/maker/catalogue.json |
| Size | step-size.sh: **379 changed lines (+326 −53)** against ff31ea7f |
| FLOOR | 1790 → 1796 |
| 7 pins | 7/7 unchanged: 4977e22c, 04c152c4, 879c838a, 6fa4688e, 6c78dd73, 31fad1cf, 85b42f99 |
| Docs | SHA256SUMS 34bef53ba83f9f644c22a27e890b554e8320fdd6dc07ea7e150c2445566622e5, tick f2b5fc5c63bf1fc3591db14bc479d04b11129dc58b77fceb4791d35db1cb917a. Applies on ff31ea7f after the diff. One checklist line changes: SB-1b2b ticked with FLOOR 1796 and the PR and SHA placeholders |
| PNGs | All 8 kit PNGs are byte-identical to v2 |
| Box paths | Kit and docs pass box-paths, including copies of every file under a text extension. A raw grep finds only the generic system temporary directory in the TMPDIR setting (guide line 72, paste lines 7 and 11), as accepted before. No symlinks in the kit folders |

## 2. Size

379 is over the 350 target and under the 400 cap, as EA ruling SB-1b2b-R3 says.

| Part | v2 | v4 |
| --- | --- | --- |
| tests/tools/sb-1b2b-palette-part-b.test.ts | +123 | +153 |
| tools/maker/home.ts | +18 −2 | +48 −36 |
| tools/maker/sketchbook-palette.ts | +128 −21 | +86 −8 |
| tools/maker/sketchbook.ts | +21 −6 | +20 −7 |
| tools/maker/app.css | +18 −1 | +18 −1 |
| tests/FLOOR | 1/1 | 1/1 |

The growth is the toast ownership model in home.ts and the two M1/M2 tests. The new toast helpers are written one statement per line. The longest added TypeScript lines are the pre-existing packed home.ts lines that the step edits, not new packed lines. Palette code did not grow. The overage is justified: no scope creep beyond the rework fixes and the accordion focus fix, and no compacting.

## 3. Gates

Fresh anonymous clone, QA's own scripts.

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0; 1796 pass / 0 fail; check:floor OK (pass 1796, floor 1796) |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 . | exit 0 |
| bash scripts/check-law.sh | check:law OK (src) |
| check:state | OK |
| check:diff | findings 0 (base ff31ea7f) |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 432 modules, 1452 dependencies, 0 violations |
| Focused tests, 7 files | 39 pass / 0 fail |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at 0 resizes at 390 and 360 |
| f4b1, solo, after b2s | exit 0; 14 ok; SMOKE PASS |

## 4. Toast ownership (SB-1b2b-R2)

Each toast is now an object with text, an optional undo action and an optional release action. The Undo button is rendered only when that toast has an undo action. endToast clears the timer, clears the toast, then runs its release. showToast ends the previous toast first, so replacement releases the old toast once. Undo runs the toast's undo action first, then ends that same toast if it is still showing.

Headless Chrome, 390×844 DPR 3, built maker. Release counts come from a copy of the built sketchbook with the release function logged; the uninstrumented build was used for the heap checks. "Held" means a heap snapshot, after forced garbage collection, still contains the reference file name qa-clear-ref-UNIQUE.png.

| Case | Result |
| --- | --- |
| M1: My games, project menu, Delete | Toast "Deleted · Undo" with **1 Undo button, 75×48**. Project rows 1 → 0. Undo restores the project (1 row, "My game") and the toast goes away. 0 errors |
| M2: load reference, Clear, Copy, wait for expiry, forced GC | Clear toast "Reference cleared · Undo" with 1 Undo. Copy replaces it with "Copied 38 ramps for AI." and **0 Undo buttons**. After expiry the toast is gone, the release ran **once** (held), and the reference name is **absent** from the heap |
| Clear, then let the toast expire | Release once; reference absent from the heap |
| Clear, then swipe the toast away | Toast dismissed; release once; reference absent; Sketch shows "No reference" |
| Clear, then close the Sketchbook while the toast shows | Toast gone; reference absent. Close itself drops the held reference, and the later release finds nothing held, so it is not released twice |
| Clear, then Undo | Undo restores the reference (Sketch shows qa-clear-ref-UNIQUE.png) before the release. The release then finds nothing held. Reference stays alive, as it should. 0 errors |
| Copy, then Clear | Copy toast has 0 Undo. Clear toast "Reference cleared · Undo" has 1 Undo |

No page errors or unhandled rejections in any case.

**Other undoable toasts.** Callers were grepped. Room, unit, rule, level and effect hits still go through one helper that attaches that kind's undo action whenever the hit returns a toast, which is what base did by setting the undo kind. In the browser:

- Effects, New effect: "Changed · Undo" with 1 Undo (75×48). Undo dismisses it and removes the new effect.
- Levels, Turn on levels: "Changed · Undo" with 1 Undo (75×48). Undo dismisses it.
- Units, Stats, team toggle: "Changed · Undo" with 1 Undo (75×48). Undo dismisses it.
- Sketch, Clear Reference: "Reference cleared · Undo" with 1 Undo, and Undo restores the reference.
- Home, Delete: 1 Undo, restores the project.

Unit delete of a demo unit is refused ("Used by Demo stage"), so that toast was not raised in the browser; its code path is the same unit helper.

## 5. The two new tests

Both exist in tests/tools/sb-1b2b-palette-part-b.test.ts:

- "SB-1b2b M1: Demo project deleted from My games shows one Undo button, and Undo restores the project"
- "SB-1b2b M2: cleared reference is released once on replacement by Copy and once on expiry; Undo restores it before release"

They drive the real maker actions and assert visible results: toast text, Undo button count, restored project rows, and whether the cleared reference comes back. M2 also counts release calls. That count is an observation of the release, not a check of internal names.

On ff31ea7f plus the v2 product diff, with the v4 test file copied in: 6 tests, 4 pass, **2 fail**. M1 fails because the delete toast has 0 Undo buttons. M2 fails because the release count stays 0 after Copy replaces the Clear toast. On v4 both pass.

## 6. Accordion focus

At all three viewports, focusing the Locked palette toggle and pressing Enter opens it and focus stays on sb:pal:lock. Space closes it and focus stays. Enter opens it again and focus stays. The previous review found focus falling to the page body.

## 7. Rule 8 note

EA's line numbers are the v4 file.

| v4 line | Base line | Already multi-statement on base? | What the step changed |
| --- | --- | --- | --- |
| 50 | 50 | Yes, several declarations on one line | Removed toastId only |
| 330 | 301 | Yes, remove() packed on one line | Replaced the delete toast setup with showToast |
| 331 | 302 | Yes, restore() packed on one line | Replaced the toast clear with endToast |
| 530 | 515 | Yes, several if statements on one line | Changed the undo branch to return, because undo is now handled before run() |

The step adds no new packed lines. The new toast functions are one statement per line. check:diff, which enforces Rule 8 on changed lines and does not retrofit legacy lines, reports findings 0. check:law passes. Acceptable as a logged hygiene item.

## 8. UI

Google Chrome 157.0.8103.78, headless, mobile touch.

| Viewport | Empty controls | Accordion | Loaded controls | Smallest control | Errors | Page scroll | Overflow |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 7 | 38 rows, 5 used, inner 148/1374 | 14 | 48×44 | 0 | none | none |
| 360×800 DPR 3 | 7 | 38 rows, 5 used, inner 148/1374 | 14 | 48×44 | 0 | none | none |
| 360×800 DPR 1 | 7 | 38 rows, 5 used, inner 148/1374 | 14 | 48×44 | 0 | none | none |

- 0 disabled controls, 0 controls under 44 px, 0 controls outside the viewport.
- Delete toast: 1 Undo button, 75×48.
- Copy toast: "Copied 38 ramps for AI." and "Copied 6 ramps for AI.", **0 Undo buttons**, at all three viewports.
- Idle: 0 animation frames, 0 timeouts and 0 intervals on the empty Palette, and again after the copy toast expires. While a toast is showing, the one live timeout is the existing 6000 ms toast timer.
- Heap, forced GC, accordion toggles:

| Viewport | 0 | 30 | 60 | 90 |
| --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 6.34 MiB | 6.40 | 6.46 | 6.48 |
| 360×800 DPR 3 | 6.34 MiB | 6.40 | 6.45 | 6.48 |
| 360×800 DPR 1 | 6.33 MiB | 6.39 | 6.45 | 6.47 |

DOM nodes settle at 902 and listeners at 47 from 30 toggles onward. Heap levels off.

- Visual: the 390 and 360 DPR 3 empty kit PNGs are pixel-identical to QA's renders. The accordion-open kit PNGs differ only around the toggle's focus ring, because QA opened it from the keyboard. The loaded view shows the recipe card, the reference card, the closed Locked palette, and Clear Reference plus Copy Ramps for AI. The delete toast shows Undo.

## 9. Scope and laws

The diff stays in the six named files. It adds the Palette part B UI from v2, plus the toast ownership fix, the accordion focus fix and the two tests. No src/, docs/, data/, golden, fixture or pin edits. No new requestAnimationFrame or interval. Law 13 holds for the copy-after-clear case that failed before.

## Notes

- Apply the checklist tick only after SB-1b2b has merged.
- The previous review file was not edited.
