# F3c Sunny pass docs edit: QA review (r1)

QA & Build Guard, 2026-11-29 London. Base main `014df275`. Staged in /workspace/share/f3c-row/.

- Plan r8 `a8f2824a9367f8f99ea73ea5fb1d065c6f555fed250d0b533ac9f9c56d273f30` (463 lines), roadmap r15j `d37831a659ea0b8dbdd2d39188c66dfce9236778f4a944016dfe6f2e3bba12a1` (323 lines), diff `a8fb269e` (84 lines).
- `git apply --check` clean on `014df275`; applying gives exactly the staged bytes; only those 2 files change (+18/−16).
- Order lines (plan L88, roadmap L97) agree: F3b → F3c → F4. Roadmap table row L119 matches plan row L83.
- Plan-cite shift +1 after L82 is complete in the roadmap (L77–L86, L88, L90, L110 all resolve). r7/r15i history entries keep their old numbers, as before.
- Attribution: the CEO "Yes" is cited as typed, 29 Nov 20:38 London, via CoS (reported by CoS, not seen by QA). The DSK ruling and the EA trial are named as open items, not CEO rulings.
- Scope: must-nots (no sprite pixels, no `tools/art-bake/`, no gameplay, night or weather, no lamp/wash/dim change) are stated. Cites checked: art-style L43, L54, L56, L57, `light.ts` L80 `createMoonlit` all resolve.

**Must-fix (1):** plan L83 cites "roadmap L241, L298" for the rain/weather rows. Those are base numbers. In roadmap r15j they are L242 (Weather and animated world, post-launch) and L299 (`weather-time-backlog.md`); L241 is now the UI-export row and L298 `validator-todo.md`. Change to "roadmap L242, L299".

**Not verified:** "its notes are in tileengine-private" (not readable from the review worktree).

**art-style L57 pointer:** not wanted. Same as the F2a precedent: art-style stays as is; the DSK ruling owns any change there.

Verdict: NOT YET. OK TO PUSH once L83 reads "roadmap L242, L299" and nothing else moves (re-check is a byte diff only).
