import assert from "node:assert/strict";
import { test } from "node:test";
import { effectRows } from "../../src/editor/effect/list.ts";
import { prefix } from "../../src/editor/project/home.ts";
import { asWrites } from "../../src/editor/project/save.ts";
import { addable, heldEntries } from "../../src/editor/unit/add.ts";
import { WIRED } from "../../src/rules/behaviours/wired.ts";
import { abilityAct, abilityOpen, abilityShut } from "../../tools/maker/ability-panel.ts";
import { addChrome, addClick, addShut } from "../../tools/maker/add-ability.ts";
import { BUNDLED } from "../../tools/maker/catalogue.ts";
import { effectsAct, effectsSheet } from "../../tools/maker/effects.ts";
import { mountPreview, previewBox, previewLive, previewValues, stopPreview, SWATCHES, type MakeDriver } from "../../tools/maker/fx-preview.ts";
import { commitWrites, memoryStore } from "../../tools/maker/store.ts";
import { knobWidget } from "../../tools/maker/widgets.ts";
import { createPlayFx, HOUSE_ATTACK, HOUSE_DOC } from "../../tools/play-stage/fx.ts";
import { FLAME_RAMP } from "../../tools/play-stage/looks.ts";
import { openProject } from "../../tools/play-stage/project.ts";
import { loadFixture, U } from "./demo-fixture.ts";
const B4 = "setup_01JDAT00000000000000000004", B5 = "setup_01JDAT00000000000000000005", AT = "2026-12-17T05:00:00.000Z", PID = "project_01JDAP00000000000000000005";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
function bagOf(): Record<string, Obj> {
  const bag: Record<string, Obj> = {};
  for (const [k, v] of Object.entries(loadFixture())) {
    if (!isObj(v)) continue;
    bag[k] = structuredClone(v);
  }
  return bag;
}
function unitOf(bag: Record<string, Obj>, id: string): Obj {
  const u = bag[`units/${id}.json`];
  assert.ok(u !== undefined, id);
  return u;
}
const count = (html: string, s: string): number => html.split(s).length - 1;
function fxAnswer(files: Record<string, string>, sid: string): unknown {
  const doc = JSON.parse(files[`setups/${sid}.json`] ?? "") as unknown;
  return isObj(doc) && isObj(doc["answers"]) && isObj(doc["answers"]["effect"]) ? doc["answers"]["effect"]["value"] : undefined;
}
test("F5 cards: held abilities show as Added (tap opens them), the goal shows its count, each card has a 5 x 5 mini diagram, and addable is unchanged", () => {
  const bag = bagOf(), archer = unitOf(bag, U.archer), knight = unitOf(bag, U.knight);
  assert.deepEqual(addable(BUNDLED, WIRED, archer, bag), []);
  assert.deepEqual(heldEntries(BUNDLED, WIRED, archer, bag).map((e) => [e.id, e.setupId]), [["basic-attack", B4], ["line-shot", B5]]);
  addClick("g:open", bag, U.archer, "");
  assert.equal(addChrome(bag, archer, false).includes("Attack · 2"), true);
  addClick("g:bin:0", bag, U.archer, "");
  const html = addChrome(bag, archer, false);
  assert.deepEqual([count(html, ">Added<"), html.includes(`data-act="g:have:${B4}"`), html.includes(`data-act="g:have:${B5}"`), count(html, "data-add="), html.includes("Attack · 2"), html.includes("Looks: 10 built-in effects")], [2, true, true, 0, true, true]);
  assert.deepEqual([count(html, 'class="reach-grid mini"'), count(html, 'class="me"'), count(html, '<span class="o')], [2, 2, 48]);
  assert.deepEqual(addClick(`g:have:${B5}`, bag, U.archer, ""), { opened: B5 });
  addClick("g:open", bag, U.knight, "");
  addClick("g:bin:0", bag, U.knight, "");
  const fresh = addChrome(bag, knight, false);
  addShut();
  assert.deepEqual([count(fresh, ">Added<"), count(fresh, "data-add="), fresh.includes("Attack · 2")], [0, 2, true]);
});
test("F5 swatches: each colour chip with a ramp shows it, stop for stop; fire is Test's own ramp; rock and bloom have none", () => {
  const opts = ["grass", "dirt", "stone", "rock", "water", "bloom", "fire", "frost", "holy", "venom"], html = knobWidget({ id: "tint_ramp", label: "Colour", type: "picker", options: opts, swatches: SWATCHES }, "fire");
  const got = [...html.matchAll(/data-ramp="(\w+)" style="background:linear-gradient\(90deg, ([^)]*)\)"/g)].map((m) => [m[1] ?? "", m[2] ?? ""]);
  assert.deepEqual(got.map(([k]) => k), ["grass", "dirt", "stone", "water", "fire", "frost", "holy", "venom"]);
  for (const [k, stops] of got) assert.equal(stops, (SWATCHES[k ?? ""] ?? []).join(", "));
  assert.deepEqual(SWATCHES["fire"], [...FLAME_RAMP]);
  assert.equal(knobWidget({ id: "x", label: "X", type: "picker", options: opts }, "fire").includes("data-ramp"), false);
});
test("F5 Use it on…: one tap sets that ability's Effect to this effect, Used by counts it, and Undo puts the old answer back", async () => {
  const text: Record<string, string> = {};
  for (const [k, v] of Object.entries(bagOf())) text[k] = JSON.stringify(v);
  const store = memoryStore();
  assert.equal((await commitWrites(store, prefix(PID), asWrites(text))).ok, true);
  const io = { store, id: PID, now: AT, bytes: () => new Uint8Array(16).fill(5) }, host = (files: Record<string, string>, rev: number) => ({ files, rev, readOnly: false, dirty: false });
  let hit = await effectsAct("e:new", host(text, 1), io);
  const before = fxAnswer(hit.files, B5), sheet = effectsSheet(hit.files, false);
  assert.deepEqual([sheet.includes("Used by · 0"), sheet.includes("Use it on…"), sheet.includes(`data-act="e:use:${B4}"`), sheet.includes(`data-act="e:use:${B5}"`), count(sheet, "canvas data-fx")], [true, true, true, true, 1]);
  const id = Object.entries(hit.files).filter(([k]) => k.startsWith("effects/") && !(k in text)).map(([, v]) => JSON.parse(v) as unknown).find((d): d is Obj => isObj(d) && d["behaviourId"] === "effect")?.["id"];
  hit = await effectsAct(`e:use:${B5}`, host(hit.files, hit.rev), io);
  const after = effectsSheet(hit.files, false);
  assert.deepEqual([fxAnswer(hit.files, B5), after.includes("Used by · 1"), after.includes(`data-act="e:use:${B5}"`), after.includes(`data-act="e:use:${B4}"`)], [id, true, false, true]);
  const bag = Object.fromEntries(Object.entries(hit.files).map(([k, v]) => [k, JSON.parse(v) as unknown]).filter((e): e is [string, Obj] => isObj(e[1])));
  assert.equal(effectRows(bag).find((r) => r.id === id)?.used, 1);
  hit = await effectsAct("e:undo", host(hit.files, hit.rev), io);
  assert.equal(fxAnswer(hit.files, B5), before);
  await effectsAct("e:close", host(hit.files, hit.rev), io);
});
test("F5 preview values are the values Test plays: the stock looks, a saved effect and a built-in", () => {
  const bag = bagOf(), stock = createPlayFx();
  assert.deepEqual([previewValues(bag, "none", "basic-attack"), previewValues(bag, "none", "line-shot")], [stock.values(HOUSE_ATTACK)?.values, stock.values("line-shot")?.values]);
  const text: Record<string, Obj> = { ...bag, "effects/effect_01JDF500000000000000000001.json": { kind: "behaviour-setup", formatVersion: 3, behaviourId: "effect", id: "effect_01JDF500000000000000000001", name: "Zap", rev: 1, catalogue: { rev: 0 }, createdAt: AT, updatedAt: AT, copiedFrom: null, answers: { shake: { source: "user", value: 2 } }, orphans: {}, history: { cap: 50, baseSeq: 0, ops: [] } } };
  abilityOpen(B5);
  for (const answer of ["effect_01JDF500000000000000000001", "btf-holy-blade"]) {
    const set = abilityAct(`a:fx:${answer}`, text, U.archer);
    assert.ok("bag" in set, answer);
    const docs = openProject(set.bag).docs;
    assert.ok(docs !== null);
    const ref = docs.fxOf?.[`${U.archer}|line-shot`] ?? "";
    assert.deepEqual(previewValues(set.bag, answer, "line-shot"), createPlayFx(docs.effects, undefined, docs.fxBuiltins).values(ref)?.values, answer);
  }
  abilityShut();
});
test("F5 preview: one driver at most; each paint, a paint with no preview, close and hide dispose it; hidden starts none; reduced motion asks for a still", () => {
  const still: boolean[] = [], tally = { made: 0, gone: 0 };
  const make: MakeDriver = (_c, _v, s) => {
    tally.made += 1;
    still.push(s);
    return { start() {}, dispose() {
      tally.gone += 1;
    } };
  };
  const seen = (): number[] => [tally.made, tally.gone, previewLive()];
  const root = { querySelector: (): unknown => ({}) }, empty = { querySelector: (): unknown => null }, g = globalThis as { document?: unknown; matchMedia?: unknown };
  previewBox(HOUSE_DOC);
  mountPreview(root, make);
  mountPreview(root, make);
  assert.deepEqual(seen(), [2, 1, 1]);
  mountPreview(empty, make);
  assert.deepEqual(seen(), [2, 2, 0]);
  mountPreview(root, make);
  stopPreview();
  assert.deepEqual(seen(), [3, 3, 0]);
  g.document = { visibilityState: "hidden" };
  mountPreview(root, make);
  delete g.document;
  assert.deepEqual(seen(), [3, 3, 0]);
  g.matchMedia = () => ({ matches: true });
  mountPreview(root, make);
  stopPreview();
  delete g.matchMedia;
  assert.deepEqual([...seen(), still.at(-1)], [4, 4, 0, true]);
});
