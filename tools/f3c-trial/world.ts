import { retile } from "../../src/editor/stage/retile.ts";
import { footAt } from "../../src/runtime/render/frames.ts";
import type { SceneAsset, SceneObject, SceneUnit, SceneWorld } from "../../src/runtime/scene/world-scene.ts";
import { assetOf, assetsOf } from "../play-stage/art.ts";
import { A32, type Caster, type Shape } from "./sun.ts";
type Obj = Record<string, unknown>;
export type Size = { readonly w: number; readonly h: number };
export type Trial = { readonly world: SceneWorld; readonly ids: Readonly<Record<string, string>>; readonly casterOf: (o: SceneObject) => Caster; readonly unitsAt: (tMs: number, nudged: boolean) => SceneUnit[]; readonly contactOf: (u: SceneUnit) => Caster };
/** The trial map (plan § (i) F3c-T, UX U5): 40 × 40 tiles at 32 px from the demo template's ART2 pack, two 14 × 14 ponds (392 of 1600 cells), 100 oaks, 10 houses and 10 walking units. */
export const SIZE = 40, TILE = 32, OAKS = 100, PONDS = [[3, 18], [22, 24]] as const, POND = 14;
export const HOUSES = [[19, 2], [9, 1], [30, 1], [2, 36], [12, 37], [33, 18], [18, 20], [26, 9], [8, 26], [36, 8]] as const;
/** The C3/C4 crop: an oak one tile right of the house at (19, 2), and unit 0's lane on row 3 beside it. */
export const CROP = { oak: [20, 2], lane: [18, 3] } as const;
/** Ten placements, one per chunk centre (chunk 0 twice), for condition (iii). */
export const PLACE = [[8, 8], [24, 8], [36, 8], [8, 24], [24, 24], [36, 24], [8, 36], [24, 36], [36, 36], [10, 10]] as const;
/** The foot a kind is read at before each object moves it to its own foot. */
const ORIGIN = { x: 0, y: 0 } as const;
const UNIT_NAMES = ["knight-32", "archer-32", "cleric-32", "villager-32", "merchant-32", "wolf-32"] as const;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const inPond = (c: number, r: number): boolean => PONDS.some(([pc, pr]) => c >= pc && c < pc + POND && r >= pr && r < pr + POND);
export function trialWorld(project: unknown, manifest: unknown, sizes: Readonly<Record<string, Size>>): Trial {
  const metas = assetsOf(project), ids = Object.fromEntries(Object.entries(metas).map(([id, m]) => [isObj(m) ? String(m["name"]) : id, id]));
  const rows = isObj(manifest) && Array.isArray(manifest["assets"]) ? (manifest["assets"] as Obj[]) : [];
  const rowOf = (id: string): Obj => rows.find((r) => String(r["file"]).endsWith(`/${String(isObj(metas[id]) ? metas[id]["name"] : "")}.png`)) ?? {};
  const assets: Record<string, SceneAsset> = Object.fromEntries(Object.entries(metas).map(([id, meta]) => [id, assetOf(meta, id, sizes[id]?.w ?? 0, sizes[id]?.h ?? 0, { w: TILE, h: TILE, from: "settings" })] as const).filter((e): e is readonly [string, SceneAsset] => e[1] !== null));
  const ground = ids["ground-32"] ?? "", terrain = Array.from({ length: SIZE * SIZE }, (_, i) => (inPond(i % SIZE, Math.floor(i / SIZE)) ? 1 : 0));
  const map = retile({ cols: SIZE, rows: SIZE, layers: [{ id: "ground", tileset: ground, autotile: 8, tiles: [] }], logic: { terrain, palette: { "0": "floor", "1": "water" } } }, project);
  const tiles = ((map["layers"] as Obj[])[0]?.["tiles"] ?? []) as (number | null)[];
  const taken = new Set<string>([...HOUSES, CROP.oak].flatMap(([c, r]) => [-1, 0, 1].map((d) => `${c + d},${r}`)));
  for (let i = 0; i < 10; i += 1) taken.add(`${CROP.lane[0] + (i % 5)},${CROP.lane[1] + Math.floor(i / 5)}`);
  const objects: SceneObject[] = [...HOUSES.map(([c, r]) => ({ assetId: ids["house-red-32"] ?? "", at: { c, r } })), { assetId: ids["oak-400-32"] ?? "", at: { c: CROP.oak[0], r: CROP.oak[1] } }];
  for (let i = 0; objects.length < HOUSES.length + OAKS && i < SIZE * SIZE * 8; i += 1) {
    const c = (i * 7 + Math.floor(i / SIZE) * 3) % SIZE, r = (i * 13 + 5) % SIZE;
    if (inPond(c, r) || taken.has(`${c},${r}`) || r < 1) continue;
    taken.add(`${c},${r}`);
    objects.push({ assetId: ids[i % 2 === 0 ? "oak-400-32" : "oak-417-32"] ?? "", at: { c, r } });
  }
  const castAt = (id: string, foot: { readonly x: number; readonly y: number }, a32: number): Caster => ({ x: foot.x, y: foot.y, k: typeof rowOf(id)["k"] === "number" ? Number(rowOf(id)["k"]) : 1, shapes: (Array.isArray(rowOf(id)["shadow"]) ? rowOf(id)["shadow"] : []) as Shape[], a32 });
  /** Each asset's k and shapes, read from the manifest once (one entry per asset id, so bounded by the project), so a rebuild's sweep over every object does no manifest lookups (F3c-T3 Ruling 3). */
  const kinds = new Map(Object.keys(metas).map((id) => [id, castAt(id, ORIGIN, A32.cast)] as const));
  const casterOf = (o: SceneObject): Caster => {
    const foot = footAt(o.at.c, o.at.r, TILE, TILE);
    const kind = kinds.get(o.assetId);
    return kind === undefined ? castAt(o.assetId, foot, A32.cast) : { ...kind, x: foot.x, y: foot.y };
  };
  const contactOf = (u: SceneUnit): Caster => castAt(u.sprite, footAt(u.at.c, u.at.r, TILE, TILE, (u.offset?.dx ?? 0) * TILE, (u.offset?.dy ?? 0) * TILE), A32.contact);
  const lanes = [CROP.lane, [6, 1], [28, 4], [1, 12], [20, 14], [30, 16], [4, 33], [16, 34], [27, 38], [34, 30]] as const;
  const unitsAt = (tMs: number, nudged: boolean): SceneUnit[] => lanes.map(([c0, r0], i) => {
    const p = ((tMs / 1000 + i * 0.37) % 8 + 8) % 8, pos = p < 4 ? p : 8 - p, whole = Math.min(3, Math.floor(pos));
    return { id: `u${i}`, sprite: ids[UNIT_NAMES[i % UNIT_NAMES.length] ?? ""] ?? "", at: { c: c0 + whole, r: r0 + (nudged && i === 0 ? 1 : 0) }, offset: { dx: pos - whole, dy: 0 }, facing: p < 4 ? "E" : "W", alive: true, action: "walk" };
  });
  const world: SceneWorld = { cols: SIZE, rows: SIZE, tileW: TILE, tileH: TILE, mapSeed: 1, assets, layers: [{ tileset: ground, aboveUnits: false, visible: true, tiles }], units: [], objects, overlays: [] };
  return { world, ids, casterOf, unitsAt, contactOf };
}
