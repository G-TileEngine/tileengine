# step-art1d3-units: the knight, boy and farmer recipes with their face, hat and knight grids (maker overhaul plan ART1d, part 3 of 3)

Step id: step-art1d3-units          Revision: r1 (EA kit, 2026-11-29; re-trialled on main 65b7e2fb as r2, then r3 must-fix 2026-12-02, re-based on 0594f6e7)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main at **`0594f6e78049d315d9e9e04abf44ae9a2f62f457`** (tree `67c209bb9f4f495ccecd388264a77903cc21f455`): ART1d2's merge `832fdb36c2e6222e7cc23a4476cebdd8f4bac25c` (PR #126, tree `1b1f313198946c0c79c63fd55f7266f208903070`) plus the docs-only QA review `docs/qa/step-art1d2-r1-review.md` (`65b7e2fb`) and the docs-only ART1d2 record, README row 46 and QA record review. Everything ART1d1 and ART1d2 add is in the base and untouched here, except where Files lists it. EA re-trialled this kit on that base (tree below). ART1d2's merged `recipes/house-top.ts` (helpers inlined, the chimney grid as loops) and `stamps-top.ts` (comments and import order) differ from EA's ART1d2 trial (QA proved them behaviour-equal); this step imports nothing from either file, and no before-text, test or plant of this step reads their text. The only before-text that moved is `sprite.ts`'s `place()`: on the merged file `const p = y * c.w + x;` is computed late, after the legend lookup and the ramp step, so the `keep` line goes right after it (see Ruling 4).
Branch: step/step-art1d3-units-r1-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art1d3-units-r1-chatA` (that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions). The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art1d3-units/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` (on the base, plan r9a, sha256 `a688e5ef…f29b`): **L78** (the ART1d row: three parts, as this kit), **L88** (order: F2b → ART1c → ART1d → ART1e → ART2), **L153–L157** (the recipe port; pin every sprite's pixel sha256 to the Python bake's). L77 (the ART1c row) no longer lists flowers; they are ART1e's.
- `docs/qa/step-art1c-kit-review.md` (sha256 `e01e52cd…9436`): the stamp grids **count** toward the 400 (hand-authored, not generated); must-fix: no new `??` in tools/art-bake.
- `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md` (sha256 `6d68d7ca…ddf6`, DSK 2026-11-28 18:22): **S1** manifest `shadow` entries are base px from the foot, x right, **y down**, numbers exactly as the Python returns them, no negation.
- `docs/maker/art-style.md` r3 (sha256 `8f62dd28…fb94`): L26 (hand-authored stamps, placed, seeded and recoloured from the ramps), L43 (recipes return a sprite, its foot and its shadow shapes), L50 (`b-r3/stamps.py`).
- `handoff/dsk-rulings/2026-11-28-art1-palette.md` and its addendum: P1 (1–9 steps per ramp, strictly rising luma; `tools/art-bake/palette.json` is the single source of truth, and already holds every ramp the houses and units use), P3 (row shape `name, tile, file, w, h, foot, k, shadow, sha256`; no shadow PNGs; the engine composites by multiply), as amended above.
- The ART1a, ART1b1, ART1b2, ART1c1 and ART1c2 guides (on main): all their rulings stand.
- Format: none read or written. No `map.tile` or tile-size change. Nothing in `src/core` or `src/sim`.
- This step's kit: `handoff/steps/tests/step-art1d3-units/` (18 files plus `SHA256SUMS`, sha256 `9a51157ff275cf72f69b50ac93f5d61197ddbfbcf67338c254a3f841f31b6121`). The earlier ART1 kits stay on main.
Read first: the ART1d1 and ART1d2 guides; `handoff/steps/tests/step-art1a-bake-core/ref/styles-code/recipes.py` (`unit`, L120–L156), `b-r3/style_b3.py` (`unit3` L104, `put` L21, `put_c` L39), `b-r3/stamps.py` (`FACE_LEG` L166, `FACE` L167, `HAT` L181), `b-r5/style_b5.py` (`knight5` L24; scale from `engine.py` L12) and `b-r5/knight5_grids.py` (`GRIDS[('D', 48)]` L202, `GRIDS[('D', 32)]` L403).

Kit: r3, 2026-12-02 (QA must-fix: the shipped test L28 is `([32, 48] as const).map((tile) => ...)` so the root typecheck accepts `Tile`; still 37 lines; r2 is in `art1d3-r2/`; the r3 trial on 65b7e2fb is in `art1d3-r3a/`). Trial commit `888cdb02c755732759d1f4ac0756ea0ab615d07c` on `0594f6e7` (tree `a1b73e32d7acb50a54a28b80504fb66c3581ee8a`). Checked on a fresh GitHub clone at `0594f6e7`: the trial patch applies with `git am` and gives that tree. Green **1229 pass, 0 fail** (base 1227), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053). Plants **32/32** caught; ART1d1's 31/31, ART1d2's 30/30, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25 still caught. Counted **274** lines, stamp grids included (limit 277). The `git am` commit differs from the trial commit by committer date only; the tree is identical.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After ART1d3, `node tools/art-bake/bake.ts` also bakes the B r5 knight (pose D, blue team in RECIPES; red by a direct call), the boy and the farmer at 32 and 48 px, pixel for pixel the same as the Python, with their `k` and contact shadows. The units join RECIPES after the houses, so the manifest hash lands on its final ART1d values. ART1d is then complete. Nothing changes in the app.

## Where step-art1d3-units sits (placement card)
1. No screen: a bake tool only. Lives at: nothing in the app · tap path: none.
2. Changes or replaces: `tools/art-bake/` only (2 new files, 2 changed), plus 7 changed lines in four earlier tests (ruled below).
3. Seen at once: nothing.
4. Data path: written by `node tools/art-bake/bake.ts` to `tools/art-bake/out/` (gitignored) · read by Test/play: nothing · demo data: unchanged · pictures: two art scripts added, no PNG committed.
5. Usable on landing: no screen.
6. Proof: the shipped test's pins against `ref/ref-art1d3.py`.

## Rulings
1. **All earlier rulings stand, ART1d1's and ART1d2's included.** ART1d3 imports ART1d1's `place`, `Legend` and `Pair` exactly as listed there.
2. **The knight** (`recipes/units.ts`, `knight(tile, team = "blue")`): `b-r5` `knight5`. The frozen pose-D grids `GRIDS[('D', 32)]` (43 rows of 38) and `GRIDS[('D', 48)]` (64 rows of 54) go in `stamps-unit.ts` (new) **byte for byte** as `KNIGHT`. Digits are steps of the 8-step `steel8` ramp; letters map `x y Y Z` → gold 0…3, `a b c d` → plume 0…3, `l L m M` → leather 0…3 and `A B C D E` → `team_<team>` 0…4. `footy` = last non-empty row + 1, foot x = 27 at 48 px and 19 at 32; the canvas is `width/k` × `(footy + 1)/k` base px with foot (footx/k, footy/k); the grid rows `[0, footy]` are placed at (0, 0). `k = tile/32 · 1.4`. Shadow `[["e", 0.6, -0.4, 8.6, 2.6]]` as the Python returns it (not scaled).
3. **The boy and the farmer** (`boy(tile)`, `farmer(tile)`): `recipes.py` `unit` (22×32 canvas, foot (11, 29), `k = tile/32 · 1.45`) plus `b-r3` `unit3`. Body: pants legs, shirt (`shirt_green` boy, `shirt_red` farmer), arms, skin head, the two hair pixels; the boy adds hair, the farmer a two-ellipse straw hat. Then the r3 face: `FACE[tile]` centred on base px (11, 29 − 15.4) (`put_c`) with `FACE_LEG`, **only over skin pixels** (`keep`); the farmer then loses every straw pixel and has the r3 `HAT[tile]` placed at x = `roundEven(CX·k − width/2)`, y = `roundEven((FY − 15.6)·k) − height`, material straw with `b` → leather 1. FACE (4 + 7 rows), FACE_LEG and HAT (7 + 11 rows) go in `stamps-unit.ts` byte for byte from `b-r3/stamps.py` L165–L200. **EA ruling (a dead line):** the Python also draws a leather band on the farmer's hat and then deletes every straw and leather pixel before the hat stamp; the band never survives and never overlaps the face, so the trial does not draw it (and removes only straw). The pixels are identical (the pins prove it); a port that draws and removes it is also accepted. The grids' JSON sha256 (`{KNIGHT, FACE_LEG, FACE, HAT}`, tiers 32 then 48) is `04675596d0ca24f71fe6ea95b77549f1eb8c4ad20664eba8b1d4e14b7c21fcc6`.
4. **`place()` gains `keep`** (`sprite.ts`): a trailing `keep: string | null = null`; when set, a pixel is drawn only where the canvas already holds that material (the Python's `keep_mat`). One line plus the parameter: on the merged `place()` the line `if (keep !== null && at(c.mat, p) !== keep) continue;` goes immediately after `const p = y * c.w + x;`, before `c.mat[p] = name;`.
5. **RECIPES and the manifest hash (by ruling).** `bake.ts` gains `UNITS = { knight: blue knight, boy, farmer }` and RECIPES becomes `{ ...CORE, ...HOUSES, ...UNITS }`. Order: crate, barrel, rock, lantern, oak, bush, fence, house-red, house-slate, house-wood, knight, boy, farmer. The manifest hash becomes: `[32]` → `686955bc61414189bfd5e6e5fb76ccc3885fdeda408772e4dfa3b6e782eb5fb6`; `[32, 48]` → `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0`. Shadows: knight `[["e", 0.6, -0.4, 8.6, 2.6]]`, boy and farmer `[["e", 1.5, -0.3, 6.5, 2.4]]`.
6. **Existing tests changed by ruling**: ART1b2's test (RECIPES keys, the 32+48 row list, both hashes; 4 lines), ART1c1's, ART1c2's and ART1d2's tests (their RECIPES keys line each). Nothing else in them changes.
7. **Python reference** (optional; the pins are literals): `PYTHONDONTWRITEBYTECODE=1 python3 handoff/steps/tests/step-art1d3-units/ref/ref-art1d3.py [png-dir]` from the repo root prints `ref/expected/ref-art1d3.json` byte for byte.
8. **The kit's bytes are not counted**: `handoff/steps/tests/step-art1d3-units/` is pushed by CoS. Copy only the shipped test, verbatim; it counts.

## Files to create or change
- create `tools/art-bake/stamps-unit.ts` (KNIGHT, FACE_LEG, FACE, HAT; Rulings 2 and 3)
- create `tools/art-bake/recipes/units.ts` (`knight`, `boy`, `farmer`; Rulings 2 and 3)
- change `tools/art-bake/sprite.ts` (`keep`; Ruling 4) and `tools/art-bake/bake.ts` (Ruling 5)
- change `tests/tools/art1b2-barrel-shadows.test.ts` (4 lines), `tests/tools/art1c1-stamps-bush.test.ts`, `tests/tools/art1c2-oak-fence.test.ts` and `tests/tools/art1d2-house-top.test.ts` (1 line each) (Ruling 6)
- create `tests/tools/art1d3-units.test.ts` (the kit's file verbatim)
(Nothing else. An extra file must be named and justified in the Decisions note, or it is a REJECT.)

Size: the trial changes **274** lines (+265/−9) in 9 files against its base, counted with `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json'`. **The stamp grid lines count** (QA ruling, `docs/qa/step-art1c-kit-review.md`): they are in the table.

| File | + | − | Trial / cap |
|---|---|---|---|
| `tools/art-bake/stamps-unit.ts` | 152 | 0 | 152 / 152 |
| `tools/art-bake/recipes/units.ts` | 64 | 0 | 64 / 66 |
| `tools/art-bake/sprite.ts` | 2 | 1 | 3 / 3 |
| `tools/art-bake/bake.ts` | 3 | 1 | 4 / 5 |
| `tests/tools/art1b2-barrel-shadows.test.ts` | 4 | 4 | 8 / 8 |
| `tests/tools/art1c1-stamps-bush.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/art1c2-oak-fence.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/art1d2-house-top.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/art1d3-units.test.ts` | 37 | 0 | 37 / 37 |
| **Total** | 265 | 9 | **274 / 277** (ART1d3's limit is the caps' sum) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap. `stamps-unit.ts`'s cap is exact: its grid rows are the Python's rows, one per line.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/sprite.ts
export function place(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string | null, legend: Legend | null, flip = false, shift = 0, keep: string | null = null): void;
// tools/art-bake/stamps-unit.ts
export const KNIGHT: Pair; export const FACE_LEG: Legend; export const FACE: Pair; export const HAT: Pair;
// tools/art-bake/recipes/units.ts
export type Team = "blue" | "red";
export function knight(tile: Tile, team: Team = "blue"): Made;
export function boy(tile: Tile): Made;
export function farmer(tile: Tile): Made;
// tools/art-bake/bake.ts (private)
const UNITS = { knight: (tile: Tile) => knight(tile, "blue"), boy, farmer };
```
Bodies are yours inside the caps if the pins and plants hold. 

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
Before text from `git diff` against the base:
`tests/tools/art1b2-barrel-shadows.test.ts`:
  - L16: ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);`` → ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);``
  - L40: ``    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48", "house-red-32", "house-red-48", "house-slate-32", "house-slate-48", "house-wood-32", "house-wood-48"]);`` → ``    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48", "house-red-32", "house-red-48", "house-slate-32", "house-slate-48", "house-wood-32", "house-wood-48", "knight-32", "knight-48", "boy-32", "boy-48", "farmer-32", "farmer-48"]);``
  - L42: ``    assert.equal(man.hash, "6e881216eec83a2be8ed2a3863f7ae4dddbc779c7dfc41bf5eab731277753599");`` → ``    assert.equal(man.hash, "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0");``
  - L44: ``    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "46d597bfa28e66f3f47d265fd9e03da0c9d021393f356db8d519866890beea9c");`` → ``    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "686955bc61414189bfd5e6e5fb76ccc3885fdeda408772e4dfa3b6e782eb5fb6");``
`tests/tools/art1c1-stamps-bush.test.ts`:
  - L18: ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);`` → ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);``
`tests/tools/art1c2-oak-fence.test.ts`:
  - L20: ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);`` → ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);``
`tests/tools/art1d2-house-top.test.ts`:
  - L21: ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);`` → ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);``

## Tests that prove it is done
Copy `handoff/steps/tests/step-art1d3-units/tests/tools/art1d3-units.test.ts` to `tests/tools/art1d3-units.test.ts` **verbatim** (sha256 `7be09790c2bd5f149852919027d0c101e614592376d02c01451df4830d1ee66d`, 37 lines). 2 tests:
- "ART1d3 port check: the knight, boy and farmer bake pixel for pixel the same as the B r6b Python at 32 and 48 px, after the houses in RECIPES and the red-team knight"
- "ART1d3 stamps and keep: the knight, face and hat grids are byte for byte the Python's, and place() with keep draws only over that material"
Floor: **1227 + 2 = 1229**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art1d3-units/plants-art1d3.py` (sha256 `24e699e8dcf044c3c951d6d7a1aedc89c85c7bb48e355fb05b80ed85ca297047`, 55 lines), run from the repo root on a clean ART1d3 tree: **32/32 caught**. They are: T1 the knight's scale changed; T2 the 48 px knight's foot moved; T3 the knight canvas one row short; T4 the team colour steps shifted; T5 the blue knight baked in red; T6 a gold legend step changed; T7 a plume legend step changed; T8 a leather legend step changed; T9 the knight's shadow changed; T10 the knight canvas one pixel narrow; T11 the legs lighter; T12 the torso narrower; T13 the arms thinner; T14 the head lighter; T15 the boy's hair narrower; T16 the face one pixel high; T17 the face drawn outside the skin; T18 the hat one pixel high; T19 the farmer's straw kept under the hat; T20 the farmer's brim one pixel low; T21 the farmer in a green shirt; T22 the hat's band step changed; T23 place() keep inverted; T24 one knight grid pixel changed; T25 one face grid pixel changed; T26 one hat grid pixel changed; T27 the eye legend step changed; T28 the units baked before the houses; T29 the boy baked as the farmer; T30 the face width read with a ?? default; T31 the hat width read with a ?? default; T32 the knight width read with a ?? default. Three of them (the law-12 `??` plants) are caught by ART1c1's `??` fence test, which the script runs for those plants. On this tree ART1d1's and ART1d2's plant scripts must still catch 31/31 and 30/30, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.

## Plant anchors (quoted exactly; each appears exactly once in its file)
Three anchors share a site, on purpose, and each plant runs alone on a clean tree: ``at(grid, 0).length / k`` serves both T10 and T32, and ``knight(tile, "blue")`` (T5) is a substring of the whole UNITS-line anchor (T29). Write the UNITS line exactly as the interface quotes it so both match.
- `tools/art-bake/recipes/units.ts`: ``const k = (tile / 32) * 1.4;`` · ``tile === 48 ? 27 : 19`` · ``? 0 : y + 1)`` · ``[`team_${team}`, i] as const`` · ``y: ["gold", 1]`` · ``a: ["plume", 0]`` · ``L: ["leather", 1]`` · ``["e", 0.6, -0.4, 8.6, 2.6]`` · ``at(grid, 0).length / k`` · ``ny > 0.75 ? 0.15`` · ``ellipse(c, CX, FY - 10, 4.8, 4.8, shirt,`` · ``CX + sd * 4.8, FY - 9.5, 1.5, 3`` · ``0.25 + 0.75 * sphere(nx, ny)`` · ``FY - 18, 3.9, 2.6, "hair"`` · ``(FY - 15.4) * c.k`` · ``FACE_LEG, false, 0, "skin");`` · ``(FY - 15.6) * c.k`` · ``c.mat[i] === "straw"`` · ``FY - 18.2, 7.2`` · ``body(c, "shirt_red")`` · ``{ b: ["leather", 1] }`` · ``at(grid, 0).length / 2`` · ``at(hat, 0).length / 2``
- `tools/art-bake/bake.ts`: ``knight(tile, "blue")`` · ``...HOUSES, ...UNITS }`` · ``knight: (tile: Tile) => knight(tile, "blue"), boy, farmer``
- `tools/art-bake/sprite.ts`: ``at(c.mat, p) !== keep``
- `tools/art-bake/stamps-unit.ts`: the whole line ``...................db.................`` · the whole line ``Kekkkek`` · the whole line ``.....444333322.....`` · ``e: ["hair", 0]``

## Example
`node tools/art-bake/bake.ts /tmp/b 32 48` prints twenty-six lines in the order crate, barrel, rock, lantern, oak, bush, fence, house-red, house-slate, house-wood, knight, boy, farmer (each 32 then 48), the new ones as `knight-32.png 38x42 foot 19,41 95668bd6…`, `knight-48.png 54x62 foot 27,61 f16db126…`, `boy-32.png 32x46 foot 16,42 2eaa26fa…`, `boy-48.png 48x70 foot 24,63 99f46081…`, `farmer-32.png 32x46 foot 16,42 19540776…` and `farmer-48.png 48x70 foot 24,63 ae64592d…`. `/tmp/b/manifest.json` has `"hash": "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0"`; the knight 48 row has `"k": 2.0999999999999996` and the shadow `["e", 0.6, -0.4, 8.6, 2.6]`; the boy and farmer rows have `"k": 2.175` at 48. The knight is a polished-steel armoured figure with a plume and a team-coloured shield; the boy a green-shirted child with hair, the farmer a red-shirted man in a straw hat, both with a small face.

## Decisions note: what to name
- Any helper you add (inside the caps); how you produced the KNIGHT, FACE and HAT rows (by hand or a throw-away script; the grid sha256 must hold).
- Constants (law 12): the scales 1.4 and 1.45, the shadows, the knight's foot x (27 and 19), the face and hat offsets (15.4, 15.6) and the unit body's numbers are the Python's.
- Whether you draw the farmer's dead leather band (Ruling 3).
- That nothing reads `ref/` at test time.

## Do not touch
- Everything in ART1d1's and ART1d2's Do not touch lists, plus all of their code (`recipes/house.ts`, `house-top.ts`, `stamps-house.ts`, `stamps-top.ts`): import `place`, `Legend` and `Pair`, do not edit them. In `sprite.ts` only `place`'s one parameter and one line change.
- `src/**`, any smoke, any test outside Files, any kit folder, painter-proto and ui-shell. No dependency, committed PNG or file under `handoff/`.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1229** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- [ ] The shipped test is byte-identical to its listed sha256; all the plant scripts in "How a planted bug is caught" catch every plant.
- [ ] `node tools/art-bake/bake.ts /tmp/b 32 48` prints the lines and the hash in Example; `cd handoff/steps/tests/step-art1d3-units/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the 9 files in Files (plus `handback/**`).
- [ ] Each file within its cap; at most **277** counted lines, grids included (trial 274).
- [ ] `grep -rn '??' tools/art-bake` shows only the 8 allowed lines (Ruling on law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script), § Port check (the new lines and the hash), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- FLOWER stamps and the ground recipe: **ART1e**. The art pack's committed PNGs: ART2.
- The knight's pose study, other poses (A–C), and any red-team or other-colour entries in RECIPES: not in the plan; the red knight is pinned through a direct call.
- **ART2 carry:** drawing shadows from project data needs a format ruling and a CN first (DSK P3).
- The four smokes' trailing spaces and the maker UI carries: **still open**, as in ART1b2.

## Out of scope
- Any screen, project, format, play or maker change. Any new art.

## Open questions
1. (EA choice) The recipe names `knight` (blue team), `boy` and `farmer`; the red knight is pinned through a direct `knight(tile, "red")` call.
2. (EA choice) The farmer's dead leather band is omitted (Ruling 3).
