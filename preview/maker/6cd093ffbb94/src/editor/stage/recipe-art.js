import { validateArtRecipe } from "../../art/index.js";
import { ONE_CELL,                } from "../../core/grid/index.js";
                                                                                
import { RECIPE_FILE_RE, readRecipeDoc } from "../../project/read/recipe.js";
                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const ZERO_BYTE = 0, BLOCK_MAX = 65535, ADLER_MOD = 65521, PNG_SIG = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
/** Prefix for recipe chips in the Objects picker (Law 12). */
export const RECIPE_CHIP_PREFIX = "recipe:";
export const recipeRefOfChip = (id        )                => (id.startsWith(RECIPE_CHIP_PREFIX) ? id.slice(RECIPE_CHIP_PREFIX.length) : null);
                                                                                                                             
/** Valid art-recipe v1 docs in the project, sorted by ref, for the Objects picker. */
export function recipeDocsOf(files              )                 {
  const out                 = [];
  for (const path of Object.keys(files).sort()) {
    const m = RECIPE_FILE_RE.exec(path), raw = files[path];
    if (m === null || m[1] === undefined || !isObj(raw)) continue;
    const rd = readRecipeDoc(raw, m[1], Number(m[2]));
    if (!rd.ok || !validateArtRecipe(raw).ok) continue;
    const fp = Array.isArray(raw["footprint"]) && typeof raw["footprint"][0] === "number" && typeof raw["footprint"][1] === "number" ? { w: raw["footprint"][0], h: raw["footprint"][1] } : ONE_CELL;
    out.push({ ref: rd.ref, name: typeof raw["name"] === "string" ? raw["name"] : rd.ref, footprint: fp, doc: raw });
  }
  return out;
}
/** Bake-time palette and built-in base checks for recipes/: H4 recipeInvalid when used on any map, warning when unused (RE1c2 deferral). */
export function recipeArtRows(files              , stageId         )              {
  const st = stageId === undefined ? undefined : files[`stages/${stageId}.json`];
  const onlyMap = isObj(st) && typeof st["mapRef"] === "string" ? `maps/${st["mapRef"]}.json` : null;
  const used = new Set        (), rows              = [];
  for (const [path, doc] of Object.entries(files)) {
    if (!path.startsWith("maps/") || (onlyMap !== null && path !== onlyMap) || !isObj(doc) || !Array.isArray(doc["objects"])) continue;
    for (const obj of doc["objects"]) {
      if (isObj(obj) && isObj(obj["recipe"]) && typeof obj["recipe"]["ref"] === "string") {
        used.add(obj["recipe"]["ref"]);
      }
    }
  }
  for (const path of Object.keys(files).sort()) {
    const m = RECIPE_FILE_RE.exec(path), raw = files[path];
    if (m === null || m[1] === undefined || !isObj(raw)) continue;
    const rd = readRecipeDoc(raw, m[1], Number(m[2]));
    if (!rd.ok) continue;
    const checked = validateArtRecipe(raw);
    if (!checked.ok) {
      rows.push({ code: checked.code, severity: used.has(rd.ref) ? "hard" : "warning", path, detail: checked.reason });
    }
  }
  return rows;
}
function crc32(buf            )         {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i] ?? ZERO_BYTE;
    for (let b = 0; b < 8; b++) c = (c & 1) !== 0 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
  }
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type        , data            )             {
  const out = new Uint8Array(12 + data.length), view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}
/** Pure-JS uncompressed PNG bytes for RGBA pixels (works in browser and Node, no DOM or node:zlib). */
export function encodePngBytes(w        , h        , rgba            )             {
  const rowBytes = w * 4 + 1, raw = new Uint8Array(h * rowBytes);
  for (let y = 0; y < h; y++) raw.set(rgba.subarray(y * w * 4, (y + 1) * w * 4), y * rowBytes + 1);
  let s1 = 1, s2 = 0;
  for (let i = 0; i < raw.length; i++) {
    s1 = (s1 + (raw[i] ?? ZERO_BYTE)) % ADLER_MOD;
    s2 = (s2 + s1) % ADLER_MOD;
  }
  const blocks = Math.max(1, Math.ceil(raw.length / BLOCK_MAX)), z = new Uint8Array(2 + blocks * 5 + raw.length + 4);
  z.set([0x78, 0x01], 0);
  let pos = 2;
  for (let off = 0, b = 0; b < blocks; b++, off += BLOCK_MAX) {
    const len = Math.min(BLOCK_MAX, raw.length - off), nlen = (~len) & 0xffff;
    z.set([b === blocks - 1 ? 1 : 0, len & 0xff, (len >>> 8) & 0xff, nlen & 0xff, (nlen >>> 8) & 0xff], pos);
    z.set(raw.subarray(off, off + len), pos + 5);
    pos += 5 + len;
  }
  new DataView(z.buffer).setUint32(pos, ((s2 << 16) | s1) >>> 0);
  const ihdr = new Uint8Array(13), iv = new DataView(ihdr.buffer);
  iv.setUint32(0, w);
  iv.setUint32(4, h);
  ihdr.set([8, 6], 8);
  const parts = [PNG_SIG, pngChunk("IHDR", ihdr), pngChunk("IDAT", z), pngChunk("IEND", new Uint8Array(0))];
  const png = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  parts.reduce((off, p) => (png.set(p, off), off + p.length), 0);
  return png;
}
/** Pure-JS uncompressed PNG data URL for RGBA pixels (works in browser and Node, no DOM or node:zlib). */
export function encodePngDataUrl(w        , h        , rgba            )         {
  const png = encodePngBytes(w, h, rgba);
  let bin = "";
  for (let i = 0; i < png.length; i++) bin += String.fromCharCode(png[i] ?? ZERO_BYTE);
  return "data:image/png;base64," + btoa(bin);
}
