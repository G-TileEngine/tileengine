# QA review: step ART1d3 units, r1 (PR #127)

Verdict: **OK TO MERGE.** Expected merge tree `90e365139f631a4096f9ec1aad78c0ae50e62e28` (equal to the tip tree), floor 1229, no pin.

## What I checked

- Base: main `a5dd77cc` is `0594f6e7` plus the kit push only (22 paths, no change under src, tests or tools). Guide `f1dd102f`, my kit r2 review `3efafd7e` and r3 recheck `40e4909d` are on main as reviewed. The paste named `0594f6e7`; the gap is the kit push only, so this is not a base fault.
- Tip `424e29c6` (code head `a4db59a5`, tree `90e36513`). `git merge-tree --write-tree a5dd77cc 424e29c6` gives `90e36513`.
- Real `npm ci`, then full `npm run green`: exit 0, 1229 tests, 1229 pass, 0 fail. Tools tsc: the 3 base errors only.
- Count (numstat, handback and lockfile left out): 263 added, 8 removed, 271 total, against the trial's 274. Each file is at or under its cap: art1b2 test 4/4, c1 test 1/1, c2 test 1/1, d2 test 1/1, d3 test 37, bake 3/1, units.ts 64, sprite.ts 2/1, stamps-unit.ts 149 (cap 152).
- Shipped test `tests/tools/art1d3-units.test.ts` is `7be09790`, as in the kit. Kit SHA256SUMS `9a51157f` checks clean in the tip.
- Plants: art1d3 32/32, d2 30/30, d1 31/31, c2 24/24, c1 34/34, b1 38/38, b2 18/18, f2b 25/25.
- Bake at 32 and 48: 26 lines, manifest `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0`.
- `sprite.ts` change is exactly the kit's: trailing `keep: string | null = null`, and the skip line right after `const p`.
- `??` count in tools/art-bake still 8. No empty catch, no new clock or timer. Rule 8 holds on the added lines.

## Flag 1: tools differ from trial tree `a1b73e32`

Only `stamps-unit.ts` (comments, a blank, import order) and `recipes/units.ts` (helpers inlined or moved) differ; src, tests, `sprite.ts` and `bake.ts` match the trial. Accepted after a behaviour check of both trees: `knight` at 32 and 48 for blue, red and the default team, `boy` and `farmer` at 32 and 48, and the `KNIGHT`, `FACE`, `FACE_LEG` and `HAT` exports. 14 cases, 0 diffs. Baking both trees gives byte-equal stdout, manifest and all PNGs. This is a flag, not a reject.

## Flag 2: 271 counted against 274

Lower than the trial because of the trimmed comments above. Every file is inside its cap, so no action.

## Note for the record step

The handback names scratch paths under `/tmp` (bake output and log files). They are not box paths and not shipped code, so they don't block, but the record should not copy them.

## Postmerge

`qa-postmerge.sh <merge> 424e29c6 --qa-tree 90e36513 --floor 1229`.
