import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { encodePng } from "./png.ts";
import { lantern } from "./recipes/lantern.ts";
import { rock } from "./recipes/rock.ts";
import { crate6 } from "./recipes/crate.ts";
import { barrel6 } from "./recipes/barrel.ts";
import { oak } from "./recipes/oak.ts";
import { bush } from "./recipes/bush.ts";
import { fence } from "./recipes/fence.ts";
import { house } from "./recipes/house-top.ts";
import { boy, farmer, knight } from "./recipes/units.ts";
import { colourise, type Made, type Shadow, type Sprite, type Tile } from "./sprite.ts";

const PROPS = { crate: crate6, barrel: barrel6, rock, lantern };
const NATURE = { oak, bush, fence };
const HOUSES = { "house-red": (tile: Tile) => house(tile, "roof_red", 1), "house-slate": (tile: Tile) => house(tile, "roof_slate", 2), "house-wood": (tile: Tile) => house(tile, "roof_wood", 3) };
const CORE = { ...PROPS, ...NATURE };
const UNITS = { knight: (tile: Tile) => knight(tile, "blue"), boy, farmer };
export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...CORE, ...HOUSES, ...UNITS };
export const DEFAULT_TILES: readonly Tile[] = [32];
export type Baked = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[]; readonly rgba: Uint8Array; readonly sha256: string };
export type ManifestRow = { readonly name: string; readonly tile: Tile; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly sha256: string };

export function bakeOne(name: string, tile: Tile): Baked {
  const make = RECIPES[name];
  if (make === undefined) throw new Error(`art-bake: no recipe "${name}"`);
  const { sprite, k, shadow } = make(tile);
  const rgba = colourise(sprite);
  const sha256 = createHash("sha256").update(rgba).digest("hex");
  return { sprite, k, shadow, rgba, sha256 };
}

export function bakeAll(outDir: string, tiles: readonly Tile[] = DEFAULT_TILES): ManifestRow[] {
  mkdirSync(outDir, { recursive: true });
  const rows: ManifestRow[] = [];
  const hash = createHash("sha256");
  for (const name of Object.keys(RECIPES)) {
    for (const tile of tiles) {
      const { sprite, k, shadow, rgba, sha256 } = bakeOne(name, tile);
      const file = `${name}-${tile}.png`;
      writeFileSync(join(outDir, file), encodePng(sprite.w, sprite.h, rgba));
      hash.update(rgba);
      rows.push({ name, tile, file, w: sprite.w, h: sprite.h, foot: sprite.foot, k, shadow, sha256 });
    }
  }
  writeFileSync(join(outDir, "manifest.json"), `${JSON.stringify({ style: "B r6b", hash: hash.digest("hex"), sprites: rows }, null, 1)}\n`);
  return rows;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDir = process.argv[2] ?? fileURLToPath(new URL("./out", import.meta.url));
  const args = process.argv.slice(3);
  const tiles = args.length === 0 ? DEFAULT_TILES : args.map((arg) => {
    if (arg !== "32" && arg !== "48") throw new Error(`art-bake: tile must be 32 or 48 ("${arg}")`);
    return Number(arg) as Tile;
  });
  for (const row of bakeAll(outDir, tiles)) console.log(`${row.file} ${row.w}x${row.h} foot ${row.foot[0]},${row.foot[1]} ${row.sha256}`);
}
