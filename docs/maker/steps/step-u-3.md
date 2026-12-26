# Step U-3 r1: Ability Details, Reach Pills + 7x7 Grid, Full-Bleed Effect Preview & Static Effect Cards

- **Step id:** `step-u-3` (Phase 1b Maker Step `U-3 r1`, final Phase 1b Maker slice, ChatA only)
- **Branch:** `step/u-3-r1-chatA`
- **Hand-back:** `handback/step-u-3/r1/HANDBACK.md`
- **Base:** `origin/main` `5cf614a247f62117937aa24e6940090877c321be` (`FLOOR 1616`), or the docs-only commit that added `docs/maker/steps/step-u-3.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-u-3.md`)

## Goal

Implement Phase 1b Maker Step `U-3` from `docs/maker/master-plan-2026-12-23.md` (§2.2 and 1b.4 `U-3`): a single non-nested Ability Details studio sheet with a full-bleed pixelated effect preview, touch-safe Reach pills paired with a live `7x7` reach grid (caster centred at `(3,3)`), static effect cards (saved, built-in, and default fallback), and scroll-position preservation across edits, Undo/Redo, and Back. Bump `tests/FLOOR` from `1616` to `1620`.

### 1. Single non-nested Ability Details studio sheet (`tools/maker/ability-panel.ts`, `tools/maker/units.ts`, `tools/maker/studio.ts`)

- Export `abilityIsOpen` and `abilitySheet` from `tools/maker/ability-panel.ts`.
- In `unitPage` (`tools/maker/units.ts`), when `abilityIsOpen(bag, hit.doc)` is true, return `abilitySheet(bag, hit.doc, readOnly)` directly as a single non-nested `section.sheet.studio` (`data-studio="ability-detail"`, `← Back` button `data-act="a:shut"` >= `44x44` CSS px).
- Keep `abilityView` rendering the detail body when `openId !== ""` so existing unit tests (`ability-panel.test.ts`, `effects-10c.test.ts`, `effects-10d.test.ts`) stay green without change.
- Update `studioScrollKey` in `tools/maker/studio.ts` to key on `data-ability` before `data-tab`, so Ability Details preserves its own `scrollTop` across Reach/Effect edits and Undo, and `← Back` restores the Unit sheet `Abilities` tab `scrollTop`.

### 2. Full-bleed effect preview (`tools/maker/ability-panel.ts`, `tools/maker/app.css`)

- Render the effect preview at the top of `ability-detail-body` edge-to-edge across the sheet (`[data-studio="ability-detail"] { padding: 0; gap: 0; }`, `.fx-hero { margin: -16px -16px 0; width: calc(100% + 32px); }`, `image-rendering: pixelated` on `canvas[data-fx]`).
- Reuse `previewBox(previewValues(bag, cur, behaviourId))` and existing `mountPreview(root, browserDriver)` — zero duplicate renderers, zero raw colours outside `tools/maker/tokens.css`.
- Label the active effect name (or `Default effect` when `cur === "none"`). When `aimKind(behaviourId) === undefined`, render a calm fallback banner (`.fx-hero-empty`) with zero broken canvas or `"Coming soon"`.

### 3. Reach pills + `7x7` reach grid (`tools/maker/ability-panel.ts`, `tools/maker/unit-diagram.ts`, `tools/maker/app.css`)

- Render touch-safe Reach preset pills (`class="pick"`, `data-act="a:reach:<n>"`, `>= 44x44` CSS px, F1 pick ring) for abilities with `range` (`1..4`) or `reach_mode` + `custom_ns`/`custom_ew` (`1..3`).
- Update `diagramHtml` in `tools/maker/unit-diagram.ts` to mark the caster cell `(3,3)` with `class="me" data-caster="true"` and all 49 cells cleanly (`on` / `off` / `me`), styled with `tokens.css` variables only.
- Wire `a:reach:<n>` in `abilityAct` through `MakerCommand` Undo/Redo with the bottom `Changed · Undo` toast, live `7x7` grid updates, and scroll preservation.

### 4. Static effect cards (`tools/maker/ability-panel.ts`, `tools/maker/app.css`)

- Render static effect cards (`button.pick[data-fx-card]`, never exact `class="card"` so `ability-panel.test.ts` stays green) for `None` (Default), saved project effects, and `Built-in` effects (preserving the `>Built-in<` section heading for `effects-10d.test.ts`).
- Each card shows a static swatch icon, plain name, concise step/ramp summary, and source badge (`Default` / `Saved` / `Built-in`), with zero dead edit buttons and zero `"Coming soon"`.

### 5. Focused tests & FLOOR (`tests/editor/u3-ability-details.test.ts`, `tests/FLOOR`)

- Add 4 focused tests in `tests/editor/u3-ability-details.test.ts` covering: single non-nested Ability Details sheet + Back to Abilities, Reach pills + `7x7` grid + `MakerCommand` Undo/Redo + toast (both `line-shot` and `basic-attack`), full-bleed effect preview + static effect cards (linked, default fallback, and non-aim fallback), and studio scroll memory across edits/Undo and Back.
- Update `tests/FLOOR` from `1616` to `1620`.

## Out of scope / do not touch

- Zero edits to `src/`, `tools/play-stage/`, `scripts/`, `package.json`, or the 6 permanent pins; zero schema bumps.
- Do not touch `U-2b` (7 goal tiles, deferred until more than 2 abilities are wired) or Phase 1c/Wave 1 art tools.
- Preserve all `U-1a`, `U-1b`, and `U-2a` flows (Units list whole-card tap + `•••` menu, Preview-on-stage card, `Abilities`/`Stats`/`Art` tabs + `sprite: null`, Stats inline `↺`, Abilities cards + bottom Add + Search picker with `.card[hidden]` `display: none`, bottom `Changed · Undo` toast with swipe-to-dismiss).

## Decisions

- Reused `class="pick"` on Reach pills and static effect cards (`[data-fx-card]`) to satisfy `f1-look-kit.test.ts` (every `aria-pressed` button is a `.pick` chip with the picked ring) while avoiding `class="card"` inside the open ability detail body required by `ability-panel.test.ts`.
- Reused `previewBox` / `previewValues` / `browserDriver` for the full-bleed effect preview so there is a single effect preview pipeline (Law 13).
- Kept `step-size` at `351` counted lines (`+323 -28`), well under the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `tests/FLOOR` | update | 1 | `c7720795b1cfdeefc037a04d7be0e6654264d983` |
| `tests/editor/u3-ability-details.test.ts` | new | 131 | `41fd40a80ec1fe2beeed1243c296cd77b03b4258` |
| `tools/maker/ability-panel.ts` | update | 256 | `0d5d32b1fec412f5ef756015e7bf2635c039a0fd` |
| `tools/maker/app.css` | update | 307 | `9a6a1abd744592e30ff863b44239babe24d8e42b` |
| `tools/maker/studio.ts` | update | 109 | `1b3d485b27bc223519dc9618a46fac73f1d339b7` |
| `tools/maker/unit-diagram.ts` | update | 58 | `73a5a09cfb6eeddc13388a61fef573f1c439666d` |
| `tools/maker/units.ts` | update | 380 | `867edafc65f3728e269a6be7e7807fd062e94bb8` |

**Done means:**
- `bash scripts/step-size.sh 5cf614a247f62117937aa24e6940090877c321be` <= `350` target, hard cap `400` (trial `351` changed lines, `+323 -28`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1620 pass / 0 fail`, `FLOOR 1620`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/editor/u3-ability-details.test.ts tests/editor/u2a-abilities-picker.test.ts tests/editor/u1b-unit-art-preview.test.ts tests/editor/u1a-unit-sheet.test.ts tests/editor/ability-panel.test.ts tests/editor/effects-10c.test.ts tests/editor/effects-10d.test.ts tests/tools/f1-look-kit.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live mobile layout check (`360x800` & `390x844` DPR 3): single non-nested `section.sheet.studio` Ability Details sheet, full-bleed pixelated effect preview, Reach pills (`>= 44x44`) + `7x7` reach grid (caster centred at `(3,3)`), static effect cards, `MakerCommand` Undo/Redo + bottom `Changed · Undo` toast, scroll preservation, Back to Unit sheet `Abilities` tab, `U-1a`/`U-1b`/`U-2a` regressions intact, all visible buttons `>= 44x44`, `0` overlap/overflow, `0` console/page errors.
- Branch `step/u-3-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `bf5091ea` on `5cf614a2`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index eff9e16..c772079 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1616
+1620
diff --git a/tests/editor/u3-ability-details.test.ts b/tests/editor/u3-ability-details.test.ts
new file mode 100644
index 0000000..41fd40a
--- /dev/null
+++ b/tests/editor/u3-ability-details.test.ts
@@ -0,0 +1,131 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix } from "../../src/editor/project/home.ts";
+import { abilityShut, abilityView } from "../../tools/maker/ability-panel.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { captureStudioScroll, resetStudioScroll, restoreStudioScroll, type ScrollNode } from "../../tools/maker/studio.ts";
+import { bindUnits, openUnit, unitClick, unitPage } from "../../tools/maker/units.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const ARCHER = "unit_01JDAN00000000000000000002";
+const BASIC = "setup_01JDAT00000000000000000004";
+const LINE = "setup_01JDAT00000000000000000005";
+const PID = "project_01JDAP00000000000000000005";
+const NOW = "2026-12-26T12:00:00.000Z";
+const EMPTY_UNIT: Record<string, unknown> = {};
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
+  await Promise.all(Object.entries(DEMO).map(([rel, text]) => store.write(`${prefix(PID)}${rel}`, text)));
+  return { store, id: PID, now: NOW, bytes: () => new Uint8Array(10).fill(7) };
+}
+const countOf = (html: string, needle: string): number => html.split(needle).length - 1;
+test("U-3: tapping an ability card opens a single non-nested Ability Details studio sheet and Back returns to Abilities", async () => {
+  const io = await seededIo();
+  bindUnits(PID);
+  openUnit(ARCHER);
+  const host = { files: { ...DEMO }, rev: 1, readOnly: false, dirty: false };
+  const opened = await unitClick(`a:open:${LINE}`, host, io);
+  const detailHtml = unitPage(opened.files, false, null);
+  assert.equal(countOf(detailHtml, '<section class="sheet studio"'), 1);
+  assert.equal(detailHtml.includes('data-studio="ability-detail"'), true);
+  assert.equal(detailHtml.includes('data-act="a:shut"'), true);
+  assert.equal(detailHtml.includes("Line Shot"), true);
+  assert.equal(detailHtml.includes("Coming soon"), false);
+  const back = await unitClick("a:shut", { ...host, files: opened.files, rev: opened.rev }, io);
+  const unitHtml = unitPage(back.files, false, null);
+  assert.equal(countOf(unitHtml, '<section class="sheet studio"'), 1);
+  assert.equal(unitHtml.includes('data-studio="unit"'), true);
+  assert.equal(unitHtml.includes('data-abilities-tab'), true);
+});
+test("U-3: Reach pills update the 7x7 grid (caster at 3,3) via MakerCommand Undo/Redo with bottom toast", async () => {
+  const io = await seededIo();
+  bindUnits(PID);
+  openUnit(ARCHER);
+  let host = { files: { ...DEMO }, rev: 1, readOnly: false, dirty: false };
+  await unitClick(`a:open:${LINE}`, host, io);
+  const before = unitPage(host.files, false, null);
+  assert.equal(countOf(before, '<span class="me" data-caster="true">'), 1);
+  assert.equal(countOf(before, '<span class="on">') + countOf(before, '<span class="off">') + 1, 49);
+  assert.equal(countOf(before, '<span class="on">'), 12);
+  const set1 = await unitClick("a:reach:1", host, io);
+  assert.equal(set1.toast, "Changed · Undo");
+  host = { ...host, files: set1.files, rev: set1.rev };
+  const after1 = unitPage(host.files, false, null);
+  assert.equal(after1.includes('data-act="a:reach:1" aria-pressed="true"'), true);
+  assert.equal(countOf(after1, '<span class="on">'), 4);
+  const undone = await unitClick("u:undo", host, io);
+  host = { ...host, files: undone.files, rev: undone.rev };
+  const restored = unitPage(host.files, false, null);
+  assert.equal(countOf(restored, '<span class="on">'), 12);
+  const redone = await unitClick("u:redo", host, io);
+  assert.equal(redone.toast, "Changed · Undo");
+  assert.equal(countOf(unitPage(redone.files, false, null), '<span class="on">'), 4);
+  await unitClick("a:shut", { ...host, files: redone.files, rev: redone.rev }, io);
+  await unitClick(`a:open:${BASIC}`, { ...host, files: redone.files, rev: redone.rev }, io);
+  const basicSet = await unitClick("a:reach:2", { ...host, files: redone.files, rev: redone.rev }, io);
+  assert.equal(basicSet.toast, "Changed · Undo");
+  assert.equal(countOf(unitPage(basicSet.files, false, null), '<span class="on">'), 8);
+});
+test("U-3: full-bleed effect preview and static effect cards support linked, built-in, and default fallback", async () => {
+  const io = await seededIo();
+  bindUnits(PID);
+  openUnit(ARCHER);
+  let host = { files: { ...DEMO }, rev: 1, readOnly: false, dirty: false };
+  await unitClick(`a:open:${LINE}`, host, io);
+  const linked = unitPage(host.files, false, null);
+  assert.equal(linked.includes('data-fx-hero'), true);
+  assert.equal(linked.includes('canvas data-fx'), true);
+  assert.equal(linked.includes("data-fx-card"), true);
+  assert.equal(linked.includes("Archer spark"), true);
+  const toDefault = await unitClick("a:fx:none", host, io);
+  assert.equal(toDefault.toast, "Changed · Undo");
+  host = { ...host, files: toDefault.files, rev: toDefault.rev };
+  const fallback = unitPage(host.files, false, null);
+  assert.equal(fallback.includes('data-act="a:fx:none" aria-pressed="true"'), true);
+  assert.equal(fallback.includes("Default effect"), true);
+  const bag: Record<string, Record<string, unknown>> = {};
+  for (const [k, v] of Object.entries(DEMO)) {
+    if (!k.endsWith(".json")) continue;
+    const parsed = JSON.parse(v) as unknown;
+    if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
+      bag[k] = parsed as Record<string, unknown>;
+    }
+  }
+  const talkBag = { ...bag, "setups/setup_talk.json": { id: "setup_talk", behaviourId: "talk", answers: {} }, [`units/${ARCHER}.json`]: { ...bag[`units/${ARCHER}.json`], setupIds: ["setup_talk"] } };
+  abilityShut();
+  await unitClick("a:open:setup_talk", host, io);
+  const noFx = abilityView(talkBag, talkBag[`units/${ARCHER}.json`] ?? EMPTY_UNIT, false);
+  assert.equal(noFx.includes("fx-hero-empty"), true);
+  assert.equal(noFx.includes("Coming soon"), false);
+});
+test("U-3: studio scroll memory preserves Ability Details scroll across edits/Undo and Unit sheet scroll on Back", () => {
+  resetStudioScroll();
+  const mkRoot = (studio: string, attr: string, val: string, y: number): { root: ScrollNode; inner: ScrollNode } => {
+    const inner: ScrollNode = { scrollTop: y, getAttribute: (n) => (n === attr ? val : n === "data-unit" ? ARCHER : null) };
+    const body: ScrollNode = { scrollTop: y };
+    const sheet: ScrollNode = { scrollTop: 0, getAttribute: (n) => (n === "data-studio" ? studio : null), querySelector: (s) => (s === ".studio-body" ? body : s === ".studio-body > .body" ? inner : null) };
+    return { root: { scrollTop: 0, querySelector: (s) => (s === "section.sheet.studio" ? sheet : null) }, inner };
+  };
+  const unitBefore = mkRoot("unit", "data-tab", "abilities", 180);
+  captureStudioScroll(unitBefore.root);
+  const detailBefore = mkRoot("ability-detail", "data-ability", LINE, 245);
+  const snap = captureStudioScroll(detailBefore.root);
+  const detailAfter = mkRoot("ability-detail", "data-ability", LINE, 0);
+  assert.equal(restoreStudioScroll(detailAfter.root, snap), true);
+  assert.equal(detailAfter.inner.scrollTop, 245);
+  const unitBack = mkRoot("unit", "data-tab", "abilities", 0);
+  assert.equal(restoreStudioScroll(unitBack.root, snap), true);
+  assert.equal(unitBack.inner.scrollTop, 180);
+});
diff --git a/tools/maker/ability-panel.ts b/tools/maker/ability-panel.ts
index 0e42135..0d5d32b 100644
--- a/tools/maker/ability-panel.ts
+++ b/tools/maker/ability-panel.ts
@@ -8,11 +8,19 @@ import { diagramHtml, diagramOf, miniHtml } from "./unit-diagram.ts";
 import { knobWidget, type KnobSpec } from "./widgets.ts";
 import { icon } from "./icons.ts";
 import { previewBox, previewValues } from "./fx-preview.ts";
+import { studioShell } from "./studio.ts";
 import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const MAX_CARD_TAGS = 3;
+const REACH_MIN = 1;
+const REACH_CROSS_MAX = 3;
+const REACH_RANGE_MAX = 4;
+const ONE_STEP = 1;
+const EMPTY_KEY = "";
+const DEFAULT_FX_LABEL = "Default effect";
+const DEFAULT_REACH_MODE = "same-as-step";
 let openId = "";
 let addedId = "";
 export function abilityShut(): void {
@@ -42,28 +50,110 @@ function rowsOf(bag: Record<string, Obj>, unit: Obj, slice: Obj, skip: string):
   }
   return html;
 }
-const fxRow = (bag: Record<string, Obj>, behaviourId: string, answers: Obj): string => {
-  if (aimKind(behaviourId) === undefined) return "";
+function summaryOf(slice: Obj, behaviourId: string): string {
+  const found = list(slice["behaviours"]).find((row) => isObj(row) && row["id"] === behaviourId);
+  return isObj(found) && typeof found["summary"] === "string" ? found["summary"] : "";
+}
+const allKnobs = (model: PanelModel): PanelKnob[] => model.sections.flatMap((section) => [...section.knobs]);
+type ReachSpec = { readonly mode: "range" | "cross"; readonly min: number; readonly max: number; readonly active: number | null };
+function reachSpec(model: PanelModel): ReachSpec | null {
+  const knobs = allKnobs(model);
+  const range = knobs.find((k) => k.id === "range" && k.type === "slider");
+  if (range !== undefined) {
+    const min = range.min ?? REACH_MIN;
+    const max = range.max ?? REACH_RANGE_MAX;
+    const active = typeof range.value === "number" ? range.value : null;
+    return { mode: "range", min, max, active };
+  }
+  const modeKnob = knobs.find((k) => k.id === "reach_mode");
+  const nsKnob = knobs.find((k) => k.id === "custom_ns");
+  const ewKnob = knobs.find((k) => k.id === "custom_ew");
+  if (modeKnob === undefined) return null;
+  const min = Math.max(nsKnob?.min ?? REACH_MIN, ewKnob?.min ?? REACH_MIN);
+  const max = Math.min(nsKnob?.max ?? REACH_CROSS_MAX, ewKnob?.max ?? REACH_CROSS_MAX);
+  const active = modeKnob.value === "orth-only-1" ? REACH_MIN : modeKnob.value === "custom-cross" && typeof nsKnob?.value === "number" && typeof ewKnob?.value === "number" ? Math.min(nsKnob.value, ewKnob.value) : null;
+  return { mode: "cross", min, max, active };
+}
+function reachSection(bag: Record<string, Obj>, unitId: string, behaviourId: string, answers: Obj, model: PanelModel, readOnly: boolean): string {
+  const spec = reachSpec(model);
+  const marks = diagramHtml(diagramOf(bag, unitId, behaviourId, answers));
+  let pillsHtml = "";
+  if (spec !== null && !readOnly) {
+    const nums: number[] = [];
+    for (let n = spec.min; n <= spec.max; n += ONE_STEP) nums.push(n);
+    const btns = nums.map((n) => `<button type="button" class="pick" data-act="a:reach:${n}" aria-pressed="${spec.active === n ? "true" : "false"}">${n} ${n === ONE_STEP ? "tile" : "tiles"}</button>`).join("");
+    pillsHtml = `<div class="reach-pills" role="group" aria-label="Reach">${btns}</div>`;
+  }
+  const legend = `<div class="reach-legend"><span class="reach-key"><i class="reach-dot me"></i>Caster</span><span class="reach-key"><i class="reach-dot on"></i>In reach</span></div>`;
+  return `<section class="reach-card" data-reach-section><p class="row">Reach</p>${pillsHtml}${marks}${legend}</section>`;
+}
+function fxMeta(bag: Record<string, Obj>, answer: string, behaviourId: string, fallback: string): string {
+  const vals = previewValues(bag, answer, behaviourId);
+  const steps = Array.isArray(vals["steps"]) ? vals["steps"].length : 0;
+  const ramp = typeof vals["tint_ramp"] === "string" && vals["tint_ramp"] !== "" ? vals["tint_ramp"] : "";
+  const parts = [steps > 0 ? `${steps} ${steps === ONE_STEP ? "step" : "steps"}` : "", ramp].filter((p) => p !== "");
+  return parts.length === 0 ? fallback : parts.join(" · ");
+}
+function fxCard(act: string, active: boolean, name: string, summary: string, tag: string): string {
+  return `<button type="button" class="pick" data-fx-card data-act="${esc(act)}" aria-pressed="${active ? "true" : "false"}"><span class="fx-swatch" aria-hidden="true">${icon("effects")}</span><span class="fx-card-copy"><span class="name">${esc(name)}</span><span class="sub">${esc(summary)}</span></span><span class="fx-card-tag">${esc(tag)}</span></button>`;
+}
+function fxSection(bag: Record<string, Obj>, behaviourId: string, answers: Obj): { readonly hero: string; readonly cards: string } {
+  if (aimKind(behaviourId) === undefined) {
+    return { hero: `<div class="fx-hero fx-hero-empty" data-fx-hero><p class="hint">No visual effect for this ability.</p></div>`, cards: "" };
+  }
   const cur = isObj(answers["effect"]) && answers["effect"]["source"] !== "default" && typeof answers["effect"]["value"] === "string" ? answers["effect"]["value"] : "none";
-  const saved = effectRows(bag).map((row) => `<button type="button" class="pick" data-act="a:fx:${esc(row.id)}" aria-pressed="${cur === row.id}">${esc(row.name)}</button>`).join("");
+  const rows = effectRows(bag);
   const built = builtinRows(bag, BUNDLED, behaviourId);
-  const extra = built.length === 0 ? "" : `<p class="row">Built-in</p>${built.map((row) => `<button type="button" class="pick" data-act="a:fx:${esc(row.id)}" aria-pressed="${isBuiltin(cur, row.id)}">${esc(row.name)}</button>`).join("")}`;
-  return `<p class="row">Effect</p>${previewBox(previewValues(bag, cur, behaviourId))}<button type="button" class="pick" data-act="a:fx:none" aria-pressed="${cur === "none"}">None</button>${saved}${extra}`;
-};
+  const curSaved = rows.find((r) => r.id === cur);
+  const curBuilt = built.find((r) => isBuiltin(cur, r.id));
+  const curName = curSaved?.name ?? curBuilt?.name ?? DEFAULT_FX_LABEL;
+  const hero = `<div class="fx-hero" data-fx-hero>${previewBox(previewValues(bag, cur, behaviourId))}<p class="fx-hero-label">${esc(curName)}</p></div>`;
+  const baseCard = fxCard("a:fx:none", cur === "none", "None", fxMeta(bag, "none", behaviourId, "Stock cast"), "Default");
+  const savedCards = rows.map((row) => fxCard(`a:fx:${row.id}`, cur === row.id, row.name, fxMeta(bag, row.id, behaviourId, "Saved effect"), "Saved")).join("");
+  const extra = built.length === 0 ? "" : `<p class="row">Built-in</p><div class="fx-cards">${built.map((row) => fxCard(`a:fx:${row.id}`, isBuiltin(cur, row.id), row.name, fxMeta(bag, row.id, behaviourId, "Built-in effect"), "Built-in")).join("")}</div>`;
+  const cards = `<section class="fx-section" data-fx-cards><p class="row">Effect</p><div class="fx-cards">${baseCard}${savedCards}</div>${extra}</section>`;
+  return { hero, cards };
+}
+function openSetup(bag: Record<string, Obj>, unit: Obj): { readonly id: string; readonly slice: Obj; readonly setup: Obj; readonly behaviourId: string; readonly answers: Obj; readonly model: PanelModel } | null {
+  const slice = bag["catalogue/slice.json"];
+  if (!isObj(slice)) return null;
+  const id = typeof unit["id"] === "string" ? unit["id"] : "";
+  const ids = list(unit["setupIds"]).filter((item): item is string => typeof item === "string");
+  if (openId !== "" && !ids.includes(openId)) {
+    openId = "";
+  }
+  const setup = bag[`setups/${openId}.json`];
+  if (openId === "" || !isObj(setup) || typeof setup["behaviourId"] !== "string") return null;
+  const answers = isObj(setup["answers"]) ? setup["answers"] : {};
+  const model = panelOf(slice, WIRED, setup["behaviourId"], answers);
+  return { id, slice, setup, behaviourId: setup["behaviourId"], answers, model };
+}
+export const abilityIsOpen = (bag: Record<string, Obj>, unit: Obj): boolean => openSetup(bag, unit) !== null;
+function detailBody(bag: Record<string, Obj>, unit: Obj, readOnly: boolean): { readonly title: string; readonly id: string; readonly html: string } | null {
+  const hit = openSetup(bag, unit);
+  if (hit === null) return null;
+  const { id, slice, behaviourId, answers, model } = hit;
+  const placed = stageFor(bag, id);
+  const summary = summaryOf(slice, behaviourId);
+  const fx = fxSection(bag, behaviourId, answers);
+  const reach = reachSection(bag, id, behaviourId, answers, model, readOnly);
+  const testBtn = placed === null ? "" : `<button type="button" class="btn primary" data-act="a:test:${esc(openId)}">${icon("play")}Test</button>`;
+  const intro = summary === "" && testBtn === "" ? "" : `<div class="ability-detail-intro">${summary === "" ? "" : `<p class="sub">${esc(summary)}</p>`}${testBtn}</div>`;
+  const html = `${fx.hero}${intro}${reach}${fx.cards}${panelHtml(model)}${rowsOf(bag, unit, slice, openId)}`;
+  return { title: model.name, id, html };
+}
+export function abilitySheet(bag: Record<string, Obj>, unit: Obj, readOnly: boolean): string {
+  const detail = detailBody(bag, unit, readOnly);
+  if (detail === null) return "";
+  return studioShell("ability-detail", "a:shut", detail.title, `<div class="body ability-detail-body" data-unit="${esc(detail.id)}" data-ability="${esc(openId)}">${detail.html}</div>`, "← Back");
+}
 export function abilityView(bag: Record<string, Obj>, unit: Obj, readOnly: boolean): string {
+  const detail = detailBody(bag, unit, readOnly);
+  if (detail !== null) {
+    return `<h2>Abilities</h2><button type="button" class="btn ghost" data-act="a:shut">Back</button><h2>${esc(detail.title)}</h2>${detail.html}`;
+  }
   const slice = bag["catalogue/slice.json"]; if (!isObj(slice)) return "";
   const id = typeof unit["id"] === "string" ? unit["id"] : "", placed = stageFor(bag, id), ids = list(unit["setupIds"]).filter((item): item is string => typeof item === "string");
-  if (openId !== "" && !ids.includes(openId)) openId = "";
-  const open = bag[`setups/${openId}.json`];
-  if (openId !== "" && isObj(open) && typeof open["behaviourId"] === "string") {
-    const model = panelOf(slice, WIRED, open["behaviourId"], isObj(open["answers"]) ? open["answers"] : {});
-    const marks = diagramHtml(diagramOf(bag, id, open["behaviourId"], isObj(open["answers"]) ? open["answers"] : null));
-    return `<h2>Abilities</h2><button type="button" class="btn ghost" data-act="a:shut">Back</button><h2>${esc(model.name)}</h2>${panelHtml(model)}${fxRow(bag, open["behaviourId"], isObj(open["answers"]) ? open["answers"] : {})}${marks}${rowsOf(bag, unit, slice, openId)}`;
-  }
-  const summaryOf = (behaviourId: string): string => {
-    const found = list(slice["behaviours"]).find((row) => isObj(row) && row["id"] === behaviourId);
-    return isObj(found) && typeof found["summary"] === "string" ? found["summary"] : "";
-  };
   const tagsOf = (model: PanelModel): string[] => model.sections.flatMap((sec) => sec.knobs).map((k) => {
     const val = typeof k.value === "boolean" ? (k.value ? "On" : "Off") : String(k.value);
     return val === "" ? "" : `${k.label}: ${val}`;
@@ -75,7 +165,7 @@ export function abilityView(bag: Record<string, Obj>, unit: Obj, readOnly: boole
     const model = panelOf(slice, WIRED, setup["behaviourId"], answers);
     if (model.role !== "card") return [];
     const mini = miniHtml(diagramOf(bag, id, setup["behaviourId"], answers));
-    const summary = summaryOf(setup["behaviourId"]);
+    const summary = summaryOf(slice, setup["behaviourId"]);
     const summaryHtml = summary === "" ? "" : `<span class="sub">${esc(summary)}</span>`;
     const tags = tagsOf(model);
     const tagsHtml = tags.length === 0 ? "" : `<span class="ability-tags">${tags.map((t) => `<span class="ability-tag">${esc(t)}</span>`).join("")}</span>`;
@@ -92,25 +182,48 @@ export function abilityView(bag: Record<string, Obj>, unit: Obj, readOnly: boole
   return `<div class="ability-tab" data-abilities-tab><h2>Abilities</h2>${body}${whole}${foot}</div>`;
 }
 function clamp(knob: PanelKnob, value: number): number {
-  const min = knob.min ?? value, max = knob.max ?? value, step = knob.step !== undefined && knob.step > 0 ? knob.step : 1;
+  const min = knob.min ?? value, max = knob.max ?? value, step = knob.step !== undefined && knob.step > 0 ? knob.step : ONE_STEP;
   return Math.min(max, Math.max(min, Math.round((value - min) / step) * step + min));
 }
 function writeKnob(bag: Record<string, Obj>, key: string, raw: unknown, reset: boolean): AbilityEdit {
   const setup = bag[`setups/${openId}.json`], slice = bag["catalogue/slice.json"];
   if (!isObj(setup) || !isObj(slice) || typeof setup["behaviourId"] !== "string") return { keep: true };
   const answers = isObj(setup["answers"]) ? setup["answers"] : {};
-  const knob = panelOf(slice, WIRED, setup["behaviourId"], answers).sections.flatMap((section) => [...section.knobs]).find((item) => item.id === key);
+  const knob = allKnobs(panelOf(slice, WIRED, setup["behaviourId"], answers)).find((item) => item.id === key);
   if (knob === undefined) return { keep: true };
   const value = knob.type === "slider" && typeof raw === "string" ? clamp(knob, Number(raw)) : knob.type === "toggle" ? raw === true : raw;
   if (knob.type === "slider" && typeof value === "number" && !Number.isFinite(value)) return { keep: true };
   const next = reset ? resetAnswer(answers, key) : setAnswer(answers, key, value, knob.def);
   return { bag: { ...bag, [`setups/${openId}.json`]: { ...setup, answers: next } }, toast: "Changed · Undo" };
 }
+function writeReach(bag: Record<string, Obj>, raw: string): AbilityEdit {
+  const num = Number(raw);
+  const setup = bag[`setups/${openId}.json`];
+  const slice = bag["catalogue/slice.json"];
+  if (!Number.isInteger(num) || !isObj(setup) || !isObj(slice) || typeof setup["behaviourId"] !== "string") return { keep: true };
+  const answers = isObj(setup["answers"]) ? setup["answers"] : {};
+  const model = panelOf(slice, WIRED, setup["behaviourId"], answers);
+  const spec = reachSpec(model);
+  if (spec === null) return { keep: true };
+  if (spec.mode === "range") return writeKnob(bag, "range", String(num), false);
+  const clamped = Math.min(spec.max, Math.max(spec.min, num));
+  const knobs = allKnobs(model);
+  const modeKnob = knobs.find((k) => k.id === "reach_mode");
+  const nsKnob = knobs.find((k) => k.id === "custom_ns");
+  const ewKnob = knobs.find((k) => k.id === "custom_ew");
+  let next = setAnswer(answers, "reach_mode", "custom-cross", modeKnob?.def ?? DEFAULT_REACH_MODE);
+  next = setAnswer(next, "custom_ns", clamped, nsKnob?.def ?? REACH_MIN);
+  next = setAnswer(next, "custom_ew", clamped, ewKnob?.def ?? REACH_CROSS_MAX);
+  return { bag: { ...bag, [`setups/${openId}.json`]: { ...setup, answers: next } }, toast: "Changed · Undo" };
+}
 export function abilityAct(act: string, bag: Record<string, Obj>, unitId: string): AbilityEdit {
   const path = `units/${unitId}.json`, unit = bag[path];
   if (!isObj(unit)) return { keep: true };
   if (act === "a:shut") { openId = ""; return { keep: true }; }
   if (act.startsWith("a:open:")) { openId = act.slice(7); return { keep: true }; }
+  if (act.startsWith("a:reach:")) {
+    return writeReach(bag, act.slice(8));
+  }
   if (act.startsWith("a:fx:")) {
     const value = act.slice(5);
     const setup = bag[`setups/${openId}.json`];
@@ -136,8 +249,8 @@ export function abilityAct(act: string, bag: Record<string, Obj>, unitId: string
   if (act.startsWith("a:drop:")) { const id = act.slice(7); if (openId === id) openId = ""; return { bag: { ...bag, [path]: detach(unit, id) }, toast: "Changed · Undo" }; }
   if (act.startsWith("a:reset:")) return writeKnob(bag, act.slice(8), undefined, true);
   const cut = (head: string): [string, string] => { const rest = act.slice(head.length), at = rest.indexOf(":"); return [rest.slice(0, at), rest.slice(at + 1)]; };
-  if (act.startsWith("a:set:")) { const [key, value] = cut("a:set:"); return writeKnob(bag, key ?? "", value, false); }
-  if (act.startsWith("k:pick:") || act.startsWith("k:colour:")) { const [key, value] = cut(act.startsWith("k:pick:") ? "k:pick:" : "k:colour:"); return writeKnob(bag, key ?? "", value, false); }
-  if (act.startsWith("k:toggle:")) { const key = act.slice(9), setup = bag[`setups/${openId}.json`], slice = bag["catalogue/slice.json"]; const answers = isObj(setup) && isObj(setup["answers"]) ? setup["answers"] : {}; const behaviour = isObj(setup) && typeof setup["behaviourId"] === "string" ? setup["behaviourId"] : ""; const knob = isObj(slice) ? panelOf(slice, WIRED, behaviour, answers).sections.flatMap((section) => [...section.knobs]).find((item) => item.id === key) : undefined; return writeKnob(bag, key, knob?.value !== true, false); }
+  if (act.startsWith("a:set:")) { const [key, value] = cut("a:set:"); return writeKnob(bag, key ?? EMPTY_KEY, value, false); }
+  if (act.startsWith("k:pick:") || act.startsWith("k:colour:")) { const [key, value] = cut(act.startsWith("k:pick:") ? "k:pick:" : "k:colour:"); return writeKnob(bag, key ?? EMPTY_KEY, value, false); }
+  if (act.startsWith("k:toggle:")) { const key = act.slice(9), setup = bag[`setups/${openId}.json`], slice = bag["catalogue/slice.json"]; const answers = isObj(setup) && isObj(setup["answers"]) ? setup["answers"] : {}; const behaviour = isObj(setup) && typeof setup["behaviourId"] === "string" ? setup["behaviourId"] : ""; const knob = isObj(slice) ? allKnobs(panelOf(slice, WIRED, behaviour, answers)).find((item) => item.id === key) : undefined; return writeKnob(bag, key, knob?.value !== true, false); }
   return { keep: true };
 }
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 6e7ef95..9a6a1ab 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -276,3 +276,32 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .picker-list { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
 .picker-list button.card.ability-add { width: 100%; max-width: 100%; box-sizing: border-box; }
 .card[hidden], .ability-add[hidden], .picker-empty[hidden] { display: none; }
+/* U-3: Ability details, Reach pills + 7x7 grid, full-bleed effect preview, static effect cards */
+[data-studio="ability-detail"] { padding: 0; gap: 0; }
+.ability-detail-body { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
+.fx-hero { margin: -16px -16px 0; width: calc(100% + 32px); background: var(--stage-bg); border-bottom: 1px solid var(--line); }
+.fx-hero .fx-preview { margin: 0; }
+.fx-hero .fx-preview canvas { width: 100%; height: 156px; border-radius: 0; image-rendering: pixelated; }
+.fx-hero .fx-preview figcaption { margin: 0; padding: 6px 16px 0; color: var(--muted); background: var(--surface); }
+.fx-hero-label { margin: 0; padding: 4px 16px 10px; font-size: 0.9rem; font-weight: 700; color: var(--ink); background: var(--surface); }
+.fx-hero-empty { padding: 16px; background: var(--surface-2); }
+.ability-detail-intro { display: flex; flex-direction: column; gap: 8px; }
+.ability-detail-intro .sub { margin: 0; color: var(--muted); font-size: 0.9rem; }
+.reach-card { display: flex; flex-direction: column; gap: 10px; padding: 12px; border-radius: var(--radius); border: 1px solid var(--line); background: var(--surface); }
+.reach-pills { display: flex; flex-wrap: wrap; gap: 8px; }
+.reach-pills .pick { min-width: 68px; }
+.reach-card .reach-grid:not(.mini) { grid-template-columns: repeat(7, 28px); grid-template-rows: repeat(7, 28px); gap: 3px; width: 214px; height: 214px; align-self: center; }
+.reach-card .reach-grid:not(.mini) span { box-sizing: border-box; width: 28px; height: 28px; min-height: 28px; border-radius: 6px; border: 1px solid var(--line); background: var(--surface-2); color: transparent; font-size: 0; line-height: 28px; }
+.reach-card .reach-grid:not(.mini) span.on { background: var(--accent-soft); border-color: var(--accent); }
+.reach-card .reach-grid:not(.mini) span.me { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-size: 0.62rem; font-weight: 700; }
+.reach-legend { display: flex; align-items: center; justify-content: center; gap: 14px; font-size: 0.78rem; color: var(--muted); }
+.reach-key { display: inline-flex; align-items: center; gap: 6px; }
+.reach-dot { display: inline-block; width: 12px; height: 12px; border-radius: 3px; border: 1px solid var(--accent); }
+.reach-dot.me { background: var(--accent); } .reach-dot.on { background: var(--accent-soft); }
+.fx-section { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
+.fx-cards { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
+.fx-cards .pick { display: flex; align-items: center; justify-content: flex-start; gap: 12px; width: 100%; min-height: 56px; padding: 10px 12px; border-radius: 14px; text-align: left; box-sizing: border-box; }
+.fx-swatch { width: 40px; height: 40px; border-radius: 10px; flex: none; display: grid; place-items: center; background: var(--surface-2); border: 1px solid var(--line); color: var(--accent); }
+.fx-card-copy { display: flex; flex-direction: column; gap: 2px; flex: 1 1 auto; min-width: 0; }
+.fx-card-copy .name { font-weight: 700; font-size: 0.92rem; } .fx-card-copy .sub { color: var(--muted); font-size: 0.8rem; }
+.fx-card-tag { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--surface-2); border: 1px solid var(--line); color: var(--muted); font-size: 0.72rem; font-weight: 600; }
diff --git a/tools/maker/studio.ts b/tools/maker/studio.ts
index 1ca7ecc..1b3d485 100644
--- a/tools/maker/studio.ts
+++ b/tools/maker/studio.ts
@@ -68,7 +68,8 @@ export function studioScrollKey(root: ScrollNode): string | null {
   if (sheet === null) return null;
   const kind = sheet.getAttribute?.("data-studio") ?? NO_ATTR;
   const inner = sheet.querySelector?.(".studio-body > .body") ?? null;
-  return `${kind}|${inner?.getAttribute?.("data-unit") ?? NO_ATTR}|${inner?.getAttribute?.("data-tab") ?? NO_ATTR}`;
+  const sub = inner?.getAttribute?.("data-ability") ?? inner?.getAttribute?.("data-tab") ?? NO_ATTR;
+  return `${kind}|${inner?.getAttribute?.("data-unit") ?? NO_ATTR}|${sub}`;
 }
 export function captureStudioScroll(root: ScrollNode): ScrollSnap | null {
   const key = studioScrollKey(root);
diff --git a/tools/maker/unit-diagram.ts b/tools/maker/unit-diagram.ts
index fd5fd92..73a5a09 100644
--- a/tools/maker/unit-diagram.ts
+++ b/tools/maker/unit-diagram.ts
@@ -43,4 +43,16 @@ const amp = String.fromCharCode(38), esc = (t: string): string => t.replace(/[&<
 /** F5 compact card (style-spec §7): the 5 x 5 centre of the 7 x 7 reach grid, the unit's own cell marked. */
 export const MINI = { from: 1, to: 5, centre: 3 } as const;
 export function miniHtml(view: DiagramView): string { return "reason" in view ? diagramHtml(view) : `<div class="reach-grid mini" role="img" aria-label="Reach">${view.cells.filter((cell) => cell.c >= MINI.from && cell.c <= MINI.to && cell.r >= MINI.from && cell.r <= MINI.to).map((cell) => `<span class="${cell.c === MINI.centre && cell.r === MINI.centre ? "me" : cell.on ? "on" : "off"}"></span>`).join("")}</div>`; }
-export function diagramHtml(view: DiagramView): string { return "reason" in view ? `<p class="sub" data-diagram="off">${esc(playLine(view.reason))}</p>` : `<div class="reach-grid" role="img" aria-label="Reach">${view.cells.map((cell) => `<span${cell.on ? ' class="on"' : ""}>${cell.on ? "reach" : ""}</span>`).join("")}</div>`; }
+export function diagramHtml(view: DiagramView): string {
+  if ("reason" in view) {
+    return `<p class="sub" data-diagram="off">${esc(playLine(view.reason))}</p>`;
+  }
+  const cells = view.cells.map((cell) => {
+    const me = cell.c === MINI.centre && cell.r === MINI.centre;
+    const cls = me ? "me" : cell.on ? "on" : "off";
+    const attr = me ? ' data-caster="true"' : "";
+    const label = me ? "You" : cell.on ? "reach" : "";
+    return `<span class="${cls}"${attr}>${label}</span>`;
+  }).join("");
+  return `<div class="reach-grid" role="img" aria-label="Reach">${cells}</div>`;
+}
diff --git a/tools/maker/units.ts b/tools/maker/units.ts
index 7773e67..867edaf 100644
--- a/tools/maker/units.ts
+++ b/tools/maker/units.ts
@@ -1,4 +1,4 @@
-import { abilityAct, abilityMarkAdded, abilityOpen, abilityShut, abilityView, type AbilityPlay } from "./ability-panel.ts";
+import { abilityAct, abilityIsOpen, abilityMarkAdded, abilityOpen, abilitySheet, abilityShut, abilityView, type AbilityPlay } from "./ability-panel.ts";
 import { icon, thumb } from "./icons.ts";
 import { canRedo, recordEdit, redoEdit, undoEdit, type Edit } from "./commands.ts";
 import { studioShell } from "./studio.ts";
@@ -220,6 +220,9 @@ export function unitPage(files: DocText, readOnly: boolean, banner: string | nul
   if (addOpen()) {
     return addSheet(bag, hit.doc, readOnly);
   }
+  if (abilityIsOpen(bag, hit.doc)) {
+    return abilitySheet(bag, hit.doc, readOnly);
+  }
   const { knobs, presets, army } = roster(bag);
   const roles = rolesOf(knobs, presets);
   const name = typeof hit.doc["name"] === "string" ? hit.doc["name"] : "Unit";
@@ -282,7 +285,13 @@ function clamp(knob: Obj, value: number): number {
 }
 export async function unitClick(act: string, host: Host, io: UnitIo): Promise<UnitHit> {
   if (act === "u:close") { sess.mode = sess.mode === "rename" || sess.mode === "role" ? "edit" : null; sess.hint = ""; sess.lines = []; return kept(host); }
-  if (act === "u:back") { sess.mode = null; sess.hint = ""; addShut(); return kept(host); }
+  if (act === "u:back") {
+    sess.mode = null;
+    sess.hint = "";
+    abilityShut();
+    addShut();
+    return kept(host);
+  }
   if (act === "u:tab:abilities" || act === "u:tab:stats" || act === "u:tab:art") {
     abilityMarkAdded("");
     sess.tab = act === "u:tab:stats" ? "stats" : act === "u:tab:art" ? "art" : "abilities";
```
