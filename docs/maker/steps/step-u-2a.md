# Step U-2a r1 v2: Abilities Tab Cards, Bottom Add & Restyled Picker with Search on Top

- **Step id:** `step-u-2a` (Phase 1b Maker Step `U-2a r1 v2`, ChatA only)
- **Branch:** `step/u-2a-r1-chatA`
- **Hand-back:** `handback/step-u-2a/r1/HANDBACK.md`
- **Base:** `origin/main` `95d03c66e443390d3a77f998c93deb6a572a9102` (`FLOOR 1612`)

## Goal

Implement Phase 1b Maker Step `U-2a` from `docs/maker/master-plan-2026-12-23.md` (§2.2 and 1b.3 `U-2a`): restyled Abilities tab cards with concise summary and tags, a thumb-friendly bottom `Add ability` button, and a restyled single-sheet Ability Picker with live Search on top and a calm empty state. Bump `tests/FLOOR` from `1612` to `1616`.

### 1. Abilities tab cards & bottom Add button (`tools/maker/ability-panel.ts`, `tools/maker/app.css`)

- Keep `Abilities` as the default active tab on `openUnit`.
- Render each equipped ability as a clean mobile-first card (`article.card.ability-card`, colours from `tools/maker/tokens.css` variables only) showing its 5x5 mini reach diagram (`miniHtml`), plain name, catalogue summary, up to 3 concise knob tags, and touch-safe action controls (`Test` when placed on a stage, and `Remove` `>= 44x44` CSS px, `0` overlap/overflow at `360x800` and `390x844`).
- When a unit has no equipped abilities, show the calm empty state `No abilities yet. Add one below.`.
- Place the `Add ability` button (`addChrome(bag, unit, readOnly, false)`) at the **bottom** of the `Abilities` tab (`div.ability-foot`, `min-height: 48px`). Keep the exact `addChrome` button markup required by `f2b-my-games.test.ts`.
- Removing an ability (`a:drop:`) wires through `MakerCommand` Undo/Redo, shows the bottom `Changed · Undo` toast, and preserves scroll position.

### 2. Picker restyle with Search on top (`tools/maker/add-ability.ts`, `tools/maker/units.ts`, `tools/maker/home.ts`, `tools/maker/app.css`)

- Render the Ability Picker as a single non-nested `section.sheet.studio` (`data-studio="ability-picker"`) via `studioShell(..., "← Back")`. When `addOpen()` is true, `unitPage` returns `addSheet(bag, hit.doc, readOnly)` directly so only one `section.sheet.studio` exists in the DOM.
- Opening the picker (`g:open`) goes straight into the restyled card list (no intermediate 1-goal screen while `U-2b` 7 goal tiles are deferred; `g:bin:0` still works for existing tests).
- Place the live Search input (`data-picker-find`, `placeholder="Search abilities..."`, `aria-label="Search abilities..."`, `min-height: 44px`) at the **top** of the picker body.
- Typing in Search filters `[data-picker-card]` in real time (case-insensitive across id, name, and summary) without remounting `#app` (keeping focus and cursor smooth), and toggles `[data-picker-empty]` (`No abilities match your search.`) cleanly when nothing matches.
- **v2 M1:** `.card, .choice { display: flex; }` overrides the browser `[hidden] { display: none; }`, so a non-matching picker card stayed visible and tappable. `tools/maker/app.css` adds `.card[hidden], .ability-add[hidden], .picker-empty[hidden] { display: none; }` so a hidden picker card and the hidden empty-state line are not displayed. The focused test asserts that rule is present.
- Picking an ability (`g:add:`) adds it via `MakerCommand` Undo/Redo, closes the picker, returns to the Unit sheet `Abilities` tab, shows the bottom `Changed · Undo` toast, marks the newly added card with `data-just-added="true"` so it scrolls into view (`block: "nearest"`), and preserves scroll position across re-renders.

### 3. Scroll preservation & keeping `U-1a`/`U-1b` intact (`tools/maker/studio.ts`, `tools/maker/home.ts`)

- Extend `tools/maker/studio.ts` with a bounded scroll memory (`MAX_SCROLL_KEYS = 8`) so `captureStudioScroll` remembers each studio key and `restoreStudioScroll` restores the Unit sheet's `Abilities` scroll position when returning from `ability-picker`.
- Keep all `U-1a` and `U-1b` features intact: Units list whole-card tap + `•••` (`Edit` above `Delete`), Preview-on-stage card, `Abilities`/`Stats`/`Art` tabs, `sprite: null` fallback, Stats inline `↺`, and bottom `Changed · Undo` toast with swipe-to-dismiss.

## Out of scope / do not touch

- Deferred cleanly: `U-2b` (7 goal tiles, deferred until more than 2 abilities are wired).
- Deferred cleanly to `U-3`: Ability details editor, Reach pills + `7x7` grid, full-bleed effect preview, static effect cards.
- Zero `"Coming soon"` placeholders or dead buttons.
- Zero edits to `src/`, `tools/play-stage/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).
- Zero raw colours outside `tools/maker/tokens.css`, zero literal `⋯` or `▶` in `tools/maker/*.ts`, zero `kind ===` in `tools/maker/*.ts`, zero schema bumps, zero new dependencies.

## Decisions

- `studioShell` takes an optional 5th parameter `backLabel = "← Back to Stage"` so the Ability Picker header shows `← Back` while every existing studio sheet caller stays unchanged.
- Named constants: `MAX_SCROLL_KEYS = 8` (Law 13 bounded scroll memory in `studio.ts`), `MAX_CARD_TAGS = 3` (concise ability card pill cap in `ability-panel.ts`), and existing `NO_KEY` (Law 12 named fallback in `home.ts`).
- `data-picker-find` hooks into the clean `input` listener in `tools/maker/home.ts`, leaving legacy handlers untouched and keeping the slice diff compact.
- `g:add:` returns `{ bag, slice, toast: "Changed · Undo", added: setupId }` and returns to the Unit sheet `Abilities` tab (calling `abilityShut()` and `abilityMarkAdded(hit.added)`), while `g:have:` still returns `{ opened: sid }` to open an already-equipped ability.
- v2 keeps `FLOOR` at `1616` by adding the `[hidden]` CSS assertion to the existing picker test, not a new test.
- Trial verification (v2): `1616/1616` green (`FLOOR 1616`), `3/3` sequential `b2s` smokes PASS (`37 ok` each on ports `8941`, `8942`, `8943`), and live headless Chrome on `360x800@3`, `360x800@1`, and `390x844@3` confirmed M1: query `zzzzzz` leaves every `[data-picker-card]` at `display: none` with no bounding box and shows only `No abilities match your search.`; query `LiNe` hides Basic Attack and shows only Line Shot, with the empty state `display: none`. `0` overlap/overflow, all visible controls `>= 44x44`, add/undo and Art tab intact, `0` console/page errors.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `tests/FLOOR` | update | 1 | `eff9e161f00715d3eca588184ebb26b2d5dcc19a` |
| `tests/editor/u2a-abilities-picker.test.ts` | new | 113 | `6e9ab1b45efbbbf1dc2cd5c280b3468c54c698e6` |
| `tools/maker/ability-panel.ts` | update | 143 | `0e42135fc42a10bcad97a7d9c8a4c64dccf495af` |
| `tools/maker/add-ability.ts` | update | 94 | `971881da625712f3e8d78e66b1355435011b2b7c` |
| `tools/maker/app.css` | update | 278 | `6e7ef95b45d1d26038b23587d5d641f15b39d6e3` |
| `tools/maker/home.ts` | update | 826 | `9a3fb9afeb46d91ccaaff39a95f0e4462681be8d` |
| `tools/maker/studio.ts` | update | 108 | `1ca7ecc83d31cb6735e886ff95c7d160a6526d42` |
| `tools/maker/units.ts` | update | 371 | `7773e6738d70ab3d31417eaa24337975646dcdc1` |

**Done means:**
- `bash scripts/step-size.sh 95d03c66e443390d3a77f998c93deb6a572a9102` <= `350` target, hard cap `400` (trial `326` changed lines, `+288 -38`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1616 pass / 0 fail`, `FLOOR 1616`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/editor/u2a-abilities-picker.test.ts tests/editor/u1b-unit-art-preview.test.ts tests/editor/u1a-unit-sheet.test.ts tests/tools/f5-abilities-effects.test.ts tests/tools/f2b-my-games.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live mobile layout check (`360x800` & `390x844` DPR 3): Abilities tab cards + bottom Add button, single non-nested `section.sheet.studio` Ability Picker with Search on top, live filtering that actually hides non-matching cards (`display: none`, no bounding box) & calm empty state, pick/add & remove via `MakerCommand` Undo/Redo + bottom `Changed · Undo` toast, scroll preservation, all visible buttons `>= 44x44`, `0` overlap/overflow, `0` console/page errors.
- `src/`, `tools/play-stage/`, `scripts/`, `package.json` and the 6 permanent pins show no diff.

## Base

- Build on main `95d03c66e443390d3a77f998c93deb6a572a9102` (`FLOOR 1612`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-u-2a.md`. Never build on a later main that has other work.
- Branch `step/u-2a-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `d416e4c9` on `95d03c66`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 9e8e0f4..eff9e16 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1612
+1616
diff --git a/tests/editor/u2a-abilities-picker.test.ts b/tests/editor/u2a-abilities-picker.test.ts
new file mode 100644
index 0000000..6e9ab1b
--- /dev/null
+++ b/tests/editor/u2a-abilities-picker.test.ts
@@ -0,0 +1,113 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix } from "../../src/editor/project/home.ts";
+import { addFind, addOpen, addShut, rememberAbility } from "../../tools/maker/add-ability.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { captureStudioScroll, resetStudioScroll, restoreStudioScroll, type ScrollNode } from "../../tools/maker/studio.ts";
+import { bindUnits, openUnit, unitClick, unitPage, unitTab } from "../../tools/maker/units.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const KNIGHT = "unit_01JDAN00000000000000000001";
+const ARCHER = "unit_01JDAN00000000000000000002";
+const CRATE = "unit_01JDAN00000000000000000006";
+const SETUP_SKEL = JSON.parse(readFileSync(join(root, "data/templates/setup.ability.json"), "utf8")) as unknown;
+function walk(dir: string, base = ""): Record<string, string> {
+  const out: Record<string, string> = {};
+  for (const name of readdirSync(dir)) {
+    const full = join(dir, name);
+    const next = base === "" ? name : `${base}/${name}`;
+    Object.assign(out, statSync(full).isDirectory() ? walk(full, next) : { [next]: readFileSync(full, "utf8") });
+  }
+  return out;
+}
+const DEMO = walk(join(root, "data/templates/demo.tileproj"));
+async function seededIo() {
+  const store = memoryStore();
+  const folder = prefix("proj_u2a");
+  for (const [rel, text] of Object.entries(DEMO)) {
+    await store.write(`${folder}${rel}`, text);
+  }
+  return { store, id: "proj_u2a", now: "2026-12-26T07:30:00Z", bytes: (): Uint8Array => new Uint8Array(16).fill(7) };
+}
+test("U-2a Abilities tab: restyled cards with summary/tags, bottom Add button, calm empty state", () => {
+  bindUnits("u2a-cards");
+  openUnit(ARCHER);
+  const html = unitPage(DEMO, false, null);
+  assert.equal(unitTab(), "abilities");
+  assert.ok(html.includes('class="card ability-card"') && html.includes('class="ability-tags"') && html.includes('class="reach-grid mini"'));
+  assert.ok(html.includes("Basic Attack") && html.includes("Line Shot") && !html.includes("Coming soon"));
+  assert.ok(html.indexOf('data-act="g:open"') > html.lastIndexOf('class="card ability-card"'));
+  openUnit(CRATE);
+  const empty = unitPage(DEMO, false, null);
+  assert.ok(empty.includes("No abilities yet. Add one below.") && empty.includes('data-act="g:open"'));
+});
+test("U-2a Ability Picker: single non-nested studio sheet, Search on top, live filter & empty state", async () => {
+  const io = await seededIo();
+  const host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
+  bindUnits("u2a-picker");
+  openUnit(KNIGHT);
+  await unitClick("g:open", host, io);
+  assert.equal(addOpen(), true);
+  const openHtml = unitPage(DEMO, false, null);
+  assert.equal([...openHtml.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
+  assert.ok(openHtml.includes('data-studio="ability-picker"') && openHtml.includes('data-picker-empty hidden>No abilities match your search.'));
+  assert.ok(openHtml.indexOf('placeholder="Search abilities..."') < openHtml.indexOf("data-picker-card="));
+  addFind("LINE");
+  const filtered = unitPage(DEMO, false, null);
+  assert.ok(filtered.includes('data-act="g:add:basic-attack"') && filtered.includes('hidden>') && filtered.includes('data-picker-empty hidden>'));
+  addFind("zzznope");
+  assert.ok(unitPage(DEMO, false, null).includes('data-picker-empty>No abilities match your search.'));
+  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
+  assert.ok(css.includes(".card[hidden], .ability-add[hidden], .picker-empty[hidden] { display: none; }"));
+  await unitClick("g:close", host, io);
+  assert.equal(addOpen(), false);
+  assert.ok(unitPage(DEMO, false, null).includes('data-studio="unit"'));
+});
+test("U-2a Pick/Add & Remove wire through MakerCommand Undo/Redo + Changed · Undo toast", async () => {
+  rememberAbility(SETUP_SKEL);
+  const io = await seededIo();
+  bindUnits("u2a-add");
+  openUnit(KNIGHT);
+  let host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
+  await unitClick("g:open", host, io);
+  const addHit = await unitClick("g:add:line-shot", host, io);
+  assert.equal(addHit.toast, "Changed · Undo");
+  assert.equal(addOpen(), false);
+  host = { files: addHit.files, rev: addHit.rev, readOnly: false, dirty: addHit.dirty };
+  const afterAdd = unitPage(host.files, false, null);
+  assert.ok(afterAdd.includes("data-abilities-tab") && afterAdd.includes("Line Shot") && afterAdd.includes('data-just-added="true"'));
+  const undoHit = await unitClick("u:undo", host, io);
+  assert.equal(unitPage(undoHit.files, false, null).includes("Line Shot"), false);
+  const redoHit = await unitClick("u:redo", { files: undoHit.files, rev: undoHit.rev, readOnly: false, dirty: undoHit.dirty }, io);
+  const redone = unitPage(redoHit.files, false, null);
+  assert.equal(redoHit.toast, "Changed · Undo");
+  const dropMatch = /data-act="(a:drop:[^"]+)"[^>]*aria-label="Remove Line Shot/.exec(redone);
+  assert.ok(dropMatch !== null && dropMatch[1] !== undefined);
+  const dropHit = await unitClick(dropMatch[1], { files: redoHit.files, rev: redoHit.rev, readOnly: false, dirty: redoHit.dirty }, io);
+  assert.equal(dropHit.toast, "Changed · Undo");
+  assert.equal(unitPage(dropHit.files, false, null).includes("Line Shot"), false);
+  const undropHit = await unitClick("u:undo", { files: dropHit.files, rev: dropHit.rev, readOnly: false, dirty: dropHit.dirty }, io);
+  assert.ok(unitPage(undropHit.files, false, null).includes("Line Shot"));
+  addShut();
+});
+test("U-2a Scroll preservation across Ability Picker round-trip & U-1a/U-1b tabs intact", async () => {
+  resetStudioScroll();
+  const makeRoot = (kind: string, unit: string, tab: string, bodyTop: number): { root: ScrollNode; body: ScrollNode } => {
+    const inner: ScrollNode = { scrollTop: 0, getAttribute: (n) => (n === "data-unit" ? unit : n === "data-tab" ? tab : null) };
+    const body: ScrollNode = { scrollTop: bodyTop };
+    const sheet: ScrollNode = { scrollTop: 0, getAttribute: (n) => (n === "data-studio" ? kind : null), querySelector: (s) => (s === ".studio-body" ? body : s === ".studio-body > .body" ? inner : null) };
+    return { root: { scrollTop: 0, querySelector: (s) => (s === "section.sheet.studio" ? sheet : null) }, body };
+  };
+  const snap1 = captureStudioScroll(makeRoot("unit", KNIGHT, "abilities", 180).root);
+  const snap2 = captureStudioScroll(makeRoot("ability-picker", "", "", 0).root);
+  assert.ok(snap1 !== null && snap2 !== null);
+  const returned = makeRoot("unit", KNIGHT, "abilities", 0);
+  assert.equal(restoreStudioScroll(returned.root, snap2), true);
+  assert.equal(returned.body.scrollTop, 180);
+  bindUnits("u2a-keep");
+  openUnit(KNIGHT);
+  await unitClick("u:tab:art", { files: DEMO, rev: 1, readOnly: false, dirty: false }, await seededIo());
+  assert.ok(unitPage(DEMO, false, null).includes("data-art-tab") && unitPage(DEMO, false, null).includes("data-stage-preview"));
+});
diff --git a/tools/maker/ability-panel.ts b/tools/maker/ability-panel.ts
index 7fcb099..0e42135 100644
--- a/tools/maker/ability-panel.ts
+++ b/tools/maker/ability-panel.ts
@@ -4,7 +4,7 @@ import { builtinRows, isBuiltin, withFx } from "../../src/editor/effect/builtins
 import { BUNDLED } from "./catalogue.ts";
 import { WIRED } from "../../src/rules/behaviours/wired.ts";
 import { addChrome } from "./add-ability.ts";
-import { diagramHtml, diagramOf } from "./unit-diagram.ts";
+import { diagramHtml, diagramOf, miniHtml } from "./unit-diagram.ts";
 import { knobWidget, type KnobSpec } from "./widgets.ts";
 import { icon } from "./icons.ts";
 import { previewBox, previewValues } from "./fx-preview.ts";
@@ -12,9 +12,18 @@ import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
+const MAX_CARD_TAGS = 3;
 let openId = "";
-export function abilityShut(): void { openId = ""; }
-export function abilityOpen(id: string): void { openId = id; }
+let addedId = "";
+export function abilityShut(): void {
+  openId = "";
+}
+export function abilityOpen(id: string): void {
+  openId = id;
+}
+export function abilityMarkAdded(id: string): void {
+  addedId = id;
+}
 export type AbilityPlay = { readonly unitId: string; readonly abilityId?: string; readonly aim?: "basic" | "spell"; readonly stageId: string };
 export type AbilityEdit = { readonly keep: true } | { readonly play: AbilityPlay } | { readonly bag: Record<string, Obj>; readonly toast: string };
 const specOf = (knob: PanelKnob): KnobSpec => ({ id: knob.id, label: knob.label, type: knob.type, ...(knob.min === undefined ? {} : { min: knob.min }), ...(knob.max === undefined ? {} : { max: knob.max }), ...(knob.step === undefined ? {} : { step: knob.step }), ...(knob.max_len === undefined ? {} : { max_len: knob.max_len }), ...(knob.options === undefined ? {} : { options: knob.options }), ...(knob.builtin === undefined ? {} : { builtin: knob.builtin }) });
@@ -51,16 +60,36 @@ export function abilityView(bag: Record<string, Obj>, unit: Obj, readOnly: boole
     const marks = diagramHtml(diagramOf(bag, id, open["behaviourId"], isObj(open["answers"]) ? open["answers"] : null));
     return `<h2>Abilities</h2><button type="button" class="btn ghost" data-act="a:shut">Back</button><h2>${esc(model.name)}</h2>${panelHtml(model)}${fxRow(bag, open["behaviourId"], isObj(open["answers"]) ? open["answers"] : {})}${marks}${rowsOf(bag, unit, slice, openId)}`;
   }
+  const summaryOf = (behaviourId: string): string => {
+    const found = list(slice["behaviours"]).find((row) => isObj(row) && row["id"] === behaviourId);
+    return isObj(found) && typeof found["summary"] === "string" ? found["summary"] : "";
+  };
+  const tagsOf = (model: PanelModel): string[] => model.sections.flatMap((sec) => sec.knobs).map((k) => {
+    const val = typeof k.value === "boolean" ? (k.value ? "On" : "Off") : String(k.value);
+    return val === "" ? "" : `${k.label}: ${val}`;
+  }).filter((t) => t !== "").slice(0, MAX_CARD_TAGS);
   const cards = ids.flatMap((sid) => {
-    const setup = bag[`setups/${sid}.json`]; if (!isObj(setup) || typeof setup["behaviourId"] !== "string") return [];
-    const model = panelOf(slice, WIRED, setup["behaviourId"], isObj(setup["answers"]) ? setup["answers"] : {});
+    const setup = bag[`setups/${sid}.json`];
+    if (!isObj(setup) || typeof setup["behaviourId"] !== "string") return [];
+    const answers = isObj(setup["answers"]) ? setup["answers"] : {};
+    const model = panelOf(slice, WIRED, setup["behaviourId"], answers);
     if (model.role !== "card") return [];
-    const test = placed === null ? "" : `<button type="button" class="btn ghost" data-act="a:test:${esc(sid)}">${icon("play")}Test</button>`;
-    const drop = readOnly ? "" : `<button type="button" class="btn danger" data-act="a:drop:${esc(sid)}" aria-label="Remove ${esc(model.name)}">×</button>`;
-    return [`<div class="card" data-role="card"><button type="button" class="grow card-hit" data-act="a:open:${esc(sid)}"><span class="name">${esc(model.name)}</span></button>${test}${drop}</div>`];
+    const mini = miniHtml(diagramOf(bag, id, setup["behaviourId"], answers));
+    const summary = summaryOf(setup["behaviourId"]);
+    const summaryHtml = summary === "" ? "" : `<span class="sub">${esc(summary)}</span>`;
+    const tags = tagsOf(model);
+    const tagsHtml = tags.length === 0 ? "" : `<span class="ability-tags">${tags.map((t) => `<span class="ability-tag">${esc(t)}</span>`).join("")}</span>`;
+    const test = placed === null ? "" : `<button type="button" class="btn ghost ability-act" data-act="a:test:${esc(sid)}">${icon("play")}Test</button>`;
+    const drop = readOnly ? "" : `<button type="button" class="btn danger ability-act ability-drop" data-act="a:drop:${esc(sid)}" aria-label="Remove ${esc(model.name)}">×</button>`;
+    const acts = test === "" && drop === "" ? "" : `<div class="ability-acts">${test}${drop}</div>`;
+    const mark = sid === addedId ? ' data-just-added="true"' : "";
+    return [`<article class="card ability-card" data-role="card" data-ability-id="${esc(sid)}"${mark}><button type="button" class="grow card-hit ability-hit" data-act="a:open:${esc(sid)}">${mini}<span class="ability-copy"><span class="name">${esc(model.name)}</span>${summaryHtml}${tagsHtml}</span></button>${acts}</article>`];
   }).join("");
-  const whole = placed === null ? `<p>Place this unit on a stage to test it.</p>` : `<button type="button" class="btn primary" data-act="a:test">${icon("play")}Test</button>`;
-  return `<h2>Abilities</h2>${cards}${addChrome(bag, unit, readOnly)}${whole}`;
+  const body = cards === "" ? `<p class="hint ability-empty">No abilities yet. Add one below.</p>` : `<div class="ability-cards">${cards}</div>`;
+  const whole = placed === null ? `<p class="hint">Place this unit on a stage to test it.</p>` : `<button type="button" class="btn primary" data-act="a:test">${icon("play")}Test</button>`;
+  const addBtn = addChrome(bag, unit, readOnly, false);
+  const foot = addBtn === "" ? "" : `<div class="ability-foot">${addBtn}</div>`;
+  return `<div class="ability-tab" data-abilities-tab><h2>Abilities</h2>${body}${whole}${foot}</div>`;
 }
 function clamp(knob: PanelKnob, value: number): number {
   const min = knob.min ?? value, max = knob.max ?? value, step = knob.step !== undefined && knob.step > 0 ? knob.step : 1;
diff --git a/tools/maker/add-ability.ts b/tools/maker/add-ability.ts
index f024ba0..971881d 100644
--- a/tools/maker/add-ability.ts
+++ b/tools/maker/add-ability.ts
@@ -3,6 +3,7 @@ import { builtinRows } from "../../src/editor/effect/builtins.ts";
 import { WIRED } from "../../src/rules/behaviours/wired.ts";
 import { BUNDLED } from "./catalogue.ts";
 import { diagramOf, miniHtml } from "./unit-diagram.ts";
+import { studioShell } from "./studio.ts";
 import { icon } from "./icons.ts";
 import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
@@ -10,8 +11,9 @@ const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !
 let skel: Obj | null = null, view: "off" | "goals" | "cards" | "offer" = "off", picked = 0, query = "";
 export function rememberAbility(doc: unknown): void { if (!isObj(doc)) throw new Error("Can't open: templates"); skel = doc; }
 export function addShut(): void { view = "off"; query = ""; }
+export function addOpen(): boolean { return view !== "off"; }
 export function addFind(text: string): void { query = text; }
-export type AddHit = { readonly keep: true } | { readonly opened: string } | { readonly bag: Record<string, Obj>; readonly slice: string; readonly toast: string; readonly open?: string };
+export type AddHit = { readonly keep: true } | { readonly opened: string } | { readonly bag: Record<string, Obj>; readonly slice: string; readonly toast: string; readonly added?: string };
 const binsOf = (bag: Obj, unit: Obj) => byGoal([...addable(BUNDLED, WIRED, unit, bag), ...heldEntries(BUNDLED, WIRED, unit, bag)]);
 function answersOf(bag: Obj, sid: string): Obj | null {
   const setup = bag[`setups/${sid}.json`];
@@ -20,34 +22,61 @@ function answersOf(bag: Obj, sid: string): Obj | null {
 function offer(gate: AddCase): string {
   if (gate.mode !== "older") return "";
   const act = gate.update ? `<button type="button" class="btn primary" data-act="g:update">Update</button><button type="button" class="btn ghost" data-act="g:close">Not now</button>` : `<button type="button" class="btn ghost" data-act="g:close">Close</button>`;
-  return `<div class="scrim" data-sheet="offer"><div class="sheet" role="dialog"><h2>Browse by goal</h2><p>${esc(gate.text)}</p>${act}</div></div>`;
+  return studioShell("ability-picker", "g:close", "Add ability", `<div class="body picker-body" data-sheet="offer"><p>${esc(gate.text)}</p>${act}</div>`, "← Back");
 }
 function goals(bag: Obj, unit: Obj): string {
   const bins = binsOf(bag, unit);
   const cards = bins.map((bin, i) => `<button type="button" class="card" data-act="g:bin:${i}" data-goal="${esc(bin.title)}"><span class="grow"><span class="name">${esc(bin.title)} · ${bin.cards.length}</span></span></button>`).join("");
-  return `<div class="scrim" data-sheet="goals"><div class="sheet" role="dialog"><h2>Browse by goal</h2>${cards}<button type="button" class="btn ghost" data-act="g:close">Close</button></div></div>`;
+  return studioShell("ability-picker", "g:close", "Add ability", `<div class="body picker-body" data-sheet="goals">${cards}</div>`, "← Back");
 }
 function cards(bag: Obj, unit: Obj): string {
-  const bin = binsOf(bag, unit)[picked]; if (bin === undefined) return goals(bag, unit);
-  const id = typeof unit["id"] === "string" ? unit["id"] : "", q = query.toLowerCase();
-  const rows = bin.cards.filter((card) => q === "" || `${card.name} ${card.summary}`.toLowerCase().includes(q)).map((card) => {
-    const sid = "setupId" in card && typeof card.setupId === "string" ? card.setupId : null, act = sid === null ? `g:add:${esc(card.id)}" data-add="${esc(`${card.name} ${card.summary}`)}` : `g:have:${esc(sid)}`;
-    return `<button type="button" class="card ability-add" data-act="${act}">${miniHtml(diagramOf(bag, id, card.id, sid === null ? null : answersOf(bag, sid)))}<span class="grow"><span class="name">${esc(card.name)}</span><span class="sub">${esc(card.summary)}</span></span>${sid === null ? "" : `<span class="added">Added</span>`}</button>`;
-  }).join(""), first = bin.cards[0], looks = first === undefined ? 0 : builtinRows({ "catalogue/slice.json": BUNDLED }, BUNDLED, first.id).length;
-  return `<div class="scrim" data-sheet="cards"><div class="sheet" role="dialog"><h2>${esc(bin.title)}</h2><p class="eyebrow">${esc(bin.title)} · ${bin.cards.length}</p>${looks === 0 ? "" : `<p class="hint">Looks: ${looks} built-in effects</p>`}<input class="name-field" data-find value="${esc(query)}" aria-label="Tap a card to add it with defaults"><p class="hint">Tap a card to add it with defaults</p>${rows}<button type="button" class="btn ghost" data-act="g:back">Back</button></div></div>`;
+  const bin = binsOf(bag, unit)[picked];
+  if (bin === undefined) return goals(bag, unit);
+  const id = typeof unit["id"] === "string" ? unit["id"] : "";
+  const q = query.trim().toLowerCase();
+  let shown = 0;
+  const rows = bin.cards.map((card) => {
+    const hay = `${card.id} ${card.name} ${card.summary}`;
+    const match = q === "" || hay.toLowerCase().includes(q);
+    if (match) {
+      shown += 1;
+    }
+    const sid = "setupId" in card && typeof card.setupId === "string" ? card.setupId : null;
+    const act = sid === null ? `g:add:${esc(card.id)}" data-add="${esc(`${card.name} ${card.summary}`)}` : `g:have:${esc(sid)}`;
+    return `<button type="button" class="card ability-add" data-picker-card="${esc(hay)}" data-act="${act}"${match ? "" : " hidden"}>${miniHtml(diagramOf(bag, id, card.id, sid === null ? null : answersOf(bag, sid)))}<span class="grow"><span class="name">${esc(card.name)}</span><span class="sub">${esc(card.summary)}</span></span>${sid === null ? "" : `<span class="added">Added</span>`}</button>`;
+  }).join("");
+  const first = bin.cards[0];
+  const looks = first === undefined ? 0 : builtinRows({ "catalogue/slice.json": BUNDLED }, BUNDLED, first.id).length;
+  const search = `<div class="picker-search"><input type="search" class="name-field picker-find" data-picker-find value="${esc(query)}" placeholder="Search abilities..." aria-label="Search abilities..." autocomplete="off"></div>`;
+  const meta = `<p class="eyebrow">${esc(bin.title)} · ${bin.cards.length}</p>${looks === 0 ? "" : `<p class="hint">Looks: ${looks} built-in effects</p>`}<p class="hint">Tap an ability to add it with defaults</p>`;
+  const empty = `<p class="hint picker-empty" data-picker-empty${shown > 0 ? " hidden" : ""}>No abilities match your search.</p>`;
+  return studioShell("ability-picker", "g:close", "Add ability", `<div class="body picker-body" data-sheet="cards">${search}${meta}<div class="picker-list">${rows}${empty}</div></div>`, "← Back");
 }
-export function addChrome(bag: Obj, unit: Obj, readOnly: boolean): string {
+export function addSheet(bag: Obj, unit: Obj, readOnly: boolean): string {
+  if (readOnly || !isObj(bag["project.json"])) return "";
+  const gate = addCase(bag, BUNDLED);
+  if (gate.mode === "newer") return "";
+  return view === "offer" ? offer(gate) : view === "goals" ? goals(bag, unit) : view === "cards" ? cards(bag, unit) : "";
+}
+export function addChrome(bag: Obj, unit: Obj, readOnly: boolean, withSheet = true): string {
   if (readOnly || !isObj(bag["project.json"])) return "";
   const gate = addCase(bag, BUNDLED);
   if (gate.mode === "newer") return `<p class="hint">${esc(gate.text)}</p>`;
-  const sheet = view === "offer" ? offer(gate) : view === "goals" ? goals(bag, unit) : view === "cards" ? cards(bag, unit) : "";
+  const sheet = !withSheet ? "" : view === "offer" ? offer(gate) : view === "goals" ? goals(bag, unit) : view === "cards" ? cards(bag, unit) : "";
   return `<button type="button" class="btn ghost stage-row" data-act="g:open">${icon("plus")}Add ability</button>${sheet}`;
 }
 export function addClick(act: string, bag: Obj, unitId: string, setupId: string): AddHit {
   const gate = addCase(bag, BUNDLED);
-  if (act === "g:close" || act === "g:back" && view === "goals") { addShut(); return { keep: true }; }
-  if (act === "g:back") { view = "goals"; return { keep: true }; }
-  if (act === "g:open") { view = gate.mode === "older" ? "offer" : "goals"; return { keep: true }; }
+  if (act === "g:close" || act === "g:back") {
+    addShut();
+    return { keep: true };
+  }
+  if (act === "g:open") {
+    picked = 0;
+    query = "";
+    view = gate.mode === "older" ? "offer" : "cards";
+    return { keep: true };
+  }
   if (act.startsWith("g:have:")) {
     addShut();
     return { opened: act.slice(7) };
@@ -58,7 +87,8 @@ export function addClick(act: string, bag: Obj, unitId: string, setupId: string)
     if (skel === null || gate.mode !== "same") return { keep: true };
     const got = addAbility(bag, skel, unitId, setupId, act.slice(6), BUNDLED);
     if (got.mode !== "added") return { keep: true };
-    view = "off"; return { bag: got.bag, slice: got.slice, toast: "Changed · Undo", open: setupId };
+    addShut();
+    return { bag: got.bag, slice: got.slice, toast: "Changed · Undo", added: setupId };
   }
   return { keep: true };
 }
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 99bd4d1..6e7ef95 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -254,3 +254,25 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .stage-swatch.big .unit-token .thumb { width: 72px; height: 72px; }
 .art-meta, .art-fallback { margin: 0; color: var(--ink); }
 .art-fallback { color: var(--muted); }
+
+/* U-2a: Abilities tab cards, bottom Add button, and restyled Ability Picker with Search on top */
+.ability-tab { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
+.ability-cards { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
+.card.ability-card { display: flex; flex-direction: column; align-items: stretch; gap: 8px; padding: 10px 12px; min-width: 0; }
+.card.ability-card .ability-hit { display: flex; align-items: center; gap: 12px; width: 100%; min-width: 0; min-height: 48px; padding: 4px 0; text-align: left; }
+.ability-copy { display: flex; flex-direction: column; gap: 4px; flex: 1 1 auto; min-width: 0; }
+.ability-copy .sub { display: block; color: var(--muted); font-size: 0.85rem; overflow-wrap: anywhere; }
+.ability-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 2px; }
+.ability-tag { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 999px; background: var(--surface-2); border: 1px solid var(--line); color: var(--muted); font-size: 0.75rem; font-weight: 600; }
+.ability-acts { display: flex; align-items: center; justify-content: flex-end; gap: 8px; padding-top: 6px; border-top: 1px solid var(--line); }
+.ability-act { min-width: 44px; min-height: 44px; }
+.ability-drop { padding: 0 14px; font-size: 1.1rem; }
+.ability-foot { margin-top: 4px; padding-top: 8px; border-top: 1px solid var(--line); }
+.ability-foot .stage-row { width: 100%; min-height: 48px; justify-content: center; }
+.ability-empty, .picker-empty { margin: 4px 0; }
+.picker-body { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
+.picker-search { position: sticky; top: 0; z-index: 2; padding: 2px 0 6px; background: var(--bg); }
+.picker-find { width: 100%; min-height: 44px; box-sizing: border-box; }
+.picker-list { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
+.picker-list button.card.ability-add { width: 100%; max-width: 100%; box-sizing: border-box; }
+.card[hidden], .ability-add[hidden], .picker-empty[hidden] { display: none; }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 699dc8f..9a3fb9a 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -171,6 +171,10 @@ function paint(): void {
     const scrollSnap = captureStudioScroll(root);
     mount(root, state.screen, stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast, state.stageId);
     restoreStudioScroll(root, scrollSnap);
+    const addedCard = root.querySelector('[data-just-added="true"]');
+    if (addedCard instanceof HTMLElement && typeof addedCard.scrollIntoView === "function") {
+      addedCard.scrollIntoView({ block: "nearest" });
+    }
     applyCamera(root, state.stageId);
     placeRadial(root);
     mountPreview(root, browserDriver);
@@ -693,9 +697,29 @@ function drawerFind(node: HTMLInputElement): void {
     empty.hidden = shown > 0;
   }
 }
+function filterPicker(raw: string): void {
+  addFind(raw);
+  const q = raw.trim().toLowerCase();
+  let shown = 0;
+  for (const el of document.querySelectorAll("[data-picker-card]")) {
+    if (!(el instanceof HTMLElement)) continue;
+    const hide = q !== "" && !(el.getAttribute("data-picker-card") ?? NO_KEY).toLowerCase().includes(q);
+    el.hidden = hide;
+    if (!hide) {
+      shown += 1;
+    }
+  }
+  const empty = document.querySelector("[data-picker-empty]");
+  if (empty instanceof HTMLElement) {
+    empty.hidden = shown > 0;
+  }
+}
 document.addEventListener("input", (ev) => {
-  if (ev.target instanceof HTMLInputElement && ev.target.hasAttribute("data-drawer-find")) {
+  if (!(ev.target instanceof HTMLInputElement)) return;
+  if (ev.target.hasAttribute("data-drawer-find")) {
     drawerFind(ev.target);
+  } else if (ev.target.hasAttribute("data-picker-find")) {
+    filterPicker(ev.target.value);
   }
 });
 document.addEventListener("click", (ev) => {
diff --git a/tools/maker/studio.ts b/tools/maker/studio.ts
index 598139b..1ca7ecc 100644
--- a/tools/maker/studio.ts
+++ b/tools/maker/studio.ts
@@ -30,8 +30,8 @@ export function studioBack(stage: string, sess: StageSnap): boolean {
 }
 export const studioHeld = (): string | null => (held === null ? null : held.stage);
 /** Shared full-screen 390x844 Studio Sheet shell: a calm r62 header with "← Back to Stage" over the sheet body. */
-export function studioShell(kind: string, backAct: string, title: string, body: string): string {
-  const back = `<button type="button" class="btn ghost studio-back" data-act="${esc(backAct)}">← Back to Stage</button>`;
+export function studioShell(kind: string, backAct: string, title: string, body: string, backLabel = "← Back to Stage"): string {
+  const back = `<button type="button" class="btn ghost studio-back" data-act="${esc(backAct)}">${esc(backLabel)}</button>`;
   return `<section class="sheet studio" data-studio="${esc(kind)}" role="dialog" aria-modal="true"><header class="topbar studio-head">${back}<h1>${esc(title)}</h1></header><div class="studio-body">${body}</div></section>`;
 }
 /** M1-1a r2: the last HTML string mount() wrote into #app, or null when something else wrote #app since. Compared with the new string, never with the browser's serialization of root.innerHTML (Chrome writes `<path/>` back as `<path></path>`). */
@@ -56,7 +56,12 @@ export type ScrollSnap = { readonly key: string; readonly top: number; readonly
 export type ScrollNode = { scrollTop: number; getAttribute?: (name: string) => string | null; querySelector?: (sel: string) => ScrollNode | null };
 const NO_ATTR = "";
 const TOP_SCROLL = 0;
+const MAX_SCROLL_KEYS = 8;
+const scrollMemory = new Map<string, ScrollSnap>();
 export const TOAST_SWIPE_PX = 28;
+export function resetStudioScroll(): void {
+  scrollMemory.clear();
+}
 export const toastSwipeDismiss = (dx: number, dy: number): boolean => Math.hypot(dx, dy) >= TOAST_SWIPE_PX;
 export function studioScrollKey(root: ScrollNode): string | null {
   const sheet = root.querySelector?.("section.sheet.studio") ?? null;
@@ -71,20 +76,33 @@ export function captureStudioScroll(root: ScrollNode): ScrollSnap | null {
   if (key === null || sheet === null) return null;
   const body = sheet.querySelector?.(".studio-body") ?? null;
   const inner = sheet.querySelector?.(".studio-body > .body") ?? null;
-  return { key, top: sheet.scrollTop, body: body?.scrollTop ?? TOP_SCROLL, inner: inner?.scrollTop ?? TOP_SCROLL };
+  const snap: ScrollSnap = { key, top: sheet.scrollTop, body: body?.scrollTop ?? TOP_SCROLL, inner: inner?.scrollTop ?? TOP_SCROLL };
+  if (scrollMemory.has(key)) {
+    scrollMemory.delete(key);
+  } else if (scrollMemory.size >= MAX_SCROLL_KEYS) {
+    const oldest = scrollMemory.keys().next().value;
+    if (oldest !== undefined) {
+      scrollMemory.delete(oldest);
+    }
+  }
+  scrollMemory.set(key, snap);
+  return snap;
 }
 export function restoreStudioScroll(root: ScrollNode, snap: ScrollSnap | null): boolean {
-  if (snap === null || studioScrollKey(root) !== snap.key) return false;
+  const key = studioScrollKey(root);
+  if (key === null) return false;
+  const target = snap !== null && snap.key === key ? snap : (scrollMemory.get(key) ?? null);
+  if (target === null) return false;
   const sheet = root.querySelector?.("section.sheet.studio") ?? null;
   if (sheet === null) return false;
   const body = sheet.querySelector?.(".studio-body") ?? null;
   const inner = sheet.querySelector?.(".studio-body > .body") ?? null;
-  sheet.scrollTop = snap.top;
+  sheet.scrollTop = target.top;
   if (body !== null) {
-    body.scrollTop = snap.body;
+    body.scrollTop = target.body;
   }
   if (inner !== null) {
-    inner.scrollTop = snap.inner;
+    inner.scrollTop = target.inner;
   }
   return true;
 }
diff --git a/tools/maker/units.ts b/tools/maker/units.ts
index 12a2b91..7773e67 100644
--- a/tools/maker/units.ts
+++ b/tools/maker/units.ts
@@ -1,8 +1,8 @@
-import { abilityAct, abilityOpen, abilityShut, abilityView, type AbilityPlay } from "./ability-panel.ts";
+import { abilityAct, abilityMarkAdded, abilityOpen, abilityShut, abilityView, type AbilityPlay } from "./ability-panel.ts";
 import { icon, thumb } from "./icons.ts";
 import { canRedo, recordEdit, redoEdit, undoEdit, type Edit } from "./commands.ts";
 import { studioShell } from "./studio.ts";
-import { addClick, addShut } from "./add-ability.ts";
+import { addClick, addOpen, addSheet, addShut } from "./add-ability.ts";
 import { planSave } from "../../src/editor/project/save.ts";
 import { prefix, ulid } from "../../src/editor/project/home.ts";
 import { applyRole, deleteUnit, newUnit, renameUnit, resetStat, setStat, shown, unitNameError } from "../../src/editor/unit/units.ts";
@@ -38,6 +38,7 @@ export function unitCanRedo(): boolean {
 }
 export function openUnit(id: string): void {
   abilityShut();
+  abilityMarkAdded("");
   addShut();
   sess.unit = id;
   sess.mode = "edit";
@@ -216,6 +217,9 @@ export function unitPage(files: DocText, readOnly: boolean, banner: string | nul
   if (bag === null || hit === null) {
     return "";
   }
+  if (addOpen()) {
+    return addSheet(bag, hit.doc, readOnly);
+  }
   const { knobs, presets, army } = roster(bag);
   const roles = rolesOf(knobs, presets);
   const name = typeof hit.doc["name"] === "string" ? hit.doc["name"] : "Unit";
@@ -280,22 +284,32 @@ export async function unitClick(act: string, host: Host, io: UnitIo): Promise<Un
   if (act === "u:close") { sess.mode = sess.mode === "rename" || sess.mode === "role" ? "edit" : null; sess.hint = ""; sess.lines = []; return kept(host); }
   if (act === "u:back") { sess.mode = null; sess.hint = ""; addShut(); return kept(host); }
   if (act === "u:tab:abilities" || act === "u:tab:stats" || act === "u:tab:art") {
+    abilityMarkAdded("");
     sess.tab = act === "u:tab:stats" ? "stats" : act === "u:tab:art" ? "art" : "abilities";
     return kept(host);
   }
   if (act === "u:undo") {
+    abilityMarkAdded("");
     return undo(io, host);
   }
   if (act === "u:redo") {
+    abilityMarkAdded("");
     return redo(io, host);
   }
   if (host.readOnly) return { ...kept(host), banner: "Made with a newer TileEngine. Open only." };
   if (act.startsWith("a:") || act.startsWith("k:") || act.startsWith("g:")) {
     const live = bagOf(host.files); if (live === null) return { ...kept(host), banner: "Can't open this project" };
+    abilityMarkAdded("");
     if (act.startsWith("g:")) {
       const id = act.startsWith("g:add:") ? `setup_${ulid(Date.parse(io.now), io.bytes())}` : "";
       const hit = addClick(act, live, sess.unit, id);
-      if ("bag" in hit) { if (hit.open !== undefined) abilityOpen(hit.open); return save(io, host, live, hit.bag, hit.toast, hit.slice); }
+      if ("bag" in hit) {
+        if (hit.added !== undefined) {
+          abilityShut();
+          abilityMarkAdded(hit.added);
+        }
+        return save(io, host, live, hit.bag, hit.toast, hit.slice);
+      }
       if ("opened" in hit) {
         abilityOpen(hit.opened);
       }
```
