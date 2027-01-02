import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { bakeRecipe, bakeRecipeClips, lintRecipe, packShelf, rollVariants } from "../../src/art/index.ts";
import { checkRecipeInput, parseRecipeFile, readRecipeDoc, RECIPE_MAX_CLIP_BYTES, RECIPE_MAX_FILE_BYTES } from "../../src/project/read/recipe.ts";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const ZERO = 0, TILE = 32;
const CLIPS_SHA = "aa2b4d2a6ed61a132bbc41ee453957f5266dd786541b2eab25caa598a42cb13d";
const NOCLIPS_SHA = "8e6228eaf7b270643a56922f8be2f611f9386fc1fe4a781a36170d6817bf54cf";
const text = (p: string): string => readFileSync(join(ROOT, p), "utf8");
const sha = (b: string | Uint8Array): string => createHash("sha256").update(b).digest("hex");
type Doc = Record<string, unknown>;
const clipsDoc = (): Doc => JSON.parse(text("tests/fixtures/w-1a/synthetic-clips.json")) as Doc;
const noClipsDoc = (): Doc => JSON.parse(text("tests/fixtures/w-1a/synthetic-noclips.json")) as Doc;
const cropRgba = (rgba: Uint8Array, atlasW: number, x: number, y: number, w: number, h: number): Uint8Array => {
  const out = new Uint8Array(w * h * 4);
  for (let row = 0; row < h; row++) {
    out.set(rgba.subarray(((y + row) * atlasW + x) * 4, ((y + row) * atlasW + x + w) * 4), row * w * 4);
  }
  return out;
};

test("W-1a synthetic two-clip fixture bakes one atlas with pixel-exact frames and W1-R2a offsets", () => {
  assert.equal(sha(text("tests/fixtures/w-1a/synthetic-clips.json")), CLIPS_SHA);
  assert.equal(sha(text("tests/fixtures/w-1a/synthetic-noclips.json")), NOCLIPS_SHA);
  const doc = clipsDoc(), a = bakeRecipeClips(doc, undefined, ZERO, TILE), b = bakeRecipeClips(doc, undefined, ZERO, TILE);
  assert.equal(a.ok && b.ok, true);
  if (!a.ok || !b.ok) {
    throw new Error("atlas bake failed");
  }
  assert.equal(Buffer.compare(a.atlas.rgba, b.atlas.rgba), 0);
  assert.deepEqual(a.atlas.frames.map((f) => [f.w, f.h]), [[24, 28], [36, 28], [36, 28]]);
  assert.deepEqual([a.atlas.w, a.atlas.h], [96, 28]);
  assert.deepEqual(a.atlas.clips[0], { name: "idle", frames: [0], fps: 4, loop: true });
  assert.deepEqual(a.atlas.clips[1], { name: "walk_down", frames: [1, 2], ms: [150, 150], loop: true, offsets: [[-6, 0], [-5, -1]] });
  const noLoop = clipsDoc(), nl = Object.values(noLoop["clips"] as Record<string, Doc>);
  nl.forEach((clip) => delete clip["loop"]);
  const lr = bakeRecipeClips(noLoop, undefined, ZERO, TILE);
  nl.forEach((clip) => Object.assign(clip, { loop: false }));
  const stopped = bakeRecipeClips(noLoop, undefined, ZERO, TILE);
  assert.deepEqual([lr, stopped].map((r) => r.ok ? r.atlas.clips.map((c) => c.loop) : []), [[true, true], [false, false]]);
  const root: Doc = { ...doc }, walkFrames = ((doc["clips"] as Doc)["walk_down"] as Doc)["frames"] as Doc[];
  delete root["clips"];
  const seps = [
    bakeRecipe(root, undefined, ZERO, TILE),
    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: walkFrames[0]?.["ops"] }, undefined, ZERO, TILE),
    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: walkFrames[1]?.["ops"] }, undefined, ZERO, TILE),
  ];
  for (const [i, fr] of a.atlas.frames.entries()) {
    const sep = seps[i];
    if (sep === undefined || !sep.ok) {
      throw new Error("separate bake failed");
    }
    assert.equal(Buffer.compare(cropRgba(a.atlas.rgba, a.atlas.w, fr.x, fr.y, fr.w, fr.h), sep.baked.rgba), 0);
  }
});

test("W-1a accepts CN-043 clip foot, ms array, absent frame ops, and frame params, and deduplicates frames", () => {
  const doc = clipsDoc(), clips = doc["clips"] as Doc, idle = clips["idle"] as Doc, wd = clips["walk_down"] as Doc;
  doc["params"] = { tint: { type: "ramp", default: "gold" } };
  idle["foot"] = [10, 20];
  idle["frames"] = [{ params: {} }, { params: { tint: "steel" } }];
  wd["ms"] = [120, 180];
  assert.equal(readRecipeDoc(doc).ok, true);
  const res = bakeRecipeClips(doc, undefined, ZERO, TILE);
  assert.equal(res.ok, true);
  if (!res.ok) {
    throw new Error("cn043 forms bake failed");
  }
  assert.deepEqual(res.atlas.clips[0]?.offsets, [[2, 6], [2, 6]]);
  assert.deepEqual(res.atlas.clips[1]?.ms, [120, 180]);
  for (const arr of [[150], [150, 150, 150]]) {
    const m = clipsDoc(), mw = (m["clips"] as Doc)["walk_down"] as Doc;
    mw["ms"] = arr;
    assert.equal(readRecipeDoc(m).ok, true);
    const mr = bakeRecipeClips(m, undefined, ZERO, TILE);
    assert.deepEqual(mr.ok ? mr.atlas.clips[1]?.ms : [], [150, 150]);
  }
  const empty = clipsDoc();
  ((empty["clips"] as Doc)["walk_down"] as Doc)["ms"] = [];
  assert.deepEqual(readRecipeDoc(empty), { ok: false, code: "recipeInvalid", reason: 'clip "walk_down" bad clip' });
  const kept = clipsDoc(), kw = (kept["clips"] as Doc)["walk_down"] as Doc;
  for (const f of kw["frames"] as Doc[]) {
    delete f["foot"];
    delete f["offset"];
  }
  const kr = bakeRecipeClips(kept, undefined, ZERO, TILE);
  assert.deepEqual(kr.ok ? kr.atlas.clips[1] : {}, { name: "walk_down", frames: [1, 2], ms: [150, 150], loop: true });
  const dedup = clipsDoc(), dwd = (dedup["clips"] as Doc)["walk_down"] as Doc, wf = dwd["frames"] as Doc[];
  dwd["frames"] = [wf[0], wf[1], wf[0]];
  const dr = bakeRecipeClips(dedup, undefined, ZERO, TILE);
  assert.equal(dr.ok && dr.atlas.frames.length === 3, true);
  assert.deepEqual(dr.ok ? dr.atlas.clips[1]?.frames : [], [1, 2, 1]);
  const packed = packShelf([{ w: 20, h: 10 }, { w: 20, h: 30 }, { w: 20, h: 30 }]);
  assert.deepEqual(packed?.rects[1], { x: 0, y: 0, w: 20, h: 30 });
  assert.deepEqual(packed?.rects[2], { x: 20, y: 0, w: 20, h: 30 });
  assert.equal(packShelf(Array.from({ length: 20 }, () => ({ w: 256, h: 256 }))), null);
});

test("W-1a enforces MOTION_CAP 64, 16-clip cap, W1-R1 256 KiB pre-parse cap, and compact 64 KiB cap", () => {
  const over256 = "{" + " ".repeat(RECIPE_MAX_CLIP_BYTES + 8), pre = checkRecipeInput(over256);
  assert.deepEqual(pre, { ok: false, code: "recipeOverBudget", reason: "file exceeds 256 KiB" });
  assert.deepEqual(parseRecipeFile(over256), pre);
  assert.equal(parseRecipeFile(JSON.stringify(noClipsDoc()) + " ".repeat(70000)).ok, true);
  const pts = Array.from({ length: 10500 }, (_v, i) => [i % 24, Math.floor(i / 24) % 28]);
  const bigNoClips = { ...noClipsDoc(), ops: [{ op: "put", points: pts, mat: "$body", tone: "mid" }] };
  assert.equal(Buffer.byteLength(JSON.stringify(bigNoClips)) > RECIPE_MAX_FILE_BYTES, true);
  assert.deepEqual(parseRecipeFile(JSON.stringify(bigNoClips)), { ok: false, code: "recipeOverBudget", reason: "file exceeds 64 KiB" });
  const doc = clipsDoc(), wd = (doc["clips"] as Doc)["walk_down"] as Doc, f0 = (wd["frames"] as Doc[])[0];
  wd["frames"] = Array.from({ length: 64 }, () => f0);
  assert.deepEqual(bakeRecipeClips(doc, undefined, ZERO, TILE), { ok: false, code: "recipeOverBudget", reason: "clip frames exceeds 64" });
  const many: Doc = {};
  for (let i = 0; i < 17; i++) {
    many[`c_${i}`] = { frames: [{}] };
  }
  assert.deepEqual(readRecipeDoc({ ...doc, clips: many }), { ok: false, code: "recipeOverBudget", reason: "clips exceeds 16" });
});

test("W-1a Law 10 preserves old pretty-printed & clips recipes plus invalid/unknown values, and keeps 31 recipes byte-identical", () => {
  const dir = mkdtempSync(join(tmpdir(), "w1a-law10-"));
  try {
    const oldRaw = text("data/recipes/moss-crate@1.json"), oldPath = join(dir, "moss-crate@1.json");
    writeFileSync(oldPath, oldRaw, "utf8");
    const oldRead = readFileSync(oldPath, "utf8"), oldParsed = parseRecipeFile(oldRead, "moss-crate", 1);
    assert.equal(oldParsed.ok, true);
    if (!oldParsed.ok) {
      throw new Error("old parse failed");
    }
    const oldBefore = JSON.stringify(oldParsed.doc);
    assert.equal(bakeRecipe(oldParsed.doc, undefined, ZERO, TILE).ok, true);
    assert.equal(JSON.stringify(oldParsed.doc), oldBefore);
    writeFileSync(oldPath, oldRead, "utf8");
    assert.equal(readFileSync(oldPath, "utf8"), oldRaw);
    const clipRaw = text("tests/fixtures/w-1a/synthetic-clips.json"), clipPath = join(dir, "synth-walker@1.json");
    writeFileSync(clipPath, clipRaw, "utf8");
    const clipRead = readFileSync(clipPath, "utf8"), clipParsed = parseRecipeFile(clipRead, "synth-walker", 1);
    assert.equal(clipParsed.ok, true);
    if (!clipParsed.ok) {
      throw new Error("clip parse failed");
    }
    const clipBefore = JSON.stringify(clipParsed.doc);
    assert.equal(bakeRecipeClips(clipParsed.doc, undefined, ZERO, TILE).ok, true);
    assert.equal(JSON.stringify(clipParsed.doc), clipBefore);
    writeFileSync(clipPath, clipRead, "utf8");
    assert.equal(readFileSync(clipPath, "utf8"), clipRaw);
    const badObj = { ...clipsDoc(), clips: { idle: { hitStop: "bogus", extra: 1, frames: [{}] } } }, badRaw = JSON.stringify(badObj, null, 2) + "\n", badPath = join(dir, "bad@1.json");
    writeFileSync(badPath, badRaw, "utf8");
    const badRead = readFileSync(badPath, "utf8");
    assert.equal(parseRecipeFile(badRead).ok, false);
    assert.equal(readRecipeDoc(badObj).ok, false);
    assert.equal(JSON.stringify(badObj, null, 2) + "\n", badRaw);
    writeFileSync(badPath, badRead, "utf8");
    assert.equal(readFileSync(badPath, "utf8"), badRaw);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  assert.equal(bakeRecipeClips(noClipsDoc(), undefined, ZERO, TILE).ok, false);
  const lines = text("tests/fixtures/p-2/existing-recipes.sha256").trim().split("\n");
  assert.equal(lines.length, 62);
  for (const line of lines) {
    const [file, tileText, bake, lint, roll] = line.split(" ");
    const tile = Number(tileText), doc = JSON.parse(text(file as string)) as unknown;
    const b = bakeRecipe(doc, undefined, ZERO, tile), l = lintRecipe(doc), r = rollVariants(doc, undefined, ZERO, tile);
    assert.equal(b.ok ? sha(b.baked.rgba) : "fail", bake, file);
    assert.equal(sha(JSON.stringify(l, (_k, v) => v instanceof Uint8Array ? Array.from(v) : v)), lint, file);
    assert.equal(r.ok ? sha(r.variants.map((v) => sha(v.rgba) + ":" + v.seed + ":" + JSON.stringify(v.params)).join("|")) : "fail", roll, file);
  }
});
