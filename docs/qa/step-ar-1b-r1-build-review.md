# Step AR-1b r1 Build Review — ChatA handback, stone-lantern-kasuga@1 (Kasuga)

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Branch:** step/ar-1b-r1-chatA
- **Tip:** 84595c9f979d232a216fedb075d01d5256e51bae (tree e2a8f028afb3604be627a058f6916fd09b104a6c)
- **Code head:** 6db8a7a117bb55518037299012837114bcef4c96 (tree 439edde35af84190bdd6a2900bc1b272121bbe18)
- **Base:** origin/main 7b6f5668a28a7eb2f160602000ec2e2b7f1d86b2
- **Kit review:** step-ar-1b-r1-kit-review.md, sha256 a87116be3ff2c0da9ed5ab72548ec02976e3f31f24e8b5cf5ca01a8b220b04f2

## Verdict

**OK.** No must-fix.

The code diff is byte-identical to the passed kit diff. All gates, bakes and visual checks pass. Kasuga is a separate starter beside the unchanged Pagoda. The builder's different text-dependent measurements come from fonts, not from a product change.

## 1. History and scope

| Check | Result |
| --- | --- |
| Commits | Exactly 2: code commit 6db8a7a1 on 7b6f5668, then handback commit 84595c9f |
| Code diff | 7 files, +303 −3. The full diff is byte-identical to ar-1b-reference.diff (265bc34c…) |
| Tip | Adds only handback/step-ar-1b/r1/HANDBACK.md, changed-files.txt and stat.txt |
| Kit commit | 56266214..7b6f5668 changes 3 docs: adds the step guide and the kit review, and ticks the AR-1a row of the checklist. The committed guide and kit review match the reviewed files byte for byte |
| Trial tree from code | Dropping step-ar-1b.md and the kit review from the code tree and restoring the checklist from 56266214 gives ac2603bc984e95e7f1f7000ddcfa22575c46602e |
| Trial tree from kit | Applying the kit diff to 56266214 gives the same ac2603bc984e95e7f1f7000ddcfa22575c46602e. All 7 files match in mode and blob |
| 7 pins | 7/7 unchanged at the permanent blobs: 4977e22c, 879c838a, 04c152c4, 6fa4688e, 6c78dd73, 85b42f99, 31fad1cf |
| Merge | origin/main is an ancestor of the tip. merge-tree gives e2a8f028afb3604be627a058f6916fd09b104a6c, a fast-forward |
| Step size | 306 changed lines (+303 −3) against 7b6f5668 |
| FLOOR | 1783 |
| Kasuga files | Both stone-lantern-kasuga@1 copies: sha256 803c559b0e8d91835d96b5e22683eec9ec96b79f0d87652ff47a63e63ef6f01d, blob 6242bc4d2c4e03b3008b2e5499282dd8752a5628, same as the ea102 file. 136 lines, 60 ops, one op per line |

No src/, src/art, play-stage, tools/maker or golden edits. Kasuga uses the existing pack. No new entry, no second clock, no new cache. No phone rows are needed.

## 2. Gates

Fresh anonymous clone, npm ci, run on the tip.

| Gate | Result |
| --- | --- |
| npm run green | exit 0; 1783 pass / 0 fail; check:floor OK (pass 1783, floor 1783); eslint 0; check:state OK; check:law OK; check:diff findings 0 (base 7b6f5668) |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 430 modules, 1443 dependencies, 0 violations |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| Focused tests, 8 files | 35 pass / 0 fail |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at 0 resizes at 390 and 360 |
| f4b1, solo, after b2s | exit 0; 14 ok; SMOKE PASS |

## 3. Bakes and pack

- Kasuga, both copies: lint 100, ok true, no warn or fail.
- Roll 4 at tiles 32 and 48: K[] K[] K[] K[], 4 distinct candidates.
- Default bake: **23×30**, sha256 **8fb75b069a951f5cef9f4e9282478beb170acc2bdc094340cb7dbdff3780bf50**, the same at tiles 32 and 48.
- stone-lantern@2 (Pagoda), both copies: bytes still 98c2201f…, bake still fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242, lint 100, Roll 4 4/4.
- stone-lantern@1: bytes still a589f9b4…, lint 100, Roll 4 K[] K[] K[] K[paletteCount], unchanged.
- 29 files (24 BG-1a fixtures, the data and demo copies of the crate and the Pagoda, and stone-lantern@1) × tiles 32 and 48 × 4 seeds (default, 0, 1, 7) = **232 bakes, 0 mismatches** against the base. File bytes, lint reports and Roll 4 results for those files are also unchanged. Golden files are unchanged.
- Demo map: no Kasuga placement; 4 objects and 1 recipe asset, moss-crate@1. The full demo result is byte-identical before and after.
- moss-crate@1 tile 32: 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 (19×27).
- moss-crate@1 tile 48: 6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9 (27×40).
- packTemplate() returns **21** files, up from 20. Only the Kasuga demo file is added; the other 20 are unchanged.

## 4. Visual check

Google Chrome 157.0.8103.78, headless, mobile touch, DPR 3. New Demo project, More, Bake Sketchbook. Shots are in ar-1b-build-qa-shots beside this review: picker, Sketchbook and baked thumbnail at each size.

| View | Picker | Stage at 4× after Roll 4 | Roll 4 tiles |
| --- | --- | --- | --- |
| 390×844 | Moss Crate (362×78), Stone Lantern (Kasuga) (362×70), Stone Lantern (Pagoda) (362×70) | x 149, y 284.5, 92×120 | 4 × 87×80, y 684–764 |
| 360×800 | Moss Crate (332×78), Stone Lantern (Kasuga) (332×70), Stone Lantern (Pagoda) (332×70) | x 134, y 262.5, 92×120 | 4 × 79.5×80, y 640–720 |

- The picker shows exactly those three recipes, with full names and thumbnails. Reopening it after selecting Kasuga gives row heights 70, 78, 70.
- Every stage pixel matches the bake at 1×, 2× and 4× at both sizes: 0 mismatches out of 690, 2760 and 11040 pixels. The decoded screenshots also match at all 300 opaque art pixels.
- The baked thumbnails show tiles 32 and 48 at 1×, at 44 px tall and at 6×. Both tiles give identical pixels, and the 1× images match all 690 art pixels at both sizes.
- All 4 Roll 4 cards are keepers, not dimmed.
- The picker and Sketchbook screenshots are pixel-identical to the kit review at both sizes.
- No control is under 44 px, in the Sketchbook or the picker. No page scroll, no page errors, no console errors.
- The art is the same Kasuga as in the kit review: a clean stone lantern with one wide roof, upturned corners, a warm window and a slim pillar. It is clearly distinct from the tiered Pagoda.

## 5. Tile height and fonts

**QA's measurement is 80 px.** All four Roll 4 tiles are 80 px tall at both 390×844 and 360×800, matching the AR-1b kit review.

**The product CSS is unchanged.** tools/maker/app.css is blob 447776666e1e5199eafb5966c63d75d9d8211ba5 and tools/maker/tokens.css is cfab23e25d0d988c82af7a5bb7419eecc653ce27 on 56266214, on 7b6f5668, on the kit trial tree and on this build. The bundled CSS equals the source.

QA's machine has no Segoe UI itself; its fontconfig maps Segoe UI to Selawik. As a diagnostic, the live page's font was overridden temporarily:

| Measurement | QA default | DejaVu Sans override | Builder |
| --- | --- | --- | --- |
| Full Kasuga name | 182.37 px | 210.29 px | 210.29 px |
| Initial picker rows at 390 | 78, 70, 70 | 71, 70, 70 | 71, 70, 70 |
| Roll 4 tile height | 80 px | 78 px (AR-1a diagnostic) | 78 px |

The builder's measurements are consistent with DejaVu Sans. QA did not inspect the builder's machine. Both 78 and 80 px are well above 44 px. No product defect.

The recipe-button name box is 178.66 px at 390 and 148.66 px at 360 in QA's Chrome; the builder reports 157.86 px and 127.86 px. In both environments the name is still truncated by the existing ellipsis.

## 6. Handback docs

No blocking drift. HANDBACK.md, changed-files.txt and stat.txt agree with the code on commit hashes, trees, files, step size, gate counts, hashes, Kasuga and Pagoda results, the 232 bakes, the demo map and the pack count. changed-files.txt matches git diff --name-status, and stat.txt matches git diff --stat. All listed sha256 values and blobs match the files. The eight b2s lines quoted in the handback are identical to QA's run. The 886 lines counted against 56266214 are the 306 product lines plus 580 lines of kit docs. The remote gh-pages tip is still d1ba6d57, as the handback says. box-paths and a raw grep find no box paths in the handback.

## Must-fix

None.

## Notes

- HANDBACK.md lines 53, 56–58 and 89 report font-dependent measurements that differ from QA's. Explained above. Lines 56–57 give the stage position before Roll 4 opens (y 329.5 and 307.5); QA recorded y 284.5 and 262.5 after it opens, because the stage moves up.
- Wording: HANDBACK.md line 6 says that on the code commit, git rev-parse HEAD^^{tree} is the code tree. In fact the code commit's HEAD^{tree} is 439edde3, or HEAD^^{tree} from the tip. The recorded tree itself is correct.
- The AR-1b kit review loosely described the 29 old files as including data and demo copies of all three older recipes. The handback describes them correctly: the old stone-lantern@1 exists only in data/recipes.
- The recipe button still truncates "Stone Lantern (Kasuga)" to "Stone Lantern (Kasu…" at 390 and "Stone Lantern (K…" at 360, as noted in the kit review. Cosmetic and pre-existing.
- The builder ran its gates without rerunning npm ci. QA ran a fresh npm ci on the tip and got the same results.
- Apply the AR-1b checklist tick only after AR-1b has merged.
