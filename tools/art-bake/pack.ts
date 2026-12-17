import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { bakeOne } from "./bake.ts";
import { at } from "./blocks.ts";
import { CELL } from "./body.ts";
import { FACINGS, FRAMES, walkSheet } from "./walk.ts";
import { BLOB47, edgeTile, plainTile, tileRgba, type TileArt } from "./ground.ts";
import { encodePng } from "./png.ts";
import { FOLK } from "./recipes/folk.ts";
import { oak } from "./recipes/oak.ts";
import { WOLF } from "./recipes/wolf.ts";
import { colourise, type Made, type Shadow, type Tile } from "./sprite.ts";
export const PACK_TILE: Tile = 32;
export const COLUMNS = 16;
export const WATER_FRAMES = 8;
export const WATER_MS = 150;
export const IDLE_MS = 150;
export const WALK_MS = 150;
export type Terrain = { readonly name: string; readonly logic: string; readonly offset: number; readonly variants: readonly string[]; readonly masks: readonly number[]; readonly frames: number };
export type Clip = { readonly name: string; readonly frames: readonly number[]; readonly ms: readonly number[] };
export type TileProp = { readonly logic: string; readonly anim?: string };
export type PackImage = { readonly file: string; readonly w: number; readonly h: number; readonly rgba: Uint8Array };
export type TilesetRow = { readonly file: string; readonly kind: "tileset"; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly tile: { readonly w: number; readonly h: number }; readonly grid: { readonly columns: number; readonly rows: number }; readonly terrains: readonly Terrain[]; readonly tileProps: Readonly<Record<string, TileProp>>; readonly clips: readonly Clip[] };
export type SpriteRow = { readonly file: string; readonly kind: "sprite"; readonly name: string; readonly recipe: string; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly anchor: { readonly x: number; readonly y: number; readonly units: "px" }; readonly k: number; readonly shadow: readonly Shadow[] ; readonly footprint: Footprint };
/** A sprite's default footprint in tiles, [w, h] (DSK N1; CN-031 §4): bake output the maker's Objects picker reads, never a project field. */
export type Footprint = readonly [number, number];
/** Law 12: pack art stands on one tile unless its recipe says otherwise. */
export const ONE_TILE: Footprint = [1, 1];
/** The red house is two tiles wide, one deep (art-style L78). */
export const HOUSE_FOOTPRINT: Footprint = [2, 1];
export type UnitRow = { readonly file: string; readonly kind: "sprite"; readonly name: string; readonly recipe: "body"; readonly from: string; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly tile: { readonly w: number; readonly h: number }; readonly grid: { readonly columns: number; readonly rows: number }; readonly anchor: { readonly x: number; readonly y: number; readonly units: "px" }; readonly clips: readonly Clip[]; readonly noMirror: boolean; readonly shadow: readonly Shadow[] };
export type Row = TilesetRow | SpriteRow | UnitRow;
export type Pack = { readonly images: readonly PackImage[]; readonly rows: readonly Row[] };
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
function paint(t: Terrain, variant: string, mask: number, f: number): TileArt {
  if (t.name === "pond") return edgeTile("pond", mask, PACK_TILE, f, 0, t.frames);
  if (t.name === "path") return edgeTile("path", mask, PACK_TILE);
  if (t.name === "stone" || t.name === "rock") return edgeTile(t.name, mask, PACK_TILE);
  if (t.name === "bloom") return plainTile("bloom", PACK_TILE);
  return plainTile(variant === "flowers" ? "flowers" : "grass", PACK_TILE);
}
function fill(cells: TileArt[], tileProps: Record<string, TileProp>, clips: Clip[], spec: Omit<Terrain, "offset">): Terrain {
  const t: Terrain = { name: spec.name, logic: spec.logic, offset: cells.length, variants: spec.variants, masks: spec.masks, frames: spec.frames };
  for (let v = 0; v < t.variants.length; v++) {
    const variant = at(t.variants, v);
    for (let m = 0; m < t.masks.length; m++) {
      const mask = at(t.masks, m);
      const first = t.offset + (v * t.masks.length + m) * t.frames;
      for (let f = 0; f < t.frames; f++) cells.push(paint(t, variant, mask, f));
      if (t.frames > 1) {
        const name = `${variant}-${mask}`;
        tileProps[String(first)] = { logic: t.logic, anim: name };
        const frames = Array.from({ length: t.frames }, (_v, f) => first + f);
        clips.push({ name, frames, ms: Array.from({ length: t.frames }, () => WATER_MS) });
      }
      if (t.frames === 1) {
        tileProps[String(first)] = { logic: t.logic };
      }
    }
  }
  return t;
}
export function groundSheet(): { readonly image: PackImage; readonly row: TilesetRow } {
  const cells: TileArt[] = [];
  const tileProps: Record<string, TileProp> = {};
  const clips: Clip[] = [];
  const terrains = [
    fill(cells, tileProps, clips, { name: "grass", logic: "floor", variants: ["grass", "flowers"], masks: [255], frames: 1 }),
    fill(cells, tileProps, clips, { name: "path", logic: "path", variants: ["path"], masks: BLOB47, frames: 1 }),
    fill(cells, tileProps, clips, { name: "pond", logic: "water", variants: ["pond"], masks: BLOB47, frames: WATER_FRAMES }),
    fill(cells, tileProps, clips, { name: "stone", logic: "floor", variants: ["stone"], masks: BLOB47, frames: 1 }),
    fill(cells, tileProps, clips, { name: "rock", logic: "wall-block", variants: ["rock"], masks: BLOB47, frames: 1 }),
    fill(cells, tileProps, clips, { name: "bloom", logic: "floor", variants: ["bloom"], masks: [255], frames: 1 }),
  ];
  const w = COLUMNS * PACK_TILE;
  const rows = Math.ceil(cells.length / COLUMNS);
  const rgba = new Uint8Array(w * rows * PACK_TILE * 4);
  for (let n = 0; n < cells.length; n++) {
    const px = tileRgba(at(cells, n));
    const x0 = (n % COLUMNS) * PACK_TILE;
    const y0 = Math.floor(n / COLUMNS) * PACK_TILE;
    for (let y = 0; y < PACK_TILE; y++) rgba.set(px.subarray(y * PACK_TILE * 4, (y + 1) * PACK_TILE * 4), ((y0 + y) * w + x0) * 4);
  }
  const file = `pack/ground-${PACK_TILE}.png`;
  const height = rows * PACK_TILE;
  return {
    image: { file, w, h: height, rgba },
    row: { file, kind: "tileset", w, h: height, rgbaSha256: sha(rgba), tile: { w: PACK_TILE, h: PACK_TILE }, grid: { columns: COLUMNS, rows }, terrains, tileProps, clips },
  };
}
function spriteOf(name: string, recipe: string, made: Made, footprint: Footprint = ONE_TILE): { readonly image: PackImage; readonly row: SpriteRow } {
  const file = `pack/${name}-${PACK_TILE}.png`;
  const sprite = made.sprite;
  const rgba = colourise(sprite);
  return {
    image: { file, w: sprite.w, h: sprite.h, rgba },
    row: { file, kind: "sprite", name, recipe, w: sprite.w, h: sprite.h, rgbaSha256: sha(rgba), anchor: { x: sprite.foot[0], y: sprite.foot[1], units: "px" }, k: made.k, shadow: made.shadow, footprint },
  };
}
function unitOf(u: (typeof FOLK)[number]): { readonly image: PackImage; readonly row: UnitRow } {
  const sheet = walkSheet(u);
  const file = `pack/${u.name}-${PACK_TILE}.png`;
  const idle = FACINGS.map((facing, i) => ({ name: `idle-${facing}`, frames: [i], ms: [IDLE_MS] }));
  const walk = FACINGS.map((facing, i) => ({ name: `walk-${facing}`, frames: Array.from({ length: FRAMES }, (_v, f) => FACINGS.length * (i + 1) + f), ms: Array.from({ length: FRAMES }, () => WALK_MS) }));
  const clips = [...idle, ...walk];
  const row: UnitRow = {
    file, kind: "sprite", recipe: "body", name: u.name, from: u.from, w: sheet.w, h: sheet.h, rgbaSha256: sha(sheet.rgba), tile: { w: CELL.w, h: CELL.h }, grid: { columns: FACINGS.length, rows: FRAMES + 1 },
    anchor: { x: CELL.foot[0], y: CELL.foot[1], units: "px" }, clips, noMirror: u.noMirror, shadow: [["e", 0, -0.3, 7, 2.4]],
  };
  return { image: { file, w: sheet.w, h: sheet.h, rgba: sheet.rgba }, row };
}
export function buildPack(): Pack {
  const ground = groundSheet();
  const images: PackImage[] = [ground.image];
  const rows: Row[] = [ground.row];
  const oak400 = spriteOf("oak-400", "oak", oak(PACK_TILE, 400));
  const oak417 = spriteOf("oak-417", "oak", oak(PACK_TILE, 417, 0.92));
  const red = spriteOf("house-red", "house-red", bakeOne("house-red", PACK_TILE), HOUSE_FOOTPRINT);
  images.push(oak400.image, oak417.image, red.image);
  rows.push(oak400.row, oak417.row, red.row);
  for (const unit of FOLK.map((one) => unitOf(one)).concat(unitOf(WOLF))) {
    images.push(unit.image);
    rows.push(unit.row);
  }
  return { images, rows };
}
export function packManifest(rows: readonly Row[], pngs: readonly Buffer[]): string {
  const assets = rows.map((row, i) => ({ ...row, pngSha256: sha(at(pngs, i)), bytes: at(pngs, i).length }));
  const sha256 = sha(readFileSync(fileURLToPath(import.meta.url)));
  return `${JSON.stringify({ pack: "B r6b", tile: PACK_TILE, layout: "v1: terrain, variant, mask, frame", script: { file: "tools/art-bake/pack.ts", sha256 }, assets }, null, 1)}\n`;
}
export function writePack(dir: string, pack: Pack = buildPack()): string {
  const { images, rows } = pack;
  const pngs: Buffer[] = [];
  mkdirSync(join(dir, "pack"), { recursive: true });
  for (let i = 0; i < images.length; i++) {
    const image = at(images, i);
    const png = encodePng(image.w, image.h, image.rgba);
    pngs.push(png);
    writeFileSync(join(dir, image.file), png);
  }
  const text = packManifest(rows, pngs);
  writeFileSync(join(dir, "pack-manifest.json"), text);
  return text;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2];
  const pack = buildPack();
  writePack(arg === undefined ? fileURLToPath(new URL(".", import.meta.url)) : arg, pack);
  for (let i = 0; i < pack.images.length; i++) console.log(`${at(pack.images, i).file} ${at(pack.images, i).w}x${at(pack.images, i).h} ${at(pack.rows, i).rgbaSha256}`);
}
