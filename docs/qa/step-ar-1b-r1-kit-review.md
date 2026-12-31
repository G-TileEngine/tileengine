# Step AR-1b r1 Kit Review — stone-lantern-kasuga@1 (Kasuga) starter

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Kit:** step-ar-1b.md, paste-chatA.txt, ar-1b-reference.diff, source-ea102-stone-lantern-kasuga-1.json, shots/, SHA256SUMS
- **Plan:** docs/maker/phase-1c4-slice-plan.md on main, row 9 AR-1b and note 13. Checklist docs/maker/phase-1c4-checklist.md, AR-1b row and AR-1b gates.
- **Base:** 562662143b10e9a4cf949408de9d07d300a30485

## Verdict

**OK TO SEND.** No must-fix.

The trial tree matches, and all gates pass. Kasuga is a distinct, clean Kasuga-style stone lantern beside the unchanged Pagoda. Both lanterns remain easy to tell apart at 360 and 390, despite the pre-existing truncation of the recipe button.

## 1. Kit and base

- SHA256SUMS is 427162d661e4efbc202b7b3d6c59c62a0ae3ead59dc40285e9140f1aa5245e1c; all 8 entries verify.
- step-ar-1b.md: 464 lines, 40a2da5c2425e17278db36bc72a37a5861389b5bc1693a728ba215e936cee6f8.
- paste-chatA.txt: 55c1ac059b34ff072fa5aa24f92ad917aae2e42d58963ce9119a27d5a315e37b.
- ar-1b-reference.diff: 265bc34ca0340de8fd9c83ffd0f4d3aab891087df66153b63deb1cfedf2e673c, identical to the diff embedded in the guide.
- origin/main is 56266214, whose parent is 5d92b5aa. It only changes docs: adds docs/qa/step-ar-1a-r1-post-merge.md (sha256 f1d7f9b40cc2bd114a2eb80a3bf922ae02c88c370c7b0af0965d458929a2a379) and updates four lines of docs/maker/art-recipe-v2-bake-sketchbook-arch.md to 1–6 ramps, including the three lines QA noted before.

## 2. Tree, scope and laws

- Applied the embedded diff on a fresh anonymous clone: trial tree **ac2603bc984e95e7f1f7000ddcfa22575c46602e**.
- Step size **306 changed lines (+303 −3)**, under the 350 target and 400 cap. The plan estimates about 290. The two required copies are 272 of the 306 lines (136 each). FLOOR **1782 → 1783**.
- 7 files: two Kasuga recipe copies, pack-template.ts, the starter-list test, the pack-count test, one new test and FLOOR. Every blob matches the guide's table.
- Every change maps to row 9: a separate Kasuga starter, same registration as AR-1a, two copies, no other starter changes. No scope creep.
- No src/, src/art, play-stage, tools/maker, golden or fixture edits. No phone rows needed.
- No new entry or pack; Kasuga uses the existing pack-template.
- Law 10: no new hard error. Law 12: the new test uses named constants (TILE, ZERO, SLOTS, LINT_100 and named paths and hashes). Law 13: no new cache. Single clock untouched.
- 7/7 permanent pins unchanged.

## 3. Source

The original ea102-lantern-refresh/stone-lantern-kasuga@1.json has sha256 **803c559b0e8d91835d96b5e22683eec9ec96b79f0d87652ff47a63e63ef6f01d**, 136 lines. The kit copy and both shipped copies are byte-identical to it. It has 60 ops on 60 separate lines and is not compacted.

The share source lantern-crate-roll4-v2/stone-lantern-kasuga@1.json has sha256 15d8485d69e532be0b49afb64dc54b66355eeef1cd8a27db0fa7f019e083f37d, 1429 lines. The files first differ at zero-based byte 1064, line 75, and parse to the same JSON. Applying AR-1a-R2 again is fine. AR-1a-R2 is an EA ruling, not a CEO ruling.

## 4. Gates

| Gate | Result |
| --- | --- |
| npm run green | exit 0; 1783 pass / 0 fail; FLOOR 1783; eslint clean; check:state OK; check:law OK; check:diff findings 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 430 modules, 1443 dependencies, 0 violations |
| Both tsc runs | exit 0 |
| Focused tests, 8 files named in the guide | 35 pass / 0 fail |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at 0 resizes at 390 and 360 |
| f4b1, solo | exit 0; 14 ok; SMOKE PASS |

## 5. Kasuga and unchanged bakes

- Kasuga, both copies: lint 100, ok true, no warn or fail, default kind and prop.
- Roll 4 at tiles 32 and 48: K[] K[] K[] K[], 4 distinct candidates.
- Bake at tiles 32 and 48: **23×30**, sha256 **8fb75b069a951f5cef9f4e9282478beb170acc2bdc094340cb7dbdff3780bf50**. Like the Pagoda, this v2 recipe keeps its own size at both tiles.
- Pagoda: both copies still 98c2201f…, bake still fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242.
- 232 existing bakes are identical: 29 files (24 BG-1a fixtures plus the data and demo copies of the crate, Pagoda and old lantern), at tiles 32 and 48, with the default seed and seeds 0, 1 and 7. File bytes, lint reports and Roll 4 results for those files are also identical. Golden files are untouched.
- Demo map: no Kasuga placement; 4 objects and 1 recipe asset. The full demo result is byte-identical before and after.
- moss-crate@1 tile 32: 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6.
- moss-crate@1 tile 48: 6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9.
- Pack **20 → 21**. Only the Kasuga demo file is added; the other 20 packed files are unchanged. The starter list adds stone-lantern-kasuga@1.

## 6. Visual check

Google Chrome, headless, mobile touch, DPR 3. New Demo project, More, Bake Sketchbook. Shots are in the AR-1b QA shots folder beside this review.

- The picker lists Moss Crate, Stone Lantern (Kasuga) and Stone Lantern (Pagoda), with full names. The base lists only Moss Crate and Pagoda. Picker rows are 70–78 px tall. The decoded Kasuga picker thumbnail uses only Kasuga's colours and shows the Kasuga shape.
- Kasuga stage at 1×, 2× and 4×: every pixel, including alpha, matches the bake at both 390×844 and 360×800. The decoded screenshots also match all 300 opaque art pixels at both sizes. At 4× the canvas is 92×120.
- All 4 Roll 4 cards are keepers. Cards are 87×80 at 390 and 79.5×80 at 360.
- Every visible control measured at least 44 px in both dimensions, in the picker and in the Sketchbook. No page scroll, no page errors, no console errors.
- QA rendered Kasuga at tiles 32 and 48 for both viewport sizes; the two tiles give identical pixels.
- EA's two Sketchbook PNGs are pixel-identical to QA's. EA's baked-thumbnail PNGs match the bake exactly at 1× and 8× at both sizes.

**Art.** Kasuga reads clearly as a Kasuga-style stone lantern: a jewel-like finial, one wide roof with upturned corners, a light box with a warm window, a slim pillar and a stepped base. The outline and shading are clean, and it stays readable at 1×. It is good quality and not a downgrade. It is clearly distinct from the Pagoda, which has a tall tiered pointed roof and a broad body. The two sprites differ in 284 of 690 pixels, and their silhouettes overlap with an intersection-over-union of 0.718. They share the same stone, window and moss palette, so they look like a matching set while remaining separate props, as the CEO asked.

## 7. Recipe-button truncation

| View | Name | Full width | Name box | Overflow | Shown |
| --- | --- | --- | --- | --- | --- |
| 390×844 | Stone Lantern (Kasuga) | 182.37 px | 178.66 px | 3.72 px | Stone Lantern (Kasu… |
| 390×844 | Stone Lantern (Pagoda) | 183.35 px | 178.66 px | 4.69 px | Stone Lantern (Pago… |
| 360×800 | Stone Lantern (Kasuga) | 182.37 px | 148.66 px | 33.72 px | Stone Lantern (K… |
| 360×800 | Stone Lantern (Pagoda) | 183.35 px | 148.66 px | 34.69 px | Stone Lantern (P… |

Full widths are canvas measurements; the DOM range gives 182.38 and 183.36. The numbers match the guide. The ellipsis itself takes 13.4 px.

This is **pre-existing**. The base build shows exactly the same Pagoda measurements. The ellipsis rule is the existing .sb-name CSS, and this kit does not touch tools/maker.

It does **not** hide enough to prevent telling the two apart at 360. The button still shows K and v1 for Kasuga, or P and v2 for Pagoda; its accessible label contains the full name; the stage shows two different lanterns; and the picker lists both full names with thumbnails. This is a note for UX, not a blocker.

## 8. Docs patches

Docs SHA256SUMS is 84a79c105b9cd8742302828eb0b654a668aaaaa2e4b96c0d264b2017485e4630; both entries verify.

| Patch | Verdict |
| --- | --- |
| checklist-tick-ar-1a.patch, 75b993c2b728b0c7aaa682d849f6a2272522f876dd0e836a02dd962b8beed330 | **OK.** Applies with git apply --check on 56266214 and on the trial tree. It ticks AR-1a as merged PR #246, 0b913797, FLOOR 1782. That commit is the PR #246 merge on main, and its FLOOR is 1782. |
| checklist-tick-ar-1b-after-merge.patch, 86c508b1a7cb41302a0ab4529e2dc8b8ab6840ca85b12c6b1f1e3eb1ec670763 | **OK as a pre-written patch, apply only after AR-1b merges.** It writes "(merged, FLOOR 1783)", which is the expected FLOOR. It does not apply to 56266214 directly, because its context expects AR-1a to be ticked; it applies cleanly after the AR-1a tick. Its filename marks it for after the merge. Unlike earlier ticks, it has no PR number or merge commit. Adding those after the merge is optional and would keep the checklist consistent. |

## 9. Drift

The guide, paste and code agree on scope, hashes, size, FLOOR, gates and visual results. The guide quotes plan row 9 exactly. No box paths in the kit or docs patches.

Minor: the guide says the Kasuga block is added as lines 95–97 of tools/project/pack-template.ts. The block is four lines, 95–98, which matches the +4 in the files table. No change needed.

## Must-fix

None.

## Notes

- Truncation of the recipe button: pre-existing, for UX.
- The new test checks Roll 4 only at tile 32, the same as the AR-1a test. QA checked tile 48 as well, and both pass.
- Apply the AR-1b checklist tick only after AR-1b has merged.
