import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { A32, boxOf, dirtyRects, meets, shade, type Caster, type Rgba } from "../../tools/f3c-trial/sun.ts";
import { CAP_MS, DROP, ends, FLOOR, panelMs, panK, table, variantsOf } from "../../tools/f3c-trial/table.ts";
import { SIZE, TILE, trialWorld } from "../../tools/f3c-trial/world.ts";
const ROOT = join(import.meta.dirname, "../.."), read = (p: string): unknown => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const PROJECT = read("data/templates/demo.tileproj/project.json") as { project: { assets: Record<string, unknown> } }, MANIFEST = read("tools/art-bake/pack-manifest.json");
const png = (b: Buffer): { w: number; h: number } => ({ w: b.readUInt32BE(16), h: b.readUInt32BE(20) });
const SIZES = Object.fromEntries(Object.keys(PROJECT.project.assets).map((id) => [id, png(readFileSync(join(ROOT, `data/templates/demo.tileproj/assets/${id}.png`)))]));
const t = trialWorld(PROJECT, MANIFEST, SIZES), MAP = SIZE * TILE, CH = 16 * TILE, side = (c: number): number => Math.min(CH, MAP - c * CH);
const oakAt = (c: number, r: number): Caster => t.casterOf({ assetId: t.ids["oak-400-32"] ?? "", at: { c, r } });
const row = (img: Rgba, dx: number, dy: number, dw: number, y: number): Buffer => Buffer.from(img.data.subarray(((dy + y) * img.w + dx) * 4, ((dy + y) * img.w + dx + dw) * 4));
/** A placement's dirty shade() of each touched rect, against the same rect cropped from a full shade() of the chunk: the touched count and whether every byte matches. */
function dirtyVsFull(before: readonly Caster[], added: Caster): { touched: number; equal: boolean; changed: boolean } {
  const after = [...before, added], touched = dirtyRects(boxOf(added), MAP, CH);
  let equal = true, changed = false;
  for (const [cx, cy, dx, dy, dw, dh] of touched) {
    const r = [cx * CH + dx, cy * CH + dy, cx * CH + dx + dw, cy * CH + dy + dh] as const;
    const patch = shade(after.filter((c) => meets(c, r)), r[0], r[1], dw, dh), full = shade(after, cx * CH, cy * CH, side(cx), side(cy)), was = shade(before, cx * CH, cy * CH, side(cx), side(cy));
    for (let y = 0; y < dh; y += 1) {
      const got = Buffer.from(patch.data.subarray(y * dw * 4, (y + 1) * dw * 4));
      equal = equal && row(full, dx, dy, dw, y).equals(got);
      changed = changed || !row(was, dx, dy, dw, y).equals(got);
    }
  }
  return { touched: touched.length, equal, changed };
}
test("dirty-rect rebuild equals a full rebuild byte for byte: a shadow across a chunk edge, and one over existing shadows of both alphas (F3c-T2)", () => {
  const statics = t.world.objects.map(t.casterOf), crossing = oakAt(15, 5), over = oakAt(21, 2), contact = { ...over, a32: A32.contact, shapes: [["e", 0, -3, 12, 4]] as const };
  assert.deepEqual(dirtyVsFull(statics, crossing), { touched: 2, equal: true, changed: true });
  assert.deepEqual(dirtyVsFull([contact, ...statics], over), { touched: 1, equal: true, changed: true });
  const lit = shade([contact, ...statics], 640, 64, 64, 48);
  assert.ok(Array.from({ length: 64 * 48 }, (_, i) => lit.data[i * 4 + 3] ?? 0).some((a) => a === 64) && lit.data.includes(96));
});
test("a dirty shade() matches the crop of a full shade(); dirtyRects clips to chunks and the map edge; boxOf covers every shape, padded 1 px; meets is the box test", () => {
  const disc: Caster = { x: 112, y: 120, k: 1, a32: A32.cast, shapes: [["e", 0, 0, 6, 6]] }, r = [110, 110, 130, 130] as const;
  const patch = shade([disc], r[0], r[1], 20, 20), ref = shade([disc], 100, 100, 40, 40), px = (img: Rgba, x: number, y: number): number[] => [...img.data.subarray((y * img.w + x) * 4, (y * img.w + x) * 4 + 4)];
  assert.deepEqual([px(patch, 2, 10), px(ref, 12, 20), (px(ref, 12, 20)[3] ?? 0) > 0, meets(disc, r), meets(disc, [0, 0, 10, 10]), meets(disc, [110, 0, 130, 10]), meets(disc, [0, 110, 10, 130])], [px(ref, 12, 20), px(patch, 2, 10), true, true, false, false, false]);
  assert.deepEqual([dirtyRects([500, 10, 530, 20], MAP, CH), dirtyRects([1270, 1270, 1300, 1300], MAP, CH), dirtyRects(boxOf({ ...disc, shapes: [] }), MAP, CH)], [[[0, 0, 500, 10, 12, 10], [1, 0, 0, 10, 18, 10]], [[2, 2, 246, 246, 10, 10]], []]);
  assert.deepEqual(boxOf({ ...disc, shapes: [["e", 0, 0, 2, 2], ["e", 10, 0, 2, 2]] }), [109, 117, 125, 123]);
});
test("conditions run to 600 drawn frames and their minimum time, capped at 30 s; the pan ping-pongs; 0 and C by default; the measured panel and the cap flag (F3c-T2)", () => {
  assert.deepEqual([FLOOR, CAP_MS, ends(10_000, 599, 10_000, true, FLOOR, CAP_MS), ends(10_000, 600, 10_000, true, FLOOR, CAP_MS), ends(9_999, 900, 10_000, true, FLOOR, CAP_MS), ends(12_000, 900, 5_000, false, FLOOR, CAP_MS), ends(30_000, 10, 5_000, true, FLOOR, CAP_MS)], [600, 30_000, "run", "done", "run", "run", "capped"]);
  assert.deepEqual([0, 3_000, 6_000, 9_000, 12_000, 15_000].map((ms) => panK(ms, 6_000)), [0, 0.5, 1, 0.5, 0, 0.5]);
  assert.deepEqual([variantsOf(null), variantsOf("0AC"), variantsOf("CA")], [["0", "C"], ["0", "A", "C"], ["A", "C"]]);
  const rows = [{ variant: "C", cond: "still", ms: [1], gaps: [20, 20, 20], capped: false }, { variant: "0", cond: "still", ms: [1], gaps: [8, 8, 30], capped: false }, { variant: "0", cond: "pan", ms: [1, 1], gaps: [8], capped: true }];
  const text = table("F3c-T2 · test", rows, []).split("\n");
  assert.deepEqual([panelMs(rows), DROP.panel, text[1]?.startsWith("panel 8.0 ms (125 Hz)"), text[3], text[5]], [8, 1.5, true, "C still 1 1.0 1.0 1.0 1.0 | 3 0 of 3", "0 pan 2 1.0 1.0 1.0 1.0 | 0 0 of 1 CAPPED-30s-UNDER-600"]);
});
