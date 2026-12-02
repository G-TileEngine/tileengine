# step-art1e: grass, flowers, path, pond and bank as square tiles, the blob47 edge sets, and the FLOWER stamps

The rebuild record for ART1e (step-art1e-ground). This is the maker overhaul plan's ART1e (`docs/maker/ux/maker-overhaul-plan.md` L79, order L88, recipe port L153–L157, as the r2 guide on the kit-push base `79d2756e` cites them; those cites still land on the same lines on plan r9a at the merge first parent, which is that same sha). Counted **337** lines (the trial was 333; the limit is 337).

This step adds the B ground as seamless square tiles at 32 and 48 px (grass, grass with flowers, path, pond with 2 water frames, and bank), the blob47 path and pond edge sets, and the b-r3 FLOWER stamps, pixel for pixel against the kit's Python reference, plus the paint-style ramps. No bake CLI, RECIPES, manifest, app, maker, play, format or `map.tile` change. The manifest hash stays `7ae71cfa…`.

Guide: `docs/maker/steps/step-art1e-ground.md` r2 (sha256 `fcf0bb9923ed30a496cc5fd1e9da488e8d78afa42ef2805357fe176188956453`, 151 lines, blob `c58698547bc379cd764eeddc015d3d2f335cc84d`), already on the kit-push base and on ChatA's base (they are the same sha).

Kit: `handoff/steps/tests/step-art1e-ground/` (15 files; `SHA256SUMS` sha256 `3fbecfb65d06a535f1e8cdb78d55f6bfc686747ee6a6a5badc3abb51b329b59d`, 14 lines, blob `0daa81997eead83703d8f2999e5876d672f2ff67`; the shipped test, `plants-art1e.py`, and `ref/`). The kit was already on main, byte-identical, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `79d2756e404bb83be98405e9a837f501cb4e77aa` (2 Dec 19:42:24, tree `540879ec9d031d48e1a96d82fc8aa042ef46f75c`). ChatA's branch base, and the ART1e kit-push: the r2 guide, the 15-file kit, QA's r1 review and r2 recheck, docs and handoff only on `0c8cd0b8` (the ART1d3 record, README row 47 and QA record review). Product (`tests/`, `tools/`, `src/`) matches `0c8cd0b8` (the ART1d3 merge `b8a0b2e3` plus the docs-only ART1d3 QA review, record and record review) |
| Trial | EA trialled the step on `0c8cd0b8cfa8b7c808ecc7875585cca2ea1f1bf6`. The r1 kit was NOT YET (QA's r1 review `docs/qa/step-art1e-kit-r1-review.md`: one wording must-fix, M1, the guide's Rulings did not name the periodicity number changes). r2 changes the guide only; the kit folder and trial patch are byte-identical to r1. Trial commit `60d5f03f09c84ecca852ae57e8a2c2df44c45406` (the commit is not in this clone; applying the kit's `art1e-trial.patch` on `0c8cd0b8` recovers tree `5d833671fa3cc42ed3f253febbb0880d46c3675a`). Counted 333/337 (+333/−0), floor 1238, plants 40/40 (QA's r2 recheck `docs/qa/step-art1e-kit-r2-recheck.md`). Product (`tests/`, `tools/`, `src/`) at `79d2756e` is identical to `0c8cd0b8`, so the same 3 product files apply on ChatA's base |
| Paste | Kit paste sha256 `65c702a844337a86cbd3418b31b1cc2a87e0f3f8619e595b7f4a259a005c6d7e`, 11 lines. Base is `0c8cd0b8cfa8b7c808ecc7875585cca2ea1f1bf6` (ART1d3's merge `b8a0b2e3` plus the docs-only ART1d3 QA review, record, README row 47 and QA record review). The send-ready copy (sha256 `c09f4a126daef7897b39215bf5c513c1ff624757e02d7739539c2bb9ac78a1bc`, 12 lines) is that paste plus a CoS note: main had since moved, docs only, to `79d2756e`, and to branch from that sha. ChatA branched from `79d2756e`. Product is unchanged on that hop |
| Guide | `docs/maker/steps/step-art1e-ground.md` r2, sha256 `fcf0bb99…`, 151 lines, already on the kit-push and on ChatA's base |
| Kit | `handoff/steps/tests/step-art1e-ground/`, 15 files, `SHA256SUMS` sha256 `3fbecfb6…`, already on the kit-push (byte-identical; not re-pushed). `plants-art1e.py` sha256 `e45a5f0127e7afc37490820a65bae898a25968c1f67d2807dec735aaaf4b622c`, 65 lines, blob `78878fe9f8b1930aa56add25af79bda538ac9972`, 40 plants |
| Kit reviews | `docs/qa/step-art1e-kit-r1-review.md`, sha256 `dc950b1592930504a348c4c35bf2f9a05e14ec36e7d876cde398cc7326b69d68`, 50 lines, blob `4981112e6f2ef0b37fc0ae38ff2351033a610937`, NOT YET (one must-fix, M1: the guide's Rulings did not name the periodicity number changes). `docs/qa/step-art1e-kit-r2-recheck.md`, sha256 `16798d869e7b4c2d2e9f8d6ac40fb5ca63e32b339a595f643b5673177e73a5f9`, 19 lines, blob `0f84de459ac43d798363c7286b2f99db0903ed69`, OK TO SEND for the r2 guide on `0c8cd0b8` (tree `5d833671`; the must-fix is cleared). Both already on `79d2756e`. DSK confirmed the blob47 bit order (N=1, NE=2, E=4, SE=8, S=16, SW=32, W=64, NW=128; a corner bit counts only when both adjacent edges are set) and UX confirmed FLOWER yellow `#f2d050` mapped to glow 1 (`#f2c45a`); both defaults stood |
| Branch r1 | `step/step-art1e-ground-r1-chatA` from `79d2756e`. Code head `4f9789a47f6510edd49581a55aa3b73979089736` (2 Dec 20:43:24, tree `227c620317042d7591ad214ed9f069105bf7562f`), tip `d40d32ba73a4530688b07f90e745a0fdc21fa614` (20:44:30, tree `849a766ada368f3c542f045c50fc84d3786bfe17`, hand-back only). Counted **337** lines (trial 333, on the 337 limit). One builder round, no rework. PR **#128**. `stamps-flower.ts` and the shipped test are byte-identical to the trial tree `5d833671`; `ground.ts` is not. QA's Flag 1 and Flag 2 rulings are in the QA r1 review row below. |
| QA r1 review | `docs/qa/step-art1e-r1-review.md`, sha256 `e96068caf77ae04510ac6085428daa3c7cf0fa64a6733c68289692b85c2f142f`, 49 lines, blob `4348ad6ff221b3fee9b220ba1084deb914cbfb32`. Verdict **OK TO MERGE** onto `79d2756e` with `--expect-tree 849a766a`. Both flags accepted. **Flag 1 (`ground.ts` differs from the EA trial tree `5d833671`): accepted after a behaviour check.** Comments were dropped; `STRIPS` and `CORNERS` are one entry per line; helpers are inlined or renamed; `pv` uses a portable `mod` instead of `%`; `tileRgba` uses a `for` loop and `at()`; the `paintRamps` error string is shorter. The quoted exports and signatures are kept. QA compared both modules in one script: exports, `BIT`, `BLOB47`, `PAINT_SOURCE`, `paintRamps()`, `FLOWER` and `FLOWER_LEG`; `blobMask(m)` for m = 0–255; `plainTile` for all five Plain kinds at 32 and 48, frames 0 and 1, seeds 0, 1, 7 and 12345 (`mat`, `step` and `tileRgba`); `edgeTile` for path and pond, all 47 masks, 32 and 48, frames 0 and 1, seeds 0 and 3 (`tileRgba`). **1177 cases, 1 difference: the throw-message text** (see the throw-message carry below). Every tile is byte-equal to the trial, so the trial's seam check carries over. Pins: `tileRgba(plainTile("grass", 32))` `6bb439ae…`; the 47 `edgeTile("pond", m, 48, 1)` tiles concatenated in BLOB47 order `e2fe1954…`. Bake output of the two trees is identical. **Flag 2 (counted 337 vs trial 333): accepted.** 337 is the limit and each file is on its cap. The extra four lines are the one-per-line `STRIPS` and `CORNERS`. No stamp rows were joined. Pushed as `7f7a27ba23b00e28d1ec6016aa8973836a7892dd`. |
| Merge first parent | `79d2756e404bb83be98405e9a837f501cb4e77aa` (2 Dec 19:42:24, tree `540879ec9d031d48e1a96d82fc8aa042ef46f75c`). This is ChatA's base; main had not moved |
| Merge | PR #128, merge commit `0dc9ec98005416c15eab66109f60c4648410fd1d`, 2 Dec 21:04:33. Tree `849a766ada368f3c542f045c50fc84d3786bfe17` (the tree CoS and QA expected; `git merge-tree` of `79d2756e` and the tip, equal to the tip tree). First parent `79d2756e`, second parent `d40d32ba`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #128: Step ART1e r1: The ground`. `merge-pr.sh --expect-tree 849a766a`: npm test on the merge **1238 pass / 0 fail** |
| Postmerge | PASS (QA). `qa-postmerge.sh 0dc9ec98 d40d32ba --qa-tree 849a766a --floor 1238`: **RESULT PASS merge 0dc9ec98 (1 warning)**. Tree matches QA merge-tree `849a766a`; parent2 = picked tip `d40d32ba`; noreply author and committer; `src/`/`tests/`/`tools/` diff merge-base..tip == parent1..merge; merge vs tip nothing else; pins 5/5 unchanged; npm green 1238 pass / 0 fail (floor 1238); smoke 0 failed. One warning: main moved 1 commit past the merge (`7f7a27ba`, the docs-only QA r1 review `docs/qa/step-art1e-r1-review.md`, sha256 `e96068ca…`, 49 lines, the only change). |
| Tests | 1229 + N=9 (the shipped test `tests/tools/art1e-ground.test.ts`, 9 tests, sha256 `de73ebb25b58dd2347e07bc42e1e8f2601494f544ba845e82f8003f842f8d085`, 97 lines, verbatim from the kit) = **1238 pass / 0 fail**. The floor after this merge is **1238**. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053). `plants-art1e.py`: 40/40. `plants-art1d3.py`: 32/32. `plants-art1d2.py`: 30/30. `plants-art1d1.py`: 31/31. `plants-art1c2.py`: 24/24. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. Bake at 32 and 48 prints twenty-six lines (crate … farmer). Manifest hash `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0` (unchanged). RECIPES and the bake CLI did not change. `tileRgba(plainTile("grass", 32))` is `6bb439aef6aa11248cbf25e74b0a2a2207ad25032802400816007aee46a18767`; the 47 `edgeTile("pond", m, 48, 1)` tiles concatenated in BLOB47 order are `e2fe195402ab911e6341a1025e56b33e49daa2b0a61bf112d17f8096b0d2eff2`. Builder smoke was not run (no UI or export file changed) |

## (b) Files

From `git diff --name-status 79d2756e..0dc9ec98 -- <the 3 Files paths>`, which is the same product set as against ChatA's base `79d2756e`. Line counts are `git diff --numstat` against first parent `79d2756e`. Caps are the guide's Files table. The trial was 333 (+333/−0); the landed tree is 337 (+337/−0). The limit is 337. `src/` is unchanged.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `tools/art-bake/stamps-flower.ts` | A | 40 / 0 | 40 | yes. **40**, on cap (byte-identical to the trial) |
| `tools/art-bake/ground.ts` | A | 200 / 0 | 200 | yes. **200**, on cap |
| `tests/tools/art1e-ground.test.ts` | A | 97 / 0 | 97 | yes. **97**, on cap (sha256 `de73ebb25b58dd2347e07bc42e1e8f2601494f544ba845e82f8003f842f8d085`, verbatim) |
| **Total** | 3 files | 337 / 0 | 337 | **337** |

## (c) Key code and git commands

Product at `0dc9ec98` versus first parent `79d2756e` (ChatA's base):

```
git diff --stat 79d2756e 0dc9ec98 -- . ':!handback/**' ':!docs/**' ':!README.md'
git diff 79d2756e 0dc9ec98 -- <path>
```

`src/` is unchanged. `stamps-flower.ts` and the shipped test at the code head, the tip and the merge are byte-identical to the trial tree `5d833671`. `ground.ts` is not. QA's attribution, summarised from `docs/qa/step-art1e-r1-review.md`, is the Flag 1 ruling in (a): accepted after a behaviour check of both trees; **1177 cases, 1 difference** (the throw-message text); every tile byte-equal to the trial; bake output of the two trees identical.

- `tools/art-bake/stamps-flower.ts` (new, 40 lines, **40 / 40**, on cap; same bytes as the trial). `FLOWER` and `FLOWER_LEG`. The grid rows are the b-r3 `stamps.py` rows, one per line (not joined). `y` is glow 1 (`#f2c45a`), not style_b3's `#f2d050`.
- `tools/art-bake/ground.ts` (new, 200 lines, **200 / 200**, on cap; the trial was 196 / 200). `plainTile`, `edgeTile`, `tileRgba`, `blobMask`, `BLOB47`, `BIT` and `paintRamps`. The blob47 bit order is N=1, NE=2, E=4, SE=8, S=16, SW=32, W=64, NW=128; a corner bit counts only when both adjacent edges are set. Value noise is periodic over one tile and unseeded (`mod` of the lattice index by `floor(32 / sc)`). Per-pixel hashes use `s + 101 * seed`. Macro fbm is 16, path fbm 8, water fbm 16, ripple `Y * π/4` and sway `sin(X * π/16)`, bank band `BW` 0.16, water depth `clamp(-dw / 0.4, 0, 1)`. Map-wide sun, vignette, wash and cast shadow are not ported. `smin` is local (ART1e does not edit `blocks.ts`). Speck colours are petal_pink 1, fl_white 0 and petal_purple 1 at 0.4 and 0.7. `paintRamps` reads grass, dirt, stone, rock←stone, water, and bloom←petal_pink. Versus the trial: comments dropped; `STRIPS` and `CORNERS` expanded to one entry per line; helpers inlined or renamed; `pv` uses a portable `mod` instead of `%`; `tileRgba` uses a `for` loop and `at()`. QA's 1177-case ruling is in (a).
- `tests/tools/art1e-ground.test.ts` (new, 97 lines, **97 / 97**, on cap): kit file, verbatim, sha256 `de73ebb2…`. Nine tests: BLOB47 order, the plain tiles and the path and pond edge sets (both water frames) against the ref at 32 and 48, a pinned seed variant, the speck colour split, mask 255 / mask 0, refusal of a non-BLOB47 mask, the paint ramps, and the FLOWER grids.

Hand-back at the merge: `handback/step-art1e-ground/r1/HANDBACK.md` (115 lines, sha256 `af380c33b2c7151aa8d700d04755462f813743862b816e84302a22bdcb3fc255`, blob `54221b085e65413d426737eac1b178039192b484`). It has Changed files, Green, Plants, Port check, Smoke, Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, Decisions & deviations, and Next step.

## (d) What went wrong, in order, and the fix

1. **r1 tools drift, accepted.** ChatA did not land the trial text byte for byte in `tools/art-bake/ground.ts`, as listed in (c). `stamps-flower.ts` and the shipped test match the trial. The landed count is 337 rather than the trial's 333, on the 337 limit. Each file is on its cap; the `stamps-flower.ts` grid rows are still one per line. QA's attribution, summarised from `docs/qa/step-art1e-r1-review.md`, is the Flag 1 ruling in (a): 1177 cases with 1 difference (throw-message text only); every tile byte-equal; bake output of the two trees identical. No product change was required. One builder round, no rework.
2. **Counted 337 versus trial 333, accepted as Flag 2.** The extra four lines are the one-per-line `STRIPS` and `CORNERS` in `ground.ts` (200 versus cap 200). It is on the limit and no rows were joined.

## (e) Do it right first time

- A tools-tree mismatch versus the trial is not an automatic reject: QA judges each difference on behaviour, inside the caps, with pins and plants holding. For this step QA wrote the Flag 1 ruling summarised in (a), in `docs/qa/step-art1e-r1-review.md`, including the 1177-case equivalence check (1 difference: the throw-message text) and byte-equal tiles and bake output.
- Restore context in the two `ground.ts` throw messages on the next step that touches that file: `edgeTile` should name the mask (trial: `art-bake: <mask> is not a BLOB47 mask`; landed: `"not a BLOB47 mask"`), and `paintRamps` should name the key and source (trial named both; landed: `"art-bake: paint ramp is not 2-8 steps"`). The guide only says "throws", so the landed text meets the guide; a maker sees less.
- The earlier ART1c2 carries and the five ART1c1 carries remain open and should be fixed on the next touch of those files, not left to pile up.

## (f) Rebuild check

From a worktree at `0dc9ec98` (or at `7f7a27ba`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1238 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 ×2
python3 handoff/steps/tests/step-art1e-ground/plants-art1e.py         # 40/40
python3 handoff/steps/tests/step-art1d3-units/plants-art1d3.py        # 32/32
python3 handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py    # 30/30
python3 handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py   # 31/31
python3 handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py    # 24/24
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py  # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
cd handoff/steps/tests/step-art1e-ground && sha256sum -c SHA256SUMS
git diff --numstat 79d2756e 0dc9ec98 -- . ':!handback/**' ':!docs/**' ':!README.md'
# 337 / 0 = 337, 3 files, each on its cap
node tools/art-bake/bake.ts /tmp/b 32 48
# twenty-six lines (crate … farmer); manifest hash 7ae71cfa… (unchanged)
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match its sha256 `de73ebb25b58dd2347e07bc42e1e8f2601494f544ba845e82f8003f842f8d085`.

## QA non-blockers carried forward

QA's ART1e review (`docs/qa/step-art1e-r1-review.md`) carries one note, not a must-fix, for the next step that touches `ground.ts`: restore context in the two throw messages (`edgeTile` should name the mask; `paintRamps` should name the key and source), as in (e).

QA also noted that a kind outside the `Plain` type (for example `"water"`) is not refused at run time and falls to a grass-like tile, in the trial and the tip alike (the outputs differ between them). The type stops it at compile time; ART2's pack reader should check kinds against the list before calling.

The four ART1c2 carries and the five ART1c1 carries remain open, still present at this merge. Nits, not blocking; fix on the next touch of those files. See `docs/qa/step-art1c2-review.md` and `docs/qa/step-art1c1-review.md`, and `docs/rebuild/step-art1c2.md`.

**Closed here:** the ground as seamless square tiles at 32 and 48 (grass, flowers, path, pond with 2 water frames, bank), the blob47 path and pond edge sets, and the FLOWER stamps. The bake CLI, RECIPES and the manifest hash are unchanged. The earlier art-step carries stay open.

**To ART2:** the layout-v1 ground sheet, its manifest row, and 8-frame water, after this merge; product at `0dc9ec98`; current main `7f7a27ba` is that merge plus the r1 QA review doc. The editor brush that writes masks stays in F3b. Storing `paintRamps()` in a style version is left to F3b.

## Blob check

Each file must have exactly this git blob id at `0dc9ec98`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/stamps-flower.ts` | `4fe30c196938810a75ab54520bbe659e720878bb` | 40 |
| `tools/art-bake/ground.ts` | `2744f5bd7dd8199dac11e0936cd5ff6c520598e5` | 200 |
| `tests/tools/art1e-ground.test.ts` | `5a80c121f322175043622c05f65f1f31be1417d6` | 97 |

## Appendix: full code as merged (step ART1e, PR #128)

New files are `git show 0dc9ec98005416c15eab66109f60c4648410fd1d:<path>` in full.

### `tools/art-bake/stamps-flower.ts` (new)

```ts
import type { Legend } from "./sprite.ts";
import { G, type Stamps } from "./stamps.ts";
// ---- ground flower tufts (RGB legend in style_b3: g/G/d grass, p/P pink, w white, y yellow, u/U purple) ----
export const FLOWER: Stamps = { 32: [G(`
.p.p.
pyPyp
.gpg.
dg.gd
`), G(`
.w.
wyw
.G.
dgd
`), G(`
u.u..
UuUu.
.g.u.
dgdg.
`)], 48: [G(`
..p.p..
.pPyPp.
..pPp.p
.g.g.pP
dgG.Gg.
.d.d...
`), G(`
...w...
..wyw..
.w.w.w.
.wyGwyw
..gGg..
.dg.gd.
`), G(`
.u...u.
uUu.uUu
.u.g.u.
..gGg..
.dg.gd.
`)] };
export const FLOWER_LEG: Legend = { g: ["grass", 5], G: ["grass", 6], d: ["grass", 2], p: ["petal_pink", 1], P: ["petal_pink", 2], w: ["fl_white", 0], y: ["glow", 1], u: ["petal_purple", 1], U: ["petal_purple", 2] };
```

### `tools/art-bake/ground.ts` (new)

```ts
import { at, band, clamp, hash2, sstep } from "./blocks.ts";
import { PALETTE, stepOf } from "./palette.ts";
import type { Tile } from "./sprite.ts";
import { FLOWER, FLOWER_LEG } from "./stamps-flower.ts";
export type Plain = "grass" | "flowers" | "path" | "pond" | "bank";
export type EdgeKind = "path" | "pond";
export type TileArt = { readonly size: Tile; readonly mat: string[]; readonly step: number[] };
export const BIT = { N: 1, NE: 2, E: 4, SE: 8, S: 16, SW: 32, W: 64, NW: 128 } as const;
export const PAINT_SOURCE = { grass: "grass", dirt: "dirt", stone: "stone", rock: "stone", water: "water", bloom: "petal_pink" } as const;
const M = 0.1875;
const E = 2;
const K = 0.2;
const BW = 0.16;
type Ctx = { readonly T: Tile; readonly seed: number; readonly k: number };
type Rect = readonly [number, number, number, number];
const STRIPS: readonly (readonly [number, Rect])[] = [
  [BIT.N, [-E, -E, 1 + E, M]],
  [BIT.E, [1 - M, -E, 1 + E, 1 + E]],
  [BIT.S, [-E, 1 - M, 1 + E, 1 + E]],
  [BIT.W, [-E, -E, M, 1 + E]],
];
const CORNERS: readonly (readonly [number, number, number, Rect])[] = [
  [BIT.NE, BIT.N, BIT.E, [1 - M, -E, 1 + E, M]],
  [BIT.SE, BIT.S, BIT.E, [1 - M, 1 - M, 1 + E, 1 + E]],
  [BIT.SW, BIT.S, BIT.W, [-E, 1 - M, M, 1 + E]],
  [BIT.NW, BIT.N, BIT.W, [-E, -E, M, M]],
];
const has = (mask: number, bit: number): boolean => (mask & bit) !== 0;
const mod = (i: number, n: number): number => ((i % n) + n) % n;
const h = (c: Ctx, i: number, j: number, s: number): number => hash2(i, j, s + 101 * c.seed);
const wrap = (c: Ctx, v: number): number => (v + c.T) % c.T;
const tick = (c: Ctx, x: number, y: number): boolean => h(c, x, Math.floor(y / 2), 6) > 0.84;
const peb = (c: Ctx, x: number, y: number): boolean => h(c, Math.floor(x / c.k / 2), Math.floor(y / c.k / 2), 12) > 0.86 && h(c, Math.floor(x / c.k), Math.floor(y / c.k), 13) > 0.35;
function pv(X: number, Y: number, sc: number, s: number): number {
  const n = Math.floor(32 / sc);
  const i = Math.floor(X / sc);
  const j = Math.floor(Y / sc);
  const fx = X / sc - i;
  const fy = Y / sc - j;
  const a = hash2(mod(i, n), mod(j, n), s);
  const b = hash2(mod(i + 1, n), mod(j, n), s);
  const d = hash2(mod(i, n), mod(j + 1, n), s);
  const e = hash2(mod(i + 1, n), mod(j + 1, n), s);
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  return a + (b - a) * sx + (d - a) * sy + (a - b - d + e) * sx * sy;
}
function pfbm(X: number, Y: number, sc: number, s: number, oct: number): number {
  let t = 0;
  let amp = 1;
  let tot = 0;
  for (let o = 0; o < oct; o++) {
    t = t + amp * pv(X, Y, sc / 2 ** o, s + o * 31);
    tot += amp;
    amp *= 0.5;
  }
  return t / tot;
}
function smin(a: number, b: number, k: number): number {
  const t = clamp(0.5 + 0.5 * (b - a) / k, 0, 1);
  return b + (a - b) * t - k * t * (1 - t);
}
function box(u: number, v: number, rect: Rect): number {
  const dx = Math.max(at(rect, 0) - u, u - at(rect, 2));
  const dy = Math.max(at(rect, 1) - v, v - at(rect, 3));
  return Math.sqrt(Math.max(dx, 0) * Math.max(dx, 0) + Math.max(dy, 0) * Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0);
}
function holes(mask: number, u: number, v: number): number {
  let dist = 9;
  for (let i = 0; i < STRIPS.length; i++) {
    if (!has(mask, at(STRIPS, i)[0])) {
      dist = smin(dist, box(u, v, at(STRIPS, i)[1]), K);
    }
  }
  for (let i = 0; i < CORNERS.length; i++) {
    if (has(mask, at(CORNERS, i)[1]) && has(mask, at(CORNERS, i)[2]) && !has(mask, at(CORNERS, i)[0])) {
      dist = smin(dist, box(u, v, at(CORNERS, i)[3]), K);
    }
  }
  return dist;
}
function speckOf(col: number): readonly [string, number] {
  if (col < 0.4) return ["petal_pink", 1];
  if (col < 0.7) return ["fl_white", 0];
  return ["petal_purple", 1];
}
function grassCell(c: Ctx, x: number, y: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const macro = pfbm(X, Y, 16, 3, 3) - 0.5;
  const L = 0.54 + 0.2 * macro + 0.14 * (h(c, x, y, 5) - 0.5) + 0.12 * (tick(c, x, y) ? 1 : 0) - 0.08 * (tick(c, x, wrap(c, y - 1)) ? 1 : 0) + 0.22 * (h(c, x, y, 8) > 0.985 && h(c, Math.floor(X / 6), Math.floor(Y / 6), 81) > 0.45 ? 1 : 0);
  if (h(c, x, y, 77) > 0.9985 || (h(c, wrap(c, x - 1), y, 77) > 0.9985 && h(c, x, y, 78) > 0.5)) return speckOf(h(c, wrap(c, x - 1), y, 77) > 0.9985 ? h(c, wrap(c, x - 1), y, 78) : h(c, x, y, 78));
  return ["grass", band(L, 8)];
}
function pathL(c: Ctx, x: number, y: number, pd: number): number {
  const pL = 0.62 + 0.14 * (pfbm(x / c.k, y / c.k, 8, 11, 2) - 0.5) + 0.22 * (peb(c, x, y) ? 1 : 0) - 0.18 * (peb(c, x, wrap(c, y - 1)) && !peb(c, x, y) ? 1 : 0);
  return pd > -0.07 ? pL - 0.3 : pL;
}
function pathCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const pd = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 9) - 0.5) * 0.06;
  if (pd < 0) return ["dirt", band(pathL(c, x, y, pd), 6)];
  return grassCell(c, x, y);
}
function waterL(c: Ctx, x: number, y: number, dw: number, lee: boolean, f: number): number {
  const X = x / c.k;
  const Y = y / c.k;
  const depth = clamp(-dw / 0.4, 0, 1);
  const dash = (Math.sin(Y * Math.PI / 4 + 2.2 * Math.sin(X * Math.PI / 16) + 9 * pfbm(X, Y, 16, 33, 2) + f * Math.PI) > 0.94 && h(c, Math.floor(X / 3), Math.floor(Y), 34) > 0.62) || h(c, Math.floor(X / 2), Math.floor(Y), 36 + f) > 0.985 ? 1 : 0;
  let wL = 0.6 - 0.32 * sstep(0, 1, depth) + 0.05 * (pfbm(X, Y, 16, 31, 2) - 0.5) + 0.1 * (h(c, Math.floor(X), Math.floor(Y), 35) - 0.5);
  wL = wL + 0.3 * dash + (dw > -0.05 ? 0.22 : 0) + 0.12 * sstep(-0.35, -0.05, dw);
  return wL - 0.22 * (lee && dw > -0.3 ? 1 : 0);
}
const bankL = (c: Ctx, x: number, y: number, db: number): number => 0.62 - 0.45 * sstep(0.12, 0, db) + 0.18 * (h(c, Math.floor(x / c.k / 2), Math.floor(y / c.k / 2), 40) - 0.5);
function pondCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number, f: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const d = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 21) - 0.5) * 0.03;
  const lee = -holes(mask, u - 0.14, v - 0.18) + BW > 0;
  if (d < -BW) return ["water", band(waterL(c, x, y, d + BW, lee, f), 7)];
  return d < 0 ? ["bank", band(bankL(c, x, y, d + BW), 5)] : grassCell(c, x, y);
}
function draw(T: Tile, seed: number, pixel: (c: Ctx, x: number, y: number, u: number, v: number) => readonly [string, number]): TileArt {
  const c: Ctx = { T, seed, k: T / 32 };
  const mat: string[] = [];
  const step: number[] = [];
  for (let y = 0; y < T; y++) {
    for (let x = 0; x < T; x++) {
      const u = (x + 0.5) / T;
      const v = (y + 0.5) / T;
      const cell = pixel(c, x, y, u, v);
      mat.push(cell[0]);
      step.push(cell[1]);
    }
  }
  return { size: T, mat, step };
}
function flowers(art: TileArt, c: Ctx): void {
  const T = c.T;
  for (const n of [0, 1]) {
    const grid = at(FLOWER[T], Math.floor(h(c, n, 0, 90) * 3));
    const x0 = Math.floor(h(c, n, 1, 90) * (T - at(grid, 0).length + 1));
    const y0 = Math.floor(h(c, n, 2, 90) * (T - grid.length + 1));
    for (let j = 0; j < grid.length; j++) {
      for (let i = 0; i < at(grid, 0).length; i++) {
        const ch = at(at(grid, j).split(""), i);
        if (ch === ".") continue;
        const spec = FLOWER_LEG[ch] as readonly [string, number];
        const p = (y0 + j) * T + x0 + i;
        art.mat[p] = spec[0];
        art.step[p] = spec[1];
      }
    }
  }
}
export const blobMask = (mask: number): number => {
  let m = mask;
  for (let i = 0; i < CORNERS.length; i++) {
    const row = at(CORNERS, i);
    const a = row[1];
    const b = row[2];
    m = has(mask, a) && has(mask, b) ? m : m & ~row[0];
  }
  return m;
};
export const BLOB47: readonly number[] = Array.from({ length: 256 }, (_v, m) => m).filter((m) => blobMask(m) === m);
export function edgeTile(kind: EdgeKind, mask: number, T: Tile, f = 0, seed = 0): TileArt {
  if (blobMask(mask) !== mask) {
    throw new Error("not a BLOB47 mask");
  }
  if (kind === "path") return draw(T, seed, (c, x, y, u, v) => pathCell(c, x, y, u, v, mask));
  return draw(T, seed, (c, x, y, u, v) => pondCell(c, x, y, u, v, mask, f));
}
export function plainTile(kind: Plain, T: Tile, f = 0, seed = 0): TileArt {
  if (kind === "path") return edgeTile("path", 255, T, 0, seed);
  if (kind === "pond") return edgeTile("pond", 255, T, f, seed);
  if (kind === "bank") return draw(T, seed, (c, x, y) => ["bank", band(bankL(c, x, y, 9), 5)]);
  const art = draw(T, seed, (c, x, y) => grassCell(c, x, y));
  if (kind === "flowers") {
    flowers(art, { T, seed, k: T / 32 });
  }
  return art;
}
export function tileRgba(art: TileArt): Uint8Array {
  const out = new Uint8Array(art.size * art.size * 4);
  for (let i = 0; i < art.size * art.size; i++) out.set([...stepOf(at(art.mat, i), at(art.step, i)), 255], i * 4);
  return out;
}
export function paintRamps(): Record<keyof typeof PAINT_SOURCE, readonly string[]> {
  const out = {} as Record<keyof typeof PAINT_SOURCE, readonly string[]>;
  for (const key of Object.keys(PAINT_SOURCE) as (keyof typeof PAINT_SOURCE)[]) {
    const hexes = PALETTE.ramps[PAINT_SOURCE[key]];
    if (hexes === undefined || hexes.length < 2 || hexes.length > 8) {
      throw new Error("art-bake: paint ramp is not 2-8 steps");
    }
    out[key] = hexes;
  }
  return out;
}
```

### `tests/tools/art1e-ground.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { BIT, BLOB47, blobMask, edgeTile, paintRamps, plainTile, tileRgba, type TileArt } from "../../tools/art-bake/ground.ts";
import { at } from "../../tools/art-bake/blocks.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { FLOWER, FLOWER_LEG } from "../../tools/art-bake/stamps-flower.ts";

// From the kit's ref/ref-art1e.py: the b-r2 ground terms as seamless square tiles, RGBA bytes hashed with sha256.
const PINS = {
  32: { grass: "6bb439aef6aa11248cbf25e74b0a2a2207ad25032802400816007aee46a18767", flowers: "82918c52c994753b577728a0f78a2e77b7412798a2fe8fdb98ddce569ae7327c", path: "f90dbbd2543c909ccdfafe23d27d9631f139ec2e4a406854217c0d303f268dc0", pond0: "ff129ecdcea419496d9e4e49c59ac1b46414203ef1bb93e98014f96119595715", pond1: "3802e10065163f6b4c9257c85d413153da0a955f11ff96b7c9f2edd991c460e4", bank: "49617df6485fde9164bcccbb8de8ed6c56a8d03e9499fe43e1b9a1f7b29bdcc2", path47: "ce3239db6bc33114095df8cfa75776bbfdd7aef2aa10f206a6cb46acda8a41ae", pond47f0: "2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", pond47f1: "b9568d60e43112dc4c4e610a6bbd1587437df88702a4faf0e3c043e5b05ca36f", seed1: "406e8e314211891163d93cdc69732120bcd9a6b16629586e03a69a63e18a42bf" },
  48: { grass: "4342b983f2dc14f3a92def0789a1f986acace120421045592126fa77fcd99b8e", flowers: "8fb00331839342ea85c839955f9ae32ca62cd6627269316bf0d3aaf94f490842", path: "e7e0a3ed1bad1c3e4817dcb19a46eadb0ca96e73d9bdb403eda094340bf41549", pond0: "6d38c5cd1fbacec3f3ec2e210e53297228c559422d73e10a5f70ce926e7bce61", pond1: "d92f1f7b0bdc66d2749fe30f9a5af2180d8be0d356b39aa682761484cd360959", bank: "fb86cfdc8f658e5f1c10e0384c446b5ffc305e52b2e6d16e0ab510594862ae92", path47: "8fb439f0ee1b200ac2d3c3c58eb1742dcde43745480fed83d5dc328b1746da0a", pond47f0: "2ac0aa09d858b0f005e8dba4db8150bde9b96530bd5f8e8d3ea35c4dfe095e93", pond47f1: "e2fe195402ab911e6341a1025e56b33e49daa2b0a61bf112d17f8096b0d2eff2", seed1: "89cf54be72b01bc8cda7a1ad3d5c18c106a6f0b67220e3708ec6246e0804771f" },
} as const;
const TILES = [32, 48] as const;
const sha = (arts: readonly TileArt[]): string => {
  const h = createHash("sha256");
  for (const art of arts) h.update(tileRgba(art));
  return h.digest("hex");
};
const text = (v: unknown): string => createHash("sha256").update(JSON.stringify(v)).digest("hex");

test("BLOB47 is the 47 blob masks in ascending order, corners only beside two set edges", () => {
  assert.equal(BLOB47.length, 47);
  assert.equal(text(BLOB47), "f872e2a871c4612fe08845a89d8564a47282bd2b235c86224ff277fef818b604");
  assert.deepEqual([...BLOB47].sort((a, b) => a - b), BLOB47);
  assert.equal(blobMask(BIT.NE | BIT.N), BIT.N);
  assert.equal(blobMask(255), 255);
});

test("the plain tiles match the ref at 32 and 48 px", () => {
  for (const tile of TILES) {
    const pin = PINS[tile];
    assert.equal(sha([plainTile("grass", tile)]), pin.grass, `grass ${tile}`);
    assert.equal(sha([plainTile("flowers", tile)]), pin.flowers, `flowers ${tile}`);
    assert.equal(sha([plainTile("path", tile)]), pin.path, `path ${tile}`);
    assert.equal(sha([plainTile("pond", tile, 0)]), pin.pond0, `pond frame 0 ${tile}`);
    assert.equal(sha([plainTile("pond", tile, 1)]), pin.pond1, `pond frame 1 ${tile}`);
    assert.equal(sha([plainTile("bank", tile)]), pin.bank, `bank ${tile}`);
  }
});

test("the path and pond edge sets (47 masks, both water frames) match the ref", () => {
  for (const tile of TILES) {
    assert.equal(sha(BLOB47.map((mask) => edgeTile("path", mask, tile))), PINS[tile].path47, `path ${tile}`);
    assert.equal(sha(BLOB47.map((mask) => edgeTile("pond", mask, tile, 0))), PINS[tile].pond47f0, `pond f0 ${tile}`);
    assert.equal(sha(BLOB47.map((mask) => edgeTile("pond", mask, tile, 1))), PINS[tile].pond47f1, `pond f1 ${tile}`);
  }
});

test("a seed gives a different grass tile, pinned", () => {
  for (const tile of TILES) {
    assert.equal(sha([plainTile("grass", tile, 0, 1)]), PINS[tile].seed1);
    assert.notEqual(PINS[tile].seed1, PINS[tile].grass);
  }
});

test("the b-r2 flower specks split pink, white and purple at 0.4 and 0.7, counted over 64 seeds of the 32 px grass", () => {
  const mats = Array.from({ length: 64 }, (_v, seed) => plainTile("grass", 32, 0, seed).mat).flat();
  const count = (name: string): number => mats.filter((m) => m === name).length;
  assert.deepEqual([count("petal_pink"), count("fl_white"), count("petal_purple")], [59, 63, 40]);
});

test("mask 255 is all path or water; mask 0 keeps a grass rim round a dirt or water middle", () => {
  for (const tile of TILES) {
    const mid = (tile / 2) * tile + tile / 2;
    assert.ok(plainTile("path", tile).mat.every((m) => m === "dirt"));
    assert.ok(plainTile("pond", tile).mat.every((m) => m === "water"));
    const path = edgeTile("path", 0, tile);
    const pond = edgeTile("pond", 0, tile);
    assert.equal(path.mat[mid], "dirt");
    assert.equal(pond.mat[mid], "water");
    assert.ok(pond.mat.includes("bank"));
    for (const art of [path, pond]) {
      assert.ok(!["dirt", "water", "bank"].includes(at(art.mat, 0)));
    }
  }
});

test("edge tiles refuse a mask that is not in BLOB47, and the water frames differ", () => {
  assert.throws(() => edgeTile("path", BIT.NE, 32), /not a BLOB47 mask/);
  assert.notEqual(sha([plainTile("pond", 48, 0)]), sha([plainTile("pond", 48, 1)]));
});

test("the paint ramps are the palette ramps, rock reads stone and bloom reads petal_pink", () => {
  const ramps = paintRamps();
  assert.deepEqual(Object.keys(ramps), ["grass", "dirt", "stone", "rock", "water", "bloom"]);
  assert.deepEqual(ramps.rock, PALETTE.ramps["stone"]);
  assert.deepEqual(ramps.bloom, PALETTE.ramps["petal_pink"]);
  assert.deepEqual(ramps.grass, PALETTE.ramps["grass"]);
});

test("FLOWER is the frozen b-r3 grid and every mark has a legend colour", () => {
  assert.equal(text({ 32: FLOWER[32], 48: FLOWER[48] }), "1203ba58c483ca2c73de8834b08e0b4e0dc43040e28e58778b60a9f6ed10245d");
  const marks = new Set([...FLOWER[32], ...FLOWER[48]].flat().join("").replaceAll(".", ""));
  assert.deepEqual([...marks].filter((ch) => FLOWER_LEG[ch] === undefined), []);
  assert.deepEqual(FLOWER_LEG["y"], ["glow", 1]);
});
```
