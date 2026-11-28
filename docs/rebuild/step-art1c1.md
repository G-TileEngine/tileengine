# step-art1c1: stamps, the bush grids and the bush recipe

The rebuild record for ART1c1 (step-art1c1-stamps-bush). Part 1 of 2 of the maker overhaul plan's ART1c (`docs/maker/ux/maker-overhaul-plan.md` L77, order L87, recipe port L152–L156, as the guide on the go-line base `b81c13c5` cites them; QA's split ruling `docs/qa/step-art1c-kit-review.md`). Counted **294** lines (the trial was 292; the limit is 303).

This step ports a numpy-exact `defaultRng`, the stamp writer, the B r3 BUSH grids byte for byte and the bush (bush3) pixel for pixel at 32 and 48 px, moves the throwing reader `at()` to `blocks.ts`, and re-pins the manifest hash. No app, maker, play, format or `map.tile` change. Shadow shapes are y-down from the foot, per DSK ruling `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md`.

Guide: `docs/maker/steps/step-art1c1-stamps-bush.md` r1 (sha256 `cce60bdc4dc66989d9dd4858c4c676c2204f8c740765d5bd06ac989694bacc94`, 165 lines, blob `9038f1874e30ac91cc623d51d8d3fea04777bced`), already on the go-line base.

Kit: `handoff/steps/tests/step-art1c1-stamps-bush/` (`SHA256SUMS` sha256 `d317d544efdebc0d7cd8acfbad20a916efd8cea332012e1933e196d087b06626`, 8 lines, blob `6126a83de967fb87307a0f11df455e260f421c9d`; the shipped test, `plants-art1c1.py`, and `ref/`). The kit was not edited and stays frozen.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `b81c13c571a6759c0e1b17c7101e14b2f818c99d` (28 Nov 18:47:30, tree `06dbe1e087c40867916606cf46beb8c985ee5b2c`). The ART1c1 go-line and kit-push base: the guide, the 9-file kit, the DSK shadow ruling and QA's kit reviews, docs and handoff only on `74bfde03` (the F2b record and README row 42). Product (`tests/`, `tools/`, `src/`) matches `74bfde03` |
| Trial | EA trialled the step on `74bfde03`. Trial commit `d99f46d957d06ab940938728c4f7975d9340278e` (the commit is not in this repo; the tree is present), tree `b510333b7911dca3d2a2d166027c3aaf863d021b` (patch `art1c1-trial.patch`, sha256 `2a609f9a358e2fa87cb7b4eaf6e48ecad2b7789ff0b58d85b55c25d208453ca4`). Counted 292/303 (+276/−16), green 1220/0, plants 34/34, 38/38, 18/18 and 25/25. Product trees at `b81c13c5` are identical to `74bfde03`, so the same 8 product files apply on the go-line base |
| Paste | `a4d152f29b75e85ade7099d580f6b85203b434c00dd21965c159c406c58b3530`, 11 lines. Base in the paste is `74bfde03`. The send-ready copy (sha256 `5d6aa6cedc6c911e2eadbebd9015dff1346ade3c0420950f74d20d3f6b340646`, 12 lines) differs only by one CoS note after the Base line, that main had since moved, by docs only, to `b81c13c5`, and to branch from that sha |
| Guide | `docs/maker/steps/step-art1c1-stamps-bush.md` r1, sha256 `cce60bdc…`, 165 lines, already on the base |
| Kit | `handoff/steps/tests/step-art1c1-stamps-bush/`, `SHA256SUMS` sha256 `d317d544…`, already on the base. `plants-art1c1.py` sha256 `691c8c7e443e5da4589f4985ee0780b99c55b25e41c101082e817dba6c55ec4d`, 54 lines, blob `f64282491fadcf565ebf41efd0b8750ddce5b4f7`, 34 plants |
| Kit reviews | `docs/qa/step-art1c-kit-review.md`, sha256 `e01e52cdf55c9d535bfd04e420f1563a4ba73dcd861f1c204b68aa5614639436`, 39 lines, blob `4f0555d908c8452fb943a50baac49eb8422293ea` (SPLIT, and the stamp grids count). `docs/qa/step-art1c-split-kit-review.md`, sha256 `94c1dc485c1f6f5f99e42368edc0372b5863f7fcdd63004a4eab653f13d00bcd`, 40 lines, blob `3d4c995157fb95fe02ae2a57381aec28bd3f7201`, OK TO SEND for both ART1c1 and ART1c2 (ART1c2's base waits on the ART1c1 merge). Both already on `b81c13c5`, with the DSK ruling `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md`, sha256 `6d68d7ca1bf90cbd7b48d6f1001d3345e8aa53c0bf31df63f68bdad0ab5eddf6`, 8 lines, blob `9e2b4f5ab66ed90206a18b75a3528eb86a887867` |
| Branch r1 | `step/step-art1c1-stamps-bush-r1-chatA` from `b81c13c5`. Code head `b35199322d3c7c8c55d727a51f24dab615a8de72` (19:24:43, tree `e3a10d85cbce4dff0709252f2d96e92f17bd610f`), tip `404f1b0ae2c307e431fce65f09699f9bfb86a346` (19:29:57, tree `e525fe1e2febe3f32c20f3a9f00735493c6e5acf`, hand-back only). Counted **294** lines (trial 292, under the 303 limit). One builder round, no rework. PR **#123**. `src/` and `tests/` are byte-identical to the trial tree `b510333b`; `tools/` is not (five files differ; `bake.ts` matches). QA ruled each tools difference behaviour-equivalent to the trial (four rulings, `docs/qa/step-art1c1-review.md`); the guide's L98 lets bodies differ inside the caps if pins and plants hold. Review: `docs/qa/step-art1c1-review.md`, sha256 `b3db90be9fac785c86bcf235c8fdd83ba665fdc76fa1695e9bfa51d40a7c1506`, 29 lines, blob `b2341b61f30f36f5c4643d1d9a00d00d0f90aaa7`, OK TO OPEN PR (and then OK TO MERGE) onto `b81c13c5` with `--expect-tree e525fe1e` |
| Merge first parent | `b81c13c571a6759c0e1b17c7101e14b2f818c99d` (18:47:30, tree `06dbe1e087c40867916606cf46beb8c985ee5b2c`). This is the go-line base itself: main did not move between the kit push and the merge. Product (`tests/`, `tools/`, `src/`) is identical to the go-line base |
| Merge | PR #123, merge commit `a47dcb181a39a592d876a51fc317b8618d3cfaa1`, 28 Nov 19:46:51. Tree `e525fe1e2febe3f32c20f3a9f00735493c6e5acf` (the tree CoS and QA expected; it equals the tip tree, a fast-forward of `b81c13c5` merged `--no-ff`). First parent `b81c13c5`, second parent `404f1b0a`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #123: Step ART1c1 r1: Stamps and the bush`. `merge-pr.sh --expect-tree e525fe1e`: npm test on the merge **1220 pass / 0 fail** |
| After the merge | `c8911db47178a1c01a0ab8952d8dd19ee255f7f5` (19:47:37, tree `709eb5403f5b61f15cc0380c3524d8c76872e543`) adds only `docs/qa/step-art1c1-review.md`. Product trees of `tests/`, `tools/` and `src/` are identical to `a47dcb18` |
| Postmerge | PASS (QA, 28 Nov). Merge `a47dcb18` tree `e525fe1e` (the tree CoS and QA expected), parent 2 = tip `404f1b0a`, noreply author and committer, src/tests/tools diff merge-base..tip == parent1..merge, pins 5/5, green 1220 pass / 0 fail (floor 1220), smoke 0 failed. ART1c1 is CLOSED from QA's side |
| Tests | 1216 + N=4 (the shipped test `tests/tools/art1c1-stamps-bush.test.ts`, 4 tests, sha256 `98cf2d315554d56fa0131d2c9d6ff3ba7e9cde4fbcec4a31a5e523fd5235c6a3`, 74 lines, verbatim from the kit) = **1220 pass / 0 fail**. The floor after this merge is **1220**. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053). `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. Bake hashes (from the shipped test and the hand-back port check): bush-32 `3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe`, bush-48 `71f4b088dfe50fa6d4a6e9d8b485b9e6ae5ea0fc2102a3918665f37ee5250766`, manifest `[32, 48]` `bbff43e28ecf0c2c7f625de8c08506275885cda9450647d1f56fb9afdeb098ed` (the default-tiles `[32]` re-pin is `d5c70018a8f726696aeb3efe4116055c7298e7cd28957b1edd44c33343d36abf`). Builder smoke was not run (no UI or export file changed). QA postmerge: smoke 0 failed |

## (b) Files

From `git diff --name-status b81c13c5..a47dcb18 -- <the 8 Files paths>`, which is the same product set as against the merge's first parent (the first parent is the go-line base). Line counts are `git diff --numstat` against first parent `b81c13c5`. Caps are the guide's Files table (L63–L73). The trial was 292 (+276/−16); the landed tree is 294 (+278/−16). The limit is 303. `src/` is unchanged.

| File | Status | ins / del | cap | Counted? |
|---|---|---|---|---|
| `tools/art-bake/rng.ts` | A | 85 / 0 | 85 | yes. **85**, on cap |
| `tools/art-bake/stamps.ts` | A | 33 / 0 | 36 | yes. **33**, under cap |
| `tools/art-bake/sprite.ts` | M | 30 / 11 | 42 | yes. **41**, under cap |
| `tools/art-bake/blocks.ts` | M | 24 / 0 | 26 | yes. **24**, under cap |
| `tools/art-bake/recipes/bush.ts` | A | 24 / 0 | 26 | yes. **24**, under cap |
| `tools/art-bake/bake.ts` | M | 4 / 1 | 6 | yes. **5**, under cap |
| `tests/tools/art1b2-barrel-shadows.test.ts` | M | 4 / 4 | 8 | yes. **8**, on cap |
| `tests/tools/art1c1-stamps-bush.test.ts` | A | 74 / 0 | 74 | yes. **74**, on cap (sha256 `98cf2d315554d56fa0131d2c9d6ff3ba7e9cde4fbcec4a31a5e523fd5235c6a3`, verbatim) |
| **Total** | 8 files | 278 / 16 | 303 | **294** |

## (c) Key code and git commands

Product at `a47dcb18` versus first parent `b81c13c5` (the go-line base):

```
git diff --stat b81c13c5 a47dcb18 -- . ':!handback/**' ':!docs/**' ':!README.md'
git diff b81c13c5 a47dcb18 -- <path>
```

`src/` is unchanged. `tests/` at the code head, the tip and the merge is byte-identical to the trial tree `b510333b`. `tools/` is not: five files differ from the trial (`rng.ts`, `stamps.ts`, `sprite.ts`, `blocks.ts`, `recipes/bush.ts`); `bake.ts` matches. The tools-tree diff versus the trial is +89/−87. QA ruled each tools difference behaviour-equivalent to the trial (four rulings, `docs/qa/step-art1c1-review.md`); the guide's L98 lets bodies differ inside the caps if pins and plants hold.

- `tools/art-bake/rng.ts` (new, 85 lines, **85 / 85**, on cap; the trial was 82 / 85). Numpy-exact `defaultRng`: SeedSequence (pool of 4) feeding PCG64 XSL-RR; `integers` is Lemire on buffered 32-bit halves, low half first. A seed or bound outside 0…4294967295 / 1…4294967295 throws (Law 12). QA accepted the restructure (u128 word order, initial state, XSL-RR rotation, Lemire threshold) because each part matches the trial and plants S1–S8 and S29–S30 catch it. Carry 1 and carry 2 live here (see below).
- `tools/art-bake/stamps.ts` (new, 33 lines, **33 / 36**; the trial was 36 / 36, on cap). The B r3 BUSH grids; the shipped test pins their JSON sha256 `23c35b55043b695f32cd220cac9d355c814bb458bcbc014fc43a0ae3b2e3bc5c`. The three dropped lines are the trial's provenance header (carry 4). The guide's `// ---- bush clumps …` comment is kept. Each grid row is its own line.
- `tools/art-bake/sprite.ts` (166 lines, **41 / 42**; the trial was 39 / 42). `Canvas.step`, `stamp` and `stampAt`; `at` is imported from `blocks.ts`. QA accepted the layout changes: behaviour is the same, and plant S32 still catches `at()`. Carry 3: `stamp()` calls `at([...row], i)`.
- `tools/art-bake/blocks.ts` (81 lines, **24 / 26**, same count as the trial). Gains `at`, `sstep`, `arange` and `lightShift`. `at()` was moved here and throws `index i is outside a list of n`. QA accepted `arange` without `Math.max(…, 0)`: when `n ≤ 0` the explicit loop returns `[]`, matching the trial and numpy. QA also accepted moving `at()` here.
- `tools/art-bake/recipes/bush.ts` (new, 24 lines, **24 / 26**, same count as the trial). The bush recipe; `SCALE` is 1.2; shadow numbers are the Python's, y-down, with no negation. QA accepted dropping `clamp()` around `sphere(nx, ny)`: `ellipse()` already skips `nx² + ny² > 1`, so the clamp did nothing, and the pins match.
- `tools/art-bake/bake.ts` (54 lines, **5 / 6**, same bytes as the trial). `RECIPES` is `{ ...PROPS, ...NATURE }` with the bush after the ART1b props.
- `tests/tools/art1b2-barrel-shadows.test.ts` (48 lines, **8 / 8**, on cap): the four lines the guide quotes (L16, L40, L42, L44), so the ART1b2 test still passes with the bush in `RECIPES` and the re-pinned hashes `bbff43e2…` (`[32, 48]`) and `d5c70018…` (`[32]`). Same bytes as the trial.
- `tests/tools/art1c1-stamps-bush.test.ts` (new, 74 lines, **74 / 74**, on cap): kit file, verbatim, sha256 `98cf2d31…`. Four tests, including the bake pins bush-32 `3e7892a7…`, bush-48 `71f4b088…`, the seed-4 bushes, the BUSH grid sha and the contact-shadow / `??` scan.

Hand-back at the merge: `handback/step-art1c1-stamps-bush/r1/HANDBACK.md` (98 lines, sha256 `d3a35adff37eb015900b7b975f00176fb4f492dd30f4d98ba0cf125b5041c8ab`, blob `5bc3868c643412a23c5cbe3ef5223e63ce3ffa7f`). It has Green, Plants, Port check, Smoke, Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, and Decisions & deviations.

## (d) What went wrong, in order, and the fix

1. **ART1c was split before this go-line (not a builder failure).** QA's kit review `e01e52cd` ruled that the stamp grids count (they are hand-authored, not generated data), which put the unsplit step over 400. ART1c therefore runs as two steps, as `docs/qa/step-art1c-split-kit-review.md` (`94c1dc48`) then cleared OK TO SEND: ART1c1 (this step) and ART1c2 after this merge.
2. **r1 tools drift, accepted.** ChatA did not land the trial text byte for byte in five `tools/art-bake/` files, as listed in (c). The landed count is 294 rather than the trial's 292 (`rng.ts` 85 / 85 on cap, `stamps.ts` 33 / 36). Each file is within its cap; the total is under 303. QA ruled each tools difference behaviour-equivalent to the trial (four rulings, `docs/qa/step-art1c1-review.md`); the guide's L98 lets bodies differ inside the caps if pins and plants hold: `arange` without `Math.max(…, 0)`; `bush.ts` dropping `clamp()` around `sphere(nx, ny)`; the `rng.ts` restructure; moving `at()` into `blocks.ts` plus the `sprite.ts` layout changes. No product change was required. One builder round, no rework.
3. **Five non-blocking carries (QA: fix on the next touch of these files).** Listed in the non-blockers section below, from `docs/qa/step-art1c1-review.md`. They are still present at this merge. No fix was required for the merge.
4. **ART1c2's trial basis is void.** The ART1c2 trial (tree `8d8335ef`) sits on the EA's ART1c1 trial, not on this code. Its "merge code equals `b510333b` + `8d8335ef`" check no longer holds. The trial edits `blocks.ts` and probably `sprite.ts`, which ChatA laid out differently. The EA re-trialled the ART1c2 patch on `c8911db4` (tree `8eca5603`). That r2 kit is now QA OK TO SEND, with the r2 guide and QA's r2 kit review pushed as `9075a020`.

## (e) Do it right first time

- A tools-tree mismatch versus the trial is not an automatic reject: QA judges each difference on behaviour, inside the caps, with pins and plants holding.
- A later step's trial that sits on an unpublished predecessor trial is void once that predecessor lands a rewrite. Re-trial on the real merge sha and re-issue the expected tree and the counted lines (ART1c2, here).
- The five nits QA listed (the `art-bake:` error prefix, the `mix()` local, spreading a stamp row once, the stamps provenance header, and the hand-back's "L102–L127" wording versus the guide's L102–L128) should be fixed on the next touch of those files, not left to pile up.

## (f) Rebuild check

From a worktree at `a47dcb18` (or at `c8911db4`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1220 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 ×2
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py   # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py   # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
cd handoff/steps/tests/step-art1c1-stamps-bush && sha256sum -c SHA256SUMS
git diff --numstat b81c13c5 a47dcb18 -- . ':!handback/**' ':!docs/**' ':!README.md'
# 278 / 16 = 294, 8 files, each within its cap
node tools/art-bake/bake.ts /tmp/b 32 48
# bush-32 3e7892a7…, bush-48 71f4b088…, manifest hash bbff43e2…
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match its sha256 `98cf2d315554d56fa0131d2c9d6ff3ba7e9cde4fbcec4a31a5e523fd5235c6a3`.

## QA non-blockers carried forward

Carried over from `docs/qa/step-art1c1-review.md`, still present at this merge. Nits, not blocking; fix on the next touch of these files:

1. `rng.ts`: the two thrown messages lost the `art-bake:` prefix that every other art-bake error carries.
2. `rng.ts` `mix()` computes the same `Math.imul` expression twice on one line. Use a local, as the trial did.
3. `sprite.ts` `stamp()` calls `at([...row], i)`, which builds a new array for every pixel. Spread once per row.
4. `stamps.ts` dropped the EA trial's provenance header comment ("B r3 hand-authored pixel stamps … byte for byte"). The guide's own comment line (`// ---- bush clumps …`) is kept.
5. The hand-back says `stamps.py` "lines 102–127". The guide says L102–L128. This is wording only; the grid sha is pinned.

**Closed here:** the numpy-exact `defaultRng`; the stamp writer; the B r3 BUSH grids byte for byte; the bush pixel for pixel at 32 and 48 px (bush-32 `3e7892a7…`, bush-48 `71f4b088…`); `at()` moved to `blocks.ts`; the manifest hash re-pinned to `bbff43e2…`. The five carries above stay open.

**To ART1c2:** the LEAF and TUFT grids, `linspace`, `area`, the oak and the fence (`step-art1c2-oak-fence`, after this merge; product at `a47dcb18`; current main `c8911db4` is that merge plus the r1 QA doc only). The ART1c2 kit is already on `b81c13c5`. The EA must re-trial the ART1c2 patch on merge `a47dcb18` and re-issue the expected tree and counted lines; the `b510333b` + `8d8335ef` basis is void.

## Blob check

Each file must have exactly this git blob id at `a47dcb18`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/rng.ts` | `39264aabe933b6b3371379af93fa5bc08a29b5d5` | 85 |
| `tools/art-bake/stamps.ts` | `0f104c0b529bf88e805c7fd71977fadddb6b4122` | 33 |
| `tools/art-bake/sprite.ts` | `e33d6d81bba4f5d683fd7482dc4ce7aa13fe1633` | 166 |
| `tools/art-bake/blocks.ts` | `c2afe22ebf37144162285f5e14369cde186de41f` | 81 |
| `tools/art-bake/recipes/bush.ts` | `1b94acf6b37de49b080b07f281063dbeda0cf86d` | 24 |
| `tools/art-bake/bake.ts` | `81ac0245f5e945b667a1a0114786ba944442d484` | 54 |
| `tests/tools/art1b2-barrel-shadows.test.ts` | `fe164e86c68af576a6fd819fef9df93d460c44d8` | 48 |
| `tests/tools/art1c1-stamps-bush.test.ts` | `f4b8995c6cef0c2cd5758b871bcb5e5271f24c11` | 74 |

## Appendix: full code as merged (step ART1c1, PR #123)

New files are `git show a47dcb181a39a592d876a51fc317b8618d3cfaa1:<path>` in full. Edited files are `git diff b81c13c571a6759c0e1b17c7101e14b2f818c99d a47dcb181a39a592d876a51fc317b8618d3cfaa1 -- <path>`, which is the same product diff as against the go-line base `b81c13c5`.

### `tools/art-bake/rng.ts` (new)

```ts
import { at } from "./blocks.ts";
export type Rng = { readonly random: () => number; readonly integers: (n: number) => number };
const M32 = 4294967295;
const MASK64 = 0xffffffffffffffffn;
const MASK128 = (1n << 128n) - 1n;
const MULT = 0x2360ed051fc65da44385df649fccf645n;
const u32 = (v: number): number => v >>> 0;
function hashmix(value: number, out: { v: number }, mult: number): number {
  let mixed = u32(value ^ out.v);
  out.v = u32(Math.imul(out.v, mult));
  mixed = u32(Math.imul(mixed, out.v));
  return u32(mixed ^ (mixed >>> 16));
}
function mix(x: number, y: number): number {
  return u32(u32(Math.imul(0xca01f9dd, x) - Math.imul(0x4973f715, y)) ^ (u32(Math.imul(0xca01f9dd, x) - Math.imul(0x4973f715, y)) >>> 16));
}
function poolOf(seed: number): number[] {
  const pool = [0, 0, 0, 0];
  const konst = { v: 0x43b0d7e5 };
  pool[0] = hashmix(seed, konst, 0x931e8875);
  for (let i = 1; i < pool.length; i++) pool[i] = hashmix(0, konst, 0x931e8875);
  for (let src = 0; src < pool.length; src++) {
    for (let dst = 0; dst < pool.length; dst++) {
      if (src !== dst) {
        pool[dst] = mix(at(pool, dst), hashmix(at(pool, src), konst, 0x931e8875));
      }
    }
  }
  return pool;
}
function words(pool: readonly number[]): bigint[] {
  const out = { v: 0x8b51f9dd };
  return Array.from({ length: 8 }, (_, i) => BigInt(hashmix(at(pool, i % 4), out, 0x58f38ded)));
}
function u128(w: readonly bigint[], i: number): bigint {
  return ((at(w, i) | (at(w, i + 1) << 32n)) << 64n) | at(w, i + 2) | (at(w, i + 3) << 32n);
}
function rot(state: bigint): bigint {
  const high = state >> 64n;
  const low = state & MASK64;
  return (((high ^ low) >> (high >> 58n)) | ((high ^ low) << (64n - (high >> 58n)))) & MASK64;
}
export function defaultRng(seed: number): Rng {
  if (!Number.isInteger(seed) || seed < 0 || seed > M32) {
    throw new Error("rng seed must be a whole number from 0 to 4294967295");
  }
  const w = words(poolOf(seed));
  const inc = ((u128(w, 4) << 1n) | 1n) & MASK128;
  let state = (((inc + u128(w, 0)) & MASK128) * MULT + inc) & MASK128;
  let spare: number | null = null;
  function next64(): bigint {
    state = (state * MULT + inc) & MASK128;
    return rot(state);
  }
  function draw32(): number {
    if (spare !== null) {
      const got = spare;
      spare = null;
      return got;
    }
    const v = next64();
    spare = Number(v >> 32n);
    return Number(v & 0xffffffffn);
  }
  function integers(n: number): number {
    if (!Number.isInteger(n) || n < 1 || n > M32) {
      throw new Error(`integers(${n}) needs a whole number from 1 to 4294967295`);
    }
    if (n === 1) return 0;
    let x = draw32();
    let m = BigInt(x) * BigInt(n);
    let left = Number(m & 0xffffffffn);
    if (left < n) {
      const threshold = Number((1n << 32n) % BigInt(n));
      while (left < threshold) {
        x = draw32();
        m = BigInt(x) * BigInt(n);
        left = Number(m & 0xffffffffn);
      }
    }
    return Number(m >> 32n);
  }
  const random = (): number => Number(next64() >> 11n) / 9007199254740992;
  return { random, integers };
}
```

### `tools/art-bake/stamps.ts` (new)

```ts
import type { Tile } from "./sprite.ts";
export type Stamps = Readonly<Record<Tile, readonly (readonly string[])[]>>;
function G(block: string): readonly string[] {
  const rows = block.replace(/^\n+|\n+$/g, "").split("\n");
  const w = Math.max(...rows.map((row) => row.length));
  return rows.map((row) => row.padEnd(w, "."));
}
// ---- bush clumps (relative levels) ----
export const BUSH: Stamps = { 32: [G(`
.443.
44432
33321
.110.
`), G(`
..44..
.4443.
444332
.3221.
`)], 48: [G(`
..4.43..
.444432.
44444332
34443321
.2222111
..1100..
`), G(`
...44...
..44443.
.4444432
44443332
.3332221
..1110..
`)] };
```

### `tools/art-bake/sprite.ts` (edited)

```diff
diff --git a/tools/art-bake/sprite.ts b/tools/art-bake/sprite.ts
index e081a5d..e33d6d8 100644
--- a/tools/art-bake/sprite.ts
+++ b/tools/art-bake/sprite.ts
@@ -1,4 +1,4 @@
-import { band, roundEven } from "./blocks.ts";
+import { at, band, clamp, roundEven } from "./blocks.ts";
 import { PALETTE, ramp, rgb, stepOf, type Rgb } from "./palette.ts";
 
 export type Tile = 32 | 48;
@@ -6,7 +6,7 @@ export type Grid = { readonly w: number; readonly h: number; readonly mat: (stri
 export type Sprite = { readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly sh: readonly number[]; readonly nolin: readonly boolean[] };
 export type Shadow = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
 export type Made = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[] };
-export type Canvas = { readonly w: number; readonly h: number; readonly k: number; readonly ax: number; readonly ay: number; readonly mat: (string | null)[]; readonly sh: number[]; readonly nolin: boolean[] };
+export type Canvas = { readonly w: number; readonly h: number; readonly k: number; readonly ax: number; readonly ay: number; readonly mat: (string | null)[]; readonly step: number[]; readonly sh: number[]; readonly nolin: boolean[] };
 export type Shade = number | ((x: number, y: number, nx: number, ny: number) => number);
 
 export function newGrid(w: number, h: number, mat: string | null): Grid {
@@ -60,13 +60,6 @@ export function outlineOf(s: Sprite): (string | null)[] {
   return out;
 }
 
-function at<T>(list: readonly T[], i: number): T {
-  const v = list[i];
-  if (v === undefined) {
-    throw new Error(`art-bake: pixel ${i} is outside the sprite`);
-  }
-  return v;
-}
 function outlineRgb(name: string): Rgb {
   const listed = PALETTE.outlineBy[name];
   if (listed !== undefined) return rgb(listed);
@@ -110,7 +103,7 @@ export function newCanvas(w: number, h: number, ax: number, ay: number, k: numbe
   const cw = roundEven(w * k);
   const ch = roundEven(h * k);
   const n = cw * ch;
-  return { w: cw, h: ch, k, ax, ay, mat: Array.from({ length: n }, () => null), sh: Array.from({ length: n }, () => 0), nolin: Array.from({ length: n }, () => false) };
+  return { w: cw, h: ch, k, ax, ay, mat: Array.from({ length: n }, () => null), step: Array.from({ length: n }, () => -1), sh: Array.from({ length: n }, () => 0), nolin: Array.from({ length: n }, () => false) };
 }
 
 function fill(c: Canvas, i: number, mat: string, f: Shade, nol: boolean, x: number, y: number, nx: number, ny: number): void {
@@ -143,5 +136,31 @@ export function rect(c: Canvas, x0: number, y0: number, x1: number, y1: number,
 }
 
 export function canvasSprite(c: Canvas): Sprite {
-  return { w: c.w, h: c.h, foot: [Math.floor(c.ax * c.k + 0.5), Math.floor(c.ay * c.k + 0.5)], mat: c.mat, step: Array.from({ length: c.mat.length }, () => -1), sh: c.sh, nolin: c.nolin };
+  return { w: c.w, h: c.h, foot: [Math.floor(c.ax * c.k + 0.5), Math.floor(c.ay * c.k + 0.5)], mat: c.mat, step: c.step, sh: c.sh, nolin: c.nolin };
+}
+
+export function stamp(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string, flip: boolean, shift: number): void {
+  const top = ramp(mat).length - 1;
+  for (let j = 0; j < grid.length; j++) {
+    const line = at(grid, j);
+    const row = flip ? [...line].reverse().join("") : line;
+    const y = y0 + j;
+    if (y < 0 || y >= c.h) continue;
+    for (let i = 0; i < row.length; i++) {
+      const ch = at([...row], i);
+      const x = x0 + i;
+      if (ch === "." || x < 0 || y < 0 || x >= c.w) continue;
+      if (!/^[0-9]$/.test(ch)) {
+        throw new Error(`art-bake: stamp pixel "${ch}" is not a digit or "."`);
+      }
+      const st = clamp(Number(ch) + shift, 0, top);
+      c.mat[y * c.w + x] = mat;
+      c.sh[y * c.w + x] = Math.fround(st / Math.max(top, 1));
+      c.step[y * c.w + x] = st;
+      c.nolin[y * c.w + x] = false;
+    }
+  }
+}
+export function stampAt(c: Canvas, bx: number, by: number, grid: readonly string[], mat: string, flip: boolean, shift: number): void {
+  stamp(c, roundEven(bx * c.k - at(grid, 0).length / 2), roundEven(by * c.k - grid.length / 2), grid, mat, flip, shift);
 }
```

As merged:

```ts
import { at, band, clamp, roundEven } from "./blocks.ts";
import { PALETTE, ramp, rgb, stepOf, type Rgb } from "./palette.ts";

export type Tile = 32 | 48;
export type Grid = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[] };
export type Sprite = { readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly sh: readonly number[]; readonly nolin: readonly boolean[] };
export type Shadow = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
export type Made = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[] };
export type Canvas = { readonly w: number; readonly h: number; readonly k: number; readonly ax: number; readonly ay: number; readonly mat: (string | null)[]; readonly step: number[]; readonly sh: number[]; readonly nolin: boolean[] };
export type Shade = number | ((x: number, y: number, nx: number, ny: number) => number);

export function newGrid(w: number, h: number, mat: string | null): Grid {
  const n = w * h;
  return { w, h, mat: Array.from({ length: n }, () => mat), step: Array.from({ length: n }, () => 0) };
}

export function put(grid: Grid, x: number, y: number, mat: string | null, step: number): void {
  const i = y * grid.w + x;
  grid.mat[i] = mat;
  grid.step[i] = step;
}

export function gridSprite(grid: Grid): Sprite {
  const w = grid.w + 2;
  const h = grid.h + 2;
  const mat: (string | null)[] = Array.from({ length: w * h }, () => null);
  const step: number[] = Array.from({ length: w * h }, () => 0);
  const sh: number[] = Array.from({ length: w * h }, () => 0);
  const nolin: boolean[] = Array.from({ length: w * h }, () => false);
  for (let y = 0; y < grid.h; y++) {
    for (let x = 0; x < grid.w; x++) {
      const m = grid.mat[y * grid.w + x] ?? null;
      if (m === null) continue;
      const top = ramp(m).length - 1;
      const i = (y + 1) * w + x + 1;
      mat[i] = m;
      step[i] = Math.min(Math.max(grid.step[y * grid.w + x] ?? 0, 0), top);
    }
  }
  return { w, h, foot: [Math.floor(w / 2 + 0.5), h - 1], mat, step, sh, nolin };
}

export function outlineOf(s: Sprite): (string | null)[] {
  const out: (string | null)[] = Array.from({ length: s.mat.length }, () => null);
  for (let y = 0; y < s.h; y++) {
    for (let x = 0; x < s.w; x++) {
      const i = y * s.w + x;
      if ((s.mat[i] ?? null) !== null) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= s.w || ny >= s.h) continue;
        const nb = s.mat[ny * s.w + nx] ?? null;
        if (nb === null || s.nolin[ny * s.w + nx] === true) continue;
        out[i] = nb;
        break;
      }
    }
  }
  return out;
}

function outlineRgb(name: string): Rgb {
  const listed = PALETTE.outlineBy[name];
  if (listed !== undefined) return rgb(listed);
  const dark = stepOf(name, 0);
  const mix = rgb(PALETTE.outline.colour);
  const ch = (i: 0 | 1 | 2): number => Math.trunc(dark[i] * PALETTE.outline.rampWeight + mix[i] * PALETTE.outline.colourWeight);
  return [ch(0), ch(1), ch(2)];
}

function rimAt(s: Sprite, i: number): boolean {
  const up = i >= s.w && at(s.mat, i - s.w) !== null;
  const left = i % s.w > 0 && s.mat[i - 1] !== null;
  return s.nolin[i] !== true && (!up || !left);
}
function pixelRgb(s: Sprite, i: number, m: string | null, name: string): Rgb {
  if (m === null) {
    return outlineRgb(name);
  }
  const step = at(s.step, i);
  if (step >= 0) {
    return stepOf(m, step);
  }
  const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? 0)) + (rimAt(s, i) ? PALETTE.rim : 0);
  return stepOf(m, band(t, ramp(m).length));
}

export function colourise(s: Sprite): Uint8Array {
  const rgba = new Uint8Array(s.w * s.h * 4);
  const edge = outlineOf(s);
  for (let i = 0; i < s.mat.length; i++) {
    const m = s.mat[i] ?? null;
    const name = m ?? edge[i] ?? null;
    if (name === null) continue;
    const c = pixelRgb(s, i, m, name);
    rgba.set([c[0], c[1], c[2], 255], i * 4);
  }
  return rgba;
}

export function newCanvas(w: number, h: number, ax: number, ay: number, k: number): Canvas {
  const cw = roundEven(w * k);
  const ch = roundEven(h * k);
  const n = cw * ch;
  return { w: cw, h: ch, k, ax, ay, mat: Array.from({ length: n }, () => null), step: Array.from({ length: n }, () => -1), sh: Array.from({ length: n }, () => 0), nolin: Array.from({ length: n }, () => false) };
}

function fill(c: Canvas, i: number, mat: string, f: Shade, nol: boolean, x: number, y: number, nx: number, ny: number): void {
  const raw = typeof f === "function" ? f(x, y, nx, ny) : f;
  c.mat[i] = mat;
  c.sh[i] = Math.min(Math.max(Math.fround(raw), 0), 1);
  c.nolin[i] = nol;
}

export function ellipse(c: Canvas, cx: number, cy: number, rx: number, ry: number, mat: string, f: Shade, nol = false): void {
  for (let i = 0; i < c.mat.length; i++) {
    const x = (i % c.w + 0.5) / c.k;
    const y = (Math.floor(i / c.w) + 0.5) / c.k;
    const nx = (x - cx) / rx;
    const ny = (y - cy) / ry;
    if (nx * nx + ny * ny > 1.0) continue;
    fill(c, i, mat, f, nol, x, y, nx, ny);
  }
}

export function rect(c: Canvas, x0: number, y0: number, x1: number, y1: number, mat: string, f: Shade, nol = false): void {
  for (let i = 0; i < c.mat.length; i++) {
    const x = (i % c.w + 0.5) / c.k;
    const y = (Math.floor(i / c.w) + 0.5) / c.k;
    if (x < x0 || x >= x1 || y < y0 || y >= y1) continue;
    const nx = (x - x0) / Math.max(x1 - x0, 1e-6);
    const ny = (y - y0) / Math.max(y1 - y0, 1e-6);
    fill(c, i, mat, f, nol, x, y, nx, ny);
  }
}

export function canvasSprite(c: Canvas): Sprite {
  return { w: c.w, h: c.h, foot: [Math.floor(c.ax * c.k + 0.5), Math.floor(c.ay * c.k + 0.5)], mat: c.mat, step: c.step, sh: c.sh, nolin: c.nolin };
}

export function stamp(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string, flip: boolean, shift: number): void {
  const top = ramp(mat).length - 1;
  for (let j = 0; j < grid.length; j++) {
    const line = at(grid, j);
    const row = flip ? [...line].reverse().join("") : line;
    const y = y0 + j;
    if (y < 0 || y >= c.h) continue;
    for (let i = 0; i < row.length; i++) {
      const ch = at([...row], i);
      const x = x0 + i;
      if (ch === "." || x < 0 || y < 0 || x >= c.w) continue;
      if (!/^[0-9]$/.test(ch)) {
        throw new Error(`art-bake: stamp pixel "${ch}" is not a digit or "."`);
      }
      const st = clamp(Number(ch) + shift, 0, top);
      c.mat[y * c.w + x] = mat;
      c.sh[y * c.w + x] = Math.fround(st / Math.max(top, 1));
      c.step[y * c.w + x] = st;
      c.nolin[y * c.w + x] = false;
    }
  }
}
export function stampAt(c: Canvas, bx: number, by: number, grid: readonly string[], mat: string, flip: boolean, shift: number): void {
  stamp(c, roundEven(bx * c.k - at(grid, 0).length / 2), roundEven(by * c.k - grid.length / 2), grid, mat, flip, shift);
}
```

### `tools/art-bake/blocks.ts` (edited)

```diff
diff --git a/tools/art-bake/blocks.ts b/tools/art-bake/blocks.ts
index dae43f4..c2afe22 100644
--- a/tools/art-bake/blocks.ts
+++ b/tools/art-bake/blocks.ts
@@ -55,3 +55,27 @@ export function sphere(nx: number, ny: number): number {
 }
 
 export const band = (t: number, n: number): number => roundEven(clamp(t, 0, 1) * (n - 1));
+export function at<T>(list: readonly T[], i: number): T {
+  const v = list[i];
+  if (v === undefined) {
+    throw new Error(`art-bake: index ${i} is outside a list of ${list.length}`);
+  }
+  return v;
+}
+export const sstep = (a: number, b: number, x: number): number => {
+  const t = clamp((x - a) / (b - a), 0, 1);
+  return t * t * (3 - 2 * t);
+};
+export function arange(start: number, stop: number, step: number): number[] {
+  const n = Math.ceil((stop - start) / step);
+  const delta = (start + step) - start;
+  const out: number[] = [];
+  for (let i = 0; i < n; i++) out.push(start + i * delta);
+  return out;
+}
+export function lightShift(px: number, py: number, rx: number, ry: number): number {
+  const nx = clamp(px / rx, -1, 1);
+  const ny = clamp(py / ry, -1, 1);
+  const g = sphere(nx, ny * 0.9) - 0.12 * sstep(0.1, 0.9, px / rx);
+  return clamp(roundEven(-0.3 + g * 4.4 - 1.6 * sstep(0.15, 1.0, py / ry)), 0, 4);
+}
```

As merged:

```ts
export const clamp = (v: number, lo: number, hi: number): number => Math.min(Math.max(v, lo), hi);

export function roundEven(v: number): number {
  const f = Math.floor(v);
  const frac = v - f;
  if (frac < 0.5) {
    return f;
  }
  if (frac > 0.5) {
    return f + 1;
  }
  return f % 2 === 0 ? f : f + 1;
}

export function hash2(i: number, j: number, s: number): number {
  const h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041)) >>> 0;
  const m = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return ((m ^ (m >>> 16)) >>> 0) / 4294967296;
}

export function vnoise(x: number, y: number, sc: number, s: number): number {
  const u = x / sc;
  const v = y / sc;
  const i = Math.floor(u);
  const j = Math.floor(v);
  const fx = u - i;
  const fy = v - j;
  const a = hash2(i, j, s);
  const b = hash2(i + 1, j, s);
  const c = hash2(i, j + 1, s);
  const d = hash2(i + 1, j + 1, s);
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

export function fbm(x: number, y: number, sc: number, s: number, oct = 4): number {
  let t = 0;
  let amp = 1;
  let tot = 0;
  for (let o = 0; o < oct; o++) {
    t = t + amp * vnoise(x, y, sc / 2 ** o, s + o * 31);
    tot += amp;
    amp *= 0.5;
  }
  return t / tot;
}

const NORM = Math.sqrt(0.55 * 0.55 + 0.62 * 0.62 + 0.56 * 0.56);
export const LIGHT = [-0.55 / NORM, -0.62 / NORM, 0.56 / NORM] as const;

export function sphere(nx: number, ny: number): number {
  const z = Math.sqrt(clamp(1 - nx * nx - ny * ny, 0, 1));
  return 0.5 + 0.5 * (nx * LIGHT[0] + ny * LIGHT[1] + z * LIGHT[2]);
}

export const band = (t: number, n: number): number => roundEven(clamp(t, 0, 1) * (n - 1));
export function at<T>(list: readonly T[], i: number): T {
  const v = list[i];
  if (v === undefined) {
    throw new Error(`art-bake: index ${i} is outside a list of ${list.length}`);
  }
  return v;
}
export const sstep = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export function arange(start: number, stop: number, step: number): number[] {
  const n = Math.ceil((stop - start) / step);
  const delta = (start + step) - start;
  const out: number[] = [];
  for (let i = 0; i < n; i++) out.push(start + i * delta);
  return out;
}
export function lightShift(px: number, py: number, rx: number, ry: number): number {
  const nx = clamp(px / rx, -1, 1);
  const ny = clamp(py / ry, -1, 1);
  const g = sphere(nx, ny * 0.9) - 0.12 * sstep(0.1, 0.9, px / rx);
  return clamp(roundEven(-0.3 + g * 4.4 - 1.6 * sstep(0.15, 1.0, py / ry)), 0, 4);
}
```

### `tools/art-bake/recipes/bush.ts` (new)

```ts
import { arange, at, lightShift, sphere } from "../blocks.ts";
import { defaultRng } from "../rng.ts";
import { BUSH } from "../stamps.ts";
import { canvasSprite, ellipse, newCanvas, stampAt, type Made, type Tile } from "../sprite.ts";
const SCALE = 1.2;
export function bush(tile: Tile, seed = 1): Made {
  const k = (tile / 32) * SCALE;
  const c = newCanvas(26, 20, 13, 17, k);
  const rs = defaultRng(seed + 900);
  const cx = 13;
  const cy = 11;
  const rx = 9.0;
  const ry = 5.8;
  ellipse(c, cx, cy, rx, ry, "leaf", (_x, _y, nx, ny) => 0.1 + 0.3 * sphere(nx, ny));
  const clumps = BUSH[tile];
  for (const y of [-3.2, -0.6, 2.0]) {
    for (const x of arange(-6.5 + (y > -1 ? 1.6 : 0), 6.6, tile === 32 ? 3.6 : 3.9)) {
      if ((x / rx) ** 2 + (y / ry) ** 2 > 0.85) continue;
      const bx = cx + x + (rs.random() - 0.5);
      stampAt(c, bx, cy + y, at(clumps, rs.integers(clumps.length)), "leaf", rs.random() < 0.5, lightShift(x, y, rx, ry));
    }
  }
  return { sprite: canvasSprite(c), k, shadow: [["e", 4, -1.5, 10, 3.8]] };
}
```

### `tools/art-bake/bake.ts` (edited)

```diff
diff --git a/tools/art-bake/bake.ts b/tools/art-bake/bake.ts
index 1b31cdd..81ac024 100644
--- a/tools/art-bake/bake.ts
+++ b/tools/art-bake/bake.ts
@@ -7,9 +7,12 @@ import { lantern } from "./recipes/lantern.ts";
 import { rock } from "./recipes/rock.ts";
 import { crate6 } from "./recipes/crate.ts";
 import { barrel6 } from "./recipes/barrel.ts";
+import { bush } from "./recipes/bush.ts";
 import { colourise, type Made, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 
-export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { crate: crate6, barrel: barrel6, rock, lantern };
+const PROPS = { crate: crate6, barrel: barrel6, rock, lantern };
+const NATURE = { bush };
+export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...PROPS, ...NATURE };
 export const DEFAULT_TILES: readonly Tile[] = [32];
 export type Baked = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[]; readonly rgba: Uint8Array; readonly sha256: string };
 export type ManifestRow = { readonly name: string; readonly tile: Tile; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly sha256: string };
```

As merged:

```ts
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { encodePng } from "./png.ts";
import { lantern } from "./recipes/lantern.ts";
import { rock } from "./recipes/rock.ts";
import { crate6 } from "./recipes/crate.ts";
import { barrel6 } from "./recipes/barrel.ts";
import { bush } from "./recipes/bush.ts";
import { colourise, type Made, type Shadow, type Sprite, type Tile } from "./sprite.ts";

const PROPS = { crate: crate6, barrel: barrel6, rock, lantern };
const NATURE = { bush };
export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...PROPS, ...NATURE };
export const DEFAULT_TILES: readonly Tile[] = [32];
export type Baked = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[]; readonly rgba: Uint8Array; readonly sha256: string };
export type ManifestRow = { readonly name: string; readonly tile: Tile; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly sha256: string };

export function bakeOne(name: string, tile: Tile): Baked {
  const make = RECIPES[name];
  if (make === undefined) throw new Error(`art-bake: no recipe "${name}"`);
  const { sprite, k, shadow } = make(tile);
  const rgba = colourise(sprite);
  const sha256 = createHash("sha256").update(rgba).digest("hex");
  return { sprite, k, shadow, rgba, sha256 };
}

export function bakeAll(outDir: string, tiles: readonly Tile[] = DEFAULT_TILES): ManifestRow[] {
  mkdirSync(outDir, { recursive: true });
  const rows: ManifestRow[] = [];
  const hash = createHash("sha256");
  for (const name of Object.keys(RECIPES)) {
    for (const tile of tiles) {
      const { sprite, k, shadow, rgba, sha256 } = bakeOne(name, tile);
      const file = `${name}-${tile}.png`;
      writeFileSync(join(outDir, file), encodePng(sprite.w, sprite.h, rgba));
      hash.update(rgba);
      rows.push({ name, tile, file, w: sprite.w, h: sprite.h, foot: sprite.foot, k, shadow, sha256 });
    }
  }
  writeFileSync(join(outDir, "manifest.json"), `${JSON.stringify({ style: "B r6b", hash: hash.digest("hex"), sprites: rows }, null, 1)}\n`);
  return rows;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDir = process.argv[2] ?? fileURLToPath(new URL("./out", import.meta.url));
  const args = process.argv.slice(3);
  const tiles = args.length === 0 ? DEFAULT_TILES : args.map((arg) => {
    if (arg !== "32" && arg !== "48") throw new Error(`art-bake: tile must be 32 or 48 ("${arg}")`);
    return Number(arg) as Tile;
  });
  for (const row of bakeAll(outDir, tiles)) console.log(`${row.file} ${row.w}x${row.h} foot ${row.foot[0]},${row.foot[1]} ${row.sha256}`);
}
```

### `tests/tools/art1b2-barrel-shadows.test.ts` (edited)

```diff
diff --git a/tests/tools/art1b2-barrel-shadows.test.ts b/tests/tools/art1b2-barrel-shadows.test.ts
index 7ae5370..fe164e8 100644
--- a/tests/tools/art1b2-barrel-shadows.test.ts
+++ b/tests/tools/art1b2-barrel-shadows.test.ts
@@ -13,7 +13,7 @@ const PINS = [
 ] as const;
 
 test("ART1b2 port check: the r6 barrel bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the crate in RECIPES", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern"]);
+  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "bush"]);
   for (const pin of PINS) {
     const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
     assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
@@ -37,11 +37,11 @@ test("ART1b2 manifest: rows carry k and shadow, and the hash pins every sprite's
     const rows = bakeAll(dir, [32, 48]);
     const man = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string; sprites: unknown[] };
     assert.deepEqual(man.sprites, JSON.parse(JSON.stringify(rows)));
-    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48"]);
+    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "bush-32", "bush-48"]);
     assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
-    assert.equal(man.hash, "ef216fc42063bf0f373386a8b1a12fb7787dea964a6abdc7879acd3e067f1d21");
+    assert.equal(man.hash, "bbff43e28ecf0c2c7f625de8c08506275885cda9450647d1f56fb9afdeb098ed");
     bakeAll(dir);
-    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "d12bc6625b1b089be5d2cf4a3608910966a0d9967ca50c8ab2cb21172470f2c6");
+    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "d5c70018a8f726696aeb3efe4116055c7298e7cd28957b1edd44c33343d36abf");
   } finally {
     rmSync(dir, { recursive: true, force: true });
   }
```

As merged:

```ts
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { bakeAll, bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { rock } from "../../tools/art-bake/recipes/rock.ts";

// From the kit's ref/ref-art1b2.py: the frozen B r6b Python (b-r6/style_b6.py barrel6, crate6; recipes.py rock and lantern).
const PINS = [
  { name: "barrel", tile: 32, w: 17, h: 22, foot: [9, 21], sha: "3cece1b77e15fd21d8f8fcb576729950496d462c590d447b90045e39bec180d2" },
  { name: "barrel", tile: 48, w: 23, h: 31, foot: [12, 30], sha: "9be6b10957cab1559e9c920ec7726fe90e41272bfef56c370dbdc6cde1dcf60c" },
] as const;

test("ART1b2 port check: the r6 barrel bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the crate in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "bush"]);
  for (const pin of PINS) {
    const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
  }
});

test("ART1b2 contact shadows: each recipe's shapes in base px from the foot, scaled by k at placement, as the Python returns them", () => {
  assert.deepEqual(["crate", "barrel", "rock", "lantern"].map((name) => [bakeOne(name, 32).k, bakeOne(name, 48).k]), [[1.3, 1.9500000000000002], [1.3, 1.9500000000000002], [1.3, 1.9500000000000002], [1.25, 1.875]]);
  assert.deepEqual(bakeOne("crate", 32).shadow, [["e", 1.6, -0.3, 8.138461538461538, 2.4], ["p", [[6.138461538461538, 0.4], [9.138461538461538, -0.2], [9.138461538461538, -5], [6.138461538461538, -6.4]]]]);
  assert.deepEqual(bakeOne("crate", 48).shadow, [["e", 1.6, -0.3, 8.01025641025641, 2.4], ["p", [[6.010256410256409, 0.4], [9.01025641025641, -0.2], [9.01025641025641, -5], [6.010256410256409, -6.4]]]]);
  assert.deepEqual(bakeOne("barrel", 32).shadow, [["e", 1.4, -0.5, 6.969230769230769, 2.2], ["p", [[4.969230769230769, 0.2], [7.769230769230769, -0.6], [7.36923076923077, -5], [4.569230769230769, -6]]]]);
  assert.deepEqual(bakeOne("barrel", 48).shadow, [["e", 1.4, -0.5, 6.584615384615384, 2.2], ["p", [[4.584615384615384, 0.2], [7.384615384615384, -0.6], [6.984615384615385, -5], [4.184615384615384, -6]]]]);
  assert.deepEqual([bakeOne("rock", 48).shadow, rock(32, 3, true).shadow], [[["e", 3, -0.8, 7, 2.6]], [["e", 4.050000000000001, -0.8, 9.450000000000001, 3.5100000000000002]]]);
  assert.deepEqual(bakeOne("lantern", 32).shadow, [["e", 3, -0.5, 4, 1.5]]);
});

test("ART1b2 manifest: rows carry k and shadow, and the hash pins every sprite's RGBA bytes in RECIPES order then tile order", () => {
  const dir = mkdtempSync(join(tmpdir(), "art1b2-"));
  try {
    const rows = bakeAll(dir, [32, 48]);
    const man = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string; sprites: unknown[] };
    assert.deepEqual(man.sprites, JSON.parse(JSON.stringify(rows)));
    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "bush-32", "bush-48"]);
    assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
    assert.equal(man.hash, "bbff43e28ecf0c2c7f625de8c08506275885cda9450647d1f56fb9afdeb098ed");
    bakeAll(dir);
    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "d5c70018a8f726696aeb3efe4116055c7298e7cd28957b1edd44c33343d36abf");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
```

### `tests/tools/art1c1-stamps-bush.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { arange, at } from "../../tools/art-bake/blocks.ts";
import { bush } from "../../tools/art-bake/recipes/bush.ts";
import { defaultRng } from "../../tools/art-bake/rng.ts";
import { canvasSprite, colourise, newCanvas, stamp, stampAt } from "../../tools/art-bake/sprite.ts";
import { BUSH } from "../../tools/art-bake/stamps.ts";
import { stepOf } from "../../tools/art-bake/palette.ts";

// From the kit's ref/ref-art1c1.py: the frozen B r6b Python (b-r3/style_b3.py bush3).
const sha = (rgba: Uint8Array): string => createHash("sha256").update(rgba).digest("hex");

test("ART1c1 port check: the bush bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the ART1b props in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "bush"]);
  const b32 = bakeOne("bush", 32);
  const b48 = bakeOne("bush", 48);
  assert.deepEqual([b32.sprite.w, b32.sprite.h, b32.sprite.foot, b32.sha256], [31, 24, [16, 20], "3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe"]);
  assert.deepEqual([b48.sprite.w, b48.sprite.h, b48.sprite.foot, b48.sha256], [47, 36, [23, 31], "71f4b088dfe50fa6d4a6e9d8b485b9e6ae5ea0fc2102a3918665f37ee5250766"]);
  assert.equal(sha(colourise(bush(32, 4).sprite)), "6293dad905b85df09fcacb2ab9d76dbcb19c2b628f0ff498970b3c337aceeda0");
  assert.equal(sha(colourise(bush(48, 4).sprite)), "46a069afd19698fbf3e1387d1660f2a57e25589829250d9ede95e0f0cb0fe49d");
});

test("ART1c1 seeded draws: defaultRng gives numpy's default_rng(seed) values for random() and integers(n), and refuses a seed or bound it can't match (law 12)", () => {
  const r = defaultRng(1);
  assert.deepEqual([r.random(), r.random(), r.random()], [0.5118216247002567, 0.9504636963259353, 0.14415961271963373]);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(() => r.integers(4)), [3, 3, 0, 1, 3, 1]);
  assert.equal(r.random(), 0.8277025938204418);
  const q = defaultRng(901);
  assert.deepEqual([0, 1, 2].map(() => [q.integers(2), q.random()]), [[1, 0.9366345823660002], [1, 0.35191666360541063], [0, 0.5860323659127303]]);
  assert.equal(defaultRng(0).integers(3), 2);
  const one = defaultRng(1);
  assert.deepEqual([one.integers(1), one.random()], [0, 0.5118216247002567]);
  assert.throws(() => defaultRng(-1), /rng seed must be a whole number from 0 to 4294967295/);
  assert.throws(() => defaultRng(2 ** 32), /rng seed must be a whole number from 0 to 4294967295/);
  assert.throws(() => defaultRng(1).integers(0), /integers\(0\) needs a whole number from 1 to 4294967295/);
  assert.deepEqual(arange(-16, 16.01, 6.2), [-16, -9.8, -3.6000000000000014, 2.599999999999998, 8.799999999999997, 14.999999999999996]);
});

test("ART1c1 stamps: the B r3 bush grids byte for byte, each digit shifted and clamped onto the material's ramp as a locked step", () => {
  assert.equal(createHash("sha256").update(JSON.stringify({ BUSH: { 32: BUSH[32], 48: BUSH[48] } })).digest("hex"), "23c35b55043b695f32cd220cac9d355c814bb458bcbc014fc43a0ae3b2e3bc5c");
  const c = newCanvas(3, 2, 0, 0, 1);
  stamp(c, -1, 0, ["0.48", "9..."], "leaf", false, 1);
  assert.deepEqual([c.mat, c.step], [[null, "leaf", "leaf", null, null, null], [-1, 5, 8, -1, -1, -1]]);
  stamp(c, 0, 1, ["13"], "leaf", true, 0);
  assert.deepEqual(c.step.slice(3), [3, 1, -1]);
  assert.deepEqual([...colourise(canvasSprite(c)).subarray(4, 8)], [...stepOf("leaf", 5), 255]);
  stampAt(c, 1.5, 1, ["7"], "fence", false, 0);
  assert.deepEqual([c.mat[1], c.step[1], c.step[4]], ["fence", 5, 1]);
  assert.throws(() => stamp(c, 0, 0, ["a"], "leaf", false, 0), /stamp pixel "a" is not a digit or "\."/);
  assert.throws(() => stampAt(c, 0, 0, [], "leaf", false, 0), /index 0 is outside a list of 0/);
});

test("ART1c1 contact shadow, scale and law 12: the bush's shape in base px from the foot (x right, y down) and its k as the Python returns them, and no new ?? default in tools/art-bake", () => {
  assert.deepEqual([bakeOne("bush", 32).k, bakeOne("bush", 48).k], [1.2, 1.7999999999999998]);
  assert.deepEqual([bakeOne("bush", 32).shadow, bush(48, 4).shadow], [[["e", 4, -1.5, 10, 3.8]], [["e", 4, -1.5, 10, 3.8]]]);
  assert.throws(() => at([7n], 1), /index 1 is outside a list of 1/);
  const dir = join(import.meta.dirname, "../../tools/art-bake");
  const files = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".ts")).sort();
  const defaults = files.flatMap((f) => readFileSync(join(dir, f), "utf8").split("\n").filter((l) => l.includes("??")).map((l) => `${f}: ${l.trim()}`));
  assert.deepEqual(defaults, [
    'bake.ts: const outDir = process.argv[2] ?? fileURLToPath(new URL("./out", import.meta.url));',
    "sprite.ts: const m = grid.mat[y * grid.w + x] ?? null;",
    "sprite.ts: step[i] = Math.min(Math.max(grid.step[y * grid.w + x] ?? 0, 0), top);",
    "sprite.ts: if ((s.mat[i] ?? null) !== null) continue;",
    "sprite.ts: const nb = s.mat[ny * s.w + nx] ?? null;",
    "sprite.ts: const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? 0)) + (rimAt(s, i) ? PALETTE.rim : 0);",
    "sprite.ts: const m = s.mat[i] ?? null;",
    "sprite.ts: const name = m ?? edge[i] ?? null;",
  ]);
});
```

