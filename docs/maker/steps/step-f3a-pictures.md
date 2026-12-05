# step-f3a-pictures: picture plumbing with no visible change: the map and Test read tileset and sprite pictures, the tile size comes from `map.tile` (else `settings.tileSize`, else today's 16), templates load binary-safe, and tall pictures overlap the row above (maker overhaul plan F3a)

Step id: step-f3a-pictures          Revision: r1 (EA kit, 2026-12-05)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`8baf22402b0c29c12b4090cbbd94b613f1755900`** (tree `c85f66f68eed120946af1206ba0e3c80f3938aea`). This is the ART2b4 walks merge `fbd5f21e3caee808c312b6072cdbc0670bf6a15b` (PR #136) plus the docs-only ART2b4 QA r1 review, rebuild record and README row 56; `git diff fbd5f21e 8baf2240 -- src tests tools data fixtures handoff/steps` is empty. Green on the base is **1287 pass, 0 fail**. Once Chief Of Staff has pushed this guide and the kit folder to main (docs and handoff only), branch from that kit-push commit; it is code-equal to `8baf2240`. If main has moved by the go, CoS re-checks that the move is docs-only and that `f3a-pictures-trial.patch` applies.
Branch: step/step-f3a-pictures-r1-chatA, from the kit-push base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-f3a-pictures-r1-chatA`. That branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions. The hand-back message quotes the branch, the full tip sha, the code head sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-f3a-pictures/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log**: see Hand-back)
Depends on:
- The plan, `docs/maker/ux/maker-overhaul-plan.md` (sha256 `a9267d26504e8ded740c1b3b51b038a68024cb23956886cbd29df5e9a1c7d206`; read only, cited by sha): **L81** (the F3a row: "Picture plumbing (no screen) | **No visible change**: the map and Test keep today's look. Under the hood the map and Test can read tile and sprite pictures, tiles are 32 px from `map.tile`, template loading is binary-safe, and tall things overlap the row above. Proved with test pictures in fixtures only; the templates gain no pictures | 320–370 | D1 + L2a (EA-2), EA-7.5"); **L88** (order: … ART2b4 → F3a (while the CEO judges ART2) → F3b (after his pass) → F3c → F4 …); **L92–94** (F3a is a no-screen step; F3a and F3b split because together they pass 400; steps run one after another; F4 needs F3a's plumbing); **L131** ("Test draws 16 px today, which F3a changes"; tall things overlap the row above, which the engine already draws); **L161** (DSK's three points before F3b); the F3 scope **L271–291** (day art only; the format bullet read as §6.2 `tileset`/`sprite` per EA-7.4; the registry lines in each template's `project.json` and the PNGs are F3b's); **L455–469** (the engine already draws tall things bottom-anchored and unclipped; the gap is the play-stage adapter, `looks.ts` and `load.ts` `TILE = 16`; the maker map pins a tall sprite to the cell bottom with `pointer-events: none`, and row order gives the depth); **EA-7.4** (L472–488: kinds `tileset`/`sprite`, unit `sprite` names an asset id, clips `<action>-<facing>`; the two binary gaps, `tools/maker/build.ts` utf8 reads and boot's `res.text()`); **EA-7.5** (L496–504: the F3a list: adapter and maker cells read `tileset`/`sprite`, tile size from `map.tile`, binary-safe template load, tall sprites pinned to the cell bottom); **EA-8 (a)** (L515–518: `map.tile` defaults to today's 16 and the templates keep 16 until F3b; the proof is 390×844 shots of the demo template's map and Test, base vs F3a, pixel-equal; fixture-picture tests prove the plumbing; the placement card fills line 4 only). No plan row is added or edited.
- DSK, `handoff/dsk-rulings/2026-11-27-art-f3.md` (sha256 `e4d35f6613fdf31ddc65c85089275fa6537d95372b5bd5afd370834f20845579`): **A3** (L20–24): `map.tile` stays `null` in the demo; "F3a: the demo stays as it is (no `settings.tileSize`, so today's reader fallback of 16 applies)"; F3b writes `settings.tileSize: 32` into the template only; no version bump, no migration. A1 (origin and credit) and A2 (the maker writes layer tiles; `null` in `tiles` is an empty cell) are F3b's; this step's fixture pictures use A1's origin and credit shape and A2's meaning of `tiles`.
- Format, `docs/maker/data/project-format.md` (r41, sha256 `7d89c4f41bf45cd6d24927a63896fcad4a098fba49ce313115e023da0a88b06e`; read only): `map.tile` `{w, h} | null`, null inherits `settings.tileSize` (L896, K9); `settings.tileSize` (L327); asset meta (§6.2, L420–435: `kind` L425, `tile`, `grid` L428, `tileProps` L429, `frame` L430, clips); r27 off-size tiles bottom-left anchored, never clipped (L41); asset files `assets/<assetId>.<ext>` (L297, L447). No field, kind, version or notice code is added.
- `docs/maker/art-style.md` (sha256 `8f62dd2845df41e406f8fdfc7224075e8eef1cdb5a911649f66d585f9475fb94`) L16 ("F3a moves the map and Test to 32 px from `map.tile`, and Test draws 16 px until then"): read with EA-8 (a) and DSK A3, the map and Test follow `map.tile` from this step, and the templates (no `map.tile`, no `settings.tileSize`) stay at 16 until F3b (Ruling 2).
- `docs/maker/steps/step-f2a1-carries.md` (sha256 `3a0fbc4e628bf85136669fe84c517086600cbab52ed4bc381c3b048894ba155f`) L132: "`map.tile` and the tile-size setting: **F3a**".
- `docs/rebuild/step-art2b4-walks.md` (sha256 `064985edb6ae04810edd45c5be4c255a6c74461c8637ab83814e3d6f142c497f`): its Next lines (L140, L155, L213: "not F3a … F3b still waits") were ART2b4's scope fence. F3b still waits on the CEO's ART2 look pass; the human body style is not locked; `tools/art-bake/**` is not touched here (`body.ts` stays blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`).
- BUILD_GUIDE.md (sha256 `07e3254e967883823ad517af29438e415668b4c561f5d59a8ec891e39350196f`) L28, Law 12 (no silent defaults: every value you choose is in the Decisions note).
Read first: `tools/play-stage/board.ts` (`createPlay`, `fit`, the scene build), `tools/play-stage/looks.ts` (`dress`, `unitAsset`), `tools/play-stage/page.ts` (the backdrop load), `tools/play-stage/backdrop.ts` (`loadLayer`), `tools/maker/stage.ts` (`cellsHtml`), `tools/maker/home.ts` (`landOn`, `create`, `boot`), `tools/maker/build.ts` (`collect`), then this guide's Rulings and Files in full, and the kit's test.
Kit: `handoff/steps/tests/step-f3a-pictures/` (7 files plus `SHA256SUMS`, sha256 `70920a8e32ddc449dc988738101758d942c498c9881d9b370f3b8b85ce40109d`). Copy `tests/tools/f3a-pictures.test.ts` and the two `fixtures/pictures/*.png` verbatim to the same paths in the repo; the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
Plan L81: **no visible change.** The maker map and Test look exactly as they do today, and the shots prove it (390×844, base vs F3a, pixel-equal). Under the hood: Test and the maker map can draw **tileset** and **sprite** pictures from a project's assets (§6.2); the cell size comes from `map.tile`, else `settings.tileSize`, else today's 16 (DSK A3); the maker build and the maker's template load are binary-safe, so a template may carry PNGs (none does yet); and a picture taller than its cell stands on its row and overlaps the row above, in Test (the engine's existing bottom anchor) and on the maker map (an absolutely placed child pinned to the cell bottom). Proved with two fixture pictures in `fixtures/pictures/` only; the templates and the demo fixture project gain nothing.

## Where step-f3a sits (placement card)
1. Lives at: no screen (EA-8 (a)).
2. Changes or replaces: nothing on screen.
3. Seen at once: nothing new; the map and Test are pixel-equal to the base.
4. Data path: `map.tile` → `settings.tileSize` (square) → 16 sets the cell (`tools/play-stage/art.ts` `cellOf`) · read by Test (`board.ts`: the scene's `tileW`/`tileH`, overlays, fx, lights, camera, touch) and the maker map (`tools/maker/map-pictures.ts`, scaled to the 48 px cell) · pictures: `project.assets` entries of kind `tileset` (named by a map layer's `tileset`, with `tiles` covering the grid) and `sprite` (named by a unit's `sprite`), read from `assets/<id>.<ext>` with their `tile`/`frame`, `grid.columns`, `clips` and `tileProps.anim` · templates: `data/templates/<name>.tileproj/assets/*` are built and fetched as bytes and written into a new project as bytes before `project.json` · demo data: unchanged (no `map.tile`, no `settings.tileSize`, no assets: 16 px, today's look).
5. Usable on landing: n/a (no screen).
6. Proof: the shipped test (6 tests), 24 plants, the shots (`shots-f3a.mjs`: the demo template's map and Test at 390×844 @3x, base vs F3a, pixel-equal), all 25 smokes solo at 390 and 360 with their base ok counts, and the earlier F-step plant sets.

## Rulings
1. **Scope (plan L81, EA-7.5, EA-8 (a)).** F3a is the plumbing only. Not here: the ART2 pack, its registry lines, any template or fixture-project picture, `settings.tileSize: 32`, the ground-from-logic tiles (F3b, which waits on the CEO's ART2 look pass); F3c; casting and the books/orbs abilities; any human-look work; F4's Objects tool or Units palette. Nothing in `src/**` (so nothing in `src/core` or `src/sim`); nothing game-specific outside `tools/`; the maker authors data only. No format text, field, kind, notice code or version changes (DSK A3: no bump).
2. **The cell (DSK A3, format K9).** `cellOf(manifest, map)` returns `map.tile` when both `w` and `h` are integers 1–4096 (non-square allowed, K9; `from: "map"`), else `settings.tileSize` as a square when it is an integer 1–4096 (`from: "settings"`), else 16, today's `TILE` (`from: "fallback"`, the DSK A3 legacy and pre-F3b-demo case). The demo template and the demo fixture have neither field, so they stay at 16. Nothing writes either field in this step. Every 16 that Test used for the cell now reads the cell: the scene's `tileW`/`tileH`, the reach/path/aim and link-marker overlay sheets and positions, the fx sheet, the unit and ground/canopy/brazier sheets, the light grid and lights, `fit`'s minimum scale, the camera (`floorS`, `seatCam`, `zoomAt`, `centreOn`, `clamp`, `tickCam`) and touch. Gestures read `cell.w` (`createGestureMapper` takes one square `cellPx`). Background layers already scale with the scene's `tileW`/`tileH`.
3. **No visible change (EA-8 (a) 2).** With no pictures and a 16 px cell, every value above is today's: `play.pixels` is `pixelsOf` itself, the layers array is today's, and nothing is fetched. The proof is `shots-f3a.mjs`: the demo template's map and Test at 390×844 @3x on the base and on your tree, pixel-equal.
4. **What is read (§6.2, EA-7.4).** `picturesFor(manifest, map, sprites)` lists each picture once, sorted by asset id: the `tileset` of every map layer whose `tileset` is a string and whose `tiles` cover the grid (`cols × rows` entries, each `null` or an index), and the `sprite` each unit file names (collected by `playDocsOf` into `PlayDocs.sprites`), when the asset's `kind` is `tileset` or `sprite` and its `ext` is 1–8 lowercase letters or digits. The file is `assets/<id>.<ext>` (format L297, L447). `assetOf(meta, id, w, h, cell)` turns a w × h picture and its meta into a scene asset: a tileset tile defaults to the cell width with `h = w`; a sprite frame defaults to the whole picture; `columns` is `grid.columns`, else `floor(w / fw)`; clips keep `<action>-<facing>` names, frames in range, and `fps`, `ms` and `loop` when valid; `tileProps` keeps `anim` only; a sprite keeps a `px` or `norm` anchor. It returns **null** (undrawable) for a non-object meta, a non-zero `grid.margin` or `grid.spacing`, `layout: "packed"`, or a frame larger than the picture. The engine's `Sheet` has no margin, spacing or packed frames; F3b's pack uses none.
5. **Test draws them (`board.ts`).** `createPlay` gains `cell` and `pictures(rows)`. `page.ts` loads the listed pictures through the backdrop's `loadLayer` (same checks, its own label), then calls `match.pictures(rows)` with each loaded picture's size; it returns the ids whose meta can't be drawn, and each becomes a line in Test's existing misses note ("Picture <id> can't be drawn: check its tile, frame and grid"). Loaded tileset pictures make the map's own picture layers replace the synthetic ground (layer 0); canopy and objects stay. A unit whose sprite picture loaded draws it instead of its team-coloured placeholder. Tall frames need no engine change: the engine draws every standing thing anchored at its foot and every off-size tile from the cell bottom, unclipped (plan L455–462, format r27). The layers array is built once per base layers array (a `WeakMap`), so the scene cache's identity check still holds. Today's 16 px placeholder pixels are scaled nearest-neighbour to the cell (`sized`; identity at 16).
6. **The maker map draws them (`map-pictures.ts`, `stage.ts`, `app.css`).** `loadPictures(store, folder, files)` reads every `tileset`/`sprite` asset the project lists from the store, keeps an object URL per readable picture (revoking the previous `blob:` URLs) and returns how many loaded. `home.ts` calls it from `landOn` (opening a game, a new project, or a `?project=` link; an in-page return from Test keeps what is loaded), and repaints only if at least one loaded (failures go to `fail`, the existing banner). `cellPictures(files, map, c, r, unitId)` returns `""` while nothing is loaded (today's cell, byte for byte), else the cell's ground-layer tiles (`<i class="pic">`), the unit's idle-down frame (`<i class="tall">`, through the engine's `pickClip(asset, "idle", "S")`), then the above-unit layers, each scaled to the 48 CSS px cell. `cellsHtml` puts them before the cell's text. One CSS line pins both to the cell bottom (`bottom: -1px`, over the 1 px border), tiles from the left edge and the tall frame centred, with `pointer-events: none` and pixelated scaling; the cell's text spans (not the ✦ star) become `position: relative` so they stay above the pictures. The grid is in row order, so a lower row's tall frame paints over the row above with no sorting code (plan L466–469).
7. **Binary-safe templates (EA-7.4's two gaps).** `tools/maker/build.ts` copies every template file as bytes (`readFileSync(path)`, a `Map<string, string | Buffer>`; the existing-stamp check compares bytes). In `boot`, the text loop skips picture paths (`templatePicture(path)`: a file under `<name>.tileproj/assets/`), and a new line fetches them as bytes (`bytesOf`, `arrayBuffer()`) into `pics.demo` / `pics.empty`. `create()` writes them through `withPictures(pics[state.tpl], …)`: the pictures first, sorted by path, as byte writes (`writeBytes`), so `project.json` stays the last write. Today no template has an `assets/` folder, so nothing changes.
8. **Labels.** `loadLayer` gains `what = "Background picture"` for its three messages (unchanged for backgrounds); pictures pass "Tile picture" or "Unit picture". These lines appear only for a project with such pictures; none exists yet.
9. **Rule 8, Law 12 and the art-bake fences.** All new code is one statement per line: braced bodies on their own lines, no chained control headers, and only an innermost `for (…) oneStatement;` or a braceless `if (…) continue;` / `if (…) return x;` on one line; an existing dense line takes only the expression edits quoted in the diff and gains no statement. Law 12: every value you choose is in the Decisions note (Decisions below lists the trial's). `tools/art-bake/**` is not touched, so its 8 allowed `??` lines and the `or()` Shape fields (gap, oz, t0, t1, dz, rz) are unchanged; F3a adds no `??` and no `or()` there.
10. **`home.ts` line numbers.** This step adds two lines above `home.ts` L192 (the `map-pictures.ts` import and `landOn`'s `mapPictures` call), so the base's two TS7053 errors at L192 are at **L194** on your tree. `tsc -p tools/tsconfig.json` must show exactly the same three errors and no other: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L194 twice (TS7053, the base's L192). `tsc -p tsconfig.json`: none.
11. **One parser (P2) and F2b's pins hold.** No `JSON.parse`, `formatVersion` or `kind === ` in `tools/play-stage/**` (`Picture` carries `tiles: boolean`; the asset meta is read as `meta["kind"] === "tileset"`, the same kind of read as `backdrop.ts`'s `ext`), and `tools/maker/**` keeps its one `JSON.parse` in `project-files.ts`. F2b's exact `bindStage(state.stageId, state.current ?? "");⏎    keepStage(state.stageId);⏎` stays as it is.

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`; PNGs count 0)

| File | + | − | trial / cap |
|---|---|---|---|
| `fixtures/pictures/tiles-32.png` | binary | | 0 / 0 |
| `fixtures/pictures/unit-32x48.png` | binary | | 0 / 0 |
| `tests/tools/f3a-pictures.test.ts` | 93 | 0 | 93 / 94 |
| `tools/maker/app.css` | 1 | 0 | 1 / 1 |
| `tools/maker/build.ts` | 5 | 4 | 9 / 9 |
| `tools/maker/home.ts` | 17 | 3 | 20 / 22 |
| `tools/maker/map-pictures.ts` | 44 | 0 | 44 / 45 |
| `tools/maker/stage.ts` | 4 | 3 | 7 / 7 |
| `tools/maker/store.ts` | 4 | 0 | 4 / 4 |
| `tools/play-stage/art.ts` | 58 | 0 | 58 / 59 |
| `tools/play-stage/backdrop.ts` | 8 | 8 | 16 / 16 |
| `tools/play-stage/board.ts` | 30 | 17 | 47 / 49 |
| `tools/play-stage/build.ts` | 1 | 1 | 2 / 2 |
| `tools/play-stage/camera-touch.ts` | 12 | 10 | 22 / 22 |
| `tools/play-stage/fx.ts` | 2 | 2 | 4 / 4 |
| `tools/play-stage/load.ts` | 1 | 1 | 2 / 2 |
| `tools/play-stage/looks.ts` | 8 | 6 | 14 / 14 |
| `tools/play-stage/page.ts` | 25 | 9 | 34 / 36 |
| `tools/play-stage/project.ts` | 2 | 2 | 4 / 4 |
| `tools/play-stage/touch.ts` | 5 | 5 | 10 / 10 |
| **total** | 320 | 71 | **391 / 400** (F3a's limit is the caps' sum, 400; 400 is the hard gate) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap. The plan's estimate was 320–370; the trial is 391 because Rule 8 spreads the new code over more lines; 400 is the hard gate.

### `tools/play-stage/art.ts` (new; copy exactly)
```ts
import type { Pixels } from "../../src/runtime/render/bakes.ts";
import type { Anchor, Clip } from "../../src/runtime/render/types.ts";
import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
import { TILE } from "./load.ts";
type Obj = Record<string, unknown>;
export type Cell = { readonly w: number; readonly h: number; readonly from: "map" | "settings" | "fallback" };
export type Picture = { readonly assetId: string; readonly file: string; readonly tiles: boolean };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v), list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const side = (v: unknown): number | undefined => (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 4096 ? v : undefined);
const index = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0;
export const assetsOf = (manifest: unknown): Obj => (isObj(manifest) && isObj(manifest["project"]) && isObj(manifest["project"]["assets"]) ? manifest["project"]["assets"] : {});
/** `map.tile`, else `settings.tileSize` (square), else TILE: DSK 2026-11-27 A3, no settings.tileSize (legacy and the pre-F3b demo) keeps today's 16. */
export function cellOf(manifest: unknown, map: unknown): Cell {
  const tile = isObj(map) && isObj(map["tile"]) ? map["tile"] : {}, w = side(tile["w"]), h = side(tile["h"]);
  if (w !== undefined && h !== undefined) return { w, h, from: "map" };
  const root = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, size = isObj(root["settings"]) ? side(root["settings"]["tileSize"]) : undefined;
  return size === undefined ? { w: TILE, h: TILE, from: "fallback" } : { w: size, h: size, from: "settings" };
}
/** Map layers whose tileset is a picture; tiles must cover the grid. */
export function layersOf(map: unknown): SceneLayer[] {
  const doc = isObj(map) ? map : {}, n = (side(doc["cols"]) ?? 0) * (side(doc["rows"]) ?? 0);
  return list(doc["layers"]).flatMap((l) => isObj(l) && typeof l["tileset"] === "string" && Array.isArray(l["tiles"]) && l["tiles"].length === n && l["tiles"].every((t) => t === null || index(t)) ? [{ tileset: l["tileset"], aboveUnits: l["aboveUnits"] === true, visible: l["visible"] !== false, tiles: l["tiles"] as (number | null)[] }] : []);
}
/** Tileset pictures the map's layers name and sprite pictures the units name, each once, sorted. */
export function picturesFor(manifest: unknown, map: unknown, sprites: Readonly<Record<string, string>>): Picture[] {
  const bag = assetsOf(manifest), ids = new Set([...layersOf(map).map((l) => l.tileset ?? ""), ...Object.values(sprites)]);
  return [...ids].sort().map((id) => [id, Object.hasOwn(bag, id) ? bag[id] : undefined] as const).flatMap(([id, meta]) => (isObj(meta) && (meta["kind"] === "tileset" || meta["kind"] === "sprite") && typeof meta["ext"] === "string" && /^[a-z0-9]{1,8}$/.test(meta["ext"]) ? [{ assetId: id, file: `assets/${id}.${meta["ext"]}`, tiles: meta["kind"] === "tileset" }] : []));
}
function clipsOf(meta: Obj, frames: number): Clip[] {
  return list(meta["clips"]).flatMap((c) => {
    if (!isObj(c) || typeof c["name"] !== "string" || !Array.isArray(c["frames"]) || c["frames"].length === 0 || !c["frames"].every((f) => index(f) && f < frames)) return [];
    const fps = c["fps"], ms = c["ms"], loop = c["loop"];
    return [{ name: c["name"], frames: c["frames"] as number[], ...(typeof fps === "number" && fps > 0 ? { fps } : {}), ...(Array.isArray(ms) && ms.length > 0 && ms.every(index) ? { ms: ms as number[] } : {}), ...(typeof loop === "boolean" ? { loop } : {}) }];
  });
}
/** §6.2 meta → a scene asset for a w × h picture (null if the meta is not an object). A tileset tile defaults to the cell width (h = w); a sprite frame to the whole picture. Null: margin, spacing, a packed layout or a frame bigger than the picture. */
export function assetOf(meta: unknown, id: string, w: number, h: number, cell: Cell): SceneAsset | null {
  if (!isObj(meta)) return null;
  const tiled = meta["kind"] === "tileset", box = isObj(meta[tiled ? "tile" : "frame"]) ? (meta[tiled ? "tile" : "frame"] as Obj) : {}, grid = isObj(meta["grid"]) ? meta["grid"] : {};
  const fw = side(box["w"]) ?? (tiled ? cell.w : w), fh = side(box["h"]) ?? (tiled ? fw : h), columns = side(grid["columns"]) ?? Math.floor(w / fw), rows = Math.floor(h / fh);
  if ((grid["margin"] ?? 0) !== 0 || (grid["spacing"] ?? 0) !== 0 || meta["layout"] === "packed" || fw > w || fh > h || columns * fw > w) return null;
  const clips = clipsOf(meta, columns * rows), props = Object.fromEntries(Object.entries(tiled && isObj(meta["tileProps"]) ? meta["tileProps"] : {}).flatMap(([k, p]) => (/^\d+$/.test(k) && isObj(p) && typeof p["anim"] === "string" ? [[k, { anim: p["anim"] }]] : []))), anchor = isObj(meta["anchor"]) ? meta["anchor"] : {}, units = anchor["units"];
  const at: { readonly anchor: Anchor } | Record<string, never> = !tiled && typeof anchor["x"] === "number" && typeof anchor["y"] === "number" && (units === "px" || units === "norm") ? { anchor: { x: anchor["x"], y: anchor["y"], units } } : {};
  return { sheet: { id, columns, fw, fh, ...at }, ...(clips.length > 0 ? { clips } : {}), ...(Object.keys(props).length > 0 ? { tileProps: props } : {}) };
}
/** Today's TILE-px placeholder art, nearest-neighbour to the cell (frame by frame, as frames are TILE wide). Same pixels at TILE. */
export function sized(get: (id: string) => Pixels | undefined, cell: Cell): (id: string) => Pixels | undefined {
  if (cell.w === TILE && cell.h === TILE) return get;
  const done = new Map<string, Pixels>();
  return (id) => {
    const hit = done.get(id), px = hit ?? get(id);
    if (hit !== undefined || px === undefined) return px;
    const w = (px.w / TILE) * cell.w, h = (px.h / TILE) * cell.h, data = new Uint8ClampedArray(w * h * 4), at = (i: number): number => (Math.floor((Math.floor(i / w) * TILE) / cell.h) * px.w + Math.floor(((i % w) * TILE) / cell.w)) * 4;
    for (let i = 0; i < w * h; i += 1) data.set(px.data.subarray(at(i), at(i) + 4), i * 4);
    done.set(id, { w, h, data });
    return done.get(id);
  };
}
```

### `tools/maker/map-pictures.ts` (new; copy exactly)
```ts
import type { DocText } from "../../src/editor/project/home.ts";
import type { ProjectFiles } from "../../src/project/load/types.ts";
import type { Sheet } from "../../src/runtime/render/types.ts";
import { pickClip } from "../../src/runtime/scene/world-scene.ts";
import { assetOf, assetsOf, cellOf, layersOf } from "../play-stage/art.ts";
import { readPicture } from "../play-stage/picture.ts";
import { parseProject } from "./project-files.ts";
import type { MakerStore } from "./store.ts";
type Obj = Record<string, unknown>;
type Pic = { readonly url: string; readonly w: number; readonly h: number };
/** app.css `.cell` is 48 CSS px; a cell's pictures scale to it. */
const CELL_CSS = 48;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
let pics: Readonly<Record<string, Pic>> = {};
/** Every tileset/sprite picture the project lists, read from the store. Returns how many loaded (0: nothing to redraw). */
export async function loadPictures(store: MakerStore, folder: string, files: DocText, url: (blob: Blob) => string = (blob) => URL.createObjectURL(blob)): Promise<number> {
  const parsed = parseProject(files), out: Record<string, Pic> = {};
  for (const [id, meta] of Object.entries(parsed.ok ? assetsOf(parsed.files["project.json"]) : {})) {
    if (!isObj(meta) || (meta["kind"] !== "tileset" && meta["kind"] !== "sprite") || typeof meta["ext"] !== "string") continue;
    const blob = await store.readBlob(`${folder}assets/${id}.${meta["ext"]}`), pic = blob === null ? null : readPicture(new Uint8Array(await blob.arrayBuffer()));
    if (blob === null || pic === null || !pic.ok) continue;
    out[id] = { url: url(blob), w: pic.w, h: pic.h };
  }
  for (const old of Object.values(pics).filter((p) => p.url.startsWith("blob:"))) URL.revokeObjectURL(old.url);
  pics = out;
  return Object.keys(out).length;
}
const frame = (pic: Pic, sheet: Sheet, n: number, kx: number, ky: number, cls: string): string => {
  const sx = (n % sheet.columns) * sheet.fw, sy = Math.floor(n / sheet.columns) * sheet.fh;
  return `<i class="${cls}" style="width:${sheet.fw * kx}px;height:${sheet.fh * ky}px;background:url(${pic.url}) -${sx * kx}px -${sy * ky}px / ${pic.w * kx}px ${pic.h * ky}px no-repeat"></i>`;
};
/** One cell's pictures: ground layers' tiles (bottom-left, r27), the unit's idle-down frame (bottom-centre), then above-unit layers. "" with no picture: today's cell. */
export function cellPictures(files: ProjectFiles, map: Obj, c: number, r: number, unitId: string | null): string {
  if (Object.keys(pics).length === 0) return "";
  const manifest = files["project.json"], cell = cellOf(manifest, map), kx = CELL_CSS / cell.w, ky = CELL_CSS / cell.h, bag = assetsOf(manifest), cols = typeof map["cols"] === "number" ? map["cols"] : 0;
  const draw = (id: string, n: number | null | undefined, cls: string): string => {
    const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : undefined, id, pic.w, pic.h, cell);
    return pic === undefined || asset === null || typeof n !== "number" ? "" : frame(pic, asset.sheet, n, kx, ky, cls);
  };
  const tiles = (above: boolean): string => layersOf(map).map((l) => (l.visible && l.aboveUnits === above ? draw(l.tileset ?? "", l.tiles[r * cols + c], "pic") : "")).join("");
  const unit = unitId === null ? undefined : Object.values(files).find((d) => isObj(d) && d["id"] === unitId && typeof d["sprite"] === "string"), sprite = isObj(unit) && typeof unit["sprite"] === "string" ? unit["sprite"] : "";
  const pic = Object.hasOwn(pics, sprite) ? pics[sprite] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, sprite) ? bag[sprite] : undefined, sprite, pic.w, pic.h, cell), pick = asset === null ? null : pickClip(asset, "idle", "S");
  return `${tiles(false)}${pick === null ? "" : draw(sprite, pick.clip?.frames[0] ?? pick.frame, "tall")}${tiles(true)}`;
}
```

### The edits (`git diff -U1`, base → trial; every other line of these files is unchanged)
```diff
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 8c90198..b365618 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -45,2 +45,3 @@ input.name-field { width: 100%; box-sizing: border-box; min-height: 48px; border
 .cell .who, .cell .pill { font-size: 10px; font-weight: 800; } .pill { border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--ink); padding: 1px 3px; }
+.cell .pic, .cell .tall { position: absolute; bottom: -1px; pointer-events: none; image-rendering: pixelated; } .cell .pic { left: -1px; } .cell .tall { left: 50%; transform: translateX(-50%); } .cell .pic ~ span:not(.star), .cell .tall ~ span:not(.star) { position: relative; }
 .cell .star { position: absolute; top: 0; left: 1px; font-size: 10px; font-weight: 800; line-height: 1.2; color: var(--ink); background: var(--surface); }
diff --git a/tools/maker/build.ts b/tools/maker/build.ts
index f57cc55..a27b150 100644
--- a/tools/maker/build.ts
+++ b/tools/maker/build.ts
@@ -6,6 +6,7 @@ import { ROOT, build as playBuild, refuse, release, sha, toJs } from "../play-st
 const ENTRY = "tools/maker/home.ts";
-const collect = (root: string, dev: boolean): Map<string, string> => {
-  const bag = new Map<string, string>(), seen = new Set<string>(), temps: string[] = [];
+/** Templates are copied as bytes (pictures stay binary-safe); everything else is text. */
+const collect = (root: string, dev: boolean): Map<string, string | Buffer> => {
+  const bag = new Map<string, string | Buffer>(), seen = new Set<string>(), temps: string[] = [];
   const walk = (rel: string): void => { if (seen.has(rel)) return; seen.add(rel); const raw = readFileSync(join(root, rel === "tools/maker/catalogue.json" ? "behaviour-library/behaviours.json" : rel), "utf8"); if (rel.endsWith(".json")) bag.set(`${rel}.js`, `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}`); else bag.set(rel.replace(/\.ts$/, ".js"), toJs(rel, dev ? raw : release(raw, rel), walk)); };
-  const walkDir = (dir: string, rel: string): void => { for (const name of readdirSync(dir).sort()) { const path = join(dir, name), next = rel === "" ? name : `${rel}/${name}`; if (statSync(path).isDirectory()) walkDir(path, next); else { const key = `templates/${next}`; bag.set(key, readFileSync(path, "utf8")); temps.push(key); } } };
+  const walkDir = (dir: string, rel: string): void => { for (const name of readdirSync(dir).sort()) { const path = join(dir, name), next = rel === "" ? name : `${rel}/${name}`; if (statSync(path).isDirectory()) walkDir(path, next); else { const key = `templates/${next}`; bag.set(key, readFileSync(path)); temps.push(key); } } };
   walk(ENTRY); bag.set("tokens.css", readFileSync(join(root, "tools/maker/tokens.css"), "utf8")); bag.set("app.css", readFileSync(join(root, "tools/maker/app.css"), "utf8")); walkDir(join(root, "data/templates"), ""); bag.set("templates/files.json", `${JSON.stringify({ files: temps }, null, 2)}\n`); return bag;
@@ -17,3 +18,3 @@ export function build(out: string, commit: string, root: string = ROOT, dev = fa
   const maker = join(out, "maker"), dir = join(maker, stamp);
-  if (existsSync(dir) && names.some((name) => !existsSync(join(dir, name)) || readFileSync(join(dir, name), "utf8") !== (bag.get(name) ?? ""))) throw new Error(`build: maker/${stamp} already exists with different files`);
+  if (existsSync(dir) && names.some((name) => !existsSync(join(dir, name)) || !readFileSync(join(dir, name)).equals(Buffer.from(bag.get(name) ?? "")))) throw new Error(`build: maker/${stamp} already exists with different files`);
   mkdirSync(dir, { recursive: true });
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 380cca3..23b697c 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -18,3 +18,4 @@ import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from ".
 import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen } from "./stage.ts";
-import { commitWrites, makerStore, movePrefix, readTree, type MakerStore } from "./store.ts";
+import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
+import { loadPictures } from "./map-pictures.ts";
 import { backScreen, launchTest, openSaved, type AimAt, type Next, type PlayReady } from "./test-launch.ts";
@@ -86,2 +87,3 @@ function landOn(id: string, files: DocText, stage: string | null): boolean {
   bindStage(first, id);
+  mapPictures(id, files);
   menuSet("none");
@@ -153,3 +155,3 @@ function keepStage(stage: string): void {
 async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); paint(); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
-async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), asWrites(stampNew(templates[state.tpl], state.name, id, nowIso()))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
+async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), withPictures(pics[state.tpl], asWrites(stampNew(templates[state.tpl], state.name, id, nowIso())))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
 async function rename(): Promise<void> { if (store === null || state.menu === null) return; const err = checkName(state.name); if (err !== null) { say(err); return; } const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } if (rowFrom(state.menu, parsed.files).readOnly) { say("Made with a newer TileEngine. Open only."); return; } const plan = planSave(text, renameTo(text, state.name), storedRev(parsed.files), nowIso()); if (!plan.ok) { say(plan.message); return; } const got = await commitWrites(store, prefix(state.menu), plan.writes); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
@@ -344,2 +346,13 @@ function closeBuild(): void {
 }
+const pics: Record<"demo" | "empty", Record<string, Uint8Array>> = { demo: {}, empty: {} };
+function mapPictures(id: string, files: DocText): void {
+  if (store === null) return;
+  void loadPictures(store, prefix(id), files).then((n) => (n > 0 && state.screen === "stage" ? paint() : undefined)).catch(fail);
+}
+/** A template picture, fetched as bytes (never as text). */
+const bytesOf = async (path: string): Promise<Uint8Array> => {
+  const got = await fetch(new URL(`../../${path}`, import.meta.url));
+  if (!got.ok) return Promise.reject(new Error(`Can't open: ${path}`));
+  return new Uint8Array(await got.arrayBuffer());
+};
 async function boot(): Promise<void> {
@@ -349,3 +362,4 @@ async function boot(): Promise<void> {
     const listed = await fetch(new URL("../../templates/files.json", import.meta.url)); if (!listed.ok) throw new Error("Can't open: templates/files.json"); const body = await listed.json() as { files?: unknown }; if (!Array.isArray(body.files)) throw new Error("Can't open: templates/files.json");
-    const demo: Record<string, string> = {}, empty: Record<string, string> = {}; for (const path of body.files) { if (typeof path !== "string") throw new Error("Can't open: templates/files.json"); const got = await fetch(new URL(`../../${path}`, import.meta.url)); if (!got.ok) throw new Error(`Can't open: ${path}`); const text = await got.text(); if (path.endsWith("/setup.ability.json")) { const parsed = parseProject({ "setups/setup.ability.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberAbility(parsed.files["setups/setup.ability.json"]); continue; } if (path.endsWith("/setup.talk.json")) { const parsed = parseProject({ "setups/setup.talk.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberTalk(parsed.files["setups/setup.talk.json"]); continue; } if (path.endsWith("/setup.rule.json")) { const parsed = parseProject({ "setups/setup.rule.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberRule(parsed.files["setups/setup.rule.json"]); rememberLevels(parsed.files["setups/setup.rule.json"]); continue; } if (path.endsWith("/unit.json") && !path.includes(".tileproj/")) { const parsed = parseProject({ "units/unit.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberUnit(parsed.files["units/unit.json"]); continue; } (path.includes("/demo.tileproj/") ? demo : empty)[path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = text; }
+    const demo: Record<string, string> = {}, empty: Record<string, string> = {}; for (const path of body.files.filter((f) => typeof f !== "string" || !templatePicture(f))) { if (typeof path !== "string") throw new Error("Can't open: templates/files.json"); const got = await fetch(new URL(`../../${path}`, import.meta.url)); if (!got.ok) throw new Error(`Can't open: ${path}`); const text = await got.text(); if (path.endsWith("/setup.ability.json")) { const parsed = parseProject({ "setups/setup.ability.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberAbility(parsed.files["setups/setup.ability.json"]); continue; } if (path.endsWith("/setup.talk.json")) { const parsed = parseProject({ "setups/setup.talk.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberTalk(parsed.files["setups/setup.talk.json"]); continue; } if (path.endsWith("/setup.rule.json")) { const parsed = parseProject({ "setups/setup.rule.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberRule(parsed.files["setups/setup.rule.json"]); rememberLevels(parsed.files["setups/setup.rule.json"]); continue; } if (path.endsWith("/unit.json") && !path.includes(".tileproj/")) { const parsed = parseProject({ "units/unit.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberUnit(parsed.files["units/unit.json"]); continue; } (path.includes("/demo.tileproj/") ? demo : empty)[path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = text; }
+    for (const path of body.files.filter((f): f is string => typeof f === "string" && templatePicture(f))) pics[path.includes("/demo.tileproj/") ? "demo" : "empty"][path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = await bytesOf(path);
     templates = { demo, empty }; await refresh(); state.screen = "home"; paint(); await fromUrl();
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index a68ef43..dce4d28 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -15,2 +15,3 @@ import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { icon } from "./icons.ts";
+import { cellPictures } from "./map-pictures.ts";
 import { seg } from "./widgets.ts";
@@ -99,3 +100,3 @@ function bundle(files: DocText, stageId: string): { readonly parsed: ProjectFile
 function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
-function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null): string {
+function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles): string {
   const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
@@ -107,3 +108,3 @@ function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], se
     const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
-    html += `<button type="button" class="cell t-${tone(id)}${on}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}"><span>${esc(text)}</span>${who}${star}</button>`;
+    html += `<button type="button" class="cell t-${tone(id)}${on}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}">${cellPictures(files, map, c, r, mark === null ? null : mark.id)}<span>${esc(text)}</span>${who}${star}</button>`;
   }
@@ -173,3 +174,3 @@ export function stageScreen(stageId: string, host: Host): string {
   const undo = host.readOnly || over !== "" || !canUndo(sess.stack) ? "" : `<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span>${icon("undo")}Undo</span></button></div>`;
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel)}</div>${undo}${dock}${over}`;
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed)}</div>${undo}${dock}${over}`;
 }
diff --git a/tools/maker/store.ts b/tools/maker/store.ts
index 5be1b37..ff4638b 100644
--- a/tools/maker/store.ts
+++ b/tools/maker/store.ts
@@ -4,2 +4,6 @@ export type WriteResult = { readonly ok: true } | { readonly ok: false; readonly
 export type Write = { readonly path: string; readonly text: string } | { readonly path: string; readonly bytes: Uint8Array };
+/** A template file under `<name>.tileproj/assets/` is a picture: fetched and written as bytes, never as text. */
+export const templatePicture = (path: string): boolean => /\.tileproj\/assets\/[^/]+$/.test(path);
+/** Template pictures first (sorted), so project.json stays the last write. */
+export const withPictures = (pics: Readonly<Record<string, Uint8Array>>, writes: readonly Write[]): Write[] => [...Object.entries(pics).sort(([a], [b]) => (a < b ? -1 : 1)).map(([path, bytes]) => ({ path, bytes })), ...writes];
 type Handle = { move?: (dir: Dir, name: string) => Promise<void> };
diff --git a/tools/play-stage/backdrop.ts b/tools/play-stage/backdrop.ts
index b1012e3..2834707 100644
--- a/tools/play-stage/backdrop.ts
+++ b/tools/play-stage/backdrop.ts
@@ -17,15 +17,15 @@ export type Bitmap = { readonly width: number; readonly height: number; close():
 export type Loaded = { readonly miss: string | null; readonly row: { readonly sheet: { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number }; readonly depth: number; readonly repeat: BackLayer["repeat"] } | null };
-const missed = (file: string): Loaded => ({ miss: `Background picture missing: ${file}`, row: null });
-const bad = (file: string): Loaded => ({ miss: `Background picture ${file} couldn't be opened`, row: null });
-export async function loadLayer(layer: BackLayer, art: ((file: string) => Promise<Blob | null>) | undefined, open: (blob: Blob) => Promise<Bitmap>, keep: (bmp: Bitmap) => void): Promise<Loaded> {
+const missed = (file: string, what: string): Loaded => ({ miss: `${what} missing: ${file}`, row: null });
+const bad = (file: string, what: string): Loaded => ({ miss: `${what} ${file} couldn't be opened`, row: null });
+export async function loadLayer(layer: BackLayer, art: ((file: string) => Promise<Blob | null>) | undefined, open: (blob: Blob) => Promise<Bitmap>, keep: (bmp: Bitmap) => void, what = "Background picture"): Promise<Loaded> {
   const file = layer.file;
-  if (art === undefined) return missed(file);
+  if (art === undefined) return missed(file, what);
   let bmp: Bitmap | null = null;
   try {
-    const blob = await art(file); if (blob === null) return missed(file);
-    const pic = readPicture(new Uint8Array(await blob.arrayBuffer())); if (!pic.ok) return bad(file);
-    if (!fits(pic.w, pic.h)) return { miss: `Background picture ${file} is too big to open (${pic.w} × ${pic.h} px)`, row: null };
+    const blob = await art(file); if (blob === null) return missed(file, what);
+    const pic = readPicture(new Uint8Array(await blob.arrayBuffer())); if (!pic.ok) return bad(file, what);
+    if (!fits(pic.w, pic.h)) return { miss: `${what} ${file} is too big to open (${pic.w} × ${pic.h} px)`, row: null };
     bmp = await open(blob); const fw = bmp.width, fh = bmp.height; keep(bmp);
     return { miss: null, row: { sheet: { id: layer.assetId, columns: 1, fw, fh }, depth: layer.depth, repeat: layer.repeat } };
-  } catch { return bad(file); } finally { bmp?.close(); }
+  } catch { return bad(file, what); } finally { bmp?.close(); }
 }
diff --git a/tools/play-stage/board.ts b/tools/play-stage/board.ts
index f9283a3..bff735c 100644
--- a/tools/play-stage/board.ts
+++ b/tools/play-stage/board.ts
@@ -9,3 +9,3 @@ import type { Pixels } from "../../src/runtime/render/bakes.ts";
 import type { Sheet } from "../../src/runtime/render/types.ts";
-import type { SceneAsset } from "../../src/runtime/scene/world-scene.ts";
+import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
 import { createPlayer } from "../../src/sim/player.ts";
@@ -19,2 +19,3 @@ import { createPlayFx, fxPx } from "./fx.ts";
 import { dress, dressPx, unitAsset } from "./looks.ts";
+import { assetOf, assetsOf, cellOf, layersOf, sized } from "./art.ts";
 import { paintOf, sidesOf } from "./sides.ts";
@@ -27,4 +28,4 @@ const FONT: Readonly<Record<string, readonly number[]>> = {
 const cache = new Map<string, Pixels>();
-const sheet = (id: string): Sheet => ({ id, columns: 1, fw: TILE, fh: TILE });
-const REACH = sheet("play:reach-player"), PATH = sheet("play:path-player"), AIM_A = sheet("play:aim-attack"), AIM_S = sheet("play:aim-spell");
+type Size = { readonly w: number; readonly h: number };
+const sheet = (id: string, cell: Size): Sheet => ({ id, columns: 1, fw: cell.w, fh: cell.h });
 function bake(id: string, rgb: number, letter: string): Pixels {
@@ -68,4 +69,4 @@ export const HUD_TOP = 48, ROW_FOOT = 88, PLATE_H = 44, HUD_FOOT = ROW_FOOT + PL
 export const boardBox = (viewH: number): { top: number; height: number } => ({ top: HUD_TOP, height: Math.max(0, viewH - HUD_TOP - HUD_FOOT) });
-export function fit(devW: number, devH: number, cols: number, rows: number, dpr: number): { s: number; padX: number; padY: number } {
-  const mw = cols * TILE, mh = rows * TILE, fitted = Math.floor(Math.min(devW / mw, devH / mh)), minS = Math.ceil((MIN_CELL_CSS * dpr) / TILE);
+export function fit(devW: number, devH: number, cols: number, rows: number, dpr: number, cell: Size = { w: TILE, h: TILE }): { s: number; padX: number; padY: number } {
+  const mw = cols * cell.w, mh = rows * cell.h, fitted = Math.floor(Math.min(devW / mw, devH / mh)), minS = Math.ceil((MIN_CELL_CSS * dpr) / Math.min(cell.w, cell.h));
   const s = Math.max(Number.isFinite(minS) && minS >= 1 ? minS : 1, Number.isFinite(fitted) && fitted >= 1 ? fitted : 1);
@@ -93,7 +94,10 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
   const bot = botAbilityPriority({ setup: body.rules, stepReach: step.reach, actionsPerTurn: budget.actionsPerTurn });
-  const gestures = createGestureMapper({ cellPx: TILE, tapMaxPx: 12, holdMs: 500 }, { cols: world.grid.cols, rows: world.grid.rows, unitAt: (at) => world.units.occupantAt(at) });
-  const fx = createPlayFx(body.effects, (caster, ref) => { const id = world.units.get(caster)?.unitId; return id === undefined || body.fxOf === undefined ? undefined : body.fxOf[`${id}|${ref}`]; }, body.fxBuiltins), paint = new Map<string, { readonly sprite: string; readonly asset: SceneAsset }>(), seen = new Map<string, string>();
-  let looks = dress(world.grid, body.looks), artBox: Record<string, SceneAsset> | null = null, artKey = "";
-  const marks = (body.links ?? []).map((link) => ({ band: "fxGround" as const, sheet: { id: `play:link-${Object.hasOwn(SHAPE, link.type) ? link.type : "link"}`, columns: 1, fw: 16, fh: 16 }, x: link.at.c * TILE, y: link.at.r * TILE }));
-  for (const u of world.units.all()) { const recipeId = recipeIn(body.recipes, u.unitId).id, tone = paintOf(u.side, sides.me), prior = seen.get(recipeId); if (prior === undefined) seen.set(recipeId, tone); paint.set(u.id, { sprite: prior === undefined || prior === tone ? recipeId : `${recipeId}@${tone}`, asset: unitAsset(`${recipeId}@${tone}`) }); }
+  const cell = cellOf(body.manifest, body.map), REACH = sheet("play:reach-player", cell), PATH = sheet("play:path-player", cell), AIM_A = sheet("play:aim-attack", cell), AIM_S = sheet("play:aim-spell", cell);
+  const gestures = createGestureMapper({ cellPx: cell.w, tapMaxPx: 12, holdMs: 500 }, { cols: world.grid.cols, rows: world.grid.rows, unitAt: (at) => world.units.occupantAt(at) });
+  const fx = createPlayFx(body.effects, (caster, ref) => { const id = world.units.get(caster)?.unitId; return id === undefined || body.fxOf === undefined ? undefined : body.fxOf[`${id}|${ref}`]; }, body.fxBuiltins, cell), paint = new Map<string, { readonly sprite: string; readonly asset: SceneAsset }>(), seen = new Map<string, string>();
+  let looks = dress(world.grid, body.looks, false, cell), artBox: Record<string, SceneAsset> | null = null, artKey = "", shots: Readonly<Record<string, SceneAsset>> = {}, drawn: SceneLayer[] = [], memo = new WeakMap<readonly SceneLayer[], readonly SceneLayer[]>();
+  /** With map picture layers loaded, they replace the synthetic ground (layer 0); one array per base, so the scene cache holds. */
+  const layered = (base: readonly SceneLayer[]): readonly SceneLayer[] => (drawn.length === 0 ? base : (memo.get(base) ?? memo.set(base, [...drawn, ...base.slice(1)]).get(base) ?? base));
+  const marks = (body.links ?? []).map((link) => ({ band: "fxGround" as const, sheet: sheet(`play:link-${Object.hasOwn(SHAPE, link.type) ? link.type : "link"}`, cell), x: link.at.c * cell.w, y: link.at.r * cell.h }));
+  for (const u of world.units.all()) { const recipeId = recipeIn(body.recipes, u.unitId).id, tone = paintOf(u.side, sides.me), prior = seen.get(recipeId); if (prior === undefined) seen.set(recipeId, tone); paint.set(u.id, { sprite: prior === undefined || prior === tone ? recipeId : `${recipeId}@${tone}`, asset: unitAsset(`${recipeId}@${tone}`, cell) }); }
   let selected: string | null = null, pending: Sq | null = null, reach: Sq[] = [], preview: Sq[] = [], walk: Walk | null = null, aims: Sq[] = [], aimKind: "basic" | "spell" = "basic", followId: string | null = null, onLand: (() => void) | null = null;
@@ -138,4 +142,13 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
   return {
-    world, step, intend, sync, bot, pixels: pixelsOf, autoWait, go, fx, looks, sides,
-    bare(): void { looks = dress(world.grid, body.looks, true); artBox = null; },
+    world, step, intend, sync, bot, pixels: sized(pixelsOf, cell), autoWait, go, fx, looks, sides, cell,
+    bare(): void { looks = dress(world.grid, body.looks, true, cell); artBox = null; },
+    /** Loaded tileset/sprite pictures (asset id, picture size). Returns the ids whose meta can't be drawn. */
+    pictures(rows: readonly { readonly assetId: string; readonly w: number; readonly h: number }[]): string[] {
+      const bag = assetsOf(body.manifest), got = rows.map((row) => [row.assetId, assetOf(Object.hasOwn(bag, row.assetId) ? bag[row.assetId] : undefined, row.assetId, row.w, row.h, cell)] as const);
+      shots = Object.fromEntries(got.flatMap(([id, asset]) => (asset === null ? [] : [[id, asset]])));
+      drawn = layersOf(body.map).filter((l) => Object.hasOwn(shots, l.tileset ?? ""));
+      memo = new WeakMap();
+      artBox = null;
+      return got.flatMap(([id, asset]) => (asset === null ? [id] : []));
+    },
     focus(id: string | null): void { selected = id; pending = null; preview = []; mark(); },
@@ -151,8 +164,8 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
       sync();
-      const aimSheet = aimKind === "spell" ? AIM_S : AIM_A, aimOver = world.phases.battle === "targeting" ? aims.map((c) => ({ band: "fxGround" as const, sheet: aimSheet, x: c.c * TILE, y: c.r * TILE })) : [];
-      const overlays = selected === null && world.phases.battle !== "targeting" ? marks : [...(selected === null ? [] : reach.map((c) => ({ band: "fxGround" as const, sheet: REACH, x: c.c * TILE, y: c.r * TILE }))), ...(selected === null ? [] : preview.map((c) => ({ band: "fxGround" as const, sheet: PATH, x: c.c * TILE, y: c.r * TILE }))), ...aimOver, ...marks];
-      const key = world.units.all().map((u) => paint.get(u.id)?.sprite ?? "").join("\0"); if (artBox === null || artKey !== key) { artKey = key; artBox = { ...looks.assets, "play:fx": { sheet: { id: "play:fx", columns: 4, fw: TILE, fh: TILE } } }; }
+      const aimSheet = aimKind === "spell" ? AIM_S : AIM_A, aimOver = world.phases.battle === "targeting" ? aims.map((c) => ({ band: "fxGround" as const, sheet: aimSheet, x: c.c * cell.w, y: c.r * cell.h })) : [];
+      const overlays = selected === null && world.phases.battle !== "targeting" ? marks : [...(selected === null ? [] : reach.map((c) => ({ band: "fxGround" as const, sheet: REACH, x: c.c * cell.w, y: c.r * cell.h }))), ...(selected === null ? [] : preview.map((c) => ({ band: "fxGround" as const, sheet: PATH, x: c.c * cell.w, y: c.r * cell.h }))), ...aimOver, ...marks];
+      const key = world.units.all().map((u) => paint.get(u.id)?.sprite ?? "").join("\0"); if (artBox === null || artKey !== key) { artKey = key; artBox = { ...looks.assets, ...shots, "play:fx": { sheet: { id: "play:fx", columns: 4, fw: cell.w, fh: cell.h } } }; }
       const assets = artBox;
-      const units = world.units.all().map((u) => { const row = paint.get(u.id); if (row === undefined) throw new Error("play: paint"); assets[row.sprite] = row.asset; return { id: u.id, sprite: row.sprite, at: { c: u.at.c, r: u.at.r }, offset: u.offset, facing: u.facing, alive: u.alive }; });
-      return { cols: world.grid.cols, rows: world.grid.rows, tileW: TILE, tileH: TILE, mapSeed: world.seed, assets, layers: looks.layers, units, objects: looks.objects, overlays, effects: fx.ingest(world.log, world.clock.stepMs, world.clock.now()), style: looks.style, waterTiles: looks.waterTiles, seeThroughCanopy: true as const };
+      const units = world.units.all().map((u) => { const row = paint.get(u.id), pic = body.sprites?.[u.unitId]; if (row === undefined) throw new Error("play: paint"); assets[row.sprite] = row.asset; return { id: u.id, sprite: pic !== undefined && Object.hasOwn(shots, pic) ? pic : row.sprite, at: { c: u.at.c, r: u.at.r }, offset: u.offset, facing: u.facing, alive: u.alive }; });
+      return { cols: world.grid.cols, rows: world.grid.rows, tileW: cell.w, tileH: cell.h, mapSeed: world.seed, assets, layers: layered(looks.layers), units, objects: looks.objects, overlays, effects: fx.ingest(world.log, world.clock.stepMs, world.clock.now()), style: looks.style, waterTiles: looks.waterTiles, seeThroughCanopy: true as const };
     },
diff --git a/tools/play-stage/build.ts b/tools/play-stage/build.ts
index 83f477f..767668f 100644
--- a/tools/play-stage/build.ts
+++ b/tools/play-stage/build.ts
@@ -10,3 +10,3 @@ export const ENTRY = "tools/play-stage/page.ts", PAGE = "tools/play-stage/index.
 export const toHtml = (html: string): string => html.replace(SCRIPT[0], SCRIPT[1]).replace("</title>", '</title><link rel="icon" href="data:,">');
-export const sha = (text: string): string => createHash("sha256").update(text).digest("hex");
+export const sha = (text: string | Uint8Array): string => createHash("sha256").update(text).digest("hex");
 export const strip = (src: string): string => stripTypeScriptTypes(src, { mode: "strip" });
diff --git a/tools/play-stage/camera-touch.ts b/tools/play-stage/camera-touch.ts
index 3a30cb7..21651a7 100644
--- a/tools/play-stage/camera-touch.ts
+++ b/tools/play-stage/camera-touch.ts
@@ -4,5 +4,7 @@ import { MIN_CELL_CSS, TILE } from "./board.ts";
 export type PlayCam = { x: number; y: number; s: number; follow: string | null };
+type Size = { readonly w: number; readonly h: number };
+const BASE: Size = { w: TILE, h: TILE };
 const dprOf = (dpr: number): number => (Number.isFinite(dpr) && dpr > 0 ? dpr : 1);
 /** Smallest integer scale whose cell is at least MIN_CELL_CSS at this device pixel ratio. */
-export const floorS = (dpr: number): number => Math.max(1, Math.ceil((MIN_CELL_CSS * dprOf(dpr)) / TILE));
+export const floorS = (dpr: number, cell: Size = BASE): number => Math.max(1, Math.ceil((MIN_CELL_CSS * dprOf(dpr)) / Math.min(cell.w, cell.h)));
 export const createCam = (s: number): PlayCam => ({ x: 0, y: 0, s, follow: null });
@@ -10,15 +12,15 @@ export const pan = (cam: PlayCam, dx: number, dy: number): void => { cam.follow
 export const follow = (cam: PlayCam, id: string): void => { cam.follow = id; };
-export const seatCam = (cam: PlayCam, boxS: number, dpr: number): void => { cam.s = Math.max(boxS, floorS(dpr)); };
-export function zoomAt(cam: PlayCam, z: number, devW: number, devH: number, mapW: number, mapH: number, px: number, py: number, dpr = 1): void {
-  const lo = floorS(dpr), hi = Math.max(lo, Math.ceil(6 * dprOf(dpr))), next = snapScale(z, { sMin: lo, sMax: hi }), prev = cam.s > 0 ? cam.s : 1;
+export const seatCam = (cam: PlayCam, boxS: number, dpr: number, cell: Size = BASE): void => { cam.s = Math.max(boxS, floorS(dpr, cell)); };
+export function zoomAt(cam: PlayCam, z: number, devW: number, devH: number, mapW: number, mapH: number, px: number, py: number, dpr = 1, cell: Size = BASE): void {
+  const lo = floorS(dpr, cell), hi = Math.max(lo, Math.ceil(6 * dprOf(dpr))), next = snapScale(z, { sMin: lo, sMax: hi }), prev = cam.s > 0 ? cam.s : 1;
   cam.x += px / prev; cam.y += py / prev; cam.s = next; cam.x -= px / next; cam.y -= py / next;
-  const fit = fitView(devW, devH, next, TILE, TILE), held = clampCamera(cam.x, cam.y, fit, mapW, mapH); cam.x = held.x; cam.y = held.y;
+  const fit = fitView(devW, devH, next, cell.w, cell.h), held = clampCamera(cam.x, cam.y, fit, mapW, mapH); cam.x = held.x; cam.y = held.y;
 }
-export const centreOn = (cam: PlayCam, at: { readonly c: number; readonly r: number }, fit: Fit, ox: number, tile: number, oy: number): void => { cam.x = ox + (at.c + 0.5) * tile - fit.artW / 2; cam.y = oy + (at.r + 0.5) * tile - fit.artH / 2; };
-export const clamp = (cam: PlayCam, fit: Fit, cols: number, rows: number): void => { const held = clampCamera(cam.x, cam.y, fit, cols * TILE, rows * TILE); cam.x = held.x; cam.y = held.y; };
+export const centreOn = (cam: PlayCam, at: { readonly c: number; readonly r: number }, fit: Fit, ox: number, tile: number, oy: number, tileH = tile): void => { cam.x = ox + (at.c + 0.5) * tile - fit.artW / 2; cam.y = oy + (at.r + 0.5) * tileH - fit.artH / 2; };
+export const clamp = (cam: PlayCam, fit: Fit, cols: number, rows: number, cell: Size = BASE): void => { const held = clampCamera(cam.x, cam.y, fit, cols * cell.w, rows * cell.h); cam.x = held.x; cam.y = held.y; };
 /** Ease toward the followed cell. 180 ms is the banner-scale hold, not a hidden engine rule. */
-export const tickCam = (cam: PlayCam, dt: number, at: { readonly c: number; readonly r: number }, fit: Fit): void => {
+export const tickCam = (cam: PlayCam, dt: number, at: { readonly c: number; readonly r: number }, fit: Fit, cell: Size = BASE): void => {
   if (cam.follow === null) return;
-  cam.x = easeCamera(cam.x, (at.c + 0.5) * TILE - fit.artW / 2, dt, 180);
-  cam.y = easeCamera(cam.y, (at.r + 0.5) * TILE - fit.artH / 2, dt, 180);
+  cam.x = easeCamera(cam.x, (at.c + 0.5) * cell.w - fit.artW / 2, dt, 180);
+  cam.y = easeCamera(cam.y, (at.r + 0.5) * cell.h - fit.artH / 2, dt, 180);
 };
diff --git a/tools/play-stage/fx.ts b/tools/play-stage/fx.ts
index 01842e7..b1b3f6d 100644
--- a/tools/play-stage/fx.ts
+++ b/tools/play-stage/fx.ts
@@ -38,3 +38,3 @@ const houseCue = (entry: { seq: number; tick: number; action: Action }, stepMs:
 
-export function createPlayFx(docs?: readonly unknown[], pick?: (caster: string, ref: string) => string | undefined, builtins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>) {
+export function createPlayFx(docs?: readonly unknown[], pick?: (caster: string, ref: string) => string | undefined, builtins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>, cell: { readonly w: number; readonly h: number } = { w: TILE, h: TILE }) {
   const table = new Map(stock);
@@ -43,3 +43,3 @@ export function createPlayFx(docs?: readonly unknown[], pick?: (caster: string,
     for (const [id, values] of Object.entries(builtins)) table.set(id, { rev: 1, values });
-  const engine = createCastFx({ sheetOf: () => FX_SHEET, clipOf: () => FX_CLIP, values: (ref) => table.get(ref) ?? null });
+  const sheet = { ...FX_SHEET, fw: cell.w, fh: cell.h }, engine = createCastFx({ sheetOf: () => sheet, clipOf: () => FX_CLIP, values: (ref) => table.get(ref) ?? null });
   return {
diff --git a/tools/play-stage/load.ts b/tools/play-stage/load.ts
index 6e5e105..a2c3722 100644
--- a/tools/play-stage/load.ts
+++ b/tools/play-stage/load.ts
@@ -23,3 +23,3 @@ export const recipeOf = (id: string): Recipe => (Object.hasOwn(RECIPES, id) ? RE
 export type Looks = { readonly canopy: readonly (readonly [number, number])[]; readonly braziers: readonly (readonly [number, number])[] };
-export type PlayDocs = { readonly manifest: unknown; readonly map: unknown; readonly stage: unknown; readonly links?: readonly CoreLink[]; readonly rules: BattleSetup; readonly hostSeed?: number; readonly talk?: Readonly<Record<string, string>>; readonly effects?: readonly unknown[]; readonly fxOf?: Readonly<Record<string, string>>; readonly fxBuiltins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>; readonly looks?: Looks; readonly chosen?: readonly string[]; readonly bench?: readonly { readonly unitId: string; readonly hp: number }[]; readonly tiles?: readonly CoreTileType[]; readonly names?: Readonly<Record<string, string>>; readonly recipes: Readonly<Record<string, Recipe>>; readonly win?: WinRule; readonly levels?: LevelSetup; readonly backdrop?: readonly { readonly assetId: string; readonly file: string; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" }[]; readonly art?: (file: string) => Promise<Blob | null> };
+export type PlayDocs = { readonly manifest: unknown; readonly map: unknown; readonly stage: unknown; readonly links?: readonly CoreLink[]; readonly rules: BattleSetup; readonly hostSeed?: number; readonly talk?: Readonly<Record<string, string>>; readonly effects?: readonly unknown[]; readonly fxOf?: Readonly<Record<string, string>>; readonly fxBuiltins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>; readonly looks?: Looks; readonly chosen?: readonly string[]; readonly bench?: readonly { readonly unitId: string; readonly hp: number }[]; readonly tiles?: readonly CoreTileType[]; readonly names?: Readonly<Record<string, string>>; readonly recipes: Readonly<Record<string, Recipe>>; readonly sprites?: Readonly<Record<string, string>>; readonly win?: WinRule; readonly levels?: LevelSetup; readonly backdrop?: readonly { readonly assetId: string; readonly file: string; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" }[]; readonly art?: (file: string) => Promise<Blob | null> };
 export function docsToInput(docs: PlayDocs & { readonly talk: Readonly<Record<string, string>>; readonly chosen: readonly string[]; readonly tiles: readonly CoreTileType[] }): { input: SimInput; talk: Readonly<Record<string, string>> } {
diff --git a/tools/play-stage/looks.ts b/tools/play-stage/looks.ts
index 148132b..fb59b26 100644
--- a/tools/play-stage/looks.ts
+++ b/tools/play-stage/looks.ts
@@ -27,3 +27,5 @@ export const picturesOf = (own: (id: string) => Pixels | undefined, link: { pixe
 export const litPlan = (lighting: { plan(world: LightWorld, lights: readonly Light[], wash: number, dim: number, res: number, fx?: FxLit): LightPlan }, looks: { readonly light: LightWorld; readonly lights: readonly Light[] }, lit: FxLit): LightPlan => lighting.plan(looks.light, looks.lights, WASH, 0, LIGHT_RES, lit);
-export const unitAsset = (id: string): SceneAsset => ({ sheet: { id: animId(id), columns: 2, fw: TILE, fh: TILE }, clips: [{ name: "idle", frames: [0, 1] }] });
+type Size = { readonly w: number; readonly h: number };
+const BASE: Size = { w: TILE, h: TILE };
+export const unitAsset = (id: string, cell: Size = BASE): SceneAsset => ({ sheet: { id: animId(id), columns: 2, fw: cell.w, fh: cell.h }, clips: [{ name: "idle", frames: [0, 1] }] });
 const animPx = (rgb: number): Pixels => {
@@ -44,3 +46,3 @@ type Grid = { readonly cols: number; readonly rows: number; tileTypeAt(at: { rea
 const cycle = (name: string, n: number) => ({ cycle: { ramp: { name, steps: Array.from({ length: n }, (_, i) => i) } } });
-export function dress(grid: Grid, looks?: Looks, bare = false) {
+export function dress(grid: Grid, looks?: Looks, bare = false, cell: Size = BASE) {
   const n = grid.cols * grid.rows, tiles: (number | null)[] = [], blocks = new Uint8Array(n);
@@ -49,4 +51,4 @@ export function dress(grid: Grid, looks?: Looks, bare = false) {
   if (looks !== undefined && canopy !== undefined) for (const [c, r] of looks.canopy) canopy[r * grid.cols + c] = 0;
-  const assets: Record<string, SceneAsset> = { "play:ground": { sheet: { id: "play:ground", columns: 3, fw: TILE, fh: TILE }, styled: true, tileProps: { "1": { motion: cycle("water", 3) } } } };
-  if (canopy !== undefined) { assets["play:canopy"] = { sheet: { id: "play:canopy", columns: 1, fw: TILE, fh: TILE }, motion: { sway: { trunkFrom: 8 } } }; assets["play:brazier"] = { sheet: { id: "play:brazier", columns: 1, fw: TILE, fh: TILE }, styled: true, motion: cycle("fire", 3) }; }
+  const assets: Record<string, SceneAsset> = { "play:ground": { sheet: { id: "play:ground", columns: 3, fw: cell.w, fh: cell.h }, styled: true, tileProps: { "1": { motion: cycle("water", 3) } } } };
+  if (canopy !== undefined) { assets["play:canopy"] = { sheet: { id: "play:canopy", columns: 1, fw: cell.w, fh: cell.h }, motion: { sway: { trunkFrom: 8 } } }; assets["play:brazier"] = { sheet: { id: "play:brazier", columns: 1, fw: cell.w, fh: cell.h }, styled: true, motion: cycle("fire", 3) }; }
   const braziers = looks?.braziers ?? [];
@@ -58,4 +60,4 @@ export function dress(grid: Grid, looks?: Looks, bare = false) {
     waterTiles: { "play:ground": [1] as const },
-    light: { cols: grid.cols, rows: grid.rows, tileW: TILE, tileH: TILE, blocks },
-    lights: braziers.map(([c, r]) => ({ x: (c + 0.5) * TILE, y: (r + 0.5) * TILE, radius: 3 * TILE, colour: FLAME_RAMP[2] })),
+    light: { cols: grid.cols, rows: grid.rows, tileW: cell.w, tileH: cell.h, blocks },
+    lights: braziers.map(([c, r]) => ({ x: (c + 0.5) * cell.w, y: (r + 0.5) * cell.h, radius: 3 * cell.w, colour: FLAME_RAMP[2] })),
   };
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 2d22929..1846ee6 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -6,4 +6,5 @@ import type { LinkEvent } from "../../src/rules/session/links.ts";
 import type { SessionParty } from "../../src/types/core-types.ts";
-import { loadLayer } from "./backdrop.ts";
-import { boardBox, fit, TILE } from "./board.ts";
+import { loadLayer, type Bitmap } from "./backdrop.ts";
+import { boardBox, fit } from "./board.ts";
+import { picturesFor } from "./art.ts";
 import { centreOn, clamp, createCam, seatCam, tickCam, type PlayCam } from "./camera-touch.ts";
@@ -31,5 +32,5 @@ const band = (): { s: number; padX: number; padY: number; devW: number; devH: nu
   const ratio = dpr(), devW = canvas.clientWidth * ratio, devH = canvas.clientHeight * ratio;
-  return { ...fit(devW, devH, match.world.grid.cols, match.world.grid.rows, ratio), devW, devH };
+  return { ...fit(devW, devH, match.world.grid.cols, match.world.grid.rows, ratio, match.cell), devW, devH };
 };
-const seat = (): void => { const box = band(); if (canvas.clientWidth > 0) { seatCam(cam, box.s, dpr()); seated = true; } };
+const seat = (): void => { const box = band(); if (canvas.clientWidth > 0) { seatCam(cam, box.s, dpr(), match.cell); seated = true; } };
 const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
@@ -48,3 +49,3 @@ const hud = createHud({
   choose: (kind) => match.choose(kind), wait: () => match.wait(), endTurn: () => match.endTurn(), menu: () => undefined,
-  restart: () => { if (back !== undefined) end.go(); else location.reload(); }, closeTalk: () => match.closeTalk(), recentre: () => { const at = match.recentreTarget(); if (at === null) return; const b = band(), f = fitView(b.devW, b.devH, cam.s, TILE, TILE); centreOn(cam, at, f, 0, TILE, 0); clamp(cam, f, match.world.grid.cols, match.world.grid.rows); },
+  restart: () => { if (back !== undefined) end.go(); else location.reload(); }, closeTalk: () => match.closeTalk(), recentre: () => { const at = match.recentreTarget(); if (at === null) return; const b = band(), f = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, at, f, 0, match.cell.w, 0, match.cell.h); clamp(cam, f, match.world.grid.cols, match.world.grid.rows, match.cell); },
 });
@@ -54,4 +55,4 @@ const driver = createDriver({
     if (!seated) seat();
-    const box = band(), shown = fitView(box.devW, box.devH, cam.s, TILE, TILE);
-    if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown); }
+    const box = band(), shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
+    if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown, match.cell); }
     const seen = match.view(), note = misses.length === 0 ? seen.note : seen.note === null ? misses.join("\n") : `${seen.note}\n${misses.join("\n")}`; hud.render({ ...seen, note });
@@ -61,3 +62,18 @@ const driver = createDriver({
 });
-void Promise.all((docs.backdrop ?? []).map((layer) => loadLayer(layer, docs.art, (blob) => createImageBitmap(blob), (bmp) => { const canvas = new OffscreenCanvas(bmp.width, bmp.height), g = canvas.getContext("2d"); if (g === null) throw new Error(layer.file); g.imageSmoothingEnabled = false; g.drawImage(bmp, 0, 0); sheets.set(layer.assetId, canvas); }))).then((rows) => { for (const row of rows) if (row.miss !== null) { misses.push(row.miss); driver.stats.failed += 1; } const list = rows.flatMap((row) => row.row === null ? [] : [row.row]); painted = list; held = null; if (list.length > 0) match.bare(); });
+const keep = (id: string, file: string) => (bmp: Bitmap): void => {
+  const canvas = new OffscreenCanvas(bmp.width, bmp.height), g = canvas.getContext("2d");
+  if (g === null) {
+    throw new Error(file);
+  }
+  g.imageSmoothingEnabled = false;
+  g.drawImage(bmp, 0, 0);
+  sheets.set(id, canvas);
+};
+const pics = picturesFor(docs.manifest, docs.map, docs.sprites ?? {});
+void Promise.all(pics.map((pic) => loadLayer({ assetId: pic.assetId, file: pic.file, depth: 1, repeat: "none" }, docs.art, (blob) => createImageBitmap(blob), keep(pic.assetId, pic.file), pic.tiles ? "Tile picture" : "Unit picture"))).then((rows) => {
+  const shown = rows.flatMap((row, i) => (row.row === null ? [] : [{ assetId: pics[i]?.assetId ?? "", w: row.row.sheet.fw, h: row.row.sheet.fh }])), lines = [...rows.flatMap((row) => (row.miss === null ? [] : [row.miss])), ...match.pictures(shown).map((id) => `Picture ${id} can't be drawn: check its tile, frame and grid`)];
+  misses.push(...lines);
+  driver.stats.failed += lines.length;
+});
+void Promise.all((docs.backdrop ?? []).map((layer) => loadLayer(layer, docs.art, (blob) => createImageBitmap(blob), keep(layer.assetId, layer.file)))).then((rows) => { for (const row of rows) if (row.miss !== null) { misses.push(row.miss); driver.stats.failed += 1; } const list = rows.flatMap((row) => row.row === null ? [] : [row.row]); painted = list; held = null; if (list.length > 0) match.bare(); });
 const touch = createTouch({ match, cam, box: () => { const ratio = dpr(), rect = canvas.getBoundingClientRect(), raw = canvas.width === 300 && canvas.height === 150, devW = !raw && canvas.width > 0 ? canvas.width : canvas.clientWidth * ratio, devH = !raw && canvas.height > 0 ? canvas.height : canvas.clientHeight * ratio; return { devW, devH, kx: rect.width > 0 && !raw && canvas.width > 0 ? canvas.width / rect.width : ratio, ky: rect.height > 0 && !raw && canvas.height > 0 ? canvas.height / rect.height : ratio, cols: match.world.grid.cols, rows: match.world.grid.rows }; } });
@@ -74,3 +90,3 @@ if (aim?.unitId !== undefined) {
     const body = match.world.units.all().find((u) => u.alive && u.unitId === aim.unitId);
-    if (body !== undefined) { const b = band(), shown = fitView(b.devW, b.devH, cam.s, TILE, TILE); centreOn(cam, body.at, shown, 0, TILE, 0); clamp(cam, shown, match.world.grid.cols, match.world.grid.rows); }
+    if (body !== undefined) { const b = band(), shown = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, body.at, shown, 0, match.cell.w, 0, match.cell.h); clamp(cam, shown, match.world.grid.cols, match.world.grid.rows, match.cell); }
   } else {
diff --git a/tools/play-stage/project.ts b/tools/play-stage/project.ts
index 1a830b4..9bd5c5c 100644
--- a/tools/play-stage/project.ts
+++ b/tools/play-stage/project.ts
@@ -71,3 +71,3 @@ export function playDocsOf(store: ProjectStore, stageId?: string): PlayOut {
   const stats: Record<string, { hp: number; atk: number }> = {}, reach: Record<string, number> = {}, abilities: Record<string, { reach: number; damage: number; effectRef: string }[]> = {}, names: Record<string, string> = {}, fxOf: Record<string, string> = {};
-  const builtins: Record<string, Obj> = {};
+  const builtins: Record<string, Obj> = {}, sprites: Record<string, string> = Object.fromEntries(Object.entries(store.units).flatMap(([id, unit]) => (typeof unit["sprite"] === "string" ? [[id, unit["sprite"]]] : [])));
   for (const [id, unit] of Object.entries(store.units)) {
@@ -92,3 +92,3 @@ export function playDocsOf(store: ProjectStore, stageId?: string): PlayOut {
   const host = typeof stage["seed"] === "number" ? stage["seed"] : undefined, cap = Math.min(typeof gear["size"] === "number" ? gear["size"] : chosen.length, Array.isArray(stage["playerSpawns"]) ? stage["playerSpawns"].length : chosen.length), win = winOf(store, stage), levels = levelsOf(store, stage), backdrop = backdropOf(root, map);
-  return { manifest: store.manifest, map, stage, links: core.doc.links ?? [], rules: { base: { hp: hp0, atk: atk0 }, stats, hitClass: "basic", ...(Object.keys(reach).length > 0 ? { reach } : {}), ...(Object.keys(abilities).length > 0 ? { abilities } : {}) }, ...(host === undefined ? {} : { hostSeed: host }), talk, chosen: chosen.slice(0, cap), tiles, names, recipes, ...(win === undefined ? {} : { win }), ...(levels === undefined ? {} : { levels }), ...(backdrop.length === 0 ? {} : { backdrop }), effects: Object.values(store.effects), ...(Object.keys(fxOf).length > 0 ? { fxOf } : {}), ...(Object.keys(builtins).length > 0 ? { fxBuiltins: builtins } : {}) };
+  return { manifest: store.manifest, map, stage, links: core.doc.links ?? [], rules: { base: { hp: hp0, atk: atk0 }, stats, hitClass: "basic", ...(Object.keys(reach).length > 0 ? { reach } : {}), ...(Object.keys(abilities).length > 0 ? { abilities } : {}) }, ...(host === undefined ? {} : { hostSeed: host }), talk, chosen: chosen.slice(0, cap), tiles, names, recipes, ...(Object.keys(sprites).length === 0 ? {} : { sprites }), ...(win === undefined ? {} : { win }), ...(levels === undefined ? {} : { levels }), ...(backdrop.length === 0 ? {} : { backdrop }), effects: Object.values(store.effects), ...(Object.keys(fxOf).length > 0 ? { fxOf } : {}), ...(Object.keys(builtins).length > 0 ? { fxBuiltins: builtins } : {}) };
 }
diff --git a/tools/play-stage/touch.ts b/tools/play-stage/touch.ts
index 27e0703..dc0ea23 100644
--- a/tools/play-stage/touch.ts
+++ b/tools/play-stage/touch.ts
@@ -11,6 +11,6 @@ type Pinch = { dist: number; x: number; y: number; s: number };
 /** Pointer gestures for the play page. No DOM globals: the page owns capture. */
-export function createTouch(o: { match: { pointer(s: PointerSample): void }; cam: PlayCam; box: () => TouchBox }): {
+export function createTouch(o: { match: { pointer(s: PointerSample): void; readonly cell?: { readonly w: number; readonly h: number } }; cam: PlayCam; box: () => TouchBox }): {
   down(e: TouchEv): void; move(e: TouchEv): void; up(e: TouchEv): void; cancel(e: TouchEv): void; hit(offsetX: number, offsetY: number): { x: number; y: number };
 } {
-  const pts = new Map<number, Pt>();
+  const pts = new Map<number, Pt>(), cell = o.match.cell ?? { w: TILE, h: TILE };
   let drag = false, pinch = false, armed: number | null = null, base: Pinch | null = null, ax = 0, ay = 0, clock = 0;
@@ -18,3 +18,3 @@ export function createTouch(o: { match: { pointer(s: PointerSample): void }; cam
   const hit = (ox: number, oy: number): { x: number; y: number } => {
-    const b = o.box(), f = fitView(b.devW, b.devH, o.cam.s, TILE, TILE);
+    const b = o.box(), f = fitView(b.devW, b.devH, o.cam.s, cell.w, cell.h);
     return { x: (ox * b.kx - f.padX) / f.s + o.cam.x, y: (oy * b.ky - f.padY) / f.s + o.cam.y };
@@ -46,3 +46,3 @@ export function createTouch(o: { match: { pointer(s: PointerSample): void }; cam
         o.cam.x = base.x; o.cam.y = base.y; o.cam.s = base.s;
-        zoomAt(o.cam, base.s * (now / base.dist), b.devW, b.devH, b.cols * TILE, b.rows * TILE, ((pr[0].ox + pr[1].ox) / 2) * b.kx, ((pr[0].oy + pr[1].oy) / 2) * b.ky, b.kx);
+        zoomAt(o.cam, base.s * (now / base.dist), b.devW, b.devH, b.cols * cell.w, b.rows * cell.h, ((pr[0].ox + pr[1].ox) / 2) * b.kx, ((pr[0].oy + pr[1].oy) / 2) * b.ky, b.kx, cell);
         return;
@@ -51,3 +51,3 @@ export function createTouch(o: { match: { pointer(s: PointerSample): void }; cam
       if (!drag && Math.hypot(e.clientX - ax, e.clientY - ay) >= 10) { drag = true; if (armed !== null) send("cancel", e, armed); armed = null; }
-      if (drag && prev !== undefined) { const s = o.cam.s || 1; pan(o.cam, -((e.clientX - prev.x) * b.kx) / s, -((e.clientY - prev.y) * b.ky) / s); clamp(o.cam, fitView(b.devW, b.devH, o.cam.s, TILE, TILE), b.cols, b.rows); }
+      if (drag && prev !== undefined) { const s = o.cam.s || 1; pan(o.cam, -((e.clientX - prev.x) * b.kx) / s, -((e.clientY - prev.y) * b.ky) / s); clamp(o.cam, fitView(b.devW, b.devH, o.cam.s, cell.w, cell.h), b.cols, b.rows, cell); }
       else if (!drag) send("move", e);
```

### Fixtures and the shipped test
`fixtures/pictures/tiles-32.png` (64×32: tile 0 a green checker, tile 1 water stripes; asset id `asset_ded6e9bb2d31f627`, sha256 `ded6e9bb2d31f62726273a5c9e9da294aa8d360535aeb75cfea36d955e75aaac`) and `fixtures/pictures/unit-32x48.png` (64×48: two 32×48 frames of a red figure; asset id `asset_269ca579dd2c1e9b`, sha256 `269ca579dd2c1e9b0bc30a4e13f28124feb0d7baa07ab164d58144fbe8da0b38`): copy them from the kit; the kit's `fixture-pngs.py` regenerates them byte for byte. `tests/tools/f3a-pictures.test.ts` (sha256 `4c23d14d798e69fdd32c621a24b1453b7dcd984b32587b6ed7142e23d09c07cb`, 93 lines): copy verbatim.

## Existing tests changed by ruling
None. Every existing test passes unchanged.

## Smoke lines
No smoke is edited. All 25 smokes pass solo at 390 and 360 with the base's ok counts: s0-play-input 14; s10b-effect-data 8; s10c-effect-editor 8; s10d-builtin-effects 8; s11a-export-mvp 6; s11a2-ready-sheet 6; s11b-debug-apk 6; s11c1-budgets 6; s3-test 18; s4a-stage-paint 16; s4b-stage-place 16; s4c-stages-maps 18; s5a-units 16; s5b-abilities 16; s5c-add-ability 16; s6a-win-rules 18; s6b-levels 16; s6c-checkpoint 18; s6d-baseline 14; s7-stage-links 20; s8-autosave-links 16; s8c-baseline-walk 8; s9-art-backgrounds 12; s9b-art-upload 14; s9c-link-markers 6.

## Tests that prove it is done
`tests/tools/f3a-pictures.test.ts`, 6 tests: (1) the cell order map → settings → 16, and the demo fixture and template both fall back to 16 with no template `assets/`; (2) with no pictures the demo's Test is today's (16 px, `play.pixels === pixelsOf`, the `play:ground` layer, `pictures([])` is `[]`, one layers array); (3) the fixture pictures: `picturesFor` lists both, the scene is 32 px with the map's tileset layer and canopy, the tileset and sprite sheets, clips and `tileProps`, the placeholders and overlays at 32, `fit` and `floorS` read the cell, and the draw list stands the 48 px sprite on its row reaching into the row above; (4) an undrawable meta is named and the placeholder ground stays; (5) the maker cell's exact picture markup at 48 px, `""` with no picture, and the CSS line; (6) binary-safe templates: the build copies a PNG byte for byte and lists it, `templatePicture`, `withPictures`'s order, a byte round-trip through the store, and `boot`'s two template loops.

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-f3a-pictures/plants-f3a.py` from the repo root on the finished tree must print `24/24 caught` and leave the tree clean. Each plant edits one anchor (quoted below, each exactly once in its file, none a substring of another in the same file), runs the shipped test and restores the file. The shots also catch a changed fallback: with `{ w: TILE, h: TILE, from: "fallback" }` edited to 24, `shots-f3a.mjs` prints DIFFERENT and exits 1.

## Plant anchors (quoted exactly; ⏎ is a newline)
- `tools/play-stage/art.ts`: A1 ``{ w: TILE, h: TILE, from: "fallback" }`` · A2 ``if (w !== undefined && h !== undefined) return { w, h, from: "map" };`` · A3 ``return size === undefined ? { w: TILE`` · A4 ``h = side(tile["h"]);`` · A5 ``side(box["w"]) ?? (tiled ? cell.w : w)`` · A6 `` (grid["margin"] ?? 0) !== 0 ||  `` · A7 ``? [[k, { anim: p["anim"] }]] : []`` · A8 ``   if (cell.w === TILE && cell.h === TILE) return get;⏎ `` · A9 ``return [...ids].sort().map(`` · A10 ``tiles: meta["kind"] === "tileset" }``
- `tools/play-stage/board.ts`: B1 ``(drawn.length === 0 ? base :`` · B2 ``sprite: pic !== undefined && Object.hasOwn(shots, pic) ? pic : row.sprite,`` · B3 ``return got.flatMap(([id, asset]) => (asset === null ? [id] : []));`` · B4 ``({ id, columns: 1, fw: cell.w, fh: cell.h })`` · B7 ``(memo.get(base) ?? memo.set(base, [...drawn, ...base.slice(1)]).get(base) ?? base)``
- `tools/play-stage/looks.ts`: B5 ``tileW: cell.w, tileH: cell.h, blocks``
- `tools/play-stage/project.ts`: B6 ``(typeof unit["sprite"] === "string" ? [[id, unit["sprite"]]] : [])``
- `tools/maker/build.ts`: C1 ``bag.set(key, readFileSync(path));``
- `tools/maker/store.ts`: C2 ``({ path, bytes })), ...writes];`` · C3 ``/\.tileproj\/assets\/[^/]+$/``
- `tools/maker/home.ts`: C4 ``return new Uint8Array(await got.arrayBuffer());`` · C5 ``|| !templatePicture(f))) {``
- `tools/maker/map-pictures.ts`: M1 ``height:${sheet.fh * ky}px``
- `tools/maker/app.css`: M2 ``bottom: -1px; pointer-events: none; image-rendering``

## Decisions note: what to name (Law 12)
The trial's values; name yours the same way (value and reason):
- The fallback cell is 16 (`TILE`), DSK A3; `cellOf` returns `from` so a later reader report can use it. No report row is added: the DSK note's "r42 records … the reader reports it per Law 12" names no code, severity or place and r42 is not on main (Open question 1).
- `map.tile` and `settings.tileSize` count only as integers 1–4096 (4096: the largest picture side a phone canvas takes, as `picture.ts`'s check); anything else falls through to the next source.
- Placeholders scale nearest-neighbour from 16 to the cell, cached per sheet id (a fixed set of placeholder ids).
- Gestures use `cell.w` (one square `cellPx`); touch and the camera use `w` and `h`.
- Map picture layers replace the synthetic ground (layer 0) once a tileset picture loads; canopy and objects stay.
- A loaded unit sprite replaces the team-coloured placeholder (no tint).
- `tileProps` keeps `anim` only (`motion` and `lightSource` are later steps); `margin`, `spacing` and `packed` are undrawable and named.
- Pictures are listed sorted by asset id; template pictures are written sorted by path, before every text write.
- Maker pictures: 48 CSS px cell (`app.css` `.cell`), `bottom: -1px` and `left: -1px` (over the border), the unit's idle-down frame, loaded once per landing on a game's map.
- Messages: "Tile picture …", "Unit picture …", "Picture <id> can't be drawn: check its tile, frame and grid".
- `home.ts`: two new lines above L192 move the base's TS7053 pair to L194 (Ruling 10).

## Acceptance
- `npm ci && npm run green` exits 0 at **1287 + 6 = 1293** or more, 0 failing; the shipped test is byte-identical to the kit's.
- `tsc -p tools/tsconfig.json`: only `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L194 twice (TS7053); `tsc -p tsconfig.json`: none; eslint `--max-warnings 0`: clean.
- `plants-f3a.py`: 24/24; F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12 and F0c 13/13 still caught (F1's set is stale on the base, see Not in this step); tree clean after each.
- `shots-f3a.mjs <base worktree> <your worktree> <out>`: "map: same", "test: same", "shots: pixel-equal".
- All 25 smokes solo at 390 and 360 with the counts above.
- Size: every file at or under its cap; total at or under 400; only the Files list changed.
- Rule 8 scan of the diff: clean. No new `??` or `or()` anywhere in `tools/art-bake/**` (untouched). `git status` clean.
- `data/**`, `fixtures/demo.tileproj/**`, `src/**`, `tools/art-bake/**` (`body.ts` blob `4977e22c…`), the plan and every kit folder unchanged.

## Must NOT
No edits outside the Files list. Not `src/**` (core, sim, runtime, project reader: none), `tools/art-bake/**`, `tools/export/**`, `tools/apk/**`, `data/**` (no template picture, no `settings.tileSize`, no `map.tile`, no registry line), `fixtures/demo.tileproj/**`, `docs/**`, any smoke, any kit folder, the root `package.json` or `package-lock.json`. No new notice code, format field or version. No new dependency. No visible change on the map or in Test. No maker UI to add tileset or sprite pictures. No F3b, F3c, F4, casting or human-look work. Never commit a full test log.

## Not in this step (carries)
- F3b: the ART2 pack PNGs and registry in the templates, `settings.tileSize: 32`, the maker writing ground tiles (DSK A1, A2), Simple-blocks words; it waits on the CEO's ART2 look pass.
- F3c, F4 (Objects with F3b's pictures), F5, casting, the books/orbs abilities, human looks.
- A maker way to add `tileset`/`sprite` pictures; `tileProps.motion`/`lightSource`; margins, spacing and packed sheets.
- The asset check (H4) counting tileset/sprite files (Open question 4).
- F1's kit plants (`plants-f1.py`) are stale on the base (P10's file went in F2a2b; P20 no longer matches); they are not run here and the folder stays as history.

## Open questions (EA)
1. **The Law 12 report for the 16 fallback.** DSK A3 L24: "r42 records: absent `settings.tileSize` … resolves to 16, and the reader reports it per Law 12." r42 is not on main (the format is r41) and the note gives no code, severity or surface. This kit adds no report (a new notice row would also be a visible change). If EA rules the report is F3a's, DSK must first write r42's row (code, severity, path, where it shows); then this guide gains a ruling and the trial is redone.
2. `art-style.md` L16 says F3a moves the map and Test to 32 px; EA-8 (a) and DSK A3 keep the templates at 16 until F3b. The kit follows EA-8 and DSK (32 when a project sets it). A wording fix in `art-style.md` is an EA/UX call, not this step.
3. EA-7.5's "the fallback until art lands is UX's spec (terrain swatch plus icon, a disc with an initial)" is superseded by EA-8 (a)'s "no visible change"; F3a draws today's look.
4. The asset check (H4) still checks only background layers' files; extending it to `tileset`/`sprite` assets is not in the F3a row.
5. Nothing in the maker adds a `tileset` or `sprite` asset yet; the plumbing is proved by fixtures only (plan L81).

## EA trial record
Trial `f3a-pictures-trial.patch` on `8baf2240`: commit `9b618502caab0735eacfccd921f01dd35201c0fa` (tree `c59b7bc3229e40c519b4301875b1bcd2ec2cdd81`), G-TileEngine identity, local `git am` on a fresh clone gives the same tree (not on GitHub). Green **1293 pass, 0 fail**; tools tsc the 3 errors above; root tsc none; lint clean; plants F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; shots pixel-equal; smokes 25/25; Rule 8 scan clean; 391 counted lines.

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines and the exit codes of typecheck, lint, deps, check:state and check:law, plus the message of every failing test if any), Plants (each set's `CAUGHT`/`MISSED` count line), Smoke (the 25 smokes with their ok counts at 390 and 360), Look (the `shots-f3a.mjs` lines), tsc (the three error lines), Rule 8 scan, Size (numstat against the caps), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec), from this kit on:** the builder hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch. Hand-backs already on main stay as they are.
