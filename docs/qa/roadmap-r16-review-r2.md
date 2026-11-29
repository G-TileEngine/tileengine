# QA re-check: roadmap r16 / plan r9, rebased on main 0a778b79

Verdict: **OK TO PUSH.**

## Files
- Roadmap: f900c511, 357 lines.
- Plan: e7cec02e, 523 lines.
- Diff: ff37dc39. It applies cleanly to a fresh 0a778b79, and the result is byte for byte both staged files (roadmap +51/−17, plan +65/−5).
- The plan's L77–L79 match main (966182c3) exactly.

## Push set
List a98e3b34, 5 files:
- roadmap f900c511
- plan e7cec02e
- DSK r16 421e050c
- DSK F4b 2f1de3ac (19 lines)
- QA review 8b10c5ea

My own build of the set onto 0a778b79 gives tree 546a1fa7fd2a2eebc76e57e6076ac9e01cd5b32c, the same as CoS's dry run.

## Must-fixes from roadmap-r16-review.md (byte diff against the r1 staged roadmap 796a31ff)
1. **Fixed.** L3 has no DRAFT wording and no box path. It now says "the EA, UX and DSK back the cached hybrid and Modes has no objection", which matches L122 and plan § (i).
2. **Fixed.** L122 now says where the sky band lives is open between UX (cached, world space) and the EA (screen space), cites plan § (i) L216, and says F3c-T settles it.
3. **Fixed.** Each of these is now a one-line pointer ("CEO rulings are in the cozy stealth design r9 (private); facts go into the guide") or is back to main's wording:
   - L89
   - L135, L138, L139 and L142–L144
   - L156
   - L160, L161 and L164
   - L151–L152, which are main's L144–L145 word for word

   The L27 source line names no box file. A search of the added lines finds no slime, potion, lure, mood, perma, chit-chat, endgame, basement or 30% detail.

## Other changes
- F9 now records that `linkPx` and the "06c" title are fixed, as I confirmed at c55d59f9.
- New DSK F4b ruling. Its core-types L79 cite (CoreMapObject.footprint) is right. The F4 row (L123) folds it in and keeps the CN as still to come, staged once the F4a/F4b split is confirmed.

## Nit (no rework needed)
The F4 row and DSK F4b N1 cite project-format "L1011" for `objects[].footprint`. L1011 is the `objects[]` heading, and the `MapObject` line with `footprint?` is L1012.

## Still to do
The public stub `handoff/STEP-TEMPLATE.md` still names 5d38af09 as the private sha. The private copy is now 81126cb8.
