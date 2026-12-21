import { LIGHTING_DEFAULT, type Lighting } from "../../src/runtime/render/sun.ts";
import type { Pixels } from "../../src/runtime/render/bakes.ts";
import type { FxLit, Light, LightPlan, LightWorld } from "../../src/runtime/render/light.ts";
import type { FrameSource } from "../../src/runtime/render/world-motion.ts";
import type { SceneAsset } from "../../src/runtime/scene/world-scene.ts";
import palette from "../art-bake/palette.json" with { type: "json" };
import { SWATCH } from "../device-page/bold-swatch.ts";
import { RECIPES, TEAM, TILE, type Looks } from "./load.ts";

export const DEMO_LOOKS: Looks = { canopy: [[4, 1], [5, 1], [5, 2]], braziers: [[1, 2], [5, 6]] };

export const WATER_RAMP = ["#1b3a5c", "#2a5d8a", "#4f8fc0", "#cfe8f5"] as const;
export const FLAME_RAMP = ["#b8401c", "#e8762a", "#f6c04a"] as const;
export const WASH = 0.5, LIGHT_RES = 4;
/** Law 12 (step-f6b): the colour chips' ramps, one table for Test and the maker's effect preview: Test's own water and fire, the CEO-approved btf-ashroad@3 effect ramps (16 Nov) for frost, holy and venom, and the ART2 pack palette for grass, dirt and stone. rock and bloom have none. */
export const CHIP_RAMPS: Readonly<Record<string, readonly string[]>> = { grass: palette.ramps.grass, dirt: palette.ramps.dirt, stone: palette.ramps.stone, water: [...WATER_RAMP], fire: [...FLAME_RAMP], frost: SWATCH.styles["btf-ashroad@3"].frost, holy: SWATCH.styles["btf-ashroad@3"].holy, venom: SWATCH.styles["btf-ashroad@3"].venom };
export const animId = (id: string): string => `play:anim:${id}`;
const hex = (s: string): number => Number.parseInt(s.slice(1), 16);
const put = (data: Uint8ClampedArray, o: number, n: number): void => { data[o] = (n >>> 16) & 255; data[o + 1] = (n >>> 8) & 255; data[o + 2] = n & 255; data[o + 3] = 255; };
const strip = (frames: readonly number[]): Pixels => {
  const data = new Uint8ClampedArray(TILE * frames.length * TILE * 4);
  for (let f = 0; f < frames.length; f += 1) for (let y = 0; y < TILE; y += 1) for (let x = 0; x < TILE; x += 1) put(data, (y * TILE * frames.length + f * TILE + x) * 4, frames[f] ?? 0);
  return { w: TILE * frames.length, h: TILE, data };
};
export function frameOf(px: Pixels, f: number, fw: number, fh: number): Pixels {
  const data = new Uint8ClampedArray(fw * fh * 4);
  for (let y = 0; y < fh; y += 1) data.set(px.data.subarray((y * px.w + f * fw) * 4, (y * px.w + (f + 1) * fw) * 4), y * fw * 4);
  return { w: fw, h: fh, data };
}
export const sourceOf = (own: (id: string) => Pixels | undefined): FrameSource => (id, f, fw, fh) => { const px = own(id); return px === undefined ? undefined : frameOf(px, f, fw, fh); };
export const picturesOf = (own: (id: string) => Pixels | undefined, link: { pixels(id: string): Pixels | undefined }): ((id: string) => Pixels | undefined) => (id) => own(id) ?? link.pixels(id);
/** M1-2b: the night wash strength per regime (the light plan's wash, 0 to 1). Day, morning and evening keep today's WASH; night deepens it. Night light pools and the lite fallback are M1-2c. */
export const REGIME_WASH: Readonly<Record<Lighting, number>> = { day: WASH, morning: WASH, evening: WASH, night: 0.8 };
export const litPlan = (lighting: { plan(world: LightWorld, lights: readonly Light[], wash: number, dim: number, res: number, fx?: FxLit): LightPlan }, looks: { readonly light: LightWorld; readonly lights: readonly Light[] }, lit: FxLit, regime: Lighting = LIGHTING_DEFAULT): LightPlan => lighting.plan(looks.light, looks.lights, REGIME_WASH[regime], 0, LIGHT_RES, lit);
type Size = { readonly w: number; readonly h: number };
const BASE: Size = { w: TILE, h: TILE };
export const unitAsset = (id: string, cell: Size = BASE): SceneAsset => ({ sheet: { id: animId(id), columns: 2, fw: cell.w, fh: cell.h }, clips: [{ name: "idle", frames: [0, 1] }] });
const animPx = (rgb: number): Pixels => {
  const one = strip([rgb]), data = new Uint8ClampedArray(TILE * 2 * TILE * 4);
  for (let y = 0; y < TILE; y += 1) { data.set(one.data.subarray(y * TILE * 4, (y + 1) * TILE * 4), (y * TILE * 2) * 4); if (y > 0) data.set(one.data.subarray((y - 1) * TILE * 4, y * TILE * 4), (y * TILE * 2 + TILE) * 4); }
  return { w: TILE * 2, h: TILE, data };
};
export function dressPx(id: string): Pixels | undefined {
  if (id === "play:ground") return strip([0x243044, hex(WATER_RAMP[0]), 0x6b6256]);
  if (id === "play:canopy") return strip([0x1e6b3a]);
  if (id === "play:brazier") return strip([hex(FLAME_RAMP[0])]);
  if (!id.startsWith("play:anim:")) return undefined;
  const body = id.slice("play:anim:".length), cut = body.lastIndexOf("@"), recipeId = cut < 0 ? body : body.slice(0, cut), paint = cut < 0 ? "neutral" : body.slice(cut + 1);
  if (!(Object.values(RECIPES).some((row) => row.id === recipeId) || recipeId.startsWith("starter:unknown-")) || !Object.hasOwn(TEAM, paint)) return undefined;
  return animPx(paint === "player" ? TEAM.player : paint === "enemy" ? TEAM.enemy : TEAM.neutral);
}
type Grid = { readonly cols: number; readonly rows: number; tileTypeAt(at: { readonly c: number; readonly r: number }): { readonly id: string } };
const cycle = (name: string, n: number) => ({ cycle: { ramp: { name, steps: Array.from({ length: n }, (_, i) => i) } } });
export function dress(grid: Grid, looks?: Looks, bare = false, cell: Size = BASE) {
  const n = grid.cols * grid.rows, tiles: (number | null)[] = [], blocks = new Uint8Array(n);
  for (let i = 0; i < n; i += 1) { const id = grid.tileTypeAt({ c: i % grid.cols, r: (i / grid.cols) | 0 }).id, tile = id === "water" ? 1 : id === "wall-block" ? 2 : bare ? null : 0; tiles.push(tile); if (tile === 2) blocks[i] = 1; }
  const canopy = looks === undefined ? undefined : Array.from({ length: n }, () => null as number | null);
  if (looks !== undefined && canopy !== undefined) for (const [c, r] of looks.canopy) canopy[r * grid.cols + c] = 0;
  const assets: Record<string, SceneAsset> = { "play:ground": { sheet: { id: "play:ground", columns: 3, fw: cell.w, fh: cell.h }, styled: true, tileProps: { "1": { motion: cycle("water", 3) } } } };
  if (canopy !== undefined) { assets["play:canopy"] = { sheet: { id: "play:canopy", columns: 1, fw: cell.w, fh: cell.h }, motion: { sway: { trunkFrom: 8 } } }; assets["play:brazier"] = { sheet: { id: "play:brazier", columns: 1, fw: cell.w, fh: cell.h }, styled: true, motion: cycle("fire", 3) }; }
  const braziers = looks?.braziers ?? [];
  return {
    assets,
    layers: [{ tileset: "play:ground", aboveUnits: false, visible: true, tiles }, ...(canopy === undefined ? [] : [{ tileset: "play:canopy", aboveUnits: true, visible: true, tiles: canopy }])],
    objects: braziers.map(([c, r]) => ({ assetId: "play:brazier", at: { c, r } })),
    style: { ramps: CHIP_RAMPS },
    waterTiles: { "play:ground": [1] as const },
    light: { cols: grid.cols, rows: grid.rows, tileW: cell.w, tileH: cell.h, blocks },
    lights: braziers.map(([c, r]) => ({ x: (c + 0.5) * cell.w, y: (r + 0.5) * cell.h, radius: 3 * cell.w, colour: FLAME_RAMP[2] })),
  };
}
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
/** The geometry a nightVariant must match (r30): kind, and tile/grid (tilesets) or frame/layout/frames (sprites). */
const shape = (m: Obj): string => JSON.stringify([m["kind"], m["tile"] ?? null, m["grid"] ?? null, m["frame"] ?? null, m["layout"] ?? null, m["frames"] ?? null]);
/** M1-2b nightVariant swap map (r30, on the day asset): day asset id to its night asset id, only when the night asset exists, is not the day asset, has no nightVariant of its own (no chain or cycle) and matches geometry; otherwise the day asset is drawn. */
export function nightSwap(manifest: unknown): Map<string, string> {
  const bag = isObj(manifest) && isObj(manifest["project"]) && isObj(manifest["project"]["assets"]) ? manifest["project"]["assets"] : {}, out = new Map<string, string>();
  for (const [id, meta] of Object.entries(bag)) {
    const to = isObj(meta) ? meta["nightVariant"] : undefined, night = typeof to === "string" && Object.hasOwn(bag, to) ? bag[to] : undefined;
    if (typeof to !== "string" || to === id || !isObj(meta) || !isObj(night) || night["nightVariant"] !== undefined) continue;
    if ((meta["kind"] === "tileset" || meta["kind"] === "sprite") && shape(meta) === shape(night)) {
      out.set(id, to);
    }
  }
  return out;
}
