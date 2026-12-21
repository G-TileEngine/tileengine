type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const AROUND: readonly (readonly [number, number, number])[] = [[0, -1, 1], [1, -1, 2], [1, 0, 4], [1, 1, 8], [0, 1, 16], [-1, 1, 32], [-1, 0, 64], [-1, -1, 128]];
const corner = (m: number, bit: number, a: number, b: number): number => ((m & a) !== 0 && (m & b) !== 0 ? m : m & ~bit);
export const blob = (mask: number): number => corner(corner(corner(corner(mask, 2, 1, 4), 8, 4, 16), 32, 16, 64), 128, 64, 1);
export const MASKS: readonly number[] = Array.from({ length: 256 }, (_, m) => m).filter((m) => blob(m) === m);
/** Frame-0 cells whose `tileProps[i].logic` is the type, ascending (r42 D2). */
export function cellsOf(meta: unknown, type: string): number[] {
  const props = isObj(meta) && isObj(meta["tileProps"]) ? meta["tileProps"] : {};
  return Object.keys(props).filter((k) => /^\d+$/.test(k) && isObj(props[k]) && props[k]["logic"] === type).map(Number).sort((a, b) => a - b);
}
/** The tile for a type and a raw neighbour mask: 47·v cells are blob47 (variant 0, ascending mask order); any other count has no edges (variant 0). Null: the type has no cell. */
export function tileFor(meta: unknown, type: string, mask: number): number | null {
  const cells = cellsOf(meta, type);
  const at = cells.length > 0 && cells.length % 47 === 0 ? MASKS.indexOf(blob(mask)) : 0;
  return cells[at] ?? null;
}
/** Re-tile every `autotile: 8` layer whose `tileset` names a tileset asset, from `logic.terrain` (DSK A2: written at paint time, never derived at draw time). An off-map neighbour counts as the same type. Other layers are untouched. */
export function retile(map: Obj, manifest: unknown): Obj {
  const project = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, assets = isObj(project["assets"]) ? project["assets"] : {};
  const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
  const logic = isObj(map["logic"]) ? map["logic"] : {}, terrain = list(logic["terrain"]), palette = isObj(logic["palette"]) ? logic["palette"] : {};
  const typeAt = (c: number, r: number): string | null => {
    const v = terrain[r * cols + c], id = typeof v === "number" ? palette[String(v)] : undefined;
    return typeof id === "string" ? id : null;
  };
  const maskAt = (c: number, r: number, type: string): number => AROUND.reduce((m, [dc, dr, bit]) => {
    const x = c + dc, y = r + dr, out = x < 0 || y < 0 || x >= cols || y >= rows;
    return out || typeAt(x, y) === type ? m | bit : m;
  }, 0);
  const tiles = (meta: unknown): (number | null)[] => Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols, r = Math.floor(i / cols), type = typeAt(c, r);
    return type === null ? null : tileFor(meta, type, maskAt(c, r, type));
  });
  const logicIn = isObj(map["logic"]) ? map["logic"] : {}, terrainIn = logicIn["terrain"];
  if (!Array.isArray(terrainIn) || terrainIn.length !== cols * rows) {
    return map;
  }
  const fit = (layer: unknown): boolean => isObj(layer) && layer["autotile"] === 8 && typeof layer["tileset"] === "string" && Object.hasOwn(assets, layer["tileset"]) && isObj(assets[layer["tileset"]]) && (assets[layer["tileset"]] as Obj)["kind"] === "tileset";
  if (!list(map["layers"]).some(fit)) return map;
  return { ...map, layers: list(map["layers"]).map((layer) => (fit(layer) && isObj(layer) ? { ...layer, tiles: tiles(assets[String(layer["tileset"])]) } : layer)) };
}
