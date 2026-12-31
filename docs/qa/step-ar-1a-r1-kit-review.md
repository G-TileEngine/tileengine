# Step AR-1a r1 Kit Review — stone-lantern@2 (Pagoda) starter, retire stone-lantern@1

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Kit:** step-ar-1a.md, paste-chatA.txt, ar-1a-reference.diff, source-ea102-stone-lantern-2.json, shots/, SHA256SUMS
- **Plan:** docs/maker/phase-1c4-slice-plan.md on main, row 8 AR-1a and note 10 (ART-R2). Checklist docs/maker/phase-1c4-checklist.md, AR-1a row and AR-1a gates.
- **Base:** 3884ef61283cf568e067102fca5249b0fe5f130f (origin/main; parent 727dc658 plus docs/qa/step-a2-1n-r1-post-merge.md only)

## Verdict

**OK TO SEND.** No must-fix in the kit.

The trial tree is 40437112. Gates pass. stone-lantern@2 lints 100 and Roll 4 keeps 4/4. No src/ edit, no golden change, demo-map bakes byte-identical, so no phone rows. The Pagoda reads as a pagoda stone-lantern refresh, not a downgrade of stone-lantern@1.

Docs patches are separate from the kit verdict:
- checklist tick: **OK**
- arch ramp range: **NEEDS REWORK** (says 3–6, but 1 and 2 ramps occur; three other lines still say 4–6)
- guide line 3: **OK for the line it changes**, still waiting on DSK; later "after CN-040 lands" lines are outside this patch

## 1. Kit integrity and base

| Check | Result |
| --- | --- |
| SHA256SUMS | c534d18c798a51097e91353ae4fee13ec14975c276fc7f01b1bca2137e13c9ea, all 8 entries OK |
| step-ar-1a.md | 556 lines, b3f098e25a5dea79b65c463c80ece1042e41c18f3454f0d8118ce122a4447031 |
| paste-chatA.txt | 11 lines, b0b501c71f2d98ca9a46fe6027d0dfd1d05ce0794a22dcd410f1980e7b59d97e |
| ar-1a-reference.diff | c6fc04819a0b50be1ea15375d48ad403f0b1d56f260b15e320e501928f23babc, identical to the diff embedded in the guide (446 lines) |
| source-ea102-stone-lantern-2.json | 98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1 |
| origin/main | 3884ef61. 727dc658..3884ef61 adds only docs/qa/step-a2-1n-r1-post-merge.md |

Plan row 8 Done means, checked: two one-op-per-line copies of stone-lantern@2, retire stone-lantern@1 from the starters, keep data/recipes/stone-lantern@1.json, pin its bytes, no golden changes, lint 100, Roll 4 4/4, visual check of Sketchbook plus baked thumbnail at 390×844 and 360×800. Note 10 matches.

## 2. Trial tree, size, pins

Applied the embedded diff with git apply --index on a fresh anonymous clone of 3884ef61.

- Trial tree **404371122ef8ac7579072c3510e953daa987ddab**, matches the expected tree.
- step-size: **349 changed lines (+313 −36)** against 3884ef61, under the 400 cap, 9 over the 300–340 target.
- FLOOR 1781 → **1782**.
- 10 files: data/recipes/stone-lantern@2.json +140, demo stone-lantern@2 +140, demo stone-lantern@1 −28, pack-template.ts +2 −2, FLOOR +1 −1, a2-1k test +3 −2, new ar-1a-pagoda test +24, m1-1e starter +1 −1, sb-1b test +1 −1, sb-1r test +1 −1.
- Blobs match the guide's table, including both recipe blobs 72d3f5e67c69bacb2e98850b9ea584050d811dd1.
- 7/7 permanent pins unchanged: body.ts 4977e22c, b2s SHA256SUMS 879c838a, core-types.ts 04c152c4, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, package-lock.json 85b42f99, check-law.sh 31fad1cf.

**Size.** 280 of the 313 added lines are the two required recipe copies (ART-R5, no compaction). The 28 deleted lines are the retired demo copy. Wiring and tests are about 33 added and 8 deleted. 349 is justified by the two shipped copies, not scope creep.

## 3. Gates

| Gate | Result |
| --- | --- |
| npm run green | 1782 pass / 0 fail, check:floor OK (pass 1782, floor 1782), eslint clean, depcruise 0, check:state OK, check:law OK, check:diff findings 0 (base 3884ef61) |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0, 430 modules, 0 violations |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| focused node --test (7 files named in the guide) | 34 pass / 0 fail |
| b2s smoke, solo | exit 0, 37 ok, SMOKE PASS, check 11 at 0 resizes at 390 and 360 |
| f4b1 smoke, solo | exit 0, 14 ok, SMOKE PASS |

## 4. Scope, src/art, phone rows

No path under src/, no play-stage module, no golden, no fixture. tools/project/pack-template.ts only swaps which lantern file is packed. No new entry or pack. Law 10: no new hard error. Law 12: the new test names TILE, ZERO, SLOTS and LINT_100. Law 13: no cache. One clock untouched.

Phone rows are not required.

## 5. Source bytes (AR-1a-R2)

The ea102 file is the lantern refresh copy, sha256 98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1, 140 lines. The kit's source-ea102-stone-lantern-2.json is byte-identical to it.

Both shipped copies have that sha. The fully expanded source, sha256 d4aeacdcf8688f5b375b613bcb8d4ceeab1861c698a3fda60e343517eb843128, 1761 lines, parses to the same JSON (deep-equal). The difference is formatting only.

The ea102 copy is one op per line: 64 lines start with the op object and the recipe has 64 ops. Header fields are expanded, and ops have no space after the colon. That differs from stone-lantern@1's spacing, but it is not compacted. AR-1a-R2 is acceptable: shipping these bytes keeps the pinned sha.

## 6. AR-1a-R1, SB tests

On the base, the demo copy of stone-lantern@1 and data/recipes/stone-lantern@1.json are the same bytes, sha256 a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8.

sb-1b-roll-ref.test.ts and sb-1r-ref-row.test.ts still put that text under the key recipes/stone-lantern@1.json. Only the read path changes, to the kept fixture. The SB-1b test still picks sb:pick:ref:stone-lantern@1 and still checks 4 distinct variants and pick → re-bake. The meaning is kept, not weakened. Both files pass in the focused run.

The A2-1k check now pins the data/recipes bytes by sha256 instead of comparing them with the removed demo copy. That is the change note 10 asks for, and it is stricter than a two-copy equality.

f3b-pack.test.ts line 48 stays made.size 20. packTemplate() returns 20, with moss-crate@1 and stone-lantern@2.

## 7. Lint, Roll 4, goldens, demo map

stone-lantern@2, both copies:
- lint score 100, ok true, no warn or fail, default kind and prop
- Roll 4 at tile 32 and tile 48: K[] K[] K[] K[], 4 distinct candidates
- default bake 23×30, sha256 fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242
- tiles 32 and 48 give the same 23×30 bake. stone-lantern@1 is likewise fixed at 20×28. moss-crate@1 does change with tile.

stone-lantern@1 from data/recipes: lint 100, Roll 4 K[] K[] K[] K[paletteCount], unchanged.

26 recipes (24 BG-1a fixtures, moss-crate@1, stone-lantern@1): lint hash, score, Roll 4 keepers, reasons and candidate pixels, and bakes at tiles 32 and 48 with seeds 0, 1 and 7, are identical between base and trial.

Demo map: no placement outside the recipes folder names stone-lantern. objectsWithRecipes gives 4 objects and one recipe asset, moss-crate@1. Full demo result files are byte-identical before and after.
- moss-crate@1 tile 32: 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6, 19×27
- moss-crate@1 tile 48: 6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9, 27×40

## 8. Visual check

Headless Chrome, DPR 3, new Demo project, More, Bake Sketchbook. Shots are in the AR-1a QA shots folder beside this review.

Sketchbook, Pagoda, 4×, Roll 4:
- Picker lists only Moss Crate (moss-crate@1) and Stone Lantern (Pagoda) (stone-lantern@2). Before, the second row was Stone Lantern (stone-lantern@1).
- Header reads 23×30 · 4×. The long name truncates to "Stone Lantern (Pago…" at 390 and "Stone Lantern (P…" at 360. Cosmetic, existing button behaviour.
- All 4 Roll 4 candidates show ✓ keeper.
- Stage canvas is 92×120 CSS px, which is 23×30 at 4×. At 1×, 2× and 4×, every opaque stage pixel equals the bake, at both widths. 0 mismatches.
- No page scroll. 0 page errors and 0 console errors.
- 78 visible controls, none under 44 px. Roll picks are 87×80 at 390 and 79.5×80 at 360. Picker rows are 70 and 78 px tall.

EA's two Sketchbook PNGs are pixel-identical to this rerun (0 changed pixels) at 390×844 and 360×800.

Baked thumbnail: rendered the bake at 1×, as a 44 px thumb, and at 8× nearest, at both viewports. EA's thumbnail PNGs show the same pagoda. Their image height is 1 px short of the viewport times 3 (2531 vs 2532, 2399 vs 2400), and the 8× sprite is not on an integer pixel grid (about 9.5 device pixels per art pixel), so those two files are a scaled capture. The art in them is the same pagoda. This does not change the verdict.

**Art.** stone-lantern@2 is a stacked pagoda: pointed finial, three tiered roofs, a warm four-pane window, stone body, moss at the base. stone-lantern@1 is a smaller post lantern with a side cap and one glowing window. The Pagoda is larger (23×30 vs 20×28), has a clearer silhouette, and reads as a lantern refresh. It is not a downgrade. Roll 4 variants change the window colour and small roof details and stay the same pagoda. The moss crate in the picker is unchanged by this slice.

## 9. Docs patches

All three apply cleanly with git apply --check on 3884ef61.

| Patch | sha256 | Verdict |
| --- | --- | --- |
| checklist-tick-sb-1r-a2-1n.patch | 37d3da7c52e6680b0354fda06fa57f800e4b7e368703795dbd6d7aa1dff2d9b5 | OK. Ticks SB-1r as merged PR #244 6817b753, and A2-1n as merged PR #245 4155be08, FLOOR 1781. Both merge commits are on main. |
| arch-ramps-3-6.patch | b4b2d1df72f8a3f6b0586315e3cf7b388fed9897750c5f09c8717a55a0a403bf | NEEDS REWORK. See below. |
| guide-line3-needs-dsk-ok.patch | 29d2fe48c5166047abf418f049f8b2ced98e6bba99c56da0d6ab479627b2e33b | OK for line 3, waiting on DSK. |

Ramp check, extractRefPalette on the trial tree:
- two.png (800×600, left half red, right half blue, only those two colours) gives **3** ramps, note paletteExtractFewColors. The long side 800 scales to 128 by 6.25, so the split is blended and a third family appears.
- A flat two-colour image, 64×64, red and blue in horizontal bands, gives **2** ramps. Black and white also gives 2.
- One flat colour gives **1** ramp.
- Three flat colours give 3.

So EA's claim is right: two.png gives 3, and a flat two-colour image gives 2. The patch text says "3–6 hue families … fewer when the picture has fewer distinct colours". That still excludes 1 and 2. Lines 20, 352 and 390 of the same doc still say 4–6. The patch should say the count can be 1–6, fewer when the picture has fewer distinct colours, and update those three lines.

Guide line 3 on main still says "Guide r3.1" and "main ef605cce (project-format r49)", while the file bytes are the r3.2 guide (d9fdbd89). The patch sets "Guide r3.2" and "main 3884ef61 (project-format r50)". That matches project-format r50. Lines 70, 195 and 203 still say CN-040 is "available after CN-040 lands". Those are outside this patch, and DSK owns the guide.

## 10. Drift

The guide, the paste and the diff agree on scope, shas, FLOOR, the 349 size, and the two proposed rulings. The paste names the same files and gates. No box paths in the kit guide or paste.

## Must-fix

None for the kit.

Docs only: rewrite the arch ramp patch so the range includes 1 and 2, and fix lines 20, 352 and 390.

## Notes

- AR-1a-R1 and AR-1a-R2 are EA rulings, not CEO rulings. Both hold.
- The recipe button truncation is cosmetic and was already how long names behave.
- Guide line 3 stays waiting on DSK.
