# step-art1c1-stamps-bush: a numpy-exact seeded generator, the stamp writer, the B r3 bush grids and the bush recipe (maker overhaul plan ART1c, part 1 of 2)

Step id: step-art1c1-stamps-bush          Revision: r1 (EA kit, 2026-11-28)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main `74bfde0388633af0a999147be9cdbeedad7146a4` (tree `c732330c837a700955c442b232c70f94900c6868`; the docs-only F2b record commit, README row 42). The trial is built on it as it is.
Branch: step/step-art1c1-stamps-bush-r1-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art1c1-stamps-bush-r1-chatA` (that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions). The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art1c1-stamps-bush/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` (on the base, sha256 `6adc1793…4f08`): **L77** (the ART1c row; CoS is moving "flowers" to ART1e), **L87** (order: F2b → ART1c → ART1d → ART1e → ART2), **L89** (art port steps), **L152–L156** (the recipe port; pin every sprite's pixel sha256 to the Python bake's).
- `docs/qa/step-art1c-kit-review.md` (sha256 `e01e52cd…9436`): verdict SPLIT; the stamp grids **count** toward the 400 (hand-authored, not generated); must-fix: no new `??` in tools/art-bake.
- `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md` (sha256 `6d68d7ca…ddf6`, DSK 2026-11-28 18:22): **S1** manifest `shadow` entries are base px from the foot, x right, **y down**, numbers exactly as the Python returns them, no negation. It amends DSK P3 of `handoff/dsk-rulings/2026-11-28-art1-palette.md` and ART1b2 Ruling 3.
- `docs/maker/art-style.md` r3 (sha256 `8f62dd28…fb94`): L26 (hand-authored stamps, placed, seeded and recoloured from the ramps), L30 (trees as lit leaf clumps), L43 (recipes return a sprite, its foot and its shadow shapes), L50 (`b-r3/stamps.py`).
- `handoff/dsk-rulings/2026-11-28-art1-palette.md` and its addendum: P1 (1–9 steps per ramp, strictly rising Rec.709 luma, no repeat, no #000000 or #ffffff; `tools/art-bake/palette.json` is the single source of truth), P3 (row shape `name, tile, file, w, h, foot, k, shadow, sha256`; no shadow PNGs; the engine composites by multiply; the manifest hash is a pixel fingerprint), as amended above.
- `docs/maker/steps/step-art1a-bake-core.md`, `step-art1b1-shade-core.md`, `step-art1b2-barrel-shadows.md` (on main): all their rulings stand, except where the DSK ruling above relabels the shadow axis. ART1b2's Ruling 5 said a later recipe changes the manifest hash by ruling: this step does (Ruling 8).
- This step's kit: `handoff/steps/tests/step-art1c1-stamps-bush/` (8 files plus `SHA256SUMS`, sha256 `d317d544efdebc0d7cd8acfbad20a916efd8cea332012e1933e196d087b06626`).
- Format: none read or written. No `map.tile` or tile-size change. Nothing in `src/core` or `src/sim`.
Read first: the ART1b1 and ART1b2 guides; the ART1a kit's `ref/styles-code/b-r3/stamps.py` (`G` and the BUSH grids, L102–L128), `b-r3/style_b3.py` (`bush3`, `light_shift`, `colourise3`, `Spr.put`/`put_c`).

Kit: r1, 2026-11-28. Trial commit `d99f46d957d06ab940938728c4f7975d9340278e` on `74bfde03` (tree `b510333b7911dca3d2a2d166027c3aaf863d021b`). Checked on a fresh GitHub clone: the trial patch applies with `git am` and gives that tree. Green **1220 pass, 0 fail**, lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053). Plants **34/34** caught; ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25 still caught. The bush is pixel-identical to the kit's Python reference at 32 and 48 px (and the seed-4 bush), and the manifest's shadow, scale and both hashes equal `ref/expected/ref-art1c1.json`. Counted **292** lines, stamp grids included (limit 303).

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After ART1c1, `node tools/art-bake/bake.ts` also bakes the B r6b bush at 32 and 48 px, pixel for pixel the same as the Python. Its clumps are the hand-authored B r3 BUSH stamp grids, placed by a seeded generator that draws exactly the numbers numpy's `default_rng` draws, and recoloured from the palette ramps as locked steps. This part lands the generator, the stamp writer and the shared throwing reader `at()` that ART1c2's oak and fence build on. Nothing changes in the app.

## Where step-art1c1-stamps-bush sits (placement card)
1. No screen: a bake tool only. Lives at: nothing in the app · tap path: none.
2. Changes or replaces: `tools/art-bake/` only (3 new files, 3 changed), plus 4 lines of ART1b2's test (ruled below).
3. Seen at once: nothing.
4. Data path: written by `node tools/art-bake/bake.ts` to `tools/art-bake/out/` (gitignored) · read by Test/play: nothing · demo data: unchanged · pictures: one art script and one stamp-data file added, no PNG committed.
5. Usable on landing: no screen.
6. Proof: the shipped test's pins against `ref/ref-art1c1.py`.

## Rulings
1. **ART1a's, ART1b1's and ART1b2's rulings stand.** Port tolerance: **zero**. Python's `round()` is `roundEven`. Nothing in `tools/art-bake/` may use `Math.random`, `Date`, `performance` or `getRandomValues` (the ART1a fence test greps for them, comments included).
2. **ART1c is split** (QA, `docs/qa/step-art1c-kit-review.md`): the stamp grids count toward the 400, so ART1c runs as this part then ART1c2 (`step-art1c2-oak-fence`: LEAF and TUFT grids, linspace, the area fill, the oak and the fence), built on this part's merge.
3. **The seeded generator** (`rng.ts`): `defaultRng(seed)` reproduces numpy's `default_rng(seed)`: SeedSequence (pool of 4, hashmix/mix, 8 output words) feeding PCG64 (XSL-RR, multiplier `0x2360ed051fc65da44385df649fccf645`), `random()` = top 53 bits × 2⁻⁵³, `integers(n)` = Lemire's method on buffered 32-bit draws (low half first, the high half kept for the next call; `n === 1` returns 0 and draws nothing). BigInt is allowed. **Law 12:** a seed outside 0…4294967295 or a bound outside 1…4294967295 throws (numpy would accept a larger seed; nothing here needs one). Pins: `default_rng(1)` gives `0.5118216247002567, 0.9504636963259353, 0.14415961271963373`, then `integers(4)` ×6 `3, 3, 0, 1, 3, 1`, then `0.8277025938204418`.
4. **The stamps** (`stamps.ts`): the type, a `G()` that strips the surrounding newlines and pads rows with `.` (as `stamps.py`'s `G`), then the BUSH grids (2 per tier, 32 and 48) of `b-r3/stamps.py` L102–L128 (with its comment line), **byte for byte**, one Python row per line (`stamps.ts` L11–L36). The JSON of `{BUSH}` per tier has sha256 `23c35b55…bc5c`. LEAF and TUFT come in ART1c2, which pins the full grid sha. **FLOWER is not ported** (EA ruling): only the ground recipe uses it, so it moves to ART1e with that recipe.
5. **Stamp writer** (`sprite.ts`): `Canvas` gains `step` (−1 everywhere until a stamp locks it), and `canvasSprite` passes it through, so the ART1b1 shade pass colours a stamped pixel from its locked step (`colourise3`). `stamp()` is `Spr.put`: `.` leaves the pixel; a digit becomes `clamp(digit + shift, 0, steps − 1)` on the material's ramp, sets `mat`, `sh = step/(steps − 1)` (float32) and `step`, and clears `nolin`; flip reverses each row; pixels off the canvas are skipped; **any other character throws** (law 12). `stampAt()` is `Spr.put_c`: top-left = `roundEven(bx·k − w/2), roundEven(by·k − h/2)`, w read as `at(grid, 0).length`.
6. **Helpers** (`blocks.ts`): **`at(list, i)`, the one shared throwing reader** (generic, so it reads `bigint[]` too): it returns `list[i]` or throws `art-bake: index i is outside a list of n`. `sprite.ts`'s private `at()` (ART1a) moves here unchanged in behaviour and `sprite.ts` imports it. Plus `sstep` (smoothstep), `arange` (numpy: length `ceil((stop − start)/step)`, element i = `start + i·((start + step) − start)`) and `lightShift` (`b-r3` `light_shift`: the stamp's step shift 0…4 from its offset in the shape).
7. **The bush**: `bush(tile, seed = 1)` in `recipes/bush.ts`, a line-for-line port of `b-r3/style_b3.py` `bush3` (`SCALE` 1.2, `defaultRng(seed + 900)`): a sphere-lit body ellipse, then BUSH clumps on rows −3.2, −0.6, 2.0 (`arange` spacing 3.6 at 32, 3.9 at 48; the two rows with y > −1 start 1.6 further right; skipped outside 0.85 of the ellipse). Per clump: `random()` (x jitter), `integers(2)`, `random()` (flip). Returns `Made` with the Python's `k` and shadow `[["e", 4, -1.5, 10, 3.8]]`. Pins (sha256 of the RGBA bytes): bush 32 31×24 foot 16,20 `3e7892a7…acfe`; bush 48 47×36 foot 23,31 `71f4b088…0766`; `bush(32, 4)` `6293dad9…eda0`; `bush(48, 4)` `46a069af…e49d`.
8. **RECIPES and the manifest hash (by ruling).** `RECIPES` = `{ ...PROPS, ...NATURE }` with `PROPS = { crate: crate6, barrel: barrel6, rock, lantern }` (ART1b's line kept as is, so ART1b2's plant Q18 anchor still holds) and `NATURE = { bush }`. The row shape is unchanged. The manifest hash (ART1b1 Ruling 10, a pixel fingerprint) becomes: default tiles `[32]` → `d5c70018a8f726696aeb3efe4116055c7298e7cd28957b1edd44c33343d36abf`; `[32, 48]` → `bbff43e28ecf0c2c7f625de8c08506275885cda9450647d1f56fb9afdeb098ed`.
9. **Shadows are y-down** (DSK `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md` S1): base px from the foot, x right, y down, as the Python returns them; no negation; no shadow PNGs; the engine composites by multiply. The shipped test's name says so.
10. **Law 12: no new `??` in tools/art-bake** (QA must-fix). Every index read that can't miss goes through `at()`. The shipped test's last test lists every line in `tools/art-bake/**/*.ts` that contains `??` and must equal exactly the 8 allowed lines: the ART1a shims in `sprite.ts` (`grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`), the ART1b1 Ruling 7 bias line (`PALETTE.bias[m] ?? 0`) and `bake.ts`'s CLI `process.argv[2] ?? …`. A new `??` anywhere in tools/art-bake (this part or later) fails it.
11. **Existing test changed by ruling**: ART1b2's test pins the RECIPES keys, the 32+48 row list and both manifest hashes, so those 4 lines take the new values (Existing tests changed). Nothing else in it changes.
12. **Python reference** (optional; the pins are literals): `PYTHONDONTWRITEBYTECODE=1 python3 handoff/steps/tests/step-art1c1-stamps-bush/ref/ref-art1c1.py [png-dir]` from the repo root. It imports the ART1a kit's frozen Python and prints `ref/expected/ref-art1c1.json` byte for byte.
13. **The kit's bytes are not counted**: `handoff/steps/tests/step-art1c1-stamps-bush/` is pushed by CoS. Copy only the shipped test, verbatim; it counts.

## Files to create or change
- create `tools/art-bake/rng.ts` (Ruling 3)
- create `tools/art-bake/stamps.ts` (Ruling 4)
- change `tools/art-bake/sprite.ts` (`Canvas.step`, `stamp`, `stampAt`; `at` imported from `blocks.ts`; Ruling 5)
- change `tools/art-bake/blocks.ts` (`at`, `sstep`, `arange`, `lightShift`; Ruling 6)
- create `tools/art-bake/recipes/bush.ts` (Ruling 7)
- change `tools/art-bake/bake.ts` (Ruling 8)
- change `tests/tools/art1b2-barrel-shadows.test.ts` (4 lines; Ruling 11)
- create `tests/tools/art1c1-stamps-bush.test.ts` (the kit's file verbatim)
(Nothing else. An extra file must be named and justified in the Decisions note, or it is a REJECT.)

Size: the trial changes **292** lines (+276/−16) in 8 files against its base, counted with `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json'`. **The stamp grid lines count** (QA ruling, `docs/qa/step-art1c-kit-review.md`): they are in the table.

| File | + | − | Trial / cap |
|---|---|---|---|
| `tools/art-bake/rng.ts` | 82 | 0 | 82 / 85 |
| `tools/art-bake/stamps.ts` | 36 | 0 | 36 / 36 |
| `tools/art-bake/sprite.ts` | 28 | 11 | 39 / 42 |
| `tools/art-bake/blocks.ts` | 24 | 0 | 24 / 26 |
| `tools/art-bake/recipes/bush.ts` | 24 | 0 | 24 / 26 |
| `tools/art-bake/bake.ts` | 4 | 1 | 5 / 6 |
| `tests/tools/art1b2-barrel-shadows.test.ts` | 4 | 4 | 8 / 8 |
| `tests/tools/art1c1-stamps-bush.test.ts` | 74 | 0 | 74 / 74 |
| **Total** | 276 | 16 | **292 / 303** (ART1c1's limit is the caps' sum) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap. `stamps.ts`'s cap is exact: its grid rows are the Python's rows, one per line.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/rng.ts
export type Rng = { readonly random: () => number; readonly integers: (n: number) => number };
export function defaultRng(seed: number): Rng;
// tools/art-bake/stamps.ts
export type Stamps = Readonly<Record<Tile, readonly (readonly string[])[]>>;
export const BUSH: Stamps;
// tools/art-bake/sprite.ts (Canvas gains `readonly step: number[]`, -1 until a stamp locks it)
export function stamp(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string, flip: boolean, shift: number): void;
export function stampAt(c: Canvas, bx: number, by: number, grid: readonly string[], mat: string, flip: boolean, shift: number): void;
// tools/art-bake/blocks.ts
export function at<T>(list: readonly T[], i: number): T;
export const sstep = (a: number, b: number, x: number): number;
export function arange(start: number, stop: number, step: number): number[];
export function lightShift(px: number, py: number, rx: number, ry: number): number;
// tools/art-bake/recipes/bush.ts
export function bush(tile: Tile, seed = 1): Made;
// tools/art-bake/bake.ts (PROPS and NATURE private)
export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...PROPS, ...NATURE };
```
Bodies are yours inside the caps if the pins and plants hold.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
Before text from `git diff` against the base:
`tests/tools/art1b2-barrel-shadows.test.ts`:
  - L16: ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern"]);`` → ``  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "bush"]);``
  - L40: ``    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48"]);`` → ``    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "bush-32", "bush-48"]);``
  - L42: ``    assert.equal(man.hash, "ef216fc42063bf0f373386a8b1a12fb7787dea964a6abdc7879acd3e067f1d21");`` → ``    assert.equal(man.hash, "bbff43e28ecf0c2c7f625de8c08506275885cda9450647d1f56fb9afdeb098ed");``
  - L44: ``    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "d12bc6625b1b089be5d2cf4a3608910966a0d9967ca50c8ab2cb21172470f2c6");`` → ``    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "d5c70018a8f726696aeb3efe4116055c7298e7cd28957b1edd44c33343d36abf");``

## Tests that prove it is done
Copy `handoff/steps/tests/step-art1c1-stamps-bush/tests/tools/art1c1-stamps-bush.test.ts` to `tests/tools/art1c1-stamps-bush.test.ts` **verbatim** (sha256 `98cf2d315554d56fa0131d2c9d6ff3ba7e9cde4fbcec4a31a5e523fd5235c6a3`, 74 lines). 4 tests:
- "ART1c1 port check: the bush bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the ART1b props in RECIPES"
- "ART1c1 seeded draws: defaultRng gives numpy's default_rng(seed) values for random() and integers(n), and refuses a seed or bound it can't match (law 12)"
- "ART1c1 stamps: the B r3 bush grids byte for byte, each digit shifted and clamped onto the material's ramp as a locked step"
- "ART1c1 contact shadow, scale and law 12: the bush's shape in base px from the foot (x right, y down) and its k as the Python returns them, and no new ?? default in tools/art-bake"
Floor: **1216 + 4 = 1220**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py` (sha256 `691c8c7e443e5da4589f4985ee0780b99c55b25e41c101082e817dba6c55ec4d`, 54 lines), run from the repo root on a clean ART1c1 tree: **34/34 caught**. They are: S1 the PCG64 multiplier changed; S2 random() keeps 52 bits, not 53; S3 integers() drops the spare 32-bit half; S4 integers(1) spends a draw; S5 integers() keeps the low bits (modulo, not Lemire); S6 a seed over 32 bits passes silently; S7 integers(0) passes silently; S8 the SeedSequence hash constant changed; S9 a stamp's shifted digit not clamped to the ramp; S10 flip ignored; S11 a stamp off the left edge not clipped; S12 the stamp's step not locked; S13 stampAt rounds half up; S14 the sprite loses the locked steps; S15 a letter in a stamp passes silently; S16 lightShift's offset changed; S17 lightShift capped at 3; S18 smoothstep made linear; S19 arange steps by step, not numpy's fill delta; S20 the bush's seed offset changed; S21 the bush's lower rows shifted more; S22 the 48 px bush spacing as 32; S23 the bush's clump cut-off tighter; S24 the bush's jitter halved; S25 the bush's scale changed; S26 the bush body lighter; S27 the bush shadow taller; S28 the BUSH clump read with a ?? default; S29 the rng pool read with a ?? default; S30 a seed word read with a ?? default; S31 stampAt reads the width with a ?? default; S32 at() stops throwing on a missing index; S33 the bush moved before the props in RECIPES; S34 one bush stamp pixel changed. On this tree ART1b1's `plants-art1b1.py` must still catch 38/38, ART1b2's `plants-art1b2.py` 18/18 and F2b's `plants-f2b.py` 25/25.
Equivalent mutant (EA, for QA): the bush's clump cut-off at 0.9 instead of 0.85 changes no pinned bush pixel; the plant uses 0.75. It stays at 0.85 for fidelity with the Python.

## Plant anchors (quoted exactly; each appears exactly once in its file)
- `tools/art-bake/rng.ts`: ``0x2360ed051fc65da44385df649fccf645n`` · ``Number(next64() >> 11n) / 9007199254740992`` · the whole line ``    spare = Number(v >> 32n);`` · the whole line ``    if (n === 1) return 0;`` · ``return Number(m >> 32n);`` · ``seed < 0 || seed > M32`` · ``!Number.isInteger(n) || n < 1 || n > M32`` · ``const konst = { v: 0x43b0d7e5 };`` · ``hashmix(at(pool, i % 4), out,`` · ``at(w, i + 3) << 32n``
- `tools/art-bake/sprite.ts`: ``const st = clamp(Number(ch) + shift, 0, top);`` · ``const row = flip ? [...line].reverse().join("") : line;`` · ``(ch === "." || x < 0 || y < 0`` · the whole line ``      c.step[y * c.w + x] = st;`` · ``roundEven(by * c.k - grid.length / 2)`` · ``mat: c.mat, step: c.step, sh: c.sh,`` · the whole line ``      if (!/^[0-9]$/.test(ch)) {`` · ``at(grid, 0).length / 2``
- `tools/art-bake/blocks.ts`: ``-0.3 + g * 4.4`` · ``py / ry)), 0, 4);`` · the whole line ``  return t * t * (3 - 2 * t);`` · ``start + i * delta`` · the whole line ``  if (v === undefined) {``
- `tools/art-bake/recipes/bush.ts`: ``defaultRng(seed + 900)`` · ``(y > -1 ? 1.6 : 0)`` · ``tile === 32 ? 3.6 : 3.9`` · ``> 0.85) continue;`` · ``const bx = cx + x + (rs.random() - 0.5);`` · ``const SCALE = 1.2;`` · ``0.1 + 0.3 * sphere`` · ``["e", 4, -1.5, 10, 3.8]`` · ``at(clumps, rs.integers(clumps.length))``
- `tools/art-bake/bake.ts`: ``{ ...PROPS, ...NATURE }``
- `tools/art-bake/stamps.ts`: ``..4.43..``

## Example
`node tools/art-bake/bake.ts /tmp/b 32 48` prints ten lines in the order crate, barrel, rock, lantern, bush (each 32 then 48), the new ones as `bush-32.png 31x24 foot 16,20 3e7892a7…` and `bush-48.png 47x36 foot 23,31 71f4b088…`. `/tmp/b/manifest.json` has `"hash": "bbff43e28ecf0c2c7f625de8c08506275885cda9450647d1f56fb9afdeb098ed"`; its bush 48 row has `"k": 1.7999999999999998` and the shadow `["e", 4, -1.5, 10, 3.8]`. The bush is a low, round clump of lit leaf stamps over a sphere-shaded body, lit from the top-left.

## Decisions note: what to name
- Any helper you add (inside the caps); how you produced `stamps.ts` (by hand or a throw-away script; either way its bytes must give the BUSH grid sha256).
- Constants (law 12): `SCALE` 1.2 (the Python's bush scale); the shadow numbers are the Python's.
- That nothing reads `ref/` at test time.

## Do not touch
- Everything in ART1b2's Do not touch list except what Files names: `tools/art-bake/palette.json`, `palette.ts` and `png.ts`; the existing bodies in `blocks.ts` and `sprite.ts` (only the `Canvas.step` lines, the `at` move and the import change); `recipes/crate.ts`, `barrel.ts`, `rock.ts`, `lantern.ts`.
- `src/**`, any smoke, any test outside Files, any kit folder, painter-proto and ui-shell. No dependency, committed PNG or file under `handoff/`.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1220** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- [ ] The shipped test is byte-identical to its listed sha256; all the plant scripts in "How a planted bug is caught" catch every plant.
- [ ] `node tools/art-bake/bake.ts /tmp/b 32 48` prints the lines and the hash in Example; `cd handoff/steps/tests/step-art1c1-stamps-bush/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the 8 files in Files (plus `handback/**`).
- [ ] Each file within its cap; at most **303** counted lines, grids included (trial 292).
- [ ] `grep -rn '??' tools/art-bake` shows only the 8 allowed lines (Ruling on law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script), § Port check (the new lines and the hash), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- ART1c2 (`step-art1c2-oak-fence`): the LEAF and TUFT grids (and the full grid sha `9489190d…ead5`), `linspace`, `area`, the oak and the fence; its manifest hash re-pin.
- FLOWER stamps and the ground recipe: ART1e (EA ruling). `bloom` = `petal_pink` (DSK addendum) is ART1e's concern only. `b-r3b/stamps2.py`: ART1d.
- **ART2 carry:** drawing shadows from project data needs a format ruling and a CN first (DSK P3); the axis is settled (y-down, DSK S1), so no flip.
- The four smokes' trailing spaces and the maker UI carries: **still open**, as in ART1b2.

## Out of scope
- Any screen, project, format, play or maker change. Any new art.

## Open questions
1. (EA choice, for QA) `at()` moved from `sprite.ts` (private, ART1a) to `blocks.ts` (exported) with a general message (`index i is outside a list of n` instead of `pixel i is outside the sprite`), so `rng.ts` reads its `bigint` words through the same reader. No test pinned the old message.
2. (EA choice) `rng.ts` refuses seeds above 2³²−1 that numpy would accept (law 12; nothing here needs one).
