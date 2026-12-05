# step-f3b-pack: the ART2 pack in the demo template, a brush that keeps terrain edges right, and Simple blocks (maker overhaul plan F3, second part)

Step id: step-f3b-pack          Revision: r1 (EA kit, 2026-12-05)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`34e39997d1bbda67564b33600c9c0620f39e8c18`** (tree `117172b4256282363819aa13d3ec43a9fcdbb596`; this commit itself adds project-format r42, and its parent e565c2cb is the F4a record), plus CoS's docs-and-handoff-only kit push of this guide, the kit folder and the art-style patch. `git diff 34e39997 <kit-push> -- src tests tools data fixtures` is empty. Green on the base is **1298 pass, 0 fail**.
Branch: step/step-f3b-pack-r1-chatA, from the kit-push commit. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3b-pack-r1-chatA` only.
Hand-back location: in the repo, on that branch: handback/step-f3b-pack/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**: see Hand-back)
Re-base note (for CoS): if main moves before the go-line with docs-only commits, only the base sha above and the doc hashes in Depends on change; the code, the trial tree's code and every number in this guide stay.
Depends on (cited by sha, read only; builders never edit `docs/**`):
- Project format **r42**, `docs/maker/data/project-format.md` (sha256 `0bb0a01a697f7f88f8ca8f1ce8d589ae756398431b427e51b6ce5af5ee7b520f`, 4168 lines): **L12** (the r42 row), **L446** (ART2 pack import, D3: one manifest row is one AssetMeta; manifest-only keys are never stored), **L593–L598** (blob47 bit order N1 NE2 E4 SE8 S16 SW32 W64 NW128, a corner counts only when both its edges are set; uploaded tilesets: a type's cells are the `tileProps` indices whose `logic` is the type, ascending; 47·v cells are a blob47 set, D2), **L1751** (D1: `tileSizeDefault` `{used: 16}` info row when `settings.tileSize` is absent).
- DSK ruling `handoff/dsk-rulings/2026-11-27-art-f3.md` (sha256 `e4d35f6613fdf31ddc65c85089275fa6537d95372b5bd5afd370834f20845579`): A1 (asset entries and credit), A2 (tiles written at paint time, never derived at draw time), A3 (32 px in the template).
- The F3b placement card, UX + EA, 5 Dec 2026 (sha256 `d78afcd4feb1a79c4d46d06d5dd9219aed51f5094b38cc3d7bbe6c519ecdb035`): copied word for word under "Placement card" below, with UX's rulings U1–U9.
- `docs/maker/art-style.md` (sha256 `8f62dd2845df41e406f8fdfc7224075e8eef1cdb5a911649f66d585f9475fb94` on the base; `d9003c448a93db2a54002d47836d3b6334c51bf1d9dee0a1edb85b1d0f4ea2fd` after CoS's kit push applies the U8 patch to L16 in place, 78 lines both). Read L16 and L20 (whole-number zoom).
- The plan, `docs/maker/ux/maker-overhaul-plan.md` (sha256 `1824b283d90f96429be94d24683dc3da112ea22ff6bb615ff0502c0280c76e32`): L18 (the screen map), L24 (Simple blocks), § (d) L96–L103 (the placement card rule). The roadmap, `docs/maker/roadmap.md` (sha256 `27dc5742e940600797db80cb32e244bc823fa202e273d0df5b52205bd8fd6ba4`). The style-spec, `docs/maker/style-spec.md` (sha256 `a4a31d7f1411864c54f2ff722d7ab8f15d066f0ff670b0e0ef85d032532e30ab`): L72 (chip swatch 28 px).
- BUILD_GUIDE.md (sha256 `07e3254e967883823ad517af29438e415668b4c561f5d59a8ec891e39350196f`) L28, Law 12 (no silent defaults) and Rule 8 (one statement per line).
Read first: `tools/art-bake/pack-manifest.json` and `tools/art-bake/pack/` (read only), `fixtures/demo.tileproj/` (the generator's source), `tools/maker/map-pictures.ts` (`cellPictures`, `frame`), `tools/maker/stage.ts` (`cellsHtml`, `toolHtml`, `stageScreen`, `stageClick`: `s:fresh-go`, `s:cell` while painting, `s:paint:*`, `s:view`), `tools/maker/rooms.ts` (`r:apply` for resize), `tools/maker/asset-check.ts`, `tools/maker/home.ts` (`landOn`, `openId`, `mapPictures`), `src/project/load/read-project.ts` (`warns`), then this guide's Rulings and Files in full.
Kit: `handoff/steps/tests/step-f3b-pack/` (5 files plus `SHA256SUMS`, sha256 `351a5483b17f4d156407f4a8a37f4f6721fdc43608dcbe86f0b971fd6cc3941e`). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/tools/f3b-pack.test.ts` verbatim to the same path in the repo; the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
A game made from the demo template opens with the ART2 pack: grass, pond and rock on the map, and five kinds drawn on the maker map and in Test (the knight, the archer, two wolves, the villager and the merchant). The cleric is only in the template and the coherence composite. Painting a tile writes the right edge tile for that cell and its neighbours in the same tap. The coloured blocks with words move behind More → View → **Simple blocks** (Off by default, this session only). The Paint chips show each ground's picture. The maker authors data and the engine runs the rules: the template is plain project data written by a counted generator, and nothing at draw time guesses tiles.

## Where step-f3b sits
After F3a (picture plumbing, PR #137) and F4a (the tool bar), and after DSK's r42 (docs-only commit 34e39997). The CEO passed the ART2 look on 5 Dec (09:49 London, via CoS) with one worry, art style drift, which this step measures (Ruling 13) but never fails on. F3c follows F3b directly. F4b (footprints, placing the oaks and the house) comes later.

## Placement card (plan § (d); UX + EA, 5 Dec 2026, sha256 `d78afcd4…`, word for word except one box path in U6, elided per the no-local-paths rule and marked "[EA: …]")
~~~text
# F3b placement card (plan § (d)). UX lines 1–3 and 6 (Editor & UX Designer, 2026-12-05). EA lines 4–5 kept verbatim from PLACEMENT-CARD-DRAFT.md sha 31688c3c…3452.
1. Lives at: the stage editor map and Test (screen map, plan L18). Tap path from the stage editor: 0 taps (a game made from the demo template shows the pack on landing). Simple blocks: More → View → Simple blocks = 3 taps. ▶ Test = 1 tap.
2. Changes or replaces: the map's coloured blocks with words, which move behind More → View → Simple blocks (plan L24); Test's synthetic ground and unit blocks; and in a tileset game, the Paint chips' tone swatch (F4a Q8). It's never a new section on a list page.
3. Seen at once: opening a game made from the demo template shows grass, pond and rock, and the six pack units, all drawn from the ART2 pack. The maker map is still: the pond on frame 0, and the units on idle-down frame 0 (`map-pictures.ts` draws one frame). Painting a tile redraws that cell and its neighbours' edges in the same tap. In Test: the same pack at whole-number zoom, with pond water animating (8 frames × 150 ms).
4. Data path (EA): written by the template generator into `data/templates/demo.tileproj` (`project.json` `assets` + `settings.tileSize: 32`; `maps/…` ground layer `tileset`, `autotile: 8`, `tiles`; `units/…` `sprite`; `assets/<id>.png`), and by the maker on every map write (the re-tile helper called from `tools/maker/stage.ts` `writeMap` L69 and the `rooms.ts` resize path L133; the paint writers are `src/editor/stage/paint.ts` L16/L29/L36, and resize is `src/editor/stage/resize.ts` L61). Read by Test at `tools/play-stage/art.ts` (`cellOf` L13, `layersOf` L20, `picturesFor` L25, `assetOf` L37) and `board.ts`, and by the maker map at `tools/maker/map-pictures.ts` `cellPictures`. Demo data that uses it: the demo template, added in this step. The pictures are the ART2 pack PNGs (`tools/art-bake/pack/`, no art script added).
5. Usable on landing (EA): F3a (picture plumbing, PR #137) makes it usable. F3b adds the minimum visible piece, the pack in the demo template plus the brush that keeps edges right.
6. Proof: the 390×844 mock is the coherence shot (`coherence-map-390.png`) plus the 4× crop (U6). The handback has 390×844 and 360×800 shots of: the map on landing; Paint with the pond chip picked, then one tile tapped (edges redrawn); More → View with Simple blocks on, then the map; Simple blocks off again; and Test. These go into F3b's own tap-path smoke, extending F4a's, which F6 adopts.

## UX rulings U1–U9
- U1: yes. Lines 1–3 and 6 above replace the draft's (line 3 now says the maker map is still and only Test animates; line 6 names the shot list).
- U2: yes as drafted. Off by default, session-only like Grid lines, maker map only, and Test always draws pictures. With it Off, the terrain words and the `t-` fill hide only on cells that have a picture. A cell with no picture keeps today's look. The View row's meta is "Grid lines on · Simple blocks off". Paint chips always show the picture in a tileset game, whatever the toggle says (no coupling).
- U3: yes. floor → grass v0, water → pond, wall-block → rock. Path, stone and bloom aren't paintable yet, and an off-map neighbour counts as the same terrain, so the border has no bank.
- U4: yes. Mask 255, frame 0, 28 px, pixelated. Otherwise the `t-<tone>` fill. The picked ring is unchanged.
- U5: yes. The Crate and maker-made units keep today's look.
- U6: yes. The composite is labelled exactly as drafted, the drift table has all 15 rows, and drift is a FINDING that never fails F3b. The human rows note drift only. Add the table to [EA: box path elided; the ART2 idle-look findings folder] findings when it lands.
- U7: yes. The Empty template is unchanged.
- U8: yes, with one change: edit L16 in place so no line numbers move, and keep its first three sentences. New L16: "- **Grid:** square tiles. Every recipe takes the tile size as an input. The baseline is baked at 48 px (the main bake) and at 32 px. The plan default stays 32 px unless the CEO rules a different size. The map and Test read the tile size from `map.tile`, else `settings.tileSize`, else 16 (F3a). F3b sets `settings.tileSize: 32` in the demo template, so the demo map and Test draw the pack at 32 px; projects without the setting keep 16."
- U9: yes. Keep the 48 px cell and log "maker map at 1.5× (art-style L20 whole-number zoom)" as a FINDING for a later map-zoom step. Test is the look of record.
~~~

## Rulings
1. **Scope.** The demo template gets the pack (generated, Ruling 2); the reader gains one info row (Ruling 5); Test's missing-picture check counts tilesets and sprites (Ruling 6); the maker map draws pictures without words, with Simple blocks to bring the blocks back (Rulings 7, 8); a paint stroke, Start new and a resize write re-tiled ground (Rulings 3, 4). The Empty template, `fixtures/demo.tileproj`, `tools/play-stage/**`, `tools/art-bake/**` and the format stay unchanged (U7). No new project field, no notice code beyond r42's `tileSizeDefault`, no objects placement (F4b), no new art.
2. **The generator (QA Q-QA1 #1, #3, #5; DSK A1, r42 D3).** `tools/project/pack-template.ts` is new and counted; copy it exactly. It lives in `tools/project/`, not `tools/maker/`, because the maker's P2 fence allows one `JSON.parse` there. Run it from the repo root: `node tools/project/pack-template.ts`. It reads the fixture demo and the pack, writes exactly the 18 files under "Generated files", and prints `<sha256>  <path>` for each; every sha must equal the table's. Never hand-edit a generated file; to change one, change the generator and re-run it. It refuses (throws, writes nothing) when a manifest row is unknown or missing, a PNG's sha256 is not the manifest's, a non-edge terrain (one mask) has 47·v cells (QA D2 carry: it would read as blob47), a terrain has neither 1 nor 47 masks, a paintable terrain's manifest `logic` is not its type, or an animated cell has no clip starting at it. The PNGs are copied byte for byte (asset id `asset_` + the first 16 hex of their sha256), so the pack and the template can never disagree.
3. **The re-tile helper (r42 D2, U3).** `src/editor/stage/retile.ts` is new; copy it exactly. `retile(map, projectDoc)` rewrites the `tiles` of every layer with `autotile: 8` whose `tileset` names a tileset asset, from `logic.terrain` and `logic.palette`; other layers and maps without such a layer come back untouched (the same object). A cell's type picks its cells from `tileProps` (`cellsOf`); 47·v cells are blob47 (variant 0, ascending mask order), any other count uses its first cell. An off-map neighbour counts as the same terrain, so the border has no bank. Only grass (floor), pond (water) and rock (wall-block) carry `logic`; path, stone and bloom carry none, so they are never painted. A type with no cell writes `null`.
4. **Where re-tile runs.** Tiles are written when the map changes, never derived at draw time (DSK A2): the two paint-draft writers in `stage.ts` (a tap while painting, and the first tap from a Paint chip), Start new (`s:fresh-go`) and the rooms resize (`r:apply`). `writeMap` is **not** wrapped: every map it writes is a draft that was already re-tiled, so a second pass would only repeat work. This differs from card line 4 ("called from … `writeMap` L69"); same outcome, fewer calls (EA, QA point).
5. **D1 reader row (r42 L1751).** `readProject` adds one info row `tileSizeDefault`, path `project.json#/project/settings/tileSize`, detail `{"used":16}`, when `settings.tileSize` is absent. It is info only: nothing is blocked, and the fixture demo and the Empty template still open. Existing tests that compared whole reports gain the row (listed below).
6. **H4 used ids.** `tools/maker/asset-check.ts` counts a selected stage's map layer `tileset` and every unit's `sprite` as used, so a missing ground or unit PNG is **hard** at Test; an asset nobody uses (the oaks, the house) is a warning, as today.
7. **Maker map (U2, U5, U9).** A cell that has a picture gets class `pic-on`: its `t-<tone>` fill and its terrain word hide (`app.css`), the picture stays. A cell with a link glyph keeps its words and fill (EA: the glyph needs its label). Simple blocks (View sheet, a second `seg` under Grid lines, act `s:simple`) is Off on landing (`simple: false` in `blank`), lives only in the session like Grid lines, and when On draws today's cells with no pictures. More's View row meta reads `Grid lines on · Simple blocks off` (each half follows its toggle). Test always draws pictures. The Crate and maker-made units have no sprite and keep today's look. The maker cell stays 48 CSS px, which is the 32 px pack at 1.5× (U9 FINDING; Test is the look of record).
8. **Paint chips (U4).** In a tileset game each chip's swatch is `chipPicture`: the type's full tile (mask 255, frame 0) at 28 px, pixelated; `""` (no loaded tileset or no cell) keeps today's tone swatch. Chips show pictures whatever Simple blocks says.
9. **Pictures before the first stage paint (`home.ts`).** Opening a game used to paint the stage and repaint it when the pictures arrived, which replaced the map under a finger (and under the smokes). `mapPictures` now returns its promise, `landOn` keeps it in `shown`, and `openId` paints with `await shown.then(paint)`. `landOn` stays synchronous, so `if (!landOn(id, text, null)) return;` is unchanged (F2a2b plant P21 and two source tests read it), and the base's two TS7053 errors stay at L194.
10. **Test.** No Test code changes: Test reads `settings.tileSize: 32` and the pack through F3a's plumbing and animates the pond (8 frames × 150 ms, from the manifest's clips). At 390 Test frames about three tiles across, the same framing as the base.
11. **Existing tests (D1 row and the template).** Only the lines in the diff below change, each to expect the D1 row or the template's new files: report comparisons gain `tileSizeDefault`; `project-home` compares the demo template's document paths (not bytes) with the fixture's and skips `assets/`; `play-stage-source` reads JSON documents only and stores the template's pictures before Test (`pictures`); `f2a1-carries` and `f4a-tools` gain the Simple blocks strings; `f3a-pictures` uses the fixture for the 16 px fallback and the template for 32 px.
12. **Smokes (four, re-pinned).** `s3-test`, `s6b-levels`, `s9-art-backgrounds` and `s9b-art-upload` tap at 16 px positions, find units by their starter look, or count assets, so after creating a project they strip it back to the pre-pack demo (`PLAIN`: no assets, no `settings.tileSize`, no unit sprites, no layer tileset) and reopen it (`REOPEN`, clicking `.last()` because Continue and the card both carry `open:<id>`). Each smoke gains the `PLAIN` helper line and the reopen taps (their own line, except in `s6b-levels`, where they join the existing Create line), exactly as in the diff; no other smoke line changes. They are `.mjs` smokes, so Rule 8 does not scan them. Re-pinning them on the pack at 32 px is a carry.
13. **Coherence gate (U6; CEO 5 Dec 10:02).** The house is the **reference look**. `python3 handoff/steps/tests/step-f3b-pack/coherence.py <dir>` writes `coherence-crop-4x.png` (template cols 0–5, rows 2–7 plus two grass columns at 4×, with both oaks, the house and the six units, labelled exactly "composite: oaks/house not placeable until F4b") and prints the drift table's measured columns, including **distance from house**. `tap-path.mjs` saves `coherence-map-390.png`. Put both PNGs under `handback/step-f3b-pack/r1/` and the 15-row table (grass, path, pond, stone, rock, bloom, oak-400, oak-417, house-red, knight, archer, cleric, villager, merchant, wolf) in the HANDBACK with one "by eye" note per row. Drift is a FINDING, never a failure; the house's five off-palette rim blends are the target, not drift. An `art-style.md` or `palette.json` amendment is a carry, not an F3b fix.
14. **Docs.** CoS's kit push applies `docs-f3b-art-style.patch` (L16 in place, the U8 text). Builders never touch `docs/**`.

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json' ':!data/templates/demo.tileproj/assets/asset_07aac8f778572536.png' ':!data/templates/demo.tileproj/assets/asset_176b2fee9de99983.png' ':!data/templates/demo.tileproj/assets/asset_1acb525986a436a3.png' ':!data/templates/demo.tileproj/assets/asset_341db3a88e232227.png' ':!data/templates/demo.tileproj/assets/asset_455dbbb90711c7fe.png' ':!data/templates/demo.tileproj/assets/asset_4e35d3f410735c07.png' ':!data/templates/demo.tileproj/assets/asset_71a22df8baed503f.png' ':!data/templates/demo.tileproj/assets/asset_943a88e4667c9547.png' ':!data/templates/demo.tileproj/assets/asset_a5c0832297ce0b31.png' ':!data/templates/demo.tileproj/assets/asset_fdf4ea322976111f.png' ':!data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json' ':!data/templates/demo.tileproj/project.json' ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000001.json' ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000002.json' ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000003.json' ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000004.json' ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000005.json' ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000007.json'`)
The 18 generated files are excluded by exact path (QA Q-QA1 #2); they are pinned by sha256 instead (Generated files). The generator itself is counted.
| File | + | − | trial / cap |
|---|---|---|---|
| `handoff/steps/tests/s3-test/touch-smoke.mjs` | 2 | 0 | 2 / 2 |
| `handoff/steps/tests/s6b-levels/smoke.mjs` | 2 | 1 | 3 / 3 |
| `handoff/steps/tests/s9-art-backgrounds/smoke.mjs` | 2 | 0 | 2 / 2 |
| `handoff/steps/tests/s9b-art-upload/smoke.mjs` | 2 | 0 | 2 / 2 |
| `src/editor/stage/retile.ts` | 39 | 0 | 39 / 41 |
| `src/project/load/read-project.ts` | 1 | 0 | 1 / 1 |
| `tests/editor/add-ability.test.ts` | 3 | 3 | 6 / 6 |
| `tests/editor/art-backgrounds.test.ts` | 5 | 5 | 10 / 10 |
| `tests/editor/art-upload.test.ts` | 1 | 1 | 2 / 2 |
| `tests/editor/checkpoint.test.ts` | 1 | 1 | 2 / 2 |
| `tests/editor/levels.test.ts` | 1 | 1 | 2 / 2 |
| `tests/editor/project-home.test.ts` | 4 | 4 | 8 / 8 |
| `tests/editor/rules.test.ts` | 2 | 2 | 4 / 4 |
| `tests/editor/stage-editor.test.ts` | 1 | 1 | 2 / 2 |
| `tests/editor/stage-place.test.ts` | 1 | 1 | 2 / 2 |
| `tests/editor/stage-rooms.test.ts` | 1 | 1 | 2 / 2 |
| `tests/editor/units.test.ts` | 1 | 1 | 2 / 2 |
| `tests/project/load/map-entry-dropped.test.ts` | 1 | 1 | 2 / 2 |
| `tests/project/load/picker-options.test.ts` | 3 | 3 | 6 / 6 |
| `tests/project/load/placement-dropped.test.ts` | 1 | 1 | 2 / 2 |
| `tests/project/read-project.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/autosave-links.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/baseline-page.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/f2a1-carries.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/f3a-pictures.test.ts` | 3 | 3 | 6 / 6 |
| `tests/tools/f3b-pack.test.ts` | 98 | 0 | 98 / 99 |
| `tests/tools/f4a-tools.test.ts` | 2 | 2 | 4 / 4 |
| `tests/tools/link-markers.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/play-stage-source.test.ts` | 10 | 2 | 12 / 12 |
| `tools/maker/app.css` | 2 | 0 | 2 / 3 |
| `tools/maker/asset-check.ts` | 5 | 1 | 6 / 7 |
| `tools/maker/home.ts` | 6 | 6 | 12 / 12 |
| `tools/maker/map-pictures.ts` | 9 | 0 | 9 / 10 |
| `tools/maker/rooms.ts` | 2 | 1 | 3 / 3 |
| `tools/maker/stage.ts` | 16 | 10 | 26 / 29 |
| `tools/maker/tool-bar.ts` | 4 | 4 | 8 / 8 |
| `tools/project/pack-template.ts` (the generator; its own cap) | 89 | 0 | 89 / 92 |
| **total** | 325 | 61 | **386 / 398** (F3b's limit is the caps' sum, 398; 400 is the hard gate) |

### `src/editor/stage/retile.ts` (new; copy exactly)
```ts
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const AROUND: readonly (readonly [number, number, number])[] = [[0, -1, 1], [1, -1, 2], [1, 0, 4], [1, 1, 8], [0, 1, 16], [-1, 1, 32], [-1, 0, 64], [-1, -1, 128]];
const corner = (m: number, bit: number, a: number, b: number): number => ((m & a) !== 0 && (m & b) !== 0 ? m : m & ~bit);
export const blob = (mask: number): number => corner(corner(corner(corner(mask, 2, 1, 4), 8, 4, 16), 32, 16, 64), 128, 64, 1);
export const MASKS: readonly number[] = Array.from({ length: 256 }, (_, m) => m).filter((m) => blob(m) === m);
/** Frame-0 cells whose `tileProps[i].logic` is the type, ascending (r42 D2). */
export function cellsOf(meta: unknown, type: string): number[] {
  const props = isObj(meta) && isObj(meta["tileProps"]) ? meta["tileProps"] : {};
  return Object.keys(props).filter((k) => /^\d+$/.test(k) && isObj(props[k]) && props[k]["logic"] === type).map(Number).sort((a, b) => a - b);
}
/** The tile for a type and a raw neighbour mask: 47·v cells are blob47 (variant 0, ascending mask order); any other count has no edges (variant 0). Null: the type has no cell. */
export function tileFor(meta: unknown, type: string, mask: number): number | null {
  const cells = cellsOf(meta, type);
  const at = cells.length > 0 && cells.length % 47 === 0 ? MASKS.indexOf(blob(mask)) : 0;
  return cells[at] ?? null;
}
/** Re-tile every `autotile: 8` layer whose `tileset` names a tileset asset, from `logic.terrain` (DSK A2: written at paint time, never derived at draw time). An off-map neighbour counts as the same type. Other layers are untouched. */
export function retile(map: Obj, manifest: unknown): Obj {
  const project = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, assets = isObj(project["assets"]) ? project["assets"] : {};
  const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
  const logic = isObj(map["logic"]) ? map["logic"] : {}, terrain = list(logic["terrain"]), palette = isObj(logic["palette"]) ? logic["palette"] : {};
  const typeAt = (c: number, r: number): string | null => {
    const v = terrain[r * cols + c], id = typeof v === "number" ? palette[String(v)] : undefined;
    return typeof id === "string" ? id : null;
  };
  const maskAt = (c: number, r: number, type: string): number => AROUND.reduce((m, [dc, dr, bit]) => {
    const x = c + dc, y = r + dr, out = x < 0 || y < 0 || x >= cols || y >= rows;
    return out || typeAt(x, y) === type ? m | bit : m;
  }, 0);
  const tiles = (meta: unknown): (number | null)[] => Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols, r = Math.floor(i / cols), type = typeAt(c, r);
    return type === null ? null : tileFor(meta, type, maskAt(c, r, type));
  });
  const fit = (layer: unknown): boolean => isObj(layer) && layer["autotile"] === 8 && typeof layer["tileset"] === "string" && Object.hasOwn(assets, layer["tileset"]) && isObj(assets[layer["tileset"]]) && (assets[layer["tileset"]] as Obj)["kind"] === "tileset";
  if (!list(map["layers"]).some(fit)) return map;
  return { ...map, layers: list(map["layers"]).map((layer) => (fit(layer) && isObj(layer) ? { ...layer, tiles: tiles(assets[String(layer["tileset"])]) } : layer)) };
}
```

### `tools/project/pack-template.ts` (new; copy exactly)
```ts
import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { retile } from "../../src/editor/stage/retile.ts";
type Obj = Record<string, unknown>;
/** The F3b demo template: the fixture demo plus the ART2 pack (DSK A1–A3; project-format r42 D2, D3). Writes only the files listed by `packTemplate`. */
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
export const SRC = "fixtures/demo.tileproj";
export const OUT = "data/templates/demo.tileproj";
const PACK = "tools/art-bake";
const MAP = "maps/map_01JDAM00000000000000000001.json";
const CREDIT = { author: "RaiKynn", license: "LicenseRef-TileEngine-Own", source: "own, procedural", aiGenerated: false };
const KNOWN: readonly string[] = ["ground-32", "oak-400-32", "oak-417-32", "house-red-32", "knight-32", "archer-32", "cleric-32", "villager-32", "merchant-32", "wolf-32"];
const PAINT: Readonly<Record<string, string>> = { grass: "floor", pond: "water", rock: "wall-block" };
const UNITS: Readonly<Record<string, string>> = { "units/unit_01JDAN00000000000000000001.json": "knight-32", "units/unit_01JDAN00000000000000000002.json": "archer-32", "units/unit_01JDAN00000000000000000003.json": "cleric-32", "units/unit_01JDAN00000000000000000004.json": "wolf-32", "units/unit_01JDAN00000000000000000005.json": "villager-32", "units/unit_01JDAN00000000000000000007.json": "merchant-32" };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const sha = (b: Buffer): string => createHash("sha256").update(b).digest("hex");
const text = (doc: unknown): Buffer => Buffer.from(`${JSON.stringify(doc, null, 2)}\n`);
function need(ok: unknown, why: string): asserts ok {
  if (!ok) {
    throw new Error(`pack-template: ${why}`);
  }
}
const read = (root: string, rel: string): Obj => {
  const doc: unknown = JSON.parse(readFileSync(join(root, rel), "utf8"));
  need(isObj(doc), `${rel} is not an object`);
  return doc;
};
const stem = (file: string): string => file.replace(/^pack\//, "").replace(/\.png$/, "");
/** Tileset tileProps (r42 D2): frame-0 cells of paintable terrains carry `logic`; animated ones also `anim` (the manifest clip that starts there). A non-edge terrain with 47·v cells is refused (QA D2 carry). */
function props(row: Obj): Obj {
  const out: Obj = {}, clips = Array.isArray(row["clips"]) ? row["clips"] : [];
  for (const t of Array.isArray(row["terrains"]) ? row["terrains"] : []) {
    need(isObj(t) && typeof t["name"] === "string" && Array.isArray(t["variants"]) && Array.isArray(t["masks"]) && typeof t["offset"] === "number" && typeof t["frames"] === "number", "bad terrain row");
    const type = PAINT[t["name"]], cells = t["variants"].length * t["masks"].length;
    need(t["masks"].length !== 1 || cells % 47 !== 0, `${t["name"]}: a non-edge terrain with 47·v cells would read as blob47`);
    need(t["masks"].length === 1 || t["masks"].length === 47, `${t["name"]}: masks must be 1 or 47`);
    need(type === undefined || t["logic"] === type, `${t["name"]}: logic ${String(t["logic"])} is not ${String(type)}`);
    for (let k = 0; type !== undefined && k < cells; k += 1) out[String(t["offset"] + k * t["frames"])] = anim(clips, t["offset"] + k * t["frames"], t["frames"], type);
  }
  for (const type of Object.values(PAINT)) need(Object.values(out).some((p) => isObj(p) && p["logic"] === type), `no cells for ${type}`);
  return Object.fromEntries(Object.entries(out).sort((a, b) => Number(a[0]) - Number(b[0])));
}
function anim(clips: readonly unknown[], at: number, frames: number, logic: string): Obj {
  if (frames === 1) return { logic };
  const clip = clips.find((c) => isObj(c) && Array.isArray(c["frames"]) && c["frames"][0] === at && c["frames"].length === frames);
  need(isObj(clip) && typeof clip["name"] === "string", `no ${frames}-frame clip starts at ${at}`);
  return { logic, anim: clip["name"] };
}
function asset(root: string, row: unknown): readonly [string, Obj, Buffer] {
  need(isObj(row) && typeof row["file"] === "string" && KNOWN.includes(stem(row["file"])), `unknown manifest row ${String(isObj(row) ? row["file"] : row)}`);
  const name = stem(row["file"]), png = readFileSync(join(root, PACK, row["file"]));
  need(sha(png) === row["pngSha256"], `${name}.png sha256 is not the manifest's`);
  const head = { name, kind: row["kind"], ext: "png", origin: { kind: "upload", fileName: `${name}.png` }, credit: CREDIT };
  need(row["kind"] === "tileset" || row["kind"] === "sprite", `${name}: kind ${String(row["kind"])}`);
  const tiles = (): Obj => ({ tile: row["tile"], grid: row["grid"], tileProps: props(row), clips: row["clips"] });
  const frame = isObj(row["tile"]) ? row["tile"] : { w: row["w"], h: row["h"] };
  const sprite = { frame, ...(row["grid"] === undefined ? {} : { grid: row["grid"] }), anchor: row["anchor"], ...(row["clips"] === undefined ? {} : { clips: row["clips"] }), ...(row["noMirror"] === undefined ? {} : { noMirror: row["noMirror"] }) };
  return [`asset_${sha(png).slice(0, 16)}`, { ...head, ...(row["kind"] === "tileset" ? tiles() : sprite) }, png];
}
export function packTemplate(root: string = ROOT): Map<string, Buffer> {
  const manifest = read(root, `${PACK}/pack-manifest.json`), rows = Array.isArray(manifest["assets"]) ? manifest["assets"] : [];
  const made = rows.map((row) => asset(root, row));
  for (const name of KNOWN) need(made.some(([, meta]) => meta["name"] === name), `manifest has no ${name}`);
  const ids = new Map(made.map(([id, meta]) => [String(meta["name"]), id]));
  const out = new Map<string, Buffer>(made.map(([id, , png]) => [`${OUT}/assets/${id}.png`, png]));
  const project = read(root, `${SRC}/project.json`), body = isObj(project["project"]) ? project["project"] : {};
  const settings = { ...(isObj(body["settings"]) ? body["settings"] : {}), tileSize: 32 };
  const assets = Object.fromEntries(made.map(([id, meta]) => [id, meta] as const).sort((a, b) => (a[0] < b[0] ? -1 : 1)));
  const manifestOut = { ...project, project: { ...body, settings, assets } };
  out.set(`${OUT}/project.json`, text(manifestOut));
  const map = read(root, `${SRC}/${MAP}`), layers = Array.isArray(map["layers"]) ? map["layers"] : [];
  need(isObj(layers[0]) && layers[0]["id"] === "ground", "the demo map has no ground layer");
  const ground = { ...layers[0], tileset: ids.get("ground-32"), autotile: 8 };
  out.set(`${OUT}/${MAP}`, text(retile({ ...map, layers: [ground, ...layers.slice(1)] }, manifestOut)));
  for (const [rel, name] of Object.entries(UNITS)) out.set(`${OUT}/${rel}`, text({ ...read(root, `${SRC}/${rel}`), sprite: ids.get(name) }));
  return new Map([...out].sort((a, b) => (a[0] < b[0] ? -1 : 1)));
}
export function filesIn(dir: string, root: string = ROOT): string[] {
  return readdirSync(join(root, dir)).flatMap((name) => (statSync(join(root, dir, name)).isDirectory() ? filesIn(`${dir}/${name}`, root) : [`${dir}/${name}`])).sort();
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [rel, bytes] of packTemplate()) {
    mkdirSync(dirname(join(ROOT, rel)), { recursive: true });
    writeFileSync(join(ROOT, rel), bytes);
    console.log(`${sha(bytes)}  ${rel}`);
  }
}
```

### The edits (`git diff -U1`, base → trial; every other line of these files is unchanged)
```diff
diff --git a/handoff/steps/tests/s3-test/touch-smoke.mjs b/handoff/steps/tests/s3-test/touch-smoke.mjs
index 89ae5e2..3ef8220 100644
--- a/handoff/steps/tests/s3-test/touch-smoke.mjs
+++ b/handoff/steps/tests/s3-test/touch-smoke.mjs
@@ -21,2 +21,3 @@ const until = async (page, ms) => { const t = Date.now(); while (Date.now() - t
 const fingers = async (page, pts) => { const cdp = await page.context().newCDPSession(page); const send = (type, at) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: at.map((p, i) => ({ x: p[0], y: p[1], id: i + 1 })) }); await send("touchStart", pts); for (let i = 1; i <= 6; i += 1) await send("touchMove", pts.map((p) => [p[0] + p[2] * i, p[1] + p[3] * i])); await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await cdp.detach(); };
+const PLAIN = async () => { const root = await navigator.storage.getDirectory(), projects = await (await root.getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), text = async (d, n) => (await (await d.getFileHandle(n)).getFile()).text(), put = async (d, n, s) => { const w = await (await d.getFileHandle(n)).createWritable(); await w.write(s); await w.close(); }; let last = ""; for (const id of await Array.fromAsync(projects.keys())) { if (!id.startsWith("project_")) continue; last = id; const dir = await projects.getDirectoryHandle(id), project = JSON.parse(await text(dir, "project.json")); project.project.assets = {}; delete project.project.settings.tileSize; await put(dir, "project.json", JSON.stringify(project)); for (const sub of ["maps", "units"]) { const d = await dir.getDirectoryHandle(sub); for (const name of await Array.fromAsync(d.keys())) { const doc = JSON.parse(await text(d, name)); delete doc.sprite; for (const layer of doc.layers ?? []) layer.tileset = null; await put(d, name, JSON.stringify(doc)); } } const assets = await dir.getDirectoryHandle("assets"); for (const name of await Array.fromAsync(assets.keys())) await assets.removeEntry(name); } return last; }; // F3b: back to the pre-pack demo (no pictures, 16 px), so this smoke keeps testing what it was written for
 const press = async (page, name) => { const btn = page.getByRole("button", { name }); await btn.first().waitFor({ timeout: 15000 }); await btn.first().scrollIntoViewIfNeeded(); const box = await btn.first().boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); await page.waitForTimeout(80); };
@@ -30,2 +31,3 @@ try {
     await press(page, "New project"); await press(page, "Continue"); await press(page, "Create");
+    await page.waitForSelector(".toolbar"); const plain = await page.evaluate(PLAIN); await page.goto(`${origin}/maker/`, { waitUntil: "load" }); await page.locator(`[data-act="open:${plain}"]`).last().click(); await page.waitForSelector(".toolbar");
     const testAt = await page.locator('[data-act="s:test"]').boundingBox(); if (testAt === null) throw new Error("no test");
diff --git a/handoff/steps/tests/s6b-levels/smoke.mjs b/handoff/steps/tests/s6b-levels/smoke.mjs
index 6ac00fe..5613f77 100644
--- a/handoff/steps/tests/s6b-levels/smoke.mjs
+++ b/handoff/steps/tests/s6b-levels/smoke.mjs
@@ -15,2 +15,3 @@ let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.lo
 const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/opt/pw-browsers/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
+const PLAIN = async () => { const root = await navigator.storage.getDirectory(), projects = await (await root.getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), text = async (d, n) => (await (await d.getFileHandle(n)).getFile()).text(), put = async (d, n, s) => { const w = await (await d.getFileHandle(n)).createWritable(); await w.write(s); await w.close(); }; let last = ""; for (const id of await Array.fromAsync(projects.keys())) { if (!id.startsWith("project_")) continue; last = id; const dir = await projects.getDirectoryHandle(id), project = JSON.parse(await text(dir, "project.json")); project.project.assets = {}; delete project.project.settings.tileSize; await put(dir, "project.json", JSON.stringify(project)); for (const sub of ["maps", "units"]) { const d = await dir.getDirectoryHandle(sub); for (const name of await Array.fromAsync(d.keys())) { const doc = JSON.parse(await text(d, name)); delete doc.sprite; for (const layer of doc.layers ?? []) layer.tileset = null; await put(d, name, JSON.stringify(doc)); } } const assets = await dir.getDirectoryHandle("assets"); for (const name of await Array.fromAsync(assets.keys())) await assets.removeEntry(name); } return last; }; // F3b: back to the pre-pack demo (no pictures, 16 px), so this smoke keeps testing what it was written for
 const tap = async (page, act) => { const node = page.locator(`[data-act="${act}"]`).last(); await node.waitFor({ timeout: 15000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) throw new Error(`no ${act}`); await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); };
@@ -32,3 +33,3 @@ try {
     await page.goto(`${origin}/maker/`, { waitUntil: "load" });
-    await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); await tap(page, "m:menu"); await tap(page, "m:levels");
+    await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); await page.waitForSelector(".toolbar"); const plain = await page.evaluate(PLAIN); await page.goto(`${origin}/maker/`, { waitUntil: "load" }); await page.locator(`[data-act="open:${plain}"]`).last().click(); await page.waitForSelector(".toolbar"); await tap(page, "m:menu"); await tap(page, "m:levels");
     await step("1 levels off then on", async () => {
diff --git a/handoff/steps/tests/s9-art-backgrounds/smoke.mjs b/handoff/steps/tests/s9-art-backgrounds/smoke.mjs
index 66763b6..817f081 100644
--- a/handoff/steps/tests/s9-art-backgrounds/smoke.mjs
+++ b/handoff/steps/tests/s9-art-backgrounds/smoke.mjs
@@ -15,2 +15,3 @@ let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.lo
 const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/opt/pw-browsers/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
+const PLAIN = async () => { const root = await navigator.storage.getDirectory(), projects = await (await root.getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), text = async (d, n) => (await (await d.getFileHandle(n)).getFile()).text(), put = async (d, n, s) => { const w = await (await d.getFileHandle(n)).createWritable(); await w.write(s); await w.close(); }; let last = ""; for (const id of await Array.fromAsync(projects.keys())) { if (!id.startsWith("project_")) continue; last = id; const dir = await projects.getDirectoryHandle(id), project = JSON.parse(await text(dir, "project.json")); project.project.assets = {}; delete project.project.settings.tileSize; await put(dir, "project.json", JSON.stringify(project)); for (const sub of ["maps", "units"]) { const d = await dir.getDirectoryHandle(sub); for (const name of await Array.fromAsync(d.keys())) { const doc = JSON.parse(await text(d, name)); delete doc.sprite; for (const layer of doc.layers ?? []) layer.tileset = null; await put(d, name, JSON.stringify(doc)); } } const assets = await dir.getDirectoryHandle("assets"); for (const name of await Array.fromAsync(assets.keys())) await assets.removeEntry(name); } return last; }; // F3b: back to the pre-pack demo (no pictures, 16 px), so this smoke keeps testing what it was written for
 const tap = async (page, act) => { const node = page.locator(`[data-act="${act}"]`).last(); await node.waitFor({ timeout: 15000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) throw new Error(`no ${act}`); await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); };
@@ -29,2 +30,3 @@ try {
     await step("1 new", async () => { await tap(page, "new"); await sheet(page, "Pick a start"); await tap(page, "toname"); await sheet(page, "Name it"); await tap(page, "create"); await page.waitForFunction(() => document.body.innerText.includes("Demo stage"), null, { timeout: 15000 }); id = await idOf(); if (id === "") throw new Error("id"); });
+    await page.waitForSelector(".toolbar"); const plain = await page.evaluate(PLAIN); await page.goto(`${origin}/maker/`, { waitUntil: "load" }); await page.locator(`[data-act="open:${plain}"]`).last().click(); await page.waitForSelector(".toolbar");
     await step("2 no background", async () => { await tap(page, "s:test"); await page.waitForFunction(() => window.__play !== undefined && document.querySelector("#board") instanceof HTMLCanvasElement && document.querySelector("#board").width > 0, null, { timeout: 15000 }); const px = await pixels(); if (px === null || px.mag !== 0 || px.cyan !== 0) throw new Error(JSON.stringify(px)); await shot("01-plain"); });
diff --git a/handoff/steps/tests/s9b-art-upload/smoke.mjs b/handoff/steps/tests/s9b-art-upload/smoke.mjs
index d9c2d6c..059660f 100644
--- a/handoff/steps/tests/s9b-art-upload/smoke.mjs
+++ b/handoff/steps/tests/s9b-art-upload/smoke.mjs
@@ -16,2 +16,3 @@ let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.lo
 const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/opt/pw-browsers/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
+const PLAIN = async () => { const root = await navigator.storage.getDirectory(), projects = await (await root.getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), text = async (d, n) => (await (await d.getFileHandle(n)).getFile()).text(), put = async (d, n, s) => { const w = await (await d.getFileHandle(n)).createWritable(); await w.write(s); await w.close(); }; let last = ""; for (const id of await Array.fromAsync(projects.keys())) { if (!id.startsWith("project_")) continue; last = id; const dir = await projects.getDirectoryHandle(id), project = JSON.parse(await text(dir, "project.json")); project.project.assets = {}; delete project.project.settings.tileSize; await put(dir, "project.json", JSON.stringify(project)); for (const sub of ["maps", "units"]) { const d = await dir.getDirectoryHandle(sub); for (const name of await Array.fromAsync(d.keys())) { const doc = JSON.parse(await text(d, name)); delete doc.sprite; for (const layer of doc.layers ?? []) layer.tileset = null; await put(d, name, JSON.stringify(doc)); } } const assets = await dir.getDirectoryHandle("assets"); for (const name of await Array.fromAsync(assets.keys())) await assets.removeEntry(name); } return last; }; // F3b: back to the pre-pack demo (no pictures, 16 px), so this smoke keeps testing what it was written for
 const tap = async (page, act) => { const node = page.locator(`[data-act="${act}"]`).last(); let last = "no"; for (let i = 0; i < 4; i += 1) { try { await node.waitFor({ timeout: 15000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) { last = "no box"; continue; } await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); return; } catch (e) { last = String(e && e.message ? e.message : e); } } throw new Error(`tap ${act}: ${last}`); };
@@ -30,2 +31,3 @@ try {
     await step("1 new", async () => { await tap(page, "new"); await waitText(page, "Pick a start"); await tap(page, "toname"); await waitText(page, "Name it"); await tap(page, "create"); await waitText(page, "Demo stage"); id = await page.evaluate(async () => { const projects = await (await (await navigator.storage.getDirectory()).getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), ids = []; for await (const name of projects.keys()) if (name.startsWith("project_")) ids.push(name); if (ids.length !== 1) throw new Error(ids.join(",")); return ids[0]; }); });
+    await page.waitForSelector(".toolbar"); const plain = await page.evaluate(PLAIN); await page.goto(`${origin}/maker/`, { waitUntil: "load" }); await page.locator(`[data-act="open:${plain}"]`).last().click(); await page.waitForSelector(".toolbar");
     await step("2 upload", async () => {
diff --git a/src/project/load/read-project.ts b/src/project/load/read-project.ts
index dd7683b..44988d8 100644
--- a/src/project/load/read-project.ts
+++ b/src/project/load/read-project.ts
@@ -57,2 +57,3 @@ function warns(slice: Obj, project: Obj, maps: Readonly<Record<string, Doc>>, se
   if (!advanced && camera["pixelPerfect"] === false) rows.push(row("advancedRenderInactive", "info", "project.json#/project/settings/camera/pixelPerfect", "pixelPerfect"));
+  rows.push(...(Object.hasOwn(settings, "tileSize") ? [] : [row("tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}')]));
   const known = new Set(list(slice["behaviours"]).filter(isObj).map((b) => b["id"]));
diff --git a/tests/editor/add-ability.test.ts b/tests/editor/add-ability.test.ts
index 9efcdf7..24e0d6e 100644
--- a/tests/editor/add-ability.test.ts
+++ b/tests/editor/add-ability.test.ts
@@ -38,3 +38,3 @@ test("rev case same: add re-cuts the slice", () => {
   for (const key of keys) assert.deepEqual(setup["answers"][key], { source: "default" });
-  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual([...load.report], []); assert.equal(load.project !== null, true); if (load.project === null) return;
+  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]); assert.equal(load.project !== null, true); if (load.project === null) return;
   assert.equal(playDocsOf(load.project).rules.abilities?.[KNIGHT]?.[0]?.reach, 3);
@@ -52,3 +52,3 @@ test("rev case older: offer first, no rev-B entry", () => {
   for (const [path, doc] of Object.entries(wrote.bag)) if (path.startsWith("setups/") && isObj(doc) && isObj(doc["catalogue"])) assert.equal(doc["catalogue"]["rev"], B);
-  const load = readProject(wrote.bag); assert.deepEqual([...load.report], []);
+  const load = readProject(wrote.bag); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
 });
@@ -77,3 +77,3 @@ test("missing goal goes to Other", () => {
   assert.deepEqual(bins.at(-1)?.cards.map((card) => card.id), ["bare", "flyer"]); assert.equal(bins.length, 2);
-  const load = readProject(demo()); assert.deepEqual([...load.report], []);
+  const load = readProject(demo()); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
 });
diff --git a/tests/editor/art-backgrounds.test.ts b/tests/editor/art-backgrounds.test.ts
index 7875565..5352c53 100644
--- a/tests/editor/art-backgrounds.test.ts
+++ b/tests/editor/art-backgrounds.test.ts
@@ -45,7 +45,7 @@ async function saved(id: string, file: string | null, assets: Record<string, unk
 test("background refs: a missing asset is brokenRef, out-of-range depth and over 3 layers warn", () => {
-  const good = readProject(parse(withArt(PNG, [{ assetId: PNG, depth: 1, repeat: "none" }]))); assert.equal(good.ok, true); assert.deepEqual([...good.report], []);
-  const bad = readProject(parse(withArt(PNG, [{ assetId: "asset_unknownunknown1", depth: 1, repeat: "none" }]))); assert.equal(bad.ok, false); assert.equal(bad.report.length, 1);
+  const good = readProject(parse(withArt(PNG, [{ assetId: PNG, depth: 1, repeat: "none" }]))); assert.equal(good.ok, true); assert.deepEqual(good.report.map((r) => r.code), ["tileSizeDefault"]);
+  const bad = readProject(parse(withArt(PNG, [{ assetId: "asset_unknownunknown1", depth: 1, repeat: "none" }]))); assert.equal(bad.ok, false); assert.equal(bad.report.length, 2);
   assert.deepEqual(bad.report[0], { code: "brokenRef", severity: "hard", path: `${MAP}#/background/layers/0/assetId`, detail: "asset_unknownunknown1" });
   const four = readProject(parse(withArt(PNG, [{ assetId: PNG, depth: 1.5, repeat: "none" }, { assetId: PNG, depth: -0.25, repeat: "none" }, { assetId: PNG, depth: 1, repeat: "none" }, { assetId: PNG, depth: 1, repeat: "none" }])));
-  assert.equal(four.ok, true); assert.deepEqual(four.report.map((r) => [r.code, r.path, r.detail]), [["overCap", `${MAP}#/background/layers`, "4"], ["outOfRange", `${MAP}#/background/layers/0/depth`, undefined], ["outOfRange", `${MAP}#/background/layers/1/depth`, undefined]]);
+  assert.equal(four.ok, true); assert.deepEqual(four.report.map((r) => [r.code, r.path, r.detail]), [["overCap", `${MAP}#/background/layers`, "4"], ["outOfRange", `${MAP}#/background/layers/0/depth`, undefined], ["outOfRange", `${MAP}#/background/layers/1/depth`, undefined], ["tileSizeDefault", "project.json#/project/settings/tileSize", '{"used":16}']]);
 });
@@ -105,5 +105,5 @@ test("advancedRenderInactive (D29): one info row per stored field while advanced
   assert.equal(off.ok, true); assert.deepEqual(offFiles, offClone); assert.deepEqual(offText, offCopy);
-  assert.deepEqual(off.report.map((r) => [r.code, r.severity, r.path, r.detail]), [["advancedRenderInactive", "info", `${MAP}#/background/layers/0/fit`, "fit"], ["advancedRenderInactive", "info", "project.json#/project/settings/camera/pixelPerfect", "pixelPerfect"]]);
+  assert.deepEqual(off.report.map((r) => [r.code, r.severity, r.path, r.detail]), [["advancedRenderInactive", "info", `${MAP}#/background/layers/0/fit`, "fit"], ["advancedRenderInactive", "info", "project.json#/project/settings/camera/pixelPerfect", "pixelPerfect"], ["tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}']]);
   const onText = withArt(PNG, [{ assetId: PNG, depth: 1, repeat: "none", fit: "cover" }], {}, { advancedRender: true, camera: { pixelPerfect: false } }), onFiles = parse(onText), onClone = structuredClone(onFiles), on = readProject(onFiles);
-  assert.equal(on.ok, true); assert.deepEqual([...on.report], []); assert.deepEqual(onFiles, onClone); assert.equal(onText["project.json"], JSON.stringify(JSON.parse(onText["project.json"] ?? "{}")));
+  assert.equal(on.ok, true); assert.deepEqual(on.report.map((r) => r.code), ["tileSizeDefault"]); assert.deepEqual(onFiles, onClone); assert.equal(onText["project.json"], JSON.stringify(JSON.parse(onText["project.json"] ?? "{}")));
 });
diff --git a/tests/editor/art-upload.test.ts b/tests/editor/art-upload.test.ts
index 2eace59..8f36f4f 100644
--- a/tests/editor/art-upload.test.ts
+++ b/tests/editor/art-upload.test.ts
@@ -94,3 +94,3 @@ test("play stage layer loader: missing, too big and undecodable files are each n
 test("scene identity: the scene keeps one assets object between frames, and a new one only after bare() changes the looks", () => {
-  const opened = openCheckpoint(); assert.equal(opened.error, ""); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
+  const opened = openCheckpoint(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
   const match = createMatch(opened.docs), first = match.scene(), second = match.scene();
diff --git a/tests/editor/checkpoint.test.ts b/tests/editor/checkpoint.test.ts
index d06f7b3..e7e8750 100644
--- a/tests/editor/checkpoint.test.ts
+++ b/tests/editor/checkpoint.test.ts
@@ -114,3 +114,3 @@ test("checkpoint project loads clean", () => {
   const { next, bag } = built(), parsed = parseProject(next); if (!parsed.ok) throw new Error(parsed.path + " " + parsed.message);
-  const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual([...load.report], []);
+  const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
   const slice = bag["catalogue/slice.json"], ids = isObj(slice) && Array.isArray(slice["behaviours"]) ? slice["behaviours"].flatMap((row) => isObj(row) && typeof row["id"] === "string" ? [row["id"]] : []) : [];
diff --git a/tests/editor/levels.test.ts b/tests/editor/levels.test.ts
index f3b827e..b275303 100644
--- a/tests/editor/levels.test.ts
+++ b/tests/editor/levels.test.ts
@@ -32,3 +32,3 @@ test("turn on levels re-cuts the slice", () => {
   assert.ok(knobs.length >= 3 && knobs.every((id) => JSON.stringify(answers[id]) === "{\"source\":\"default\"}") && Object.keys(answers).length === knobs.length);
-  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual([...load.report], []);
+  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
   assert.equal(curveOf(got.bag)?.n, 9); assert.equal(curveOf(got.bag)?.total, 112);
diff --git a/tests/editor/project-home.test.ts b/tests/editor/project-home.test.ts
index c0e70a4..90965d8 100644
--- a/tests/editor/project-home.test.ts
+++ b/tests/editor/project-home.test.ts
@@ -20,8 +20,8 @@ test("names, ids, templates, save, rename, duplicate, trash, stale, corrupt, gre
   assert.match(idA, /^project_[0-9A-HJKMNP-TV-Z]{26}$/); assert.notEqual(idA, idB); assert.equal(asWrites(stampNew(walk(join(root, "data/templates/empty.tileproj")), "My game", idA, NOW)).at(-1)?.path, "project.json");
-  const demo = walk(join(root, "data/templates/demo.tileproj")), empty = walk(join(root, "data/templates/empty.tileproj"));
-  assert.deepEqual(demo, walk(join(root, "fixtures/demo.tileproj")));
-  for (const bag of [demo, empty, stampNew(demo, "Demo", idA, NOW), stampNew(empty, "Blank", idB, NOW)]) { assert.ok(Object.keys(bag).every((p) => DOC.test(p))); const parsed = parseProject(bag); assert.equal(parsed.ok, true); if (!parsed.ok) return; const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual([...load.report], []); }
+  const demo = Object.fromEntries(Object.entries(walk(join(root, "data/templates/demo.tileproj"))).filter(([p]) => !p.startsWith("assets/"))), empty = walk(join(root, "data/templates/empty.tileproj"));
+  assert.deepEqual(Object.keys(demo).sort(), Object.keys(walk(join(root, "fixtures/demo.tileproj"))).sort());
+  for (const bag of [demo, empty, stampNew(demo, "Demo", idA, NOW), stampNew(empty, "Blank", idB, NOW)]) { assert.ok(Object.keys(bag).every((p) => DOC.test(p))); const parsed = parseProject(bag); assert.equal(parsed.ok, true); if (!parsed.ok) return; const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual(load.report.filter((r) => r.code !== "tileSizeDefault"), []); }
   const made = stampNew(empty, "My game", idA, NOW), mem = memoryStore(); assert.equal((await commitWrites(mem, prefix(idA), asWrites(made))).ok, true);
   const back = parseProject(await readTree(mem, prefix(idA))), again = parseProject(made); assert.equal(back.ok && again.ok, true); if (!back.ok || !again.ok) return;
-  const loaded = readProject(back.files), direct = readProject(again.files); assert.equal(loaded.ok && direct.ok, true); assert.deepEqual(loaded.project, direct.project); assert.deepEqual([...loaded.report], []);
+  const loaded = readProject(back.files), direct = readProject(again.files); assert.equal(loaded.ok && direct.ok, true); assert.deepEqual(loaded.project, direct.project); assert.deepEqual(loaded.report.map((r) => r.code), ["tileSizeDefault"]);
   const named = renameTo(made, "Renamed"), plan = planSave(made, named, 1, NOW); assert.equal(plan.ok, true); if (!plan.ok) return;
diff --git a/tests/editor/rules.test.ts b/tests/editor/rules.test.ts
index f91fac8..fc47f7b 100644
--- a/tests/editor/rules.test.ts
+++ b/tests/editor/rules.test.ts
@@ -58,3 +58,3 @@ test("first rule edit re-cuts the slice", () => {
   for (const [key, row] of Object.entries(setup["answers"])) if (key !== "wipe_wins") assert.deepEqual(row, { source: "default" });
-  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual([...load.report], []);
+  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
 });
@@ -85,3 +85,3 @@ test("wired win knob changes the adapter", () => {
 });
-test("empty template plays", () => { const opened = openProject(bagOf("data/templates/empty.tileproj")); assert.notEqual(opened.docs, null); assert.equal(opened.error, ""); });
+test("empty template plays", () => { const opened = openProject(bagOf("data/templates/empty.tileproj")); assert.notEqual(opened.docs, null); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); });
 test("empty board asks for a unit", async () => {
diff --git a/tests/editor/stage-editor.test.ts b/tests/editor/stage-editor.test.ts
index 9c56fd5..2193ffd 100644
--- a/tests/editor/stage-editor.test.ts
+++ b/tests/editor/stage-editor.test.ts
@@ -41,3 +41,3 @@ test("stage editor paints, clears, lists rows, undoes and keeps a failed save",
   const back = parseProject(await readTree(store, prefix(id))); assert.equal(back.ok, true); if (!back.ok) return;
-  const load = readProject(back.files); assert.equal(load.ok && load.report.length === 0 && load.project !== null, true); if (load.project === null) return;
+  const load = readProject(back.files); assert.equal(load.ok && load.report.every((r) => r.code === "tileSizeDefault") && load.project !== null, true); if (load.project === null) return;
   const played = playDocsOf(load.project), playedMap = played.map as Obj; assert.deepEqual(logic(playedMap)["terrain"], logic(painted)["terrain"]);
diff --git a/tests/editor/stage-place.test.ts b/tests/editor/stage-place.test.ts
index e78ccce..51872f8 100644
--- a/tests/editor/stage-place.test.ts
+++ b/tests/editor/stage-place.test.ts
@@ -66,3 +66,3 @@ test("place rows, moves, talk and start new", async () => {
   const back = parseProject(saved.files); assert.equal(back.ok, true); if (!back.ok) return;
-  const load = readProject(back.files); assert.equal(load.ok && load.report.length === 0 && load.project !== null, true); if (load.project === null) return;
+  const load = readProject(back.files); assert.equal(load.ok && load.report.every((r) => r.code === "tileSizeDefault") && load.project !== null, true); if (load.project === null) return;
   assert.equal(playDocsOf(load.project).talk[`talk-${CLERIC}`], "Smoke hello");
diff --git a/tests/editor/stage-rooms.test.ts b/tests/editor/stage-rooms.test.ts
index 359dffc..389524e 100644
--- a/tests/editor/stage-rooms.test.ts
+++ b/tests/editor/stage-rooms.test.ts
@@ -26,3 +26,3 @@ test("stages and maps", () => {
   const added = addStage(empty, skelS.doc, skelM.doc, "stage_NEW", "map_NEW", "Stage 2", "Stage 2 map"), made = readProject(added);
-  assert.equal(made.ok && made.report.length === 0, true);
+  assert.equal(made.ok && made.report.every((r) => r.code === "tileSizeDefault"), true);
   assert.deepEqual(proj(added)["stages"], ["stage_01JDEM00000000000000000003", "stage_NEW"]);
diff --git a/tests/editor/units.test.ts b/tests/editor/units.test.ts
index 61ae795..4cc5d66 100644
--- a/tests/editor/units.test.ts
+++ b/tests/editor/units.test.ts
@@ -26,3 +26,3 @@ test("units", () => {
   assert.equal(made["id"], id); assert.equal(made["name"], "Scout"); const demo = bag("fixtures/demo.tileproj"), files = { ...demo, [`units/${id}.json`]: made };
-  const loaded = readProject(files); assert.equal(loaded.ok && loaded.report.length === 0 && loaded.project !== null, true);
+  const loaded = readProject(files); assert.equal(loaded.ok && loaded.report.every((r) => r.code === "tileSizeDefault") && loaded.project !== null, true);
   const renamed = renameUnit(made, "Guide"); assert.equal(renamed["id"], id); assert.deepEqual(rest(renamed), rest(made)); assert.equal(`units/${String(renamed["id"])}.json`, `units/${id}.json`);
diff --git a/tests/project/load/map-entry-dropped.test.ts b/tests/project/load/map-entry-dropped.test.ts
index b92fbb9..3eceab5 100644
--- a/tests/project/load/map-entry-dropped.test.ts
+++ b/tests/project/load/map-entry-dropped.test.ts
@@ -16,3 +16,3 @@ test("mapEntryDropped: warns, skips in memory, writes nothing back", () => {
   assert.equal(got.ok, true); assert.equal(got.report.some((row) => row.severity === "hard"), false);
-  assert.deepEqual(got.report.map((row) => [row.code, row.severity, row.path, row.detail]), [["mapEntryDropped", "warning", `${MAP}#/logic/edges/1`, "outsideMap"]]);
+  assert.deepEqual(got.report.map((row) => [row.code, row.severity, row.path, row.detail]), [["mapEntryDropped", "warning", `${MAP}#/logic/edges/1`, "outsideMap"], ["tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}']]);
   const opened = openProject(files); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
diff --git a/tests/project/load/picker-options.test.ts b/tests/project/load/picker-options.test.ts
index ec59996..913388f 100644
--- a/tests/project/load/picker-options.test.ts
+++ b/tests/project/load/picker-options.test.ts
@@ -8,7 +8,7 @@ const bag = (): Record<string, unknown> => { const out: Record<string, unknown>
 test("picker options as {value, label}: a listed value passes; an unlisted or non-string value is invalidValue", () => {
-  assert.deepEqual([...readProject(bag()).report], []);
+  assert.deepEqual(readProject(bag()).report.map((r) => r.code), ["tileSizeDefault"]);
   for (const value of ["not-an-option", 3, true, { value: "all-menu" }]) {
     const files = bag(), setup = files["setups/setup_01JDAT00000000000000000002.json"] as { answers: { shortcut: { value: unknown } } };
-    setup.answers.shortcut.value = value; const got = readProject(files), row = got.report[0];
-    assert.equal(got.report.length, 1); assert.equal(row?.code, "invalidValue"); assert.equal(row?.severity, "hard"); assert.equal(row?.path, where);
+    setup.answers.shortcut.value = value; const got = readProject(files), row = got.report[1];
+    assert.equal(got.report.length, 2); assert.equal(row?.code, "invalidValue"); assert.equal(row?.severity, "hard"); assert.equal(row?.path, where);
   }
diff --git a/tests/project/load/placement-dropped.test.ts b/tests/project/load/placement-dropped.test.ts
index fa92065..74a3e8f 100644
--- a/tests/project/load/placement-dropped.test.ts
+++ b/tests/project/load/placement-dropped.test.ts
@@ -18,3 +18,3 @@ test("placementDropped: warns, skips in memory, writes nothing back", () => {
   assert.deepEqual(got.report.map((row) => [row.code, row.severity, row.path, row.detail]), [
-    ["placementDropped", "warning", `${STAGE}#/enemyPool/entries/0`, "closedCell"],
+    ["tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}'], ["placementDropped", "warning", `${STAGE}#/enemyPool/entries/0`, "closedCell"],
     ["placementDropped", "warning", `${STAGE}#/playerSpawns/1`, "outsideMap"],
diff --git a/tests/project/read-project.test.ts b/tests/project/read-project.test.ts
index d8bebdd..bbefa49 100644
--- a/tests/project/read-project.test.ts
+++ b/tests/project/read-project.test.ts
@@ -33,3 +33,3 @@ test("fixture clean, and slice-of is byte-equal to catalogue/slice.json", () =>
   const cat: CatalogueDoc = { schema_version: raw.schema_version, catalogue_rev: raw.catalogue_rev, gates: raw.gates, behaviours };
-  assert.equal(got.ok, true); assert.equal(got.readOnly, false); assert.deepEqual([...got.report], []);
+  assert.equal(got.ok, true); assert.equal(got.readOnly, false); assert.deepEqual(got.report.map((r) => r.code), ["tileSizeDefault"]);
   assert.equal(sliceOf(cat, IDS), text);
diff --git a/tests/tools/autosave-links.test.ts b/tests/tools/autosave-links.test.ts
index 58e095b..6455cb3 100644
--- a/tests/tools/autosave-links.test.ts
+++ b/tests/tools/autosave-links.test.ts
@@ -109,3 +109,3 @@ const nook = (open: readonly number[]): ProjectFiles => {
 test("step 8 baseline ?scene=shop: two floors joined by stairs, and the readout adds stage changes and the worst post-swap frame", () => {
-  const opened = openShop(); assert.equal(opened.error, ""); if (opened.docs === null) throw new Error(opened.error); assert.equal(createMatch(opened.docs, 0).sides.contest, false);
+  const opened = openShop(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); if (opened.docs === null) throw new Error(opened.error); assert.equal(createMatch(opened.docs, 0).sides.contest, false);
   const down = shopFiles()[`stages/${S1}.json`], up = shopFiles()[`stages/${S2}.json`]; if (!isObj(down) || !isObj(up) || !Array.isArray(down["links"]) || !Array.isArray(up["links"])) throw new Error("stairs");
diff --git a/tests/tools/baseline-page.test.ts b/tests/tools/baseline-page.test.ts
index 63db06f..914b319 100644
--- a/tests/tools/baseline-page.test.ts
+++ b/tests/tools/baseline-page.test.ts
@@ -15,3 +15,3 @@ test("baseline page opens the checkpoint project", () => {
   assert.deepEqual(Object.keys(checkpointFiles()).sort(), disk(DIR, "").sort());
-  const opened = openCheckpoint(); assert.equal(opened.error, ""); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
+  const opened = openCheckpoint(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
   const match = createMatch(opened.docs, 0); assert.equal(match.world.grid.cols, 6); assert.equal(match.world.grid.rows, 6); assert.equal(match.sides.contest, true); assert.equal(match.view().outcome, null);
diff --git a/tests/tools/f2a1-carries.test.ts b/tests/tools/f2a1-carries.test.ts
index 67b8a8a..cb8819a 100644
--- a/tests/tools/f2a1-carries.test.ts
+++ b/tests/tools/f2a1-carries.test.ts
@@ -52,3 +52,3 @@ test('F2a1 toggles: the On option\'s aria-label is "{label}: On", matching Off\'
   const view = stageScreen(STAGE, await stageClick("s:view", STAGE, host, io));
-  assert.deepEqual(labels(view).map(([, name]) => name), ["Grid lines: Off", "Grid lines: On"]);
+  assert.deepEqual(labels(view).map(([, name]) => name), ["Grid lines: Off", "Grid lines: On", "Simple blocks: Off", "Simple blocks: On"]);
   const smokes = ["s6a-win-rules", "s6c-checkpoint"].map((name) => readFileSync(join(root, "handoff/steps/tests", name, "smoke.mjs"), "utf8"));
diff --git a/tests/tools/f3a-pictures.test.ts b/tests/tools/f3a-pictures.test.ts
index 5046ecc..079b1eb 100644
--- a/tests/tools/f3a-pictures.test.ts
+++ b/tests/tools/f3a-pictures.test.ts
@@ -38,4 +38,4 @@ test("tile size: map.tile, then settings.tileSize, then DSK A3's 16 (the demo ha
   assert.deepEqual(cellOf(settings(0), { tile: { w: 32 } }), { w: 16, h: 16, from: "fallback" });
-  for (const dir of ["fixtures", "data/templates"]) assert.deepEqual(cellOf(read(dir, "project.json"), read(dir, MAP)), { w: 16, h: 16, from: "fallback" }, dir);
-  assert.deepEqual(readdirSync(join(ROOT, "data/templates/demo.tileproj")).includes("assets"), false);
+  assert.deepEqual(cellOf(read("fixtures", "project.json"), read("fixtures", MAP)), { w: 16, h: 16, from: "fallback" });
+  assert.deepEqual(cellOf(read("data/templates", "project.json"), read("data/templates", MAP)), { w: 32, h: 32, from: "settings" });
 });
@@ -81,3 +81,3 @@ test("templates are binary-safe: the build copies a picture byte for byte, and a
   for (const dir of ["src", "tools", "data", "fixtures", "behaviour-library"]) cpSync(join(ROOT, dir), join(src, dir), { recursive: true });
-  mkdirSync(join(src, "data/templates/demo.tileproj/assets"));
+  mkdirSync(join(src, "data/templates/demo.tileproj/assets"), { recursive: true });
   cpSync(join(ROOT, "fixtures/pictures/tiles-32.png"), join(src, `data/templates/demo.tileproj/assets/${T}.png`));
diff --git a/tests/tools/f4a-tools.test.ts b/tests/tools/f4a-tools.test.ts
index f983152..406b290 100644
--- a/tests/tools/f4a-tools.test.ts
+++ b/tests/tools/f4a-tools.test.ts
@@ -112,3 +112,3 @@ test("F4a More: Background art, View (Grid lines on/off), Start new in danger, R
   let out = await step("s:tool:more", host, io);
-  assert.deepEqual(rows(stageScreen(STAGE, out)), [["art", "Background art", "", ""], ["view", "View", "Grid lines on", ""], ["fresh", "Start new", "", "danger"], ["resize", "Resize", "6×9", ""], ["rename", "Rename", "", ""]]);
+  assert.deepEqual(rows(stageScreen(STAGE, out)), [["art", "Background art", "", ""], ["view", "View", "Grid lines on · Simple blocks off", ""], ["fresh", "Start new", "", "danger"], ["resize", "Resize", "6×9", ""], ["rename", "Rename", "", ""]]);
   const map = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}").mapRef;
@@ -120,3 +120,3 @@ test("F4a More: Background art, View (Grid lines on/off), Start new in danger, R
   out = await step("s:tool:more", out, io);
-  assert.equal(rows(stageScreen(STAGE, out))[1]?.[2], "Grid lines off");
+  assert.equal(rows(stageScreen(STAGE, out))[1]?.[2], "Grid lines off · Simple blocks off");
   const ro = await open("f4aro", DEMO, true);
diff --git a/tests/tools/link-markers.test.ts b/tests/tools/link-markers.test.ts
index 0dba863..fcb70c4 100644
--- a/tests/tools/link-markers.test.ts
+++ b/tests/tools/link-markers.test.ts
@@ -11,3 +11,3 @@ const opaque = (id: string): number => { const px = pixelsOf(id); if (px === und
 test("step 9c link markers: the shop's stairs at c1,r4 draw a marker above the floor and below the units, and it stays on while a unit is selected", () => {
-  const opened = openShop(); assert.equal(opened.error, ""); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
+  const opened = openShop(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
   const m = createMatch(opened.docs), fit = fitView(390 * 3, 600 * 3, m.world.grid.cols, TILE, TILE), cam = snapCamera(0, 0, fit.s);
diff --git a/tests/tools/play-stage-source.test.ts b/tests/tools/play-stage-source.test.ts
index f3f66ec..7356933 100644
--- a/tests/tools/play-stage-source.test.ts
+++ b/tests/tools/play-stage-source.test.ts
@@ -25,3 +25,8 @@ function readDir(rel: string): Record<string, string> {
   const out: Record<string, string> = {}, walk = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) walk(path, next); else out[next] = readFileSync(path, "utf8"); } };
-  walk(join(root, rel), ""); return out;
+  walk(join(root, rel), "");
+  return Object.fromEntries(Object.entries(out).filter(([path]) => path.endsWith(".json")));
+}
+async function pictures(store: ReturnType<typeof memoryStore>, id: string): Promise<void> {
+  const dir = join(root, "data/templates/demo.tileproj/assets");
+  for (const name of readdirSync(dir)) await store.writeBytes(`${prefix(id)}assets/${name}`, readFileSync(join(dir, name)));
 }
@@ -34,3 +39,3 @@ test("openProject on a saved demo has no demo dressing and the empty template pl
   const empty = openProject(readJson("data/templates/empty.tileproj"));
-  assert.equal(empty.docs === null, false); assert.equal(empty.error, "");
+  assert.equal(empty.docs === null, false); assert.equal(empty.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}');
   const demo = openBundled();
@@ -51,2 +56,3 @@ test("test-launch: start throws, maker stays", async () => {
   for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
+  await pictures(store, id);
   const pushed: string[] = [], loc = globalThis as { history?: { pushState(state: null, title: string, url: string): void } }, prev = loc.history;
@@ -62,2 +68,3 @@ test("test-launch: save fails, no launch", async () => {
   for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
+  await pictures(store, id);
   const next = { ...stored, "project.json": stored["project.json"]?.replace("\"name\": \"Demo\"", "\"name\": \"Demo 2\"") ?? "" };
@@ -81,2 +88,3 @@ test("Test on the demo template matches the parity golden and leaves the folder
   for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
+  await pictures(store, id);
   const before = [...store.files.entries()].sort(([a], [b]) => (a < b ? -1 : 1));
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 591960b..bd4bd7f 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -102 +102,3 @@ button.card.ability-add { flex-direction: column; align-items: flex-start; }
 .app:has(.tool-sheet) .toast:not(.above) { top: 16px; bottom: auto; }
+.cell.pic-on { background: none; } .cell.pic-on > span:not([class]) { display: none; }
+i.sw { image-rendering: pixelated; }
diff --git a/tools/maker/asset-check.ts b/tools/maker/asset-check.ts
index 5ec210f..4f98ec5 100644
--- a/tools/maker/asset-check.ts
+++ b/tools/maker/asset-check.ts
@@ -10,5 +10,9 @@ function usedIds(project: Record<string, unknown>, files: Readonly<Record<string
   for (const doc of Object.values(files)) if (isObj(doc) && typeof doc["id"] === "string" && maps.has(doc["id"])) { const layers = isObj(doc["background"]) && Array.isArray(doc["background"]["layers"]) ? doc["background"]["layers"] : []; for (const layer of layers) if (isObj(layer) && typeof layer["assetId"] === "string") used.add(layer["assetId"]); }
+  const layers = Object.values(files).filter((doc): doc is Record<string, unknown> => isObj(doc) && typeof doc["id"] === "string" && maps.has(doc["id"])).flatMap((doc) => (Array.isArray(doc["layers"]) ? doc["layers"] : []));
+  for (const layer of layers) used.add(isObj(layer) && typeof layer["tileset"] === "string" ? layer["tileset"] : "");
+  for (const doc of Object.values(files)) used.add(isObj(doc) && typeof doc["sprite"] === "string" ? doc["sprite"] : "");
+  used.delete("");
   return used;
 }
-/** H4 at Test only. Hard when a selected stage's map names the asset, else a warning. The index entry is kept. */
+/** H4 at Test only. Hard when a selected stage's map names the asset (a background or a layer tileset) or a unit names it as its sprite, else a warning. The index entry is kept. */
 export async function assetRows(store: MakerStore, folder: string, files: Readonly<Record<string, unknown>>): Promise<ReportRow[]> {
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index abe4e5c..cec6ac6 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -35,3 +35,3 @@ let hero: Hero | null = null;
 const lastOf = (id: string): string => `tileengine/last/${id}.txt`;
-let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, toastId = "", gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle";
+let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, toastId = "", gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle", shown: Promise<void> = Promise.resolve();
 const app = (): HTMLElement => { const node = document.querySelector("#app"); if (!(node instanceof HTMLElement)) throw new Error("maker: #app"); return node; };
@@ -87,3 +87,3 @@ function landOn(id: string, files: DocText, stage: string | null): boolean {
   bindStage(first, id);
-  mapPictures(id, files);
+  shown = mapPictures(id, files);
   menuSet("none");
@@ -154,3 +154,3 @@ function keepStage(stage: string): void {
 }
-async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); paint(); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
+async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); await shown.then(paint); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
 async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), withPictures(pics[state.tpl], asWrites(stampNew(templates[state.tpl], state.name, id, nowIso())))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
@@ -351,5 +351,5 @@ function closeBuild(): void {
 const pics: Record<"demo" | "empty", Record<string, Uint8Array>> = { demo: {}, empty: {} };
-function mapPictures(id: string, files: DocText): void {
-  if (store === null) return;
-  void loadPictures(store, prefix(id), files).then((n) => (n > 0 && state.screen === "stage" ? paint() : undefined)).catch(fail);
+function mapPictures(id: string, files: DocText): Promise<void> {
+  if (store === null) return Promise.resolve();
+  return loadPictures(store, prefix(id), files).then((n) => (n > 0 && state.screen === "stage" ? paint() : undefined)).catch(fail);
 }
diff --git a/tools/maker/map-pictures.ts b/tools/maker/map-pictures.ts
index 0c04d49..6cf4470 100644
--- a/tools/maker/map-pictures.ts
+++ b/tools/maker/map-pictures.ts
@@ -3,2 +3,3 @@ import type { ProjectFiles } from "../../src/project/load/types.ts";
 import type { Sheet } from "../../src/runtime/render/types.ts";
+import { tileFor } from "../../src/editor/stage/retile.ts";
 import { pickClip } from "../../src/runtime/scene/world-scene.ts";
@@ -12,2 +13,4 @@ type Pic = { readonly url: string; readonly w: number; readonly h: number };
 const CELL_CSS = 48;
+/** app.css `.sw` is 28 CSS px (style-spec L72). */
+const SWATCH = 28;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
@@ -44 +47,7 @@ export function cellPictures(files: ProjectFiles, map: Obj, c: number, r: number
 }
+/** A Paint chip's swatch in a tileset game (UX U4): the type's full tile (mask 255, frame 0) at 28 px. "" when the ground layer has no loaded tileset or no cell for the type: the chip keeps its tone fill. */
+export function chipPicture(files: ProjectFiles, map: Obj, type: string): string {
+  const id = layersOf(map).find((layer) => layer.tileset !== null)?.tileset ?? "", bag = assetsOf(files["project.json"]), meta = Object.hasOwn(bag, id) ? bag[id] : undefined;
+  const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(meta, id, pic.w, pic.h, cellOf(files["project.json"], map)), n = tileFor(meta, type, 255);
+  return asset === null || pic === undefined || n === null ? "" : frame(pic, asset.sheet, n, SWATCH / asset.sheet.fw, SWATCH / asset.sheet.fh, "sw");
+}
diff --git a/tools/maker/rooms.ts b/tools/maker/rooms.ts
index 40fd1ba..9a08830 100644
--- a/tools/maker/rooms.ts
+++ b/tools/maker/rooms.ts
@@ -4,2 +4,3 @@ import { addStage, deleteMap, deleteStage, docsIn, refsTo, renameDoc, setStart }
 import { resizeMap, type Drop } from "../../src/editor/stage/resize.ts";
+import { retile } from "../../src/editor/stage/retile.ts";
 import { parseProject } from "./project-files.ts";
@@ -134,3 +135,3 @@ export async function roomClick(act: string, host: Host, io: RoomIo): Promise<Ro
     if (act === "r:apply" && sized.rows.length > 0) { sess.mode = "ask"; sess.lines = sized.rows.map((row) => say(row, true)); return kept(host, null); }
-    const after: Record<string, Obj> = { ...bag, [mapPath]: sized.map }; for (const stage of sized.stages) if (bag[stage.path] !== stage.doc) after[stage.path] = stage.doc;
+    const after: Record<string, Obj> = { ...bag, [mapPath]: retile(sized.map, bag["project.json"]) }; for (const stage of sized.stages) if (bag[stage.path] !== stage.doc) after[stage.path] = stage.doc;
     const hit = await save(io, host, bag, after, "Changed · Undo"); if (hit.banner === null) sess.lines = sized.rows.map((row) => say(row, false)); return hit;
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index fca6397..3ea9b58 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -4,2 +4,3 @@ import { planSave } from "../../src/editor/project/save.ts";
 import { paintCells, startNew } from "../../src/editor/stage/paint.ts";
+import { retile } from "../../src/editor/stage/retile.ts";
 import { addEnemy, addNeutral, addSpawn, attachTalk, infoText, moveEntry, placeRows, refuse, removeEntry, standHere, type PlaceList } from "../../src/editor/stage/place.ts";
@@ -15,3 +16,3 @@ import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { icon } from "./icons.ts";
-import { cellPictures } from "./map-pictures.ts";
+import { cellPictures, chipPicture } from "./map-pictures.ts";
 import { seg } from "./widgets.ts";
@@ -30,4 +31,4 @@ const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
-type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null };
-const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null });
+type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null };
+const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null });
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
@@ -108,3 +109,3 @@ function toolHtml(got: Got, host: Host, others: boolean): string {
   if (sess.tool === "paint") {
-    const chips = sheetRows(got.slice, false).map((row) => ({ id: row.id, label: row.label, tone: tone(row.id) }));
+    const chips = sheetRows(got.slice, false).map((row) => ({ id: row.id, label: row.label, tone: tone(row.id), pic: chipPicture(got.parsed, got.map, row.id) }));
     return paintSheet(chips, sess.painting, sess.label);
@@ -113,3 +114,3 @@ function toolHtml(got: Got, host: Host, others: boolean): string {
   if (sess.tool !== "more") return "";
-  return moreSheet({ gridOn: sess.gridOn, size: `${String(got.map["cols"])}×${String(got.map["rows"])}`, readOnly: host.readOnly });
+  return moreSheet({ gridOn: sess.gridOn, simple: sess.simple, size: `${String(got.map["cols"])}×${String(got.map["rows"])}`, readOnly: host.readOnly });
 }
@@ -124,3 +125,4 @@ function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], se
     const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
-    html += `<button type="button" class="cell t-${tone(id)}${on}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}">${cellPictures(files, map, c, r, mark === null ? null : mark.id)}<span>${esc(text)}</span>${who}${star}</button>`;
+    const pics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id), bare = pics !== "" && glyph === "" ? " pic-on" : "";
+    html += `<button type="button" class="cell t-${tone(id)}${on}${bare}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}">${pics}<span>${esc(text)}</span>${who}${star}</button>`;
   }
@@ -176,3 +178,3 @@ export function stageScreen(stageId: string, host: Host): string {
   const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}${group("Ground")}${group("Terrain")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
-  const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
+  const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}${seg("Simple blocks", sess.simple, "s:simple")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
   const confirm = !host.readOnly && sess.confirm ? `<div class="scrim"><div class="sheet" role="dialog"><h2>Start new</h2><p>Every tile goes back to Floor, and every NPC and enemy is removed. Your team's start tiles stay. You can Undo this.</p><button type="button" class="btn danger" data-act="s:fresh-go">Start new</button><button type="button" class="btn ghost" data-act="s:close">Cancel</button></div></div>` : "";
@@ -229,2 +231,6 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
   if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
+  if (act === "s:simple") {
+    sess.simple = !sess.simple;
+    return kept(host);
+  }
   if (act.startsWith("s:tool:")) return pickTool(toolOf(act.slice(7)), stageId, host, io);
@@ -256,3 +262,3 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.moving = null; sess.draft = null; sess.pick = null; sess.ask = null; sess.talking = false;
-    return saveDocs(io, host, { [sess.path]: fresh.map, [sess.stagePath]: fresh.stage });
+    return saveDocs(io, host, { [sess.path]: retile(fresh.map, got.parsed["project.json"]), [sess.stagePath]: fresh.stage });
   }
@@ -281,3 +287,3 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
       }
-      sess.draft = paintCells(map, [cell], sess.painting); sess.note = null; sess.sel = cell; sess.sheet = null;
+      sess.draft = retile(paintCells(map, [cell], sess.painting), got.parsed["project.json"]); sess.note = null; sess.sel = cell; sess.sheet = null;
       return { ...host, dirty: true, leave: false, test: false };
@@ -305,3 +311,3 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     if (sess.painting === null) sess.stack = push(sess.stack, structuredClone(map) as Obj);
-    sess.painting = row.id; sess.label = row.label; sess.draft = paintCells(map, [sess.sheet], row.id); sess.note = null; sess.sel = sess.sheet; sess.sheet = null;
+    sess.painting = row.id; sess.label = row.label; sess.draft = retile(paintCells(map, [sess.sheet], row.id), got.parsed["project.json"]); sess.note = null; sess.sel = sess.sheet; sess.sheet = null;
     return { ...host, dirty: true, leave: false, test: false };
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index e7a7463..a26d354 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -10,4 +10,4 @@ export type Tool = "paint" | "objects" | "rules" | "more";
 export type LinkKind = keyof typeof LINK_LABEL;
-export type Chip = { readonly id: string; readonly label: string; readonly tone: string };
-export type MoreHost = { readonly gridOn: boolean; readonly size: string; readonly readOnly: boolean };
+export type Chip = { readonly id: string; readonly label: string; readonly tone: string; readonly pic: string };
+export type MoreHost = { readonly gridOn: boolean; readonly simple: boolean; readonly size: string; readonly readOnly: boolean };
 const TOOLS: readonly { readonly id: Tool; readonly glyph: IconName; readonly name: string }[] = [
@@ -40,3 +40,3 @@ function toolSheet(tool: Tool, title: string, inner: string): string {
 export function paintSheet(chips: readonly Chip[], picked: string | null, label: string): string {
-  const items = chips.map((chip) => `<button type="button" class="pick" data-act="s:paint:${esc(chip.id)}" ${pressed(chip.id === picked)}><span class="sw t-${chip.tone}"></span>${esc(chip.label)}</button>`);
+  const items = chips.map((chip) => `<button type="button" class="pick" data-act="s:paint:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic === "" ? `<span class="sw t-${chip.tone}"></span>` : chip.pic}${esc(chip.label)}</button>`);
   const line = picked === null ? "" : `<p class="sub" role="status">Painting ${esc(label)} · Tap more tiles</p>`;
@@ -55,3 +55,3 @@ function row(act: string, glyph: IconName, name: string, meta: string, danger: b
 export function moreSheet(host: MoreHost): string {
-  const rows = [row("art", "image", "Background art", "", false), row("view", "grid", "View", host.gridOn ? "Grid lines on" : "Grid lines off", false)];
+  const rows = [row("art", "image", "Background art", "", false), row("view", "grid", "View", `${host.gridOn ? "Grid lines on" : "Grid lines off"} · ${host.simple ? "Simple blocks on" : "Simple blocks off"}`, false)];
   if (!host.readOnly) {
```

### Generated files (`node tools/project/pack-template.ts`; byte-identical, never hand-edited)
| Path | sha256 | bytes | git blob |
|---|---|---|---|
| `data/templates/demo.tileproj/assets/asset_07aac8f778572536.png` | `07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140` | 585 | `016a622d2a5c` |
| `data/templates/demo.tileproj/assets/asset_176b2fee9de99983.png` | `176b2fee9de999832732bc4c26a7156cee266d87359981a259aacf3a4e71cbf4` | 2456 | `20e780eb6f5c` |
| `data/templates/demo.tileproj/assets/asset_1acb525986a436a3.png` | `1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94` | 66398 | `d35a255a56a7` |
| `data/templates/demo.tileproj/assets/asset_341db3a88e232227.png` | `341db3a88e2322279a86cabf29eb69970e087d2e1470d8d2c23e3561eca14dc1` | 2115 | `43953ae6f704` |
| `data/templates/demo.tileproj/assets/asset_455dbbb90711c7fe.png` | `455dbbb90711c7fe86a709338caccc3cf37f436c00a35a8faf9ce6b00dff8ff2` | 2224 | `07ae8421bdc9` |
| `data/templates/demo.tileproj/assets/asset_4e35d3f410735c07.png` | `4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c` | 1173 | `ed9543ab1bd1` |
| `data/templates/demo.tileproj/assets/asset_71a22df8baed503f.png` | `71a22df8baed503f528c5c12810807774ca39c986f400adda9ce025608c9e80b` | 2401 | `27eafe0de972` |
| `data/templates/demo.tileproj/assets/asset_943a88e4667c9547.png` | `943a88e4667c9547de34ab877197d565ee0bb407a972ee3dd86e6ccc85abf7af` | 2267 | `1f6b7cb1e667` |
| `data/templates/demo.tileproj/assets/asset_a5c0832297ce0b31.png` | `a5c0832297ce0b31f50f0daf1de2febd5246ead0c3ba4ebca1940d23c7b7894a` | 2396 | `f0830ce505bf` |
| `data/templates/demo.tileproj/assets/asset_fdf4ea322976111f.png` | `fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d` | 512 | `3348e7c6f252` |
| `data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json` | `f60f6dbaeb9b36c0da08d1fc38bf765f995c592de3024c58ab960946972ac7b8` | 1708 | `4058f7b9835e` |
| `data/templates/demo.tileproj/project.json` | `7aa03299b4ac46b63a721795776426e9404eeb8a3f9336dd0e71e527772b7c19` | 46134 | `fc0241146445` |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000001.json` | `0d8ae588d333cc64a16eb55afc860c4131a253b55573cb4d9105f2b5700e462f` | 335 | `52f45e643fe1` |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000002.json` | `e2d1e32e97b7885bd5e7551a491c2860b234a4c32eb7a1c8ca70ba5e93853e37` | 534 | `d540395dfc5f` |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000003.json` | `fc215c61aa28d45ef8e75b59811c3a328b9bdf693ef90158fef327b72b3c0546` | 394 | `b88e4af84dfb` |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000004.json` | `1b6708ba224fbdc17e78f447595defb39a1c3e66b7adb7687e47e770d8c87a40` | 392 | `d47009f6d545` |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000005.json` | `6310946bba8c45e47bb271acc6dfd7fd88e9b66b04af500837256365240540c2` | 454 | `7305774ef4cb` |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000007.json` | `ef24a7d430fae7ead24494d2caeb68967ef169bf516d96bf6ab9a9a9c9df7458` | 454 | `43a75e51aa8f` |

The ten PNGs are byte-identical to `tools/art-bake/pack/*.png` (same blob); the test and the plants check it.

### The shipped test
`tests/tools/f3b-pack.test.ts` (98 lines, sha256 `033f9447bf6816a534386a4ae02f7c02b009bc304915cde17c13347d08ea1e3a`): copy it verbatim from the kit. Six tests: the template equals the generator's output plus the fixture, byte for byte, none missing or extra; the refusals; re-tile values; the D1 row; H4 used ids; the maker map (pictures, Simple blocks, View meta, chip swatches, a paint stroke and a resize).

## Smoke lines
All 25 smokes solo, each at 390 and 360, with these ok counts (unchanged from F4a's guide): s0-play-input 14; s10b-effect-data 8; s10c-effect-editor 8; s10d-builtin-effects 8; s11a-export-mvp 6; s11a2-ready-sheet 6; s11b-debug-apk 6; s11c1-budgets 6; s3-test 18; s4a-stage-paint 16; s4b-stage-place 16; s4c-stages-maps 18; s5a-units 16; s5b-abilities 16; s5c-add-ability 16; s6a-win-rules 18; s6b-levels 16; s6c-checkpoint 18; s6d-baseline 14; s7-stage-links 20; s8-autosave-links 16; s8c-baseline-walk 8; s9-art-backgrounds 12; s9b-art-upload 14; s9c-link-markers 6. Plus the kit's tap-path smoke: `node handoff/steps/tests/step-f3b-pack/tap-path.mjs . <port> <shot dir>`: 12 `ok` lines (6 rows at each width: the map on landing 0 taps; Paint with the pond chip 3; one tile tapped then Paint closed 1; More → View → Simple blocks on 3; off again 3; ▶ Test 1) and `SMOKE PASS`, saving `<width>-01-map.png`, `-02-paint-pond`, `-03-paint-tapped`, `-04-view-simple-on`, `-05-map-simple-on`, `-06-map-simple-off`, `-07-test` and `coherence-map-390.png`.

## Tests that prove it is done
`tests/tools/f3b-pack.test.ts` (6 tests) plus every existing test; green at **1298 + 6 = 1304**.

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-f3b-pack/plants-f3b.py` from the repo root on your clean tree: 32 plants (30 single text edits plus 2 file plants: a byte added to a pack PNG, and a stray file in the template folder; QA Q-QA1 #4 a–c), each must fail the shipped test, and it prints `32/32 caught`. The earlier sets still catch everything: F4a 26, F3a 24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13.

## Plant anchors (quoted exactly; ⏎ is a newline)
- `src/editor/stage/retile.ts`: R1 ``((m & a) !== 0 && (m & b) !== 0 ? m : m & ~bit)`` · R2 ``return out || typeAt(x, y) === type ? m | bit : m;`` · R3 ``=== 0 ? MASKS.indexOf(blob(mask))`` · R4 ``   if (!list(map["layers"]).some(fit)) return map; `` · R5 ``MASKS.indexOf(blob(mask)) : 0;``
- `tools/project/pack-template.ts`: G1 ``need(t["masks"].length !== 1 || cells % 47 !== 0,`` · G2 ``need(sha(png) === row["pngSha256"],`` · G3 ``KNOWN.includes(stem(row["file"]))`` · G4 ``need(made.some(([, meta]) => meta["name"] === name),`` · G5 ``, tileSize: 32 };`` · G6 ``return { logic, anim: clip["name"] };`` · G7 ``const PAINT: Readonly<Record<string, string>> = { grass: "floor", pond: "water", rock: "wall-block" };`` · G8 ``"units/unit_01JDAN00000000000000000007.json": "merchant-32" };`` · G9 ``anchor: row["anchor"],``
- `src/project/load/read-project.ts`: D1a ``Object.hasOwn(settings, "tileSize") ? [] :`` · D1b ``'{"used":16}'``
- `tools/maker/asset-check.ts`: H1 ``   for (const layer of layers) used.add(isObj(layer) && typeof layer["tileset"] === "string" ? layer["tileset"] : "");⏎ `` · H2 ``   for (const doc of Object.values(files)) used.add(isObj(doc) && typeof doc["sprite"] === "string" ? doc["sprite"] : "");⏎ ``
- `tools/maker/stage.ts`: U1 ``bare = pics !== "" && glyph === "" ? " pic-on" : "";`` · U2 ``const pics = sess.simple ? "" : cellPictures(`` · U3 ``gridOn: true, simple: false,`` · U5 ``${seg("Simple blocks", sess.simple, "s:simple")}`` · W1 ``sess.draft = retile(paintCells(map, [cell], sess.painting), got.parsed["project.json"]);``
- `tools/maker/tool-bar.ts`: U4 ``host.simple ? "Simple blocks on" : "Simple blocks off"`` · U8 ``chip.pic === "" ?``
- `tools/maker/map-pictures.ts`: U6 ``const SWATCH = 28;`` · U7 ``tileFor(meta, type, 255)``
- `tools/maker/rooms.ts`: W2 ``[mapPath]: retile(sized.map, bag["project.json"])``
- `data/templates/demo.tileproj/project.json`: Qa ``"tileSize": 32``
- `tools/art-bake/pack-manifest.json`: Qb2 ``"x": 40,⏎    "y": 58,``
- File plants: Qb1 `tools/art-bake/pack/oak-400-32.png` (one byte appended) · Qc `data/templates/demo.tileproj/units/stray.json` (new file)

## Decisions note: what to name (Law 12)
QA F3a note 1: the HANDBACK Decisions note names **every** default value the build keeps, including the ones copied from this guide unchanged, not only values you chose. One line each: value · where (file:line) · source (guide ruling or builder). At least these, all kept from this guide:
- `settings.tileSize: 32` in the template (generator); 16 when absent (F3a), reported as `tileSizeDefault` info, detail `{"used":16}` (r42 D1).
- Asset entries: id `asset_` + 16 hex of the PNG sha256; `name` the file stem; `ext` `png`; `origin` `{ kind: "upload", fileName: "<stem>.png" }`; credit `RaiKynn` / `LicenseRef-TileEngine-Own` / `own, procedural` / `aiGenerated: false` (DSK A1); manifest-only keys (`k`, `shadow`, `pngSha256`, `x`/`y`) not stored (r42 D3); `assets` sorted by id; JSON written with two-space indent and a final newline.
- The ten known manifest stems (`KNOWN`), the paintable map grass→floor, pond→water, rock→wall-block (`PAINT`), and the six unit files and their sprites (`UNITS`); the Crate (unit …006) and maker-made units get no sprite (U5).
- Ground layer `id: "ground"`, `tileset` the ground asset, `autotile: 8`.
- Re-tile: an off-map neighbour is the same terrain; variant 0 (grass always its first cell); `cells[at] ?? null` in `tileFor` (null = no cell for the type); a map with no fitting layer is returned as is. On a reader-validated map these still stand: `cols` and `rows` fall back to 0 (`retile.ts` L22); `logic` and `palette` fall back to `{}` and `terrain` to `[]` (L23); `project`/`assets` fall back to `{}` (L21) and `layers` to `[]` (`list`). The generator's `project["project"]` and `body["settings"]` fall back to `{}` (`pack-template.ts` L68–L69) before `tileSize: 32` is written.
- Pond `anim` = the manifest clip that starts at the cell (8 frames, 150 ms, from the manifest).
- Simple blocks Off (`simple: false` in `blank`), session-only; labels "Simple blocks", "Simple blocks: Off/On" (the seg's own aria), meta "Grid lines on/off · Simple blocks on/off"; link-glyph cells keep words and fill.
- Chip swatch 28 px (`SWATCH`), mask 255, frame 0, pixelated; `?? ""` for the layer's tileset id in `chipPicture` ("" keeps the tone swatch).
- Maker cell 48 CSS px (1.5× of 32; U9 FINDING); `shown` starts as `Promise.resolve()` (`home.ts` L36).

## Acceptance
- `npm ci && npm run green` exits 0 at **1298 + 6 = 1304** or more, 0 failing; the shipped test is byte-identical to the kit's.
- `node tools/project/pack-template.ts` prints the 18 shas in the Generated files table, and `git status` is clean after it (the committed files are its output).
- `tsc -p tools/tsconfig.json`: only `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L194 twice (TS7053), as on the base; `tsc -p tsconfig.json`: none; eslint `--max-warnings 0`: clean.
- `plants-f3b.py`: 32/32; F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12 and F0c 13/13 still caught; tree clean after each.
- All 25 smokes solo at 390 and 360 with the counts above; F4a's `tap-path.mjs` and this kit's `tap-path.mjs` `SMOKE PASS` at 390×844 and 360×800.
- Rule 8 scan: `python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py <your base>` prints `rule-8 findings: 0`.
- Size: every file at or under its cap; total at or under 398 (400 is the hard gate; over it, stop and report, never wrap, split or join lines to fit); only the Files list and the 18 generated files changed.
- Coherence: the two PNGs and the 15-row drift table in the hand-back (Ruling 13). Drift never fails the step.
- Hand-back paths: `python3 handoff/steps/tests/step-f3b-pack/handback-paths.py handback/step-f3b-pack` prints `handback paths: 0 hits`.
- `fixtures/demo.tileproj/**`, `data/templates/empty.tileproj/**`, `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `tools/play-stage/**`, `tools/export/**`, `docs/**` and every kit folder unchanged.

## Must NOT
No edits outside the Files list and the generated files. Not `tools/play-stage/**`, `tools/art-bake/**`, `tools/export/**`, `fixtures/**`, `data/templates/empty.tileproj/**`, `docs/**` (CoS pushes the art-style patch, not you), any kit folder, any smoke line not in the diff, any existing test line not in the diff, the root `package.json` or `package-lock.json`. No hand edit of a generated file. No project-format field, notice code or version beyond r42's `tileSizeDefault`; no game rule in `src/`; no objects placement; no new art, palette or art-style change. No dependency. Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Not in this step (carries)
- **The old pre-ART2 tree ("pop") (CEO 5 Dec 10:02).** It comes back later as its own named object next to the ART2 oaks, not as a replacement. Future art carry; nothing in F3b.
- **Art-style or palette amendment.** If the house's rim blends (#24141e #281b2d #281d2d #2b1820 #331621) become the rule for every object, that is an `art-style.md` / `palette.json` amendment for the art owner, not an F3b fix.
- **Human-model drift.** The drift rows for the people are findings for the human-model week after step RE (CEO 4 Dec), not a change here.
- **Re-pin `s3-test` and `s6b-levels` on the pack at 32 px**, and **backgrounds behind the pack ground**: the pack's ground is opaque, so a background layer is hidden on a pack map (UX FINDING; `s9`/`s9b` run on the stripped demo meanwhile).
- **Maker map at 1.5×** (art-style L20 whole-number zoom; U9 FINDING) for a later map-zoom step.
- F4b: placing the oaks and the house (footprints), F3c, F5, F6 (adopts this tap-path's rows). The F4b carries and the roadmap L100 fix are not applied here.
- Path, stone and bloom painting; Lava waits for a hazard step.

## Open questions (EA)
None blocking. QA points to look at: Ruling 4 (no re-tile inside `writeMap`, unlike card line 4); Ruling 9 (`home.ts` paints after pictures load); card line 3 says "the six pack units": the demo map shows five kinds (two wolves; the cleric is in the template but not placed on the stage), and the 4× composite shows all six; U8's new L16 keeps four sentences of the old line (the card says three; the text is the card's, word for word).

## EA trial record
EA trialled this guide locally with `git am` on `34e39997` (not on GitHub): trial commit `882288a541349ca9b37f9e5fee826ba484aa4bd9`, tree `6506bd2aa4e7a57a3e92310c20def8559e2b8522`; 386 counted lines of 398 (400 is the hard gate). Green 1304/1304; plants F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; 25 smokes PASS at 390 and 360; both tap-path smokes PASS at 390×844 and 360×800; tsc as Acceptance; Rule 8 scan 0. Drift by the EA's render (FINDING only):
| piece | off-palette colours | shares house rim blends | dark outline share of edge px | light (top-left minus bottom-right) | height px | distance from house | by eye |
|---|---|---|---|---|---|---|---|
| grass | 0 | 0/5 | n/a (tile) | -0.3 | 32 | mid (1) | flat, no outline (a tile); sits under the house fine |
| path | 0 | 0/5 | n/a (tile) | -1.6 | 32 | mid (1) | not painted yet; flat |
| pond | 0 | 0/5 | n/a (tile) | -0.4 | 32 | mid (1) | flat water, banks read clearly; no outline (a tile) |
| stone | 0 | 0/5 | n/a (tile) | -1.8 | 32 | mid (1) | not painted yet; flat |
| rock | 0 | 0/5 | n/a (tile) | +6.5 | 32 | near (0) | outlined and lit top-left like the house: the closest tile |
| bloom | 0 | 0/5 | n/a (tile) | +0.5 | 32 | near (0) | not painted yet |
| oak-400 | 1 | 0/5 | 1.00 | +9.4 | 51 | near (0.12) | full dark outline, top-left light: nearest to the house |
| oak-417 | 1 | 0/5 | 1.00 | +14.8 | 49 | near (0.12) | same as oak-400 |
| house-red | 5 | 5/5 | 0.97 | +3.2 | 64 | reference (target look) | the reference: 2 tiles tall, warm, full dark outline, top-left light; next to 44-47 px people it reads as a miniature (its door is shorter than a person) |
| knight | 0 | 0/5 | 1.00 | +6.0 | 44 | mid (1.12) | close: full outline, top-left light |
| archer | 0 | 0/5 | 0.96 | +8.9 | 46 | mid (1.02) | close: near-full outline |
| cleric | 0 | 0/5 | 0.20 | -34.5 | 44 | far (5.06) | far: weak outline (0.20) and light from below |
| villager | 0 | 0/5 | 0.72 | +8.9 | 47 | far (2.01) | far: flat robe, partial outline |
| merchant | 0 | 0/5 | 0.58 | +20.4 | 46 | far (2.56) | far: flat robe, partial outline |
| wolf | 0 | 0/5 | 0.84 | -32.1 | 26 | far (2.52) | far: small (26 px), light from below |
house off-palette blends (target look): #24141e #281b2d #281d2d #2b1820 #331621

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines and the exit codes of typecheck, lint, deps, check:state and check:law, plus the message of every failing test if any), Generator (the 18 `sha  path` lines it printed), Plants (each set's count line), Smoke (the 25 smokes with their ok counts at 390 and 360, and both tap-path smokes' lines), Shots (this kit's tap-path shots at 390×844 and 360×800, committed under `handback/step-f3b-pack/r1/shots/`), Coherence (the two PNGs under `handback/step-f3b-pack/r1/` and the 15-row drift table with the distance-from-house column and a by-eye note per row), tsc (the three error lines), Rule 8 scan, Size (numstat against the caps, and a separate stat of the 18 generated files: `git diff --stat <your base> -- data/templates/demo.tileproj`), Decisions (Law 12, every default as listed above), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec, via Chief Of Staff):** the hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-f3b-pack/` name no box, temp or absolute local path at all (nothing that starts at the filesystem root, a home folder, a drive letter or a `file:` link; the gate lists the exact patterns), and that includes the Helpers & self-review pointers. Use repo-relative paths, or describe the helper in words ("a local Playwright script"). Gate before you commit the hand-back: `python3 handoff/steps/tests/step-f3b-pack/handback-paths.py handback/step-f3b-pack` prints `handback paths: 0 hits`.
