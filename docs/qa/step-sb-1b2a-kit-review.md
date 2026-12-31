# Step SB-1b2a r1 Kit Review — Palette tab part A

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Kit:** sb-1b2a
- **Docs patch:** sb-1b2a-docs
- **Base:** origin/main d7d8e21592de95f56a9b68f642b24e4bdb19a6cc

## Verdict

**NEEDS REWORK.** One must-fix: the reference diff adds a `node_modules` symlink, and the expected trial tree includes it.

The Palette tab itself matches the 2a scope and the UX rulings. Gates pass on the 10 product files.

## Must-fix

1. **The reference diff adds a `node_modules` symlink.**
   - Repro: fresh anonymous clone at d7d8e215. Apply sb-1b2a-reference.diff. `git ls-files -s node_modules` shows mode 120000, blob 5d897792e3d2baf5de444491863d56e95c237661. The symlink target is a trial dependency directory outside the repo.
   - The resulting tree is the stated expected tree **c8dc5918585fc344c4ee84653904ef65ca45baf4**, so that expected tree contains the symlink.
   - `.gitignore` ignores `node_modules/` as a directory. `git check-ignore` does not ignore this symlink, and `git apply --index` stages it.
   - The same hunk is embedded in step-sb-1b2a.md. The embedded diff is byte-identical to sb-1b2a-reference.diff.
   - The Files table lists 10 product files and does not list `node_modules`.
   - Without that hunk, the 10 product files give tree **c61e59ccef8d20ebc90e1f4152dc6acffa680c40**, and all 10 blobs match the Files table.
   - Fix: remove the symlink hunk from the reference diff and from the copy embedded in the guide, and restate the expected tree as the product tree. Do not change the product files for this.

## 1. Kit, base and docs

- origin/main is still d7d8e21592de95f56a9b68f642b24e4bdb19a6cc. gh-pages is still d1ba6d57.
- Kit SHA256SUMS is 26ff4c530a71f38aff1f79564283ead92184bb8d4b7c67b1f82fae8877baf8a8. All 8 entries verify.
- step-sb-1b2a.md: 687 lines, 0bbef1420b6d22127cd7b87e56e739ee285d66157e0973d72f2313bc15c8a663.
- paste-chatA.txt: 51486ad16f01345a034ffb22122286296879e6fda816b71aafd64f45808e3ff4.
- sb-1b2a-reference.diff: 0f27c1e51925a14e710061ec6791d55cf3be4149e65ab9c6d203dfca2380aa4a.
- Docs SHA256SUMS is 0c1fef9c09b54d25f6b897ade7d2323416cdc4b49507e498ed8509b649756683. Both patches verify.
- plan-split-sb-1b2a-sb-1b2b.patch f0d84ccd… applies cleanly on d7d8e215.
- checklist-tick-sb-1b2a-after-merge.patch 23fd2b5f… applies after the split. It ticks only SB-1b2a, with FLOOR 1790 and the placeholders `<PR>` and `<SHA>`. SB-1b2b stays unticked.
- Neon v8 is already on main. Its plan patch matches the two plan files on d7d8e215; the commit also added the two QA review docs. From 6e87daa, Neon then split, and split then Neon, both give tree a00ec45c69235089a841bcdeb15dd75338876801. No conflict.

## 2. Size, pins and gates

Measured on the 10 product files, without the symlink.

| Check | Result |
| --- | --- |
| Step size | 349 changed lines (+319 −30). The shipped diff, counting the symlink line, is 350 (+320 −30). Both are inside the 400 cap |
| FLOOR | 1787 → 1790 |
| Files | 10 product files. No src/, src/art, play-stage, data, docs, goldens or fixtures |
| 7 pins | 7/7 unchanged: 4977e22c, 04c152c4, 879c838a, 6fa4688e, 6c78dd73, 31fad1cf, 85b42f99 |
| npm run green | exit 0; 1790 pass / 0 fail; check:floor OK (pass 1790, floor 1790); check:state OK; check:law OK; check:diff findings 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 432 modules, 1452 dependencies, 0 violations |
| Both tsc runs | exit 0 |
| Focused tests, 6 files | 33 pass / 0 fail |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at 0 resizes at 390 and 360 |
| f4b1, solo, after b2s | exit 0; 14 ok; SMOKE PASS |
| check-law | OK |

No project writes in the diff. No requestAnimationFrame or interval added. The one added setTimeout is the existing toast timer, reused for the Clear toast.

## 3. Rulings and 2b scope

- SB-1b2-R1 is labelled an EA ruling. SB-1b2-UX1..4 are labelled UX rulings. No ruling is labelled a CEO ruling.
- UX1: Guide on Sketch defaults Off. It stayed On across tab switches, and Clear and reopen returned to the empty state. Loading a reference sets the guide to the named default Off.
- UX2: Copy Ramps for AI is not in the product diff. No recipe summary card and no locked-palette list of 38 ramps.
- UX3: Clear acts immediately and shows "Reference cleared · Undo". Undo restored the guide On state and ramp 0. After the toast expired, the toast was gone and Palette stayed empty. Close drops the held reference in code.
- UX4: empty Palette has no disabled buttons and a full-width Go to Sketch, 366×52 at 390 and 336×52 at 360. It switches to Sketch, sets data-pulse="1", and leaves the picker closed. The pulse is a 600 ms CSS animation. Under reduced motion the animation is none and Change has a solid 3 px gold outline.

The 350-line figure includes the symlink line. The product diff is 349 lines and stays inside the 2a half of the split. No hidden 2b feature.

## 4. UI measurements

Google Chrome 157, headless, mobile touch. Reference picture made for this review, 6 extracted ramps.

| Viewport | Tabs | Empty controls | Loaded controls | Guide default | Rows | Subtitle |
| --- | --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 115.33×44 | 5 | 12 | Off | 6 | 6 ramps · in Palette |
| 360×800 DPR 3 | 105.33×44 | 5 | 12 | Off | 6 | 6 ramps · in Palette |
| 360×800 DPR 1 | 105.33×44 | 5 | 12 | Off | 6 | 6 ramps · in Palette |

- 0 page errors, 0 disabled controls, smallest control 48×44, 0 overlap, 0 controls outside the viewport or the sheet, no page scroll, no sheet overflow.
- Clear then Undo restored Guide On and the selected first ramp at all 3 viewports.
- Keyboard from Palette: ArrowRight → Debug, ArrowRight → Sketch, ArrowLeft → Debug, ArrowLeft → Palette, End → Debug, Home → Sketch. Focus follows the selected tab.
- Kit empty shots and the cleared-toast shot are pixel-identical to this review's shots. The kit loaded shots show Guide On and a selected ramp, so they are not the default-Off state.
- Idle: 0 animation frames, 0 timeouts, 0 intervals.
- Heap at 360×800 DPR 3, same Palette tab: 5.87 MiB before switching, 6.10 MiB after 30 switches, 6.12 MiB after another 30. DOM nodes 686 and listeners 47 at both later samples. EA's 6.21 → 6.25 MiB was not reproduced as absolute values; the growth is similarly small and then steady.

## 5. Ramp highlight on Sketch

EA did not measure this. On Stone Lantern (Pagoda), selecting the stone ramp draws a gold outline on the stone roof and body. Other extracted ramps that the sprite does not use leave the preview unchanged.

| Viewport | Plain vs stone highlight | Changed pixels | Outside sheet | Overlap |
| --- | --- | --- | --- | --- |
| 390×844 DPR 3 | gold outline on stone | 5094 | 0 | 0 |
| 360×800 DPR 3 | same outline | 5094 | 0 | 0 |

The outline stays on the sprite, inside the stage. Guide On draws a faint 24×28 underlay behind the sprite. Reduced motion was checked on the Change pulse, not on the highlight, which is a static outline.

## 6. Laws

- Law 10: no stored project values are written or rewritten. Session state only.
- Law 12: defaults are named in SB_PALETTE_DEFAULTS. New `??` right sides are names or null. check:diff findings 0.
- Law 13: the held cleared reference is one slot, cleared on undo, toast expiry, toast dismiss, close, reset, reopen and a new reference. The colour set used while drawing a highlight is local to that draw.
- No copied chess tree. Own maker entry. No scope creep into 2b.

## Notes

- After the split, the slice plan still names SB-1b2 in the SB-1c dependency cell, and in two earlier sentences. Not a product defect.
- The guide and paste tell the builder to set TMPDIR to the system temporary directory, as the SB-1b1 guide did. box-paths passes on the kit and the docs patches.
- Apply the checklist tick only after SB-1b2a has merged.
