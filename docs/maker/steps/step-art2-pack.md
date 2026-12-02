# step-art2-pack: the first art pack's core: the ground tileset (grass, path and pond with blob47 edges, 8 water frames) and the objects (two oaks, the red house) as committed PNGs plus pack-manifest.json (maker overhaul plan ART2, part a)

Step id: step-art2-pack          Revision: r1 (EA kit, 2026-12-02)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main at **`8826c473558ad43bc70aec9267a997b70cd8cb2b`** (tree `88084f57f8e5d57129b985fe381a8f1bd6fb2556`): ART1e's merge `0dc9ec98005416c15eab66109f60c4648410fd1d` (PR #128, tree `849a766a`) plus the docs-only ART1e record, README row 48, QA r1 review and QA record review. ART1 is complete there.
Branch: step/step-art2-pack-r1-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art2-pack-r1-chatA` (that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions). The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art2-pack/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` (plan r9a, sha256 `a688e5ef…f29b`): **L80** (the ART2 row: six ground tiles with edges, animated water, 2 trees, a house, the 6 units; art scripts 200–300 plus PNGs at 0), **L88** (order: … ART1e → ART2 → F3a), **L157** (ART2's committed PNGs are the master copy of the pack), **L158–L162** (§ (g): blob47 and the existing kinds, DSK's three F3b points, the CEO's 390 px gate), **L176** (name `tools/art-bake/pack-manifest.json` as generated so it doesn't count), EA-7.1 (L406 on: the rig in `tools/art-bake/`, the manifest's path, sha256, size, frame grid and clips).
- `docs/maker/data/project-format.md` (sha256 `7d89c4f4…b06e`) §6.2: AssetMeta `kind` `tileset` / `sprite`, `tile`, `grid`, `tileProps {anim, logic}`, `anchor {x, y, units: "px"}`, `clips[] {name, frames, ms}`; §6.2.2 sheet layout v1 (cells row-major, order terrain → variant → mask → frame, frame 0 is the still, `blob47` = the 47 masks ascending; no autotile is one mask).
- The catalogue's built-in tile types (`data/templates/demo.tileproj/catalogue/slice.json`): `floor`, `water`, `path` (L45: walkable, not buildable).
- `handoff/dsk-rulings/2026-11-27-art-f3.md` (sha256 `e4d35f66…5845`) A2: masks are computed by the editor brush, never stored; so the pack lists its masks and F3b's brush picks them. `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md` (sha256 `6d68d7ca…ddf6`): the shadow shapes are y-down from the foot, carried as-is.
- The ART1a–ART1e guides (on main): all their rulings stand. ART1e's guide (`docs/maker/steps/step-art1e-ground.md`, sha256 `fcf0bb99…6453`) is the ground; QA's ART1e r1 review (`docs/qa/step-art1e-r1-review.md`, sha256 `e96068ca…142f`) L35 and the ART1e record (`docs/rebuild/step-art1e.md`, sha256 `b56ba2fc…b1e3`) L66 give this step's ground.ts carry: the two throw messages regain context (`edgeTile` names the mask, `paintRamps` the key and source).
- Format: read only (§6.2 shapes). Nothing in `src/core` or `src/sim`; nothing game-specific outside `tools/art-bake/`. No app, maker, play, export, data or fixture change: F3a/F3b bring the pack in.
- This step's kit: `handoff/steps/tests/step-art2-pack/` (5 files plus `SHA256SUMS`, sha256 `92db348614c49b1d54482086feb34c02768052eebb828081f61e434b86a6e869`).
Read first: `tools/art-bake/ground.ts` (ART1e), `bake.ts` (`bakeOne`), `recipes/oak.ts`, `png.ts`; then the kit's `ref/ref-art2.py`, which is the exact spec of the ground sheet, and the shipped test.

Kit: r1, 2026-12-02. Trial commit `9c84c5d057c96fa44233f661159a523cb50116d2` on `8826c473` (tree `a145f64d6ad8e223207d6f48009afe7f60e616ad`). Checked on a fresh GitHub clone at `8826c473`: the trial patch applies with `git am` and gives that tree. Green **1244 pass, 0 fail** (base 1238), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053). Plants **36/36** caught; ART1e's 40/40, ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25 still caught. The bake is unchanged (manifest hash `7ae71cfa…`). ground.ts with 2 frames is call-for-call equal to the base's (1095 cases). Counted **267** lines (limit 280), `pack-manifest.json` generated and not counted. The `git am` commit differs from the trial commit by committer date only; the tree is identical.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After ART2a, `node tools/art-bake/pack.ts` writes the first pack into the repo at 32 px: `tools/art-bake/pack/ground-32.png` (one tileset: grass with 2 variants, path and pond each with the 47 blob edge masks, pond with 8 water frames, in sheet layout v1 order), `oak-400-32.png`, `oak-417-32.png` and `house-red-32.png` (sprites), and `tools/art-bake/pack-manifest.json`, which says for each file what F3 writes into AssetMeta. The PNGs are committed and are the master copy (plan L157). The shipped test re-bakes everything in memory and checks the committed files against it. Units and the other terrains are ART2b (Ruling 1). Nothing changes in the app.

## Where step-art2-pack sits (placement card)
1. No screen: a bake script and its output. Lives at: nothing in the app · tap path: none.
2. Changes or replaces: `tools/art-bake/` (1 new script, `ground.ts` widened, 1 package script) and one new test.
3. Seen at once: nothing.
4. Data path: writes `tools/art-bake/pack/*.png` and `tools/art-bake/pack-manifest.json` (committed) · read by Test/play: nothing yet (F3b) · demo data: unchanged · pictures: ground-32, oak-400-32, oak-417-32, house-red-32.
5. Usable on landing: no screen.
6. Proof: the shipped test's pins against `ref/ref-art2.py` and the ART1c2/ART1d2 sprite pins; the master-copy test.

## Rulings
1. **ART2 splits (EA ruling; plan L80's estimate re-sized).** ART2a (this step) is the pack core: everything with frozen art. **ART2b** adds the 6 demo units (Knight, Archer, Cleric, Wolf, Villager, Merchant) with idle and walk in 4 facings, and the other terrains to six, after the open rulings (Open questions 1–3): there is no frozen art for back or side views, walk cycles, an archer, cleric or wolf, or a stone or rock ground. ART2b appends to `pack.ts` and the manifest; nothing here moves.
2. **Where the pack lives (EA ruling, EA-7.1).** The committed master copy is `tools/art-bake/pack/` plus `tools/art-bake/pack-manifest.json`, written by `node tools/art-bake/pack.ts [dir]` (default: `tools/art-bake/`). The bake's `out/` stays gitignored and unchanged. F3 copies the pack into `data/templates/demo.tileproj/assets/` and the fixtures; that is not this step. **`tools/art-bake/pack-manifest.json` is a generated file and does not count toward the limit (plan L176).**
3. **32 px only (EA-7.3).** `map.tile` and Test's 16 px stay as they are (DSK point 3, F3a).
4. **The ground sheet (sheet layout v1, project-format §6.2.2).** Cells are 32 × 32, row-major, **16 columns**, no padding; order terrain → variant → mask → frame. Terrains in order: `grass` (variants `grass`, `flowers`; 1 mask, 255; 1 frame), `path` (1 variant; the 47 `BLOB47` masks ascending; 1 frame), `pond` (1 variant; the 47 masks; **8 frames**). That is 2 + 47 + 376 = 425 cells, 27 rows, 512 × 864 px; the 7 unused cells are transparent (alpha 0). A cell's index is `offset + (variant × masks + mask ordinal) × frames + frame`; offsets 0, 2 and 49. The blob47 bit order is ART1e's (N=1 … NW=128; still open, ART1e OQ1).
5. **Water frames (EA ruling).** Frame `j` of `n` (2–8) has ripple phase `(2j / n)·π` and sparkle seed `36 + j`. `n` defaults to 2, so `edgeTile` and `plainTile` with no frame count are exactly ART1e's (frame 1 = phase π). The pack uses `n = 8`, each frame **150 ms** (the `motion.cycle` default, project-format §6.2) as clip `ms[]`. Frame 0 is the still. `edgeTile` throws for a frame count outside 2–8 or a frame that isn't a whole number from 0 to n − 1.
6. **tileProps and clips.** Only frame 0 of each (terrain, variant, mask) is paintable, so `tileProps` has 96 entries keyed by that index: `logic` `floor` (grass), `path` (path; the built-in L45 type) and `water` (pond); each pond entry also has `anim: "pond-<mask>"`. `clips` has the 47 pond clips `{name: "pond-<mask>", frames: [8 indexes], ms: [150 × 8]}` in `BLOB47` order. No `fps`.
7. **The objects (EA ruling: 2 trees and a house).** The two village oaks ART1c2 pinned, `oak(32, 400)` and `oak(32, 417, 0.92)`, and `bakeOne("house-red", 32)`; pixels unchanged. Each is a `sprite` with `anchor {x, y, units: "px"}` = the sprite's foot, its `k`, and its shadow shapes (y-down, as the bake manifest carries them). Shadows aren't drawn into the PNGs.
8. **pack-manifest.json.** `JSON.stringify(…, null, 1)` plus a newline: `{pack: "B r6b", tile: 32, layout: "v1: terrain, variant, mask, frame", script: {file: "tools/art-bake/pack.ts", sha256}, assets: [...]}`. Each asset row is what F3 writes into AssetMeta (`kind`, `tile`, `grid`, `tileProps`, `clips`, `anchor`) plus `file`, `w`, `h`, `rgbaSha256` (the decoded pixels), `pngSha256` and `bytes` (the committed file), the tileset's `terrains` (name, logic, offset, variants, masks, frames) and each sprite's `name`, `recipe`, `k` and `shadow`. Key order as in Interfaces. No `origin` or `credit` (DSK point 1).
9. **The master copy is checked, not trusted.** The shipped test decodes each committed PNG (filter 0 rows, which `png.ts` writes) and compares its pixels to the in-memory bake, and rebuilds `pack-manifest.json` byte for byte from the committed PNG bytes and `pack.ts`'s own sha. So any edit to `pack.ts`, `ground.ts`'s water or a recipe needs `node tools/art-bake/pack.ts` re-run and the PNGs and manifest re-committed. PNG bytes come from Node's zlib at level 9 (`png.ts`); the test never re-encodes, so a zlib change can't break it.
10. **ground.ts: water frames and the ART1e carry.** `edgeTile(kind, mask, T, f = 0, seed = 0, frames = 2)`; the frame count rides in the tile context (`Ctx.n`), the ripple reads `f = (frame × 2) / n`, and the sparkle moves into a one-line `spark` helper (seed `36 + f`). The throw messages regain context (QA's ART1e r1 review L35, record L66): `art-bake: edge mask <mask> is not a BLOB47 mask` and `art-bake: paint ramp "<key>" (palette ramp "<source>") is not 2-8 steps`. **Every ART1e plant anchor stays verbatim and occurs once** (in particular ``+ f * Math.PI)``, ``36 + f) > 0.985``, ``lee, f), 7)``, ``if (blobMask(mask) !== mask) {`` and ``hexes.length > 8``): ART1e's plant script must still catch 40/40.
11. **The bake is unchanged.** No change to `bake.ts`, RECIPES or its manifest; `node tools/art-bake/bake.ts /tmp/b 32 48` still prints the same 26 lines and hash `7ae71cfa…`.

## Files
| File | Change |
|---|---|
| `tools/art-bake/pack.ts` | new: the pack script (Interfaces) |
| `tools/art-bake/ground.ts` | Ruling 10 only |
| `tools/art-bake/package.json` | add `"pack": "node pack.ts"` to `scripts` (one line) |
| `tests/tools/art2-pack.test.ts` | new, the shipped test verbatim |
| `tools/art-bake/pack/ground-32.png`, `oak-400-32.png`, `oak-417-32.png`, `house-red-32.png` | new, written by `pack.ts` (binary, count 0) |
| `tools/art-bake/pack-manifest.json` | new, written by `pack.ts` (**generated, not counted**) |

## Size
Counted = `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'`, added + deleted.

| File | Trial counted | Cap |
|---|---|---|
| `tools/art-bake/pack.ts` | 112 | 120 |
| `tools/art-bake/ground.ts` | 25 (+15 −10; 205 lines) | 30, file ≤ 210 lines |
| `tools/art-bake/package.json` | 2 | 2 |
| `tests/tools/art2-pack.test.ts` | 128 | 128 (exact) |
| PNGs (4) | 0 | 0 |
| **Total** | **267** | **280** (the caps' sum; plan ART2 200–300) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/pack.ts
export const PACK_TILE: Tile = 32;
export const COLUMNS = 16;
export const WATER_FRAMES = 8;
export const WATER_MS = 150;
export type Terrain = { readonly name: string; readonly logic: string; readonly offset: number; readonly variants: readonly string[]; readonly masks: readonly number[]; readonly frames: number };
export type Clip = { readonly name: string; readonly frames: readonly number[]; readonly ms: readonly number[] };
export type TileProp = { readonly logic: string; readonly anim?: string };
export type PackImage = { readonly file: string; readonly w: number; readonly h: number; readonly rgba: Uint8Array };
export type TilesetRow = { readonly file: string; readonly kind: "tileset"; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly tile: { readonly w: number; readonly h: number }; readonly grid: { readonly columns: number; readonly rows: number }; readonly terrains: readonly Terrain[]; readonly tileProps: Readonly<Record<string, TileProp>>; readonly clips: readonly Clip[] };
export type SpriteRow = { readonly file: string; readonly kind: "sprite"; readonly name: string; readonly recipe: string; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly anchor: { readonly x: number; readonly y: number; readonly units: "px" }; readonly k: number; readonly shadow: readonly Shadow[] };
export type Row = TilesetRow | SpriteRow;
export type Pack = { readonly images: readonly PackImage[]; readonly rows: readonly Row[] };
export function groundSheet(): { readonly image: PackImage; readonly row: TilesetRow };
export function buildPack(): Pack;                                        // images[i] ↔ rows[i]: ground, oak-400, oak-417, house-red
export function packManifest(rows: readonly Row[], pngs: readonly Buffer[]): string;   // the manifest text; pngs[i] = rows[i]'s PNG bytes
export function writePack(dir: string): string;                           // writes <dir>/pack/*.png and <dir>/pack-manifest.json, returns the manifest
// tools/art-bake/ground.ts (only this signature changes)
export function edgeTile(kind: EdgeKind, mask: number, T: Tile, f = 0, seed = 0, frames = 2): TileArt;
```
Asset `file`s are relative to `tools/art-bake/` (`pack/ground-32.png`, `pack/<name>-32.png`). Each manifest asset is its row with `pngSha256` and `bytes` appended. Run as a script, `pack.ts` writes the pack (into `process.argv[2]`, else its own folder) and prints one line per asset: `<file> <w>x<h> <rgbaSha256>`. Bodies are yours inside the caps if the pins and plants hold.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
None. ART1e's test still passes as is (its `/not a BLOB47 mask/` matches the new message; it never calls the frame count).

## Tests that prove it is done
Copy `handoff/steps/tests/step-art2-pack/tests/tools/art2-pack.test.ts` to `tests/tools/art2-pack.test.ts` **verbatim** (sha256 `4cf98121b598adb82a6952ebefc2d1803ab34d0113616dda1158e1734b4c4783`, 128 lines). 6 tests:
- "the ground sheet is grass (2 variants), then path and pond (47 masks), pond with 8 frames, packed 16 across, and matches the ref"
- "only frame 0 of each cell is paintable: tileProps carry logic, and each pond cell's anim names its 8-frame clip"
- "the 8 water frames match the ref, frame 0 is ART1e's still, and 2 frames stay ART1e's pair"
- "the objects are the two village oaks and the red house, pixel for pixel the ART1 bakes, anchored at the foot"
- "the committed PNGs are the master copy: each decodes to the rebuilt pixels, and pack-manifest.json is regenerated byte for byte"
- "edge tiles name the bad mask or frame, and the paint ramps name the bad key (ART1e carry)"
Floor: **1238 + 6 = 1244**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art2-pack/plants-art2.py` (sha256 `1b866d6610337a92ff99961b6cadf60f34fedee1d086eb1bb9d2d1ae6d340839`, 64 lines), run from the repo root on a clean ART2 tree: **36/36 caught**. They are: A1 the sheet 15 columns wide; A2 4 water frames; A3 the water frames 120 ms; A4 the flowers variant dropped; A5 the path reads as floor; A6 the pond reads as floor; A7 the path with one mask; A8 another oak seed; A9 the second oak full size; A10 the slate house; A11 the flowers variant drawn as grass; A12 every pond frame the still; A13 the anim on frame 1; A14 the clip name without its dash; A15 the clip ms fixed at 100; A16 the static logic is the terrain name; A17 the terrain offset one late; A18 the last sheet row dropped; A19 the cells a pixel too close; A20 the anchor a pixel low; A21 the sprite file without its tile; A22 the unused cells not transparent; A23 the objects as images; A24 the manifest's pack name; A25 the manifest's sheet rows; A26 the phase over 8 frames always; A27 the sparkle the same every frame; A28 the frame count ignored; A29 9 frames accepted; A30 1 frame accepted; A31 a fractional frame accepted; A32 frame n accepted; A33 the mask message without the mask; A34 the ramp message without the key; A35 a sheet cell read with a ?? default; A36 a PNG read with a ?? default. Any `pack.ts` edit changes its sha in the manifest, so the script runs `pack.ts` plants with the master-copy test skipped (`--test-skip-pattern "master copy"`): each is caught by what it changes. The two law-12 `??` plants are caught by ART1c1's `??` fence test, which the script runs for those plants. The script asserts that no anchor is a substring of another. On this tree ART1e's plant script must still catch 40/40, ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.

## Plant anchors (quoted exactly; each appears exactly once in its file, and none is a substring of another)
- `tools/art-bake/pack.ts`: ``export const COLUMNS = 16;`` · ``export const WATER_FRAMES = 8;`` · ``export const WATER_MS = 150;`` · ``variants: ["grass", "flowers"]`` · ``name: "path", logic: "path"`` · ``name: "pond", logic: "water"`` · ``variants: ["path"], masks: BLOB47`` · ``oak(PACK_TILE, 400)`` · ``417, 0.92)`` · ``"house-red", () => bakeOne("house-red"`` · ``variant === "flowers" ? "flowers" : "grass"`` · ``mask, PACK_TILE, f, 0, t.frames)`` · ``tileProps[String(first)] = { logic: t.logic, anim: name };`` · ``const name = `${variant}-${mask}`;`` · ``() => WATER_MS)`` · ``tileProps[String(first)] = { logic: t.logic };`` · ``offset: cells.length,`` · ``Math.ceil(cells.length / COLUMNS)`` · ``(n % COLUMNS) * PACK_TILE`` · ``y: sprite.foot[1], units`` · ``const file = `pack/${name}-${PACK_TILE}.png`;`` · ``new Uint8Array(w * rows * PACK_TILE * 4)`` · ``kind: "sprite", name`` · ``tileRgba(at(cells, n))`` · ``sha(at(pngs, i))``
- `tools/art-bake/ground.ts`: ``const f = (frame * 2) / c.n;`` · ``|| spark(c, X, Y, frame) ?`` · ``k: T / 32, n };`` · ``frames > 8`` · ``frames < 2`` · ``!Number.isInteger(f) || `` · ``f >= frames`` · ``edge mask ${mask} is not`` · ``paint ramp "${key}" (``
- `tools/art-bake/pack-manifest.json`: ``"pack": "B r6b"`` · ``"rows": 27``
- And ART1e's 40 anchors in `ground.ts` and `stamps-flower.ts` stay verbatim (Ruling 10).

## Example
`node tools/art-bake/pack.ts` prints:
```
pack/ground-32.png 512x864 6af0dd94156dd903c90388bc0616fb8ce2a8324d89b6e882ab7ebb64af776016
pack/oak-400-32.png 50x69 43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0
pack/oak-417-32.png 46x64 55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
```
and leaves `git status` clean on a committed tree. Cell 49 is pond mask 0 frame 0 (ART1e's still, the first of its `pond47f0` set); cell 425 onwards is transparent. `node tools/art-bake/bake.ts /tmp/b 32 48` prints the same twenty-six lines as on the base and keeps `"hash": "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0"`. The kit's `ref/expected/ground-32.png` is the sheet; its pixels equal the committed `tools/art-bake/pack/ground-32.png`'s.

## Decisions note: what to name
- Any helper you add (inside the caps); how you checked the PNGs against the ref (the test does it; a one-off decode is fine, not committed).
- Constants (law 12): 16 columns, 8 frames, 150 ms, the oak seeds and scale, `"pack": "B r6b"` and the layout string are this guide's.

## What QA checks
- The Files list and nothing else (`git diff --name-only <base>`, plus `handback/**`); `pack-manifest.json` excluded from the count.
- `node tools/art-bake/pack.ts` on the branch rewrites the 4 PNGs and the manifest byte for byte (`git status` stays clean).
- ART1e's plant anchors untouched; ART1e's test unchanged and passing.
- Rule 8 and law 12 in `pack.ts` and the `ground.ts` diff; `at()` for index reads.
- That nothing reads `ref/` at test time.

## Do not touch
- All earlier ART1 code except `ground.ts` (Ruling 10) and `package.json` (one script): `bake.ts`, `blocks.ts`, `palette.ts`, `palette.json`, `png.ts`, `rng.ts`, `sprite.ts`, `stamps*.ts`, `recipes/**`, `.gitignore`; and every earlier test.
- `src/**`, tools/maker, tools/play-stage, tools/export, tools/apk, tools/pixel-suite, the root package.json or package-lock.json, docs/maker/**, data/, fixtures/, any smoke, any kit folder, painter-proto and ui-shell. No dependency. No file under `handoff/`. No committed PNG outside `tools/art-bake/pack/`. No Math.random, Date, performance or getRandomValues in tools/art-bake.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1244** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- [ ] The shipped test is byte-identical to its listed sha256; all the plant scripts in "How a planted bug is caught" catch every plant.
- [ ] `node tools/art-bake/pack.ts` prints the four lines in Example and leaves the tree clean; `node tools/art-bake/bake.ts /tmp/b 32 48` prints the base's lines and hash; `cd handoff/steps/tests/step-art2-pack/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the 9 files in Files (plus `handback/**`).
- [ ] Each file within its cap; at most **280** counted lines, `pack-manifest.json` excluded (trial 267).
- [ ] `grep -rnI '??' tools/art-bake` shows only the 8 allowed lines (law 12; `-I` skips the PNGs).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script), § Port check (the pack lines, and the bake lines and hash, unchanged), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- **ART2b:** the 6 units (idle and walk, 4 facings) and the terrains to six, after Open questions 1–3; then the CEO's eye on a 390 px map sheet (plan L162, at most 2 rounds).
- DSK's three F3b points (plan L161): the pack's origin and credit, how ground is worked out from painted terrain, `map.tile`.
- F3: copying the pack into `data/templates/demo.tileproj/assets/` and the fixtures; the editor brush that computes masks (DSK art-f3 A2): F3b.
- ART1e's carry (QA r1 review L35, record L66): the throw messages regain context: **done here** (Ruling 10).
- `linspace(a, b, 1)` returns `[b]`: fix only when a second caller needs it.
- The four smokes' trailing spaces and the maker UI carries: **still open**, as in ART1b2.

## Out of scope
- Any screen, project, format, play or maker change. Units, new terrains and any art without a frozen source.

## Open questions
1. (UX) The 6 units' art for ART2b: the demo's units are Knight, Archer, Cleric, Wolf, Villager and Merchant; the frozen art has a knight (blue/red), a boy and a farmer, front-facing, one pose each (and knight5's poses A–D, a pose study). Back and side views, walk cycles (frames per walk, fps) and an archer, cleric and wolf need art direction or a go to draw new art. Can left/right come from mirroring (project-format `noMirror`)?
2. (UX) "Six ground tiles": EA reads them as six terrains. Frozen ground exists for grass (+ flowers), path and pond (+ bank); which three more (the paint ramps also have stone, rock and bloom), and from what source?
3. (UX, EA default) The 2 trees are ART1c2's two village oaks (seed 400; seed 417 at 0.92). Alternatives: one oak and the bush, or recipes.py's `tiered`/`pine` trees (not ported).
4. (DSK, still open from ART1e OQ1) The blob47 bit order (Ruling 4): the sheet's mask order depends on it.
5. (DSK, F3b point 2) The pack lists each terrain's masks and offsets (Ruling 4, 8); F3b's brush computes the mask and writes `offset + mask ordinal × frames`. Confirm that, and that `tileProps` on frame-0 cells only is right for an uploaded (non-procedural) tileset.
6. (EA default) Water 8 × 150 ms as `clips[].ms` (Ruling 5); the CEO's eye pass judges the look.
