# step-art1d1-house-body: the B r3 house body: shingle variants, ridge, sills and window boxes, and the legend stamp writer (maker overhaul plan ART1d, part 1 of 3)

Step id: step-art1d1-house-body          Revision: r1 (EA kit, 2026-11-29)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main `c55d59f9b01a1afd83beb3cc01059ce8963a77d1` (tree `86c2064be8c4b24a2a744039f2cc21977345ce2e`): the ART1c2 merge `694ace93631eada65319878d3fa092bbe8eea020` (PR #124) plus docs-only commits (`git diff --stat 09739e9 c55d59f` lists `docs/qa/step-art1c2-record-review.md`, `docs/rebuild/README.md` row 44 and `docs/rebuild/step-art1c2.md` only; src, tests and tools are unchanged since the merge). Every before-text below comes from `git diff` against `c55d59f9`.
Branch: step/step-art1d1-house-body-r1-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art1d1-house-body-r1-chatA` (that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions). The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art1d1-house-body/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` (on the base, sha256 `cc199394…4370`): **L78** (the ART1d row; it says "may split in two": this trial needs three parts, Ruling 2), **L88** (order: F2b → ART1c → ART1d → ART1e → ART2), **L153–L157** (the recipe port; pin every sprite's pixel sha256 to the Python bake's). L77 (the ART1c row) still lists "flowers": CoS is moving them to ART1e.
- `docs/qa/step-art1c-kit-review.md` (sha256 `e01e52cd…9436`): the stamp grids **count** toward the 400 (hand-authored, not generated); must-fix: no new `??` in tools/art-bake.
- `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md` (sha256 `6d68d7ca…ddf6`, DSK 2026-11-28 18:22): **S1** manifest `shadow` entries are base px from the foot, x right, **y down**, numbers exactly as the Python returns them, no negation.
- `docs/maker/art-style.md` r3 (sha256 `8f62dd28…fb94`): L26 (hand-authored stamps, placed, seeded and recoloured from the ramps), L43 (recipes return a sprite, its foot and its shadow shapes), L50 (`b-r3/stamps.py`).
- `handoff/dsk-rulings/2026-11-28-art1-palette.md` and its addendum: P1 (1–9 steps per ramp, strictly rising luma; `tools/art-bake/palette.json` is the single source of truth, and already holds every ramp the houses and units use), P3 (row shape `name, tile, file, w, h, foot, k, shadow, sha256`; no shadow PNGs; the engine composites by multiply), as amended above.
- The ART1a, ART1b1, ART1b2, ART1c1 and ART1c2 guides (on main): all their rulings stand.
- Format: none read or written. No `map.tile` or tile-size change. Nothing in `src/core` or `src/sim`.
- This step's kit: `handoff/steps/tests/step-art1d1-house-body/` (16 files plus `SHA256SUMS`, sha256 `070775e426501ec5d065154f5562a9f5cda32c2fd602f713f7cc5f4c71bf1345`). The earlier ART1 kits stay on main.
Read first: the ART1c2 guide; `handoff/steps/tests/step-art1a-bake-core/ref/styles-code/recipes.py` (`house`, L158 on), `b-r3/style_b3.py` (`put`, `house3`) and `b-r3/stamps.py` (`SHINGLE` L243, `RIDGE` L325, `SILL` L338, `BOX_LEG` L346, `BOX` L348); `b-r6b/style_b6b.py` L22–L24 (the base house with every `chx` chimney line removed).

Kit: r1, 2026-11-29. Trial commit `c07380c518b0f630c8dd42d0236bac0b0e5cf335` on `c55d59f9` (tree `ba564f60b698e65e47c30348f2a75864e9c27ddb`). Checked on a fresh GitHub clone at `c55d59f9` (plain): the trial patch applies with `git am` and gives that tree. Green **1225 pass, 0 fail**, lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053). Plants **31/31** caught, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25 still caught. Counted **377** lines, stamp grids included (limit 383). The `git am` commit differs from the trial commit by committer date only; the tree is identical.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After ART1d1, `tools/art-bake/` can draw the B r3 house body — walls, timbers, windows and door, window boxes with seeded flowers, the shingled roof with its seeded shingle variants and moss, the ridge, the stone sills and the flower boxes — pixel for pixel the same as the frozen Python, for the red (seed 1), slate (seed 2) and wood (seed 3) roofs at 32 and 48 px. It is reachable only through the exported `houseBody`: **no recipe is registered**, so RECIPES, `bake.ts`, the manifest and its hash do not change. ART1d2 adds the flame-tip finials, eave kicks and chimney and registers the houses; ART1d3 adds the units.

## Where step-art1d1-house-body sits (placement card)
1. No screen: a bake tool only. Lives at: nothing in the app · tap path: none.
2. Changes or replaces: `tools/art-bake/` only (2 new files, 2 changed), plus the new test. No existing test is edited.
3. Seen at once: nothing.
4. Data path: nothing is written yet (no recipe is registered) · read by Test/play: nothing · demo data: unchanged · pictures: two art scripts added, no PNG committed.
5. Usable on landing: no screen.
6. Proof: the shipped test's pins against `ref/ref-art1d1.py`.

## Rulings
1. **ART1a's, ART1b1's, ART1b2's, ART1c1's and ART1c2's rulings stand.** Port tolerance: **zero**. Python's `round()` is `roundEven`; float32 where the Python stores `sh` as float32 (`Math.fround`). No `Math.random`, `Date`, `performance` or `getRandomValues` in `tools/art-bake/`, not even in a comment.
2. **ART1d is three parts, not two (EA ruling; CoS to edit plan L78).** The three parts count **377 + 196 + 274 = 847** lines with the stamp grids and rule 8, so two parts would each need about 423. The cuts follow the Python's own layers: this part is `recipes.py` `house` (chimney-free) plus the b-r3 `house3` layer; ART1d2 is the b-r3b `house3b` layer (finials, eave kicks) plus the b-r6b `house6` chimney and registers the houses; ART1d3 is the knight, boy and farmer. Each part is trialled on the one before.
3. **The house body** (`recipes/house.ts`, `houseBody(tile, roof, seed)`): `recipes.py` `house` with every line that contains `chx` removed (the r6b chain's `house_nochim`), then `b-r3` `house3`. Canvas 80×66 base px, foot (40, 58), `k = tile / 32` (the Python has no house scale: `S["scale"]` has no `house` key; `S` has no `planks` or `foundation` keys, so those branches are dead and are not ported). Draw order: wall and timbers, windows, door and knob, stone step, the two window boxes with ten flowers each (`defaultRng(seed + 50)`: x then y per flower, materials `fl_pink`, `fl_purple`, `fl_white`, `fl_pink` by `q % 4`), the roof rectangle (5, 8)–(75, 44) shaded per shingle row (rows 5 high and tiles 7 wide, or 4 and 6 for slate), then `house3`: the seeded shingle variants (`defaultRng(seed + 300)`: for each cell row 1…`int(36/rowh)−2` and column −1…`int(70/tw)+1`, one `random() > 0.11` skips the cell; a cell under 6 roof pixels is skipped before the variant draw; the variant is `choice(3, p = [0.45, 0.4, 0.15])` = one `random()` against the normalised cumulative sums, `searchsorted` side right; digits are roof steps `clip(digit + median − 4)`, `M`/`m` are leaf 5/3), the ridge row, then per window the stone sill and the flower box. The roof names are `roof_red`, `roof_slate`, `roof_wood`; the seeds 1, 2, 3.
4. **The stamps** (`stamps-house.ts`, new): SHINGLE (3 variants per tier for tile and for slate), RIDGE, SILL, BOX and the BOX legend, taken **byte for byte** from `b-r3/stamps.py` (L243–L372), one Python row per line. Their JSON (key order SHINGLE `32-tile`, `32-slate`, `48-tile`, `48-slate`, RIDGE, SILL, BOX, BOX_LEG) has sha256 `a13510a8f8d8395fde135d62ea227f79c69a0ce85d9effdc4b995113fa36f9e3`. `G` in `stamps.ts` becomes `export` (a one-word change; its body is untouched). **FLOWER grids stay out: ART1e.** The BOX legend's `petal_pink`/`petal_purple`/`fl_white` letters are the window boxes' own and are in this step.
5. **`place()`** (`sprite.ts`): the port of `b-r3` `put`. A digit is a step of `mat` plus `shift`; a letter maps through the legend to (material, step), and `shift` applies to it too; the step is clamped to the ramp, `sh = Math.fround(step / max(top, 1))`, `nolin` cleared; rows are reversed when `flip`; pixels outside the canvas are skipped. **It is `place`, not `put`**, because `put` is already ART1a's grid writer. A legend letter with no entry, or a digit with no material, **throws** (law 12). (ART1d3 adds a `keep` parameter.)
6. **Law 12: no new `??`.** Every index read goes through `at()` from `blocks.ts`; map reads are explicit `undefined` branches. `grep -rn '??' tools/art-bake` shows only the 8 allowed lines (the ART1a shims, the ART1b1 bias line and `bake.ts`'s CLI default). ART1c1's `??` fence test stays green. The older plant scripts' anchors must still appear exactly once (e.g. ART1c1's S12 `      c.step[y * c.w + x] = st;`): `place()` is written with a local index `p` for that reason.
7. **Python reference** (optional; the pins are literals): `PYTHONDONTWRITEBYTECODE=1 python3 handoff/steps/tests/step-art1d1-house-body/ref/ref-art1d1.py [png-dir]` from the repo root prints `ref/expected/ref-art1d1.json` byte for byte.
8. **The kit's bytes are not counted**: `handoff/steps/tests/step-art1d1-house-body/` is pushed by CoS. Copy only the shipped test, verbatim; it counts.

## Files to create or change
- change `tools/art-bake/stamps.ts` (`export` on `G`; Ruling 4)
- change `tools/art-bake/sprite.ts` (`Legend`, `place`; Ruling 5)
- create `tools/art-bake/stamps-house.ts` (Ruling 4)
- create `tools/art-bake/recipes/house.ts` (Ruling 3)
- create `tests/tools/art1d1-house-body.test.ts` (the kit's file verbatim)
(Nothing else. An extra file must be named and justified in the Decisions note, or it is a REJECT.)

Size: the trial changes **377** lines (+376/−1) in 5 files against its base, counted with `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json'`. **The stamp grid lines count** (QA ruling, `docs/qa/step-art1c-kit-review.md`): they are in the table.

| File | + | − | Trial / cap |
|---|---|---|---|
| `tools/art-bake/stamps.ts` | 1 | 1 | 2 / 2 |
| `tools/art-bake/sprite.ts` | 36 | 0 | 36 / 38 |
| `tools/art-bake/stamps-house.ts` | 134 | 0 | 134 / 134 |
| `tools/art-bake/recipes/house.ts` | 156 | 0 | 156 / 160 |
| `tests/tools/art1d1-house-body.test.ts` | 49 | 0 | 49 / 49 |
| **Total** | 376 | 1 | **377 / 383** (ART1d1's limit is the caps' sum) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap. `stamps-house.ts`'s cap is exact: its grid rows are the Python's rows, one per line.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/stamps.ts
export function G(block: string): readonly string[];          // was private, body unchanged
// tools/art-bake/sprite.ts
export type Legend = Readonly<Record<string, readonly [string, number]>>;
export function place(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string | null, legend: Legend | null, flip = false, shift = 0): void;
// tools/art-bake/stamps-house.ts
export type Grids = readonly (readonly string[])[];
export type Pair = Readonly<Record<Tile, readonly string[]>>;
export const SHINGLE: Readonly<Record<Tile, { readonly tile: Grids; readonly slate: Grids }>>;
export const RIDGE: Pair; export const SILL: Pair; export const BOX: Pair; export const BOX_LEG: Legend;
// tools/art-bake/recipes/house.ts
export type Roof = "roof_red" | "roof_slate" | "roof_wood";
export const CX = 40; export const FY = 58; export const RX0 = CX - 35; export const RX1 = CX + 35; export const RY0 = FY - 50; export const RY1 = FY - 14;
export const SHADOW: readonly Shadow[];                        // [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]
export function bodyCanvas(tile: Tile, roof: Roof, seed: number): Canvas;
export function houseBody(tile: Tile, roof: Roof, seed: number): Made;   // { sprite, k: tile / 32, shadow: SHADOW }
```
Bodies are yours inside the caps if the pins and plants hold. **ART1d2 and ART1d3 import exactly these names** (`G`, `Legend`, `place`, `Pair`, `Roof`, `CX`, `RX0`, `RX1`, `RY0`, `RY1`, `SHADOW`, `bodyCanvas`, `houseBody`): keep them.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
Before text from `git diff` against the base:
None: ART1d1 registers no recipe, so RECIPES, the manifest and its hash do not change and no existing test is edited.

## Tests that prove it is done
Copy `handoff/steps/tests/step-art1d1-house-body/tests/tools/art1d1-house-body.test.ts` to `tests/tools/art1d1-house-body.test.ts` **verbatim** (sha256 `e758c92c23a25b4fe02aefa6199bef80a8496c168ac1c96a5454f03ba9eb1885`, 49 lines). 2 tests:
- "ART1d1 port check: the red, slate and wood house bodies match the Python pixel for pixel at 32 and 48 px, and another seed changes the shingles and flowers"
- "ART1d1 stamps: every shingle, ridge, sill and window-box grid is byte for byte the Python's, and place() draws a legend, flips, shifts and refuses a letter with no legend entry (law 12)"
Floor: **1223 + 2 = 1225**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py` (sha256 `3ba46b4bc260b2c9b07b22958fdc563f7e401bdcf108a2003c83ca9db866c06f`, 54 lines), run from the repo root on a clean ART1d1 tree: **31/31 caught**. They are: T1 the shingle chance changed; T2 the shingle generator reseeded; T3 the window-box flowers reseeded; T4 the smallest shingle cell raised; T5 the variant odds changed; T6 the shingle step offset changed; T7 the dark moss step changed; T8 the light moss not drawn as moss; T9 the median step truncated before rounding; T10 the ridge one pixel low; T11 the ridge stamps spaced one pixel wider; T12 the sills sit higher; T13 the window boxes shifted right; T14 the window boxes sit lower; T15 the wall top band lighter; T16 the tile and column swapped in the roof hash; T17 the slate row height changed; T18 the door grain changed; T19 the house's shadow polygon changed; T20 the house's scale changed; T21 the house's foot moved; T22 a flipped stamp not flipped; T23 the stamp shift dropped; T24 a missing legend letter only caught when there is no legend; T25 one shingle grid pixel changed; T26 one ridge grid pixel changed; T27 one sill grid pixel changed; T28 a window-box legend step changed; T29 the variant read with a ?? default; T30 the pixel's cell offset read with a ?? default; T31 a stamp pixel read with a ?? default. Three of them (the law-12 `??` plants) are caught by ART1c1's `??` fence test, which the script runs for those plants. On this tree ART1c2's `plants-art1c2.py` must still catch 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.

## Plant anchors (quoted exactly; each appears exactly once in its file)
- `tools/art-bake/recipes/house.ts`: ``rs.random() > 0.11`` · ``defaultRng(seed + 300)`` · ``defaultRng(seed + 50)`` · ``cell.length < 6`` · ``const cdf = [0.45, 0.45 + 0.4, 0.45 + 0.4 + 0.15];`` · ``Number(ch) + mid - 4`` · ``(ch === "M" ? 5 : 3)`` · ``const moss = ch === "M" || ch === "m";`` · ``roundEven(Math.fround(at(c.sh, i) * (n - 1)))`` · ``place(c, x0, roundEven(RY0 * k) - 1, RIDGE[tile]`` · ``x0 += ridge)`` · ``roundEven((WY0 + 11.5) * k)`` · ``roundEven((wx - 7) * k)`` · ``roundEven((WY1 + 1.5) * k) - BOX[tile].length`` · ``return y < WY0 + 3.2 ? base - 0.42 : base;`` · ``hash2(col, r, seed)`` · ``const rowh = roof === "roof_slate" ? 4.0 : 5.0;`` · ``% 2.7 < 0.7`` · ``[41, 4]`` · ``k: tile / 32,`` · ``newCanvas(80, 66, CX, FY, tile / 32)`` · ``at(variants, cdf.filter((edge) => edge / at(cdf, 2) <= u).length)`` · ``at(local, i)``
- `tools/art-bake/sprite.ts`: the whole line ``const row = flip ? [...line].reverse() : [...line];`` · ``clamp(base + shift, 0, top)`` · ``if (hit === undefined) {`` · ``const ch = at(row, i);``
- `tools/art-bake/stamps-house.ts`: the whole line ``1666665`` · the whole line ``444442`` · the whole line ``555555555554`` · ``p: ["petal_pink", 1]``

## Example
`node tools/art-bake/bake.ts /tmp/b 32 48` prints the **same fourteen lines** as on main (crate … fence) and `/tmp/b/manifest.json` has the same `"hash"` `9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5`: nothing is registered. The new code is seen only through the test: `houseBody(32, "roof_red", 1)` is 80×66 with foot [40, 58], k 1, pixel sha256 `08a7b9f6…a270`; at 48 px it is 120×99, foot [60, 87], k 1.5, `9a3a094b…d802`. A timber-framed cottage with a shingled roof (a few mossy shingles), a ridge row, stone sills and flower boxes under two windows; no chimney, finials or eave kicks yet.

## Decisions note: what to name
- Any helper you add (inside the caps); how you produced the SHINGLE, RIDGE, SILL and BOX rows (by hand or a throw-away script; either way the full grid sha256 must hold).
- Constants (law 12): the house has no scale (`k = tile / 32`, the Python's); the shadow numbers and the seeds 1/2/3 (+50, +300) are the Python's; the 0.11 shingle chance, the 6-pixel minimum cell and the 0.45/0.4/0.15 odds are the Python's.
- How the shingle cells are grouped (a `Map` keyed by row and column is the trial's choice) and how the median is taken (`roundEven` of the float32 product, then `Math.trunc` of the median, as `int(np.median(...))`).
- That nothing reads `ref/` at test time.

## Do not touch
- Everything in the earlier steps' Do not touch lists, plus `rng.ts`, `recipes/oak.ts`, `bush.ts`, `fence.ts`, the stamp grids already in `stamps.ts`, `stamp`/`stampAt`/`at`, and the existing bodies in `blocks.ts` and `sprite.ts` (only the two additions listed).
- `src/**`, any smoke, any test outside Files, any kit folder, painter-proto and ui-shell. No dependency, committed PNG or file under `handoff/`.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1225** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- [ ] The shipped test is byte-identical to its listed sha256; all the plant scripts in "How a planted bug is caught" catch every plant.
- [ ] `node tools/art-bake/bake.ts /tmp/b 32 48` prints the lines and the hash in Example; `cd handoff/steps/tests/step-art1d1-house-body/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the 5 files in Files (plus `handback/**`).
- [ ] Each file within its cap; at most **383** counted lines, grids included (trial 377).
- [ ] `grep -rn '??' tools/art-bake` shows only the 8 allowed lines (Ruling on law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script), § Port check (the new lines and the hash), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- Flame-tip finials, eave kicks, the r6b chimney, and registering the houses in RECIPES (the manifest hash moves): **ART1d2**. The boy, farmer and knight, their face, hat and knight grids: **ART1d3**. FLOWER stamps and the ground recipe: **ART1e** (EA ruling). The plan's L77 still lists "flowers" under ART1c: CoS's pending edit moves them to ART1e; L78 "may split in two" becomes three parts.
- **ART2 carry:** drawing shadows from project data needs a format ruling and a CN first (DSK P3); the axis is settled (y-down, DSK S1).
- QA's ART1c2 nit: `linspace(a, b, 1)` returns `[b]` where numpy returns `[a]`; fix it when it gets a second caller (nothing in ART1d calls it).
- The four smokes' trailing spaces and the maker UI carries: **still open**, as in ART1b2.

## Out of scope
- Any screen, project, format, play or maker change. Any new art.

## Open questions
1. (EA choice) Three parts, and why the houses are not registered until ART1d2: a registered half-house would pin a wrong manifest hash.
2. (EA choice) The names `place`, `bodyCanvas`, `houseBody`, `SHADOW` and the file `stamps-house.ts`; ART1d2 and ART1d3 import them.
