# QA review: step F2b my games, r1 (PR #122), 2026-11-28

Verdict: OK TO MERGE. Merge onto main `f8fed4d5` with `--expect-tree 0a24e6943466bbf768991b663709d480d3b8d452`.

Reviewed: tip `402ebd20` (tree `5109c9a1`), which only adds `handback/step-f2b-my-games/r1/` (12 files). Code head `98648eb4` (tree `3d476bbb`), one parent `9b9c8ce4`. Both commits have the noreply author.

- Merge tree: `git merge-tree --write-tree f8fed4d5 402ebd20` gives `0a24e694`.
- Green on that merge tree: 1216 pass, 0 fail, which meets floor 1216.
- tsc shows only the 3 base errors: page.ts L101 TS18047 and home.ts L192 ×2 TS7053.
- Plants: 25/25 caught on the merge tree.
- The test `tests/tools/f2b-my-games.test.ts` is verbatim (`baa47102`).
- Size: the 11 Caps files exactly, 153 counted (139 added, 14 removed) against caps of 161.
- Product: the code head tree differs from the EA trial tree `2d4261c3` only by the kit and docs that `9b9c8ce4` already carries. All 11 product files are byte-identical to the trial, so there is no layout rewrite.
- Must not: the only src change is `src/editor/project/home.ts` (`agoOf` plus the row meta). An unparseable `updatedAt` shows "unknown" instead of a silent fallback. Rule 8 is clean.
- Look: `look/my-games-two-390.png` matches f07. It has the hero card with LAST EDITED and Continue, then ALL GAMES rows with "Edited just now · 1 stage", ⋯ and a chevron, then New project. The look carries follow guide L306–309.

Non-blocking carries from the kit review still stand:
- the chevron is `--muted` where f07 shows it in ink;
- Continue on the hero isn't inert behind the scrim;
- refresh() reads the top tree twice;
- files pile up in tileengine/last/;
- plants-f1.py crashes (a pre-existing problem).

After the merge I'll run postmerge with the merge sha, tip `402ebd20`, `--qa-tree 0a24e694` and `--floor 1216`.
