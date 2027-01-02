import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { bakeRecipe, bakeRecipeClips, CLIP_OFFSET_DEFAULT, clipHitStop, clipOffsets, clipStepOffset, createRecipeAtlasCache, DEFAULT_CLIP_HIT_STOP, RECIPE_ATLAS_CACHE_MAX, RECIPE_ATLAS_CACHE_MAX_BYTES } from "../../src/art/index.ts";
import { readProjectRecipes, RECIPE_MAX_CLIP_BYTES, RECIPE_OVER_BUDGET_FAIL, RECIPE_OVER_BUDGET_SENTINEL } from "../../src/project/read/index.ts";
import { createSceneLink, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
import { bakeRecipesForExport } from "../../tools/export/bake-recipes.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { listProjectRecipes } from "../../tools/maker/sketchbook.ts";
import { memoryStore, movePrefix, readRecipeBlob, readRecipeStream, readTree, type MakerStore, type RecipeBlobLike } from "../../tools/maker/store.ts";
import { assetOf } from "../../tools/play-stage/art.ts";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const ZERO = 0, TILE = 32, ACTION_SHA = "4df0a54c05705dfd514b826e5d54507d7b02be0523d0d97c8c5a680992774172";
const text = (p: string): string => readFileSync(join(ROOT, p), "utf8");
const sha = (b: string | Uint8Array): string => createHash("sha256").update(b).digest("hex");
type Doc = Record<string, unknown>;
const actionDoc = (): Doc => JSON.parse(text("tests/fixtures/w-1b/synthetic-action-clips.json")) as Doc;
const cropRgba = (rgba: Uint8Array, atlasW: number, x: number, y: number, w: number, h: number): Uint8Array => {
  const out = new Uint8Array(w * h * 4);
  for (let row = 0; row < h; row++) {
    out.set(rgba.subarray(((y + row) * atlasW + x) * 4, ((y + row) * atlasW + x + w) * 4), row * w * 4);
  }
  return out;
};

test("W-1b action clips fixture bakes deterministic atlas with slash deduplication, W1-R2a offsets and pixel-exact crops", () => {
  const raw = text("tests/fixtures/w-1b/synthetic-action-clips.json");
  assert.equal(sha(raw), ACTION_SHA);
  const doc = actionDoc(), a = bakeRecipeClips(doc, undefined, ZERO, TILE), b = bakeRecipeClips(doc, undefined, ZERO, TILE);
  if (!a.ok || !b.ok) {
    throw new Error("action atlas bake failed");
  }
  assert.equal(Buffer.compare(a.atlas.rgba, b.atlas.rgba), 0);
  assert.deepEqual([a.atlas.w, a.atlas.h], [168, 28]);
  assert.deepEqual(a.atlas.frames.map((f) => [f.w, f.h]), [[24, 28], [36, 28], [36, 28], [36, 28], [36, 28]]);
  assert.deepEqual(a.atlas.clips.map((c) => c.name), ["idle", "slash", "walk_down"]);
  assert.deepEqual(a.atlas.clips[1], { name: "slash", frames: [1, 2, 1], ms: [90, 120, 110], loop: false, hitStop: "step", offsets: [[-7, 0], [-3, -1], [-6, 0]] });
  const root: Doc = { ...doc }, clips = doc["clips"] as Record<string, Doc>, sf = clips["slash"]?.["frames"] as Doc[], wf = clips["walk_down"]?.["frames"] as Doc[];
  delete root["clips"];
  const seps = [
    bakeRecipe(root, undefined, ZERO, TILE),
    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: sf[0]?.["ops"] }, undefined, ZERO, TILE),
    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: sf[1]?.["ops"] }, undefined, ZERO, TILE),
    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: wf[0]?.["ops"] }, undefined, ZERO, TILE),
    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: wf[1]?.["ops"] }, undefined, ZERO, TILE),
  ];
  for (const [i, fr] of a.atlas.frames.entries()) {
    const sep = seps[i];
    if (sep === undefined || !sep.ok) {
      throw new Error("separate bake failed");
    }
    assert.equal(Buffer.compare(cropRgba(a.atlas.rgba, a.atlas.w, fr.x, fr.y, fr.w, fr.h), sep.baked.rgba), 0);
  }
  assert.equal(JSON.stringify(doc) + "\n", raw);
});

test("W-1b Clip hitStop/offsets runtime helpers, assetOf absence/Law 10 and world-scene §13 warnings", () => {
  const plain = assetOf({ kind: "sprite", frame: { w: 16, h: 16 }, clips: [{ name: "idle", frames: [0, 1], fps: 8 }] }, "s", 32, 16, { w: 16, h: 16, from: "map" });
  const cPlain = plain?.clips?.[0];
  assert.deepEqual([cPlain !== undefined && Object.hasOwn(cPlain, "hitStop"), cPlain !== undefined && Object.hasOwn(cPlain, "offsets")], [false, false]);
  assert.deepEqual(cPlain !== undefined ? clipHitStop(cPlain) : null, { hitStop: DEFAULT_CLIP_HIT_STOP, invalid: false });
  assert.deepEqual(cPlain !== undefined ? clipOffsets(cPlain) : null, { offsets: [CLIP_OFFSET_DEFAULT, CLIP_OFFSET_DEFAULT], invalid: false });
  const stepClip = { name: "slash", frames: [0, 1], hitStop: "step", offsets: [[3, -1], [0, 2]] };
  assert.deepEqual([clipHitStop(stepClip), clipStepOffset(stepClip, 0, false), clipStepOffset(stepClip, 0, true), clipStepOffset(stepClip, 1, true)], [{ hitStop: "step", invalid: false }, [3, -1], [-3, -1], [0, 2]]);
  const badMeta = { kind: "sprite", frame: { w: 16, h: 16 }, clips: [
    { name: "a", frames: [0, 1], hitStop: null, offsets: [[1, 0]] },
    { name: "b", frames: [0], hitStop: "pause", offsets: [[1.5, 0]] },
    { name: "c", frames: [0], hitStop: "freeze", offsets: null },
  ] };
  const badSprite = assetOf(badMeta, "hero", 32, 16, { w: 16, h: 16, from: "map" });
  const badTile = assetOf({ kind: "tileset", tile: { w: 16, h: 16 }, clips: [{ name: "water", frames: [0], hitStop: "bad", offsets: "nope" }] }, "tiles", 32, 16, { w: 16, h: 16, from: "map" });
  if (badSprite === null || badTile === null) {
    throw new Error("assetOf failed");
  }
  const world: SceneWorld = { cols: 2, rows: 2, tileW: 16, tileH: 16, mapSeed: ZERO, assets: { hero: badSprite, tiles: badTile }, layers: [{ tileset: "tiles", aboveUnits: false, visible: true, tiles: [0, 0, 0, 0] }], units: [], objects: [], overlays: [] };
  const link = createSceneLink();
  link.scene(world);
  link.scene(world);
  assert.deepEqual(link.notices.map((n) => `${n.code}:${n.message}`), [
    'clipHitStopInvalid:clip "a" bad hitStop', 'clipOffsetsInvalid:clip "a" bad offsets',
    'clipHitStopInvalid:clip "b" bad hitStop', 'clipOffsetsInvalid:clip "b" bad offsets',
    'clipOffsetsInvalid:clip "c" bad offsets',
  ]);
  assert.deepEqual([badSprite.clips?.[0]?.hitStop, badSprite.clips?.[0]?.offsets, badSprite.clips?.[1]?.hitStop], [null, [[1, 0]], "pause"]);
  const c0 = badSprite.clips?.[0];
  assert.deepEqual(c0 !== undefined ? [clipHitStop(c0).hitStop, clipOffsets(c0).offsets] : [], [DEFAULT_CLIP_HIT_STOP, [CLIP_OFFSET_DEFAULT, CLIP_OFFSET_DEFAULT]]);
});

test("W-1b createRecipeAtlasCache enforces RECIPE_ATLAS_CACHE_MAX=32 LRU, byte cap and buffer isolation", () => {
  assert.deepEqual([RECIPE_ATLAS_CACHE_MAX, RECIPE_ATLAS_CACHE_MAX_BYTES], [32, 32 * 1024 * 1024]);
  const doc = actionDoc(), cache = createRecipeAtlasCache();
  for (let i = 0; i < RECIPE_ATLAS_CACHE_MAX; i++) {
    const r = cache.getOrBake(`r${i}@1`, doc, undefined, ZERO, TILE);
    assert.equal(r.ok, true);
  }
  const hit0 = cache.getOrBake("r0@1", doc, undefined, ZERO, TILE);
  assert.equal(hit0.ok, true);
  if (hit0.ok) {
    const saved = hit0.atlas.rgba[0];
    hit0.atlas.rgba[0] = (saved ?? ZERO) ^ 255;
    const again = cache.getOrBake("r0@1", doc, undefined, ZERO, TILE);
    assert.equal(again.ok && again.atlas.rgba[0] === saved, true);
  }
  cache.getOrBake("r32@1", doc, undefined, ZERO, TILE);
  assert.equal(cache.stats().entries, RECIPE_ATLAS_CACHE_MAX);
  const hitsBefore = cache.stats().hits;
  cache.getOrBake("r0@1", doc, undefined, ZERO, TILE);
  assert.equal(cache.stats().hits, hitsBefore + 1);
  cache.getOrBake("r1@1", doc, undefined, ZERO, TILE);
  assert.equal(cache.stats().hits, hitsBefore + 1);
  const tiny = createRecipeAtlasCache(RECIPE_ATLAS_CACHE_MAX, 20000);
  tiny.getOrBake("a@1", doc, undefined, ZERO, TILE);
  tiny.getOrBake("b@1", doc, undefined, ZERO, TILE);
  assert.equal(tiny.stats().entries, 1);
  tiny.clear();
  assert.deepEqual(tiny.stats(), { hits: 0, misses: 0, entries: 0, bytes: 0 });
});

test("W-1b W1-R1 256 KiB pre-read and pre-parse wiring across Maker store, parseProject, Sketchbook and Export", async () => {
  const overText = "{" + " ".repeat(RECIPE_MAX_CLIP_BYTES + 16) + "BROKEN";
  let rawReadCalled = false;
  const baseStore = memoryStore();
  await baseStore.write("p/project.json", JSON.stringify({ kind: "tile-project", formatVersion: 6, project: { id: "p", name: "P", stages: ["s1"], assets: {} } }));
  await baseStore.write("p/recipes/big@1.json", overText);
  const spyStore: MakerStore = {
    ...baseStore,
    async read(path) {
      if (path.endsWith("big@1.json")) {
        rawReadCalled = true;
      }
      return baseStore.read(path);
    },
    async readBlob(path) {
      if (path.endsWith("big@1.json")) {
        const overBlob = { size: RECIPE_MAX_CLIP_BYTES + 1, arrayBuffer: () => Promise.resolve((rawReadCalled = true, new ArrayBuffer(0))) };
        return overBlob as unknown as Blob;
      }
      return baseStore.readBlob(path);
    },
  };
  const tree = await readTree(spyStore, "p/");
  assert.deepEqual([rawReadCalled, tree["recipes/big@1.json"]], [false, RECIPE_OVER_BUDGET_SENTINEL]);
  const grewBlob: RecipeBlobLike = { size: 100, async arrayBuffer() { return new Uint8Array(RECIPE_MAX_CLIP_BYTES + 1).buffer; } };
  assert.deepEqual(await readRecipeBlob(grewBlob), RECIPE_OVER_BUDGET_FAIL);
  let pulls = 0, cancelled = false;
  const bigStream = { getReader: () => ({ read: () => Promise.resolve({ done: false, value: new Uint8Array((pulls += 1, 100000)) }), cancel: () => Promise.resolve((cancelled = true)) }) };
  assert.deepEqual(await readRecipeStream(bigStream), RECIPE_OVER_BUDGET_FAIL);
  assert.deepEqual([pulls, cancelled], [3, true]);
  const parsed = parseProject({ "project.json": "{}", "recipes/big@1.json": overText });
  assert.equal(parsed.ok, true);
  if (!parsed.ok) {
    throw new Error("parseProject failed");
  }
  assert.deepEqual(parsed.files["recipes/big@1.json"], RECIPE_OVER_BUDGET_FAIL);
  assert.equal(listProjectRecipes(parsed.files).length, 0);
  const unused = readProjectRecipes(parsed.files, { project: { stages: ["s1"] } }, { m1: { objects: [] } }, { s1: { mapRef: "m1" } }, { m1: "maps/m1.json" });
  const used = readProjectRecipes(parsed.files, { project: { stages: ["s1"] } }, { m1: { objects: [{ recipe: { ref: "big@1" } }] } }, { s1: { mapRef: "m1" } }, { m1: "maps/m1.json" });
  assert.deepEqual([unused.rows[0]?.code, unused.rows[0]?.severity, used.rows[0]?.code, used.rows[0]?.severity], ["recipeOverBudget", "warning", "recipeOverBudget", "hard"]);
  const mapJson = JSON.stringify({ objects: [{ recipe: { ref: "big@1" } }] });
  await assert.rejects(() => bakeRecipesForExport({ "project.json": "{}", "maps/m1.json": mapJson, "recipes/big@1.json": overText }, {}, () => true), /Can't build: recipeOverBudget/);
  const noClipsOver = JSON.stringify({ kind: "art-recipe", formatVersion: 2, id: "big", version: 1, name: "Big", size: { w: 16, h: 16 }, ops: [{ op: "put", points: Array.from({ length: 12000 }, () => [0, 0]), mat: "leaf", step: 2 }] });
  await assert.rejects(() => bakeRecipesForExport({ "project.json": "{}", "maps/m1.json": mapJson, "recipes/big@1.json": noClipsOver }, {}, () => true), /Can't build: recipeOverBudget/);
  await movePrefix(baseStore, "p/", "q/");
  assert.equal(await baseStore.read("q/recipes/big@1.json"), overText);
});
