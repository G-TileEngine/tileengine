import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix } from "../../src/editor/project/home.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { captureStudioScroll, restoreStudioScroll, toastSwipeDismiss, TOAST_SWIPE_PX, type ScrollNode } from "../../tools/maker/studio.ts";
import { bindUnits, openUnit, unitCanRedo, unitClick, unitEditing, unitPage, unitSheet, unitTab, unitTail } from "../../tools/maker/units.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const KNIGHT = "unit_01JDAN00000000000000000001";
const ZERO = 0;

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
  for (const [rel, text] of Object.entries(DEMO)) {
    await store.write(`${prefix("proj_u1a")}${rel}`, text);
  }
  return { store, id: "proj_u1a", now: "2026-12-25T23:00:00Z", bytes: (): Uint8Array => new Uint8Array(16).fill(3) };
}

test("U-1a Units list: whole-card tap, no chevron or Tap card to edit, menu puts Edit above Delete", async () => {
  bindUnits("u1a-list");
  const tail = unitTail(DEMO, false);
  assert.match(tail, /<div data-act="u:open:[^"]+" class="card"><span class="thumb"/);
  assert.equal(tail.includes("Tap card to edit") || tail.includes("M9 6l6 6-6 6"), false);
  const io = await seededIo();
  const host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
  await unitClick(`u:menu:${KNIGHT}`, host, io);
  const menu = unitSheet();
  assert.ok(menu.indexOf(`data-act="u:open:${KNIGHT}"`) >= ZERO && menu.indexOf('data-act="u:delete"') > menu.indexOf(`data-act="u:open:${KNIGHT}"`));
  await unitClick(`u:open:${KNIGHT}`, host, io);
  assert.equal(unitEditing() && unitSheet() === "", true);
});

test("U-1a Unit sheet: Abilities default, Stats switches in readOnly, single sheet, zero Coming soon", async () => {
  bindUnits("u1a-tabs");
  openUnit(KNIGHT);
  assert.equal(unitTab(), "abilities");
  const abilHtml = unitPage(DEMO, false, null);
  assert.equal([...abilHtml.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
  assert.ok(abilHtml.includes('aria-selected="true" data-act="u:tab:abilities"'));
  assert.equal(abilHtml.includes("Coming soon") || abilHtml.includes('class="stat-row"'), false);
  assert.ok(abilHtml.includes('data-act="u:tab:art"'));
  await unitClick("u:tab:stats", { files: DEMO, rev: 1, readOnly: true, dirty: false }, await seededIo());
  assert.equal(unitTab(), "stats");
  const statHtml = unitPage(DEMO, false, null);
  assert.ok(statHtml.includes('aria-selected="true" data-act="u:tab:stats"') && statHtml.includes('class="stat-row"'));
});

test("U-1a Stats inline reset: ↺ resets via MakerCommand Undo/Redo and emits Changed · Undo", async () => {
  bindUnits("u1a-stats");
  openUnit(KNIGHT);
  const io = await seededIo();
  let host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
  await unitClick("u:tab:stats", host, io);
  const setHit = await unitClick("u:stat:unit_hp:18", host, io);
  assert.equal(setHit.toast, "Changed · Undo");
  host = { files: setHit.files, rev: setHit.rev, readOnly: false, dirty: setHit.dirty };
  assert.ok(unitPage(host.files, false, null).includes('data-act="u:reset:unit_hp"') && unitPage(host.files, false, null).includes(">↺</button>"));
  const resetHit = await unitClick("u:reset:unit_hp", host, io);
  assert.equal(resetHit.toast, "Changed · Undo");
  host = { files: resetHit.files, rev: resetHit.rev, readOnly: false, dirty: resetHit.dirty };
  assert.equal(unitPage(host.files, false, null).includes('data-act="u:reset:unit_hp"'), false);
  const undoHit = await unitClick("u:undo", host, io);
  assert.equal(unitEditing() && unitCanRedo(), true);
  assert.ok(unitPage(undoHit.files, false, null).includes('data-act="u:reset:unit_hp"'));
  const redoHit = await unitClick("u:redo", { files: undoHit.files, rev: undoHit.rev, readOnly: false, dirty: undoHit.dirty }, io);
  assert.equal(redoHit.toast, "Changed · Undo");
  assert.equal(unitPage(redoHit.files, false, null).includes('data-act="u:reset:unit_hp"'), false);
});

test("U-1a Bottom toast & scroll preservation: solid hit-box, swipe threshold, scrollTop kept on edit", () => {
  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
  assert.ok(css.includes(".toast { pointer-events: auto;") && css.includes("bottom: calc(16px + env(safe-area-inset-bottom));"));
  assert.ok(home.includes("toastSwipeDismiss(") && home.includes("syncToast()"));
  assert.equal(toastSwipeDismiss(10, 8), false);
  assert.equal(toastSwipeDismiss(TOAST_SWIPE_PX, ZERO) && toastSwipeDismiss(-TOAST_SWIPE_PX, ZERO) && toastSwipeDismiss(ZERO, TOAST_SWIPE_PX), true);
  const makeTree = (unit: string, tab: string, innerTop: number): { root: ScrollNode; inner: ScrollNode } => {
    const inner: ScrollNode = { scrollTop: innerTop, getAttribute: (k) => (k === "data-unit" ? unit : k === "data-tab" ? tab : null) };
    const body: ScrollNode = { scrollTop: ZERO };
    const sheet: ScrollNode = { scrollTop: ZERO, getAttribute: (k) => (k === "data-studio" ? "unit" : null), querySelector: (sel) => (sel === ".studio-body" ? body : sel === ".studio-body > .body" ? inner : null) };
    return { root: { scrollTop: ZERO, querySelector: (sel) => (sel === "section.sheet.studio" ? sheet : null) }, inner };
  };
  const snap = captureStudioScroll(makeTree(KNIGHT, "abilities", 210).root);
  const same = makeTree(KNIGHT, "abilities", ZERO);
  assert.equal(restoreStudioScroll(same.root, snap) && same.inner.scrollTop === 210, true);
  const other = makeTree(KNIGHT, "stats", ZERO);
  assert.equal(restoreStudioScroll(other.root, snap) === false && other.inner.scrollTop === ZERO, true);
});
