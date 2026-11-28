# step-art1c2-oak-fence: the B r3 leaf and tuft grids, the area fill, and the oak and fence recipes (maker overhaul plan ART1c, part 2 of 2)

Step id: step-art1c2-oak-fence          Revision: r2 (EA kit re-trial on c8911db4, 2026-11-28)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main `c8911db47178a1c01a0ab8952d8dd19ee255f7f5` (tree `709eb5403f5b61f15cc0380c3524d8c76872e543`): the ART1c1 merge `a47dcb181a39a592d876a51fc317b8618d3cfaa1` (PR #123, `step-art1c1-stamps-bush`, tree `e525fe1e2febe3f32c20f3a9f00735493c6e5acf`) plus QA's docs-only ART1c1 review (`docs/qa/step-art1c1-review.md`; `git diff --stat a47dcb18 c8911db4` shows that one file). The trial is built on `c8911db4` as it is, with ChatA's own tools layout (e.g. `at()` after `band` in `blocks.ts`, index loops in `stamp`, `arange` without `Math.max`), not on EA's ART1c1 trial. QA voided the earlier basis (ART1c1 trial `d99f46d9`, tree `b510333b`, with trial `957d3a43`/`8d8335ef`); this kit replaces that r1 kit. Every before-text below comes from `git diff` against `c8911db4`.
Branch: step/step-art1c2-oak-fence-r1-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art1c2-oak-fence-r1-chatA` (that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions). The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art1c2-oak-fence/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` (on the base, sha256 `6adc1793…4f08`): **L77** (the ART1c row; CoS is moving "flowers" to ART1e), **L87** (order: F2b → ART1c → ART1d → ART1e → ART2), **L89** (art port steps), **L152–L156** (the recipe port; pin every sprite's pixel sha256 to the Python bake's).
- `docs/qa/step-art1c-kit-review.md` (sha256 `e01e52cd…9436`): verdict SPLIT; the stamp grids **count** toward the 400 (hand-authored, not generated); must-fix: no new `??` in tools/art-bake.
- `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md` (sha256 `6d68d7ca…ddf6`, DSK 2026-11-28 18:22): **S1** manifest `shadow` entries are base px from the foot, x right, **y down**, numbers exactly as the Python returns them, no negation. It amends DSK P3 of `handoff/dsk-rulings/2026-11-28-art1-palette.md` and ART1b2 Ruling 3.
- `docs/maker/art-style.md` r3 (sha256 `8f62dd28…fb94`): L26 (hand-authored stamps, placed, seeded and recoloured from the ramps), L30 (trees as lit leaf clumps), L43 (recipes return a sprite, its foot and its shadow shapes), L50 (`b-r3/stamps.py`).
- `handoff/dsk-rulings/2026-11-28-art1-palette.md` and its addendum: P1 (1–9 steps per ramp, strictly rising Rec.709 luma, no repeat, no #000000 or #ffffff; `tools/art-bake/palette.json` is the single source of truth), P3 (row shape `name, tile, file, w, h, foot, k, shadow, sha256`; no shadow PNGs; the engine composites by multiply; the manifest hash is a pixel fingerprint), as amended above.
- `docs/maker/steps/step-art1c1-stamps-bush.md` r1 (on main with the ART1c1 merge) and the ART1a, ART1b1 and ART1b2 guides: all their rulings stand (shadow axis as relabelled by DSK S1).
- This step's kit: `handoff/steps/tests/step-art1c2-oak-fence/` (12 files plus `SHA256SUMS`, sha256 `8ee4a4971d16c896dac41e8b450f28fa62e299451a0c2c975bc9d267ce1ee0df`). ART1c1's kit stays on main.
- Format: none read or written. No `map.tile` or tile-size change. Nothing in `src/core` or `src/sim`.
Read first: the ART1c1 guide; the ART1a kit's `ref/styles-code/b-r3/stamps.py` (the LEAF and TUFT grids, L10–L101), `b-r5/style_b5.py` (`tree5`) and `recipes.py` (`fence`).

Kit: r2, 2026-11-28. Trial commit `2a6163349f7eba5d64884bf9b5b5213c16f62b50` on `c8911db4` (tree `8eca5603f319460b5c3593e6f539425b634b4eeb`). Checked on a fresh GitHub clone: the trial patch applies with `git am` and gives that tree. Green **1223 pass, 0 fail**, lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053). Plants **24/24** caught; ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25 still caught. The oak and fence are pixel-identical to the kit's Python reference at 32 and 48 px (and two seeded oaks), and the manifest's shadows, scales and both hashes equal `ref/expected/ref-art1c2.json`. Counted **242** lines, stamp grids included (limit 252).

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After ART1c2, `node tools/art-bake/bake.ts` also bakes the B r6b oak tree and four-tile fence at 32 and 48 px, pixel for pixel the same as the Python. The oak's crown is the hand-authored B r3 leaf clumps and rim tufts, placed by ART1c1's seeded generator and stamp writer. With all three nature recipes in, the manifest hash lands on its final ART1c values. Nothing changes in the app.

## Where step-art1c2-oak-fence sits (placement card)
1. No screen: a bake tool only. Lives at: nothing in the app · tap path: none.
2. Changes or replaces: `tools/art-bake/` only (2 new files, 4 changed), plus 4 lines of ART1b2's test and 1 line of ART1c1's (ruled below).
3. Seen at once: nothing.
4. Data path: written by `node tools/art-bake/bake.ts` to `tools/art-bake/out/` (gitignored) · read by Test/play: nothing · demo data: unchanged · pictures: two art scripts added and the stamp-data file completed, no PNG committed.
5. Usable on landing: no screen.
6. Proof: the shipped test's pins against `ref/ref-art1c2.py`.

## Rulings
1. **ART1a's, ART1b1's, ART1b2's and ART1c1's rulings stand.** Port tolerance: **zero**. Python's `round()` is `roundEven`. No `Math.random`, `Date`, `performance` or `getRandomValues` in `tools/art-bake/`.
2. **The stamps, completed** (`stamps.ts`): the LEAF (4 per tier) and TUFT (3 per tier) grids of `b-r3/stamps.py` L10–L101 (with the TUFT comment line) go in **byte for byte**, between the header and BUSH, one Python row per line (`stamps.ts` L11–L102 of 125). The JSON of `{LEAF, TUFT, BUSH}` per tier has sha256 `9489190d…ead5` (the full grid pin moves here, QA). FLOWER stays out (ART1e).
3. **Helpers**: `linspace` in `blocks.ts` (numpy: `i·step + start`, last element = `stop`); `area()` in `sprite.ts` fills every pixel whose base-px centre is inside a shape (the oak's lobed crown), with the shade function given base x, y.
4. **The recipes**, each a line-for-line port returning `Made` with its `k` and the Python's shadow list unchanged:
   - `oak(tile, seed = 1, sc = 1.0)` in `recipes/oak.ts`: `b-r5/style_b5.py` `tree5` (`SCALE` 1.08, the Python's tree scale): bark trunk and root flares, a lobed crown (`1 + 0.07·cos(5θ + seed) + 0.03·cos(9θ + 2·seed)`), leaf clumps on a jittered grid (gap 6.2 at 32, 5.6 at 48, ×sc) sorted back to front, then nine rim tufts on `linspace(1.06π, 1.94π, 9)`, bottom-anchored. Draw order from one `defaultRng(seed)`: two `random()` per grid cell, then per clump `integers(4)` then `random()` (flip), then per tuft `integers(3)` then `random()`. Shadow `[["e", 11·sc, −3.5·sc, 16.5·sc, 8·sc]]`.
   - `fence(tile, n = 4)` in `recipes/fence.ts`: `recipes.py` `fence`. The Python chain has no fence scale, so **`SCALE` 1.0 is the EA's identity value** (no Python counterpart), giving `k = tile/32`. Two rails at y 4.5 and 9.0, posts every 18 base px with a cap at shade 0.92, grain `0.07·(vnoise(x·0.5, y·3, 1, 9) − 0.5)`. Shadow `[["p", [[0, 0], [L, 0], [L + 4, 3], [4, 3]]]]` with `L = 32n − 4`.
   Pins (sha256 of the RGBA bytes): oak 32 50×69 foot 25,66 `845fe974…1aa8`; oak 48 75×104 foot 38,99 `700e66b0…ea88`; fence 32 128×18 foot 2,15 `7bf1d595…4d41`; fence 48 192×27 foot 3,23 `91f33f3c…9fcb`. Variants `oak(t, 400)` and `oak(t, 417, 0.92)` at both tiles (the shipped test has the full values).
5. **RECIPES and the manifest hash (by ruling).** `NATURE` becomes `{ oak, bush, fence }` (that order). The manifest hash becomes: `[32]` → `5836215ff7f2644783ab5dbdf0b3b42d215ffbd823beb71bfdec9d41b77c81ab`; `[32, 48]` → `9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5` (the same values as the unsplit ART1c r1 trial: the recipes are unchanged, and the Python reference gives them too).
6. **Shadows are y-down** (DSK `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md` S1): base px from the foot, x right, y down, as the Python returns them; no negation. The shipped test's name says so.
7. **Law 12: no new `??`.** Every index read that can't miss (the leaf and tuft picks and the tuft width) goes through `at()` from `blocks.ts`. ART1c1's `??` fence (the last test in `tests/tools/art1c1-stamps-bush.test.ts`) must stay green with the same 8 allowed lines.
8. **Existing tests changed by ruling**: ART1b2's test (RECIPES keys, the 32+48 row list, both hashes; 4 lines) and ART1c1's test (its RECIPES keys line). Nothing else in them changes.
9. **Python reference** (optional; the pins are literals): `PYTHONDONTWRITEBYTECODE=1 python3 handoff/steps/tests/step-art1c2-oak-fence/ref/ref-art1c2.py [png-dir]` from the repo root prints `ref/expected/ref-art1c2.json` byte for byte.
10. **The kit's bytes are not counted**: `handoff/steps/tests/step-art1c2-oak-fence/` is pushed by CoS. Copy only the shipped test, verbatim; it counts.

## Files to create or change
- change `tools/art-bake/stamps.ts` (LEAF and TUFT; Ruling 2)
- change `tools/art-bake/blocks.ts` (`linspace`) and `tools/art-bake/sprite.ts` (`area`) (Ruling 3)
- create `tools/art-bake/recipes/oak.ts`, `recipes/fence.ts` (Ruling 4)
- change `tools/art-bake/bake.ts` (Ruling 5)
- change `tests/tools/art1b2-barrel-shadows.test.ts` (4 lines) and `tests/tools/art1c1-stamps-bush.test.ts` (1 line) (Ruling 8)
- create `tests/tools/art1c2-oak-fence.test.ts` (the kit's file verbatim)
(Nothing else. An extra file must be named and justified in the Decisions note, or it is a REJECT.)

Size: the trial changes **242** lines (+236/−6) in 9 files against its base, counted with `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json'`. **The stamp grid lines count** (QA ruling, `docs/qa/step-art1c-kit-review.md`): they are in the table.

| File | + | − | Trial / cap |
|---|---|---|---|
| `tools/art-bake/stamps.ts` | 92 | 0 | 92 / 92 |
| `tools/art-bake/blocks.ts` | 4 | 0 | 4 / 5 |
| `tools/art-bake/sprite.ts` | 9 | 0 | 9 / 10 |
| `tools/art-bake/recipes/oak.ts` | 58 | 0 | 58 / 62 |
| `tools/art-bake/recipes/fence.ts` | 21 | 0 | 21 / 24 |
| `tools/art-bake/bake.ts` | 3 | 1 | 4 / 5 |
| `tests/tools/art1b2-barrel-shadows.test.ts` | 4 | 4 | 8 / 8 |
| `tests/tools/art1c1-stamps-bush.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/art1c2-oak-fence.test.ts` | 44 | 0 | 44 / 44 |
| **Total** | 236 | 6 | **242 / 252** (ART1c2's limit is the caps' sum) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap. `stamps.ts`'s cap is exact: its grid rows are the Python's rows, one per line.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/stamps.ts
export const LEAF: Stamps; export const TUFT: Stamps;
// tools/art-bake/blocks.ts
export function linspace(start: number, stop: number, num: number): number[];
// tools/art-bake/sprite.ts
export function area(c: Canvas, inside: (x: number, y: number) => boolean, mat: string, f: (x: number, y: number) => number): void;
// tools/art-bake/recipes/oak.ts, fence.ts
export function oak(tile: Tile, seed = 1, sc = 1.0): Made;
export function fence(tile: Tile, n = 4): Made;
// tools/art-bake/bake.ts (private)
const NATURE = { oak, bush, fence };
```
Bodies are yours inside the caps if the pins and plants hold.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
Before text from `git diff` against the base:
`tests/tools/art1b2-barrel-shadows.test.ts`:
  - L16: ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "bush"]);`` → ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);``
  - L40: ``    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "bush-32", "bush-48"]);`` → ``    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48"]);``
  - L42: ``    assert.equal(man.hash, "bbff43e28ecf0c2c7f625de8c08506275885cda9450647d1f56fb9afdeb098ed");`` → ``    assert.equal(man.hash, "9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5");``
  - L44: ``    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "d5c70018a8f726696aeb3efe4116055c7298e7cd28957b1edd44c33343d36abf");`` → ``    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "5836215ff7f2644783ab5dbdf0b3b42d215ffbd823beb71bfdec9d41b77c81ab");``
`tests/tools/art1c1-stamps-bush.test.ts`:
  - L18: ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "bush"]);`` → ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);``

## Tests that prove it is done
Copy `handoff/steps/tests/step-art1c2-oak-fence/tests/tools/art1c2-oak-fence.test.ts` to `tests/tools/art1c2-oak-fence.test.ts` **verbatim** (sha256 `0fc48fba1cb0e87910c8af5a822f2e06aa05c7c76140f30ae82c61b48c347478`, 44 lines). 3 tests:
- "ART1c2 port check: the oak and fence bake pixel for pixel the same as the B r6b Python at 32 and 48 px, around the bush in RECIPES"
- "ART1c2 stamps and crown: all the B r3 leaf, tuft and bush grids byte for byte, numpy's linspace, and the area fill by base-px centre"
- "ART1c2 contact shadows and scale: the oak's and fence's shapes in base px from the foot (x right, y down) and their k, as the Python returns them"
Floor: **1220 + 3 = 1223**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py` (sha256 `87fa3d87d14c9650ed80b0d9c65e123f3eedcdcb8b1d7964aecac9c70554f0a8`, 47 lines), run from the repo root on a clean ART1c2 tree: **24/24 caught**. They are: T1 the area fill ignores its outline; T2 the oak's scale changed; T3 the oak's lobes don't follow the seed; T4 the 48 px leaf spacing changed; T5 the leaf clusters not drawn back to front; T6 the leaf flip inverted; T7 the rim tufts drawn from leaf stamps; T8 the tufts sit one pixel high; T9 the oak shadow's y not scaled; T10 the trunk narrower; T11 the oak ignores its seed; T12 the lower rail moved; T13 the wood grain reseeded; T14 the post caps darker; T15 the fence shadow thinner; T16 the posts closer together; T17 the fence three tiles long; T18 one leaf stamp pixel changed; T19 numpy linspace's last element not stop; T20 the leaf clump read with a ?? default; T21 the tuft read with a ?? default; T22 the tuft width read with a ?? default; T23 the bush baked before the oak; T24 one tuft stamp pixel changed. Three of them (the law-12 `??` plants) are caught by ART1c1's `??` fence test, which the script runs for those plants. On this tree ART1c1's `plants-art1c1.py` must still catch 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.

## Plant anchors (quoted exactly; each appears exactly once in its file)
- `tools/art-bake/sprite.ts`: the whole line ``    if (!inside(x, y)) continue;``
- `tools/art-bake/blocks.ts`: ``(i === num - 1 ? stop : i * step + start)``
- `tools/art-bake/recipes/oak.ts`: ``const SCALE = 1.08;`` · ``Math.cos(ang * 5 + seed)`` · ``(tile === 32 ? 6.2 : 5.6)`` · the whole line ``  pts.sort((a, b) => a[1] - b[1]);`` · ``"leaf", rs.random() < 0.5, lightShift(x, y, rx, ry)`` · ``const tufts = TUFT[tile];`` · ``roundEven((cy + yy) * k) - t.length + 1`` · ``["e", 11 * sc, -3.5 * sc,`` · ``const tw = 2.7 * sc;`` · ``const rs = defaultRng(seed);`` · ``at(leaf, rs.integers(leaf.length))`` · ``at(tufts, rs.integers(tufts.length))`` · ``at(t, 0).length / 2``
- `tools/art-bake/recipes/fence.ts`: ``[4.5, 9.0]`` · ``vnoise(x * 0.5, y * 3, 1, 9)`` · ``"fence", 0.92);`` · ``[len + 4, 3]`` · ``Math.min(18,`` · ``n = 4``
- `tools/art-bake/bake.ts`: ``{ oak, bush, fence }``
- `tools/art-bake/stamps.ts`: ``..4433..`` · ``.4..4.``

## Example
`node tools/art-bake/bake.ts /tmp/b 32 48` prints fourteen lines in the order crate, barrel, rock, lantern, oak, bush, fence (each 32 then 48), the new ones as `oak-32.png 50x69 foot 25,66 845fe974…`, `oak-48.png 75x104 foot 38,99 700e66b0…`, `fence-32.png 128x18 foot 2,15 7bf1d595…` and `fence-48.png 192x27 foot 3,23 91f33f3c…`. `/tmp/b/manifest.json` has `"hash": "9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5"`; its oak 48 row has `"k": 1.62` and the shadow `["e", 11, -3.5, 16.5, 8]`. The oak is a round, lobed crown of lit leaf clumps with tufts on its rim over a short bark trunk; the fence two rails on seven posts, lit from the top-left.

## Decisions note: what to name
- Any helper you add (inside the caps); how you produced the LEAF and TUFT rows (by hand or a throw-away script; either way the full grid sha256 must hold).
- Constants (law 12): `SCALE` 1.08 (the Python's tree scale) and 1.0 (the fence: the EA's identity value, no Python counterpart); the shadow numbers are the Python's.
- That nothing reads `ref/` at test time.

## Do not touch
- Everything in ART1c1's Do not touch list, plus ART1c1's `rng.ts`, `recipes/bush.ts`, `stamp`/`stampAt`, `at` and the BUSH grids; the existing bodies in `blocks.ts` and `sprite.ts`.
- `src/**`, any smoke, any test outside Files, any kit folder, painter-proto and ui-shell. No dependency, committed PNG or file under `handoff/`.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1223** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- [ ] The shipped test is byte-identical to its listed sha256; all the plant scripts in "How a planted bug is caught" catch every plant.
- [ ] `node tools/art-bake/bake.ts /tmp/b 32 48` prints the lines and the hash in Example; `cd handoff/steps/tests/step-art1c2-oak-fence/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the 9 files in Files (plus `handback/**`).
- [ ] Each file within its cap; at most **252** counted lines, grids included (trial 242).
- [ ] `grep -rn '??' tools/art-bake` shows only the 8 allowed lines (Ruling on law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script), § Port check (the new lines and the hash), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- FLOWER stamps and the ground recipe: ART1e (EA ruling). `bloom` = `petal_pink` is ART1e's concern only. `b-r3b/stamps2.py` (shingles, ridges, sills, window boxes, knight parts), houses and units: ART1d.
- **ART2 carry:** drawing shadows from project data needs a format ruling and a CN first (DSK P3); the axis is settled (y-down, DSK S1).
- The four smokes' trailing spaces and the maker UI carries: **still open**, as in ART1b2.

## Out of scope
- Any screen, project, format, play or maker change. Any new art.

## Open questions
1. (EA choice) The recipe names `oak` and `fence` (art-style L43 says "tree"); RECIPES bakes the defaults only (oak seed 1 at sc 1.0, fence n 4); the seeded oaks are pinned through direct calls.
