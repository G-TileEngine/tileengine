# step-f4b2b: the maker's Objects tool, tap to show the ghost, "Place here" to confirm (F4b2, maker part)

Step id: step-f4b2b          Revision: **r2** (EA kit, 2026-12-17; r1 NOT OK TO SEND, QA F1: the long-press release skipped the clean-tap guard)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **main `e4572e210aadd51d257504ac0e87283114fb05fe`** (F4b2a merged, PR #164), **or the F4b2b kit commit**: CoS's one docs-only push of this kit to main (this guide, the scope card `docs/maker/steps/step-f4b2.md` r4, the roadmap L123 wording, and `handoff/steps/tests/step-f4b2b/`), made directly on `e4572e21`. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-f4b2b.md`. Cut your branch from the kit commit if it is on main; never from a later main that has other work.
Step size: measure from your base, **`e4572e210aadd51d257504ac0e87283114fb05fe`**, or from the kit commit when the kit commit is your base (measuring from `e4572e21` then would count the kit's docs): `sh scripts/step-size.sh e4572e210aadd51d257504ac0e87283114fb05fe`, or `sh scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-f4b2b.md)"`. Run it on a clean tree with no untracked files; the script counts every line of an untracked file. It must print `step-size: 397 changed lines (+380 -17) against <your base's first 8>: 150-400: normal`.
Branch: **step/f4b2b-r1-chatA**, from that base. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA only, no A/B), one QA review, and a rework round only if QA finds must-fixes. Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/f4b2b-r1-chatA` only.
Hand-back location: handback/step-f4b2b/r1/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths). HANDBACK.md quotes the tip sha and the test counts.
Order: F4b1 (merged) → F4b2a (merged, PR #164) → **F4b2b (this step)** → F5 → F6 → RE.

**Done means:** in the maker's Objects tool, picking object art and tapping a tile shows the footprint ghost there (green if it fits, red if not) without placing anything; tapping another tile moves the ghost and tapping the same tile again does nothing; the bar shows "Place here" (at least 44 css px tall) on a spot that fits, or "Can't stand here" with no place button when it doesn't; "Place here" writes one `objects[]` row; the ghost clears on place, on switching tools, on closing Objects and on Cancel; a pan, pinch or slide on the board never shows or moves the ghost; the object sheet's nudge pad, Blocks the way, Move, Delete and Undo work; the two F4a maker carries are fixed; green 1378 pass / 0 fail with FLOOR 1378; 397 counted lines; the seven plants are caught; b2s SHA256SUMS `cb9e37b4`, `body.ts` blob `4977e22c` and `core-types.ts` sha256 `897d51db` unchanged; the b2s smoke prints 37 ok.

Depends on (read only): `docs/maker/steps/step-f4b2.md` (scope card r4), `docs/maker/steps/step-f4b2a.md` (the engine part, merged), `handoff/change-notices/CN-031-nudge-footprint-format.md`, `docs/maker/data/project-format.md` r44 (§6.4 `objects[]`), `docs/maker/steps/step-f4a-tools.md` (Ruling 10), `docs/qa/step-f4a-tools-r1-review.md` (item 18), `docs/qa/step-f4b2a-pr164-review.md` (nits).
Kit: `handoff/steps/tests/step-f4b2b/` (`tap-path.mjs`, `plants-f4b2b.py`, `SHA256SUMS`), on main in the kit commit, so it is at your base. Check it with `(cd handoff/steps/tests/step-f4b2b && sha256sum -c SHA256SUMS)`. Never edit the guide or the kit.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal (plain words)
F4b2 lets a maker put trees and houses on the map. F4b2a built the engine side. This step adds the maker side: the Objects tool lists the project's object art, and the maker can place, nudge, move and delete objects. The maker only writes data; Test already draws it.

## UX ruling (Editor & UX Designer, 17 Dec 05:25 UTC): Option A, all six details
1. Tapping a tile with Objects active shows the footprint ghost on that tile, green if it fits and red if it doesn't. Nothing is placed yet.
2. Tapping another tile moves the ghost there. Tapping the same tile again does nothing, so a double-tap can't place by accident.
3. When the spot is valid, the bar shows a "Place here" button, at least 44 css px tall. When it's blocked or off the map, the bar shows "Can't stand here" and no place button.
4. The ghost clears on place, on switching tools, or on a Cancel or close button.
5. Pinch and pan on the board must not show or move the ghost. Only a clean tap does.
6. Roadmap L123 now says "after tapping a tile" instead of "while dragging" (a docs edit in the kit commit, not builder code).

How the code meets them:
- **1, 2.** `objectTap` (`tools/maker/stage.ts`) sets the ghost to the tapped cell. If the ghost is already on that cell and art is picked (or an object is being moved), it returns at once.
- **3.** `ghostBar` puts `ghostLine` (`tools/maker/tool-bar.ts`) in the dock bar: "Place here" (`s:put`, a `.btn`, 48 css px tall in the EA smoke) with Cancel when the spot fits, or "Can't stand here" with Cancel when it doesn't. One more bar text: while an object is being moved and the ghost is on the object's own tile (the same-tile no-op), the bar says "Tap another tile" with Cancel.
- **4.** `s:put` clears the ghost after placing; `pickTool` and the art chips call `dropObject`, which clears it, and the Objects close button is `s:tool:objects` through `pickTool`; `s:ghost-cancel` clears it.
- **5.** `tools/maker/home.ts` tracks pointers on the page. A board click (`s:cell:`) is ignored when the gesture used more than one pointer, was cancelled (the browser cancels a touch that turns into a scroll), or moved 12 css px or more (`CLEAN_TAP_PX`, the play stage's tap slop). Other buttons are not filtered. The older long-press listener, which calls the cell's action on release after 500 ms or more, also skips a board cell while `board.dirty` is set (r2, QA F1), so a slow slide of about 14 px over 900 ms never shows or moves the ghost and never moves an object in Move mode. On that rewritten line the old `?? ""` became `|| ""`, which reads the same for a missing attribute and keeps Law 12 (no bare literal right of `??`) on a changed line.
- **Move** keeps the trial's behaviour: Move on the object sheet, then a tap on a spot that fits moves the object there; a spot that doesn't fit shows the red ghost and "Can't stand here" with Cancel. Option A's "Place here" is for placing new art.

## Decisions (EA-approved defaults, unchanged from the trial)
- **D1** A new placement does not block (`PLACE_BLOCKS = false`, the format's default) until its sheet's "Blocks the way" says so.
- **D2** A blocking object can't sit on a closed tile, a unit or a link (`busyAt`), besides the shared stand rule (`objectFits`, which uses F4b2a's `standAll`).
- **D3** A nudge of {0, 0} removes the `nudge` key.
- **D4** Placed objects and the ghost are marked with `data-obj` and `data-ghost`, not classes.
- **D5** Default footprints come from `tools/maker/pack-footprints.ts` (oaks 1 × 1, red house 2 × 1), kept equal to the manifest column by a test; user art is 1 × 1.
- **D6 F4a carries:** More's size shows nothing for a map with no size (`SIZE_UNKNOWN`), and Resize refuses a stage with no mapRef with "Can't open this map".

## Files (every file's blob must equal this table)
| File | Blob before (e4572e21) | Blob after | Counted (+/−) |
|---|---|---|---|
| `src/editor/stage/objects.ts` | new | `ce1c092921f2c3e27e9ee42d81b2d04ab8e95ff4` | +63 −0 |
| `tests/FLOOR` | `74d3d6057fa5d388feed6762e488cc2b9371bc83` | `30ed602b91565b01c809fe33b280222b26090e46` | +1 −1 |
| `tests/tools/f4b2b-objects-tool.test.ts` | new | `461659a1d8b7dad39b8038b7a5e6866c5a2e4d59` | +84 −0 |
| `tools/maker/app.css` | `bd4bd7ffac3dd2e4dbe2b78edc31431e0c311fa6` | `3007162047030237c77d95dca214a5973b4ade23` | +1 −0 |
| `tools/maker/home.ts` | `cec6ac661d2e0a72e16c45b1192c63f399add648` | `c2a38d26094abecb6b0814e400f310cdf8c84abf` | +23 −2 |
| `tools/maker/map-pictures.ts` | `6cf4470e64de0be7c0555fba8515241951d86111` | `ecab083ab15d4fa23ce6e76c3136ec7a3b3ded9f` | +13 −0 |
| `tools/maker/pack-footprints.ts` | new | `4c710fe37c3fb011f2fee34b672a777e874c67a7` | +8 −0 |
| `tools/maker/stage.ts` | `3ea9b5866b9605e29754a7aa1515eb5bc3f76985` | `94ead47fac7a8f4847b741b2bbc224ef70d1d675` | +169 −12 |
| `tools/maker/tool-bar.ts` | `a26d354cf70828d96ce92b3860a194e349e5e3d0` | `4ceb3689c5b8075de9bdb6b39cb1badf9302e897` | +18 −2 |
| **Total** | | | **397 (+380 −17)** |

Check with `git ls-tree HEAD <file>` on your tip. The diff below is exact; apply it as written.

## The code (make exactly this)
```diff
diff --git a/src/editor/stage/objects.ts b/src/editor/stage/objects.ts
new file mode 100644
index 0000000..ce1c092
--- /dev/null
+++ b/src/editor/stage/objects.ts
@@ -0,0 +1,63 @@
+import { footprintCells, ONE_CELL, standAll, type Footprint } from "../../core/grid/index.ts";
+import { readNudge, seatOf, type Seat, type TileSize } from "../../project/read/placed.ts";
+import type { Sq } from "../../types/core-types.ts";
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
+const side = (v: unknown): number => (typeof v === "number" && Number.isInteger(v) ? v : 0);
+/** A placed object the maker shows: its list index, asset, standing cells, and its drawn nudge (none when bad). */
+export type Placed = { readonly index: number; readonly assetId: string; readonly seat: Seat; readonly cells: readonly Sq[]; readonly nudge: { readonly x: number; readonly y: number } };
+const NO_NUDGE = { x: 0, y: 0 } as const;
+const rowsOf = (map: Obj): unknown[] => [...list(map["objects"])];
+/** The map's standing objects (the grid's rule, standAll) that name an asset, in list order. */
+export function placedRows(map: Obj, tile: TileSize): Placed[] {
+  const rows = rowsOf(map), seats = rows.map(seatOf), out: Placed[] = [];
+  standAll(seats, side(map["cols"]), side(map["rows"])).forEach((stand, index) => {
+    const row = rows[index], seat = seats[index];
+    if (stand.code === null && isObj(row) && typeof row["assetId"] === "string" && seat !== undefined) {
+      out.push({ index, assetId: row["assetId"], seat, cells: stand.cells, nudge: readNudge(row["nudge"], tile).nudge ?? NO_NUDGE });
+    }
+  });
+  return out;
+}
+/** The placed object covering a cell; the last in the list wins, as it draws on top. */
+export const placedAt = (placed: readonly Placed[], at: Sq): Placed | null => [...placed].reverse().find((p) => p.cells.some((cell) => cell.c === at.c && cell.r === at.r)) ?? null;
+/** Can a footprint stand at `at` (F4b2 "Can't stand here")? It must lie on the map; a blocking one must meet no other standing blocking object and no busy cell (a closed tile or a unit, which the caller names). `skip` is the row being moved. A non-blocking one may stand over anything. */
+export function objectFits(map: Obj, at: Sq, fp: Footprint, blocks: boolean, skip: number | null, busy: (cell: Sq) => boolean): boolean {
+  const cols = side(map["cols"]), rows = side(map["rows"]), cells = footprintCells(at, fp, cols, rows);
+  if (cells === null || !blocks) {
+    return cells !== null;
+  }
+  const others = rowsOf(map).map(seatOf).filter((_seat, i) => i !== skip), held = new Set<number>();
+  standAll(others, cols, rows).forEach((stand) => {
+    if (stand.code === null && stand.blocks) {
+      for (const cell of stand.cells) held.add(cell.r * cols + cell.c);
+    }
+  });
+  return cells.every((cell) => !held.has(cell.r * cols + cell.c) && !busy(cell));
+}
+const withRows = (map: Obj, rows: unknown[]): Obj => ({ ...structuredClone(map), objects: rows });
+const edit = (map: Obj, index: number, change: (row: Obj) => Obj): Obj => withRows(map, rowsOf(map).map((row, i) => (i === index && isObj(row) ? change(structuredClone(row)) : row)));
+/** A new `objects[]` row at the end of the list: id, asset, `at` (the footprint's bottom-left cell), footprint and blocks. */
+export function addObject(map: Obj, id: string, assetId: string, at: Sq, fp: Footprint = ONE_CELL, blocks = false): Obj {
+  return withRows(map, [...rowsOf(map), { id, assetId, at: { c: at.c, r: at.r }, footprint: { w: fp.w, h: fp.h }, blocks }]);
+}
+export const moveObject = (map: Obj, index: number, at: Sq): Obj => edit(map, index, (row) => ({ ...row, at: { c: at.c, r: at.r } }));
+export const setBlocks = (map: Obj, index: number, on: boolean): Obj => edit(map, index, (row) => ({ ...row, blocks: on }));
+export const removeObject = (map: Obj, index: number): Obj => withRows(map, rowsOf(map).filter((_row, i) => i !== index));
+/** One nudge-pad step in art px, kept within half a tile on each axis (CN-031 bounds). A bad stored nudge starts from 0, 0. {0, 0} removes the key. Null when the step changes nothing. */
+export function nudgeObject(map: Obj, index: number, dx: number, dy: number, tile: TileSize): Obj | null {
+  const row = rowsOf(map)[index];
+  if (!isObj(row)) {
+    return null;
+  }
+  const now = readNudge(row["nudge"], tile).nudge ?? NO_NUDGE, mx = Math.floor(tile.w / 2), my = Math.floor(tile.h / 2);
+  const x = Math.max(-mx, Math.min(mx, now.x + dx)), y = Math.max(-my, Math.min(my, now.y + dy));
+  if (x === now.x && y === now.y) {
+    return null;
+  }
+  return edit(map, index, (copy) => {
+    delete copy["nudge"];
+    return x === 0 && y === 0 ? copy : { ...copy, nudge: { x, y } };
+  });
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 74d3d60..30ed602 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1374
+1378
diff --git a/tests/tools/f4b2b-objects-tool.test.ts b/tests/tools/f4b2b-objects-tool.test.ts
new file mode 100644
index 0000000..461659a
--- /dev/null
+++ b/tests/tools/f4b2b-objects-tool.test.ts
@@ -0,0 +1,84 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { PACK_FOOTPRINT } from "../../tools/maker/pack-footprints.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { bindStage, stageClick, stageScreen, type Host } from "../../tools/maker/stage.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const STAGE = "stage_01JDAS00000000000000000001", MAP = "maps/map_01JDAM00000000000000000001.json", NOW = "2026-12-17T00:00:00.000Z";
+const OAK = "asset_07aac8f778572536", HOUSE = "asset_4e35d3f410735c07";
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).filter((name) => !name.endsWith(".png")).map((name) => {
+  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
+  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
+}));
+type Io = { store: ReturnType<typeof memoryStore>; id: string; now: string; bytes: () => Uint8Array };
+async function open(id: string): Promise<{ host: Host; io: Io }> {
+  const files = readDir(join(root, "data/templates/demo.tileproj")), parsed = parseProject(files);
+  if (!parsed.ok) {
+    throw new Error(parsed.message);
+  }
+  const io = { store: memoryStore(), id, now: NOW, bytes: () => new Uint8Array(16) };
+  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
+  bindStage(STAGE, id);
+  return { host: { files, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io };
+}
+const cls = (html: string, at: string): string => html.match(new RegExp(`<button [^>]*data-act="s:cell:${at}"[^>]*>`))?.[0] ?? "none";
+const objects = (host: Host): Record<string, unknown>[] => (JSON.parse(host.files[MAP] ?? "{}") as { objects: Record<string, unknown>[] }).objects;
+async function run(acts: readonly string[], host: Host, io: Io): Promise<Host> {
+  let now = host;
+  for (const act of acts) now = await stageClick(act, STAGE, now, io);
+  return now;
+}
+test("F4b2b picker: the Objects sheet lists the project's object art (sprites with no clips that no unit wears) above F4a's link chips", async () => {
+  const { host, io } = await open("f4b2pick");
+  const html = stageScreen(STAGE, await run(["s:tool:objects"], host, io));
+  assert.deepEqual([...html.matchAll(/data-act="s:art:([\w-]+)"/g)].map((m) => m[1]), [OAK, HOUSE, "asset_fdf4ea322976111f"]);
+  assert.ok(html.indexOf("s:art:") < html.indexOf("s:aim:stairs"), "art first, then the link chips");
+});
+test("F4b2b place: the ghost covers the footprint, red with Can't stand here off the map, green with Place here when it fits; Place writes one row with the manifest's default footprint and Undo takes it back", async () => {
+  const { host, io } = await open("f4b2put");
+  let now = await run(["s:tool:objects", `s:art:${HOUSE}`, "s:cell:5,1"], host, io), html = stageScreen(STAGE, now);
+  assert.deepEqual([cls(html, "5,1").includes('data-ghost="bad"'), html.includes("t stand here"), html.includes("s:put")], [true, true, false]);
+  now = await run(["s:cell:1,1"], now, io);
+  html = stageScreen(STAGE, now);
+  assert.deepEqual([cls(html, "1,1").includes('data-ghost="ok"'), cls(html, "2,1").includes('data-ghost="ok"'), cls(html, "3,1").includes("data-ghost")], [true, true, false]);
+  now = await run(["s:cell:1,1", "s:cell:1,1"], now, io);
+  assert.deepEqual([objects(now).length, cls(stageScreen(STAGE, now), "1,1").includes('data-ghost="ok"')], [3, true]);
+  now = await run(["s:ghost-cancel"], now, io);
+  assert.deepEqual([stageScreen(STAGE, now).includes("data-ghost"), stageScreen(STAGE, now).includes("s:put")], [false, false]);
+  now = await run(["s:cell:1,1", "s:put"], now, io);
+  assert.equal(stageScreen(STAGE, now).includes("data-ghost"), false);
+  assert.deepEqual(objects(now).slice(3).map((o) => [typeof o["id"] === "string" && o["id"].startsWith("obj_"), o["assetId"], o["at"], o["footprint"], o["blocks"]]), [[true, HOUSE, { c: 1, r: 1 }, { w: 2, h: 1 }, false]]);
+  assert.ok(cls(stageScreen(STAGE, now), "2,1").includes("data-obj"));
+  now = await run(["s:tool:objects", "s:undo"], now, io);
+  assert.equal(objects(now).length, 3);
+});
+test("F4b2b sheet: nudge in art px clamped to half a tile, Blocks the way, Move with the same fit check, Delete; a blocking toggle over another blocker is refused", async () => {
+  const { host, io } = await open("f4b2sheet");
+  let now = await run(["s:tool:objects", `s:art:${HOUSE}`, "s:cell:1,1", "s:put", "s:tool:objects", "s:tool:objects", "s:cell:2,1"], host, io);
+  assert.ok(stageScreen(STAGE, now).includes("s:nudge:r"));
+  now = await run([...Array.from({ length: 17 }, () => "s:nudge:r"), "s:nudge:u", "s:obj-blocks"], now, io);
+  assert.deepEqual([objects(now)[3]?.["nudge"], objects(now)[3]?.["blocks"]], [{ x: 16, y: -1 }, true]);
+  now = await run(["s:obj-move", "s:cell:4,6"], now, io);
+  assert.deepEqual([stageScreen(STAGE, now).includes("t stand here"), objects(now)[3]?.["at"]], [true, { c: 1, r: 1 }]);
+  now = await run(["s:cell:4,1"], now, io);
+  assert.deepEqual(objects(now)[3]?.["at"], { c: 4, r: 1 });
+  now = await run(["s:tool:objects", "s:tool:objects", `s:art:${OAK}`, "s:cell:4,1", "s:put", "s:tool:objects", "s:tool:objects", "s:cell:4,1", "s:obj-blocks"], now, io);
+  assert.deepEqual([objects(now).length, objects(now)[4]?.["blocks"], stageScreen(STAGE, now).includes("t stand here")], [5, false, true]);
+  now = await run(["s:obj-delete"], now, io);
+  assert.deepEqual(objects(now).map((o) => o["assetId"]).slice(3), [HOUSE]);
+});
+test("F4b2b carries: More's size shows nothing for a map with no size, and Resize refuses a stage with no mapRef; the picker footprints equal the art-bake manifest's column", async () => {
+  const { host, io } = await open("f4b2more");
+  const map = JSON.parse(host.files[MAP] ?? "{}") as Record<string, unknown>, stage = `stages/${STAGE}.json`;
+  delete map["cols"];
+  assert.ok(!stageScreen(STAGE, await run(["s:tool:more"], { ...host, files: { ...host.files, [MAP]: JSON.stringify(map) } }, io)).includes("undefined"));
+  const bare = { ...(JSON.parse(host.files[stage] ?? "{}") as Record<string, unknown>), mapRef: 7 };
+  assert.equal((await run(["s:tool:more", "s:more:resize"], { ...host, files: { ...host.files, [stage]: JSON.stringify(bare) } }, io)).banner, "Can't open this map");
+  const manifest = JSON.parse(readFileSync(join(root, "tools/art-bake/pack-manifest.json"), "utf8")) as { assets: { pngSha256: string; footprint?: number[] }[] };
+  assert.deepEqual(Object.fromEntries(manifest.assets.filter((a) => a.footprint !== undefined).map((a) => [`asset_${a.pngSha256.slice(0, 16)}`, a.footprint])), PACK_FOOTPRINT);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index bd4bd7f..3007162 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -102,3 +102,4 @@ button.card.ability-add { flex-direction: column; align-items: flex-start; }
 .app:has(.tool-sheet) .toast:not(.above) { top: 16px; bottom: auto; }
 .cell.pic-on { background: none; } .cell.pic-on > span:not([class]) { display: none; }
 i.sw { image-rendering: pixelated; }
+.cell .tall.obj { z-index: 1; } .cell[data-obj] { box-shadow: inset 0 0 0 2px var(--accent-soft); } .cell[data-ghost="ok"] { box-shadow: inset 0 0 0 3px var(--accent); } .cell[data-ghost="bad"] { box-shadow: inset 0 0 0 3px var(--danger); } .pad { display: flex; gap: 8px; } .sub.bad { color: var(--danger); }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index cec6ac6..c2a38d2 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -369,10 +369,31 @@ async function boot(): Promise<void> {
     templates = { demo, empty }; await refresh(); state.screen = "home"; paint(); await fromUrl();
   } catch (e) { state.screen = "home"; say(e instanceof Error ? e.message : "Can't open: templates"); }
 }
-document.addEventListener("click", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; if (node !== null) go(node.getAttribute("data-act") ?? ""); });
+/** F4b2b (UX Option A detail 5): a board tap counts only when it is a clean tap: one pointer, moved less than CLEAN_TAP_PX (the play stage's tap slop). */
+const CLEAN_TAP_PX = 12;
+const board = { ids: new Set<number>(), x: 0, y: 0, dirty: false };
+const track = (ev: Event): void => {
+  const p = ev as PointerEvent;
+  if (ev.type === "pointerdown") {
+    board.ids.add(p.pointerId);
+    if (board.ids.size === 1) {
+      [board.x, board.y, board.dirty] = [p.clientX, p.clientY, false];
+    }
+  } else if (ev.type !== "pointermove") {
+    board.ids.delete(p.pointerId);
+  }
+  board.dirty = board.dirty || board.ids.size > 1 || ev.type === "pointercancel" || Math.hypot(p.clientX - board.x, p.clientY - board.y) >= CLEAN_TAP_PX;
+};
+for (const kind of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) document.addEventListener(kind, track, true);
+document.addEventListener("click", (ev) => {
+  const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node === null ? null : node.getAttribute("data-act");
+  if (act !== null && !(act.startsWith("s:cell:") && board.dirty)) {
+    go(act);
+  }
+});
 let held: { act: string; t: number } | null = null;
 document.addEventListener("pointerdown", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") ?? ""; held = act.startsWith("s:cell:") ? { act, t: ev.timeStamp } : null; });
-document.addEventListener("pointerup", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") ?? ""; if (held !== null && held.act === act && ev.timeStamp - held.t >= 500) go(act); held = null; });
+document.addEventListener("pointerup", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") || ""; if (held !== null && held.act === act && ev.timeStamp - held.t >= 500 && !board.dirty) go(act); held = null; });
 document.addEventListener("input", (ev) => { const node = ev.target; if (!(node instanceof HTMLInputElement)) return; if (node.hasAttribute("data-lvl")) { go(`l:set:${node.getAttribute("data-lvl") ?? ""}:${node.value}`); return; } if (node.hasAttribute("data-find")) { addFind(node.value); const q = node.value.toLowerCase(); for (const el of document.querySelectorAll("[data-add]")) if (el instanceof HTMLElement) el.hidden = q !== "" && !(el.getAttribute("data-add") ?? "").toLowerCase().includes(q); return; } if (node.hasAttribute("data-name")) state.name = node.value; if (node.hasAttribute("data-room")) roomLine(node.value); if (node.hasAttribute("data-unit")) unitLine(node.value); if (node.hasAttribute("data-knob")) { const key = node.getAttribute("data-knob") ?? ""; go(fxOpen() ? `e:set:${key}:${node.value}` : key === "unit_hp" || key === "unit_atk" ? `u:stat:${key}:${node.value}` : `a:set:${key}:${node.value}`); } if (node.hasAttribute("data-talk")) { const max = Number(node.getAttribute("data-max")), next = stageLine(node.value, max); if (node.value !== next) node.value = next; } });
 document.addEventListener("change", (ev) => { const node = ev.target; if (node instanceof HTMLInputElement && node.hasAttribute("data-fxname")) { go(`e:name:${node.value}`); return; } if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-art")) return; const file = node.files?.[0]; node.value = ""; if (file === undefined) return; gate = gate.then(async () => { if (store === null || state.current === null || state.stageId === null || state.screen !== "stage" || state.readOnly) return; if (!await saveStage()) { setArtNote(state.banner ?? "Couldn't save."); paint(); return; } let raw: Uint8Array; try { raw = await uploadBytes(file); } catch (e) { setArtNote(`Couldn't add ${file.name}: ${e instanceof Error ? e.message : "read failed"}`); paint(); return; } const got = await addPicture(store, state.current, state.files, state.rev, state.stageId, nowIso(), file.name, raw); if (!got.ok) { setArtNote(got.line); paint(); return; } state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); paint(); }).catch(fail); });
 document.addEventListener("visibilitychange", () => { if (document.visibilityState !== "hidden") return; if (state.screen === "stage") void saveStage().then(() => { if (state.screen === "stage") paint(); }); });
diff --git a/tools/maker/map-pictures.ts b/tools/maker/map-pictures.ts
index 6cf4470..ecab083 100644
--- a/tools/maker/map-pictures.ts
+++ b/tools/maker/map-pictures.ts
@@ -51,3 +51,16 @@ export function chipPicture(files: ProjectFiles, map: Obj, type: string): string
   const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(meta, id, pic.w, pic.h, cellOf(files["project.json"], map)), n = tileFor(meta, type, 255);
   return asset === null || pic === undefined || n === null ? "" : frame(pic, asset.sheet, n, SWATCH / asset.sheet.fw, SWATCH / asset.sheet.fh, "sw");
 }
+/** An object art chip's swatch: the sprite's frame 0 fitted into 28 px. "" while its picture isn't loaded. */
+export function artPicture(files: ProjectFiles, map: Obj, id: string): string {
+  const bag = assetsOf(files["project.json"]), pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : undefined, id, pic.w, pic.h, cellOf(files["project.json"], map));
+  const k = asset === null ? 0 : SWATCH / Math.max(asset.sheet.fw, asset.sheet.fh);
+  return asset === null || pic === undefined ? "" : frame(pic, asset.sheet, 0, k, k, "sw");
+}
+/** A placed object's picture in its `at` cell (F4b2): frame 0, foot at the bottom-centre of the footprint's bottom row, moved by its nudge (art px, y down). */
+export function objectPicture(files: ProjectFiles, map: Obj, id: string, wide: number, nudge: { readonly x: number; readonly y: number }): string {
+  const cell = cellOf(files["project.json"], map), kx = CELL_CSS / cell.w, ky = CELL_CSS / cell.h, bag = assetsOf(files["project.json"]), pic = Object.hasOwn(pics, id) ? pics[id] : undefined;
+  const asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : undefined, id, pic.w, pic.h, cell);
+  const art = asset === null || pic === undefined ? "" : frame(pic, asset.sheet, 0, kx, ky, "tall obj");
+  return art.replace(' style="', ` style="margin-left:${((wide - 1) * CELL_CSS) / 2 + nudge.x * kx}px;margin-bottom:${-nudge.y * ky}px;`);
+}
diff --git a/tools/maker/pack-footprints.ts b/tools/maker/pack-footprints.ts
new file mode 100644
index 0000000..4c710fe
--- /dev/null
+++ b/tools/maker/pack-footprints.ts
@@ -0,0 +1,8 @@
+/** Default footprints [w, h] in tiles for the built-in pack's object art, by asset id: the art-bake manifest's `footprint` column (DSK N1; CN-031 §4), never a project field. A test keeps this equal to the manifest. Art not listed (user art) uses ART_FOOTPRINT. */
+export const PACK_FOOTPRINT: Readonly<Record<string, readonly [number, number]>> = { asset_07aac8f778572536: [1, 1], asset_4e35d3f410735c07: [2, 1], asset_fdf4ea322976111f: [1, 1] };
+/** Law 12: user-imported art stands on one tile (CN-031 §4). */
+export const ART_FOOTPRINT = { w: 1, h: 1 } as const;
+export const footprintFor = (id: string): { readonly w: number; readonly h: number } => {
+  const hit = Object.hasOwn(PACK_FOOTPRINT, id) ? PACK_FOOTPRINT[id] : undefined;
+  return hit === undefined ? ART_FOOTPRINT : { w: hit[0], h: hit[1] };
+};
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 3ea9b58..94ead47 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -14,9 +14,13 @@ import { rulesOpen, rulesSheet } from "./rules-panel.ts";
 import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { icon } from "./icons.ts";
-import { cellPictures, chipPicture } from "./map-pictures.ts";
+import { artPicture, cellPictures, chipPicture, objectPicture } from "./map-pictures.ts";
 import { seg } from "./widgets.ts";
-import { aimOf, moreSheet, objectsSheet, paintSheet, toolBar, toolOf, type LinkKind, type Tool } from "./tool-bar.ts";
+import { aimOf, ghostLine, moreSheet, objectsSheet, paintSheet, placedSheet, toolBar, toolOf, type Chip, type LinkKind, type Tool } from "./tool-bar.ts";
+import { ONE_CELL } from "../../src/core/grid/index.ts";
+import { addObject, moveObject, nudgeObject, objectFits, placedAt, placedRows, removeObject, setBlocks, type Placed } from "../../src/editor/stage/objects.ts";
+import { nudgeTile, type TileSize } from "../../src/project/read/placed.ts";
+import { footprintFor } from "./pack-footprints.ts";
 type Obj = Record<string, unknown>;
 type Cell = { readonly c: number; readonly r: number };
 type Mark = { readonly c: number; readonly r: number; readonly letter: string; readonly pill: string; readonly name: string; readonly list: PlaceList; readonly index: number; readonly id: string; readonly n: number };
@@ -29,8 +33,8 @@ const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
-type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null };
-const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null });
+type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null; art: string | null; ghost: Cell | null; obj: number | null; objMoving: number | null };
+const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null, art: null, ghost: null, obj: null, objMoving: null });
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
 export function bindStage(id: string, project: string): void { if (sess.id !== id || sess.project !== project) sess = blank(id, project); }
 export const dropUndo = (): void => { sess.stack = []; };
@@ -105,17 +109,108 @@ function linkable(got: Got, placed: readonly Mark[], cell: Cell): boolean {
   const typed = link !== null && (link["type"] === "stairs" || link["type"] === "door" || link["type"] === "gate");
   return !typed && !placed.some((item) => same(item, cell)) && !closedType(got.slice, tileId(got.map, cell.c, cell.r));
 }
+/** Law 12: a new placement does not block until its sheet says so (the format's own default, project-format §6.4). */
+const PLACE_BLOCKS = false;
+/** Law 12: one nudge-pad tap moves one art px (F4b2 card item 4). */
+const NUDGE: Readonly<Record<string, readonly [number, number]>> = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
+const CANT = "Can't stand here";
+/** Law 12 (QA F4a item 18): More's Resize row shows no size when the map has none. */
+const SIZE_UNKNOWN = "";
+/** Law 12: with no art picked there is no name, and footprintFor gives the 1 x 1 user-art default. */
+const NO_NAME = "";
+function tileOf(got: Got): TileSize {
+  const root = got.parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
+  return nudgeTile(got.map, project["settings"]);
+}
+/** Object art (F4b2 item 1): the project's sprite pictures with no clips that no unit wears. */
+function objectArt(got: Got): Chip[] {
+  const root = got.parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {}, worn = new Set<unknown>();
+  for (const [path, doc] of Object.entries(got.parsed)) {
+    if (path.startsWith("units/") && isObj(doc)) {
+      worn.add(doc["sprite"]);
+    }
+  }
+  return Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && meta["clips"] === undefined && !worn.has(id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id, tone: "other", pic: artPicture(got.parsed, got.map, id) }] : []));
+}
+/** A blocking object may not stand on a closed tile, a unit or a link (the maker's own check; the grid rule is objectFits). */
+const busyAt = (got: Got, placed: readonly Mark[]) => (cell: Cell): boolean => closedType(got.slice, tileId(got.map, cell.c, cell.r)) || placed.some((item) => same(item, cell)) || linkOn(got.stage, cell.c, cell.r) !== null;
+const openRow = (got: Got): Placed | null => placedRows(got.map, tileOf(got)).find((row) => row.index === sess.obj) ?? null;
+function ghostOf(got: Got): { readonly at: Cell; readonly w: number; readonly h: number; readonly blocks: boolean; readonly skip: number | null } | null {
+  const moving = sess.objMoving === null ? null : placedRows(got.map, tileOf(got)).find((row) => row.index === sess.objMoving) ?? null, fp = moving === null ? footprintFor(sess.art ?? NO_NAME) : moving.seat.footprint ?? ONE_CELL;
+  return sess.ghost === null || (moving === null && sess.art === null) ? null : { at: sess.ghost, w: fp.w, h: fp.h, blocks: moving === null ? PLACE_BLOCKS : moving.seat.blocks, skip: moving === null ? null : moving.index };
+}
+function objectsHtml(got: Got, others: boolean): string {
+  const row = sess.obj === null ? null : openRow(got), art = objectArt(got);
+  if (row !== null) {
+    return placedSheet(art.find((chip) => chip.id === row.assetId)?.label ?? row.assetId, row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"));
+  }
+  return objectsSheet(sess.aim, others, art, sess.art, "");
+}
+async function commitMap(io: Io, host: Host, map: Obj, prior: Obj): Promise<StageOut> {
+  if (sess.path === null) {
+    return { ...host, banner: "Can't open this map", leave: false, test: false };
+  }
+  const prev = sess.stack;
+  sess.stack = push(prev, { map: structuredClone(prior) });
+  const out = await saveDocs(io, host, { [sess.path]: map });
+  if (out.banner !== null) {
+    sess.stack = prev;
+  }
+  return out;
+}
+async function objectTap(got: Got, placed: readonly Mark[], cell: Cell, host: Host, io: Io): Promise<StageOut> {
+  sess.sel = cell;
+  if (sess.ghost !== null && same(sess.ghost, cell) && (sess.art !== null || sess.objMoving !== null)) {
+    return kept(host);
+  }
+  sess.ghost = cell;
+  const ghost = ghostOf(got);
+  if (sess.objMoving === null || ghost === null || ghost.skip === null) {
+    sess.obj = sess.art === null ? placedAt(placedRows(got.map, tileOf(got)), cell)?.index ?? null : null;
+    return kept(host);
+  }
+  if (!objectFits(got.map, cell, ghost, ghost.blocks, ghost.skip, busyAt(got, placed))) {
+    sess.note = CANT;
+    return kept(host);
+  }
+  sess.objMoving = null;
+  sess.ghost = null;
+  sess.note = null;
+  return commitMap(io, host, moveObject(got.map, ghost.skip, cell), got.map);
+}
+type Ghost = { readonly cls: string; readonly cells: ReadonlySet<string> };
+/** UX Option A (17 Dec): the bar's ghost line for the picked art. A move shows it only on a spot that can't take the object. */
+function ghostBar(got: Got, placed: readonly Mark[]): string {
+  const ghost = ghostOf(got);
+  if (ghost === null) {
+    return "";
+  }
+  const fits = objectFits(got.map, ghost.at, ghost, ghost.blocks, ghost.skip, busyAt(got, placed));
+  return sess.objMoving !== null && fits ? "" : ghostLine(fits, sess.objMoving === null);
+}
+function ghostCells(got: Got, placed: readonly Mark[]): Ghost {
+  const ghost = ghostOf(got), cells = new Set<string>();
+  if (ghost === null) {
+    return { cls: "", cells };
+  }
+  const fits = objectFits(got.map, ghost.at, ghost, ghost.blocks, ghost.skip, busyAt(got, placed)), cols = Number(got.map["cols"]) || 0, rows = Number(got.map["rows"]) || 0;
+  for (let dc = 0; dc < Math.min(ghost.w, cols); dc += 1) {
+    for (let dr = 0; dr < Math.min(ghost.h, rows); dr += 1) cells.add(`${ghost.at.c + dc},${ghost.at.r - dr}`);
+  }
+  return { cls: fits ? "ok" : "bad", cells };
+}
 function toolHtml(got: Got, host: Host, others: boolean): string {
   if (sess.tool === "paint") {
     const chips = sheetRows(got.slice, false).map((row) => ({ id: row.id, label: row.label, tone: tone(row.id), pic: chipPicture(got.parsed, got.map, row.id) }));
     return paintSheet(chips, sess.painting, sess.label);
   }
-  if (sess.tool === "objects") return objectsSheet(sess.aim, others);
+  if (sess.tool === "objects") return objectsHtml(got, others);
   if (sess.tool !== "more") return "";
-  return moreSheet({ gridOn: sess.gridOn, simple: sess.simple, size: `${String(got.map["cols"])}×${String(got.map["rows"])}`, readOnly: host.readOnly });
+  const cols = got.map["cols"], rows = got.map["rows"], size = typeof cols === "number" && typeof rows === "number" ? `${cols}×${rows}` : SIZE_UNKNOWN;
+  return moreSheet({ gridOn: sess.gridOn, simple: sess.simple, size, readOnly: host.readOnly });
 }
 function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
-function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles): string {
+function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles, objs: readonly Placed[], ghost: Ghost): string {
   const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
   let html = `<div class="grid${sess.gridOn ? "" : " off"}" style="grid-template-columns:repeat(${cols},48px)">`;
   for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
@@ -123,8 +218,10 @@ function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], se
     const hit = list(stage["links"]).find((link) => isObj(link) && isObj(link["at"]) && link["at"]["c"] === c && link["at"]["r"] === r), word = isObj(hit) && hit["type"] === "stairs" ? "Stairs" : isObj(hit) && hit["type"] === "door" ? "Door" : isObj(hit) && hit["type"] === "gate" ? "Gate" : "", glyph = word === "Stairs" ? "S↗" : word === "Door" ? "D↗" : word === "Gate" ? "G↗" : "", text = glyph !== "" && mark === null ? glyph : mark !== null || label.length > 5 ? label.slice(0, 1) : label, on = sel !== null && sel.c === c && sel.r === r ? " on" : "";
     const who = mark === null ? "" : `<span class="who">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
     const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
-    const pics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id), bare = pics !== "" && glyph === "" ? " pic-on" : "";
-    html += `<button type="button" class="cell t-${tone(id)}${on}${bare}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}">${pics}<span>${esc(text)}</span>${who}${star}</button>`;
+    const sit = objs.find((row) => row.seat.at.c === c && row.seat.at.r === r), art = sit === undefined || sess.simple ? "" : objectPicture(files, map, sit.assetId, (sit.seat.footprint ?? ONE_CELL).w, sit.nudge);
+    const pics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id) + art, bare = pics !== "" && glyph === "" ? " pic-on" : "";
+    const marked = `${placedAt(objs, { c, r }) === null ? "" : " data-obj"}${ghost.cells.has(`${c},${r}`) ? ` data-ghost="${ghost.cls}"` : ""}`;
+    html += `<button type="button" class="cell t-${tone(id)}${on}${bare}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}"${marked}>${pics}<span>${esc(text)}</span>${who}${star}</button>`;
   }
   return `${html}</div>`;
 }
@@ -180,7 +277,8 @@ export function stageScreen(stageId: string, host: Host): string {
   const confirm = !host.readOnly && sess.confirm ? `<div class="scrim"><div class="sheet" role="dialog"><h2>Start new</h2><p>Every tile goes back to Floor, and every NPC and enemy is removed. Your team's start tiles stay. You can Undo this.</p><button type="button" class="btn danger" data-act="s:fresh-go">Start new</button><button type="button" class="btn ghost" data-act="s:close">Cancel</button></div></div>` : "";
   const noted = sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
   const painting = sess.painting === null ? "" : `<div class="chip" role="status"><span>Painting ${esc(sess.label)} · Tap more tiles</span><button type="button" class="btn ghost" data-act="s:done">Done</button></div>`;
-  const chip = `${sess.tool === "paint" ? "" : painting}${sess.moving === null ? "" : moveChip(sess.moving.name)}${noted}`;
+  const ghost = sess.tool === "objects" && sess.obj === null ? ghostBar(got, placed) : "";
+  const chip = `${sess.tool === "paint" ? "" : painting}${sess.moving === null ? "" : moveChip(sess.moving.name)}${sess.objMoving === null ? "" : moveChip("object")}${ghost}${noted}`;
   const dock = chip === "" ? "" : `<div class="dock">${chip}</div>`;
   const info = infoText(got.stage, chosen(got.parsed, got.stage).length).map((line) => `<p class="sub">${esc(line)}</p>`).join("");
   const who = sess.ask === null ? "" : askName(got.parsed, got.stage, sess.ask);
@@ -189,9 +287,15 @@ export function stageScreen(stageId: string, host: Host): string {
   const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
   const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
   const undo = host.readOnly || over !== "" || sess.tool !== null || !canUndo(sess.stack) ? "" : `<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span>${icon("undo")}Undo</span></button></div>`;
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed)}</div>${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${toolBar(rulesOpen() ? "rules" : sess.tool, host.readOnly)}${over}`;
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div>${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${toolBar(rulesOpen() ? "rules" : sess.tool, host.readOnly)}${over}`;
 }
 function kept(host: Host): StageOut { return { ...host, leave: false, test: false }; }
+function dropObject(): void {
+  sess.art = null;
+  sess.ghost = null;
+  sess.obj = null;
+  sess.objMoving = null;
+}
 async function pickTool(next: Tool | null, stageId: string, host: Host, io: Io): Promise<StageOut> {
   if (next === null) return kept(host);
   if (host.readOnly && (next === "paint" || next === "objects")) return kept(host);
@@ -199,13 +303,15 @@ async function pickTool(next: Tool | null, stageId: string, host: Host, io: Io):
   sess.aim = null;
   sess.sheet = null;
   sess.note = null;
+  dropObject();
   const out = sess.painting === null ? kept(host) : await stageClick("s:done", stageId, host, io);
   return next === "rules" ? { ...out, then: ["r:open"] } : out;
 }
 function moreRow(name: string, stageId: string, host: Host): StageOut {
   sess.tool = null;
   const got = bundle(host.files, stageId);
-  const mapId = "error" in got ? "" : String(got.stage["mapRef"]);
+  const mapId = "error" in got || typeof got.stage["mapRef"] !== "string" ? "" : got.stage["mapRef"];
+  if (name === "resize" && mapId === "") return { ...kept(host), banner: "Can't open this map" };
   const rows: Record<string, readonly string[]> = { art: ["b:open"], view: ["s:view"], fresh: ["s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
   const then = rows[name];
   return then === undefined ? kept(host) : { ...kept(host), then };
@@ -241,6 +347,7 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
   if (act === "s:fresh") { sess.confirm = true; sess.sheet = null; sess.view = false; return kept(host); }
   if (act === "s:undo") {
     const item = pop(sess.stack); if (item === null) return kept(host);
+    dropObject();
     sess.stack = item.rest; sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.moving = null; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null;
     const snap = item.snap;
     if (isObj(snap) && typeof snap["cols"] === "number") {
@@ -288,6 +395,7 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
       sess.draft = retile(paintCells(map, [cell], sess.painting), got.parsed["project.json"]); sess.note = null; sess.sel = cell; sess.sheet = null;
       return { ...host, dirty: true, leave: false, test: false };
     }
+    if (sess.tool === "objects" && sess.aim === null) return objectTap(got, placed, cell, host, io);
     if (sess.tool !== null) return aimTool(got, placed, cell, host);
     sess.sheet = cell; sess.sel = cell; sess.view = false; sess.confirm = false; return kept(host);
   }
@@ -302,6 +410,55 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
   if (act.startsWith("s:aim:") && sess.tool === "objects" && stageRows(host.files).some((row) => row.id !== stageId)) {
     sess.aim = aimOf(act.slice(6));
     sess.note = null;
+    dropObject();
+    return kept(host);
+  }
+  if (act.startsWith("s:art:") && sess.tool === "objects" && objectArt(got).some((chip) => chip.id === act.slice(6))) {
+    dropObject();
+    sess.art = act.slice(6);
+    sess.aim = null;
+    sess.note = null;
+    return kept(host);
+  }
+  if (act === "s:put" && sess.art !== null && sess.ghost !== null) {
+    const fp = footprintFor(sess.art), at = sess.ghost;
+    if (io.bytes === undefined || !objectFits(got.map, at, fp, PLACE_BLOCKS, null, busyAt(got, placed))) return kept(host);
+    sess.ghost = null;
+    return commitMap(io, host, addObject(got.map, `obj_${ulid(Date.parse(io.now), io.bytes())}`, sess.art, at, fp, PLACE_BLOCKS), got.map);
+  }
+  const row = openRow(got);
+  if (act === "s:obj-blocks" && row !== null) {
+    if (!row.seat.blocks && !objectFits(got.map, row.seat.at, row.seat.footprint ?? ONE_CELL, true, row.index, busyAt(got, placed))) {
+      sess.note = CANT;
+      return kept(host);
+    }
+    return commitMap(io, host, setBlocks(got.map, row.index, !row.seat.blocks), got.map);
+  }
+  if (act.startsWith("s:nudge:") && row !== null) {
+    const step = Object.hasOwn(NUDGE, act.slice(8)) ? NUDGE[act.slice(8)] : undefined, next = step === undefined ? null : nudgeObject(got.map, row.index, step[0], step[1], tileOf(got));
+    return next === null ? kept(host) : commitMap(io, host, next, got.map);
+  }
+  if (act === "s:obj-move" && row !== null) {
+    sess.objMoving = row.index;
+    sess.obj = null;
+    sess.note = null;
+    return kept(host);
+  }
+  if (act === "s:obj-delete" && row !== null) {
+    sess.obj = null;
+    return commitMap(io, host, removeObject(got.map, row.index), got.map);
+  }
+  if (act === "s:obj-done") {
+    sess.obj = null;
+    return kept(host);
+  }
+  if (act === "s:move-cancel") {
+    sess.objMoving = null;
+    sess.ghost = null;
+  }
+  if (act === "s:ghost-cancel") {
+    sess.ghost = null;
+    sess.note = null;
     return kept(host);
   }
   if (act.startsWith("s:type:")) {
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index a26d354..4ceb368 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -42,11 +42,27 @@ export function paintSheet(chips: readonly Chip[], picked: string | null, label:
   const line = picked === null ? "" : `<p class="sub" role="status">Painting ${esc(label)} · Tap more tiles</p>`;
   return toolSheet("paint", "Paint", `<p class="sub">Pick a ground, then tap tiles.</p><div class="chips">${items.join("")}</div>${line}`);
 }
-export function objectsSheet(aim: LinkKind | null, others: boolean): string {
+/** The Objects tool (F4b2): object art chips over F4a's link chips. */
+export function objectsSheet(aim: LinkKind | null, others: boolean, art: readonly Chip[], picked: string | null, status: string): string {
   const off = others ? "" : " disabled";
   const items = KINDS.map((id) => `<button type="button" class="pick" data-act="s:aim:${id}" ${pressed(id === aim)}${off}>${LINK_LABEL[id]}</button>`);
   const line = others ? "Pick one, then tap a tile." : "Add a second stage to link to.";
-  return toolSheet("objects", "Objects", `<p class="sub">${line}</p><div class="chips">${items.join("")}</div>`);
+  const pics = art.map((chip) => `<button type="button" class="pick" data-act="s:art:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic}${esc(chip.label)}</button>`);
+  const top = art.length === 0 ? "" : `<p class="sub">Pick art, then tap a tile.</p><div class="chips">${pics.join("")}</div>${status}`;
+  return toolSheet("objects", "Objects", `${top}<p class="sub">${line}</p><div class="chips">${items.join("")}</div>`);
+}
+/** The bar's ghost line (UX Option A, 17 Dec): "Place here" (a .btn, 48 px tall) when the spot fits, else "Can't stand here"; Cancel clears the ghost. */
+export function ghostLine(fits: boolean, place: boolean): string {
+  const cancel = `<button type="button" class="btn ghost" data-act="s:ghost-cancel">Cancel</button>`;
+  const body = fits && place ? `<button type="button" class="btn primary" data-act="s:put">Place here</button>` : `<span>${fits ? "Tap another tile" : "Can't stand here"}</span>`;
+  return `<div class="chip" role="status">${body}${cancel}</div>`;
+}
+const ARROWS: readonly (readonly [string, string, string])[] = [["l", "←", "Nudge left"], ["u", "↑", "Nudge up"], ["d", "↓", "Nudge down"], ["r", "→", "Nudge right"]];
+/** A placed object's sheet (F4b2): blocks, the 4-arrow nudge pad in art px, Move and Delete. */
+export function placedSheet(name: string, blocks: boolean, nudge: { readonly x: number; readonly y: number }, block: string): string {
+  const pad = ARROWS.map(([dir, glyph, label]) => `<button type="button" class="btn icon" data-act="s:nudge:${dir}" aria-label="${label}">${glyph}</button>`).join("");
+  const body = `${block}<p class="sub">Nudge ${nudge.x}, ${nudge.y} px</p><div class="pad">${pad}</div><button type="button" class="btn ghost" data-act="s:obj-move">Move</button><button type="button" class="btn danger" data-act="s:obj-delete">Delete</button><button type="button" class="btn ghost" data-act="s:obj-done">Done</button>`;
+  return toolSheet("objects", `${esc(name)}${blocks ? " · Blocks the way" : ""}`, body);
 }
 function row(act: string, glyph: IconName, name: string, meta: string, danger: boolean): string {
   const tail = meta === "" ? "" : `<span class="meta">${esc(meta)}</span>`;
```

## Tests (4 new; FLOOR 1374 → 1378)
`tests/tools/f4b2b-objects-tool.test.ts`:
1. The picker lists the project's object art above F4a's link chips.
2. Place: the ghost covers the footprint, red with "Can't stand here" off the map, green with "Place here" when it fits; tapping the same tile twice places nothing and keeps the ghost; Cancel clears the ghost; "Place here" writes one row with the default footprint and clears the ghost; Undo takes it back.
3. The object sheet: nudge in art px clamped to half a tile, Blocks the way, Move with the same fit check, Delete; a blocking toggle over another blocker is refused.
4. The F4a carries, and the picker footprints equal the manifest column.

## Tap-path smoke (kit, not counted)
`PLAYWRIGHT_CORE=<playwright-core dir> CHROME=<chrome binary> node handoff/steps/tests/step-f4b2b/tap-path.mjs .` runs the built maker at 390×844 and 360×800 with touch, on a fresh demo project. 13 rows per size, 26 ok lines, then `SMOKE PASS`:
1. pick the house, tap off the map's edge: red ghost, "Can't stand here", no "Place here";
2. tap a free tile: green 2 × 1 ghost, "Place here", nothing placed;
3. "Place here" is at least 44 css px tall;
4. tapping the same tile twice changes nothing;
5. tapping another tile moves the ghost;
6. Cancel clears the ghost;
7. "Place here" places, and the ghost clears;
8. switching tools clears the ghost;
9. the Objects close button clears the ghost;
10. a pan and a pinch neither show nor move the ghost;
10b. a there-and-back pan, and a 12 px slide out and back that still ends in a click, neither show nor move the ghost;
10c. a slow 14 px slide out and back over about 900 ms shows no ghost on an empty tile, leaves a shown ghost where it is, and in Move mode leaves the object where it is (QA F1);
11. the object sheet: nudge pad, Move, Delete, Undo.

## Plants (kit, not counted)
`PLAYWRIGHT_CORE=<dir> CHROME=<bin> python3 handoff/steps/tests/step-f4b2b/plants-f4b2b.py .` applies seven plants one at a time, runs the F4b2b unit tests (a to d) or the tap-path smoke (e to g), and restores each file. Do not run it while another test run uses the same folder.
- **a** Move's fit check skipped (`tools/maker/stage.ts`): CAUGHT.
- **b** nudge clamp skipped (`src/editor/stage/objects.ts`): CAUGHT.
- **c** Cancel leaves the ghost (`tools/maker/stage.ts`): CAUGHT.
- **d** Place writes a blocking object (`tools/maker/stage.ts`): CAUGHT.
- **e** clean-tap guard removed (`tools/maker/home.ts`): CAUGHT by the smoke.
- **f** "Place here" button dropped (`tools/maker/tool-bar.ts`; a valid edit that shows "Tap another tile" instead of the button): CAUGHT by the smoke, on the missing button.
- **g** long-press release skips the clean-tap check (`tools/maker/home.ts`): CAUGHT by the smoke's row 10c.
It ends with `restored: clean` and `PLANTS PASS`. Run it on a clean committed tree: on a tree with staged uncommitted changes it reports `restored: DIRTY`.

## Acceptance
1. Every blob in the Files table matches (`git ls-tree HEAD <file>`).
2. `npm ci && npm run green` exits 0: 1378 pass, 0 fail, `check:floor OK (pass 1378, floor 1378)`, `check:law OK (src)`, `check:diff findings: 0`.
3. Step size 397 (+380 −17) against your base.
4. `npx tsc -p tools/tsconfig.json --noEmit` shows only the three known error lines.
5. The tap-path smoke prints 26 ok and `SMOKE PASS`.
6. The plants print `PLANTS PASS`.
7. The b2s smoke (`handoff/steps/tests/step-f3c-b2s/smoke.mjs`) prints 37 ok and `SMOKE PASS`.
8. `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51db…`.
9. HANDBACK.md is the last commit, quotes the tip sha and test counts, and has § Helpers & self-review; `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f4b2b` prints `handback paths: 0 hits`.

## Must NOT
- No edits outside the Files table; no engine change (`src/core/**`, `src/project/**`, `src/runtime/**`, `tools/play-stage/**`); no game rule in `src/core/**` or `src/sim/**`; no format change, version bump or dependency.
- `src/types/core-types.ts`, `tools/art-bake/**`, `docs/**`, any kit folder, `package.json` and `package-lock.json` stay as they are.
- Never publish a page.

## EA trial record (2026-12-17, London UTC+0)
See VERIFY.md in the kit share for the fresh-clone run.
