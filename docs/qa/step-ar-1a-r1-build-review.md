# Step AR-1a r1 Build Review — ChatA handback, stone-lantern@2 (Pagoda)

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Branch:** step/ar-1a-r1-chatA
- **Tip:** fd0bd4f790c542005d231057c87b5c4886a5a7bc (tree f029fe6943632b6b86049f6e6003790d4335f06e)
- **Code head:** 297f394c6fabc6c1f657bee524a7e187d63efd50 (tree 59aedf9e4d590f0802fdf3be12c16deec2cb231a)
- **Base:** origin/main 3297d0b465bde2a590fdab70f28e48ad495807ba
- **Kit review:** step-ar-1a-r1-kit-review.md, sha256 0b85b8c76ca4bfbc50fca6389a12d946c7066e06d468d3f71132c072422f23ad

## Verdict

**OK.** No must-fix.

The code diff is byte-identical to the passed kit diff. All gates, bakes and visual checks pass. The Roll 4 tiles are 80 px tall in QA's Google Chrome, as in the kit review, and the product CSS is unchanged. The builder's 78 px is a difference in its measuring environment, not a product change.

## 1. History and scope

| Check | Result |
| --- | --- |
| Commits | Exactly 2: code commit 297f394c on 3297d0b4, then handback commit fd0bd4f7 |
| Code diff | 10 files, +313 −36. The full diff is byte-identical to ar-1a-reference.diff (c6fc0481…babc) |
| Tip | Adds only handback/step-ar-1a/r1/HANDBACK.md, changed-files.txt and stat.txt |
| Kit commit | 3884ef61..3297d0b4 changes 4 docs: adds the step guide and the kit review, ticks the checklist, and changes line 3 of the authoring guide to DSK's wording. The committed step guide and kit review match the reviewed files byte for byte |
| Trial tree from code | Dropping step-ar-1a.md and the kit review from the code tree and restoring the checklist and authoring guide from 3884ef61 gives 404371122ef8ac7579072c3510e953daa987ddab |
| Trial tree from kit | Applying the kit diff to 3884ef61 gives the same 404371122ef8ac7579072c3510e953daa987ddab. All 10 files match in mode and blob; the demo stone-lantern@1 is deleted in both |
| 7 pins | 7/7 unchanged at the permanent blobs: 4977e22c, 879c838a, 04c152c4, 6fa4688e, 6c78dd73, 85b42f99, 31fad1cf |
| Merge | origin/main is an ancestor of the tip. merge-tree gives f029fe6943632b6b86049f6e6003790d4335f06e, a fast-forward |
| Step size | 349 changed lines (+313 −36) against 3297d0b4 |
| FLOOR | 1782 |
| Pagoda files | Both stone-lantern@2 copies: sha256 98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1, blob 72d3f5e67c69bacb2e98850b9ea584050d811dd1, same as the ea102 file |
| Old lantern | data/recipes/stone-lantern@1.json kept, sha256 a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8 |

No src/, src/art, play-stage, tools/maker or golden edits. No new entry or pack, no second clock, no new cache. No phone rows are needed.

## 2. Gates

Fresh anonymous clone, npm ci, run on the tip.

| Gate | Result |
| --- | --- |
| npm run green | exit 0; 1782 pass / 0 fail; check:floor OK (pass 1782, floor 1782); eslint 0; check:state OK; check:law OK; check:diff findings 0 (base 3297d0b4) |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 430 modules, 1443 dependencies, 0 violations |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| Focused tests, 7 files | 34 pass / 0 fail |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at 0 resizes at 390 and 360 |
| f4b1, solo, after b2s | exit 0; 14 ok; SMOKE PASS |

## 3. Bakes and pack

- stone-lantern@2, both copies: lint 100, ok true, no warn or fail, with default options, kind prop, and seed 0 at tile 32.
- Roll 4 at tiles 32 and 48: K[] K[] K[] K[], 4 distinct candidates.
- Default bake: **23×30**, sha256 **fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242**, the same at tiles 32 and 48.
- stone-lantern@1: lint 100, Roll 4 K[] K[] K[] K[paletteCount], unchanged.
- 26 recipes (24 BG-1a fixtures, moss-crate@1, stone-lantern@1) × tiles 32 and 48 × seeds 0, 1 and 7 = **156 bakes, 0 mismatches** against the base. Lint reports and Roll 4 results for those recipes are also unchanged. Golden files are unchanged.
- No demo-map placement references stone-lantern. The demo map gives 4 objects and 1 recipe asset, moss-crate@1. The full demo result is byte-identical before and after.
- moss-crate@1 tile 32: 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 (19×27).
- moss-crate@1 tile 48: 6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9 (27×40).
- packTemplate() returns **20** files; its recipes are moss-crate@1 and stone-lantern@2.

## 4. Visual check

Google Chrome 157.0.8103.78, headless, mobile touch, DPR 3. New Demo project, More, Bake Sketchbook. Shots are in the AR-1a build QA shots folder beside this review: picker, Sketchbook and baked thumbnail at each size.

| View | Picker | Stage at 4× | Roll 4 tiles |
| --- | --- | --- | --- |
| 390×844 | moss-crate@1 (362×78), stone-lantern@2 (362×70) | x 149, y 284.5, 92×120 | 4 × 87×80, y 684–764 |
| 360×800 | moss-crate@1 (332×78), stone-lantern@2 (332×70) | x 134, y 262.5, 92×120 | 4 × 79.5×80, y 640–720 |

- The picker shows only moss-crate@1 and stone-lantern@2.
- Every stage pixel, including alpha, matches the bake at 1×, 2× and 4× at both sizes: 0 mismatches out of 690, 2760 and 11040 pixels. The decoded screenshots also match at all 365 opaque art pixels.
- All 4 Roll 4 cards are keepers, not dimmed.
- The Sketchbook screenshots are pixel-identical to the kit review.
- No control is under 44 px, in the Sketchbook or the picker. No page scroll, no page errors, no console errors.
- The art is the same Pagoda as in the kit review: a stacked stone lantern with tiered roofs, a warm window and moss. It remains a refresh over stone-lantern@1.

## 5. Tile height

**QA's measurement is 80 px.** All four Roll 4 tiles are 80 px tall at both 390×844 and 360×800, matching the AR-1a kit review.

**The product CSS is unchanged.** tools/maker/app.css is blob 447776666e1e5199eafb5966c63d75d9d8211ba5 and tools/maker/tokens.css is cfab23e25d0d988c82af7a5bb7419eecc653ce27 on 3884ef61, on the kit trial tree and on this build. The bundled CSS equals the source. Nothing in tools/maker changed.

The height is not fixed in CSS. app.css line 362 sets min-height 76px on .sb-roll-strip .pick. Each tile is the text row at the top, a 4 px gap, a 44 px canvas, 6 px padding top and bottom, and a 2 px border top and bottom. The text row uses line-height normal, so its height depends on the font. Tokens request "Segoe UI", system-ui, -apple-system, sans-serif.

As a diagnostic, only the live page's Roll 4 font was overridden temporarily:

| Font | Top text row | Tile height |
| --- | --- | --- |
| Default page (QA Chrome) | 16 px | 80 px |
| Selawik | 16 px | 80 px |
| Noto Sans | 16 px | 80 px |
| DejaVu Sans | 14 px | 78 px |
| Liberation Sans | 14 px | 78 px |

QA's machine also has no Segoe UI itself; its fontconfig maps the name Segoe UI to Selawik. The builder's explanation is consistent with this: font metrics change the text row by 2 px. QA did not inspect the builder's machine. The builder's tiles are 2 px shorter and 2 px lower, the same difference reported in the SB-1r build review. Widths and canvas size match. Both 78 and 80 px are well above 44 px. No product defect.

## 6. Handback docs

HANDBACK.md, changed-files.txt and stat.txt agree with the code on commit hashes, trees, files, step size, gate counts, hashes, Pagoda results and the 156 bakes. changed-files.txt and stat.txt are identical to git's output. The listed sha256 values match the files. The eight b2s lines quoted in the handback are identical to QA's run. The remote gh-pages tip is still d1ba6d57, as the handback says. box-paths and a raw grep find no box paths in the handback.

## Must-fix

None.

## Notes

- HANDBACK.md lines 54–56 and 87 report 78 px tiles against QA's 80 px. Environment-only measurement difference, explained above. If EA wants the height to be the same under every font, a later slice could fix the tile height in CSS; that is outside AR-1a.
- Wording: HANDBACK.md line 6 says that on the code commit, git rev-parse HEAD^^{tree} is the code tree. In fact the code commit's HEAD^{tree} is 59aedf9e, or HEAD^^{tree} from the tip. The recorded tree itself is correct.
- The recipe button still truncates "Stone Lantern (Pagoda)", as noted in the kit review. Cosmetic and pre-existing.
- The builder ran its gates without rerunning npm ci. QA ran a fresh npm ci on the tip and got the same results.
