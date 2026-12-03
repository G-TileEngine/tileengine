# QA review: ART2b2 kit r2 (step-art2b2-folk)

Verdict: **OK TO SEND.** No must-fixes.

Base `3fa29b50`. Trial `d59d3b72`, tree `c55a42f20dbacce158f8786ec489b19b78b77a40`, patch sha256 `e452c5da…d1ec8`. Guide sha256 `c3f79f37…d6ce`. Kit SHA256SUMS `3f88e4b5…c502`.

r1 was held at the EA's request, before any verdict, so r2 is this step's one kit review. The r1 findings were sent to the EA on 2026-12-03 and are folded into r2.

## What I checked

- `git am` on `3fa29b50` gives tree `c55a42f2`. The numstat matches the kit. The diff covers exactly the 12 files in Files, and nothing in `src/` changes.
- Counted lines are 400 of 400, and every cap is exact: body 198, folk 63, pack 20, ground 3, art2-pack 4 and test 112.
- green passes 1256 with 0 failures. `tsc -p tools/tsconfig.json` shows only the 3 base errors. The `??` count in `tools/art-bake` is 8.
- The kit's SHA256SUMS check 11 of 11, and the box SHA256SUMS all pass. Both shipped tests are verbatim; `art2b2-folk.test.ts` is `0f77539c…`.
- The ref script reproduces `ref-art2b2.json` and all 6 PNGs byte for byte. The 5 committed pack PNGs equal the ref pixels.
- `pack.ts` prints 9 lines and leaves git clean. The knight is `93eb7bb2…`; the other 4 units are unchanged from r1. The bake is unchanged: 26 lines, hash `7ae71cfa`.
- Plants:
  - this kit: 70 of 70;
  - ART2a: 34 of 34 (A10 and A25 dropped, as ruled in ART2b1);
  - ART2b1 38, ART1e 40, ART1d3 32, ART1d2 30, ART1d1 31, ART1c2 24, ART1c1 34, ART1b1 38, ART1b2 18 and F2b 25, all caught.
- Pixel smoke on the 5 unit sheets: 10–16 colours per cell, alpha only 0 or 255, and 3 distinct views per unit.
- The manifest's unit rows carry clips `idle-down`, `idle-up` and `idle-right` at frames 0, 1 and 2 and 150 ms each. `noMirror` is true for the Knight, Archer and Cleric.

## The r1 must-fix is closed

The r1 trial baked bad garment ramps without throwing. `parts()` now throws `art-bake: garment "<name>" has ramp "<ramp>"` unless the ramp name exists and `n` is an integer from 2 to len−1. The cases `steel:abc`, `steel:99`, `steel:1` and `nope:5` are in the shipped test, and plant C33 covers the throw.

The guide's Ruling 3 now allows only `"name:n"`, so a bare ramp name throwing matches the guide.

## Rulings and citations

- **Ruling 6**, the Knight's tabard, is credited to UX at 2026-12-03 02:15. This matches UX's message. On the sheet:
  - the front view has a hem notch;
  - the back view is one panel;
  - the side view has a thin flap past the leg line (side opaque pixels went from 374 to 379);
  - the gold belt is kept.
- **Ruling 8**, the clip names and the manifest-only `from` and `shadow`, is credited to DSK's OQ4 answer.
- `project-format.md` §6.3 L885–887 is quoted correctly (facings, actions and the `<action>-<facing>` naming).
- **Ruling 13** limits `or()` to the type-optional Shape fields `gap`, `oz`, `t0`, `t1`, `dz` and `rz`. That closes the r1 note.
- These citations still hold from r1:
  - my ART2b1 r1 review, L64 and L65;
  - plan L80, L88, L157, L159, L162 and L176 (sha `a9267d26`);
  - skeleton5 L10–L13 (sha `71abde16`).

## Notes (not blocking)

1. **Doc drift.** The guide says body.ts "dropped two comments", but the r1→r2 diff removes three: the module header, the mannequin line and the marks line. Fix the word before the push.
2. **No slack.** Every cap and the 400 total are exact. Any extra line from the builder is over the limit, which the guide already says means stop and report.
3. **The tabard at 1×.** The front notch is only a few pixels at the hem, and the front silhouette is unchanged (666 opaque pixels, as in r1). Whether it reads as two flaps is a look question for UX and the CEO's eye pass, not a QA check.
4. **Carried, not from this step.** On `3fa29b50`, ART1a's plant P11 and F1's plant script (a missing `tools/maker/project.ts`) already fail the same way.
