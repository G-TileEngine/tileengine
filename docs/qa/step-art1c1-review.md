# QA review: step ART1c1 stamps and the bush, r1 handback

Verdict: **OK TO OPEN PR.** QA & Build Guard, 2026-11-28 19:55 London.

- Branch step/step-art1c1-stamps-bush-r1-chatA. Tip 404f1b0ae2c307e431fce65f09699f9bfb86a346 (handback docs). Code commit b35199322d3c7c8c55d727a51f24dab615a8de72 (tree e3a10d85). Parent is main b81c13c5, so it is a fast-forward. The expected merge tree is e525fe1e2febe3f32c20f3a9f00735493c6e5acf (git merge-tree onto origin/main b81c13c5).
- Clean worktree: `npm ci && npm run green` exits 0 with 1220 tests, 1220 pass and 0 fail (floor 1220). tools tsc shows only the 3 base errors.
- Plants: art1c1 34/34, art1b1 38/38, art1b2 18/18, f2b 25/25. Every plant anchor applied to ChatA's own code.
- `grep -rn '??' tools/art-bake` finds 8 lines, the allowed set. There is no Math.random, Date, performance, getRandomValues or rAF in tools/art-bake.
- Exactly the 8 Files-list paths changed, plus handback/**. That is 294 counted lines against the 303 limit. src and tests equal the EA trial b510333b; tools does not.
- The handback has all the required sections. The helper and every script are listed.

## Rulings on the tools drift from the trial (asked by CoS)

- **arange without Math.max(…, 0): acceptable.** When n ≤ 0, the explicit loop returns [], which is what the trial's Array.from returns (a negative length becomes 0) and what numpy returns. The length and element formula match guide item 6. Behaviour is unchanged.
- **bush.ts drops clamp() around sphere(nx, ny): acceptable.** ellipse() skips any pixel with nx² + ny² > 1, so |nx| and |ny| are always ≤ 1 and the clamp did nothing. The pins match.
- **The rng.ts restructure: acceptable.** I checked by hand that each part matches the trial: the word order in u128, the initial state ((inc + w0)·MULT + inc), the XSL-RR rotation (high >> 58 is the same as state >> 122; shifting by 64 at rot 0 is masked to 0), and the Lemire threshold (2³² mod n is the same as (M32 − (n − 1)) mod n). Plants S1–S8 and S29–S30 catch each part.
- **Moving at() inside blocks.ts, plus the layout changes in sprite.ts: acceptable.** Behaviour is the same, and S32 still catches it.

## Carries (nits, not blocking; fix on the next touch of these files)

1. rng.ts: the two thrown messages lost the `art-bake:` prefix that every other art-bake error carries.
2. rng.ts mix() computes the same Math.imul expression twice on one line. Use a local, as the trial did.
3. sprite.ts stamp() calls `at([...row], i)`, which builds a new array for every pixel. Spread once per row.
4. stamps.ts dropped the EA trial's provenance header comment ("B r3 hand-authored pixel stamps … byte for byte"). The guide's own comment line (`// ---- bush clumps …`) is kept.
5. The handback says stamps.py "lines 102–127". The guide says L102–L128. This is wording only; the grid sha is pinned.

## ART1c2 consequence

The ART1c2 trial (tree 8d8335ef) sits on the EA's ART1c1 trial, not on this code. Its "merge code equals b510333b + 8d8335ef" check no longer holds. The EA must re-trial the ART1c2 patch on the real ART1c1 merge, re-run its plants, and re-issue the expected tree and counted lines. The trial edits blocks.ts and probably sprite.ts, which ChatA laid out differently.
