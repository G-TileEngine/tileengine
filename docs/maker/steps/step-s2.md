# Step S2 r1 — Phase 0 Sweep: Labels, cleanup, object Blocks & Unit slider toast fixes

**Done means:**
- **P1-5 — Objects drawer & collapsed Objects strip pill show friendly names (`tools/maker/stage.ts`):**
  - Pass every `objectArt()` chip label (project sprite assets, starter pack objects, and project/starter recipes) through `friendlyName()` so both the Objects drawer entries and the collapsed Objects strip pill (`.tray-min .tray-pill`) render human-readable names (`House Red`, `Oak 400`, `Oak 417`) on Demo and Blank instead of raw slugs (`house-red-32`, `oak-400-32`, `oak-417-32`).
- **P1-6 — Lighting rail button & lens heading track resolved lighting (`tools/maker/rail.ts`):**
  - Compute the `rail:lighting` label dynamically from `lightingOf(manifestOf(host.files), host.stage)` as `"Lighting / " + nameOf(...)` for both the rail button `aria-label` and the open `.rail-panel h2` heading (`Lighting / Day`, `Lighting / Morning`, `Lighting / Evening`, `Lighting / Night`).
- **CEO phone-test bug 1 — Object "Blocks the way" toggle on wall tiles, Demo `house-1` blocking, and plain-English rejection feedback (`tools/maker/stage.ts`, `tools/maker/tool-bar.ts`, Demo map fixture & template):**
  - Split `blockBusyAt` (unit or link on cell, allowing closed/wall tiles since a wall is already blocking) from `busyAt` and use `blockBusyAt` when toggling `blocks` on radial (`s:rad:blocks`) and Details (`s:obj-blocks`).
  - Set `"blocks": true` on Demo `house-1` in `fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json` and `data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json` so the player cannot walk onto `(3, 6)` inside the house and `packTemplate()` stays byte-identical.
  - Surface a clear plain-English status message right inside `placedSheet` (and on radial tap, closing the radial so the note is visible) whenever `Blocks the way` cannot turn on: `"Can't block here — a unit is standing on this spot."` when a unit occupies any cell of the footprint, or `"Can't block here — part of it sits on a blocked or occupied tile."` for another blocker/link.
- **CEO phone-test bug 2 — Units Health / Attack slider shows `Changed · Undo` toast immediately (`tools/maker/home.ts`):**
  - Extract `toastHtml()` and `syncToast()` (updating or inserting `.toast` via `insertAdjacentElement("beforeend", next)` + `forgetMount()`, preserving `m1-1a-shell` mount invariants) and call `syncToast()` inside the `u:stat:` early-return path so the `Changed · Undo` toast renders immediately without rebuilding or blurring the `<input type="range">` slider.
- **CEO visual polish — Stage options spacing & Play triangle optical centering (`tools/maker/app.css`):**
  - Add `.map-acts + .stage-row { margin-top: 10px; }` for a clean 10 px vertical gap between the `THIS STAGE` (`Rename` / `Resize` / `Start new`) row and `+ Add stage`.
  - Add `.pill-btn.primary .ico { transform: translateX(1.5px); }` to optically center the white Play triangle inside the circular blue `Test` button (leaving `icons.ts` `PATHS` untouched).
- **P2-1 & P2-2 — Remove dead CSS rules (`tools/maker/app.css`):**
  - Delete unused `.test-wrap` and `.test-wrap .btn` rules and drop the dead `.btn.soon` selector while keeping `.btn:disabled` intact.
- **P2-3 & P2-4 — Remove unused exports (`tools/maker/drawer.ts`, `src/editor/rules/levels.ts`, `src/rules/session/links.ts`):**
  - Remove unused exports `drawerState`, `curveTotal`, and `LINK_TYPES`.
- **P2-6 — Remove unused parameter (`src/rules/turns/bot-ability-priority.ts`):**
  - Remove unused `book` parameter from `apply(pick)` and update its caller. (`toolHtml(got, host, others)` in `tools/maker/stage.ts` is live since `M1-1n` Events reads `host.files`.)
- **P2-7 — Shared HTML escape helper (`tools/maker/html.ts` + 19 Maker modules):**
  - Add `tools/maker/html.ts` exporting `esc(text)` and replace the 19 private `esc`/`amp`/`ENT` copies across `tools/maker/*.ts` with `import { esc } from "./html.ts";`.
- **P2-8 — Unify document pointer listener blocks (`tools/maker/home.ts`):**
  - Consolidate the four separate `document.addEventListener("pointer...")` registrations into one `POINTER_EVENTS` loop (one capture dispatcher for `toastPointer` + `track`, one bubble dispatcher for `cameraPointer` + `holdPointer`).
- **P2-9 part 2 — Test `ReadPixels` audit (verified clean, no GL/page edit needed):**
  - Live headless Chrome instrumentation on Test open confirms zero JS `gl.readPixels` calls, zero per-frame `getImageData` calls, and all 9 sprite alpha reads executed once on load on a CPU context (`getContext("2d", { willReadFrequently: true })` at `tools/play-stage/page.ts:115-117`). The 4 headless ANGLE `GL Driver Message ... GPU stall due to ReadPixels` warnings come from Chrome headless SwiftShader's internal 2D-canvas-to-WebGL2 texture upload during initial `sunGl` setup/first frame, not a per-frame readback.
- **Tests and floor:** update 4 existing test assertions (`m1-1i-rail.test.ts`, `f4b1-objects.test.ts`, `f4b2a-stand-nudge.test.ts`, `f4b2b-objects-tool.test.ts`); add `tests/tools/s2-sweep-labels-cleanup.test.ts` (8 tests); bump `tests/FLOOR` from `1541` to `1549`.

## Scope & layer rules

- Maker UI (`tools/maker/`), Demo map fixture/template `house-1` `blocks: true`, three small unused-export/param cleanups (`src/editor/rules/levels.ts`, `src/rules/session/links.ts`, `src/rules/turns/bot-ability-priority.ts`), and `tests/` only. Zero changes to stored project/stage JSON schemas, `src/core/`, `src/sim/`, `src/art/`, or `src/runtime/`.
- `maker-law.test.ts`: zero hex/rgb/hsl colour literals outside `tools/maker/tokens.css`.
- `f1-look-kit`: monochrome `icons.ts` `PATHS` unchanged, no forbidden glyphs, `>=44px` touch targets, single primary on Stage (`s:test`), zero horizontal overflow at `390x844` and `360x800`, no nested `.sheet.studio`.
- Rule 8 (one statement per line, including tests), Law 10 (reader never rewrites stored data), Law 12 (no bare literal right of `??`), Law 13 (bounded memory), and P2 one-parser rule (no `kind === ` in `tools/maker/*.ts`) apply.
- Preserve Play pill `aria-label="Test"`, `M1-1a2` persistent `.grid` DOM, `MakerCommand` Undo/Redo, strict `gate` action ordering, save flushes, and all S1 fixes.

## Out of scope / do not touch

- **Explicitly skipped:** `P2-5` and `P2-9` part 1 (both live in permanent-pinned `src/types/core-types.ts`). `P1-4` was already resolved in `M1-1o` r1.
- Permanent pins and do-not-touch trees:
  - `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`)
  - `handoff/steps/tests/step-f3c-b2s/` and its `SHA256SUMS` (`cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`)
  - `src/types/core-types.ts` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`)
  - `.dependency-cruiser.cjs` (blob `6fa4688e86cd71b71224138fc0c0657755b19780`)
  - `package.json`, `scripts/check-law.sh`, `src/core/`, `src/sim/`, `src/art/`, `src/runtime/`, this guide, and `gh-pages`. The S2 builder never publishes `gh-pages`.

## Files

| File | Action | Blob |
|---|---|---|
| `data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json` | M | `6cf15c8` |
| `fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json` | M | `3354bb3` |
| `src/editor/rules/levels.ts` | M | `fd1b7da` |
| `src/rules/session/links.ts` | M | `febf934` |
| `src/rules/turns/bot-ability-priority.ts` | M | `f951414` |
| `tests/FLOOR` | M | `7860a54` |
| `tests/tools/f4b1-objects.test.ts` | M | `c176fb9` |
| `tests/tools/f4b2a-stand-nudge.test.ts` | M | `041d531` |
| `tests/tools/f4b2b-objects-tool.test.ts` | M | `fb1a97c` |
| `tests/tools/m1-1i-rail.test.ts` | M | `22dcf27` |
| `tests/tools/s2-sweep-labels-cleanup.test.ts` | A | `6a8b456` |
| `tools/maker/ability-panel.ts` | M | `7fcb099` |
| `tools/maker/add-ability.ts` | M | `f024ba0` |
| `tools/maker/app.css` | M | `7b2af43` |
| `tools/maker/build-sheet.ts` | M | `18fac02` |
| `tools/maker/drawer.ts` | M | `7d1d8a1` |
| `tools/maker/effects.ts` | M | `5e44e54` |
| `tools/maker/game-menu.ts` | M | `d2b1230` |
| `tools/maker/hero.ts` | M | `2247b7d` |
| `tools/maker/home.ts` | M | `60441c4` |
| `tools/maker/html.ts` | A | `72baaf2` |
| `tools/maker/levels.ts` | M | `6c70325` |
| `tools/maker/radial.ts` | M | `06b68fc` |
| `tools/maker/rail.ts` | M | `515843e` |
| `tools/maker/rooms.ts` | M | `b358c7c` |
| `tools/maker/rules-panel.ts` | M | `3367557` |
| `tools/maker/stage-sheets.ts` | M | `1f2318d` |
| `tools/maker/stage.ts` | M | `0dac079` |
| `tools/maker/studio.ts` | M | `53ad68f` |
| `tools/maker/tool-bar.ts` | M | `301b4cb` |
| `tools/maker/units.ts` | M | `c64dde4` |
| `tools/maker/widgets.ts` | M | `3f3caf9` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/tools/s2-sweep-labels-cleanup.test.ts` (8):
  1. P1-5 Objects drawer & collapsed strip pill: both Demo and Blank show `House Red` / `Oak 400` with zero raw slugs.
  2. P1-6 Lighting rail label: `railHtml` renders `Lighting / Day`, `Lighting / Evening`, `Lighting / Night`, and `<h2>Lighting / Morning</h2>` dynamically.
  3. P2-1..P2-4 & P2-6: dead CSS, unused exports, and unused `apply` `book` param removed.
  4. P2-7 shared `esc`: escapes all 5 HTML entities and is reused across Maker modules.
  5. P2-8 & P2-9 part 2: unified `POINTER_EVENTS` dispatcher and one-time CPU alpha read (`willReadFrequently: true`).
  6. CEO bug 1: Demo `house-1` has `blocks: true`, toggling `Blocks` Off/On on wall tiles succeeds, and a unit on `(3, 6)` surfaces `"Can't block here — a unit is standing on this spot."` inside the Details sheet.
  7. CEO bug 2: `u:stat:` slider path calls `syncToast()` directly without full repaint.
  8. CEO polish: `.map-acts + .stage-row { margin-top: 10px; }` and `.pill-btn.primary .ico { transform: translateX(1.5px); }`.
- Updated existing tests (4 files): `m1-1i-rail.test.ts` (`Lighting / Day`), `f4b1-objects.test.ts` & `f4b2a-stand-nudge.test.ts` (Demo `house-1` blocks `(3, 6)`), `f4b2b-objects-tool.test.ts` (`Can't block here`).

## Environment

- Set `export TMPDIR=/tmp` before running tests and smokes.
- Run `b2s` smoke on a fixed non-zero port (never port 0).

## Base

- Build on main `7c8a9d87dd651e60b0976f8e647be5eb6f9420c9` (FLOOR 1541). Current `origin/main` is that commit. If main has moved only by docs commits, or CoS has pushed the S2 kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-s2.md` and cut `step/s2-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `863eed83`, tree `9059ea1e` on `7c8a9d87`; full diff)

```diff
diff --git a/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json b/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
index 846cec8..6cf15c8 100644
--- a/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
+++ b/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
@@ -174,7 +174,8 @@
       "footprint": {
         "w": 2,
         "h": 1
-      }
+      },
+      "blocks": true
     },
     {
       "id": "moss-crate-1",
diff --git a/fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json b/fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json
index d07018a..3354bb3 100644
--- a/fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json
+++ b/fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json
@@ -141,7 +141,8 @@
   "objects": [
     {"id": "oak-1", "assetId": "asset_07aac8f778572536", "at": {"c": 4, "r": 2}, "footprint": {"w": 1, "h": 1}},
     {"id": "oak-2", "assetId": "asset_fdf4ea322976111f", "at": {"c": 5, "r": 5}, "footprint": {"w": 1, "h": 1}},
-    {"id": "house-1", "assetId": "asset_4e35d3f410735c07", "at": {"c": 3, "r": 6}, "footprint": {"w": 2, "h": 1}}
+    {"id": "house-1", "assetId": "asset_4e35d3f410735c07", "at": {"c": 3, "r": 6}, "footprint": {"w": 2, "h": 1},
+      "blocks": true}
   ],
   "createdAt": "2026-11-18T00:00:00Z",
   "updatedAt": "2026-11-18T00:00:00Z"
diff --git a/src/editor/rules/levels.ts b/src/editor/rules/levels.ts
index a7698db..fd1b7da 100644
--- a/src/editor/rules/levels.ts
+++ b/src/editor/rules/levels.ts
@@ -29,7 +29,6 @@ export function curveOf(files: Bag): Curve | null {
   if (typeof levels["label"] !== "string" || typeof xp["label"] !== "string") return null;
   return { n, total: rows.reduce((sum, v) => sum + v, 0), move: clamp(move, mb.min, mb.max), rows, levelMin: lb.min, levelMax: lb.max, rowMin: rb.min, rowMax: rb.max, moveMin: mb.min, moveMax: mb.max, levelLabel: levels["label"], moveLabel: xp["label"] };
 }
-export const curveTotal = (files: Bag): number | null => { const got = curveOf(files); return got === null ? null : got.total; };
 const blank = (row: Obj): Obj => { const answers: Obj = {}; for (const knob of list(row["knobs"]).filter(isObj)) { if (typeof knob["id"] !== "string" || !Object.hasOwn(knob, "default")) continue; const reason = knob["no_default_reason"]; if (typeof reason === "string" && reason !== "") continue; answers[knob["id"]] = { source: "default" }; } return answers; };
 const write = (files: Bag, answers: Obj): LevelWrite => { const setup = levelsOf(files); if (setup === null || typeof setup["id"] !== "string") return { mode: "missing" }; const bag = copyBag(files); bag[`setups/${setup["id"]}.json`] = { ...setup, answers }; return { mode: "wrote", bag, slice: "" }; };
 const putList = (answers: Obj, knob: Obj, rows: readonly number[]): Obj => { const def = ints(knob["default"]), same = rows.length === def.length && rows.every((n, i) => n === def[i]); return { ...answers, thresholds: same ? { source: "default" } : { source: "user", value: [...rows], rev: 1 } }; };
diff --git a/src/rules/session/links.ts b/src/rules/session/links.ts
index d72ab53..febf934 100644
--- a/src/rules/session/links.ts
+++ b/src/rules/session/links.ts
@@ -1,5 +1,4 @@
 import type { CoreLink, LinkType, Sq } from "../../types/core-types.ts";
-export const LINK_TYPES = ["stairs", "door", "gate"] as const satisfies readonly LinkType[];
 export type LinkEvent = { readonly type: "link"; readonly linkType: LinkType; readonly from: string; readonly to: string; readonly at: Sq; readonly autosave: boolean };
 export function linkAt(links: readonly CoreLink[], at: Sq): CoreLink | null {
   return links.find((link) => link.at.c === at.c && link.at.r === at.r) ?? null;
diff --git a/src/rules/turns/bot-ability-priority.ts b/src/rules/turns/bot-ability-priority.ts
index fbfed33..f951414 100644
--- a/src/rules/turns/bot-ability-priority.ts
+++ b/src/rules/turns/bot-ability-priority.ts
@@ -94,7 +94,7 @@ function act(pick: Cand, n: number): Action {
   if (pick.kind === "step" && pick.at !== undefined) return { id, kind: "move", actor: pick.who.id, target: { pipe: "tile", at: { c: pick.at.c, r: pick.at.r } }, durationMs: null, turns: null, effects: [] };
   return { id, kind: "ability", actor: pick.who.id, target: { pipe: "unit", unitId: pick.target.id }, durationMs: null, turns: null, effects: pick.kind === "spell" ? ["line-shot"] : [] };
 }
-function apply(book: Body[], pick: Cand): void {
+function apply(pick: Cand): void {
   if (pick.kind === "step" && pick.at !== undefined) { pick.who.c = pick.at.c; pick.who.r = pick.at.r; return; }
   pick.target.hp -= pick.damage;
   if (pick.target.hp <= 0) pick.target.alive = false;
@@ -111,7 +111,7 @@ export function botAbilityPriority(opts: Opt): (world: HookWorld, side: string)
       const pick = best(shots(book, side, setup, "spell")) ?? best(shots(book, side, setup, "basic")) ?? best(steps(world.grid, book, side, stepReach));
       if (pick === undefined) break;
       out.push(act(pick, n));
-      apply(book, pick);
+      apply(pick);
     }
     return out;
   };
diff --git a/tests/FLOOR b/tests/FLOOR
index 2760076..7860a54 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1541
+1549
diff --git a/tests/tools/f4b1-objects.test.ts b/tests/tools/f4b1-objects.test.ts
index e019b83..c176fb9 100644
--- a/tests/tools/f4b1-objects.test.ts
+++ b/tests/tools/f4b1-objects.test.ts
@@ -40,7 +40,7 @@ test("F4b Test: the demo's two oaks and the red house (2 x 1, non-blocking) are
   const scene = play.scene(), placed = scene.objects.filter((o) => [OAK1, OAK2, HOUSE].includes(o.assetId));
   assert.equal(play.scene().objects, scene.objects, "one objects array between frames, so the scene cache and the cast layer hold");
   assert.deepEqual(placed.map((o) => [o.assetId, o.at.c, o.at.r, "footprint" in o ? o.footprint?.w : 1, "footprint" in o ? o.footprint?.h : 1]), [[OAK1, 4, 2, 1, 1], [OAK2, 5, 5, 1, 1], [HOUSE, 3, 6, 2, 1]]);
-  assert.deepEqual([play.world.grid.isOpen({ c: 4, r: 2 }), play.world.grid.isOpen({ c: 3, r: 6 }), play.world.grid.isOpen({ c: 5, r: 5 }), play.world.grid.notices.filter((n) => n.code.startsWith("footprint")).length], [true, true, true, 0], "non-blocking (EA ruling 2); (4, 6) under the house is the demo's wall block");
+  assert.deepEqual([play.world.grid.isOpen({ c: 4, r: 2 }), play.world.grid.isOpen({ c: 3, r: 6 }), play.world.grid.isOpen({ c: 5, r: 5 }), play.world.grid.notices.filter((n) => n.code.startsWith("footprint")).length], [true, false, true, 0], "house-1 blocks (3, 6) in Demo (S2); (4, 6) is the demo's wall block");
   const sc = createSceneLink(sourceOf(() => undefined)).scene(scene, { tMs: 0, stepMs: 16 }), objs = sc.standing.filter((s) => s.kind === "object" && [OAK1, OAK2, HOUSE].includes(s.sheet.id));
   assert.deepEqual(objs.map((s) => [s.sheet.id, s.c, s.r, s.ox ?? 0]), [[OAK1, 4, 2, 0], [OAK2, 5, 5, 0], [HOUSE, 3, 6, 16]]);
   assert.deepEqual(sc.overlays.filter((o) => o.sheet.id.startsWith(CAST_ID)).map((o) => [o.band, o.op, o.x, o.y]), [["fxGround", "multiply", 0, 0]]);
diff --git a/tests/tools/f4b2a-stand-nudge.test.ts b/tests/tools/f4b2a-stand-nudge.test.ts
index f8807b4..041d531 100644
--- a/tests/tools/f4b2a-stand-nudge.test.ts
+++ b/tests/tools/f4b2a-stand-nudge.test.ts
@@ -65,7 +65,7 @@ test("F4b2a Test: the house's nudge adds to its footprint shift (x right, y down
     const st = createSceneLink(sourceOf(() => undefined)).scene(play.scene(), { tMs: 0, stepMs: 16 }).standing.find((s) => s.kind === "object" && s.sheet.id === HOUSE);
     return st === undefined ? [] : [st.c, st.r, st.ox ?? 0, st.oy ?? 0, play.world.grid.isOpen({ c: 3, r: 6 }) ? 1 : 0];
   };
-  assert.deepEqual([drawn({ x: 3, y: -2 }), drawn({ x: 99, y: 0 })], [[3, 6, 19, -2, 1], [3, 6, 16, 0, 1]]);
+  assert.deepEqual([drawn({ x: 3, y: -2 }), drawn({ x: 99, y: 0 })], [[3, 6, 19, -2, 0], [3, 6, 16, 0, 0]]);
 });
 test("F4b2a manifest column: each pack object row carries its default footprint [w, h] (oaks 1 x 1, the red house 2 x 1); unit rows and the project's assets carry none", () => {
   const manifest = JSON.parse(readFileSync(join(ROOT, "tools/art-bake/pack-manifest.json"), "utf8")) as { assets: Record<string, unknown>[] };
diff --git a/tests/tools/f4b2b-objects-tool.test.ts b/tests/tools/f4b2b-objects-tool.test.ts
index 14ecf6a..fb1a97c 100644
--- a/tests/tools/f4b2b-objects-tool.test.ts
+++ b/tests/tools/f4b2b-objects-tool.test.ts
@@ -68,7 +68,7 @@ test("F4b2b sheet: nudge in art px clamped to half a tile, Blocks the way, Move
   now = await run(["s:cell:4,1"], now, io);
   assert.deepEqual(objects(now)[4]?.["at"], { c: 4, r: 1 });
   now = await run(["s:tool:objects", "s:tool:objects", `s:art:${OAK}`, "s:cell:4,1", "s:put", "s:tool:objects", "s:tool:objects", "s:cell:4,1", "s:obj-blocks"], now, io);
-  assert.deepEqual([objects(now).length, objects(now)[5]?.["blocks"], stageScreen(STAGE, now).includes("t stand here")], [6, false, true]);
+  assert.deepEqual([objects(now).length, objects(now)[5]?.["blocks"], stageScreen(STAGE, now).includes("t block here")], [6, false, true]);
   now = await run(["s:obj-delete"], now, io);
   assert.deepEqual(objects(now).map((o) => o["assetId"]).slice(4), [HOUSE]);
 });
diff --git a/tests/tools/m1-1i-rail.test.ts b/tests/tools/m1-1i-rail.test.ts
index 556b31b..22dcf27 100644
--- a/tests/tools/m1-1i-rail.test.ts
+++ b/tests/tools/m1-1i-rail.test.ts
@@ -43,7 +43,7 @@ test("M1-1i rail: shut by default with a 44 px edge tab; opening shows the four
   assert.ok(shut.includes('class="rail shut"') && shut.includes('data-act="s:rail:toggle"'));
   assert.equal(shut.includes("rail-btn"), false);
   const opened = stageScreen(STAGE, await run(["s:rail:toggle"], host, io));
-  assert.deepEqual([...opened.matchAll(/data-rail="(rail:\w+)" aria-label="([^"]+)"/g)].map((m) => [m[1], m[2]]), [["rail:lighting", "Lighting / Night"], ["rail:rules", "Stage Rules"], ["rail:view", "View &amp" + String.fromCharCode(59) + " Art"]]);
+  assert.deepEqual([...opened.matchAll(/data-rail="(rail:\w+)" aria-label="([^"]+)"/g)].map((m) => [m[1], m[2]]), [["rail:lighting", "Lighting / Day"], ["rail:rules", "Stage Rules"], ["rail:view", "View &amp" + String.fromCharCode(59) + " Art"]]);
   const ro = await open("m11irailro", true);
   assert.ok(stageScreen(STAGE, await run(["s:rail:toggle"], ro.host, ro.io)).includes('data-rail="rail:lighting"'));
   railShut();
diff --git a/tests/tools/s2-sweep-labels-cleanup.test.ts b/tests/tools/s2-sweep-labels-cleanup.test.ts
new file mode 100644
index 0000000..6a8b456
--- /dev/null
+++ b/tests/tools/s2-sweep-labels-cleanup.test.ts
@@ -0,0 +1,143 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { esc } from "../../tools/maker/html.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { railHtml, railShut, railTap } from "../../tools/maker/rail.ts";
+import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
+import { setStarter } from "../../tools/maker/starter.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const NOW = "2026-12-23T00:00:00.000Z";
+const readText = (p: string): string => readFileSync(join(root, p), "utf8");
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
+  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
+  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
+}));
+
+function withSlugAssets(files: Record<string, string>): Record<string, string> {
+  const doc = JSON.parse(files["project.json"] ?? "{}") as { project: { assets: Record<string, unknown> } };
+  doc.project.assets = {
+    ...doc.project.assets,
+    "asset_house": { kind: "sprite", name: "house-red-32", ext: "png" },
+    "asset_oak": { kind: "sprite", name: "oak-400-32", ext: "png" },
+  };
+  return { ...files, "project.json": JSON.stringify(doc) };
+}
+
+async function openFiles(files: Record<string, string>, id: string): Promise<{ stageId: string; host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
+  const parsed = parseProject(files);
+  if (!parsed.ok) {
+    throw new Error(parsed.message);
+  }
+  const stageKey = Object.keys(files).find((k) => k.startsWith("stages/"));
+  assert.ok(stageKey !== undefined);
+  const stageId = stageKey.slice(7, -5);
+  const io = { store: memoryStore(), id, now: NOW };
+  for (const [path, body] of Object.entries(files)) {
+    await io.store.write(`${prefix(id)}${path}`, body);
+  }
+  bindStage(stageId, id);
+  railShut();
+  return { stageId, host: { files, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io };
+}
+
+test("S2 P1-5 Objects drawer and collapsed Objects strip pill show friendly names on Demo and Blank", async () => {
+  const demo = withSlugAssets(readDir(join(root, "fixtures/demo.tileproj")));
+  const blank = readDir(join(root, "data/templates/empty.tileproj"));
+  setStarter(demo, {});
+  for (const [files, id] of [[demo, "s2demo"], [blank, "s2blank"]] as const) {
+    const { stageId, host, io } = await openFiles(files, id);
+    const out1: StageOut = await stageClick("s:tool:objects", stageId, host, io);
+    const opened = stageScreen(stageId, out1);
+    assert.ok(opened.includes("House Red") && opened.includes("Oak 400"));
+    assert.equal(opened.includes("house-red-32"), false);
+    assert.equal(opened.includes("oak-400-32"), false);
+    const out2: StageOut = await stageClick("s:art:asset_house", stageId, out1, io);
+    const collapsed = stageScreen(stageId, out2);
+    assert.ok(collapsed.includes("tray-min") && collapsed.includes("House Red"));
+    assert.equal(collapsed.includes("house-red-32"), false);
+    await stageClick("s:tool:objects", stageId, out2, io);
+  }
+  setStarter({}, {});
+});
+
+test("S2 P1-6 Lighting rail label tracks resolved stage/project lighting", () => {
+  railShut();
+  railTap("s:rail:toggle");
+  const day = railHtml({ files: {}, stage: {}, readOnly: false, painting: false, gridOn: true, simple: false });
+  assert.ok(day.includes('data-rail="rail:lighting" aria-label="Lighting / Day"'));
+  const evening = railHtml({ files: {}, stage: { lighting: "evening" }, readOnly: false, painting: false, gridOn: true, simple: false });
+  assert.ok(evening.includes('data-rail="rail:lighting" aria-label="Lighting / Evening"'));
+  const night = railHtml({ files: { "project.json": { project: { settings: { lighting: "night" } } } }, stage: {}, readOnly: false, painting: false, gridOn: true, simple: false });
+  assert.ok(night.includes('data-rail="rail:lighting" aria-label="Lighting / Night"'));
+  railTap("s:rail:lens:lighting");
+  const panel = railHtml({ files: {}, stage: { lighting: "morning" }, readOnly: false, painting: false, gridOn: true, simple: false });
+  assert.ok(panel.includes("<h2>Lighting / Morning</h2>"));
+  railShut();
+});
+
+test("S2 P2-1..P2-4 and P2-6 dead CSS, unused exports, and unused params are removed", () => {
+  const css = readText("tools/maker/app.css");
+  assert.equal(css.includes(".test-wrap"), false);
+  assert.equal(css.includes(".btn.soon"), false);
+  assert.ok(css.includes(".btn:disabled"));
+  assert.equal(readText("tools/maker/drawer.ts").includes("drawerState"), false);
+  assert.equal(readText("src/editor/rules/levels.ts").includes("curveTotal"), false);
+  assert.equal(readText("src/rules/session/links.ts").includes("LINK_TYPES"), false);
+  assert.ok(readText("src/rules/turns/bot-ability-priority.ts").includes("function apply(pick: Cand)"));
+});
+
+test("S2 P2-7 shared esc helper escapes HTML entities and is reused across Maker", () => {
+  const amp = String.fromCharCode(38);
+  assert.equal(esc(amp + "<>\"'"), amp + "amp;" + amp + "lt;" + amp + "gt;" + amp + "quot;" + amp + "#39;");
+  assert.equal(readText("tools/maker/stage.ts").includes('from "./html.ts"'), true);
+  assert.equal(readText("tools/maker/home.ts").includes('from "./html.ts"'), true);
+});
+
+test("S2 P2-8 and P2-9 part 2 pointer dispatcher is unified and Test alpha read stays one-time CPU", () => {
+  const home = readText("tools/maker/home.ts");
+  assert.ok(home.includes("const POINTER_EVENTS ="));
+  assert.equal(home.match(/document\.addEventListener\(kind,/g)?.length, 2);
+  const page = readText("tools/play-stage/page.ts");
+  assert.ok(page.includes('getContext("2d", { willReadFrequently: true })'));
+});
+
+test("S2 CEO bug 1: Demo house-1 blocks by default, toggling Blocks on wall tiles succeeds, and unit collision shows feedback", async () => {
+  const demo = readDir(join(root, "data/templates/demo.tileproj"));
+  const mapPath = "maps/map_01JDAM00000000000000000001.json";
+  const mapDoc = JSON.parse(demo[mapPath] ?? "{}") as { objects: { id: string; blocks?: boolean }[] };
+  assert.equal(mapDoc.objects.find((o) => o.id === "house-1")?.blocks, true);
+  const { stageId, host, io } = await openFiles(demo, "s2house");
+  stageScreen(stageId, host);
+  const s1: StageOut = await stageClick("s:rad:open:3,6", stageId, host, io);
+  const off: StageOut = await stageClick("s:rad:blocks", stageId, s1, io);
+  const offMap = JSON.parse(off.files[mapPath] ?? "{}") as { objects: { id: string; blocks?: boolean }[] };
+  assert.equal(offMap.objects.find((o) => o.id === "house-1")?.blocks ?? false, false);
+  const on: StageOut = await stageClick("s:rad:blocks", stageId, off, io);
+  const onMap = JSON.parse(on.files[mapPath] ?? "{}") as { objects: { id: string; blocks?: boolean }[] };
+  assert.equal(onMap.objects.find((o) => o.id === "house-1")?.blocks, true);
+  const stagePath = `stages/${stageId}.json`;
+  const withUnit = JSON.parse(off.files[stagePath] ?? "{}") as { playerSpawns: { c: number; r: number }[] };
+  withUnit.playerSpawns[0] = { c: 3, r: 6 };
+  const blockedHost: Host = { ...off, files: { ...off.files, [stagePath]: JSON.stringify(withUnit) } };
+  const det: StageOut = await stageClick("s:rad:details", stageId, blockedHost, io);
+  const denied: StageOut = await stageClick("s:obj-blocks", stageId, det, io);
+  assert.ok(stageScreen(stageId, denied).includes("a unit is standing on this spot."));
+});
+
+test("S2 CEO bug 2: u:stat slider path syncs the Changed · Undo toast directly without full repaint", () => {
+  const home = readText("tools/maker/home.ts");
+  assert.ok(home.includes("function syncToast(): void"));
+  assert.ok(home.includes("syncToast();"));
+});
+
+test("S2 CEO polish: Stage options gap above Add stage and optical Play triangle nudge", () => {
+  const css = readText("tools/maker/app.css");
+  assert.ok(css.includes(".map-acts + .stage-row { margin-top: 10px; }"));
+  assert.ok(css.includes(".pill-btn.primary .ico { transform: translateX(1.5px); }"));
+});
diff --git a/tools/maker/ability-panel.ts b/tools/maker/ability-panel.ts
index 60ff9e7..7fcb099 100644
--- a/tools/maker/ability-panel.ts
+++ b/tools/maker/ability-panel.ts
@@ -8,11 +8,10 @@ import { diagramHtml, diagramOf } from "./unit-diagram.ts";
 import { knobWidget, type KnobSpec } from "./widgets.ts";
 import { icon } from "./icons.ts";
 import { previewBox, previewValues } from "./fx-preview.ts";
+import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 let openId = "";
 export function abilityShut(): void { openId = ""; }
 export function abilityOpen(id: string): void { openId = id; }
diff --git a/tools/maker/add-ability.ts b/tools/maker/add-ability.ts
index a858509..f024ba0 100644
--- a/tools/maker/add-ability.ts
+++ b/tools/maker/add-ability.ts
@@ -4,10 +4,9 @@ import { WIRED } from "../../src/rules/behaviours/wired.ts";
 import { BUNDLED } from "./catalogue.ts";
 import { diagramOf, miniHtml } from "./unit-diagram.ts";
 import { icon } from "./icons.ts";
+import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 let skel: Obj | null = null, view: "off" | "goals" | "cards" | "offer" = "off", picked = 0, query = "";
 export function rememberAbility(doc: unknown): void { if (!isObj(doc)) throw new Error("Can't open: templates"); skel = doc; }
 export function addShut(): void { view = "off"; query = ""; }
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 4e906c4..7b2af43 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -12,7 +12,7 @@
 .sub, .hint { margin: 0; color: var(--muted); font-size: 0.82rem; line-height: 1.4; }
 .btn { min-height: 48px; min-width: 48px; border-radius: 14px; border: 2px solid transparent; padding: 0 14px; font-weight: 700; background: var(--accent); color: var(--accent-ink); }
 .btn.ghost { background: var(--surface); border-color: var(--line); color: var(--ink); }
-.btn.soon, .btn:disabled { background: var(--soon); color: var(--soon-ink); border-color: transparent; }
+.btn:disabled { background: var(--soon); color: var(--soon-ink); border-color: transparent; }
 .btn.danger { background: var(--danger-soft); color: var(--danger); border-color: var(--danger-line); }
 .btn.icon { width: 48px; padding: 0; background: var(--surface); border-color: var(--line); color: var(--ink); }
 .badge { display: inline-flex; padding: 3px 9px; border-radius: 999px; border: 1.5px solid var(--warn-line); background: var(--warn-soft); color: var(--warn); font-size: 0.78rem; font-weight: 800; }
@@ -24,8 +24,6 @@
 .sheet { width: min(390px, 100%); max-height: 85vh; overflow: auto; background: var(--surface); color: var(--ink); border-radius: 16px 16px 12px 12px; box-shadow: var(--sheet-shadow); padding: 16px; display: flex; flex-direction: column; gap: 10px; }
 .sheet h2, .project h2 { margin: 0; font-size: 1.25rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.25; }
 input.name-field { width: 100%; box-sizing: border-box; min-height: 48px; border: 2px solid var(--line); border-radius: 12px; padding: 0 12px; background: var(--surface); color: var(--ink); }
-.test-wrap { margin-top: auto; padding-top: 24px; }
-.test-wrap .btn { width: 100%; min-height: 56px; }
 .dot { display: inline-block; width: 8px; height: 8px; margin-left: 6px; border-radius: 999px; background: var(--accent); }
 .project .sheet { position: static; width: auto; max-height: none; box-shadow: none; padding: 0; border-radius: 0; background: transparent; }
 .project .sheet p { margin: 0; }
@@ -144,6 +142,7 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .pills { position: absolute; z-index: 4; right: 10px; top: 10px; display: flex; gap: 6px; }
 .pill-btn { width: 44px; height: 44px; min-width: 44px; min-height: 44px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--shadow); }
 .pill-btn.primary { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
+.pill-btn.primary .ico { transform: translateX(1.5px); }
 .pill-btn:disabled { opacity: 0.45; }
 .studio-body { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; }
 .studio-body > .body { flex: 1; }
@@ -180,6 +179,7 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .mini-cell.unit { box-shadow: inset 0 0 0 2px var(--danger); }
 .map-acts { display: flex; flex-wrap: wrap; gap: 8px; }
 .map-acts .btn { min-height: 44px; flex: 1 1 auto; }
+.map-acts + .stage-row { margin-top: 10px; }
 /* M1-1k contextual radial wheel: a clear catch layer closes it on a tap outside; wedges are 58 px, at least 44 px. */
 .radial-layer { display: contents; }
 .radial-catch { position: fixed; inset: 0; z-index: 5; }
diff --git a/tools/maker/build-sheet.ts b/tools/maker/build-sheet.ts
index 2960b2a..18fac02 100644
--- a/tools/maker/build-sheet.ts
+++ b/tools/maker/build-sheet.ts
@@ -1,11 +1,11 @@
 import { icon } from "./icons.ts";
+import { esc } from "./html.ts";
 export type BuildView = "idle" | "busy";
 export function buildButton(view: BuildView): string {
   if (view === "busy") return `<button type="button" class="btn ghost stage-row" data-act="build" disabled aria-busy="true"><span class="spin"></span>Building…</button>`;
   return `<button type="button" class="btn ghost stage-row" data-act="build">${icon("build")}Build game</button>`;
 }
 export type BuildSheet = { readonly mode: "ready"; readonly file: string; readonly share: boolean } | { readonly mode: "error"; readonly reason: string } | null;
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === "&" ? "&amp;" : ch === "<" ? "&lt;" : ch === ">" ? "&gt;" : ch === '"' ? "&quot;" : "&#39;");
 const sheet = (title: string, body: string, buttons: string): string => `<div class="scrim" data-sheet="build"><div class="sheet" role="dialog"><h2>${title}</h2><p>${body}</p>${buttons}<button type="button" class="btn ghost" data-act="build:done">Done</button></div></div>`;
 export function buildSheet(view: BuildSheet): string {
   if (view === null) return "";
diff --git a/tools/maker/drawer.ts b/tools/maker/drawer.ts
index 9f17489..7d1d8a1 100644
--- a/tools/maker/drawer.ts
+++ b/tools/maker/drawer.ts
@@ -1,9 +1,7 @@
 import { icon } from "./icons.ts";
 import { DRAWER_CHIPS, drawerList } from "./registry.ts";
+import { esc } from "./html.ts";
 /** M1-1j: the shared searchable bottom drawer. Paint (and Walls) and Objects draw their pickers through it: a search box, the pack chips and one scrolling item list. Pure strings and small per-drawer state; no DOM. */
-const amp = String.fromCharCode(38);
-const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
-const esc = (t: string): string => [...t].map((ch) => ENT[ch] ?? ch).join("");
 export type DrawerEntry = { readonly id: string; readonly label: string; readonly tags: readonly string[]; readonly html: string };
 /** The pack chips, in registry order. Part 2 and Part 3 add chips to DRAWER_CHIPS in registry.ts, and the drawer shows them. */
 export const drawerChips = (): readonly string[] => DRAWER_CHIPS;
@@ -12,7 +10,6 @@ type DrawerState = { query: string; chip: string };
 const states = new Map<string, DrawerState>(), scrolls = new Map<string, { top: number; left: number }>(), mins = new Set<string>();
 const stateOf = (key: string): DrawerState => states.get(key) ?? NO_STATE;
 /** The search text and the picked chip of one drawer, kept while it is closed. */
-export const drawerState = (key: string): DrawerState => ({ ...stateOf(key) });
 export function drawerQuery(key: string, query: string): void {
   states.set(key, { ...stateOf(key), query });
 }
diff --git a/tools/maker/effects.ts b/tools/maker/effects.ts
index d9f2b06..5e44e54 100644
--- a/tools/maker/effects.ts
+++ b/tools/maker/effects.ts
@@ -9,12 +9,11 @@ import { studioShell } from "./studio.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { knobWidget, type KnobSpec } from "./widgets.ts";
 import { icon, thumb } from "./icons.ts";
+import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly dirty: boolean };
 export type EffectsHit = Host & { readonly banner: string | null; readonly toast?: string | null };
 export type EffectsIo = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes: () => Uint8Array };
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const OPEN = "Made with a newer TileEngine. Open only.";
 let mode: "closed" | "menu" | "edit" = "closed", openId = "", stack: DocText[] = [];
diff --git a/tools/maker/game-menu.ts b/tools/maker/game-menu.ts
index 85b1390..d2b1230 100644
--- a/tools/maker/game-menu.ts
+++ b/tools/maker/game-menu.ts
@@ -1,7 +1,6 @@
 import { icon, type IconName } from "./icons.ts";
 import { studioShell } from "./studio.ts";
-const amp = String.fromCharCode(38);
-const esc = (text: string): string => text.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
+import { esc } from "./html.ts";
 export type MenuView = "none" | "menu" | "switch" | "units" | "effects" | "levels" | "settings";
 const VIEWS: readonly MenuView[] = ["none", "menu", "switch", "units", "effects", "levels", "settings"];
 let view: MenuView = "none";
diff --git a/tools/maker/hero.ts b/tools/maker/hero.ts
index b97d0d9..2247b7d 100644
--- a/tools/maker/hero.ts
+++ b/tools/maker/hero.ts
@@ -1,6 +1,5 @@
 import { agoOf, type Row } from "../../src/editor/project/home.ts";
-const amp = String.fromCharCode(38);
-const esc = (text: string): string => text.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
+import { esc } from "./html.ts";
 export type Hero = { readonly id: string; readonly name: string; readonly line: string };
 export function heroOf(row: Row, stages: readonly { readonly id: string; readonly name: string }[], kept: string | undefined, nowMs: number): Hero | null {
   if (row.error !== null) return null;
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index a967c39..60441c4 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -37,9 +37,8 @@ import { addPicture, artLines, artSheet, dropLayer, hideArt, setArtLines, setArt
 import type { SessionParty, SessionSave } from "../../src/types/core-types.ts";
 import type { LinkEvent } from "../../src/rules/session/links.ts";
 import { keptLine, readAutosave, writeAutosave } from "./session.ts";
+import { esc } from "./html.ts";
 const OPFS = "This browser can't save projects here. Open the app from its web address.";
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 type State = { screen: "load" | "home" | "pick" | "name" | "rename" | "menu" | "stage" | "trash" | "fatal" | "missing"; rows: readonly Row[]; trash: readonly Row[]; banner: string | null; toast: string | null; undo: "room" | "unit" | "rule" | "level" | "effect" | null; tpl: "demo" | "empty"; name: string; menu: string | null; current: string | null; stageId: string | null; files: DocText; rev: number; dirty: boolean; readOnly: boolean; problems: readonly string[] };
 const state: State = { screen: "load", rows: [], trash: [], banner: null, toast: null, undo: null, tpl: "demo", name: "My game", menu: null, current: null, stageId: null, files: {}, rev: 0, dirty: false, readOnly: false, problems: [] };
 let kept = new Map<string, string>();
@@ -131,9 +130,31 @@ function placeRadial(root: HTMLElement): void {
   ring.style.left = at.x + "px";
   ring.style.top = at.y + "px";
 }
+const toastHtml = (): string => state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
+function syncToast(): void {
+  const host = app(), old = host.querySelector(".toast"), html = toastHtml();
+  if (html === "") {
+    if (old !== null) {
+      old.remove();
+      forgetMount();
+    }
+    return;
+  }
+  const box = document.createElement("div");
+  box.innerHTML = html;
+  const next = box.firstElementChild;
+  if (next !== null) {
+    if (old !== null) {
+      old.replaceWith(next);
+    } else {
+      host.insertAdjacentElement("beforeend", next);
+    }
+    forgetMount();
+  }
+}
 function paint(): void {
   stopPreview();
-  const root = app(), banner = state.banner === null ? "" : `<p class="banner bad" role="alert">${esc(state.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`, toast = state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
+  const root = app(), banner = state.banner === null ? "" : `<p class="banner bad" role="alert">${esc(state.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`, toast = toastHtml();
   if (state.screen === "fatal") { mount(root, state.screen, `<div class="body"><p class="banner bad" role="alert">${esc(OPFS)}</p></div>`); return; }
   if (state.screen === "missing") {
     dropStage();
@@ -360,6 +381,7 @@ async function run(act: string): Promise<void> {
       if (span !== null) span.textContent = hit.shown;
       const sib = span?.nextElementSibling;
       if (sib instanceof HTMLElement && sib.tagName === "P" && sib.textContent === "Same as army") { const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn ghost"; btn.setAttribute("data-act", `u:reset:${key}`); btn.textContent = "Reset"; sib.replaceWith(btn); }
+      syncToast();
       return;
     }
     paint(); return;
@@ -573,7 +595,6 @@ function cameraPointer(ev: PointerEvent): void {
     drag = null;
   }
 }
-for (const kind of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) document.addEventListener(kind, (ev) => cameraPointer(ev as PointerEvent));
 document.querySelector("#app")?.addEventListener("wheel", (ev) => {
   const w = ev as WheelEvent, got = stageView();
   if (got === null || !(w.target instanceof Element) || w.target.closest(".body.stage") === null) {
@@ -605,7 +626,6 @@ function toastPointer(ev: PointerEvent): void {
     toastDrag = null;
   }
 }
-for (const kind of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) document.addEventListener(kind, (ev) => toastPointer(ev as PointerEvent), true);
 const board = { ids: new Set<number>(), x: 0, y: 0, dirty: false };
 const track = (ev: Event): void => {
   const p = ev as PointerEvent;
@@ -619,7 +639,6 @@ const track = (ev: Event): void => {
   }
   board.dirty = board.dirty || board.ids.size > 1 || ev.type === "pointercancel" || Math.hypot(p.clientX - board.x, p.clientY - board.y) >= CLEAN_TAP_PX;
 };
-for (const kind of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) document.addEventListener(kind, track, true);
 
 /** M1-1d: a plain tap on a cell is re-aimed at the unit or tall object picture under the finger, through the camera-transformed grid box. */
 function aimTap(act: string, ev: MouseEvent): string {
@@ -707,19 +726,35 @@ document.addEventListener("click", (ev) => {
 let held: { act: string; t: number } | null = null;
 /** M1-1k: a touch hold opens the wheel on pointerup; the click that follows the same hold is swallowed once, so it does not land on the new catch layer and close the wheel. */
 let swallowClick = false;
-document.addEventListener("pointerdown", (ev) => {
-  const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node?.getAttribute("data-act") ?? NO_ACT;
-  held = act.startsWith("s:cell:") ? { act, t: ev.timeStamp } : null;
-  swallowClick = false;
-});
-document.addEventListener("pointerup", (ev) => {
+function holdPointer(ev: PointerEvent): void {
+  if (ev.type !== "pointerdown" && ev.type !== "pointerup") {
+    return;
+  }
   const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node?.getAttribute("data-act") ?? NO_ACT;
+  if (ev.type === "pointerdown") {
+    held = act.startsWith("s:cell:") ? { act, t: ev.timeStamp } : null;
+    swallowClick = false;
+    return;
+  }
   if (held !== null && held.act === act && ev.timeStamp - held.t >= 500 && !board.dirty) {
     swallowClick = true;
     go(aimTap(act, ev));
   }
   held = null;
-});
+}
+const POINTER_EVENTS = ["pointerdown", "pointermove", "pointerup", "pointercancel"] as const;
+for (const kind of POINTER_EVENTS) {
+  document.addEventListener(kind, (ev) => {
+    const p = ev as PointerEvent;
+    toastPointer(p);
+    track(p);
+  }, true);
+  document.addEventListener(kind, (ev) => {
+    const p = ev as PointerEvent;
+    cameraPointer(p);
+    holdPointer(p);
+  });
+}
 document.addEventListener("input", (ev) => { const node = ev.target; if (!(node instanceof HTMLInputElement)) return; if (node.hasAttribute("data-lvl")) { go(`l:set:${node.getAttribute("data-lvl") ?? ""}:${node.value}`); return; } if (node.hasAttribute("data-find")) { addFind(node.value); const q = node.value.toLowerCase(); for (const el of document.querySelectorAll("[data-add]")) if (el instanceof HTMLElement) el.hidden = q !== "" && !(el.getAttribute("data-add") ?? "").toLowerCase().includes(q); return; } if (node.hasAttribute("data-name")) state.name = node.value; if (node.hasAttribute("data-room")) roomLine(node.value); if (node.hasAttribute("data-unit")) unitLine(node.value); if (node.hasAttribute("data-knob")) { const key = node.getAttribute("data-knob") ?? ""; go(fxOpen() ? `e:set:${key}:${node.value}` : key === "unit_hp" || key === "unit_atk" ? `u:stat:${key}:${node.value}` : `a:set:${key}:${node.value}`); } if (node.hasAttribute("data-talk")) { const max = Number(node.getAttribute("data-max")), next = stageLine(node.value, max); if (node.value !== next) node.value = next; } });
 document.addEventListener("change", (ev) => { const node = ev.target; if (node instanceof HTMLInputElement && node.hasAttribute("data-fxname")) { go(`e:name:${node.value}`); return; } if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-art")) return; const file = node.files?.[0]; node.value = ""; if (file === undefined) return; gate = gate.then(async () => { if (store === null || state.current === null || state.stageId === null || state.screen !== "stage" || state.readOnly) return; if (!await saveStage()) { setArtNote(state.banner ?? "Couldn't save."); paint(); return; } let raw: Uint8Array; try { raw = await uploadBytes(file); } catch (e) { setArtNote(`Couldn't add ${file.name}: ${e instanceof Error ? e.message : "read failed"}`); paint(); return; } const got = await addPicture(store, state.current, state.files, state.rev, state.stageId, nowIso(), file.name, raw); if (!got.ok) { setArtNote(got.line); paint(); return; } state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); paint(); }).catch(fail); });
 // M1-1h: a viewport change (rotation, browser chrome) re-clamps the live stage camera to the new view at once.
diff --git a/tools/maker/html.ts b/tools/maker/html.ts
new file mode 100644
index 0000000..72baaf2
--- /dev/null
+++ b/tools/maker/html.ts
@@ -0,0 +1,7 @@
+const AMP = String.fromCharCode(38);
+const ENT: Readonly<Record<string, string>> = { [AMP]: `${AMP}amp;`, "<": `${AMP}lt;`, ">": `${AMP}gt;`, '"': `${AMP}quot;`, "'": `${AMP}#39;` };
+/** Escape text for safe HTML interpolation in Maker templates. */
+export const esc = (text: string): string => [...text].map((ch) => {
+  const hit = ENT[ch];
+  return hit === undefined ? ch : hit;
+}).join("");
diff --git a/tools/maker/levels.ts b/tools/maker/levels.ts
index 68d028e..6c70325 100644
--- a/tools/maker/levels.ts
+++ b/tools/maker/levels.ts
@@ -6,12 +6,11 @@ import { BUNDLED } from "./catalogue.ts";
 import { parseProject } from "./project-files.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { icon, thumb } from "./icons.ts";
+import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly dirty: boolean };
 export type LevelsHit = Host & { readonly banner: string | null; readonly toast?: string | null };
 export type LevelsIo = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes: () => Uint8Array };
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 let open = false, skel: Obj | null = null, stack: DocText[] = [];
 export function rememberLevels(doc: unknown): void { if (!isObj(doc)) throw new Error("Can't open: templates"); skel = doc; }
diff --git a/tools/maker/radial.ts b/tools/maker/radial.ts
index 8d32e86..06b68fc 100644
--- a/tools/maker/radial.ts
+++ b/tools/maker/radial.ts
@@ -1,14 +1,6 @@
 import { radialPages as pageRing, type Wedge } from "./registry.ts";
 import { toyIcon, type ToyIconName, type ToyTone } from "./toy-icons.ts";
-const amp = String.fromCharCode(38);
-const ENT: Readonly<Record<string, string>> = {
-  [amp]: amp + "amp;",
-  "<": amp + "lt;",
-  ">": amp + "gt;",
-  [String.fromCharCode(34)]: amp + "quot;",
-  "'": amp + "#39;",
-};
-const esc = (t: string): string => [...t].map((ch) => ENT[ch] ?? ch).join("");
+import { esc } from "./html.ts";
 export type RadialKind = "unit" | "object" | "tile";
 export type RadialAction = { readonly id: string; readonly label: string };
 const NO_PAGE: readonly Wedge[] = [];
diff --git a/tools/maker/rail.ts b/tools/maker/rail.ts
index 5936cdb..515843e 100644
--- a/tools/maker/rail.ts
+++ b/tools/maker/rail.ts
@@ -2,16 +2,11 @@ import { icon, type IconName } from "./icons.ts";
 import { slotItems, type ShellCtx } from "./registry.ts";
 import { studioShell } from "./studio.ts";
 import { lightingOf, LIGHTING_VALUES, type LightingName } from "../../src/project/load/index.ts";
+import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 /** M1-1i: the collapsible right-edge side rail ("lenses") drawn from the registry's rail rows, the Lighting lens and Project Settings with the Theme choice. */
 export type RailHost = { readonly files: Obj; readonly stage: Obj; readonly readOnly: boolean; readonly painting: boolean; readonly gridOn: boolean; readonly simple: boolean };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
-const amp = String.fromCharCode(38);
-const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
-const esc = (t: string): string => [...t].map((ch) => {
-  const hit = ENT[ch];
-  return hit === undefined ? ch : hit;
-}).join("");
 const NO_CAPS: readonly string[] = [], DAY = "day", LIGHT: Theme = "light", NO_LENS = "Lens", NO_VALUE = "";
 const LIT_CAPS: readonly string[] = ["lighting"];
 let open = false, lens = "";
@@ -59,11 +54,15 @@ export function railHtml(host: RailHost): string {
   if (!open) {
     return '<div class="rail shut">' + tab + "</div>";
   }
-  const items = slotItems("rail", ctx).map((item) => {
+  const lit = "Lighting / " + nameOf(lightingOf(manifestOf(host.files), host.stage));
+  const labelOf = (item: { readonly id: string; readonly label: string }): string => item.id === "rail:lighting" ? lit : item.label;
+  const rows = slotItems("rail", ctx);
+  const items = rows.map((item) => {
     const glyph = GLYPH[item.id], act = item.id === "rail:rules" ? "s:rail:rules" : "s:rail:lens:" + item.id.slice(5);
-    return '<button type="button" class="rail-btn" data-act="' + act + '" data-rail="' + item.id + '" aria-label="' + esc(item.label) + '" ' + pressed(lens === item.id) + ">" + (glyph === undefined ? "" : icon(glyph)) + "</button>";
+    return '<button type="button" class="rail-btn" data-act="' + act + '" data-rail="' + item.id + '" aria-label="' + esc(labelOf(item)) + '" ' + pressed(lens === item.id) + ">" + (glyph === undefined ? "" : icon(glyph)) + "</button>";
   });
-  const body = lensBody(host), panel = body === "" ? "" : '<div class="rail-panel" data-lens="' + lens + '" role="group"><h2>' + esc(slotItems("rail", ctx).find((item) => item.id === lens)?.label ?? NO_LENS) + "</h2>" + body + "</div>";
+  const cur = rows.find((item) => item.id === lens);
+  const body = lensBody(host), panel = body === "" ? "" : '<div class="rail-panel" data-lens="' + lens + '" role="group"><h2>' + esc(cur === undefined ? NO_LENS : labelOf(cur)) + "</h2>" + body + "</div>";
   return panel + '<div class="rail">' + tab + items.join("") + "</div>";
 }
 /** Rail actions that only change the rail. Returns true when the action was one of them. */
diff --git a/tools/maker/rooms.ts b/tools/maker/rooms.ts
index cf91071..b358c7c 100644
--- a/tools/maker/rooms.ts
+++ b/tools/maker/rooms.ts
@@ -6,14 +6,13 @@ import { retile } from "../../src/editor/stage/retile.ts";
 import { parseProject } from "./project-files.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { icon, thumb } from "./icons.ts";
+import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 type Snap = { readonly files: DocText; readonly hidden: readonly string[] };
 type Sess = { project: string; mode: "add" | "menu" | "rename" | "resize" | "ask" | "note" | null; which: "stage" | "map"; target: string; cols: number; rows: number; name: string; lines: string[]; hidden: string[]; stack: Snap[] };
 export type RoomHit = { readonly files: DocText; readonly rev: number; readonly banner: string | null; readonly dirty: boolean; readonly stageId: string | null; readonly toast?: string | null; readonly then?: readonly string[] };
 export type RoomIo = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes: () => Uint8Array; readonly empty: DocText };
 type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly dirty: boolean };
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const blank = (project: string): Sess => ({ project, mode: null, which: "stage", target: "", cols: 1, rows: 1, name: "", lines: [], hidden: [], stack: [] });
diff --git a/tools/maker/rules-panel.ts b/tools/maker/rules-panel.ts
index f06430e..3367557 100644
--- a/tools/maker/rules-panel.ts
+++ b/tools/maker/rules-panel.ts
@@ -9,12 +9,11 @@ import { BUNDLED } from "./catalogue.ts";
 import { parseProject } from "./project-files.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { knobWidget } from "./widgets.ts";
+import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly dirty: boolean };
 export type RulesHit = Host & { readonly banner: string | null; readonly toast?: string | null };
 export type RulesIo = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes: () => Uint8Array };
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 let open = false, skel: Obj | null = null, stack: DocText[] = [];
diff --git a/tools/maker/stage-sheets.ts b/tools/maker/stage-sheets.ts
index 00607a1..1f2318d 100644
--- a/tools/maker/stage-sheets.ts
+++ b/tools/maker/stage-sheets.ts
@@ -1,7 +1,6 @@
 import { icon } from "./icons.ts";
 import { toyBadge, type ToyIconName, type ToyTone } from "./toy-icons.ts";
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
+import { esc } from "./html.ts";
 const PLACE_ART: Readonly<Record<string, { readonly icon: ToyIconName; readonly tone: ToyTone }>> = { spawn: { icon: "spawn", tone: "ok" }, npc: { icon: "unit", tone: "events" }, enemy: { icon: "enemy", tone: "erase" } };
 export const placeButtons = (rows: readonly { readonly id: string; readonly label: string }[]): string => rows.map((row) => {
   const art = PLACE_ART[row.id];
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 0e82da2..0dac079 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -34,6 +34,7 @@ import { addObject, addRecipeObject, moveObject, nudgeObject, objectFits, placed
 import { RECIPE_CHIP_PREFIX, recipeDocsOf, recipeRefOfChip } from "../../src/editor/stage/recipe-art.ts";
 import { nudgeTile, objectDirectional, objectDrawnFacing, readObjectFacing, type ObjFacing, type TileSize } from "../../src/project/read/placed.ts";
 import { footprintFor } from "./pack-footprints.ts";
+import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 type Cell = { readonly c: number; readonly r: number };
 type Mark = { readonly c: number; readonly r: number; readonly letter: string; readonly pill: string; readonly name: string; readonly list: PlaceList; readonly index: number; readonly id: string; readonly n: number };
@@ -44,8 +45,6 @@ export type Io = { readonly store: MakerStore; readonly id: string; readonly now
 export type Saved = { readonly ok: true; readonly files: DocText; readonly rev: number; readonly dirty: boolean } | { readonly ok: false; readonly error: "writeFailed" | "staleRev" | "readOnly"; readonly message: string; readonly files: DocText; readonly rev: number; readonly dirty: true };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; redo: Edit[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Selection | Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null; art: string | null; ghost: Cell | null; obj: number | null; objMoving: number | null; walls: boolean; movePick: boolean; radial: Radial | null };
 const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], redo: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null, art: null, ghost: null, obj: null, objMoving: null, walls: false, movePick: false, radial: null });
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
@@ -181,7 +180,8 @@ function linkable(got: Got, placed: readonly Mark[], cell: Cell): boolean {
 const PLACE_BLOCKS = false;
 /** Law 12: one nudge-pad tap moves one art px (F4b2 card item 4). */
 const NUDGE: Readonly<Record<string, readonly [number, number]>> = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
-const CANT = "Can't stand here";
+const CANT = "Can't stand here", CANT_BLOCK_UNIT = "Can't block here — a unit is standing on this spot.", CANT_BLOCK_BUSY = "Can't block here — part of it sits on a blocked or occupied tile.";
+const blockReason = (row: Placed, placed: readonly Mark[]): string => row.cells.some((at) => placed.some((item) => same(item, at))) ? CANT_BLOCK_UNIT : CANT_BLOCK_BUSY;
 /** Law 12 (QA F4a item 18): More's Resize row shows no size when the map has none. */
 const OBJECT_LABEL = "Object", SLUG_RE = /^[a-z0-9]+(?:[-_][a-z0-9]+)+$/, SIZE_RE = /(?:[-_])(?:16|24|32|48|64)$/i;
 /** M1-1m: humanize slug object names (e.g. house-red-32 -> House Red) while leaving readable labels intact. */
@@ -204,14 +204,15 @@ function objectArt(got: Got): Chip[] {
       worn.add(doc["sprite"]);
     }
   }
-  const assets = Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && (meta["clips"] === undefined || objectDirectional(meta["clips"])) && !worn.has(id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id, tone: "mine", pic: artPicture(got.parsed, got.map, id) }] : []));
-  const recipes = recipeDocsOf(got.parsed).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "mine", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
-  const extra = starterObjects(got.parsed).map((o) => ({ id: o.id, label: o.label, tone: "fantasy", pic: artPicture(got.parsed, got.map, o.id) }));
-  const more = recipeDocsStarter(starterFiles(got.parsed)).filter((r) => !recipes.some((c) => c.id === `${RECIPE_CHIP_PREFIX}${r.ref}`)).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "fantasy", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
+  const assets = Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && (meta["clips"] === undefined || objectDirectional(meta["clips"])) && !worn.has(id) ? [{ id, label: friendlyName(typeof meta["name"] === "string" ? meta["name"] : id), tone: "mine", pic: artPicture(got.parsed, got.map, id) }] : []));
+  const recipes = recipeDocsOf(got.parsed).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: friendlyName(r.name), tone: "mine", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
+  const extra = starterObjects(got.parsed).map((o) => ({ id: o.id, label: friendlyName(o.label), tone: "fantasy", pic: artPicture(got.parsed, got.map, o.id) }));
+  const more = recipeDocsStarter(starterFiles(got.parsed)).filter((r) => !recipes.some((c) => c.id === `${RECIPE_CHIP_PREFIX}${r.ref}`)).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: friendlyName(r.name), tone: "fantasy", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
   return [...assets, ...extra, ...recipes, ...more];
 }
 /** A blocking object may not stand on a closed tile, a unit or a link (the maker's own check; the grid rule is objectFits). */
-const busyAt = (got: Got, placed: readonly Mark[]) => (cell: Cell): boolean => closedType(got.slice, tileId(got.map, cell.c, cell.r)) || placed.some((item) => same(item, cell)) || linkOn(got.stage, cell.c, cell.r) !== null;
+const blockBusyAt = (got: Got, placed: readonly Mark[]) => (cell: Cell): boolean => placed.some((item) => same(item, cell)) || linkOn(got.stage, cell.c, cell.r) !== null;
+const busyAt = (got: Got, placed: readonly Mark[]) => (cell: Cell): boolean => closedType(got.slice, tileId(got.map, cell.c, cell.r)) || blockBusyAt(got, placed)(cell);
 const openRow = (got: Got): Placed | null => placedRows(got.map, tileOf(got)).find((row) => row.index === sess.obj) ?? null;
 function ghostOf(got: Got): { readonly at: Cell; readonly w: number; readonly h: number; readonly blocks: boolean; readonly skip: number | null } | null {
   const moving = sess.objMoving === null ? null : placedRows(got.map, tileOf(got)).find((row) => row.index === sess.objMoving) ?? null, fp = moving === null ? artFootprint(got, sess.art ?? NO_NAME) : moving.seat.footprint ?? ONE_CELL;
@@ -249,7 +250,7 @@ function eventTail(got: Got, names: readonly { readonly id: string; readonly nam
 function objectsHtml(got: Got, others: boolean): string {
   const row = sess.obj === null ? null : openRow(got), art = objectArt(got);
   if (row !== null) {
-    return placedSheet(objectTitle(got, row, art), row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"), faceRow(got, row));
+    return placedSheet(objectTitle(got, row, art), row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"), faceRow(got, row), sess.note ?? NO_NAME);
   }
   return objectsSheet(sess.aim, others, art, sess.art, "");
 }
@@ -668,10 +669,12 @@ async function radialDo(what: string, got: Got, placed: readonly Mark[], stageId
     return next === null ? kept(host) : commitMap(io, host, setFacing(got.map, row.index, next), got.map);
   }
   if (["object"].includes(rad.who) && row !== null && what === "blocks") {
-    if (!row.seat.blocks && !objectFits(got.map, row.seat.at, row.seat.footprint ?? ONE_CELL, true, row.index, busyAt(got, placed))) {
-      sess.note = CANT;
+    if (!row.seat.blocks && !objectFits(got.map, row.seat.at, row.seat.footprint ?? ONE_CELL, true, row.index, blockBusyAt(got, placed))) {
+      sess.radial = null;
+      sess.note = blockReason(row, placed);
       return kept(host);
     }
+    sess.note = null;
     return commitMap(io, host, setBlocks(got.map, row.index, !row.seat.blocks), got.map);
   }
   sess.radial = null;
@@ -897,10 +900,11 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     return f === "N" || f === "E" || f === "S" || f === "W" ? commitMap(io, host, setFacing(got.map, row.index, f), got.map) : kept(host);
   }
   if (act === "s:obj-blocks" && row !== null) {
-    if (!row.seat.blocks && !objectFits(got.map, row.seat.at, row.seat.footprint ?? ONE_CELL, true, row.index, busyAt(got, placed))) {
-      sess.note = CANT;
+    if (!row.seat.blocks && !objectFits(got.map, row.seat.at, row.seat.footprint ?? ONE_CELL, true, row.index, blockBusyAt(got, placed))) {
+      sess.note = blockReason(row, placed);
       return kept(host);
     }
+    sess.note = null;
     return commitMap(io, host, setBlocks(got.map, row.index, !row.seat.blocks), got.map);
   }
   if (act.startsWith("s:nudge:") && row !== null) {
diff --git a/tools/maker/studio.ts b/tools/maker/studio.ts
index 35ee526..53ad68f 100644
--- a/tools/maker/studio.ts
+++ b/tools/maker/studio.ts
@@ -1,10 +1,5 @@
 import { heldCamera, setCamera, type Cam } from "./camera.ts";
-const amp = String.fromCharCode(38);
-const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
-const esc = (t: string): string => [...t].map((ch) => {
-  const hit = ENT[ch];
-  return hit === undefined ? ch : hit;
-}).join("");
+import { esc } from "./html.ts";
 /** Shell-owned stage state a full-screen Studio Sheet must give back unchanged: selection, open sheet, tool and the Undo stack. Camera (x, y, zoom) joins this snapshot in M1-1b. */
 export type StageSnap = { sel: unknown; sheet: unknown; tool: unknown; stack: readonly unknown[]; redo?: unknown; cam?: Cam | undefined };
 let held: { readonly stage: string; readonly snap: StageSnap } | null = null;
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index 160bfc4..301b4cb 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -2,12 +2,7 @@ import { icon, type IconName } from "./icons.ts";
 import { toyBadge, type ToyIconName, type ToyTone } from "./toy-icons.ts";
 import { LINK_LABEL } from "./stage-sheets.ts";
 import { drawerHtml, type DrawerEntry } from "./drawer.ts";
-const amp = String.fromCharCode(38);
-const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
-const esc = (t: string): string => [...t].map((ch) => {
-  const hit = ENT[ch];
-  return hit === undefined ? ch : hit;
-}).join("");
+import { esc } from "./html.ts";
 export type Tool = "paint" | "objects" | "rules" | "more" | "erase" | "events";
 export type LinkKind = keyof typeof LINK_LABEL;
 export type Chip = { readonly id: string; readonly label: string; readonly tone: string; readonly pic: string };
@@ -76,9 +71,10 @@ export function ghostLine(fits: boolean, place: boolean): string {
 }
 const ARROWS: readonly (readonly [string, string, string])[] = [["l", "←", "Nudge left"], ["u", "↑", "Nudge up"], ["d", "↓", "Nudge down"], ["r", "→", "Nudge right"]];
 /** A placed object's precision sheet (M1-1m): Facing (if directional), Blocks the way, 4-arrow nudge pad, Done. Move and Remove live on the Object radial. */
-export function placedSheet(name: string, blocks: boolean, nudge: { readonly x: number; readonly y: number }, block: string, face = ""): string {
+export function placedSheet(name: string, blocks: boolean, nudge: { readonly x: number; readonly y: number }, block: string, face = "", note = ""): string {
   const pad = ARROWS.map(([dir, glyph, label]) => `<button type="button" class="btn icon" data-act="s:nudge:${dir}" aria-label="${label}">${glyph}</button>`).join("");
-  const body = `${face}${block}<p class="sub">Nudge ${nudge.x}, ${nudge.y} px</p><div class="pad">${pad}</div><button type="button" class="btn ghost" data-act="s:obj-done">Done</button>`;
+  const msg = note === "" ? "" : `<p class="sub" role="status">${esc(note)}</p>`;
+  const body = `${face}${block}${msg}<p class="sub">Nudge ${nudge.x}, ${nudge.y} px</p><div class="pad">${pad}</div><button type="button" class="btn ghost" data-act="s:obj-done">Done</button>`;
   return toolSheet("objects", `${esc(name)}${blocks ? " · Blocks the way" : ""}`, body);
 }
 const GROUP_MIN = 4;
diff --git a/tools/maker/units.ts b/tools/maker/units.ts
index 151f4bc..c64dde4 100644
--- a/tools/maker/units.ts
+++ b/tools/maker/units.ts
@@ -9,6 +9,7 @@ import { onTeam, setTeam } from "../../src/editor/unit/team.ts";
 import { parseProject } from "./project-files.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { knobWidget, seg, type KnobSpec } from "./widgets.ts";
+import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 type DocText = Readonly<Record<string, string>>;
 type Snap = { readonly files: DocText; readonly hidden: readonly string[] };
@@ -16,8 +17,6 @@ type Sess = { project: string; mode: "add" | "rename" | "role" | "menu" | "note"
 type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly dirty: boolean };
 export type UnitHit = { readonly files: DocText; readonly rev: number; readonly banner: string | null; readonly dirty: boolean; readonly toast?: string | null; readonly shown?: string; readonly play?: AbilityPlay };
 export type UnitIo = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes: () => Uint8Array };
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const blank = (project: string): Sess => ({ project, mode: null, unit: "", name: "", hint: "", lines: [], hidden: [], stack: [] });
diff --git a/tools/maker/widgets.ts b/tools/maker/widgets.ts
index 0ff4d09..3f3caf9 100644
--- a/tools/maker/widgets.ts
+++ b/tools/maker/widgets.ts
@@ -1,5 +1,4 @@
-const amp = String.fromCharCode(38);
-const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
+import { esc } from "./html.ts";
 export type KnobOpt = string | { readonly value: string; readonly label: string };
 export type KnobSpec = { readonly id: string; readonly label: string; readonly type: string; readonly min?: number | null; readonly max?: number | null; readonly step?: number | null; readonly max_len?: number | null; readonly options?: readonly KnobOpt[] | null; readonly builtin?: readonly string[] | null; readonly swatches?: Readonly<Record<string, readonly string[]>> };
 const PALETTE = ["--accent", "--ink", "--danger", "--ok", "--warn"] as const;
```
