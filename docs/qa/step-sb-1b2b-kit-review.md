# Step SB-1b2b Kit Review — Palette tab part B, v1 and rebased v2

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **v1 kit:** sb-1b2b, base b9496c86fa8b4ab3f69f6caeac611b495cd32aa5
- **v2 kit:** sb-1b2b-v2, base a557a5fb9ba55710c4b32fad9b3794341f0a97c6 (current origin/main)
- **Branch named by both pastes:** step/sb-1b2b-r1-chatA

## Verdict

**NEEDS REWORK.** Two must-fixes in the product diff. The v2 rebase itself is correct, but v2 carries the same product diff as v1, so both defects are in v2. The verdict is based on the v2 paste.

## Must-fix

1. **The project-deleted toast loses its Undo button.**
   - Cause: home.ts line 136 now renders the toast's Undo button only when `state.undo !== null`. `remove()` (home.ts line 301) sets `state.toast = "Deleted · Undo"` and never sets `state.undo`, so on the home screen the button is dropped. The toast text still says "Undo".
   - Repro: fresh anonymous clone at a557a5fb, apply sb-1b2b-v2/sb-1b2b-reference.diff, build the maker. Create a Demo project, open the menu, go to My games, open the project menu and tap Delete. The toast reads "Deleted · Undo" with **0 Undo buttons**, and the deleted project cannot be restored from the toast.
   - On the base build (b9496c86; home.ts is identical on a557a5fb) the same steps show "Deleted · Undo" with **1 Undo button**, and tapping it restores the project.
   - Fix: keep Undo on the delete toast, for example by giving the delete toast its own undo marker, or by hiding Undo only for the copy toast. Keep the copy toast free of a dead Undo button. Add a test for the delete toast.

2. **A cleared reference stays held when Copy Ramps for AI replaces the "Reference cleared · Undo" toast (Law 13).**
   - Cause: the new `sb:pal:copy` branch in home.ts calls `window.clearTimeout(timer)`, which cancels the Clear toast's 6000 ms timer. That timer was the one that called `sketchDropUndo()`. The copy branch sets `state.undo = null` and starts a new timer that only clears the toast. Nothing drops `clearedRef`.
   - Repro: open Bake Sketchbook, load a reference, open Palette, tap Clear Reference. While "Reference cleared · Undo" is showing, tap Copy Ramps for AI. The toast becomes "Copied 38 ramps for AI." with no Undo. Wait for it to expire. With forced garbage collection, a WeakRef to the cleared reference, its extracted data and its thumbnail are **still alive**. They are released only when the Sketchbook closes.
   - Control cases: letting the Clear toast expire, or swiping it away, releases the reference, as SB-1b2a requires.
   - Fix: when the copy action replaces a pending sketch Undo toast, drop the held cleared reference, and make sure the reference is released once no Undo can reach it.

## 1. Kits, hashes and rebase

| Check | Result |
| --- | --- |
| v1 SHA256SUMS | 5531f325bddeda737bbe474408ac41ba3a25ebbdae84f8df3a275e449b62db4d, 11 entries, all verify |
| v1 files | step-sb-1b2b.md 44fc64c3… (579 lines), paste d243e8a3…, diff 085fe6e4…, 8 PNGs |
| v1 docs | SHA256SUMS 5b998160…, tick 526296d9…, applies on b9496c86 |
| v2 SHA256SUMS | ccbecee71d65f610650e0ac85f88d91b9d4efb7d286f4db3e58cdf451f3def7d, all 11 entries verify |
| v2 files | step-sb-1b2b.md 395782a8c9a8be896009b09147395baf2ab4d5175b02c51b74c1a5292291f43e (579 lines), paste b995c4abae3b6b8b16a6d24810d59658adcc3c4089994578f091aca190981710, diff 085fe6e4… |
| v2 docs | SHA256SUMS ecc2fc00ae33827a3fda00da57c66815179006815de9d6ac3d274e04d414b5f3, tick 7d51c036cef5e39070f1a04726f60fdf7adfb9019ad76e292ee283f261c72b22 |
| v1 folders | Unchanged: all v1 hashes still match the values above |
| Product diff | The v1 and v2 diff files are byte-identical, including the index lines. The diff embedded in each guide is byte-identical to its diff file |
| PNGs | All 8 v2 PNGs are byte-identical to v1 |
| Guide v1 → v2 | Only lines 5, 6 and 38 change: the base b9496c86 → a557a5fb and the expected tree 0f8e6631 → ec8d4d94 |
| Paste v1 → v2 | Only the guide sha256 and the base change |
| Docs v1 → v2 | Only the index line and the hunk context line (checklist status v9 → v10) change |
| origin/main | Now a557a5fb9ba55710c4b32fad9b3794341f0a97c6, "docs(plan): Phase 1c.4 people plan v10b and QA docs reviews", parent b9496c86. It changes only docs/maker/phase-1c4-checklist.md, docs/maker/phase-1c4-slice-plan.md and adds two docs/qa reviews. None of the 6 product files changed; their base blobs are the same on both commits. gh-pages is still d1ba6d57 |
| v1 tree | Applying the diff on b9496c86 gives **0f8e6631380ecf5911eed1cbccfee8adc1cdd6da** |
| v2 tree | Applying the diff on a557a5fb gives **ec8d4d94cbed70971a3794f9e227f97c5f6053f8** |
| Files | 6 product files, all mode 100644, blobs match the Files table. No symlink added; the only symlink is the pre-existing tools/maker/catalogue.json |
| Size | 340 changed lines (+309 −31) against b9496c86 and against a557a5fb |
| FLOOR | 1790 → 1794 |
| 7 pins | 7/7 unchanged: 4977e22c, 04c152c4, 879c838a, 6fa4688e, 6c78dd73, 31fad1cf, 85b42f99 |
| v2 tick | Applies on a557a5fb after the diff. It changes one checklist line, ticking only SB-1b2b with FLOOR 1794 and the PR and SHA placeholders |
| Box paths | v1 and v2 kits and docs pass box-paths, including copies of every file under a text extension. A raw grep finds only the generic system temporary directory in the TMPDIR setting (guide line 67, paste lines 7 and 11), as accepted before. No symlinks in the kit folders |

## 2. Gates

Fresh anonymous clone, QA's own scripts.

| Gate | v1 trial (b9496c86 + diff) | v2 trial (a557a5fb + diff) |
| --- | --- | --- |
| npm ci | exit 0 | reused install; lockfile unchanged |
| npm run green | exit 0; 1794 pass / 0 fail; check:floor OK (pass 1794, floor 1794) | 1794 pass / 0 fail; check:floor OK |
| tsc --noEmit -p tsconfig.json | exit 0 | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 | exit 0 |
| eslint --max-warnings 0 . | exit 0 | exit 0 |
| bash scripts/check-law.sh | check:law OK (src) | check:law OK (src) |
| check:state | OK | OK |
| check:diff | findings 0 (base b9496c86) | findings 0 (base a557a5fb) |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 432 modules, 1452 dependencies, 0 violations | same |
| Focused tests, 7 files | 37 pass / 0 fail | not rerun; same product files |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at 0 resizes at 390 and 360 | not rerun; same product files |
| f4b1, solo, after b2s | exit 0; 14 ok; SMOKE PASS | not rerun; same product files |

## 3. Scope

The plan row 11b on both bases reads: "Palette tab part B (EA ruling SB-1b2-R1): recipe summary card, locked palette list (38 ramps, used marked), and Copy Ramps for AI." The diff adds those, plus the UX4 follow-on bar and the parked recipe-button name wrap named in the guide. No SB-1c item (palette lock pill, Op-ID, Marks, Normals, Art Health, macros) and no src/, docs/ or data edits.

- **Recipe card:** 48×48 canvas shown at 50×50 with its border, painted thumbnail, "Moss Crate · v1" or "Stone Lantern (Pagoda) · v2". The subtitle "Selected ramp: highlights on Sketch" appears only while a ramp is selected.
- **Locked palette:** closed by default (aria-expanded false), label "38 ramps · • used here", 38 display-only rows in palette.json order. Pagoda marks 5 used: leaf, glass, stone, glow, petal_pink, matching its materials. Inner list clientHeight **148**, scrollHeight **1374** on Pagoda, overflow-y auto. It stays open with its scroll position across tab switches and resets closed on reopen. On Moss Crate the scrollHeight is 1366 because only one row is marked used and marked rows carry a border.
- **Rows come from the real palette:** sketchbook-palette.ts builds the list from `Object.keys(PALETTE.ramps)`, and PALETTE is src/art/palette.json imported by src/art/palette.ts. No copied list. src/art/palette.json and tools/art-bake/palette.json parse to the same content.
- **Copy format (UX2):** with a reference, "Reference: ref6.png (48×48, 6 ramps)" followed by "ramp_1: … -> nearest water (ΔE 22.3) […]". Without a reference, "Locked palette (38 ramps)" followed by 38 "<name>: #hex …" lines, used ramps ending " • used". Both were read back from the clipboard.
- **Fallback:** with clipboard writeText rejecting, execCommand copied and showed the toast. With clipboard rejecting and execCommand returning false, the inline read-only textarea appeared with "Select and copy the ramps below." above the bar, and its text could be selected in full. The ramp list scrollTop stayed 30 → 30 at all three viewports. The textarea's own scrollTop resets to 0 after a tab switch; the ruling's scroll position is the list's, which is kept.
- **UX4 follow-on:** empty bar is Go to Sketch (primary) + Copy Ramps for AI, 179×52 at 390 and 164×52 at 360. Loaded bar is Clear Reference + Copy Ramps for AI (primary). One primary per sheet. Empty copy copies the locked palette and toasts "Copied 38 ramps for AI."
- **Recipe-button name:** one CSS line added. "Stone Lantern (Pagoda)" and "Stone Lantern (Kasuga)" show in full, wrapping to two lines inside the 48 px button at 360, and at 390 with DejaVu Sans. Horizontal clip 0 px in every case. The name keeps overflow hidden, so nothing spills.

## 4. UI

Google Chrome 157.0.8103.78, headless, mobile touch, on the v1 trial. QA's own six-colour reference. Shots are in sb-1b2b-qa-shots beside this review.

| Viewport | Empty controls | Accordion open | Loaded controls | Smallest control | Bar buttons |
| --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 7 | 7 | 14 | 48×44 | 179×52 |
| 360×800 DPR 3 | 7 | 7 | 14 | 48×44 | 164×52 |
| 360×800 DPR 1 | 7 | 7 | 14 | 48×44 | 164×52 |

- 0 page errors, 0 console errors, 0 disabled controls, 0 controls under 44 px, 0 controls outside the viewport or sheet, no page scroll, no panel or wrap overflow, at empty, accordion, loaded, copied and undo states.
- Overlap: 0 at 390. At 360 the loaded Palette reports one overlapping pair, ramp row 6 and the Locked palette button. Row 6 is scrolled fully out of the ramp list's visible area (its clipped range is empty), so nothing visibly overlaps. The same clipped-row effect explains the counts in the fallback states.
- Kit screenshots: the 390 and 360 empty and accordion-open kit PNGs are **pixel-identical** to QA's renders with Pagoda selected. The loaded and fallback kit shots use a different reference picture.
- Touch: swiping up inside the open accordion scrolled it 0 → 75 → 460 (maximum 1218). The page, document and panel stayed at 0, including after wheeling past the end. Nested scrolling does not move the page.
- Keyboard: tab arrows, Home and End move across Sketch, Palette and Debug with focus following. Tab order reaches the accordion button, Clear, Copy and Close, and stays inside the Sketchbook. **Accordion focus:** Enter or Space toggles the accordion once, then focus falls to the page body because the sheet rerenders, so a second key press does nothing until the user tabs back. Non-blocking, but worth fixing with the rework.
- Idle: 0 animation frames, 0 timeouts and 0 intervals on empty and loaded Palette at all three viewports. The only added timer is the reuse of the existing 6000 ms toast timer.
- OPFS contents unchanged.

## 5. EA's asks

**Heap.** 360×800 and 390×844, DPR 3, forced garbage collection before each sample, toggling the accordion:

| Sample | Heap | DOM nodes | Listeners |
| --- | --- | --- | --- |
| 0 toggles | 5.83 MiB | 503 | 44 |
| 30 toggles | 6.04 MiB | 503 | 44 |
| 60 toggles | 6.08 MiB | 503 | 44 |
| 90 toggles | 6.08 MiB | 503 | 44 |
| After 60 Sketch/Palette switches | 6.14 MiB | 503 | 44 |

Both viewports gave the same figures. Heap levels off. EA's 10.24 → 11.19 MiB was not reproduced as absolute values. Law 13 holds for toggling, but not for the copy-after-clear case in must-fix 2.

**Toast.** The copy toast "Copied 6 ramps for AI." and "Copied 38 ramps for AI." has **0 buttons**, so no dead Undo. "Reference cleared · Undo" still shows 1 Undo button, and Undo restores the reference, Guide and selected ramp. The home "Deleted · Undo" toast loses its button (must-fix 1). Room, unit, rule, level and effect toasts set `state.undo`, so they keep Undo.

## 6. Laws

- Law 10: no project writes; OPFS unchanged.
- Law 12: new `??` right sides are names or null. check:diff findings 0. No trailing blank lines.
- Law 13: fails for must-fix 2. Accordion toggles are bounded.
- No new requestAnimationFrame or interval. No copied chess tree. Own maker entry.

## Notes

- The guide's reference table counts 7 empty controls and 14 loaded controls, matching QA. Its accordion scrollHeight 1374 matches Pagoda.
- The v2 paste still names branch step/sb-1b2b-r1-chatA, the same as v1.
- Apply the checklist tick only after SB-1b2b has merged.
