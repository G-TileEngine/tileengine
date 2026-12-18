import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { prefix } from "../../src/editor/project/home.ts";
import { asWrites } from "../../src/editor/project/save.ts";
import { lookPixels, pieceLook } from "../../src/runtime/render/fx-look.ts";
import type { FxPiece, LiveFx } from "../../src/runtime/render/index.ts";
import { createSceneLink, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
import { effectsAct, effectsSheet } from "../../tools/maker/effects.ts";
import { PLAY_RAMPS, SWATCHES } from "../../tools/maker/fx-preview.ts";
import { commitWrites, memoryStore } from "../../tools/maker/store.ts";
import { CHIP_RAMPS, dress, FLAME_RAMP } from "../../tools/play-stage/looks.ts";
import { loadFixture } from "./demo-fixture.ts";

const CHIPS = ["grass", "dirt", "stone", "water", "fire", "frost", "holy", "venom"];
const MIDDLE: Readonly<Record<string, string>> = { grass: "#486624", dirt: "#906338", stone: "#56565c", water: "#2a5d8a", fire: "#e8762a", frost: "#2270b2", holy: "#c88a2c", venom: "#3c8424" };
const AT = "2026-12-18T05:00:00.000Z", PID = "project_01JDAP00000000000000000005";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const spark: FxPiece = { at: 0, ms: 600, sheet: { id: "spark", columns: 1, fw: 8, fh: 8 }, kind: "stamp" };
const fx = (over: Partial<LiveFx> = {}): LiveFx => ({ id: "e1", castMs: 1000, caster: "a", target: "b", pieces: [spark], ...over });
const world = (effects: LiveFx[]): SceneWorld => ({ cols: 10, rows: 6, tileW: 16, tileH: 16, mapSeed: 3, assets: { hero: { sheet: { id: "hero-sheet", columns: 1, fw: 16, fh: 16 } } }, layers: [], units: [{ id: "a", sprite: "hero", at: { c: 2, r: 2 }, offset: null, facing: "E", alive: true, action: "idle" }, { id: "b", sprite: "hero", at: { c: 5, r: 2 }, offset: null, facing: "W", alive: true, action: "idle" }], objects: [], overlays: [], effects, style: { ramps: CHIP_RAMPS } });
const looks = (e: LiveFx, t = 1250): (string | undefined)[] => createSceneLink().scene(world([e]), { tMs: t, stepMs: 10 }).overlays.map((o) => o.look);

test("F6b stamp tint: a stamp whose tint_ramp resolves gets tn# with the ramp's middle stop, after the turn and before hit-white and outline", () => {
  for (const k of CHIPS) assert.deepEqual(looks(fx({ tint_ramp: k })), ["tn" + MIDDLE[k]], k);
  assert.deepEqual(looks(fx({ pieces: [{ ...spark, tint_ramp: "frost" }] })), ["tn#2270b2"]);
  assert.deepEqual(looks(fx({ tint_ramp: "frost", pieces: [{ ...spark, angle: 90, outline: "on" }] })), ["r4|tn#2270b2|ol#0c1c3e"]);
  assert.equal(pieceLook(8, 8, "on", undefined, undefined, ["#111111", "#222222", "#333333"], false, "white", true), "tn#222222|hw:white|ol#111111");
});

test("F6b stamp tint: no tint_ramp, an unresolved ramp (rock, bloom), and pieces that are not stamps get no tn# tag", () => {
  assert.deepEqual(looks(fx()), [undefined]);
  assert.deepEqual(looks(fx({ tint_ramp: "rock" })), [undefined]);
  assert.deepEqual(looks(fx({ tint_ramp: "bloom" })), [undefined]);
  assert.deepEqual(looks(fx({ tint_ramp: "frost", pieces: [{ ...spark, kind: "straight" }] })), [undefined]);
  assert.deepEqual(looks(fx({ tint_ramp: "frost", pieces: [{ ...spark, kind: "swerve", outline: "on" }] })), ["ol#0c1c3e"]);
  const plain: FxPiece = { at: 0, ms: 600, sheet: spark.sheet };
  assert.deepEqual(looks(fx({ tint_ramp: "frost", pieces: [plain] })), [undefined]);
});

test("F6b lookPixels: a tn# tag recolours every opaque pixel of the frame and keeps transparent pixels clear", () => {
  const src = { w: 2, h: 1, data: new Uint8ClampedArray([246, 192, 74, 255, 9, 9, 9, 0]) };
  const got = lookPixels("spark~fx0~2x1~tn#2270b2", () => src, undefined);
  assert.ok(got !== undefined);
  assert.deepEqual([...got.data], [0x22, 0x70, 0xb2, 255, 9, 9, 9, 0]);
  const both = lookPixels("spark~fx0~2x1~tn#2270b2|hw:white", () => src, undefined);
  assert.deepEqual([...(both?.data ?? [])].slice(0, 4), [255, 255, 255, 255]);
});

test("F6b ramps: Test and the preview share one table of the 8 chip ramps; fire stays Test's own ramp", () => {
  assert.deepEqual(Object.keys(CHIP_RAMPS).sort(), [...CHIPS].sort());
  assert.equal(PLAY_RAMPS, CHIP_RAMPS);
  assert.equal(SWATCHES, CHIP_RAMPS);
  assert.deepEqual(CHIP_RAMPS["fire"], [...FLAME_RAMP]);
  const grid = { cols: 4, rows: 4, tileTypeAt: () => ({ id: "grass" }) };
  assert.equal(dress(grid).style.ramps, CHIP_RAMPS);
  for (const k of CHIPS) assert.equal(CHIP_RAMPS[k]?.[(CHIP_RAMPS[k].length - 1) >> 1], MIDDLE[k], k);
});

test("F6b preview load: the maker's preview asks the scene link for look pictures (tinted, outlined, hit-white)", () => {
  const src = readFileSync(new URL("../../tools/maker/fx-strip.ts", import.meta.url), "utf8");
  assert.match(src, /fxPx\(id\) \?\? pixelsOf\(RASTERS\[id\]\) \?\? link\.pixels\(id\)/);
});

test("F6b chips (UX Option 1): the Effects colour row shows exactly the 8 chips with a defined ramp, no rock or bloom", async () => {
  const text: Record<string, string> = {};
  for (const [k, v] of Object.entries(loadFixture())) {
    if (isObj(v)) {
      text[k] = JSON.stringify(v);
    }
  }
  const store = memoryStore();
  assert.equal((await commitWrites(store, prefix(PID), asWrites(text))).ok, true);
  const io = { store, id: PID, now: AT, bytes: () => new Uint8Array(16).fill(5) };
  const hit = await effectsAct("e:new", { files: text, rev: 1, readOnly: false, dirty: false }, io);
  const sheet = effectsSheet(hit.files, false);
  const chips = [...sheet.matchAll(/data-act="k:pick:tint_ramp:(\w+)"/g)].map((m) => m[1] ?? "");
  assert.deepEqual([...chips].sort(), [...CHIPS].sort());
  const sw = [...sheet.matchAll(/data-ramp="(\w+)"/g)].map((m) => m[1] ?? "");
  assert.deepEqual([...sw].sort(), [...CHIPS].sort());
});
