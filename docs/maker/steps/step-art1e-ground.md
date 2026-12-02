# step-art1e-ground: grass, flowers, path, pond and bank as square tiles, 2 water frames, the blob47 path and pond edge sets, and the FLOWER stamps (maker overhaul plan ART1e)

Step id: step-art1e-ground          Revision: r2 (EA kit, 2026-12-02; re-based on 0c8cd0b8; QA guide-wording must-fix)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main at **`0c8cd0b8cfa8b7c808ecc7875585cca2ea1f1bf6`** (tree `16098a402b8c79a10a3d0be37cdedff785e733cb`): ART1d3's merge `b8a0b2e3887580ec02348bd2f22c7439a1e90211` (PR #127, tree `90e365139f631a4096f9ec1aad78c0ae50e62e28`) plus the docs-only QA review `docs/qa/step-art1d3-r1-review.md` (`15b02d16`) and the docs-only ART1d3 record, README row 47 and QA record review. ART1d is complete there; this step reads ART1a–ART1d's code and changes none of it. EA re-trialled this kit on that base (tree below).
Branch: step/step-art1e-ground-r1-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art1e-ground-r1-chatA` (that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions). The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art1e-ground/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` (on the base, plan r9a, sha256 `a688e5ef…f29b`): **L79** (the ART1e row: grass, path, pond and bank as square tiles, 2 water frames, the 47-mask autotile edge set, the flower stamps; 300–380), **L88** (order: … ART1d → ART1e → ART2), **L153–L157** (the recipe port, pins against the Python), **L159–L160** (ART2 uses `maskSet: blob47`; ART2's water has 8 frames, ART1e's 2).
- `docs/maker/art-style.md` r3 (sha256 `8f62dd28…fb94`): L26 (stamps, flowers among them), L31 (ground life: seeded flowers, tufts, pebbles, macro patches), L38 (the six paint-style ramps), L43 (ground is a recipe: grass, path, pond and bank, by tile size and seed), L53–L57 (sun, vignette, grade and shadows are engine passes), L69 (every ground tile tiles seamlessly), L77 (path and pond need real edge and corner tiles; the baseline ground is one picture).
- `docs/maker/data/project-format.md` §6.2 (`maskSet: blob47` = "the 47-mask blob set in ascending mask value", derived per terrain, never stored) and §6.2.5 (`ramps`: grass, dirt, stone, rock, water, bloom; 2–8 steps each).
- `handoff/dsk-rulings/2026-11-28-art1-palette.md` (sha256 `6b094742…c063`) P1/P2 and its addendum (sha256 `e976ce91…3259`) **A3: `bloom` = `petal_pink`, final**. `handoff/dsk-rulings/2026-11-27-art-f3.md` (sha256 `e4d35f66…5845`) A2: masks are computed by the editor brush, never stored. `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md` (sha256 `6d68d7ca…ddf6`): stands; ground tiles have no shadow, so nothing here reads it.
- `docs/qa/step-art1c-kit-review.md` (sha256 `e01e52cd…9436`): stamp grids count toward the 400; no new `??` in tools/art-bake; read indexes through `at()`. QA's ART1d3 review (`docs/qa/step-art1d3-r1-review.md`, on the base): no plant anchor is a substring of another plant's anchor.
- The ART1a–ART1d3 guides (on main): all their rulings stand.
- Format: none read or written. No `map.tile` or tile-size change. Nothing in `src/core` or `src/sim`; nothing game-specific anywhere outside `tools/art-bake/`.
- This step's kit: `handoff/steps/tests/step-art1e-ground/` (14 files plus `SHA256SUMS`, sha256 `3fbecfb65d06a535f1e8cdb78d55f6bfc686747ee6a6a5badc3abb51b329b59d`). The earlier ART1 kits stay on main.
Read first: `handoff/steps/tests/step-art1a-bake-core/ref/styles-code/b-r2/style_b2.py` (`ground`, L40–L80: the grass, path, water and bank terms this step ports), `common.py` (`hash2`, `smin`, `sstep`, `clamp`), `b-r3/stamps.py` (`FLOWER`, L203–L238) and `b-r3/style_b3.py` (the FLOWER legend `FLC`, L163–L164); then the kit's `ref/ref-art1e.py`, which is the exact spec.

Kit: r2, 2026-12-02 (QA must-fix: Ruling 3 and OQ6 list the b-r2 numbers changed for periodicity; r1 is in `art1e-r1/`; the trial on 15b02d16 is in `art1e-on-15b02d16/`). Trial commit `60d5f03f09c84ecca852ae57e8a2c2df44c45406` on `0c8cd0b8` (tree `5d833671fa3cc42ed3f253febbb0880d46c3675a`). Checked on a fresh GitHub clone at `0c8cd0b8`: the trial patch applies with `git am` and gives that tree. Green **1238 pass, 0 fail** (base 1229), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053). Plants **40/40** caught; ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25 still caught. The bake is unchanged (manifest hash `7ae71cfa…`). Counted **333** lines, the FLOWER grid included (limit 337). The `git am` commit differs from the trial commit by committer date only; the tree is identical.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After ART1e, `tools/art-bake/ground.ts` draws the B ground as square tiles at 32 and 48 px: grass, grass with flowers, path, pond (2 water frames) and bank, plus the 47 blob edge tiles for path on grass and for pond (water inside a bank rim) on grass, both water frames. Every tile is seamless with its neighbours and pixel for pixel the same as the kit's Python reference. The bake CLI, RECIPES and the manifest do not change. Nothing changes in the app. ART1 is then complete; ART2 packs the sheets.

## Where step-art1e-ground sits (placement card)
1. No screen: a bake library only. Lives at: nothing in the app · tap path: none.
2. Changes or replaces: `tools/art-bake/` only (2 new files) and one new test.
3. Seen at once: nothing.
4. Data path: nothing written (no CLI change) · read by Test/play: nothing · demo data: unchanged · pictures: none committed (the kit's PNGs are the reference).
5. Usable on landing: no screen.
6. Proof: the shipped test's pins against `ref/ref-art1e.py`.

## Rulings
1. **All earlier rulings stand.** ART1e imports `at`, `band`, `clamp`, `hash2`, `sstep` (blocks.ts), `PALETTE`, `stepOf` (palette.ts), `Tile`, `Legend` (sprite.ts) and `G`, `Stamps` (stamps.ts), and edits none of them.
2. **The reference is the kit's `ref/ref-art1e.py` (EA ruling).** The B baseline ground is one whole-map picture (art-style L77), so there is no frozen per-tile Python to port. The ref takes b-r2 `style_b2.ground`'s grass, path, water and bank terms and moves them into one tile's base px (`X = x / (T/32)`, `u = (x + 0.5)/T` in tile units). It drops the map-wide terms (sun, vignette, wash, cast shadow): those are engine passes (art-style L53–L57). Colours are the frozen r6b ramps (`S["ramps"]`, equal to `palette.json`).
3. **Seamless noise (EA ruling).** The value noise is periodic over one tile (lattice index mod `32/sc`; scales 16 and 8 base px) and is **not** seeded, so every tile and every seed variant continues its neighbour's macro field. Per-pixel hash terms (grain, ticks, specks, pebbles, jitter) take the seed as `s + 101·seed`. The neighbour reads (the tick shadow one row up, the speck one px left, the pebble one row up) wrap inside the tile.
Other b-r2 numbers also changed for periodicity: macro fbm scale 70 → 16; path fbm 9 → 8; water fbm 30 → 16; ripple `Y*0.9` → `Y*π/4`; ripple sway `sin(X*0.11)` → `sin(X*π/16)` (~1.8× faster); bank band `0 ≤ d < 0.22` outside the water → `BW` 0.16 inside the hole. (`1.5*fbm*6` = `9*pfbm` is equal, no change.)
4. **blob47 (EA default, open question 1).** Mask bits N=1, NE=2, E=4, SE=8, S=16, SW=32, W=64, NW=128 (bit set = that neighbour is the same terrain). A corner bit counts only when both edges beside it are set (`blobMask` drops the rest). `BLOB47` = the 47 masks with `blobMask(m) === m`, ascending (project-format §6.2). `edgeTile` throws for any other mask. Mask 255 is the plain path or pond tile.
5. **Edge shapes.** Each tile's grass "holes" are, in tile units, a strip per unset edge (inset `M = 0.1875`, running `E = 2` past the tile) and a corner notch (M × M) per unset corner whose two edges are set; `d` = `smin` (K = 0.2) of the box distances. **Path:** dirt where `-d + (h9 − 0.5)·0.06 < 0`, its rim 0.3 darker within 0.07. **Pond:** `d' = -d + (h21 − 0.5)·0.03`; water where `d' < −0.16`, bank where `−0.16 ≤ d' < 0`, the lee darkening from the holes offset by (0.14, 0.18). The water depth saturates at 0.4 tile units (`clamp(-dw / 0.4)`; b-r2's map used 1.1 map units), so a hole that only one side of a seam can see (≥ 0.76 away) never shows.
6. **Water frames.** Frame f ∈ {0, 1} adds `f·π` to the ripple phase and uses sparkle seed `36 + f`. Frame 0 is the still (project-format §6.2).
7. **Flowers.** The `flowers` tile is the grass tile plus two b-r3 `FLOWER` tufts: tuft `floor(h(n, 0, 90)·3)` at x `floor(h(n, 1, 90)·(T − w + 1))`, y `floor(h(n, 2, 90)·(T − h + 1))`, for n = 0, 1. `FLOWER` goes in `stamps-flower.ts` **byte for byte** from `b-r3/stamps.py` L203–L238 (its comment line included; the ref loads stamps from the b-r6b path, but the FLOWER sha equals b-r3's); its JSON sha256 (`{"32", "48"}`) is `1203ba58c483ca2c73de8834b08e0b4e0dc43040e28e58778b60a9f6ed10245d`. Legend `FLOWER_LEG`: g/G/d → grass 5/6/2, p/P → petal_pink 1/2, w → fl_white 0, u/U → petal_purple 1/2, **y → glow 1** (style_b3's `#f2d050` is in no ramp; glow 1 is `#f2c45a`; open question 2). The b-r2 single-pixel specks map to petal_pink 1, fl_white 0 and petal_purple 1 (open question 3).
8. **Paint ramps (P2 + A3).** `paintRamps()` returns the §6.2.5 keys from `PAINT_SOURCE`: grass ← grass, dirt ← dirt, stone ← stone, rock ← stone, water ← water, **bloom ← petal_pink** (A3, final); each 2–8 steps or it throws. Storing them in a style is F3b's (open question 5).
9. **No RECIPES, manifest or CLI change (EA default, open question 4).** Ground tiles are not sprites (no foot, no shadow, no `k`), so they stay out of RECIPES; the manifest hash stays `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0` and no earlier test changes. The layout-v1 sheet and its manifest row are ART2's.
10. **`linspace` is untouched**: ART1e does not call it, so `linspace(a, b, 1)` (returns `[b]`) stays a carry.
11. **Python reference** (optional; the pins are literals): `PYTHONDONTWRITEBYTECODE=1 python3 handoff/steps/tests/step-art1e-ground/ref/ref-art1e.py [png-dir]` from the repo root prints `ref/expected/ref-art1e.json` byte for byte and writes the 10 PNGs in `ref/expected/` (plain sheets, the two edge sheets per frame, and a 12 × 8 demo map).
12. **The kit's bytes are not counted**: `handoff/steps/tests/step-art1e-ground/` is pushed by CoS. Copy only the shipped test, verbatim; it counts.

## Files to create or change
- create `tools/art-bake/stamps-flower.ts` (FLOWER, FLOWER_LEG; Ruling 7)
- create `tools/art-bake/ground.ts` (Rulings 2–9)
- create `tests/tools/art1e-ground.test.ts` (the kit's file verbatim)
(Nothing else. An extra file must be named and justified in the Decisions note, or it is a REJECT.)

Size: the trial changes **333** lines (+333/−0) in 3 files against its base, counted with `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json'`. **The FLOWER grid lines count** (QA ruling, `docs/qa/step-art1c-kit-review.md`).

| File | + | − | Trial / cap |
|---|---|---|---|
| `tools/art-bake/stamps-flower.ts` | 40 | 0 | 40 / 40 |
| `tools/art-bake/ground.ts` | 196 | 0 | 196 / 200 |
| `tests/tools/art1e-ground.test.ts` | 97 | 0 | 97 / 97 |
| **Total** | 333 | 0 | **333 / 337** (ART1e's limit is the caps' sum) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap. `stamps-flower.ts`'s cap is exact: its grid rows are the Python's rows, one per line.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/stamps-flower.ts
export const FLOWER: Stamps; export const FLOWER_LEG: Legend;
// tools/art-bake/ground.ts
export type Plain = "grass" | "flowers" | "path" | "pond" | "bank";
export type EdgeKind = "path" | "pond";
export type TileArt = { readonly size: Tile; readonly mat: string[]; readonly step: number[] };
export const BIT = { N: 1, NE: 2, E: 4, SE: 8, S: 16, SW: 32, W: 64, NW: 128 } as const;
export const blobMask = (mask: number): number => …;
export const BLOB47: readonly number[];
export function edgeTile(kind: EdgeKind, mask: number, T: Tile, f = 0, seed = 0): TileArt;
export function plainTile(kind: Plain, T: Tile, f = 0, seed = 0): TileArt;
export function tileRgba(art: TileArt): Uint8Array;
export const PAINT_SOURCE = { grass: "grass", dirt: "dirt", stone: "stone", rock: "stone", water: "water", bloom: "petal_pink" } as const;
export function paintRamps(): Record<keyof typeof PAINT_SOURCE, readonly string[]>;
```
`mat`/`step` are row-major, `T × T`; `tileRgba` is opaque RGBA. Bodies are yours inside the caps if the pins and plants hold. Float order matters for pixel parity: keep the ref's evaluation order and use `Math.sqrt(ax * ax + ay * ay)`, not `Math.hypot`.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
None. RECIPES and the manifest are unchanged (Ruling 9), so no earlier test's keys, rows or hashes move.

## Tests that prove it is done
Copy `handoff/steps/tests/step-art1e-ground/tests/tools/art1e-ground.test.ts` to `tests/tools/art1e-ground.test.ts` **verbatim** (sha256 `de73ebb25b58dd2347e07bc42e1e8f2601494f544ba845e82f8003f842f8d085`, 97 lines). 9 tests:
- "BLOB47 is the 47 blob masks in ascending order, corners only beside two set edges"
- "the plain tiles match the ref at 32 and 48 px"
- "the path and pond edge sets (47 masks, both water frames) match the ref"
- "a seed gives a different grass tile, pinned"
- "the b-r2 flower specks split pink, white and purple at 0.4 and 0.7, counted over 64 seeds of the 32 px grass"
- "mask 255 is all path or water; mask 0 keeps a grass rim round a dirt or water middle"
- "edge tiles refuse a mask that is not in BLOB47, and the water frames differ"
- "the paint ramps are the palette ramps, rock reads stone and bloom reads petal_pink"
- "FLOWER is the frozen b-r3 grid and every mark has a legend colour"
Floor: **1229 + 9 = 1238**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art1e-ground/plants-art1e.py` (sha256 `e45a5f0127e7afc37490820a65bae898a25968c1f67d2807dec735aaaf4b622c`, 65 lines), run from the repo root on a clean ART1e tree: **40/40 caught**. They are: G1 the edge inset changed; G2 the hole strips cut short; G3 the edge corner rounding changed; G4 the pond bank wider; G5 a corner bit kept beside one set edge; G6 the seed stride changed; G7 the noise no longer one tile periodic; G8 the noise blend term flipped; G9 the octave seed stride changed; G10 the grass base light changed; G11 the grass tick shadow read from below; G12 the tile wrap off by one; G13 more flower specks; G14 the speck colour split moved; G15 one FLOWER stamp, not two; G16 the stamp pick skips the third tuft; G17 the path rim wider; G18 the path edge jitter larger; G19 fewer pebbles; G20 the water lee offset swapped; G21 the second water frame a quarter phase; G22 the sparkle seed shared by both frames; G23 the bank reaches past the edge; G24 the water deepens slower; G25 the bank shade lighter; G26 a notch cut at a filled corner; G27 the east strip under the west bit; G28 a mask outside BLOB47 accepted; G29 rock reads the dirt ramp; G30 a paint ramp cap of 1 step; G31 the alpha not opaque; G32 the plain bank tile read as a rim; G33 the water quantised to 6 steps; G34 the grass quantised to 7 steps; G35 the path quantised to 5 steps; G36 the pixel centre moved; G37 the yellow eye reads glow 2; G38 a FLOWER cell changed; G39 a tile step read with a ?? default; G40 a stamp read with a ?? default. Two of them (the law-12 `??` plants) are caught by ART1c1's `??` fence test, which the script runs for those plants. The script asserts that no anchor is a substring of another. On this tree ART1d3's plant script must still catch 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.

## Plant anchors (quoted exactly; each appears exactly once in its file, and none is a substring of another)
- `tools/art-bake/ground.ts`: ``const M = 0.1875;`` · ``const E = 2;`` · ``const K = 0.2;`` · ``const BW = 0.16;`` · ``has(mask, a) && has(mask, b) ? m`` · ``s + 101 * c.seed`` · ``Math.floor(32 / sc)`` · ``(a - b - d + e) * sx * sy`` · ``s + o * 31`` · ``0.54 + 0.2 * macro`` · ``tick(c, x, wrap(c, y - 1))`` · ``(v + c.T) % c.T`` · ``h(c, x, y, 77) > 0.9985`` · ``if (col < 0.4) return`` · ``for (const n of [0, 1])`` · ``h(c, n, 0, 90) * 3`` · ``pd > -0.07 ? pL - 0.3`` · ``9) - 0.5) * 0.06`` · ``13) > 0.35`` · ``u - 0.14, v - 0.18`` · ``+ f * Math.PI)`` · ``36 + f) > 0.985`` · ``d < 0 ? ["bank"`` · ``clamp(-dw / 0.4, 0, 1)`` · ``0.45 * sstep(0.12, 0, db)`` · `` && !has(mask, at(CORNERS, i)[0])`` · ``[BIT.E, [1 - M`` · ``if (blobMask(mask) !== mask) {`` · ``rock: "stone"`` · ``hexes.length > 8`` · ``, 255], i * 4`` · ``bankL(c, x, y, 9)`` · ``lee, f), 7)`` · ``band(L, 8)`` · ``band(pathL(c, x, y, pd), 6)`` · ``const u = (x + 0.5) / T;`` · ``at(art.step, i)`` · ``at(FLOWER[T], Math.floor(``
- `tools/art-bake/stamps-flower.ts`: ``y: ["glow", 1]`` · the whole line ``pyPyp``

## Example
`node tools/art-bake/bake.ts /tmp/b 32 48` prints the same twenty-six lines as on the base and `/tmp/b/manifest.json` keeps `"hash": "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0"`. In code: `tileRgba(plainTile("grass", 32))` has sha256 `6bb439aef6aa11248cbf25e74b0a2a2207ad25032802400816007aee46a18767`; the 47 `edgeTile("pond", m, 48, 1)` tiles, concatenated in `BLOB47` order, `e2fe195402ab911e6341a1025e56b33e49daa2b0a61bf112d17f8096b0d2eff2`. The kit's `ref/expected/demo-map-48.png` shows a looping path and an L-shaped pond on grass, built from a 12 × 8 logic grid with these tiles: no seam shows between tiles; the path has a dark dirt rim, the pond a brown bank, a light shore line and darker deep water.

## Decisions note: what to name
- Any helper you add (inside the caps); how you produced the FLOWER rows (by hand or a throw-away script; the grid sha256 must hold).
- Constants (law 12): M, E, K, BW, the 0.4 depth scale, the lee offset (0.14, 0.18), the jitters (0.06, 0.03), the rim (0.07, 0.3) and every b-r2 term's numbers are the ref's.
- That nothing reads `ref/` at test time.

## Do not touch
- All earlier ART1 code (`bake.ts`, `blocks.ts`, `palette.ts`, `palette.json`, `png.ts`, `rng.ts`, `sprite.ts`, `stamps*.ts`, `recipes/**`) and every earlier test.
- `src/**`, tools/maker, tools/play-stage, tools/export, tools/apk, tools/pixel-suite, the root package.json or package-lock.json, docs/maker/**, data/, fixtures/, any smoke, any kit folder, painter-proto and ui-shell. No dependency, committed PNG or file under `handoff/`. No Math.random, Date, performance or getRandomValues in tools/art-bake.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1238** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- [ ] The shipped test is byte-identical to its listed sha256; all the plant scripts in "How a planted bug is caught" catch every plant.
- [ ] `node tools/art-bake/bake.ts /tmp/b 32 48` prints the lines and the hash in Example; `cd handoff/steps/tests/step-art1e-ground/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the 3 files in Files (plus `handback/**`).
- [ ] Each file within its cap; at most **337** counted lines, the grid included (trial 333).
- [ ] `grep -rn '??' tools/art-bake` shows only the 8 allowed lines (law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script), § Port check (the bake lines and the hash, unchanged), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- The layout-v1 ground sheet, its manifest row, more variants and the 8-frame water: **ART2** (with DSK's three F3b points, plan L161).
- The editor brush that computes masks and writes `tiles` (DSK art-f3 A2): F3b.
- `linspace(a, b, 1)` returns `[b]`: fix only when a second caller needs it.
- The four smokes' trailing spaces and the maker UI carries: **still open**, as in ART1b2.

## Out of scope
- Any screen, project, format, play or maker change. Any new art beyond the ground.

## Open questions
1. (DSK) blob47 bit order. project-format fixes "the 47-mask blob set in ascending mask value" but not which neighbour is which bit. EA default: N=1, NE=2, E=4, SE=8, S=16, SW=32, W=64, NW=128, corners only beside two set edges (Ruling 4). ART2's sheet order depends on it.
2. (UX/DSK) The FLOWER yellow eye: style_b3's `#f2d050` is in no ramp; EA maps it to `glow` 1 (`#f2c45a`) rather than adding a ramp (P1: palette.json is the single source).
3. (UX) The b-r2 single-pixel specks' colours (b-r2 used free RGB): EA maps them to petal_pink 1, fl_white 0 and petal_purple 1.
4. (DSK) Ground stays out of RECIPES and the manifest (Ruling 9); the sheet and its manifest row are ART2's.
5. (DSK) `paintRamps()` only returns the keys; writing them into a style version is F3b's.
6. (UX, EA ruling) Seamless unseeded periodic macro noise and the 0.4 depth scale (Rulings 3 and 5) differ from the one-picture baseline by design; also macro fbm scale 70 → 16; path fbm 9 → 8; water fbm 30 → 16; ripple `Y*0.9` → `Y*π/4`; ripple sway `sin(X*0.11)` → `sin(X*π/16)` (~1.8× faster); bank band `0 ≤ d < 0.22` outside the water → `BW` 0.16 inside the hole (`1.5*fbm*6` = `9*pfbm` is equal, no change). The CEO's ART2 eye pass judges the look.
7. (UX) Dropped map-wide terms (sun shafts, vignette, wash, cast shadows) wait for the engine passes (art-style L53–L57).
