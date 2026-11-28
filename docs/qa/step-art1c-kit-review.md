# QA kit review: step ART1c stamps and trees, r1 (2026-11-28)

Verdict: SPLIT, plus one must-fix to carry into both parts.

Reviewed: the kit in `/workspace/share/art1c/`. The top-level `SHA256SUMS` is 58ba9057 and `sha256sum -c` passes. The guide is `step-art1c-stamps-trees.md` ec2b3c2a (172 lines). `SPLIT.md` is 58e2269e. The trial `art1c-trial.patch` is 73b92761, applied as `9aa5f6d6` (tree `1f5379fc`) on main `74bfde03`. Green, lint, check:law, tsc and the plant runs come from the EA's own report (`VERIFY.md`, `verify/art1c/`). QA did not rerun them, because the split changes the kit.

## Ruling: the stamp grids count toward the 400

Plan L77 says "the stamp grids count as lines unless QA rules them generated data". These grids are not generated: no tool or script makes them. They are hand-authored pixel data, ported row for row from `b-r3/stamps.py`. The builder still has to land all 118 lines of `stamps.ts` L11–L128 exactly, and the sha pin only catches a slip after it happens. That makes them counted lines, the same as a verbatim kit test file, which counts. With them the step counts 459 (+450/−9), over 400 by 59.

So ART1c runs as two steps, as `SPLIT.md` proposes: ART1c1 (rng, the writer, BUSH and the bush, about 260) and then ART1c2 (LEAF and TUFT, the oak and the fence, about 225). ART1c2 is based on ART1c1's merge. Each part needs its own trial, plants, pins and a QA kit review before its go-line.

## Must-fix (law 12): no new `??` in tools/art-bake

The precedent is the ART1b1 build review must-fixes 1–3 and the ART1b1 r2 shim list. The trial adds 8 lines with `??` fallbacks:
- `recipes/bush.ts`: `clumps[...] ?? []`.
- `recipes/oak.ts`: `leaf[...] ?? []`, `tufts[...] ?? []` and `(t[0] ?? "")`.
- `rng.ts`: `pool[dst] ?? 0`, `pool[src] ?? 0`, `pool[i % 4] ?? 0` and four `w[i] ?? 0n`.
- `sprite.ts` `stampAt`: `(grid[0] ?? "")`.

Each is an index that is always in range, so the default is dead code, and it is a silent default. Read each one through `at()` instead. That's the throwing reader in `sprite.ts` L63; export it, or make a small shared one. These are one-for-one swaps, so the counts barely move. After the fix the only `??` left in tools/art-bake should be the ART1a shims (`sprite.ts` L30, L35, L46, L51, L98, L99), the Ruling 7 bias line (L90) and `bake.ts` L44.

## Checked and fine

- Rule 8: the new braceless forms are only `if (...) continue;` and `if (...) return ...;`. There are no one-line chained statements.
- Law 12 throws: `defaultRng` refuses a seed outside 0..2^32−1, and `integers` refuses a bound outside 1..2^32−1. Plants C6 and C7 cover both.
- `integers(1)` returns 0 without a draw, and plant C4 covers it. That matches numpy, where a range of 0 makes no draw.
- The Lemire threshold `(M32 − (n−1)) % n` matches numpy's 32-bit bounded path.
- Plant anchors: the 46 plants each name one file and one exact string, and they cover rng, the writer, blocks, oak, bush, fence and the bake. This is per the EA's run of 46/46; QA did not rerun it.
- The EA rulings are acceptable as EA calls, not CEO rulings:
  - FLOWER grids move to ART1e with the ground recipe that uses them. CoS will fix plan L77, which still lists flowers under ART1c.
  - `RECIPES = { ...PROPS, ...NATURE }` keeps the frozen ART1b2 Q18 anchor.
  - The fence's `SCALE` 1.0 has no Python counterpart; it is the EA's identity value, and the guide should label it that way, not as "the Python's".
  - Re-pinning the manifest is by ruling.
  - The shadow y-up or y-down label is with DSK. The numbers stay as the Python gives them.

## For the split kits

Each part's guide carries the law-12 fix. ART1c1's re-pins of the ART1b2 test name the exact lines, and ART1c2 re-pins again on top of ART1c1. The grid sha pin (9489190d) moves to whichever part completes `stamps.ts`, which is ART1c2. ART1c1 pins the BUSH grids alone.
