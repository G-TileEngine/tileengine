# Step U-1b r1: Preview-on-stage Card & Read-only Art Tab

- **Step id:** `step-u-1b` (Phase 1b Maker Step `U-1b r1`, ChatA only)
- **Branch:** `step/u-1b-r1-chatA`
- **Hand-back:** `handback/step-u-1b/r1/HANDBACK.md`
- **Base:** `origin/main` `0976690f8cf490986fe2a7764d2bfc9b3363ce39` (`FLOOR 1609`)

## Goal

Implement Phase 1b Maker Step `U-1b` from `docs/maker/master-plan-2026-12-23.md` (§2.2 and 1b.2 `U-1b`): a Preview-on-stage card in the Unit sheet home, and a read-only `Art` tab beside `Abilities` (still the default) and `Stats`. Both handle `sprite: null` with a clean fallback token. Bump `tests/FLOOR` from `1609` to `1612`.

### 1. Preview-on-stage card (`tools/maker/units.ts`, `tools/maker/app.css`)

- In the Unit sheet home, between the identity header and the tabs, render a `Preview on stage` card (`data-stage-preview`) so it is visible when the sheet opens with `Abilities` active.
- The card shows the unit standing on a miniature floor swatch, beside the unit name, role (`On your team` or `Stage NPC`) and a short summary.
- The floor and the linked sprite reuse the existing Maker picture helpers `chipPicture` and `artPicture` from `tools/maker/map-pictures.ts`. Do not add a second sprite renderer.
- The sprite and floor use `image-rendering: pixelated`.
- When `sprite` is `null`, show the existing `thumb("units")` token on the floor swatch. No broken image, no `null` text, no crash.
- Colours come only from `tools/maker/tokens.css` variables.

### 2. Read-only `Art` tab (`tools/maker/units.ts`, `tools/maker/app.css`)

- Add `Art` (`data-act="u:tab:art"`) as the third tab. `Abilities` stays the default on `openUnit`. Tab switches stay before the read-only guard, so read-only users can open `Art`.
- All three tab buttons are `>= 44x44` CSS px, with `0` overlap and `0` horizontal overflow at `360x800` and `390x844`.
- The `Art` tab shows an enlarged pixelated preview on the floor swatch plus read-only metadata: sprite label, linked asset id, and frame size / sheet grid when the asset records them.
- When `sprite` is `null`, show the fallback token and the line `No custom sprite linked — using default token`.
- The `Art` panel has no buttons. Zero `"Coming soon"` placeholders and zero dead buttons. Sprite picking, Clear sprite, Import image and Sprite Studio stay out of this slice.

### 3. Keep `U-1a` and the standing UX rules

- Keep one non-nested `section.sheet.studio`, whole-card tap, `•••` with `Edit` above `Delete`, the bottom `Changed · Undo` toast with a solid hit-box and swipe-to-dismiss, and Stats inline `↺` reset through `MakerCommand` Undo/Redo.
- Keep scroll-position preservation on edit, reset and Undo for the open tab. The scroll key still includes `data-tab`, so switching tabs starts at the top.
- Update the `U-1a` assertion that forbade `data-act="u:tab:art"`, because this slice adds that tab. Keep the `"Coming soon"` ban.

## Out of scope / do not touch

- Deferred cleanly to `U-2a`: Abilities tab cards, bottom Add button, and picker restyle with Search on top.
- Deferred cleanly to `U-3`: Ability details, Reach pills, `7x7` grid, full-bleed effect preview, and static effect cards.
- Zero edits to `src/`, `tools/play-stage/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).
- Zero raw colours outside `tools/maker/tokens.css`, zero literal `⋯` or `▶` in `tools/maker/*.ts`, zero `kind ===` in `tools/maker/*.ts`, zero schema bumps, zero new dependencies.

## Decisions

- The Preview-on-stage card sits in the Unit sheet home above the tabs, not only under the Stats tab, so it is visible on open while `Abilities` is the default.
- Named defaults: `NO_SPRITE = ""` for a missing or null sprite, and `FLOOR_TYPE = "floor"` for the floor swatch passed to `chipPicture`.
- `.stage-swatch` is `display: inline-block` so its width and height apply and `overflow: hidden` clips the scaled floor and sprite.
- A linked sprite whose picture is not loaded falls back to the same default token, while the Art metadata still names the linked asset.
- Trial verification: `1612/1612` green (`FLOOR 1612`), `3/3` sequential `b2s` smokes PASS (`37 ok` each on ports `8941`, `8942`, `8943`), and live headless Chrome on `360x800@3`, `360x800@1` and `390x844@3` passed for the linked Knight and the `sprite: null` Crate.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `tests/FLOOR` | update | 1 | `9e8e0f451d44d01535e304511decfecffc543136` |
| `tests/editor/u1a-unit-sheet.test.ts` | update | 104 | `f2196dfded7d73c32f318055afa9128b12d067dd` |
| `tests/editor/u1b-unit-art-preview.test.ts` | new | 104 | `ff0eeb494712b41b3432215c2ff686f3d3c2319b` |
| `tools/maker/app.css` | update | 256 | `99bd4d1f695aa22ef33a6d9b00d74f67d57f0dbe` |
| `tools/maker/units.ts` | update | 357 | `12a2b9112db6a5600483cc2c5ad74e008555575d` |

**Done means:**
- `bash scripts/step-size.sh 0976690f8cf490986fe2a7764d2bfc9b3363ce39` <= `350` target, hard cap `400` (trial `211` changed lines, `+202 -9`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1612 pass / 0 fail`, `FLOOR 1612`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/editor/u1b-unit-art-preview.test.ts tests/editor/u1a-unit-sheet.test.ts` passes `7/7`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live mobile layout check (`360x800` & `390x844` DPR 3): Preview-on-stage card visible with `Abilities` default, all 3 tabs `>= 44x44`, `0` overlap, `0` horizontal overflow, Art tab read-only, `sprite: null` fallback clean, single non-nested `section.sheet.studio`, `0` console/page errors.
- `src/`, `tools/play-stage/`, `scripts/`, `package.json` and the 6 permanent pins show no diff.

## Base

- Build on main `0976690f8cf490986fe2a7764d2bfc9b3363ce39` (`FLOOR 1609`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-u-1b.md`. Never build on a later main that has other work.
- Branch `step/u-1b-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `09f0cd81` on `0976690f`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index bc53f50..9e8e0f4 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1609
+1612
diff --git a/tests/editor/u1a-unit-sheet.test.ts b/tests/editor/u1a-unit-sheet.test.ts
index 11822d6..f2196df 100644
--- a/tests/editor/u1a-unit-sheet.test.ts
+++ b/tests/editor/u1a-unit-sheet.test.ts
@@ -53,7 +53,8 @@ test("U-1a Unit sheet: Abilities default, Stats switches in readOnly, single she
   const abilHtml = unitPage(DEMO, false, null);
   assert.equal([...abilHtml.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
   assert.ok(abilHtml.includes('aria-selected="true" data-act="u:tab:abilities"'));
-  assert.equal(abilHtml.includes("Coming soon") || abilHtml.includes('data-act="u:tab:art"') || abilHtml.includes('class="stat-row"'), false);
+  assert.equal(abilHtml.includes("Coming soon") || abilHtml.includes('class="stat-row"'), false);
+  assert.ok(abilHtml.includes('data-act="u:tab:art"'));
   await unitClick("u:tab:stats", { files: DEMO, rev: 1, readOnly: true, dirty: false }, await seededIo());
   assert.equal(unitTab(), "stats");
   const statHtml = unitPage(DEMO, false, null);
diff --git a/tests/editor/u1b-unit-art-preview.test.ts b/tests/editor/u1b-unit-art-preview.test.ts
new file mode 100644
index 0000000..ff0eeb4
--- /dev/null
+++ b/tests/editor/u1b-unit-art-preview.test.ts
@@ -0,0 +1,104 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix } from "../../src/editor/project/home.ts";
+import { loadPictures } from "../../tools/maker/map-pictures.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { bindUnits, openUnit, unitClick, unitPage, unitTab } from "../../tools/maker/units.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const KNIGHT = "unit_01JDAN00000000000000000001";
+const CRATE = "unit_01JDAN00000000000000000006";
+
+function walk(dir: string, base = ""): Record<string, string> {
+  const out: Record<string, string> = {};
+  for (const name of readdirSync(dir)) {
+    const full = join(dir, name);
+    const next = base === "" ? name : `${base}/${name}`;
+    Object.assign(out, statSync(full).isDirectory() ? walk(full, next) : { [next]: readFileSync(full, "utf8") });
+  }
+  return out;
+}
+
+const DEMO = walk(join(root, "data/templates/demo.tileproj"));
+
+async function seededIo() {
+  const store = memoryStore();
+  const folder = prefix("proj_u1b");
+  for (const [rel, text] of Object.entries(DEMO)) {
+    await store.write(`${folder}${rel}`, text);
+  }
+  const assets = join(root, "data/templates/demo.tileproj/assets");
+  for (const name of readdirSync(assets)) {
+    await store.writeBytes(`${folder}assets/${name}`, new Uint8Array(readFileSync(join(assets, name))));
+  }
+  await loadPictures(store, folder, DEMO, () => "blob:u1b");
+  return { store, id: "proj_u1b", now: "2026-12-26T02:00:00Z", bytes: (): Uint8Array => new Uint8Array(16).fill(4) };
+}
+
+test("U-1b Preview-on-stage card: linked sprite and sprite null fallback, pixelated, no null text", async () => {
+  await seededIo();
+  bindUnits("u1b-preview");
+  openUnit(KNIGHT);
+  const linked = unitPage(DEMO, false, null);
+  assert.equal(unitTab(), "abilities");
+  assert.ok(linked.includes("data-stage-preview") && linked.includes("Preview on stage"));
+  assert.ok(linked.includes("stage-sprite") && linked.includes("background:url("));
+  assert.ok(linked.includes("stage-floor"));
+  assert.equal(linked.includes(">null<") || linked.includes("Coming soon"), false);
+  openUnit(CRATE);
+  const bare = unitPage(DEMO, false, null);
+  assert.ok(bare.includes("data-stage-preview") && bare.includes("unit-token"));
+  assert.equal(bare.includes("stage-sprite") || bare.includes(">null<") || bare.includes("<img"), false);
+  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
+  assert.ok(css.includes("image-rendering: pixelated") && css.includes(".stage-swatch"));
+});
+
+test("U-1b Art tab: third tab, Abilities stays default, linked metadata and sprite null fallback", async () => {
+  const io = await seededIo();
+  const host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
+  bindUnits("u1b-art");
+  openUnit(KNIGHT);
+  const home = unitPage(DEMO, false, null);
+  assert.ok(home.includes('data-act="u:tab:abilities"') && home.includes('data-act="u:tab:stats"') && home.includes('data-act="u:tab:art"'));
+  assert.ok(home.includes('aria-selected="true" data-act="u:tab:abilities"'));
+  assert.equal([...home.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
+  await unitClick("u:tab:art", { ...host, readOnly: true }, io);
+  assert.equal(unitTab(), "art");
+  const art = unitPage(DEMO, false, null);
+  assert.ok(art.includes('data-art-tab') && art.includes("Sprite: knight-32") && art.includes("Linked asset: asset_341db3a88e232227"));
+  assert.ok(art.includes("36×48 px") && art.includes("stage-sprite"));
+  assert.equal(art.includes("Coming soon") || art.includes("Clear sprite") || art.includes("Import image"), false);
+  openUnit(CRATE);
+  await unitClick("u:tab:art", host, io);
+  const fallback = unitPage(DEMO, false, null);
+  assert.ok(fallback.includes("No custom sprite linked — using default token") && fallback.includes("unit-token"));
+  assert.equal(fallback.includes("Coming soon") || fallback.includes(">null<") || fallback.includes("Linked asset:"), false);
+  const artButtons = fallback.slice(fallback.indexOf("data-art-tab"));
+  assert.equal(artButtons.includes("<button"), false);
+});
+
+test("U-1b keeps U-1a Stats reset, Changed · Undo, and scroll key across tabs", async () => {
+  const io = await seededIo();
+  bindUnits("u1b-keep");
+  openUnit(KNIGHT);
+  let host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
+  await unitClick("u:tab:stats", host, io);
+  const setHit = await unitClick("u:stat:unit_hp:18", host, io);
+  assert.equal(setHit.toast, "Changed · Undo");
+  host = { files: setHit.files, rev: setHit.rev, readOnly: false, dirty: setHit.dirty };
+  assert.ok(unitPage(host.files, false, null).includes('data-act="u:reset:unit_hp"'));
+  const resetHit = await unitClick("u:reset:unit_hp", host, io);
+  assert.equal(resetHit.toast, "Changed · Undo");
+  host = { files: resetHit.files, rev: resetHit.rev, readOnly: false, dirty: resetHit.dirty };
+  const undoHit = await unitClick("u:undo", host, io);
+  assert.ok(unitPage(undoHit.files, false, null).includes('data-act="u:reset:unit_hp"'));
+  await unitClick("u:tab:art", { files: undoHit.files, rev: undoHit.rev, readOnly: false, dirty: undoHit.dirty }, io);
+  assert.equal(unitTab(), "art");
+  assert.ok(unitPage(undoHit.files, false, null).includes("data-stage-preview"));
+  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
+  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
+  assert.ok(css.includes(".toast { pointer-events: auto;") && home.includes("restoreStudioScroll("));
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index d7af626..99bd4d1 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -232,3 +232,25 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .stat-val { font-weight: 700; font-size: 0.95rem; color: var(--ink); min-width: 24px; text-align: right; }
 .stat-reset { min-width: 44px; min-height: 44px; width: 44px; height: 44px; font-size: 1.15rem; }
 .toast { pointer-events: auto; box-shadow: var(--sheet-shadow); }
+
+/* U-1b: Preview-on-stage card and read-only Art tab. */
+.unit-tabs { grid-template-columns: repeat(3, minmax(0, 1fr)); }
+.stage-preview { display: flex; flex-direction: column; gap: 6px; }
+.stage-preview-kicker { margin: 0; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted); }
+.stage-preview-card, .art-card { display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: var(--radius); background: var(--surface); border: 1px solid var(--line); }
+.art-card { flex-direction: column; align-items: stretch; }
+.art-stage { display: flex; justify-content: center; }
+.stage-preview-copy { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
+.stage-role { font-weight: 700; color: var(--ink); }
+.stage-swatch { display: inline-block; position: relative; width: 88px; height: 88px; flex: none; overflow: hidden; border-radius: 12px; background: var(--surface-2); border: 2px solid var(--line); }
+.stage-swatch.big { width: 148px; height: 148px; align-self: center; }
+.stage-floor { position: absolute; inset: 0; display: grid; place-items: end center; }
+.stage-floor i.sw { width: 28px; height: 28px; border: 0; border-radius: 0; transform: scale(3.2); transform-origin: center bottom; image-rendering: pixelated; }
+.stage-swatch.big .stage-floor i.sw { transform: scale(5.2); }
+.stage-sprite, .unit-token { position: absolute; left: 50%; bottom: 8px; transform: translateX(-50%); display: grid; place-items: end center; image-rendering: pixelated; }
+.stage-sprite i.sw { border: 0; border-radius: 0; background-color: transparent; transform: scale(2); transform-origin: center bottom; image-rendering: pixelated; }
+.stage-swatch.big .stage-sprite i.sw { transform: scale(3.2); }
+.unit-token .thumb { width: 48px; height: 48px; image-rendering: pixelated; }
+.stage-swatch.big .unit-token .thumb { width: 72px; height: 72px; }
+.art-meta, .art-fallback { margin: 0; color: var(--ink); }
+.art-fallback { color: var(--muted); }
diff --git a/tools/maker/units.ts b/tools/maker/units.ts
index b5285ab..12a2b91 100644
--- a/tools/maker/units.ts
+++ b/tools/maker/units.ts
@@ -7,14 +7,15 @@ import { planSave } from "../../src/editor/project/save.ts";
 import { prefix, ulid } from "../../src/editor/project/home.ts";
 import { applyRole, deleteUnit, newUnit, renameUnit, resetStat, setStat, shown, unitNameError } from "../../src/editor/unit/units.ts";
 import { onTeam, setTeam } from "../../src/editor/unit/team.ts";
-import { parseProject } from "./project-files.ts";
+import { cachedProject, parseProject } from "./project-files.ts";
+import { artPicture, chipPicture } from "./map-pictures.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { seg, type KnobSpec } from "./widgets.ts";
 import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 type DocText = Readonly<Record<string, string>>;
 type Snap = { readonly files: DocText; readonly hidden: readonly string[] };
-export type UnitTab = "abilities" | "stats";
+export type UnitTab = "abilities" | "stats" | "art";
 type Sess = { project: string; mode: "add" | "rename" | "role" | "menu" | "note" | "edit" | null; tab: UnitTab; unit: string; name: string; hint: string; lines: string[]; hidden: string[]; stack: unknown[]; redo: Edit[] };
 type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly dirty: boolean };
 export type UnitHit = { readonly files: DocText; readonly rev: number; readonly banner: string | null; readonly dirty: boolean; readonly toast?: string | null; readonly shown?: string; readonly play?: AbilityPlay };
@@ -122,6 +123,70 @@ function statBlock(unit: Obj, knob: Obj, army: Obj | null, readOnly: boolean): s
   const range = `<input id="k-${id}" class="knob" type="range" min="${esc(min)}" max="${esc(max)}" step="${esc(step)}" value="${val}" data-knob="${id}" aria-label="${label}"${readOnly ? " disabled" : ""}>`;
   return `<div class="stat-row" data-stat-row="${id}"><div class="stat-head"><label class="stat-label" for="k-${id}">${label}</label><span class="stat-meta"><span class="stat-val" data-val="${id}">${val}</span>${reset}</span></div>${range}</div>`;
 }
+
+const NO_SPRITE = "";
+const FLOOR_TYPE = "floor";
+function firstMap(files: Record<string, unknown>): Obj | null {
+  for (const [path, doc] of Object.entries(files)) {
+    if (path.startsWith("maps/") && path.endsWith(".json") && isObj(doc)) {
+      return doc;
+    }
+  }
+  return null;
+}
+function linkedSprite(unit: Obj): string {
+  return typeof unit["sprite"] === "string" && unit["sprite"] !== "" ? unit["sprite"] : NO_SPRITE;
+}
+function stageArt(files: DocText, unit: Obj): { readonly pic: string; readonly floor: string; readonly id: string; readonly label: string; readonly frame: string } {
+  const id = linkedSprite(unit);
+  const parsed = cachedProject(files);
+  if (!parsed.ok) {
+    return { pic: "", floor: "", id, label: id, frame: "" };
+  }
+  const map = firstMap(parsed.files);
+  if (map === null) {
+    return { pic: "", floor: "", id, label: id, frame: "" };
+  }
+  const floor = chipPicture(parsed.files, map, FLOOR_TYPE);
+  if (id === NO_SPRITE) {
+    return { pic: "", floor, id, label: "", frame: "" };
+  }
+  const pic = artPicture(parsed.files, map, id);
+  const root = parsed.files["project.json"];
+  const project = isObj(root) && isObj(root["project"]) ? root["project"] : null;
+  const assets = project !== null && isObj(project["assets"]) ? project["assets"] : null;
+  const meta = assets !== null && isObj(assets[id]) ? assets[id] : null;
+  const label = meta !== null && typeof meta["name"] === "string" && meta["name"] !== "" ? meta["name"] : id;
+  const frameBox = meta !== null && isObj(meta["frame"]) ? meta["frame"] : null;
+  const grid = meta !== null && isObj(meta["grid"]) ? meta["grid"] : null;
+  const fw = frameBox !== null && typeof frameBox["w"] === "number" ? frameBox["w"] : null;
+  const fh = frameBox !== null && typeof frameBox["h"] === "number" ? frameBox["h"] : null;
+  const cols = grid !== null && typeof grid["columns"] === "number" ? grid["columns"] : null;
+  const rows = grid !== null && typeof grid["rows"] === "number" ? grid["rows"] : null;
+  const size = fw !== null && fh !== null ? `${String(fw)}×${String(fh)} px` : "";
+  const sheet = cols !== null && rows !== null ? `${String(cols)}×${String(rows)} frames` : "";
+  const frame = [size, sheet].filter((part) => part !== "").join(" · ");
+  return { pic, floor, id, label, frame };
+}
+function swatch(art: { readonly pic: string; readonly floor: string }, big: boolean): string {
+  const figure = art.pic === "" ? `<span class="unit-token">${thumb("units")}</span>` : `<span class="stage-sprite">${art.pic}</span>`;
+  const floor = art.floor === "" ? "" : `<span class="stage-floor">${art.floor}</span>`;
+  return `<span class="stage-swatch${big ? " big" : ""}" aria-hidden="true">${floor}${figure}</span>`;
+}
+function previewCard(files: DocText, unit: Obj, name: string, teamOn: boolean): string {
+  const art = stageArt(files, unit);
+  const role = teamOn ? "On your team" : "Stage NPC";
+  const summary = teamOn ? "Starts on your team's start tiles." : "Not on your team, so it starts as a stage NPC.";
+  return `<section class="stage-preview" data-stage-preview><p class="stage-preview-kicker">Preview on stage</p><div class="stage-preview-card">${swatch(art, false)}<div class="stage-preview-copy"><strong>${esc(name)}</strong><span class="stage-role">${esc(role)}</span><p class="sub">${esc(summary)}</p></div></div></section>`;
+}
+function artPanel(files: DocText, unit: Obj): string {
+  const art = stageArt(files, unit);
+  if (art.id === NO_SPRITE) {
+    return `<section class="art-card" data-art-tab><div class="art-stage">${swatch(art, true)}</div><p class="art-fallback">No custom sprite linked — using default token</p></section>`;
+  }
+  const frame = art.frame === "" ? "" : `<p class="art-meta">${esc(art.frame)}</p>`;
+  return `<section class="art-card" data-art-tab><div class="art-stage">${swatch(art, true)}</div><p class="art-meta">Sprite: ${esc(art.label)}</p><p class="art-meta">Linked asset: ${esc(art.id)}</p>${frame}</section>`;
+}
 export function unitTail(files: DocText, readOnly: boolean): string {
   const bag = bagOf(files); if (bag === null) return "";
   const cards = shown(bag, sess.hidden).map((row) => `<div data-act="u:open:${esc(row.id)}" class="card">${thumb("units")}<button type="button" class="grow card-hit" data-act="u:open:${esc(row.id)}"><span class="name">${esc(row.name)}</span></button>${readOnly ? "" : `<button type="button" class="btn icon" data-act="u:menu:${esc(row.id)}" aria-label="Menu ${esc(row.name)}">${icon("more")}</button>`}</div>`).join("");
@@ -162,9 +227,10 @@ export function unitPage(files: DocText, readOnly: boolean, banner: string | nul
   const note = banner === null ? "" : `<p class="banner bad" role="alert">${esc(banner)}</p>`;
   const rename = readOnly ? "" : `<button type="button" class="btn ghost unit-name-btn" data-act="u:rename">${icon("edit")}${esc(name)}</button>`;
   const head = rename === "" && roleBtn === "" ? "" : `<div class="unit-head">${rename}${roleBtn}</div>`;
-  const tabs = `<div class="unit-tabs" role="tablist" aria-label="Unit sections"><button type="button" class="unit-tab" role="tab" aria-selected="${sess.tab === "abilities" ? "true" : "false"}" data-act="u:tab:abilities">Abilities</button><button type="button" class="unit-tab" role="tab" aria-selected="${sess.tab === "stats" ? "true" : "false"}" data-act="u:tab:stats">Stats</button></div>`;
-  const panel = sess.tab === "abilities" ? abilities : `${stats}${team}`;
-  return studioShell("unit", "u:back", name, `<div class="body" data-unit="${esc(sess.unit)}" data-tab="${sess.tab}">${note}${head}${tabs}${panel}</div>`) + (sess.mode === "rename" ? sheet() : "") + roleSheet;
+  const tabs = `<div class="unit-tabs" role="tablist" aria-label="Unit sections"><button type="button" class="unit-tab" role="tab" aria-selected="${sess.tab === "abilities" ? "true" : "false"}" data-act="u:tab:abilities">Abilities</button><button type="button" class="unit-tab" role="tab" aria-selected="${sess.tab === "stats" ? "true" : "false"}" data-act="u:tab:stats">Stats</button><button type="button" class="unit-tab" role="tab" aria-selected="${sess.tab === "art" ? "true" : "false"}" data-act="u:tab:art">Art</button></div>`;
+  const panel = sess.tab === "abilities" ? abilities : sess.tab === "stats" ? `${stats}${team}` : artPanel(files, hit.doc);
+  const preview = previewCard(files, hit.doc, name, onTeam(bag, sess.unit));
+  return studioShell("unit", "u:back", name, `<div class="body" data-unit="${esc(sess.unit)}" data-tab="${sess.tab}">${note}${head}${preview}${tabs}${panel}</div>`) + (sess.mode === "rename" ? sheet() : "") + roleSheet;
 }
 async function applySnap(io: UnitIo, host: Host, snap: Snap, prevStack: unknown[], prevRedo: Edit[], toast: string | null): Promise<UnitHit> {
   const next: Record<string, string> = { ...host.files };
@@ -213,8 +279,8 @@ function clamp(knob: Obj, value: number): number {
 export async function unitClick(act: string, host: Host, io: UnitIo): Promise<UnitHit> {
   if (act === "u:close") { sess.mode = sess.mode === "rename" || sess.mode === "role" ? "edit" : null; sess.hint = ""; sess.lines = []; return kept(host); }
   if (act === "u:back") { sess.mode = null; sess.hint = ""; addShut(); return kept(host); }
-  if (act === "u:tab:abilities" || act === "u:tab:stats") {
-    sess.tab = act === "u:tab:stats" ? "stats" : "abilities";
+  if (act === "u:tab:abilities" || act === "u:tab:stats" || act === "u:tab:art") {
+    sess.tab = act === "u:tab:stats" ? "stats" : act === "u:tab:art" ? "art" : "abilities";
     return kept(host);
   }
   if (act === "u:undo") {
```
