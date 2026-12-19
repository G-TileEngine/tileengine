import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { bakeRecipe, resolveParams, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
import { prefix } from "../../src/editor/project/home.ts";
import { encodePngDataUrl, recipeArtRows } from "../../src/editor/stage/recipe-art.ts";
import { readRecipeDoc } from "../../src/project/read/recipe.ts";
import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
import { recipeObjectPicture } from "../../tools/maker/recipe-pictures.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { openSaved } from "../../tools/maker/test-launch.ts";
import { createPlay } from "../../tools/play-stage/board.ts";
import { openProject } from "../../tools/play-stage/project.ts";
import { loadFixture } from "./demo-fixture.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const MAP = "maps/map_01JDAM00000000000000000001.json", STAGE = "stage_01JDAS00000000000000000001";
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const MOSS_DOC = JSON.parse(readFileSync(join(root, "data/recipes/moss-crate@1.json"), "utf8")) as Record<string, unknown>;
const demoWithRecipe = (tile?: number, extra: Record<string, unknown> = {}): Record<string, unknown> => {
  const files: Record<string, unknown> = { ...(structuredClone(loadFixture()) as Record<string, unknown>), "recipes/moss-crate@1.json": structuredClone(MOSS_DOC), ...extra };
  const map = files[MAP] as Record<string, unknown>;
  if (tile !== undefined) {
    map["tile"] = { w: tile, h: tile };
  }
  (map["objects"] as unknown[]).push({ id: "mc_1", recipe: { ref: "moss-crate@1" }, at: { c: 1, r: 1 }, footprint: { w: 1, h: 1 }, blocks: false });
  return files;
};

test("RE1e carried resolveParams: declared __proto__ param honors default and explicit own value without prototype interference", () => {
  const params = JSON.parse('{"__proto__":{"type":"int","default":2,"min":0,"max":3}}') as NonNullable<ArtRecipe["params"]>;
  const rec: ArtRecipe = { kind: "art-recipe", formatVersion: 1, id: "p-test", version: 1, name: "P", size: { w: 4, h: 4 }, params, ops: [{ op: "put", points: [[1, 1]], mat: "leaf", step: 5, when: { param: "__proto__", eq: 3 } }] };
  const def = resolveParams(rec, {}), ov = resolveParams(rec, JSON.parse('{"__proto__":3}') as Record<string, number>);
  assert.deepEqual([def.warnings.length, def.resolved["__proto__"], ov.warnings.length, ov.resolved["__proto__"]], [0, 2, 0, 3]);
  const bDef = bakeRecipe(rec, {}, 0, 32), bOv = bakeRecipe(rec, JSON.parse('{"__proto__":3}') as Record<string, number>, 0, 32);
  assert.equal(bDef.ok && bOv.ok, true);
  if (bDef.ok && bOv.ok) {
    assert.notEqual(Buffer.compare(bDef.baked.rgba, bOv.baked.rgba), 0);
  }
});

test("RE1e moss-crate@1 showcase fixture matches UX rulings and pinned SHA at tile 32, scales zero-crop at tile 48", () => {
  assert.equal(readRecipeDoc(MOSS_DOC, "moss-crate", 1).ok && validateArtRecipe(MOSS_DOC).ok, true);
  const r32 = bakeRecipe(MOSS_DOC, undefined, undefined, 32), r48 = bakeRecipe(MOSS_DOC, undefined, undefined, 48);
  assert.equal(r32.ok && r48.ok, true);
  if (!r32.ok || !r48.ok) return;
  assert.deepEqual([r32.baked.w, r32.baked.h, r32.baked.k, r32.baked.shadow.length > 0], [19, 27, 1.3, true]);
  assert.equal(createHash("sha256").update(r32.baked.rgba).digest("hex"), MOSS_SHA);
  assert.deepEqual([r48.baked.w, r48.baked.h, r48.baked.foot], [27, 40, [14, 39]]);
});

test("RE1e Test/runtime draws recipe objects with exact baked pixels, anchor, shadow, and zero per-frame rebake", () => {
  const opened = openProject(demoWithRecipe(32));
  assert.ok(opened.docs !== null);
  const play = createPlay(opened.docs), s1 = play.scene(), s2 = play.scene();
  const obj = s1.objects.find((o) => o.assetId.startsWith("recipe:"));
  assert.ok(obj !== undefined);
  const asset = s1.assets[obj.assetId], px1 = play.pixels(obj.assetId), px2 = play.pixels(obj.assetId);
  assert.ok(asset !== undefined && px1 !== undefined && px1 === px2);
  assert.equal(s1.objects, s2.objects);
  assert.deepEqual([asset.sheet.fw, asset.sheet.fh, asset.sheet.anchor, (asset.shadow?.length ?? 0) > 0], [19, 27, { x: 10, y: 26, units: "px" }, true]);
  assert.equal(createHash("sha256").update(px1.data).digest("hex"), MOSS_SHA);
});

test("RE1e Test/runtime passes resolveRecipeTile(map, settings) so tile 48 bakes 27x40 foot [14,39]", () => {
  const opened = openProject(demoWithRecipe(48));
  assert.ok(opened.docs !== null);
  const play = createPlay(opened.docs), scene = play.scene(), obj = scene.objects.find((o) => o.assetId.startsWith("recipe:"));
  assert.ok(obj !== undefined);
  const asset = scene.assets[obj.assetId], px = play.pixels(obj.assetId);
  assert.deepEqual([asset?.sheet.fw, asset?.sheet.fh, asset?.sheet.anchor, px?.w, px?.h], [27, 40, { x: 14, y: 39, units: "px" }, 27, 40]);
});

test("RE1e Editor<->Test parity smoke: matching baked PNG/pixels, geometry, foot anchor, and SceneLink draw at tile 32 and 48", () => {
  for (const tile of [32, 48] as const) {
    const files = demoWithRecipe(tile), map = files[MAP] as Record<string, unknown>;
    const edHtml = recipeObjectPicture(files, map, { ref: "moss-crate@1" }, 1, { x: 0, y: 0 });
    const edUrl = edHtml.match(/url\((data:image\/png;base64,[^)]+)\)/)?.[1];
    const opened = openProject(files);
    assert.ok(edUrl !== undefined && opened.docs !== null);
    const play = createPlay(opened.docs), world = play.scene(), obj = world.objects.find((o) => o.assetId.startsWith("recipe:"));
    assert.ok(obj !== undefined);
    const px = play.pixels(obj.assetId);
    assert.ok(px !== undefined);
    assert.equal(edUrl, encodePngDataUrl(px.w, px.h, new Uint8Array(px.data)));
    const link = createSceneLink((id) => play.pixels(id)), rs = link.scene(world, { tMs: 0, stepMs: 16 });
    assert.equal(rs.standing.some((d) => d.kind === "object" && d.sheet.id === obj.assetId), true);
  }
});

test("RE1e recipeArtRows Test-gate wiring: blocks used bad-palette/base recipe, allows unused or off-stage bad recipe", async () => {
  const badPal = { ...MOSS_DOC, ops: [{ op: "put", points: [[0, 0]], mat: "missing", step: 1 }] };
  const badBase = { ...MOSS_DOC, id: "crate-bad", ops: [{ op: "base", id: "nope" }] };
  const writeProj = async (id: string, files: Record<string, unknown>) => {
    const store = memoryStore();
    for (const [k, v] of Object.entries(files)) await store.write(`${prefix(id)}${k}`, typeof v === "string" ? v : JSON.stringify(v));
    return store;
  };
  const blockedFiles = demoWithRecipe(32, { "recipes/moss-crate@1.json": badPal });
  const sBlock = await writeProj("re1e_blk", blockedFiles);
  const resBlock = await openSaved({ store: sBlock, id: "re1e_blk", from: "stage", stageId: STAGE, start: () => undefined });
  assert.equal(resBlock.ok, false);
  if (!resBlock.ok) {
    assert.equal(resBlock.lines.some((l) => l.includes("art recipe")), true);
  }
  const okFiles = demoWithRecipe(32, { "recipes/crate-bad@1.json": badBase });
  const sOk = await writeProj("re1e_ok", okFiles);
  let started = false;
  const resOk = await openSaved({ store: sOk, id: "re1e_ok", from: "stage", stageId: STAGE, start: () => (started = true) });
  assert.deepEqual([resOk.ok, started], [true, true]);
  const cleanStage = { ...(blockedFiles[`stages/${STAGE}.json`] as Record<string, unknown>), id: "stage_clean", name: "Clean", mapRef: "map_clean" };
  const cleanMap = { ...(blockedFiles[MAP] as Record<string, unknown>), id: "map_clean", objects: [] };
  const twoStage = { ...blockedFiles, "stages/stage_clean.json": cleanStage, "maps/map_clean.json": cleanMap };
  assert.equal(recipeArtRows(twoStage, "stage_clean").every((r) => r.severity === "warning"), true);
  const sTwo = await writeProj("re1e_two", twoStage);
  let startedTwo = false;
  const resTwo = await openSaved({ store: sTwo, id: "re1e_two", from: "stage", stageId: "stage_clean", start: () => (startedTwo = true) });
  assert.deepEqual([resTwo.ok, startedTwo], [true, true]);
});
