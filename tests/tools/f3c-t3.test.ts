import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { kindsOf, redraw, shadeInto, WARM_PX, warmRects, type Plate } from "../../tools/f3c-trial/rebuild.ts";
import { A32, boxOf, dirtyRects, meets, shade, type Caster, type Rect } from "../../tools/f3c-trial/sun.ts";
import { table, type Mem } from "../../tools/f3c-trial/table.ts";
import { footAt } from "../../src/runtime/render/frames.ts";
import { PLACE, SIZE, TILE, trialWorld } from "../../tools/f3c-trial/world.ts";
const ROOT = join(import.meta.dirname, "../.."), read = (p: string): unknown => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const PROJECT = read("data/templates/demo.tileproj/project.json") as { project: { assets: Record<string, unknown> } }, MANIFEST = read("tools/art-bake/pack-manifest.json");
const png = (b: Buffer): { w: number; h: number } => ({ w: b.readUInt32BE(16), h: b.readUInt32BE(20) });
const SIZES = Object.fromEntries(Object.keys(PROJECT.project.assets).map((id) => [id, png(readFileSync(join(ROOT, `data/templates/demo.tileproj/assets/${id}.png`)))]));
const t = trialWorld(PROJECT, MANIFEST, SIZES), MAP = SIZE * TILE, CH = 16 * TILE, JUNK = 0xab;
const plate = (): Plate => ({ width: CH, height: CH, data: new Uint8ClampedArray(CH * CH * 4).fill(JUNK) });
/** The rect (x0, y0, w, h) through shadeInto at the scratch pitch, against T2's shade() of the same rect: true when every byte of the rect matches. */
function same(casters: readonly Caster[], x0: number, y0: number, w: number, h: number, into: Plate): boolean {
  const ref = shade(casters, x0, y0, w, h);
  shadeInto(casters, x0, y0, w, h, into.data, into.width);
  return Array.from({ length: h }, (_, y) => Buffer.from(into.data.subarray(y * into.width * 4, (y * into.width + w) * 4)).equals(Buffer.from(ref.data.subarray(y * w * 4, (y + 1) * w * 4)))).every(Boolean);
}
test("the tighter shade loop is bit-identical to T2's shade() on the trial frames: all nine chunks, the ten placements' dirty rects in order, the units' contact dots and both shape kinds, through one reused scratch (F3c-T3 Ruling 3)", () => {
  const into = plate(), objects = [...t.world.objects], checks: boolean[] = [];
  for (let i = 0; i < 9; i += 1) checks.push(same(objects.map(t.casterOf), (i % 3) * CH, Math.floor(i / 3) * CH, Math.min(CH, MAP - (i % 3) * CH), Math.min(CH, MAP - Math.floor(i / 3) * CH), into));
  for (const [c, r] of PLACE) {
    const obj = { assetId: t.ids["oak-400-32"] ?? "", at: { c, r } };
    objects.push(obj);
    for (const [cx, cy, dx, dy, dw, dh] of dirtyRects(boxOf(t.casterOf(obj)), MAP, CH)) checks.push(same(objects.map(t.casterOf), cx * CH + dx, cy * CH + dy, dw, dh, into));
  }
  for (const u of t.unitsAt(1234, true)) checks.push(same([t.contactOf(u)], Math.round(t.contactOf(u).x) - TILE, Math.round(t.contactOf(u).y) - TILE, 2 * TILE, 2 * TILE, into));
  const mixed: Caster[] = [{ x: 44, y: 33, k: 1, a32: A32.contact, shapes: [["p", [[-6, -6], [6, -6], [6, 6]]]] }, { x: 40.5, y: 30.25, k: 1.5, a32: A32.cast, shapes: [["e", 0, -0.3, 7, 2.4], ["p", [[0, 0], [9, -3], [12, 5], [2, 7]]]] }];
  checks.push(same(mixed, 20, 15, 48, 36, into), same(mixed, 20, 15, 48, 36, { width: 48, height: 36, data: new Uint8ClampedArray(48 * 36 * 4) }), same(mixed, 200, 200, 8, 8, into));
  /** Pixel centres exactly on an ellipse edge and polygon corners exactly on a row centre: the boundary rules must match shade() too. */
  const edge: Caster[] = [{ x: 0, y: 0, k: 1, a32: A32.cast, shapes: [["e", 2.5, 2.5, 2, 2], ["p", [[6, 0.5], [10, 0.5], [10, 4.5], [6, 4.5]]]] }];
  checks.push(same(edge, 0, 0, 12, 6, into));
  assert.deepEqual([checks.length, checks.every(Boolean)], [9 + PLACE.length + 10 + 4, true]);
});
test("one scratch per link: redraw reuses the same plate and hands its top-left w × h to the chunk; a rect over the plate is refused; the warm-up redraws one WARM_PX square per caster kind inside the map (F3c-T3 Rulings 1 and 2)", () => {
  const into = plate(), puts: [Plate, number, number][] = [], casters = t.world.objects.map(t.casterOf), r: Rect = [700, 40, 760, 90];
  redraw(casters.filter((c) => meets(c, r)), r, into, (img, w, h) => puts.push([img, w, h]));
  redraw(casters, [0, 0, CH, CH], into, (img, w, h) => puts.push([img, w, h]));
  assert.deepEqual([puts.length, puts[0]?.[0] === into && puts[1]?.[0] === into, puts.map((p) => [p[1], p[2]]), into.data.length], [2, true, [[60, 50], [CH, CH]], 512 * 512 * 4]);
  assert.throws(() => redraw(casters, [0, 0, CH + 1, 8], into, () => undefined), /513 x 8 redraw is over the 512 x 512 scratch/);
  const rows = (MANIFEST as { assets: { file: string; k?: number; shadow?: unknown }[] }).assets, foot = footAt(5, 7, TILE, TILE);
  for (const name of ["house-red-32", "oak-400-32", "oak-417-32"]) {
    const row = rows.find((a) => a.file.endsWith(`/${name}.png`)), c = t.casterOf({ assetId: t.ids[name] ?? "", at: { c: 5, r: 7 } });
    assert.deepEqual([c.x, c.y, c.k, c.shapes, c.a32], [foot.x, foot.y, row?.k ?? 1, row?.shadow, A32.cast], name);
  }
  const kinds = kindsOf(t.world.objects), rects = warmRects(kinds.map(t.casterOf), MAP);
  assert.deepEqual([WARM_PX, kinds.map((o) => o.assetId).sort(), rects.length], [8, [t.ids["house-red-32"], t.ids["oak-400-32"], t.ids["oak-417-32"]].sort(), 3]);
  assert.ok(rects.every((q, i) => q[2] - q[0] === WARM_PX && q[3] - q[1] === WARM_PX && q[0] >= 0 && q[3] <= MAP && meets(t.casterOf(kinds[i] ?? { assetId: "", at: { c: 0, r: 0 } }), q)));
});
test("the table reports C's cold (first) rebuild apart from its worst warm rebuild and keeps the chunkRebuildMs column as the worst of all (F3c-T3 Ruling 4)", () => {
  const rows = [{ variant: "0", cond: "still", ms: [1], gaps: [16, 16], capped: false }], base: Mem = { variant: "0", mb: 1, layerMb: 0, builds: 2, layerBuilds: 0, heapMb: null, firstMs: 5, chunkMs: null, lost: false };
  const text = table("F3c-T3 · test", rows, [base, { ...base, variant: "C", layerMb: 6.8, chunkMs: 3.2, coldMs: 3.2, warmMs: 0.4 }]).split("\n");
  assert.deepEqual(text.slice(5, 8), ["0 1.0 0.0 2 0 n/a 5.0 - no", "C 1.0 6.8 2 0 n/a 5.0 3.2 no", "C rebuild: cold 3.2 ms (first placement), worst warm 0.4 ms (the rest); chunkRebuildMs is the worst of all (F3c-T3)"]);
});
