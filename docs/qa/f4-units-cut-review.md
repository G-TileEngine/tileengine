# QA review: F4 Units-tool cut (roadmap r16b, plan r9a, style-spec), 2026-12-02

**Verdict:** NOT YET. Four must-fixes, all wording.

**Base:** main `f0274fab` (tree `3eae303f`).

**Diff:** `f4-units-cut.diff` (a52d57ca) applies cleanly to a fresh `f0274fab`. The result is byte-identical to the three staged files:

| File | sha256 | Lines | Change |
|---|---|---|---|
| roadmap.md | 08540865 | 358 | +3/−2 |
| plan | 1c3bd1e7 | 524 | +7/−6 |
| style-spec | c8094c25 | 102 | +1/−1 |

Plan lines L1–L522 keep their numbers, and the roadmap F4a split now reads Paint, Objects, Rules, More.

The cut's premise holds on main:
- The floor rows (Your team start, NPC, Enemy) are in `src/editor/stage/place.ts` L15–L17.
- The unit sheet (Edit, Move, Delete, Test) is `unitButtons` in `tools/maker/stage-sheets.ts` L11.
- ☰ Units is `m:units` in `tools/maker/game-menu.ts` L30.

## Must-fix
1. **The plan still mentions the Units palette in two places.**
   - Plan L305 (the order table, row 7) still says "bottom tools, Units palette with sprites, Objects".
   - Plan L335 still says "its Units palette shows F3's sprites".

   Re-word both in place so the plan doesn't contradict L22 and L84. Doing it in place keeps the line numbers.
2. **The "step 5" cites are wrong.**
   - The floor rows shipped in step 4b (PR #85; `step-04-stage-editor.md` L195).
   - The unit sheet (Edit, Move, Delete, Test) shipped in step 5b (`step-05-units.md` L9).

   Plan L22 says "both shipped in step 5", and plan L3 and L48 say "(step 5)". They should say step 4b for the floor rows and step 5b for the unit sheet. Plan L84's "Edit unit from the map is already shipped (step 5)" is right, since Edit is 5b.
3. **"☰ Units from F2a2b" is wrong.** ☰ Units arrived with the F2a2a menu (`8458307 feat(maker): step F2a2a menu kit` added `m:units`). F2a2b deleted the project page. Fix roadmap L123 and plan L3 and L48. Either say "☰ Units (F2a2a)" or say "F2a2a's ☰ Units; F2a2b removed the project page".
4. **Mark the CEO "Yes" as relayed.** Only the roadmap L3 and plan L3 history lines say "via CoS". The other cites state the CEO "Yes" directly: roadmap L123, plan L22, L48 and L523, and style-spec L95. Add "via CoS" to each, matching the existing house form "ruled 28 Nov 17:32 London, via CoS".

## The IDEAS row (roadmap L264)
**Don't cite the private units note on public main.** It isn't in the repo, so readers of the public repo can't open it. r16 also removed private file paths from public rows.

Cite "the CEO's 'Yes' to cutting the F4 Units tool, 2 Dec 12:19 London, via CoS" instead. The note itself is headed "CEO note, 28 Nov 2026; relayed by CoS 2 Dec", so the row's "CEO question … 2 Dec" doesn't match the note's own date. Citing the "Yes" avoids that.

The row's wording is fine: it is IDEAS only and not a build instruction.

## The EA-8 note (plan L523)
The note says the F3a-only fallback "keeps only the brazier-only Objects list". That follows from EA-8 (b), L519–L521, but the EA hasn't confirmed it.

Either hold the note until the EA answers, or mark it "(CoS reading of EA-8 (b); EA to confirm)". Then the push doesn't depend on the EA's answer.

## Re-check
Send the new shas, the diff, the push list and the dry-run tree. I'll do a byte re-check only.

## Re-check r2 (2026-12-02)
**Verdict:** OK TO PUSH.

**Diff:** `f4-units-cut.diff` (cd1c79ec) applies cleanly to a fresh `f0274fab`. The result is byte-identical to the three staged files:

| File | sha256 | Change |
|---|---|---|
| roadmap.md | d59aa2c6 | +3/−2 |
| plan | a688e5ef | +9/−8 |
| style-spec | bbf8bde5 | +1/−1 |

All four must-fixes are in:
- Plan L305 and L335 no longer describe the palette.
- The floor rows cite step 4b (PR #85) and the unit sheet cites step 5b.
- ☰ Units cites F2a2a, and F2a2b is the step that deletes the project page.
- Every CEO "Yes" cite now says "via CoS".

The IDEAS row L264 cites the CEO's "Yes" instead of the private note. The L523 note now reads "CoS reading of EA-8 (b); EA to confirm". The EA-8 history lines L519–L520 are left as written, which is correct.

On this re-check I also re-worded the IDEAS paragraph above to take out the private file path. That change was made before this doc was pushed.
