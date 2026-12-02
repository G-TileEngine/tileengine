# step-art1d2: the house's flame-tip finials and eave kicks, the r6b chimney, and the three houses in RECIPES

The rebuild record for ART1d2 (step-art1d2-house-top). Part 2 of 3 of the maker overhaul plan's ART1d (`docs/maker/ux/maker-overhaul-plan.md` L78, order L88, recipe port L153–L157, as the r1 re-trial guide on the kit-push base `2ed2ad74` cites them; those cites still land on the same lines on plan r9a at the merge first parent, which is that same sha). Counted **196** lines (the trial was 196; the limit is 200).

This step adds the b-r3b ridge finials and eave kicks and the b-r6b chimney on top of ART1d1's house body, and registers `house-red`, `house-slate` and `house-wood` in `RECIPES` (pixel for pixel at 32 and 48 px with their `k` and contact-shadow polygon). The houses sit after the fence. The manifest hash moves to `6e881216…`. No app, maker, play, format or `map.tile` change. Shadow shapes are y-down from the foot, per DSK ruling `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md`.

Guide: `docs/maker/steps/step-art1d2-house-top.md` r1 (sha256 `9e82fe546ba465575b827e8e2dd726d58c0d6f7cf3d819a111b1d43025bfbf02`, 143 lines, blob `42715196cb31b5079e78c0cdaf569fac718b5f9f`), already on the kit-push base and on ChatA's base (they are the same sha).

Kit: `handoff/steps/tests/step-art1d2-house-top/` (17 files; `SHA256SUMS` sha256 `e07518cf678d842c48594735ee33714fe2cfa1584dab2a9b94c7bf5f9a009a93`, 16 lines, blob `eb7d22f7c9df44e36fe123e502a12676b36e066d`; the shipped test, `plants-art1d2.py`, and `ref/`). The kit was already on main, byte-identical, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `2ed2ad7441ccc9f693cb37a54302a0abca3e8086` (2 Dec 16:04:17, tree `2b9581e66642a2ca2de227c4a65e3d887a571ed6`). ChatA's branch base, and the ART1d2 kit-push: the re-trial guide, the 17-file kit and QA's re-trial review, docs and handoff only on `84126596` (the ART1d1 record). Product (`tests/`, `tools/`, `src/`) matches `b1251b4a` (the ART1d1 merge `5397d94a` plus the ART1d1 QA review) |
| Trial | EA re-trialled the step on `b1251b4a838fcd7edf4f9d612fd9ccf05d73bcc2`, after the first ART1d2 trial on ART1d1 trial tree `ba564f60` was void (see `docs/rebuild/step-art1d1.md` (d) 3). Trial commit `7083694a8e2518b8247dc0ca56d0b78919afb15b` (the commit is not in this clone; the tree is present), tree `7f07e73fe021c29100a00c0f8fb50591f524e8f9`, parent `b1251b4a`. Counted 196/200 (+189/−7), floor 1227, plants 30/30 (QA's re-trial review `docs/qa/step-art1d2-kit-retrial-review.md`). Product (`tests/`, `tools/`, `src/`) at `2ed2ad74` is identical to `b1251b4a`, so the same 7 product files apply on ChatA's base |
| Paste | Send-ready go-line sha256 `f3ef61a961f1533e8ad062fa73f57ea0eb1547ce82f75c2b685daec17d3898c2`, 11 lines, byte-identical to the kit paste. Base is `b1251b4a838fcd7edf4f9d612fd9ccf05d73bcc2` (ART1d1's merge `5397d94a` plus the docs-only ART1d1 QA review). ChatA branched from `2ed2ad74`, after main moved docs-only by the ART1d1 record `84126596` and this kit push. Product is unchanged on that chain |
| Guide | `docs/maker/steps/step-art1d2-house-top.md` r1, sha256 `9e82fe54…`, 143 lines, already on the kit-push and on ChatA's base |
| Kit | `handoff/steps/tests/step-art1d2-house-top/`, 17 files, `SHA256SUMS` sha256 `e07518cf…`, already on the kit-push (byte-identical; not re-pushed). `plants-art1d2.py` sha256 `0e93cc4d5296b5bbca17eba02b7830349a5c2e10c91a7abeda469d7f3efafd9b`, 53 lines, blob `51f744b05b43be936ef5ab2ed270be9768fc0338`, 30 plants |
| Kit reviews | `docs/qa/step-art1d2-kit-retrial-review.md`, sha256 `8e3fb67585ef1e8a090e7e0ffdb53484a47a28b25f363883a42c4474de10a0c4`, 28 lines, blob `e9b7adc7dee55c5bed741f85960739423e04a55b`, OK TO SEND for the re-trial on `b1251b4a` (tree `7f07e73f`). Already on `2ed2ad74`. The earlier ART1d kit review `docs/qa/step-art1d-kit-review.md` stays on main and is not replaced |
| Branch r1 | `step/step-art1d2-house-top-r1-chatA` from `2ed2ad74`. Code head `0d39d36db565d992f7f8fb7a3307d03f61516112` (2 Dec 16:45:59, tree `fcd49010eda835c4b32b6affd2c3cb918ab4af6f`), tip `fbeb83241f44d42d18ce53284d041bcc4a699f6d` (16:47:17, tree `1b1f313198946c0c79c63fd55f7266f208903070`, hand-back only). Counted **196** lines (trial 196, under the 200 limit). One builder round, no rework. PR **#126**. `src/`, `tests/` and `bake.ts` are byte-identical to the re-trial tree `7f07e73f`; two tools files are not (`recipes/house-top.ts`, `stamps-top.ts`). QA's rulings on that drift, summarised from `docs/qa/step-art1d2-r1-review.md`: **Flag 1 (tools differ from the EA re-trial tree `7f07e73f`): accepted on behaviour.** `stamps-top.ts` drops two comment lines and reorders the two imports. The exported FINIAL and EAVE_KICK grids are equal to the trial's, still one row per line. `house-top.ts` inlines helpers and writes chimneyGrid as loops. QA imported both trees side by side and compared outputs. `chimneyGrid(32)` and `chimneyGrid(48)` are equal. `house(tile, roof, seed)` is equal for both tiles, all three roofs and seeds 0 to 39 (240 cases, 0 differences). Bake output and PNG files from the two trees are byte-equal. Exported names and signatures (`chimneyGrid`, `house`, `FINIAL`, `EAVE_KICK`) are kept. **Flag 2 (`stamps-top.ts` 31/33): accepted.** It is under cap and no rows were joined. Review: `docs/qa/step-art1d2-r1-review.md`, sha256 `5f779fbf3686942c8955d0200c4693d085f242ec5b91aae16b925ba04264bdda`, 30 lines, blob `d6aaf0607b7526e2611b1bb7fad5c92f4d41c73e`, OK TO MERGE onto `2ed2ad74` with `--expect-tree 1b1f3131`. Pushed as `65b7e2fba002f0cd8568f491934150e8655a1fdc` |
| Merge first parent | `2ed2ad7441ccc9f693cb37a54302a0abca3e8086` (2 Dec 16:04:17, tree `2b9581e66642a2ca2de227c4a65e3d887a571ed6`). This is ChatA's base; main had not moved |
| Merge | PR #126, merge commit `832fdb36c2e6222e7cc23a4476cebdd8f4bac25c`, 2 Dec 17:46:38. Tree `1b1f313198946c0c79c63fd55f7266f208903070` (the tree CoS and QA expected; `git merge-tree` of `2ed2ad74` and the tip, equal to the tip tree). First parent `2ed2ad74`, second parent `fbeb8324`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #126: Step ART1d2 r1: The house top`. `merge-pr.sh --expect-tree 1b1f3131`: npm test on the merge **1227 pass / 0 fail** |
| Postmerge | PASS (QA). `qa-postmerge.sh 832fdb36… fbeb8324… --qa-tree 1b1f3131… --floor 1227`: tree matches QA merge-tree `1b1f3131`; parent2 = picked tip `fbeb8324`; noreply author and committer; `src/`/`tests/`/`tools/` diff merge-base..tip == parent1..merge; pins 5/5 unchanged; npm green 1227 pass / 0 fail (floor 1227); smoke 0 failed. One warning: main moved 1 commit past the merge (`65b7e2fb`, the QA review doc only). |
| Tests | 1225 + N=2 (the shipped test `tests/tools/art1d2-house-top.test.ts`, 2 tests, sha256 `6d9222e970ad8bb589047b9822e0b5fa758b39905c3b966754cbfaab9870f125`, 42 lines, verbatim from the kit) = **1227 pass / 0 fail**. The floor after this merge is **1227**. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053). `plants-art1d2.py`: 30/30. `plants-art1d1.py`: 31/31. `plants-art1c2.py`: 24/24. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. Bake at 32 and 48 prints twenty lines (crate … fence, then house-red, house-slate, house-wood). Manifest hash `6e881216eec83a2be8ed2a3863f7ae4dddbc779c7dfc41bf5eab731277753599`. The `[32]` default-tiles pin in the ART1b2 test is `46d597bfa28e66f3f47d265fd9e03da0c9d021393f356db8d519866890beea9c`. House k is 1 at 32 and 1.5 at 48; feet [40, 58] / [60, 87]. Builder smoke was not run (no UI or export file changed) |

## (b) Files

From `git diff --name-status 2ed2ad74..832fdb36 -- <the 7 Files paths>`, which is the same product set as against ChatA's base `2ed2ad74`. Line counts are `git diff --numstat` against first parent `2ed2ad74`. Caps are the guide's Files table (L54–L63). The trial was 196 (+189/−7); the landed tree is 196 (+189/−7). The limit is 200. `src/` is unchanged.

| `tools/art-bake/stamps-top.ts` | A | 31 / 0 | 33 | yes. **31**, under cap |
| `tools/art-bake/recipes/house-top.ts` | A | 106 / 0 | 108 | yes. **106**, under cap |
| `tools/art-bake/bake.ts` | M | 4 / 1 | 5 | yes. **5**, on cap |
| `tests/tools/art1b2-barrel-shadows.test.ts` | M | 4 / 4 | 8 | yes. **8**, on cap |
| `tests/tools/art1c1-stamps-bush.test.ts` | M | 1 / 1 | 2 | yes. **2**, on cap |
| `tests/tools/art1c2-oak-fence.test.ts` | M | 1 / 1 | 2 | yes. **2**, on cap |
| `tests/tools/art1d2-house-top.test.ts` | A | 42 / 0 | 42 | yes. **42**, on cap (sha256 `6d9222e970ad8bb589047b9822e0b5fa758b39905c3b966754cbfaab9870f125`, verbatim) |
| **Total** | 7 files | 189 / 7 | 200 | **196** |

## (c) Key code and git commands

Product at `832fdb36` versus first parent `2ed2ad74` (ChatA's base):

```
git diff --stat 2ed2ad74 832fdb36 -- . ':!handback/**' ':!docs/**' ':!README.md'
git diff 2ed2ad74 832fdb36 -- <path>
```

`src/` is unchanged. `tests/` at the code head, the tip and the merge is byte-identical to the re-trial tree `7f07e73f`. `tools/art-bake/bake.ts` also matches the trial. Two tools files do not: `recipes/house-top.ts` and `stamps-top.ts`. QA's attribution, summarised from `docs/qa/step-art1d2-r1-review.md`, is the Flag 1 ruling in (a): accepted on behaviour; `chimneyGrid(32)` and `chimneyGrid(48)` equal; `house(tile, roof, seed)` equal for both tiles, all three roofs and seeds 0 to 39 (240 cases, 0 differences); bake output and PNG files from the two trees byte-equal; FINIAL and EAVE_KICK grids equal to the trial's, still one row per line.

- `tools/art-bake/stamps-top.ts` (new, 31 lines, **31 / 33**; the trial was 33 / 33). `FINIAL` and `EAVE_KICK`. The grid rows are the Python rows, one per line (not joined). The shortfall versus the trial is two dropped comment lines and a reordered import. QA: the exported grids are equal to the trial's.
- `tools/art-bake/recipes/house-top.ts` (new, 106 lines, **106 / 108**; the trial was 104 / 108). `chimneyGrid` and `house`. `house` builds ART1d1's `bodyCanvas` and draws the finials, kicks and chimney on it. `k` is `tile / 32` via `c.k`; there is no house scale. The shadow polygon is y-down, with no negation. Helpers are inlined; `chimneyGrid` is written as loops rather than a `stepAt` callback. QA's house-top.ts ruling (chimneyGrid equal at 32 and 48; 240 `house()` cases, 0 differences) is in (a).
- `tools/art-bake/bake.ts` (59 lines, **5 / 5**, on cap; same bytes as the trial). Gains `HOUSES` and `CORE`; `RECIPES` is `{ ...CORE, ...HOUSES }`, so the houses sit after the fence and ART1d3 can append `UNITS`.
- `tests/tools/art1b2-barrel-shadows.test.ts` (48 lines, **8 / 8**, on cap): the four lines the guide quotes, so the ART1b2 test still passes with the houses in `RECIPES` and the re-pinned hashes `6e881216…` (`[32, 48]`) and `46d597bf…` (`[32]`). Same bytes as the trial.
- `tests/tools/art1c1-stamps-bush.test.ts` (74 lines, **2 / 2**, on cap): the one line the guide quotes, so the ART1c1 test still passes with the houses in `RECIPES`. Same bytes as the trial.
- `tests/tools/art1c2-oak-fence.test.ts` (44 lines, **2 / 2**, on cap): the one line the guide quotes, so the ART1c2 test still passes with the houses in `RECIPES`. Same bytes as the trial.
- `tests/tools/art1d2-house-top.test.ts` (new, 42 lines, **42 / 42**, on cap): kit file, verbatim, sha256 `6d9222e9…`. Two tests: the red, slate and wood houses bake pixel for pixel the same as the B r6b Python at 32 and 48 px, after the fence in `RECIPES`, and another seed changes them; the finial and eave-kick grids and the chimney's step grid at both sizes are byte for byte the Python's.

Hand-back at the merge: `handback/step-art1d2-house-top/r1/HANDBACK.md` (113 lines, sha256 `240d170a5c59125038b17312a14f785647971d0e96c508c241d01323bb98b1aa`, blob `fb155d8bc1625f749fa8a5ecce4c52b7a9c86307`). It has Changed files, Green, Plants, Port check, Smoke, Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, Decisions & deviations, and Next step.

## (d) What went wrong, in order, and the fix

1. **r1 tools drift, accepted.** ChatA did not land the trial text byte for byte in two `tools/art-bake/` files, as listed in (c): `recipes/house-top.ts` and `stamps-top.ts`. `src/`, `tests/` and `bake.ts` match the trial. The landed count is 196, the same as the trial, under the 200 limit. Each file is within its cap; the `stamps-top.ts` grid rows are still one per line. QA's attribution, summarised from `docs/qa/step-art1d2-r1-review.md`, is the Flag 1 ruling in (a): `chimneyGrid` equal at 32 and 48; `house()` equal in 240 cases with 0 differences; bake output and PNGs byte-equal. No product change was required. One builder round, no rework.
2. **`stamps-top.ts` 31 versus cap 33, accepted as Flag 2.** It is under cap and no rows were joined. The shortfall is two dropped comment lines and a reordered import.

## (e) Do it right first time

- A tools-tree mismatch versus the trial is not an automatic reject: QA judges each difference on behaviour, inside the caps, with pins and plants holding. For this step QA wrote the Flag 1 ruling summarised in (a), in `docs/qa/step-art1d2-r1-review.md`, including the `chimneyGrid` equality at both sizes, the 240 `house()` cases with 0 differences, and byte-equal bake output and PNGs.
- A later step's trial that sits on an unpublished predecessor trial is void once that predecessor lands a rewrite. Re-trial on the real merge sha and re-issue the expected tree and the counted lines (already done here: the re-trial on `b1251b4a`). ChatA may still land a rewrite of the re-trial text; that is then a behaviour ruling, as in (d) 1, not a void trial.
- QA listed no new nits for this step. The ART1c2 carries and the five ART1c1 carries remain open and should be fixed on the next touch of those files, not left to pile up.

## (f) Rebuild check

From a worktree at `832fdb36` (or at `65b7e2fb`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1227 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 ×2
python3 handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py    # 30/30
python3 handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py   # 31/31
python3 handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py    # 24/24
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py  # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
cd handoff/steps/tests/step-art1d2-house-top && sha256sum -c SHA256SUMS
git diff --numstat 2ed2ad74 832fdb36 -- . ':!handback/**' ':!docs/**' ':!README.md'
# 189 / 7 = 196, 7 files, each within its cap
node tools/art-bake/bake.ts /tmp/b 32 48
# twenty lines (crate … fence, then house-red, house-slate, house-wood); manifest hash 6e881216…
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match its sha256 `6d9222e970ad8bb589047b9822e0b5fa758b39905c3b966754cbfaab9870f125`.

## QA non-blockers carried forward

QA's ART1d2 review (`docs/qa/step-art1d2-r1-review.md`) lists no new carries for this step.

The four ART1c2 carries and the five ART1c1 carries remain open, still present at this merge. Nits, not blocking; fix on the next touch of those files. See `docs/qa/step-art1c2-review.md` and `docs/qa/step-art1c1-review.md`, and `docs/rebuild/step-art1c2.md`.

**Closed here:** the flame-tip finials, eave kicks and the r6b chimney on the ART1d1 house body; `house-red`, `house-slate` and `house-wood` registered after the fence in `RECIPES`; the manifest hash re-pinned to `6e881216…`. The nine earlier art-step carries stay open.

**To ART1d3:** the boy, farmer and knight, after this merge; product at `832fdb36`; current main `65b7e2fb` is that merge plus the r1 QA review doc. FLOWER stays out until ART1e.

## Blob check

Each file must have exactly this git blob id at `832fdb36`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/stamps-top.ts` | `23f818ae633ff726006abf15de0e95d7addf3952` | 31 |
| `tools/art-bake/recipes/house-top.ts` | `376e27d85cc2bc42f7ca5afde78134a378259e5d` | 106 |
| `tools/art-bake/bake.ts` | `7cc4836b352407a4523c4733a280808e0e5416b5` | 59 |
| `tests/tools/art1b2-barrel-shadows.test.ts` | `05a0ff53268c00cac7132ae6c0f4fa2f55d889d6` | 48 |
| `tests/tools/art1c1-stamps-bush.test.ts` | `1e71103845f3ba9cac87388f6fdc6312ca189680` | 74 |
| `tests/tools/art1c2-oak-fence.test.ts` | `5efc9928c1a62c3e34f900f1e5cd285b308a1b39` | 44 |
| `tests/tools/art1d2-house-top.test.ts` | `00fe822c34edd3ae395d410ecfca2f1cafe56484` | 42 |

## Appendix: full code as merged (step ART1d2, PR #126)

New files are `git show 832fdb36c2e6222e7cc23a4476cebdd8f4bac25c:<path>` in full. Edited files are `git diff 2ed2ad7441ccc9f693cb37a54302a0abca3e8086 832fdb36c2e6222e7cc23a4476cebdd8f4bac25c -- <path>`, which is the same product diff as against ChatA's base `2ed2ad74`.

### `tools/art-bake/stamps-top.ts` (new)

```ts
import type { Pair } from "./stamps-house.ts";
import { G } from "./stamps.ts";
export const FINIAL: Pair = { 32: G(`
.5.
.54
654
.43
.3.
`), 48: G(`
..5..
..5..
.654.
.654.
6543.
.642.
.532.
..3..
`) };
export const EAVE_KICK: Pair = { 32: G(`
5....
54...
4432.
.2222
`), 48: G(`
6.......
65......
554.....
4443....
.433322.
..222222
`) };
```

### `tools/art-bake/recipes/house-top.ts` (new)

```ts
import { at, roundEven } from "../blocks.ts";
import { ramp } from "../palette.ts";
import { EAVE_KICK, FINIAL } from "../stamps-top.ts";
import { canvasSprite, place, type Made, type Tile } from "../sprite.ts";
import { bodyCanvas, CX, RX0, RX1, RY0, RY1, SHADOW, type Roof } from "./house.ts";

export function chimneyGrid(tile: Tile): { readonly rows: readonly (readonly number[])[]; readonly above: number } {
  const wide = tile === 48;
  const w = wide ? 12 : 8;
  const cap = wide ? 8 : 6;
  const rim = wide ? 2 : 1;
  const body = wide ? 11 : 6;
  const rows: number[][] = Array.from({ length: cap + 1 + body }, () => Array.from({ length: w }, () => 3));
  for (let y = 0; y < cap; y++) {
    for (let x = 0; x < w; x++) {
      const ring = y < rim || x < rim || x >= w - rim || y >= cap - rim;
      if (ring) {
        const lit = (y < rim || x < rim) && x < w - rim;
        at(rows, y)[x] = lit ? 7 : x < w - rim ? 6 : 5;
      } else {
        at(rows, y)[x] = y === rim || x === rim ? 1 : 0;
      }
    }
  }
  for (let x = 0; x < w; x++) at(rows, cap)[x] = 5;
  at(rows, cap)[w - 1] = 4;
  for (let j = 0; j < body; j++) {
    const y = cap + 1 + j;
    const joint = j % 3 === 2;
    for (let x = 0; x < w; x++) {
      let st = 3;
      if (joint || (x + 3 * (Math.floor(j / 3) % 2)) % 6 === 5) {
        st = 2;
      }
      if (x === 0) {
        st = joint ? 4 : 5;
      }
      if (x >= w - 2) {
        st = x === w - 1 ? 1 : Math.max(st - 1, 1);
      }
      if (j === 0) {
        st = x < w - 1 ? 1 : 0;
      }
      if (j === body - 1) {
        st = Math.max(st - 1, 0);
      }
      at(rows, y)[x] = st;
    }
  }
  return { rows, above: cap + 1 };
}

export function house(tile: Tile, roof: Roof, seed: number): Made {
  const c = bodyCanvas(tile, roof, seed);
  const k = c.k;
  const tip = FINIAL[tile];
  for (const [xb, flip] of [[RX0 + 3, false], [RX1 - 3, true]] as const) {
    place(c, roundEven(xb * k - at(tip, 0).length / 2), roundEven(RY0 * k) - tip.length + 1, tip, roof, null, flip);
  }
  const kick = EAVE_KICK[tile];
  place(c, roundEven(RX0 * k) - 2, roundEven(RY1 * k) - kick.length + 1, kick, roof, null);
  place(c, roundEven(RX1 * k) - at(kick, 0).length + 2, roundEven(RY1 * k) - kick.length + 1, kick, roof, null, true, -1);
  const { rows, above } = chimneyGrid(tile);
  const w = at(rows, 0).length;
  const x0 = roundEven((CX + 15.5) * c.k - w / 2);
  const y0 = roundEven(RY0 * c.k) - 1 - above - (tile === 48 ? 2 : 1);
  for (let j = 0; j < rows.length; j++) {
    for (let i = 0; i < w; i++) {
      const y = y0 + j;
      const x = x0 + i;
      if (y < 0 || x < 0 || y >= c.h || x >= c.w) continue;
      const st = at(at(rows, j), i);
      const p = y * c.w + x;
      c.mat[p] = "chimney";
      c.step[p] = st;
      c.sh[p] = Math.fround(st / 7);
      c.nolin[p] = false;
    }
  }
  for (let j = 0; j < rows.length; j++) {
    for (const x of [x0 - 1, x0 + w]) {
      const y = y0 + j;
      if (y < 0 || x < 0 || y >= c.h || x >= c.w) continue;
      if (at(c.mat, y * c.w + x) === roof) {
        c.mat[y * c.w + x] = "chimney";
        c.step[(y0 + j) * c.w + x] = 0;
      }
    }
  }
  const darken = (y: number, x: number): void => {
    if (y < 0 || x < 0 || y >= c.h || x >= c.w) return;
    const i = y * c.w + x;
    if (at(c.mat, i) !== roof) return;
    const st = at(c.step, i) >= 0 ? at(c.step, i) : roundEven(Math.fround(at(c.sh, i) * (ramp(roof).length - 1)));
    c.step[i] = Math.max(st - 2, 0);
  };
  const sw = tile === 48 ? 3 : 2;
  for (let j = 2; j < rows.length + sw; j++) {
    const x1 = x0 + w + 1 + sw + Math.floor((j - 2) / 4);
    for (let x = x0 + w + 1; x < x1; x++) darken(y0 + j, x);
  }
  for (let x = x0 - 1; x < x0 + w + 1; x++) {
    darken(y0 + rows.length, x);
  }
  return { sprite: canvasSprite(c), k, shadow: SHADOW };
}
```

### `tools/art-bake/bake.ts` (edited)

```diff
diff --git a/tools/art-bake/bake.ts b/tools/art-bake/bake.ts
index 0edbc2d..7cc4836 100644
--- a/tools/art-bake/bake.ts
+++ b/tools/art-bake/bake.ts
@@ -10,11 +10,14 @@ import { barrel6 } from "./recipes/barrel.ts";
 import { oak } from "./recipes/oak.ts";
 import { bush } from "./recipes/bush.ts";
 import { fence } from "./recipes/fence.ts";
+import { house } from "./recipes/house-top.ts";
 import { colourise, type Made, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 
 const PROPS = { crate: crate6, barrel: barrel6, rock, lantern };
 const NATURE = { oak, bush, fence };
-export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...PROPS, ...NATURE };
+const HOUSES = { "house-red": (tile: Tile) => house(tile, "roof_red", 1), "house-slate": (tile: Tile) => house(tile, "roof_slate", 2), "house-wood": (tile: Tile) => house(tile, "roof_wood", 3) };
+const CORE = { ...PROPS, ...NATURE };
+export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...CORE, ...HOUSES };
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
import { oak } from "./recipes/oak.ts";
import { bush } from "./recipes/bush.ts";
import { fence } from "./recipes/fence.ts";
import { house } from "./recipes/house-top.ts";
import { colourise, type Made, type Shadow, type Sprite, type Tile } from "./sprite.ts";

const PROPS = { crate: crate6, barrel: barrel6, rock, lantern };
const NATURE = { oak, bush, fence };
const HOUSES = { "house-red": (tile: Tile) => house(tile, "roof_red", 1), "house-slate": (tile: Tile) => house(tile, "roof_slate", 2), "house-wood": (tile: Tile) => house(tile, "roof_wood", 3) };
const CORE = { ...PROPS, ...NATURE };
export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...CORE, ...HOUSES };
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
index 30f9276..05a0ff5 100644
--- a/tests/tools/art1b2-barrel-shadows.test.ts
+++ b/tests/tools/art1b2-barrel-shadows.test.ts
@@ -13,7 +13,7 @@ const PINS = [
 ] as const;
 
 test("ART1b2 port check: the r6 barrel bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the crate in RECIPES", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);
+  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
   for (const pin of PINS) {
     const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
     assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
@@ -37,11 +37,11 @@ test("ART1b2 manifest: rows carry k and shadow, and the hash pins every sprite's
     const rows = bakeAll(dir, [32, 48]);
     const man = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string; sprites: unknown[] };
     assert.deepEqual(man.sprites, JSON.parse(JSON.stringify(rows)));
-    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48"]);
+    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48", "house-red-32", "house-red-48", "house-slate-32", "house-slate-48", "house-wood-32", "house-wood-48"]);
     assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
-    assert.equal(man.hash, "9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5");
+    assert.equal(man.hash, "6e881216eec83a2be8ed2a3863f7ae4dddbc779c7dfc41bf5eab731277753599");
     bakeAll(dir);
-    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "5836215ff7f2644783ab5dbdf0b3b42d215ffbd823beb71bfdec9d41b77c81ab");
+    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "46d597bfa28e66f3f47d265fd9e03da0c9d021393f356db8d519866890beea9c");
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
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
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
    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48", "house-red-32", "house-red-48", "house-slate-32", "house-slate-48", "house-wood-32", "house-wood-48"]);
    assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
    assert.equal(man.hash, "6e881216eec83a2be8ed2a3863f7ae4dddbc779c7dfc41bf5eab731277753599");
    bakeAll(dir);
    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "46d597bfa28e66f3f47d265fd9e03da0c9d021393f356db8d519866890beea9c");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
```

### `tests/tools/art1c1-stamps-bush.test.ts` (edited)

```diff
diff --git a/tests/tools/art1c1-stamps-bush.test.ts b/tests/tools/art1c1-stamps-bush.test.ts
index 4ddaaa8..1e71103 100644
--- a/tests/tools/art1c1-stamps-bush.test.ts
+++ b/tests/tools/art1c1-stamps-bush.test.ts
@@ -15,7 +15,7 @@ import { stepOf } from "../../tools/art-bake/palette.ts";
 const sha = (rgba: Uint8Array): string => createHash("sha256").update(rgba).digest("hex");
 
 test("ART1c1 port check: the bush bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the ART1b props in RECIPES", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);
+  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
   const b32 = bakeOne("bush", 32);
   const b48 = bakeOne("bush", 48);
   assert.deepEqual([b32.sprite.w, b32.sprite.h, b32.sprite.foot, b32.sha256], [31, 24, [16, 20], "3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe"]);
```

As merged:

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
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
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

### `tests/tools/art1c2-oak-fence.test.ts` (edited)

```diff
diff --git a/tests/tools/art1c2-oak-fence.test.ts b/tests/tools/art1c2-oak-fence.test.ts
index 1eeaa16..5efc992 100644
--- a/tests/tools/art1c2-oak-fence.test.ts
+++ b/tests/tools/art1c2-oak-fence.test.ts
@@ -17,7 +17,7 @@ const PINS = [
 const sha = (made: Made): string => createHash("sha256").update(colourise(made.sprite)).digest("hex");
 
 test("ART1c2 port check: the oak and fence bake pixel for pixel the same as the B r6b Python at 32 and 48 px, around the bush in RECIPES", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);
+  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
   for (const pin of PINS) {
     const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
     assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
```

As merged:

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { linspace } from "../../tools/art-bake/blocks.ts";
import { oak } from "../../tools/art-bake/recipes/oak.ts";
import { area, colourise, newCanvas, type Made } from "../../tools/art-bake/sprite.ts";
import { BUSH, LEAF, TUFT } from "../../tools/art-bake/stamps.ts";

// From the kit's ref/ref-art1c2.py: the frozen B r6b Python (b-r5/style_b5.py tree5, recipes.py fence).
const PINS = [
  { name: "oak", tile: 32, w: 50, h: 69, foot: [25, 66], sha: "845fe97419b3899b80084d9ea3f80117136e50d15776b88694de16404b931aa8" },
  { name: "oak", tile: 48, w: 75, h: 104, foot: [38, 99], sha: "700e66b05e200463df41038f2961404f8e139fe0cf85cb17fd94b198921cea88" },
  { name: "fence", tile: 32, w: 128, h: 18, foot: [2, 15], sha: "7bf1d595026faab61c923d3dce4c9e22e876c2a45de05efc7bc21b1500f94d41" },
  { name: "fence", tile: 48, w: 192, h: 27, foot: [3, 23], sha: "91f33f3cbcd02db76ecb7576dc5293210b577429e5d4703e57a609150ddd9fcb" },
] as const;
const sha = (made: Made): string => createHash("sha256").update(colourise(made.sprite)).digest("hex");

test("ART1c2 port check: the oak and fence bake pixel for pixel the same as the B r6b Python at 32 and 48 px, around the bush in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
  for (const pin of PINS) {
    const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
  }
  assert.deepEqual([sha(oak(32, 400)), sha(oak(32, 417, 0.92))], ["43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0", "55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93"]);
  assert.deepEqual([sha(oak(48, 400)), sha(oak(48, 417, 0.92))], ["183b178452bc5cc556271fc38dc9c6ad2ecf9b1a40676b5b5d3346e4603142c1", "0540ce4a2cc5d892b78aee2fd01cb731839314021f159fc4bca2ba006f31dbee"]);
});

test("ART1c2 stamps and crown: all the B r3 leaf, tuft and bush grids byte for byte, numpy's linspace, and the area fill by base-px centre", () => {
  const grids = { LEAF: { 32: LEAF[32], 48: LEAF[48] }, TUFT: { 32: TUFT[32], 48: TUFT[48] }, BUSH: { 32: BUSH[32], 48: BUSH[48] } };
  assert.equal(createHash("sha256").update(JSON.stringify(grids)).digest("hex"), "9489190d0e8319053ea1e2c44e67cda1edb543e0e9246ed1ee62933b9244ead5");
  assert.deepEqual([LEAF[32].length, LEAF[48].length, TUFT[32].length, TUFT[48].length], [4, 4, 3, 3]);
  assert.deepEqual(linspace(-1.3, 2.9, 7), [-1.3, -0.6, 0.10000000000000009, 0.8, 1.5000000000000002, 2.2, 2.9]);
  const c = newCanvas(4, 2, 0, 0, 2);
  area(c, (x, y) => x < 1 && y < 0.5, "leaf", (x) => x);
  assert.deepEqual([c.w, c.h, c.mat.filter((m) => m !== null).length, c.mat.slice(0, 3), c.mat[8]], [8, 4, 2, ["leaf", "leaf", null], null]);
});

test("ART1c2 contact shadows and scale: the oak's and fence's shapes in base px from the foot (x right, y down) and their k, as the Python returns them", () => {
  assert.deepEqual(["oak", "fence"].map((name) => [bakeOne(name, 32).k, bakeOne(name, 48).k]), [[1.08, 1.62], [1, 1.5]]);
  assert.deepEqual([bakeOne("oak", 48).shadow, oak(32, 417, 0.92).shadow], [[["e", 11, -3.5, 16.5, 8]], [["e", 10.120000000000001, -3.22, 15.180000000000001, 7.36]]]);
  assert.deepEqual(bakeOne("fence", 48).shadow, [["p", [[0, 0], [124, 0], [128, 3], [4, 3]]]]);
});
```

### `tests/tools/art1d2-house-top.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { chimneyGrid, house } from "../../tools/art-bake/recipes/house-top.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";
import { EAVE_KICK, FINIAL } from "../../tools/art-bake/stamps-top.ts";

// From the kit's ref/ref-art1d2.py: the frozen B r6b house (recipes.py house, b-r3 house3, b-r3b house3b, b-r6b house6).
const PINS = [
  { name: "house-red", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270" },
  { name: "house-red", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "9a3a094bcc0f209eadd603f7885e4f04775b99261ccec21265080b69d564d802" },
  { name: "house-slate", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "7c6270606547211c09ebc1e96bb8e175acebcdb327171847f50c871b35a00572" },
  { name: "house-slate", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "345030dee639320581a6ff14e46919b4273565996aeabf3f74912379136b101b" },
  { name: "house-wood", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "9b6f8c9bba930ac44c7dfa536e84406ee2728f50122b7d8fdc01320a162ddd3f" },
  { name: "house-wood", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "030579657d1ec2ebc258c4248751ba56778208878503d56f1f54ac120b9b3dd0" },
] as const;
const sha = (data: Uint8Array | string): string => createHash("sha256").update(data).digest("hex");

test("ART1d2 port check: the red, slate and wood houses bake pixel for pixel the same as the B r6b Python at 32 and 48 px, after the fence in RECIPES, and another seed changes them", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
  for (const pin of PINS) {
    const { sprite, sha256, k, shadow } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot, k], [pin.w, pin.h, pin.foot, pin.tile / 32], `${pin.name} at ${pin.tile} size, foot and k`);
    assert.deepEqual(shadow, [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]);
  }
  const seed9 = [["roof_red", 32], ["roof_red", 48], ["roof_slate", 32], ["roof_slate", 48], ["roof_wood", 32], ["roof_wood", 48]] as const;
  assert.deepEqual(seed9.map(([roof, tile]) => sha(colourise(house(tile, roof, 9).sprite))), [
    "24a1c6ca1d525145cf9026eeda2dcdcc80bbe324905401d3ff95c68eabc457a3",
    "aca62fa6e405d139fd9f3c7bd13436439b5fab7d0437a3765b33a82c236ca926",
    "9643e898d0b1158556910046e29780e0e27d4549f4111eb9cc95029ad6a8331c",
    "91e66915b078bc7fb388a9a400612a792aa9fda1bf1f0d4ec3b77b99ae5ddcdd",
    "4904dfee37de0c1931084d1494a53ea01d8aec8b7067cab4eb9b2df19d035f15",
    "b21da22d41461de7f57a280f564b5a7884cab1b35e9e0f56a4e53991e77c3836",
  ]);
});

test("ART1d2 stamps and chimney: the finial and eave-kick grids and the chimney's step grid at both sizes are byte for byte the Python's", () => {
  assert.equal(sha(JSON.stringify({ FINIAL: { 32: FINIAL[32], 48: FINIAL[48] }, EAVE_KICK: { 32: EAVE_KICK[32], 48: EAVE_KICK[48] } })), "eee1c0bb29c79090537dc837efbf55d32ed3f9106a2b23e30d06ef2ee92c977c");
  assert.equal(sha(JSON.stringify({ 32: chimneyGrid(32), 48: chimneyGrid(48) })), "44f2d9ec042a43f6e163f72d568c46711bd90081a662f6c80773f4f1737c6377");
});
```

