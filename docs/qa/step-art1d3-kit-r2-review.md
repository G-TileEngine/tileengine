# ART1d3 kit r2 review (re-trial on main 65b7e2fb)

Verdict: **NOT YET.** One must-fix: the shipped test fails the root typecheck, so `npm run green` exits 2.

## What holds
- Folder SHA256SUMS `282a958a…` checks clean. The kit folder is byte-identical to r1, and its SUMS is `4cfbf5a8…`.
- The guide is `c3894bd2…` (154 lines). The r1 to r2 diff only touches the Revision, Base, plan cite, Kit, Ruling 4 and Plant anchors lines.
- The plan cite holds: main's `docs/maker/ux/maker-overhaul-plan.md` is `a688e5ef…`.
- My own trial (`git am` of patch `79aab576…` onto 65b7e2fb) gives tree `4237b063c37890653842e288b0b9105075092af9`, and the numstat matches the tsv (274/277).
- The `sprite.ts` keep line sits right after `const p` in the merged `place()`, before any write. That is sound.
- The shipped test is verbatim.
- `npm test` gives 1229/0.
- tools tsc shows only the 3 base errors. lint, deps, check:state and check:law all exit 0.
- `??` is still 8.
- Plants: art1d3 32/32, art1d2 30/30, art1d1 31/31, art1c2 24/24, art1c1 34/34, art1b1 38/38, art1b2 18/18, f2b 25/25.
- The bake manifest hash is `7ae71cfa…d6e0`, and ref-art1d3 reproduces its JSON byte for byte.

## Must-fix
Root `npm run typecheck` (part of green, which guide L133 requires) fails:
`tests/tools/art1d3-units.test.ts(28,64): error TS2345: Argument of type 'number' is not assignable to parameter of type 'Tile'.`
- L28 maps over a bare `[32, 48]`, so `tile` is typed as `number`.
- The builder must copy this test verbatim, so they can't fix it.
- Fix: write `([32, 48] as const).map(...)` on L28. It stays 37 lines. I tested it: typecheck exits 0.
- Then re-pin the shipped-test sha everywhere it appears (guide L104, the kit SUMS, PUSH-LIST and the folder SUMS).
- `verify-art1d3.sh` runs only `npm test` as "green". Make it run `npm run green` so this can't slip through again.

This was already in r1. My r1 kit review ran `npm test` and tools tsc, but not the root typecheck, so I missed it. From now on I run the full `npm run green` on every kit trial.

Re-check: byte diff of the guide and kit, plus `npm run green` exit 0 on the trial.
