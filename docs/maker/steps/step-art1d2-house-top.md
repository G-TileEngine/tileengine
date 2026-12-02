# step-art1d2-house-top: the house's flame-tip finials and eave kicks, the r6b chimney, and the three houses in RECIPES (maker overhaul plan ART1d, part 2 of 3)

Step id: step-art1d2-house-top          Revision: r1 (EA kit, 2026-11-29; re-trialled on main b1251b4a, 2026-12-02)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main at **`b1251b4a838fcd7edf4f9d612fd9ccf05d73bcc2`** (tree `fd6c6c053ffa6d05ae9203504b11af105e02743d`): ART1d1's merge `5397d94ae01ae128c92c44d26525210dac5f086e` (PR #125) plus the docs-only QA review `docs/qa/step-art1d1-review.md`. Everything ART1d1 adds is in the base and untouched here, except where Files lists it. EA re-trialled this kit on that base (tree below). ART1d1's merged `recipes/house.ts`, `sprite.ts` and `stamps-house.ts` differ in layout from EA's ART1d1 trial (QA accepted: pixels match across 360 canvases); this step imports only `bodyCanvas`, `CX`, `RX0`, `RX1`, `RY0`, `RY1`, `SHADOW` and `Roof` from `house.ts`, `place` (same signature) from `sprite.ts` and the `Pair` type from `stamps-house.ts`, all present with the same names and types, and no before-text, test or plant of this step reads those three files' text, so nothing here moved.
Branch: step/step-art1d2-house-top-r1-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art1d2-house-top-r1-chatA` (that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions). The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art1d2-house-top/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` (on the base, plan r9a, sha256 `a688e5ef…f29b`): **L78** (the ART1d row: three parts, as this kit), **L88** (order: F2b → ART1c → ART1d → ART1e → ART2), **L153–L157** (the recipe port; pin every sprite's pixel sha256 to the Python bake's). L77 (the ART1c row) no longer lists flowers; they are ART1e's.
- `docs/qa/step-art1c-kit-review.md` (sha256 `e01e52cd…9436`): the stamp grids **count** toward the 400 (hand-authored, not generated); must-fix: no new `??` in tools/art-bake.
- `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md` (sha256 `6d68d7ca…ddf6`, DSK 2026-11-28 18:22): **S1** manifest `shadow` entries are base px from the foot, x right, **y down**, numbers exactly as the Python returns them, no negation.
- `docs/maker/art-style.md` r3 (sha256 `8f62dd28…fb94`): L26 (hand-authored stamps, placed, seeded and recoloured from the ramps), L43 (recipes return a sprite, its foot and its shadow shapes), L50 (`b-r3/stamps.py`).
- `handoff/dsk-rulings/2026-11-28-art1-palette.md` and its addendum: P1 (1–9 steps per ramp, strictly rising luma; `tools/art-bake/palette.json` is the single source of truth, and already holds every ramp the houses and units use), P3 (row shape `name, tile, file, w, h, foot, k, shadow, sha256`; no shadow PNGs; the engine composites by multiply), as amended above.
- The ART1a, ART1b1, ART1b2, ART1c1 and ART1c2 guides (on main): all their rulings stand.
- Format: none read or written. No `map.tile` or tile-size change. Nothing in `src/core` or `src/sim`.
- This step's kit: `handoff/steps/tests/step-art1d2-house-top/` (16 files plus `SHA256SUMS`, sha256 `e07518cf678d842c48594735ee33714fe2cfa1584dab2a9b94c7bf5f9a009a93`). The earlier ART1 kits stay on main.
Read first: the ART1d1 guide; `handoff/steps/tests/step-art1a-bake-core/ref/styles-code/b-r3b/style_b3b.py` (`house3b`, L79) and `b-r3b/stamps2.py` (`FINIAL` L221, `EAVE_KICK` L237); `b-r6b/style_b6b.py` (`chimney_grid` L26, `house6` L51).

Kit: r1, 2026-11-29, re-trialled 2026-12-02. Trial commit `7083694a8e2518b8247dc0ca56d0b78919afb15b` on `b1251b4a` (tree `7f07e73fe021c29100a00c0f8fb50591f524e8f9`). Checked on a fresh GitHub clone at `b1251b4a`: the trial patch applies with `git am` and gives that tree. Green **1227 pass, 0 fail** (the base is 1225/0), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053). Plants **30/30** caught; ART1d1's 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25 still caught. Counted **196** lines, stamp grids included (limit 200). The `git am` commit differs from the trial commit by committer date only; the tree is identical. Against the earlier trial on EA's ART1d1 trial (tree `743ec93d`) only the three ART1d1 files that drifted differ; this step's own files, tests and patch hunks are byte-identical.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After ART1d2, `node tools/art-bake/bake.ts` also bakes the finished B r6b houses — the ART1d1 body plus the flame-tip ridge finials, the upturned eave kicks and the stone chimney with its roof shadow — as `house-red`, `house-slate` and `house-wood` at 32 and 48 px, pixel for pixel the same as the Python, with their `k` and contact-shadow polygon. The houses join RECIPES after the fence, so the manifest hash moves to its new values. Nothing changes in the app.

## Where step-art1d2-house-top sits (placement card)
1. No screen: a bake tool only. Lives at: nothing in the app · tap path: none.
2. Changes or replaces: `tools/art-bake/` only (2 new files, 1 changed), plus the lines of three earlier tests that pin RECIPES's keys and the manifest (ruled below).
3. Seen at once: nothing.
4. Data path: written by `node tools/art-bake/bake.ts` to `tools/art-bake/out/` (gitignored) · read by Test/play: nothing · demo data: unchanged · pictures: two art scripts added, no PNG committed.
5. Usable on landing: no screen.
6. Proof: the shipped test's pins against `ref/ref-art1d2.py`.

## Rulings
1. **All earlier rulings stand, ART1d1's included** (zero tolerance; `roundEven`; no `Math.random`, `Date`, `performance`, `getRandomValues`; no new `??`; every index read through `at()`). ART1d2 imports ART1d1's names exactly as listed in its Interfaces.
2. **Finials and kicks** (`recipes/house-top.ts`, from `house3b`): the finial `FINIAL[tile]` (stamps2.py L221) at `xb ∈ {RX0 + 3 (not flipped), RX1 − 3 (flipped)}`: x = `roundEven(xb·k − width/2)`, y = `roundEven(RY0·k) − height + 1`, material the roof. The eave kick `EAVE_KICK[tile]` (stamps2.py L237): left at x = `roundEven(RX0·k) − 2`, right (flipped, shift −1) at x = `roundEven(RX1·k) − width + 2`, both at y = `roundEven(RY1·k) − height + 1`. The grids go in `stamps-top.ts` (new) **byte for byte**; their JSON has sha256 `eee1c0bb29c79090537dc837efbf55d32ed3f9106a2b23e30d06ef2ee92c977c`.
3. **The chimney** (from `house6` and `chimney_grid`): `chimneyGrid(tile)` builds the stone stack's step grid (T = 48: width 12, cap 8 rows with a 2-px rim, one lip row, 11 body rows; T = 32: width 8, cap 6 with a 1-px rim, lip, 6 body rows; the exact steps are `style_b6b.py` L26–L49, pinned by the JSON sha256 `44f2d9ec042a43f6e163f72d568c46711bd90081a662f6c80773f4f1737c6377` of `{32: {rows, above}, 48: {rows, above}}`). It is stamped with material `chimney` (step = the grid value, `sh = step / 7`, `nolin` cleared) at x0 = `roundEven((CX + 15.5)·k − W/2)`, y0 = `roundEven(RY0·k) − 1 − above − (T = 48 ? 2 : 1)`, clipped to the canvas. Then, where the pixel is still roof: the columns x0 − 1 and x0 + W beside the stack become chimney step 0; the roof shadow to its right (rows j = 2 … H + sw − 1, columns x0 + W + 1 … x0 + W + sw + ⌊(j − 2)/4⌋ inclusive, with sw = 3 at 48 px and 2 at 32) and the row below (y0 + H, columns x0 − 1 … x0 + W) have their step lowered by 2 (floor 0), the step being `roundEven(float32(sh·(n − 1)))` when the pixel has none yet.
4. **RECIPES and the manifest hash (by ruling).** `bake.ts` gains `HOUSES = { "house-red": red roof seed 1, "house-slate": slate seed 2, "house-wood": wood seed 3 }` and RECIPES becomes `{ ...CORE, ...HOUSES }` where `const CORE = { ...PROPS, ...NATURE };` stays as ART1c1 wrote it (**the ART1c1 and ART1c2 plant scripts' anchors `{ ...PROPS, ...NATURE }` and `{ oak, bush, fence }` must each still appear exactly once**). Order: crate, barrel, rock, lantern, oak, bush, fence, house-red, house-slate, house-wood. The manifest hash becomes: `[32]` → `46d597bfa28e66f3f47d265fd9e03da0c9d021393f356db8d519866890beea9c`; `[32, 48]` → `6e881216eec83a2be8ed2a3863f7ae4dddbc779c7dfc41bf5eab731277753599`. The houses' manifest rows carry `k` 1 and 1.5 and the shadow `[["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]` (base px from the foot, x right, y down, DSK S1).
5. **Existing tests changed by ruling**: ART1b2's test (RECIPES keys, the 32+48 row list, both hashes; 4 lines), ART1c1's test (its RECIPES keys line) and ART1c2's test (its RECIPES keys line). Nothing else in them changes.
6. **Python reference** (optional; the pins are literals): `PYTHONDONTWRITEBYTECODE=1 python3 handoff/steps/tests/step-art1d2-house-top/ref/ref-art1d2.py [png-dir]` from the repo root prints `ref/expected/ref-art1d2.json` byte for byte (it also bakes the seven earlier recipes for the manifest hash).
7. **The kit's bytes are not counted**: `handoff/steps/tests/step-art1d2-house-top/` is pushed by CoS. Copy only the shipped test, verbatim; it counts.

## Files to create or change
- create `tools/art-bake/stamps-top.ts` (FINIAL, EAVE_KICK; Ruling 2)
- create `tools/art-bake/recipes/house-top.ts` (`house`, `chimneyGrid`; Rulings 2 and 3)
- change `tools/art-bake/bake.ts` (Ruling 4)
- change `tests/tools/art1b2-barrel-shadows.test.ts` (4 lines), `tests/tools/art1c1-stamps-bush.test.ts` (1 line) and `tests/tools/art1c2-oak-fence.test.ts` (1 line) (Ruling 5)
- create `tests/tools/art1d2-house-top.test.ts` (the kit's file verbatim)
(Nothing else. An extra file must be named and justified in the Decisions note, or it is a REJECT.)

Size: the trial changes **196** lines (+189/−7) in 7 files against its base, counted with `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json'`. **The stamp grid lines count** (QA ruling, `docs/qa/step-art1c-kit-review.md`): they are in the table.

| File | + | − | Trial / cap |
|---|---|---|---|
| `tools/art-bake/stamps-top.ts` | 33 | 0 | 33 / 33 |
| `tools/art-bake/recipes/house-top.ts` | 104 | 0 | 104 / 108 |
| `tools/art-bake/bake.ts` | 4 | 1 | 5 / 5 |
| `tests/tools/art1b2-barrel-shadows.test.ts` | 4 | 4 | 8 / 8 |
| `tests/tools/art1c1-stamps-bush.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/art1c2-oak-fence.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/art1d2-house-top.test.ts` | 42 | 0 | 42 / 42 |
| **Total** | 189 | 7 | **196 / 200** (ART1d2's limit is the caps' sum) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap. `stamps-top.ts`'s cap is exact: its grid rows are the Python's rows, one per line.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/stamps-top.ts
export const FINIAL: Pair; export const EAVE_KICK: Pair;       // Pair from stamps-house.ts
// tools/art-bake/recipes/house-top.ts
export function chimneyGrid(tile: Tile): { readonly rows: readonly (readonly number[])[]; readonly above: number };
export function house(tile: Tile, roof: Roof, seed: number): Made;
// tools/art-bake/bake.ts (private)
const HOUSES = { "house-red": …, "house-slate": …, "house-wood": … };
const CORE = { ...PROPS, ...NATURE };
```
Bodies are yours inside the caps if the pins and plants hold. **ART1d3 relies on** `HOUSES`/`CORE` as written (it appends `UNITS`) and on `tests/tools/art1d2-house-top.test.ts`'s RECIPES keys line (it edits that one line).

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
Before text from `git diff` against the base:
`tests/tools/art1b2-barrel-shadows.test.ts`:
  - L16: ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);`` → ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);``
  - L40: ``    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48"]);`` → ``    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48", "house-red-32", "house-red-48", "house-slate-32", "house-slate-48", "house-wood-32", "house-wood-48"]);``
  - L42: ``    assert.equal(man.hash, "9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5");`` → ``    assert.equal(man.hash, "6e881216eec83a2be8ed2a3863f7ae4dddbc779c7dfc41bf5eab731277753599");``
  - L44: ``    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "5836215ff7f2644783ab5dbdf0b3b42d215ffbd823beb71bfdec9d41b77c81ab");`` → ``    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "46d597bfa28e66f3f47d265fd9e03da0c9d021393f356db8d519866890beea9c");``
`tests/tools/art1c1-stamps-bush.test.ts`:
  - L18: ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);`` → ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);``
`tests/tools/art1c2-oak-fence.test.ts`:
  - L20: ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);`` → ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);``

## Tests that prove it is done
Copy `handoff/steps/tests/step-art1d2-house-top/tests/tools/art1d2-house-top.test.ts` to `tests/tools/art1d2-house-top.test.ts` **verbatim** (sha256 `6d9222e970ad8bb589047b9822e0b5fa758b39905c3b966754cbfaab9870f125`, 42 lines). 2 tests:
- "ART1d2 port check: the red, slate and wood houses bake pixel for pixel the same as the B r6b Python at 32 and 48 px, after the fence in RECIPES, and another seed changes them"
- "ART1d2 stamps and chimney: the finial and eave-kick grids and the chimney's step grid at both sizes are byte for byte the Python's"
Floor: **1225 + 2 = 1227**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py` (sha256 `0e93cc4d5296b5bbca17eba02b7830349a5c2e10c91a7abeda469d7f3efafd9b`, 53 lines), run from the repo root on a clean ART1d2 tree: **30/30 caught**. They are: T1 the left finial one pixel in; T2 the right finial not flipped; T3 the finials one pixel low; T4 the left eave kick one pixel out; T5 the right eave kick one pixel in; T6 the right eave kick not a step darker; T7 the chimney body narrower at 48 px; T8 the chimney cap shorter at 32 px; T9 the chimney rim thinner at 48 px; T10 the chimney body shorter; T11 the chimney's mortar joints moved; T12 the chimney's brick offset changed; T13 the chimney one pixel left; T14 the chimney one pixel low at 48 px; T15 the chimney drawn with an outline; T16 the roof shadow beside the chimney lighter; T17 the roof shadow narrower at 48 px; T18 the roof shadow widens faster; T19 the chimney's side edges not darkened; T20 the shadow below the chimney dropped; T21 the shadow below the chimney one pixel short; T22 the slate house baked with the wood roof; T23 the wood house's seed changed; T24 the red house's seed changed; T25 the houses baked before the nature recipes; T26 one finial grid pixel changed; T27 one eave-kick grid pixel changed; T28 the finial read with a ?? default; T29 the chimney width read with a ?? default; T30 a chimney step read with a ?? default. Three of them (the law-12 `??` plants) are caught by ART1c1's `??` fence test, which the script runs for those plants. On this tree ART1d1's `plants-art1d1.py` must still catch 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.

## Plant anchors (quoted exactly; each appears exactly once in its file)
- `tools/art-bake/recipes/house-top.ts`: ``[RX0 + 3, false]`` · ``[RX1 - 3, true]`` · ``roundEven(RY0 * k) - tip.length + 1`` · ``place(c, roundEven(RX0 * k) - 2,`` · ``at(kick, 0).length + 2`` · ``null, true, -1);`` · ``const w = wide ? 12 : 8;`` · ``const cap = wide ? 8 : 6;`` · ``const rim = wide ? 2 : 1;`` · ``const body = wide ? 11 : 6;`` · ``const joint = j % 3 === 2;`` · ``(x + 3 * (Math.floor(j / 3) % 2)) % 6 === 5`` · ``(CX + 15.5) * c.k`` · ``(tile === 48 ? 2 : 1)`` · ``      c.nolin[p] = false;`` · ``c.step[i] = Math.max(st - 2, 0);`` · ``const sw = tile === 48 ? 3 : 2;`` · ``Math.floor((j - 2) / 4)`` · the whole line ``        c.step[(y0 + j) * c.w + x] = 0;`` · ``for (let x = x0 - 1; x < x0 + w + 1; x++) {`` · ``x < x0 + w + 1; x++) {`` · ``at(tip, 0).length / 2`` · ``const w = at(rows, 0).length;`` · ``const st = at(at(rows, j), i);``
- `tools/art-bake/bake.ts`: ``"house-slate": (tile: Tile) => house(tile, "roof_slate", 2)`` · ``"roof_wood", 3)`` · ``"roof_red", 1)`` · ``...CORE, ...HOUSES``
- `tools/art-bake/stamps-top.ts`: the whole line ``.54`` · the whole line ``4432.``

## Example
`node tools/art-bake/bake.ts /tmp/b 32 48` prints twenty lines in the order crate, barrel, rock, lantern, oak, bush, fence, house-red, house-slate, house-wood (each 32 then 48), the new ones as `house-red-32.png 80x66 foot 40,58 08a7b9f6…`, `house-red-48.png 120x99 foot 60,87 9a3a094b…`, `house-slate-32.png 80x66 foot 40,58 7c627060…`, `house-slate-48.png 120x99 foot 60,87 345030de…`, `house-wood-32.png 80x66 foot 40,58 9b6f8c9b…` and `house-wood-48.png 120x99 foot 60,87 03057965…`. `/tmp/b/manifest.json` has `"hash": "6e881216eec83a2be8ed2a3863f7ae4dddbc779c7dfc41bf5eab731277753599"`; a house row has `"k": 1` (32) or `1.5` (48). The house is the ART1d1 cottage with a stone chimney stack on the right of the roof (cap seen from above, a roof shadow beside it), a flame-tip finial at each end of the ridge and upturned eave corners.

## Decisions note: what to name
- Any helper you add (inside the caps); how you produced the FINIAL and EAVE_KICK rows (by hand or a throw-away script; the grid sha256 must hold) and how you wrote the chimney (an algorithm like the Python's, as the trial does, or a frozen grid; the JSON sha256 must hold).
- Constants (law 12): the chimney's offsets (15.5, 2 or 1, the shadow widths 3 and 2, `/ 4`), the finial and kick offsets, and the shadow polygon are the Python's.
- That the houses' k is `tile / 32` (no scale), and that `house` builds ART1d1's `bodyCanvas` and draws on it.
- That nothing reads `ref/` at test time.

## Do not touch
- Everything in ART1d1's Do not touch list, plus all of ART1d1's code (`recipes/house.ts`, `stamps-house.ts`, `place`, `G`): import it, do not edit it.
- `src/**`, any smoke, any test outside Files, any kit folder, painter-proto and ui-shell. No dependency, committed PNG or file under `handoff/`.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1227** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- [ ] The shipped test is byte-identical to its listed sha256; all the plant scripts in "How a planted bug is caught" catch every plant.
- [ ] `node tools/art-bake/bake.ts /tmp/b 32 48` prints the lines and the hash in Example; `cd handoff/steps/tests/step-art1d2-house-top/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the 7 files in Files (plus `handback/**`).
- [ ] Each file within its cap; at most **200** counted lines, grids included (trial 196).
- [ ] `grep -rn '??' tools/art-bake` shows only the 8 allowed lines (Ruling on law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script), § Port check (the new lines and the hash), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- The boy, farmer and knight: **ART1d3**. FLOWER stamps and the ground recipe: **ART1e**.
- **ART2 carry:** drawing shadows from project data needs a format ruling and a CN first (DSK P3).
- The four smokes' trailing spaces and the maker UI carries: **still open**, as in ART1b2.

## Out of scope
- Any screen, project, format, play or maker change. Any new art.

## Open questions
1. (EA choice) The recipe names `house-red`, `house-slate`, `house-wood` (the Python's roof names); RECIPES bakes the default seeds 1, 2, 3; other seeds are pinned through direct `house(tile, roof, 9)` calls.
2. (EA choice) The chimney is generated by an algorithm (as the Python does) and pinned by its JSON sha256, not frozen as 40 grid rows; frozen rows would not fit the cap.
