# QA review: step ART1c2 oak and fence, r1 handback

Verdict: **OK TO OPEN PR.** QA & Build Guard, 2026-11-28 20:58 London.

- Branch step/step-art1c2-oak-fence-r1-chatA. Tip f95deda74c6a4fa574d452c32773f666d7d45ee6 (handback docs). Code commit 87491177a2ccef2f18ae0f620d3035ba56eaf108 (tree e081925f) on base 9075a020. Both commits are noreply.
- Main is now 014df275, which is docs only. The expected merge tree onto it is 153f0b39963ada553236184f3f4a06f3fcaf2b3c (git merge-tree).
- Clean worktree at the tip: `npm ci && npm run green` exits 0 with 1223 tests, 1223 pass and 0 fail (floor 1223). tools tsc shows only the 3 base errors.
- Plants: art1c2 24/24, art1c1 34/34, art1b1 38/38, art1b2 18/18, f2b 25/25. The tree stays clean.
- `grep -rn '??' tools/art-bake` finds 8 lines, the allowed set. There is no Math.random, Date, performance or getRandomValues.
- 9 Files-list paths plus handback/**, 241 counted lines (limit 252).
- Bake: oak-32 845fe974, oak-48 700e66b0, fence-32 7bf1d595, fence-48 91f33f3c. These are the shipped test's pins. bush-32 and bush-48 are unchanged.
- src, tests, stamps.ts and bake.ts equal the EA trial 8eca5603. The handback has all the required sections, and both helpers and every script are listed.

## Rulings on the tools drift from the trial (asked by CoS)

- **blocks.ts and sprite.ts: acceptable.** linspace and area are byte-identical bodies placed in a different spot, plus a renamed unused parameter (`_v`).
- **fence.ts: acceptable.** `0.2 * (ny > 0.9 ? 1 : 0)` and `(ny > 0.9 ? 0.2 : 0)` give the same double in both branches. Otherwise only blank lines changed.
- **oak.ts: acceptable.** The order of draws from defaultRng(seed) is unchanged: area makes no draws; two random() per cell for every cell, kept or not, because the `> 1.0 continue` comes after both draws; then integers() before random() per clump, because JS evaluates arguments left to right. The tufts loop and shadow are identical. `w`/`h` became `bw`/`bh`, the inlined predicates compute the same values, and `at(ys, j)` is the throwing read.
- Some reorderings are exact, because IEEE addition is commutative: `-tw + ox` becoming `ox - tw`, and `-(…) + oy` becoming `oy - (…)`. `x ** 2` becoming `x * x` is exact in V8. Pins hold at 32 and 48 and for seeds 400 and 417.

## Carries (nits, not blocking)

1. oak.ts root flares: `ox + sd*tw - a*sc` regroups the trial's `sd*tw - a*sc + ox`. That can differ by one ulp when sc ≠ 1. Pins and the Python ref are sc = 1 only, so nothing catches it. If a later step uses sc, pin one sc ≠ 1 oak against the Python.
2. oak.ts area(): gx and gy are computed twice per pixel, once in the predicate and once in the shade. This is offline bake time only.
3. From the r2 kit review: linspace(…, 1) returns [stop] where numpy returns [start]. Unused at num = 1.
4. The five ART1c1 carries are still open (docs/qa/step-art1c1-review.md).
