import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix } from "../../src/editor/project/home.ts";
import { loadPictures } from "../../tools/maker/map-pictures.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { bindUnits, openUnit, unitClick, unitPage, unitTab } from "../../tools/maker/units.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const KNIGHT = "unit_01JDAN00000000000000000001";
const CRATE = "unit_01JDAN00000000000000000006";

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
  const folder = prefix("proj_u1b");
  for (const [rel, text] of Object.entries(DEMO)) {
    await store.write(`${folder}${rel}`, text);
  }
  const assets = join(root, "data/templates/demo.tileproj/assets");
  for (const name of readdirSync(assets)) {
    await store.writeBytes(`${folder}assets/${name}`, new Uint8Array(readFileSync(join(assets, name))));
  }
  await loadPictures(store, folder, DEMO, () => "blob:u1b");
  return { store, id: "proj_u1b", now: "2026-12-26T02:00:00Z", bytes: (): Uint8Array => new Uint8Array(16).fill(4) };
}

test("U-1b Preview-on-stage card: linked sprite and sprite null fallback, pixelated, no null text", async () => {
  await seededIo();
  bindUnits("u1b-preview");
  openUnit(KNIGHT);
  const linked = unitPage(DEMO, false, null);
  assert.equal(unitTab(), "abilities");
  assert.ok(linked.includes("data-stage-preview") && linked.includes("Preview on stage"));
  assert.ok(linked.includes("stage-sprite") && linked.includes("background:url("));
  assert.ok(linked.includes("stage-floor"));
  assert.equal(linked.includes(">null<") || linked.includes("Coming soon"), false);
  openUnit(CRATE);
  const bare = unitPage(DEMO, false, null);
  assert.ok(bare.includes("data-stage-preview") && bare.includes("unit-token"));
  assert.equal(bare.includes("stage-sprite") || bare.includes(">null<") || bare.includes("<img"), false);
  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
  assert.ok(css.includes("image-rendering: pixelated") && css.includes(".stage-swatch"));
});

test("U-1b Art tab: third tab, Abilities stays default, linked metadata and sprite null fallback", async () => {
  const io = await seededIo();
  const host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
  bindUnits("u1b-art");
  openUnit(KNIGHT);
  const home = unitPage(DEMO, false, null);
  assert.ok(home.includes('data-act="u:tab:abilities"') && home.includes('data-act="u:tab:stats"') && home.includes('data-act="u:tab:art"'));
  assert.ok(home.includes('aria-selected="true" data-act="u:tab:abilities"'));
  assert.equal([...home.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
  await unitClick("u:tab:art", { ...host, readOnly: true }, io);
  assert.equal(unitTab(), "art");
  const art = unitPage(DEMO, false, null);
  assert.ok(art.includes('data-art-tab') && art.includes("Sprite: knight-32") && art.includes("Linked asset: asset_341db3a88e232227"));
  assert.ok(art.includes("36×48 px") && art.includes("stage-sprite"));
  assert.equal(art.includes("Coming soon") || art.includes("Clear sprite") || art.includes("Import image"), false);
  openUnit(CRATE);
  await unitClick("u:tab:art", host, io);
  const fallback = unitPage(DEMO, false, null);
  assert.ok(fallback.includes("No custom sprite linked — using default token") && fallback.includes("unit-token"));
  assert.equal(fallback.includes("Coming soon") || fallback.includes(">null<") || fallback.includes("Linked asset:"), false);
  const artButtons = fallback.slice(fallback.indexOf("data-art-tab"));
  assert.equal(artButtons.includes("<button"), false);
});

test("U-1b keeps U-1a Stats reset, Changed · Undo, and scroll key across tabs", async () => {
  const io = await seededIo();
  bindUnits("u1b-keep");
  openUnit(KNIGHT);
  let host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
  await unitClick("u:tab:stats", host, io);
  const setHit = await unitClick("u:stat:unit_hp:18", host, io);
  assert.equal(setHit.toast, "Changed · Undo");
  host = { files: setHit.files, rev: setHit.rev, readOnly: false, dirty: setHit.dirty };
  assert.ok(unitPage(host.files, false, null).includes('data-act="u:reset:unit_hp"'));
  const resetHit = await unitClick("u:reset:unit_hp", host, io);
  assert.equal(resetHit.toast, "Changed · Undo");
  host = { files: resetHit.files, rev: resetHit.rev, readOnly: false, dirty: resetHit.dirty };
  const undoHit = await unitClick("u:undo", host, io);
  assert.ok(unitPage(undoHit.files, false, null).includes('data-act="u:reset:unit_hp"'));
  await unitClick("u:tab:art", { files: undoHit.files, rev: undoHit.rev, readOnly: false, dirty: undoHit.dirty }, io);
  assert.equal(unitTab(), "art");
  assert.ok(unitPage(undoHit.files, false, null).includes("data-stage-preview"));
  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
  assert.ok(css.includes(".toast { pointer-events: auto;") && home.includes("restoreStudioScroll("));
});
