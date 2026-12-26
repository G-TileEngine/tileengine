import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix } from "../../src/editor/project/home.ts";
import { addFind, addOpen, addShut, rememberAbility } from "../../tools/maker/add-ability.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { captureStudioScroll, resetStudioScroll, restoreStudioScroll, type ScrollNode } from "../../tools/maker/studio.ts";
import { bindUnits, openUnit, unitClick, unitPage, unitTab } from "../../tools/maker/units.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const KNIGHT = "unit_01JDAN00000000000000000001";
const ARCHER = "unit_01JDAN00000000000000000002";
const CRATE = "unit_01JDAN00000000000000000006";
const SETUP_SKEL = JSON.parse(readFileSync(join(root, "data/templates/setup.ability.json"), "utf8")) as unknown;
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
  const folder = prefix("proj_u2a");
  for (const [rel, text] of Object.entries(DEMO)) {
    await store.write(`${folder}${rel}`, text);
  }
  return { store, id: "proj_u2a", now: "2026-12-26T07:30:00Z", bytes: (): Uint8Array => new Uint8Array(16).fill(7) };
}
test("U-2a Abilities tab: restyled cards with summary/tags, bottom Add button, calm empty state", () => {
  bindUnits("u2a-cards");
  openUnit(ARCHER);
  const html = unitPage(DEMO, false, null);
  assert.equal(unitTab(), "abilities");
  assert.ok(html.includes('class="card ability-card"') && html.includes('class="ability-tags"') && html.includes('class="reach-grid mini"'));
  assert.ok(html.includes("Basic Attack") && html.includes("Line Shot") && !html.includes("Coming soon"));
  assert.ok(html.indexOf('data-act="g:open"') > html.lastIndexOf('class="card ability-card"'));
  openUnit(CRATE);
  const empty = unitPage(DEMO, false, null);
  assert.ok(empty.includes("No abilities yet. Add one below.") && empty.includes('data-act="g:open"'));
});
test("U-2a Ability Picker: single non-nested studio sheet, Search on top, live filter & empty state", async () => {
  const io = await seededIo();
  const host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
  bindUnits("u2a-picker");
  openUnit(KNIGHT);
  await unitClick("g:open", host, io);
  assert.equal(addOpen(), true);
  const openHtml = unitPage(DEMO, false, null);
  assert.equal([...openHtml.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
  assert.ok(openHtml.includes('data-studio="ability-picker"') && openHtml.includes('data-picker-empty hidden>No abilities match your search.'));
  assert.ok(openHtml.indexOf('placeholder="Search abilities..."') < openHtml.indexOf("data-picker-card="));
  addFind("LINE");
  const filtered = unitPage(DEMO, false, null);
  assert.ok(filtered.includes('data-act="g:add:basic-attack"') && filtered.includes('hidden>') && filtered.includes('data-picker-empty hidden>'));
  addFind("zzznope");
  assert.ok(unitPage(DEMO, false, null).includes('data-picker-empty>No abilities match your search.'));
  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
  assert.ok(css.includes(".card[hidden], .ability-add[hidden], .picker-empty[hidden] { display: none; }"));
  await unitClick("g:close", host, io);
  assert.equal(addOpen(), false);
  assert.ok(unitPage(DEMO, false, null).includes('data-studio="unit"'));
});
test("U-2a Pick/Add & Remove wire through MakerCommand Undo/Redo + Changed · Undo toast", async () => {
  rememberAbility(SETUP_SKEL);
  const io = await seededIo();
  bindUnits("u2a-add");
  openUnit(KNIGHT);
  let host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
  await unitClick("g:open", host, io);
  const addHit = await unitClick("g:add:line-shot", host, io);
  assert.equal(addHit.toast, "Changed · Undo");
  assert.equal(addOpen(), false);
  host = { files: addHit.files, rev: addHit.rev, readOnly: false, dirty: addHit.dirty };
  const afterAdd = unitPage(host.files, false, null);
  assert.ok(afterAdd.includes("data-abilities-tab") && afterAdd.includes("Line Shot") && afterAdd.includes('data-just-added="true"'));
  const undoHit = await unitClick("u:undo", host, io);
  assert.equal(unitPage(undoHit.files, false, null).includes("Line Shot"), false);
  const redoHit = await unitClick("u:redo", { files: undoHit.files, rev: undoHit.rev, readOnly: false, dirty: undoHit.dirty }, io);
  const redone = unitPage(redoHit.files, false, null);
  assert.equal(redoHit.toast, "Changed · Undo");
  const dropMatch = /data-act="(a:drop:[^"]+)"[^>]*aria-label="Remove Line Shot/.exec(redone);
  assert.ok(dropMatch !== null && dropMatch[1] !== undefined);
  const dropHit = await unitClick(dropMatch[1], { files: redoHit.files, rev: redoHit.rev, readOnly: false, dirty: redoHit.dirty }, io);
  assert.equal(dropHit.toast, "Changed · Undo");
  assert.equal(unitPage(dropHit.files, false, null).includes("Line Shot"), false);
  const undropHit = await unitClick("u:undo", { files: dropHit.files, rev: dropHit.rev, readOnly: false, dirty: dropHit.dirty }, io);
  assert.ok(unitPage(undropHit.files, false, null).includes("Line Shot"));
  addShut();
});
test("U-2a Scroll preservation across Ability Picker round-trip & U-1a/U-1b tabs intact", async () => {
  resetStudioScroll();
  const makeRoot = (kind: string, unit: string, tab: string, bodyTop: number): { root: ScrollNode; body: ScrollNode } => {
    const inner: ScrollNode = { scrollTop: 0, getAttribute: (n) => (n === "data-unit" ? unit : n === "data-tab" ? tab : null) };
    const body: ScrollNode = { scrollTop: bodyTop };
    const sheet: ScrollNode = { scrollTop: 0, getAttribute: (n) => (n === "data-studio" ? kind : null), querySelector: (s) => (s === ".studio-body" ? body : s === ".studio-body > .body" ? inner : null) };
    return { root: { scrollTop: 0, querySelector: (s) => (s === "section.sheet.studio" ? sheet : null) }, body };
  };
  const snap1 = captureStudioScroll(makeRoot("unit", KNIGHT, "abilities", 180).root);
  const snap2 = captureStudioScroll(makeRoot("ability-picker", "", "", 0).root);
  assert.ok(snap1 !== null && snap2 !== null);
  const returned = makeRoot("unit", KNIGHT, "abilities", 0);
  assert.equal(restoreStudioScroll(returned.root, snap2), true);
  assert.equal(returned.body.scrollTop, 180);
  bindUnits("u2a-keep");
  openUnit(KNIGHT);
  await unitClick("u:tab:art", { files: DEMO, rev: 1, readOnly: false, dirty: false }, await seededIo());
  assert.ok(unitPage(DEMO, false, null).includes("data-art-tab") && unitPage(DEMO, false, null).includes("data-stage-preview"));
});
