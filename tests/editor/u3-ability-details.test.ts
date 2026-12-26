import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix } from "../../src/editor/project/home.ts";
import { abilityShut, abilityView } from "../../tools/maker/ability-panel.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { captureStudioScroll, resetStudioScroll, restoreStudioScroll, type ScrollNode } from "../../tools/maker/studio.ts";
import { bindUnits, openUnit, unitClick, unitPage } from "../../tools/maker/units.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const ARCHER = "unit_01JDAN00000000000000000002";
const BASIC = "setup_01JDAT00000000000000000004";
const LINE = "setup_01JDAT00000000000000000005";
const PID = "project_01JDAP00000000000000000005";
const NOW = "2026-12-26T12:00:00.000Z";
const EMPTY_UNIT: Record<string, unknown> = {};
function walk(dir: string, base = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const next = base === "" ? name : `${base}/${name}`;
    Object.assign(out, statSync(full).isDirectory() ? walk(full, next) : { [next]: readFileSync(full, "utf8") });
  }
  return out;
}
const DEMO = walk(join(root, "data/templates/demo.tileproj"));
async function seededIo() {
  const store = memoryStore();
  await Promise.all(Object.entries(DEMO).map(([rel, text]) => store.write(`${prefix(PID)}${rel}`, text)));
  return { store, id: PID, now: NOW, bytes: () => new Uint8Array(10).fill(7) };
}
const countOf = (html: string, needle: string): number => html.split(needle).length - 1;
test("U-3: tapping an ability card opens a single non-nested Ability Details studio sheet and Back returns to Abilities", async () => {
  const io = await seededIo();
  bindUnits(PID);
  openUnit(ARCHER);
  const host = { files: { ...DEMO }, rev: 1, readOnly: false, dirty: false };
  const opened = await unitClick(`a:open:${LINE}`, host, io);
  const detailHtml = unitPage(opened.files, false, null);
  assert.equal(countOf(detailHtml, '<section class="sheet studio"'), 1);
  assert.equal(detailHtml.includes('data-studio="ability-detail"'), true);
  assert.equal(detailHtml.includes('data-act="a:shut"'), true);
  assert.equal(detailHtml.includes("Line Shot"), true);
  assert.equal(detailHtml.includes("Coming soon"), false);
  const back = await unitClick("a:shut", { ...host, files: opened.files, rev: opened.rev }, io);
  const unitHtml = unitPage(back.files, false, null);
  assert.equal(countOf(unitHtml, '<section class="sheet studio"'), 1);
  assert.equal(unitHtml.includes('data-studio="unit"'), true);
  assert.equal(unitHtml.includes('data-abilities-tab'), true);
});
test("U-3: Reach pills update the 7x7 grid (caster at 3,3) via MakerCommand Undo/Redo with bottom toast", async () => {
  const io = await seededIo();
  bindUnits(PID);
  openUnit(ARCHER);
  let host = { files: { ...DEMO }, rev: 1, readOnly: false, dirty: false };
  await unitClick(`a:open:${LINE}`, host, io);
  const before = unitPage(host.files, false, null);
  assert.equal(countOf(before, '<span class="me" data-caster="true">'), 1);
  assert.equal(countOf(before, '<span class="on">') + countOf(before, '<span class="off">') + 1, 49);
  assert.equal(countOf(before, '<span class="on">'), 12);
  const set1 = await unitClick("a:reach:1", host, io);
  assert.equal(set1.toast, "Changed · Undo");
  host = { ...host, files: set1.files, rev: set1.rev };
  const after1 = unitPage(host.files, false, null);
  assert.equal(after1.includes('data-act="a:reach:1" aria-pressed="true"'), true);
  assert.equal(countOf(after1, '<span class="on">'), 4);
  const undone = await unitClick("u:undo", host, io);
  host = { ...host, files: undone.files, rev: undone.rev };
  const restored = unitPage(host.files, false, null);
  assert.equal(countOf(restored, '<span class="on">'), 12);
  const redone = await unitClick("u:redo", host, io);
  assert.equal(redone.toast, "Changed · Undo");
  assert.equal(countOf(unitPage(redone.files, false, null), '<span class="on">'), 4);
  await unitClick("a:shut", { ...host, files: redone.files, rev: redone.rev }, io);
  await unitClick(`a:open:${BASIC}`, { ...host, files: redone.files, rev: redone.rev }, io);
  const basicSet = await unitClick("a:reach:2", { ...host, files: redone.files, rev: redone.rev }, io);
  assert.equal(basicSet.toast, "Changed · Undo");
  assert.equal(countOf(unitPage(basicSet.files, false, null), '<span class="on">'), 8);
});
test("U-3: full-bleed effect preview and static effect cards support linked, built-in, and default fallback", async () => {
  const io = await seededIo();
  bindUnits(PID);
  openUnit(ARCHER);
  let host = { files: { ...DEMO }, rev: 1, readOnly: false, dirty: false };
  await unitClick(`a:open:${LINE}`, host, io);
  const linked = unitPage(host.files, false, null);
  assert.equal(linked.includes('data-fx-hero'), true);
  assert.equal(linked.includes('canvas data-fx'), true);
  assert.equal(linked.includes("data-fx-card"), true);
  assert.equal(linked.includes("Archer spark"), true);
  const toDefault = await unitClick("a:fx:none", host, io);
  assert.equal(toDefault.toast, "Changed · Undo");
  host = { ...host, files: toDefault.files, rev: toDefault.rev };
  const fallback = unitPage(host.files, false, null);
  assert.equal(fallback.includes('data-act="a:fx:none" aria-pressed="true"'), true);
  assert.equal(fallback.includes("Default effect"), true);
  const bag: Record<string, Record<string, unknown>> = {};
  for (const [k, v] of Object.entries(DEMO)) {
    if (!k.endsWith(".json")) continue;
    const parsed = JSON.parse(v) as unknown;
    if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
      bag[k] = parsed as Record<string, unknown>;
    }
  }
  const talkBag = { ...bag, "setups/setup_talk.json": { id: "setup_talk", behaviourId: "talk", answers: {} }, [`units/${ARCHER}.json`]: { ...bag[`units/${ARCHER}.json`], setupIds: ["setup_talk"] } };
  abilityShut();
  await unitClick("a:open:setup_talk", host, io);
  const noFx = abilityView(talkBag, talkBag[`units/${ARCHER}.json`] ?? EMPTY_UNIT, false);
  assert.equal(noFx.includes("fx-hero-empty"), true);
  assert.equal(noFx.includes("Coming soon"), false);
});
test("U-3: studio scroll memory preserves Ability Details scroll across edits/Undo and Unit sheet scroll on Back", () => {
  resetStudioScroll();
  const mkRoot = (studio: string, attr: string, val: string, y: number): { root: ScrollNode; inner: ScrollNode } => {
    const inner: ScrollNode = { scrollTop: y, getAttribute: (n) => (n === attr ? val : n === "data-unit" ? ARCHER : null) };
    const body: ScrollNode = { scrollTop: y };
    const sheet: ScrollNode = { scrollTop: 0, getAttribute: (n) => (n === "data-studio" ? studio : null), querySelector: (s) => (s === ".studio-body" ? body : s === ".studio-body > .body" ? inner : null) };
    return { root: { scrollTop: 0, querySelector: (s) => (s === "section.sheet.studio" ? sheet : null) }, inner };
  };
  const unitBefore = mkRoot("unit", "data-tab", "abilities", 180);
  captureStudioScroll(unitBefore.root);
  const detailBefore = mkRoot("ability-detail", "data-ability", LINE, 245);
  const snap = captureStudioScroll(detailBefore.root);
  const detailAfter = mkRoot("ability-detail", "data-ability", LINE, 0);
  assert.equal(restoreStudioScroll(detailAfter.root, snap), true);
  assert.equal(detailAfter.inner.scrollTop, 245);
  const unitBack = mkRoot("unit", "data-tab", "abilities", 0);
  assert.equal(restoreStudioScroll(unitBack.root, snap), true);
  assert.equal(unitBack.inner.scrollTop, 180);
});
