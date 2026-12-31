import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { retile } from "../../src/editor/stage/retile.ts";
import { readShadow } from "../../src/project/read/shadow.ts";
type Obj = Record<string, unknown>;
/** The F3b demo template: the fixture demo plus the ART2 pack (DSK A1–A3; project-format r42 D2, D3). Writes only the files listed by `packTemplate`. */
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
export const SRC = "fixtures/demo.tileproj";
export const OUT = "data/templates/demo.tileproj";
const PACK = "tools/art-bake";
const MAP = "maps/map_01JDAM00000000000000000001.json";
const CREDIT = { author: "RaiKynn", license: "LicenseRef-TileEngine-Own", source: "own, procedural", aiGenerated: false };
const ROW_K_MISSING = 1;
const KNOWN: readonly string[] = ["ground-32", "oak-400-32", "oak-417-32", "house-red-32", "knight-32", "archer-32", "cleric-32", "villager-32", "merchant-32", "wolf-32"];
const PAINT: Readonly<Record<string, string>> = { grass: "floor", pond: "water", rock: "wall-block" };
const UNITS: Readonly<Record<string, string>> = { "units/unit_01JDAN00000000000000000001.json": "knight-32", "units/unit_01JDAN00000000000000000002.json": "archer-32", "units/unit_01JDAN00000000000000000003.json": "cleric-32", "units/unit_01JDAN00000000000000000004.json": "wolf-32", "units/unit_01JDAN00000000000000000005.json": "villager-32", "units/unit_01JDAN00000000000000000007.json": "merchant-32" };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const sha = (b: Buffer): string => createHash("sha256").update(b).digest("hex");
const text = (doc: unknown): Buffer => Buffer.from(`${JSON.stringify(doc, null, 2)}\n`);
function need(ok: unknown, why: string): asserts ok {
  if (!ok) {
    throw new Error(`pack-template: ${why}`);
  }
}
const read = (root: string, rel: string): Obj => {
  const doc: unknown = JSON.parse(readFileSync(join(root, rel), "utf8"));
  need(isObj(doc), `${rel} is not an object`);
  return doc;
};
const stem = (file: string): string => file.replace(/^pack\//, "").replace(/\.png$/, "");
/** Tileset tileProps (r42 D2): frame-0 cells of paintable terrains carry `logic`; animated ones also `anim` (the manifest clip that starts there). A non-edge terrain with 47·v cells is refused (QA D2 carry). */
function props(row: Obj): Obj {
  const out: Obj = {}, clips = Array.isArray(row["clips"]) ? row["clips"] : [];
  for (const t of Array.isArray(row["terrains"]) ? row["terrains"] : []) {
    need(isObj(t) && typeof t["name"] === "string" && Array.isArray(t["variants"]) && Array.isArray(t["masks"]) && typeof t["offset"] === "number" && typeof t["frames"] === "number", "bad terrain row");
    const type = PAINT[t["name"]], cells = t["variants"].length * t["masks"].length;
    need(t["masks"].length !== 1 || cells % 47 !== 0, `${t["name"]}: a non-edge terrain with 47·v cells would read as blob47`);
    need(t["masks"].length === 1 || t["masks"].length === 47, `${t["name"]}: masks must be 1 or 47`);
    need(type === undefined || t["logic"] === type, `${t["name"]}: logic ${String(t["logic"])} is not ${String(type)}`);
    for (let k = 0; type !== undefined && k < cells; k += 1) out[String(t["offset"] + k * t["frames"])] = anim(clips, t["offset"] + k * t["frames"], t["frames"], type);
  }
  for (const type of Object.values(PAINT)) need(Object.values(out).some((p) => isObj(p) && p["logic"] === type), `no cells for ${type}`);
  return Object.fromEntries(Object.entries(out).sort((a, b) => Number(a[0]) - Number(b[0])));
}
function anim(clips: readonly unknown[], at: number, frames: number, logic: string): Obj {
  if (frames === 1) return { logic };
  const clip = clips.find((c) => isObj(c) && Array.isArray(c["frames"]) && c["frames"][0] === at && c["frames"].length === frames);
  need(isObj(clip) && typeof clip["name"] === "string", `no ${frames}-frame clip starts at ${at}`);
  return { logic, anim: clip["name"] };
}
/** r43 import (CN-030): a sprite row's shadow shapes with every number times the row's k, unrounded. A row with no k (unit rows) uses ROW_K_MISSING. A bad shape is refused. */
function shadowOf(row: Obj): unknown[] {
  const read = readShadow({ kind: row["kind"], shadow: row["shadow"] });
  need(!read.bad, `${String(row["file"])}: bad shadow`);
  const k = typeof row["k"] === "number" ? row["k"] : ROW_K_MISSING;
  return read.shapes.map((s) => (s[0] === "e" ? ["e", s[1] * k, s[2] * k, s[3] * k, s[4] * k] : ["p", s[1].map(([x, y]) => [x * k, y * k])]));
}
function asset(root: string, row: unknown): readonly [string, Obj, Buffer] {
  need(isObj(row) && typeof row["file"] === "string" && KNOWN.includes(stem(row["file"])), `unknown manifest row ${String(isObj(row) ? row["file"] : row)}`);
  const name = stem(row["file"]), png = readFileSync(join(root, PACK, row["file"]));
  need(sha(png) === row["pngSha256"], `${name}.png sha256 is not the manifest's`);
  const head = { name, kind: row["kind"], ext: "png", origin: { kind: "upload", fileName: `${name}.png` }, credit: CREDIT };
  need(row["kind"] === "tileset" || row["kind"] === "sprite", `${name}: kind ${String(row["kind"])}`);
  const tiles = (): Obj => ({ tile: row["tile"], grid: row["grid"], tileProps: props(row), clips: row["clips"] });
  const frame = isObj(row["tile"]) ? row["tile"] : { w: row["w"], h: row["h"] };
  const sprite = { frame, ...(row["grid"] === undefined ? {} : { grid: row["grid"] }), anchor: row["anchor"], ...(row["shadow"] === undefined ? {} : { shadow: shadowOf(row) }), ...(row["clips"] === undefined ? {} : { clips: row["clips"] }), ...(row["noMirror"] === undefined ? {} : { noMirror: row["noMirror"] }) };
  return [`asset_${sha(png).slice(0, 16)}`, { ...head, ...(row["kind"] === "tileset" ? tiles() : sprite) }, png];
}
export function packTemplate(root: string = ROOT): Map<string, Buffer> {
  const manifest = read(root, `${PACK}/pack-manifest.json`), rows = Array.isArray(manifest["assets"]) ? manifest["assets"] : [];
  const made = rows.map((row) => asset(root, row));
  for (const name of KNOWN) need(made.some(([, meta]) => meta["name"] === name), `manifest has no ${name}`);
  const ids = new Map(made.map(([id, meta]) => [String(meta["name"]), id]));
  const out = new Map<string, Buffer>(made.map(([id, , png]) => [`${OUT}/assets/${id}.png`, png]));
  const project = read(root, `${SRC}/project.json`), body = isObj(project["project"]) ? project["project"] : {};
  const settings = { ...(isObj(body["settings"]) ? body["settings"] : {}), tileSize: 32 };
  const assets = Object.fromEntries(made.map(([id, meta]) => [id, meta] as const).sort((a, b) => (a[0] < b[0] ? -1 : 1)));
  const manifestOut = { ...project, project: { ...body, settings, assets } };
  out.set(`${OUT}/project.json`, text(manifestOut));
  const map = read(root, `${SRC}/${MAP}`), layers = Array.isArray(map["layers"]) ? map["layers"] : [];
  need(isObj(layers[0]) && layers[0]["id"] === "ground", "the demo map has no ground layer");
  const ground = { ...layers[0], tileset: ids.get("ground-32"), autotile: 8 };
  const recSrc = join(root, "data/recipes/moss-crate@1.json"), hasRec = existsSync(recSrc);
  const mapObjs = Array.isArray(map["objects"]) ? map["objects"] : [];
  const nextObjs = hasRec ? [...mapObjs, { id: "moss-crate-1", recipe: { ref: "moss-crate@1" }, at: { c: 2, r: 5 }, footprint: { w: 1, h: 1 } }] : mapObjs;
  if (hasRec) {
    out.set(`${OUT}/recipes/moss-crate@1.json`, readFileSync(recSrc));
  }
  const v2Src = join(root, "data/recipes/stone-lantern@2.json");
  if (existsSync(v2Src)) {
    out.set(`${OUT}/recipes/stone-lantern@2.json`, readFileSync(v2Src));
  }
  const kasugaSrc = join(root, "data/recipes/stone-lantern-kasuga@1.json");
  if (existsSync(kasugaSrc)) {
    out.set(`${OUT}/recipes/stone-lantern-kasuga@1.json`, readFileSync(kasugaSrc));
  }
  out.set(`${OUT}/${MAP}`, text(retile({ ...map, layers: [ground, ...layers.slice(1)], objects: nextObjs }, manifestOut)));
  for (const [rel, name] of Object.entries(UNITS)) out.set(`${OUT}/${rel}`, text({ ...read(root, `${SRC}/${rel}`), sprite: ids.get(name) }));
  return new Map([...out].sort((a, b) => (a[0] < b[0] ? -1 : 1)));
}
export function filesIn(dir: string, root: string = ROOT): string[] {
  return readdirSync(join(root, dir)).flatMap((name) => (statSync(join(root, dir, name)).isDirectory() ? filesIn(`${dir}/${name}`, root) : [`${dir}/${name}`])).sort();
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [rel, bytes] of packTemplate()) {
    mkdirSync(dirname(join(ROOT, rel)), { recursive: true });
    writeFileSync(join(ROOT, rel), bytes);
    console.log(`${sha(bytes)}  ${rel}`);
  }
}
