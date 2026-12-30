import { badge, stageFor } from "../../src/editor/unit/panel.ts";
import { prefix, storedRev, ulid, type DocText } from "../../src/editor/project/home.ts";
import { planSave } from "../../src/editor/project/save.ts";
import { paintCells, startNew } from "../../src/editor/stage/paint.ts";
import { retile } from "../../src/editor/stage/retile.ts";
import { addEnemy, addNeutral, addSpawn, attachTalk, infoText, moveEntry, placeRows, refuse, removeEntry, standHere, type PlaceList } from "../../src/editor/stage/place.ts";
import { addLink, linkOn, removeLink, setAutosave } from "../../src/editor/stage/links.ts";
import { closedType, sheetRows, typeLabel } from "../../src/editor/stage/sheet.ts";
import { fillTalk, talkKnobs, talkLimit } from "../../src/editor/stage/talk.ts";
import { canUndo } from "../../src/editor/stage/undo.ts";
import { canRedo, recordEdit, redoEdit, undoEdit, type Edit } from "./commands.ts";
import { selCell, select, validSelection, type Selection } from "./selection.ts";
import { cellAt, resolveHit, type GridBox, type SpriteBox } from "./hit-test.ts";
import type { ProjectFiles } from "../../src/project/load/types.ts";
import { cachedProject, parseProject } from "./project-files.ts";
import type { StageSnap } from "./studio.ts";
import { rulesOpen, rulesSheet } from "./rules-panel.ts";
import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
import { commitWrites, readTree, type MakerStore, type Write } from "./store.ts";
import { starterFiles, starterBytes, starterEmpty, starterGround, starterObjects, starterPlace } from "./starter.ts";
import { recipeDocsOf as recipeDocsStarter } from "../../src/editor/stage/recipe-art.ts";
import { icon } from "./icons.ts";
import { artPicture, cellPictures, chipPicture, objectPicture } from "./map-pictures.ts";
import { recipeArtPicture, recipeObjectPicture } from "./recipe-pictures.ts";
import { seg } from "./widgets.ts";
import { aimOf, eraseStrip, eventsSheet, ghostLine, moreSheet, objectsSheet, paintSheet, placedSheet, toolOf, type Chip, type LinkKind, type Tool } from "./tool-bar.ts";
import { dockBar, pillBar } from "./chrome.ts";
import { drawerChip, drawerFold, drawerSetMin, mapOpen, mapOverview, mapShut, mapToggle, type MiniCell } from "./drawer.ts";
import { litPick, railHtml, railTap, withProjectLit, withStageLit } from "./rail.ts";
import { lightingOf } from "../../src/project/load/index.ts";
import { ONE_CELL } from "../../src/core/grid/index.ts";
import { RADIAL_ACTIONS, radialHtml, type RadialAction, type RadialKind } from "./radial.ts";
import { addObject, addRecipeObject, moveObject, nudgeObject, objectFits, placedAt, placedRows, removeObject, setBlocks, setFacing, type Placed } from "../../src/editor/stage/objects.ts";
import { RECIPE_CHIP_PREFIX, recipeDocsOf, recipeRefOfChip } from "../../src/editor/stage/recipe-art.ts";
import { nudgeTile, objectDirectional, objectDrawnFacing, readObjectFacing, type ObjFacing, type TileSize } from "../../src/project/read/placed.ts";
import { footprintFor } from "./pack-footprints.ts";
import { esc } from "./html.ts";
type Obj = Record<string, unknown>;
type Cell = { readonly c: number; readonly r: number };
type Mark = { readonly c: number; readonly r: number; readonly letter: string; readonly pill: string; readonly name: string; readonly list: PlaceList; readonly index: number; readonly id: string; readonly n: number };
type Spot = { list: PlaceList; index: number; name: string };
export type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly banner: string | null; readonly dirty: boolean };
export type StageOut = Host & { readonly leave: boolean; readonly test: boolean; readonly then?: readonly string[]; readonly unitId?: string; readonly stageId?: string };
export type Io = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes?: () => Uint8Array };
export type Saved = { readonly ok: true; readonly files: DocText; readonly rev: number; readonly dirty: boolean } | { readonly ok: false; readonly error: "writeFailed" | "staleRev" | "readOnly"; readonly message: string; readonly files: DocText; readonly rev: number; readonly dirty: true };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; redo: Edit[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Selection | Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null; art: string | null; ghost: Cell | null; obj: number | null; objMoving: number | null; walls: boolean; movePick: boolean; radial: Radial | null };
const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], redo: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null, art: null, ghost: null, obj: null, objMoving: null, walls: false, movePick: false, radial: null });
let sess: Sess = blank("", ""), skeleton: Obj | null = null;
export function bindStage(id: string, project: string): void {
  if (sess.id !== id || sess.project !== project) {
    sess = blank(id, project);
    mapShut();
  }
}
export function dropUndo(): void {
  sess.stack = [];
  sess.redo = [];
}
/** M1-1a: the shell-owned stage session, for the Studio Sheet snapshot (selection, sheet, tool, Undo stack). */
export const stageSess = (): StageSnap => sess;

/** M1-1d: a cell no tap can be on, used when the point is off the map. */
const OFF_MAP: Cell = { c: -1, r: -1 };
/** M1-1d: true when no tool is open, so a plain tap may be re-aimed at a tall picture. */
/** M1-1k: the open contextual wheel: which cell, which kind, and which ring page. */
type Radial = { cell: Cell; who: RadialKind; index: number | null; page: number };
export const stageIdle = (): boolean => sess.tool === null && sess.moving === null && sess.painting === null;
/** M1-1k: a plain tap may open the contextual wheel only with no tool, move, paint or Move pick waiting. */
export const stageRadialTap = (): boolean => stageIdle() && !sess.movePick && sess.objMoving === null;
type HitGot = { readonly parsed: ProjectFiles; readonly stage: Obj; readonly map: Obj };
function unitsOn(got: HitGot): Cell[] {
  return marks(got.parsed, got.stage).map((m) => ({ c: m.c, r: m.r }));
}
function objectsOn(got: HitGot): Cell[][] {
  return placedRows(got.map, tileOf(got as Got)).map((row) => row.cells.map((at) => ({ c: at.c, r: at.r })));
}
/** M1-1d: the cell a tap at (x, y) client px means, or null when the tap stays on its own cell. Only with no tool open. */
export function stageTapCell(files: DocText, stageId: string, x: number, y: number, grid: GridBox, sprites: readonly SpriteBox[]): Cell | null {
  const got = bundle(files, stageId);
  if ("error" in got || !stageIdle()) {
    return null;
  }
  const cell = cellAt(x, y, grid);
  if (cell === null) {
    const over = resolveHit(OFF_MAP, x, y, [], [], sprites);
    return ["tile"].includes(over.kind) ? null : over.cell;
  }
  return resolveHit(cell, x, y, unitsOn(got), objectsOn(got), sprites).cell;
}

export function rememberTalk(doc: unknown): void { if (isObj(doc)) skeleton = doc; }
export function stageLine(value: string, max: number): string { const next = Number.isInteger(max) && max >= 0 ? [...value].slice(0, max).join("") : value; sess.line = next; return next; }
function same(a: Cell, b: Cell): boolean { return a.c === b.c && a.r === b.r; }
function docAt(files: ProjectFiles, folder: string, id: string): { readonly path: string; readonly doc: Obj } | null {
  for (const [path, doc] of Object.entries(files)) if (path.startsWith(`${folder}/`) && isObj(doc) && doc["id"] === id) return { path, doc };
  return null;
}
function chosen(files: ProjectFiles, stage: Obj): readonly string[] {
  const root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {}, gear = isObj(stage["loadout"]) ? stage["loadout"] : isObj(project["loadout"]) ? project["loadout"] : {};
  const ids = [...list(gear["required"]), ...list(gear["roster"])].filter((id): id is string => typeof id === "string"), out: string[] = [];
  for (const id of ids) if (!out.includes(id)) out.push(id);
  const cap = Math.min(typeof gear["size"] === "number" ? gear["size"] : out.length, list(stage["playerSpawns"]).length);
  return out.slice(0, cap);
}
function marks(files: ProjectFiles, stage: Obj): readonly Mark[] {
  const names = new Map<string, string>(), counts = new Map<string, number>();
  for (const [path, doc] of Object.entries(files)) if (path.startsWith("units/") && isObj(doc) && typeof doc["id"] === "string") { names.set(doc["id"], typeof doc["name"] === "string" ? doc["name"] : "Unit"); counts.set(doc["id"], badge(doc)); }
  const face = (id: string | undefined): { letter: string; name: string; id: string; n: number } => { const name = id === undefined ? "Unit" : names.get(id) ?? "Unit"; return { letter: name.slice(0, 1), name, id: id ?? "", n: id === undefined ? 0 : counts.get(id) ?? 0 }; };
  const out: Mark[] = [], team = chosen(files, stage);
  list(stage["playerSpawns"]).forEach((entry, i) => { if (!isObj(entry) || typeof entry["c"] !== "number" || typeof entry["r"] !== "number") return; const who = face(team[i]); out.push({ c: entry["c"], r: entry["r"], letter: who.letter, pill: "You", name: who.name, list: "spawn", index: i, id: who.id, n: who.n }); });
  const pill = (entry: Obj, foe: boolean): string => { if (foe) return "Enemy"; const side = entry["side"]; return side === "player" ? "You" : typeof side === "string" && side !== "" && side !== "neutral" ? "Enemy" : "NPC"; };
  const put = (entry: unknown, foe: boolean, listName: PlaceList, index: number): void => { if (!isObj(entry) || !isObj(entry["at"]) || typeof entry["at"]["c"] !== "number" || typeof entry["at"]["r"] !== "number") return; const who = face(typeof entry["unitId"] === "string" ? entry["unitId"] : undefined); out.push({ c: entry["at"]["c"], r: entry["at"]["r"], letter: who.letter, pill: pill(entry, foe), name: who.name, list: listName, index, id: who.id, n: who.n }); };
  list(stage["neutrals"]).forEach((entry, i) => put(entry, false, "npc", i));
  const pool = stage["enemyPool"]; if (isObj(pool) && pool["mode"] === "fixed") list(pool["entries"]).forEach((entry, i) => put(entry, true, "enemy", i));
  return out;
}
function tileId(map: Obj, c: number, r: number): string {
  const cols = typeof map["cols"] === "number" ? map["cols"] : 0, logic = isObj(map["logic"]) ? map["logic"] : {}, terrain = Array.isArray(logic["terrain"]) ? logic["terrain"] : [], palette = isObj(logic["palette"]) ? logic["palette"] : {}, value = terrain[r * cols + c], id = typeof value === "number" ? palette[String(value)] : undefined;
  return typeof id === "string" ? id : "floor";
}
function live(files: DocText): Obj | null {
  if (sess.draft !== null) return sess.draft; if (sess.path === null) return null; const parsed = parseProject(files); if (!parsed.ok) return null; const doc = parsed.files[sess.path]; return isObj(doc) ? structuredClone(doc) as Obj : null;
}
/** M1-1e: the writes for a Stage save; in an Empty project the lazily copied starter asset meta, recipe docs and picture bytes are saved in the same commit, even when the map itself is unchanged. */
async function starterSave(io: Io, files: DocText, next: DocText, rev: number, writes: readonly { readonly path: string; readonly text: string }[]): Promise<Write[]> {
  const bytes = await starterBytes(io.store, prefix(io.id), files);
  if (bytes.length === 0 && !starterEmpty(files)) {
    return [...writes];
  }
  const stored = await readTree(io.store, prefix(io.id)), plan = planSave(stored, next, rev, io.now);
  return [...bytes, ...(plan.ok ? plan.writes : writes)];
}
async function writeMap(io: Io, files: DocText, rev: number, map: Obj): Promise<Saved> {
  if (sess.path === null) return { ok: false, error: "writeFailed", message: "Can't open this stage", files, rev, dirty: true };
  const next = { ...files, [sess.path]: JSON.stringify(map) }, plan = planSave(files, next, rev, io.now);
  if (!plan.ok) return { ok: false, error: plan.error, message: plan.message, files, rev, dirty: true };
  const wrote = await commitWrites(io.store, prefix(io.id), await starterSave(io, files, next, rev, plan.writes));
  if (!wrote.ok) return { ok: false, error: "writeFailed", message: wrote.message, files, rev, dirty: true };
  const same = sess.draft === map; if (same) { sess.draft = null; sess.painting = null; sess.label = ""; sess.note = null; }
  const saved = await readTree(io.store, prefix(io.id));
  return { ok: true, files: saved, rev: savedRev(saved, plan.writes.length > 0 ? rev + 1 : rev), dirty: !same };
}
function savedRev(files: DocText, fallback: number): number {
  const parsed = parseProject(files);
  return parsed.ok ? storedRev(parsed.files) : fallback;
}
async function writeParts(io: Io, files: DocText, rev: number, parts: Readonly<Record<string, Obj>>): Promise<Saved> {
  const next = { ...files }; for (const [path, doc] of Object.entries(parts)) next[path] = JSON.stringify(doc);
  const plan = planSave(files, next, rev, io.now);
  if (!plan.ok) return { ok: false, error: plan.error, message: plan.message, files, rev, dirty: true };
  const wrote = await commitWrites(io.store, prefix(io.id), await starterSave(io, files, next, rev, plan.writes));
  if (!wrote.ok) return { ok: false, error: "writeFailed", message: wrote.message, files, rev, dirty: true };
  const saved = await readTree(io.store, prefix(io.id));
  return { ok: true, files: saved, rev: savedRev(saved, plan.writes.length > 0 ? rev + 1 : rev), dirty: false };
}
async function saveDocs(io: Io, host: Host, parts: Readonly<Record<string, Obj>>): Promise<StageOut> {
  const saved = await writeParts(io, host.files, host.rev, parts);
  return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: false, banner: null, leave: false, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false };
}
export async function stageCommit(io: Io, files: DocText, rev: number): Promise<Saved> {
  return sess.draft === null ? { ok: true, files, rev, dirty: false } : writeMap(io, files, rev, sess.draft);
}
function bundle(files: DocText, stageId: string): { readonly parsed: ProjectFiles; readonly stage: Obj; readonly map: Obj; readonly slice: Obj } | { readonly error: string } {
  const parsed = cachedProject(files); if (!parsed.ok) return { error: parsed.message };
  const stage = docAt(parsed.files, "stages", stageId); if (stage === null) return { error: "Can't open this stage" };
  const ref = stage.doc["mapRef"]; if (typeof ref !== "string") return { error: "Can't open this stage" };
  const map = docAt(parsed.files, "maps", ref); if (map === null) return { error: "Can't open this map" };
  const slice = parsed.files["catalogue/slice.json"]; if (!isObj(slice)) return { error: "Can't open: catalogue/slice.json" };
  sess.path = map.path; sess.stagePath = stage.path; return { parsed: parsed.files, stage: stage.doc, map: sess.draft ?? (structuredClone(map.doc) as Obj), slice };
}
type Got = Exclude<ReturnType<typeof bundle>, { readonly error: string }>;
function linkable(got: Got, placed: readonly Mark[], cell: Cell): boolean {
  const link = linkOn(got.stage, cell.c, cell.r);
  const typed = link !== null && (link["type"] === "stairs" || link["type"] === "door" || link["type"] === "gate");
  return !typed && !placed.some((item) => same(item, cell)) && !closedType(got.slice, tileId(got.map, cell.c, cell.r));
}
/** Law 12: a new placement does not block until its sheet says so (the format's own default, project-format §6.4). */
const PLACE_BLOCKS = false;
/** Law 12: one nudge-pad tap moves one art px (F4b2 card item 4). */
const NUDGE: Readonly<Record<string, readonly [number, number]>> = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
const CANT = "Can't stand here", CANT_BLOCK_UNIT = "Can't block here — a unit is standing on this spot.", CANT_BLOCK_BUSY = "Can't block here — part of it sits on a blocked or occupied tile.";
const blockReason = (row: Placed, placed: readonly Mark[]): string => row.cells.some((at) => placed.some((item) => same(item, at))) ? CANT_BLOCK_UNIT : CANT_BLOCK_BUSY;
/** Law 12 (QA F4a item 18): More's Resize row shows no size when the map has none. */
const OBJECT_LABEL = "Object", SLUG_RE = /^[a-z0-9]+(?:[-_][a-z0-9]+)+$/, SIZE_RE = /(?:[-_])(?:16|24|32|48|64)$/i;
/** M1-1m: humanize slug object names (e.g. house-red-32 -> House Red) while leaving readable labels intact. */
export function friendlyName(raw: string): string {
  const text = raw.trim();
  if (text === "" || !SLUG_RE.test(text)) return text === "" ? OBJECT_LABEL : text;
  return text.replace(SIZE_RE, "").split(/[-_]+/).filter((part) => part !== "").map((part) => part.slice(0, 1).toUpperCase() + part.slice(1)).join(" ");
}
/** Law 12: with no art picked there is no name, and footprintFor gives the 1 x 1 user-art default. */
const NO_NAME = "", STAGE_FALLBACK = "Stage";
function tileOf(got: Got): TileSize {
  const root = got.parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
  return nudgeTile(got.map, project["settings"]);
}
/** Object art (F4b2 item 1): the project's sprite pictures with no clips that no unit wears. */
function objectArt(got: Got): Chip[] {
  const root = got.parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {}, worn = new Set<unknown>();
  for (const [path, doc] of Object.entries(got.parsed)) {
    if (path.startsWith("units/") && isObj(doc)) {
      worn.add(doc["sprite"]);
    }
  }
  const assets = Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && (meta["clips"] === undefined || objectDirectional(meta["clips"])) && !worn.has(id) ? [{ id, label: friendlyName(typeof meta["name"] === "string" ? meta["name"] : id), tone: "mine", pic: artPicture(got.parsed, got.map, id) }] : []));
  const recipes = recipeDocsOf(got.parsed).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: friendlyName(r.name), tone: "mine", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
  const extra = starterObjects(got.parsed).map((o) => ({ id: o.id, label: friendlyName(o.label), tone: "fantasy", pic: artPicture(got.parsed, got.map, o.id) }));
  const more = recipeDocsStarter(starterFiles(got.parsed)).filter((r) => !recipes.some((c) => c.id === `${RECIPE_CHIP_PREFIX}${r.ref}`)).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: friendlyName(r.name), tone: "fantasy", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
  return [...assets, ...extra, ...recipes, ...more];
}
/** A blocking object may not stand on a closed tile, a unit or a link (the maker's own check; the grid rule is objectFits). */
const blockBusyAt = (got: Got, placed: readonly Mark[]) => (cell: Cell): boolean => placed.some((item) => same(item, cell)) || linkOn(got.stage, cell.c, cell.r) !== null;
const busyAt = (got: Got, placed: readonly Mark[]) => (cell: Cell): boolean => closedType(got.slice, tileId(got.map, cell.c, cell.r)) || blockBusyAt(got, placed)(cell);
const openRow = (got: Got): Placed | null => placedRows(got.map, tileOf(got)).find((row) => row.index === sess.obj) ?? null;
function ghostOf(got: Got): { readonly at: Cell; readonly w: number; readonly h: number; readonly blocks: boolean; readonly skip: number | null } | null {
  const moving = sess.objMoving === null ? null : placedRows(got.map, tileOf(got)).find((row) => row.index === sess.objMoving) ?? null, fp = moving === null ? artFootprint(got, sess.art ?? NO_NAME) : moving.seat.footprint ?? ONE_CELL;
  return sess.ghost === null || (moving === null && sess.art === null) ? null : { at: sess.ghost, w: fp.w, h: fp.h, blocks: moving === null ? PLACE_BLOCKS : moving.seat.blocks, skip: moving === null ? null : moving.index };
}
const artFootprint = (got: Got, id: string): { readonly w: number; readonly h: number } => {
  const ref = recipeRefOfChip(id);
  return ref === null ? footprintFor(id) : recipeDocsStarter(starterFiles(got.parsed)).find((r) => r.ref === ref)?.footprint ?? ONE_CELL;
};
const SOUTH_FACE = "S";
/** M1-1g: Facing buttons on the placed-object sheet, only for a directional asset; a facing whose own frame was not drawn is not offered. */
function faceRow(got: Got, row: Placed): string {
  if (row.assetId === null) return "";
  const root = got.parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {}, bag = isObj(project["assets"]) ? project["assets"] : {}, meta = Object.hasOwn(bag, row.assetId) ? bag[row.assetId] : undefined, clips = isObj(meta) ? meta["clips"] : undefined;
  if (!objectDirectional(clips)) return "";
  const cur = readObjectFacing(row.facing).facing ?? SOUTH_FACE, faces: readonly (readonly [ObjFacing, string])[] = [["S", "South"], ["N", "North"], ["E", "East"], ["W", "West"]];
  const opts = faces.filter(([f]) => f === cur || objectDrawnFacing(clips, f)).map(([f, word]) => `<button type="button" class="seg-opt" aria-pressed="${f === cur}" aria-label="Facing: ${word}"${f === cur ? "" : ` data-act="s:obj-face:${f}"`}><span>${word}</span></button>`).join("");
  return `<div class="seg-row"><span class="seg-label">Facing</span><span class="seg" role="group">${opts}</span></div>`;
}
function objectTitle(got: Got, row: Placed, art: readonly Chip[] = objectArt(got)): string {
  const cid = row.recipe !== null ? `${RECIPE_CHIP_PREFIX}${row.recipe.ref}` : row.assetId ?? NO_NAME;
  const meta = row.assetId === null ? undefined : assetsOf(got)[row.assetId], named = isObj(meta) && typeof meta["name"] === "string" ? meta["name"] : undefined;
  const fallback = row.recipe !== null ? row.recipe.ref : named ?? row.assetId ?? NO_NAME;
  return friendlyName(art.find((chip) => chip.id === cid)?.label ?? fallback);
}
/** M1-1n Events tail: the tapped link's name, Autosave here and Remove link. */
function eventTail(got: Got, names: readonly { readonly id: string; readonly name: string }[]): string {
  const at = sess.sheet, linked = at === null ? null : linkOn(got.stage, at.c, at.r);
  if (at === null || linked === null) {
    return sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
  }
  const type = linked["type"], label = type === "stairs" || type === "door" || type === "gate" ? LINK_LABEL[type] : "Link", to = typeof linked["to"] === "string" ? names.find((row) => row.id === linked["to"])?.name ?? STAGE_FALLBACK : "";
  return `<p class="sub">${esc(label)} to ${esc(to)} · Tile ${at.c},${at.r}</p><div class="tray-acts">${seg("Autosave here", linked["autosave"] === true, "s:autosave")}<button type="button" class="btn danger" data-act="s:unlink">Remove link</button></div>`;
}
function objectsHtml(got: Got, others: boolean): string {
  const row = sess.obj === null ? null : openRow(got), art = objectArt(got);
  if (row !== null) {
    return placedSheet(objectTitle(got, row, art), row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"), faceRow(got, row), sess.note ?? NO_NAME);
  }
  return objectsSheet(sess.aim, others, art, sess.art, "");
}
/** M1-1e: a paint stroke map; in an Empty project with no ground tileset the starter tileset is copied (in memory) and its ground layer added first. */
function painted(host: Host, map: Obj, cells: readonly Cell[], type: string, project: unknown): { readonly files: DocText; readonly map: Obj } {
  const ground = starterGround(host.files, map), files = ground.files, root = parseProject(files);
  return { files, map: retile(paintCells(ground.map, cells, type), root.ok ? root.files["project.json"] : project) };
}
async function commitMap(io: Io, host: Host, map: Obj, prior: Obj): Promise<StageOut> {
  if (sess.path === null) {
    return { ...host, banner: "Can't open this map", leave: false, test: false };
  }
  const prev = sess.stack, prevRedo = sess.redo;
  recordEdit(sess, { map: structuredClone(prior) }, "map");
  const out = await saveDocs(io, host, { [sess.path]: map });
  if (out.banner !== null) {
    sess.stack = prev;
    sess.redo = prevRedo;
  }
  return out;
}
async function objectTap(got: Got, placed: readonly Mark[], cell: Cell, host: Host, io: Io): Promise<StageOut> {
  sess.sel = pickSel(got, placed, cell);
  if (sess.ghost !== null && same(sess.ghost, cell) && (sess.art !== null || sess.objMoving !== null)) {
    return kept(host);
  }
  sess.ghost = cell;
  const ghost = ghostOf(got);
  if (sess.objMoving === null || ghost === null || ghost.skip === null) {
    sess.obj = sess.art === null ? placedAt(placedRows(got.map, tileOf(got)), cell)?.index ?? null : null;
    return kept(host);
  }
  if (!objectFits(got.map, cell, ghost, ghost.blocks, ghost.skip, busyAt(got, placed))) {
    sess.note = CANT;
    return kept(host);
  }
  sess.objMoving = null;
  sess.ghost = null;
  sess.note = null;
  return commitMap(io, host, moveObject(got.map, ghost.skip, cell), got.map);
}
type Ghost = { readonly cls: string; readonly cells: ReadonlySet<string> };
/** UX Option A (17 Dec): the bar's ghost line for the picked art. A move shows it only on a spot that can't take the object. */
function ghostBar(got: Got, placed: readonly Mark[]): string {
  const ghost = ghostOf(got);
  if (ghost === null) {
    return "";
  }
  const fits = objectFits(got.map, ghost.at, ghost, ghost.blocks, ghost.skip, busyAt(got, placed));
  return sess.objMoving !== null && fits ? "" : ghostLine(fits, sess.objMoving === null);
}
function ghostCells(got: Got, placed: readonly Mark[]): Ghost {
  const ghost = ghostOf(got), cells = new Set<string>();
  if (ghost === null) {
    return { cls: "", cells };
  }
  const fits = objectFits(got.map, ghost.at, ghost, ghost.blocks, ghost.skip, busyAt(got, placed)), cols = Number(got.map["cols"]) || 0, rows = Number(got.map["rows"]) || 0;
  for (let dc = 0; dc < Math.min(ghost.w, cols); dc += 1) {
    for (let dr = 0; dr < Math.min(ghost.h, rows); dr += 1) cells.add(`${ghost.at.c + dc},${ghost.at.r - dr}`);
  }
  return { cls: fits ? "ok" : "bad", cells };
}
function toolHtml(got: Got, host: Host, others: boolean): string {
  if (sess.tool === "paint") {
    const chips = sheetRows(got.slice, false).map((row) => ({ id: row.id, label: row.label, tone: tone(row.id), pic: chipPicture(got.parsed, got.map, row.id) }));
    return paintSheet(chips, sess.painting, sess.label);
  }
  if (sess.tool === "objects") return objectsHtml(got, others);
  if (sess.tool === "erase") return eraseStrip();
  if (sess.tool === "events") return eventsSheet(sess.aim, others, eventTail(got, stageRows(host.files)));
  if (sess.tool !== "more") return "";
  return moreSheet();
}
function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
/** M1-1c: the selection for a tapped cell: the unit standing there, else the object covering it, else the tile. */
function pickSel(got: Got, placed: readonly Mark[], cell: Cell): Selection {
  const mark = placed.find((item) => same(item, cell));
  if (mark !== undefined) {
    return select("unit", mark.list + ":" + String(mark.index), cell);
  }
  const rows = list(got.map["objects"]);
  const obj = placedRows(got.map, tileOf(got)).find((row) => row.cells.some((at) => at.c === cell.c && at.r === cell.r));
  const row = obj === undefined ? null : rows[obj.index];
  if (obj !== undefined) {
    return select("object", isObj(row) && typeof row["id"] === "string" ? row["id"] : String(obj.index), cell);
  }
  return select("tile", "", cell);
}
function liveSel(got: Got, placed: readonly Mark[]): Cell | null {
  const units = new Set(placed.map((mark) => mark.list + ":" + String(mark.index))), rows = list(got.map["objects"]), objects = new Set<string>();
  for (const row of placedRows(got.map, tileOf(got))) {
    const doc = rows[row.index];
    objects.add(isObj(doc) && typeof doc["id"] === "string" ? doc["id"] : String(row.index));
  }
  const cols = typeof got.map["cols"] === "number" ? got.map["cols"] : 0, count = typeof got.map["rows"] === "number" ? got.map["rows"] : 0;
  sess.sel = validSelection(sess.sel, cols, count, units, objects);
  return selCell(sess.sel);
}
function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles, objs: readonly Placed[], ghost: Ghost): string {
  const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
  const marksBy = new Map<string, Mark>(), linksBy = new Map<string, unknown>(), seatsBy = new Map<string, Placed>(), coversBy = new Set<string>();
  for (const item of placed) {
    if (!marksBy.has(`${item.c},${item.r}`)) {
      marksBy.set(`${item.c},${item.r}`, item);
    }
  }
  for (const link of list(stage["links"])) {
    if (isObj(link) && isObj(link["at"])) {
      const key = `${String(link["at"]["c"])},${String(link["at"]["r"])}`;
      if (!linksBy.has(key)) {
        linksBy.set(key, link);
      }
    }
  }
  for (const row of objs) {
    const seat = `${row.seat.at.c},${row.seat.at.r}`;
    if (!seatsBy.has(seat)) {
      seatsBy.set(seat, row);
    }
    for (const cell of row.cells) {
      coversBy.add(`${cell.c},${cell.r}`);
    }
  }
  let html = `<div class="grid${sess.gridOn ? "" : " off"}" style="grid-template-columns:repeat(${cols},48px)">`;
  for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
    const id = tileId(map, c, r), label = typeLabel(slice, id), mark = marksBy.get(`${c},${r}`) ?? null;
    const hit = linksBy.get(`${c},${r}`), word = isObj(hit) && hit["type"] === "stairs" ? "Stairs" : isObj(hit) && hit["type"] === "door" ? "Door" : isObj(hit) && hit["type"] === "gate" ? "Gate" : "", glyph = word === "Stairs" ? "S↗" : word === "Door" ? "D↗" : word === "Gate" ? "G↗" : "", text = glyph !== "" && mark === null ? glyph : mark !== null || label.length > 5 ? label.slice(0, 1) : label, on = sel !== null && sel.c === c && sel.r === r ? " on" : "";
    const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
    const sit = seatsBy.get(`${c},${r}`), wide = sit === undefined ? 1 : (sit.seat.footprint ?? ONE_CELL).w;
    const art = sit === undefined || sess.simple ? "" : sit.recipe !== null ? recipeObjectPicture(files, map, sit.recipe, wide, sit.nudge) : sit.assetId === null ? "" : objectPicture(files, map, sit.assetId, wide, sit.nudge, sit.facing);
    const unitPics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id);
    const tokenCls = mark === null || unitPics.includes('class="tall"') ? "" : mark.pill === "Enemy" ? " token foe" : mark.pill === "You" ? " token you" : " token npc";
    const who = mark === null ? "" : `<span class="who${tokenCls}">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
    const pics = unitPics + art, bare = pics !== "" && glyph === "" ? " pic-on" : "";
    const marked = `${coversBy.has(`${c},${r}`) ? " data-obj" : ""}${ghost.cells.has(`${c},${r}`) ? ` data-ghost="${ghost.cls}"` : ""}`, lit = sess.tool === "events" && word !== "" ? " ev" : "";
    html += `<button type="button" class="cell t-${tone(id)}${on}${bare}${lit}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}"${marked}>${pics}<span>${esc(text)}</span>${who}${star}</button>`;
  }
  return `${html}</div>`;
}
export function stageRows(files: DocText): { readonly id: string; readonly name: string }[] {
  const parsed = cachedProject(files); if (!parsed.ok) return [];
  const root = parsed.files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
  return list(project["stages"]).flatMap((id) => { if (typeof id !== "string") return []; const stage = docAt(parsed.files, "stages", id); return stage === null ? [] : [{ id, name: typeof stage.doc["name"] === "string" ? stage.doc["name"] : id }]; });
}
function unitChoices(files: ProjectFiles): { readonly id: string; readonly name: string }[] {
  const out: { id: string; name: string }[] = [];
  for (const [path, doc] of Object.entries(files)) if (path.startsWith("units/") && isObj(doc) && typeof doc["id"] === "string") out.push({ id: doc["id"], name: typeof doc["name"] === "string" ? doc["name"] : "Unit" });
  return out;
}
function lineOf(files: ProjectFiles, stage: Obj, index: number): string {
  const entry = list(stage["neutrals"])[index]; if (!isObj(entry)) return "";
  for (const id of list(entry["setupIds"])) if (typeof id === "string") for (const [path, doc] of Object.entries(files)) {
    if (!path.startsWith("setups/") || !isObj(doc) || doc["id"] !== id || !isObj(doc["answers"])) continue;
    const line = doc["answers"]["line"]; if (isObj(line) && typeof line["value"] === "string") return line["value"];
  }
  return "";
}
function askName(files: ProjectFiles, stage: Obj, index: number): string {
  const entry = list(stage["neutrals"])[index], id = isObj(entry) && typeof entry["unitId"] === "string" ? entry["unitId"] : "";
  return unitChoices(files).find((unit) => unit.id === id)?.name ?? "Unit";
}
const teamOf = (pill: string): string => pill === "You" ? "Your team" : pill === "Enemy" ? "Enemy" : "NPC";
async function commitStage(io: Io, host: Host, stage: Obj, prior: Obj, extra: Readonly<Record<string, Obj>> = {}): Promise<StageOut> {
  if (sess.stagePath === null) return { ...host, banner: "Can't open this stage", leave: false, test: false };
  const prev = sess.stack, prevRedo = sess.redo; recordEdit(sess, { stage: structuredClone(prior) }, "stage");
  const out = await saveDocs(io, host, { [sess.stagePath]: stage, ...extra }); if (out.banner !== null) { sess.stack = prev; sess.redo = prevRedo; } return out;
}
export function stageScreen(stageId: string, host: Host): string {
  const got = bundle(host.files, stageId);
  if ("error" in got) return `<header class="topbar"><button type="button" class="btn ghost" data-act="s:back">${icon("back")}Back</button><h1>Stage</h1></header><div class="body"><p class="banner bad" role="alert">${esc(got.error)}</p></div>`;
  const name = typeof got.stage["name"] === "string" ? got.stage["name"] : "Stage", placed = marks(got.parsed, got.stage);
  let users = 0; for (const [path, doc] of Object.entries(got.parsed)) if (path.startsWith("stages/") && isObj(doc) && doc["mapRef"] === got.stage["mapRef"]) users += 1;
  const note = users > 1 ? `<p class="sub">This map is used by ${users} stages. Painting changes all of them.</p>` : "";
  const code = host.banner !== null && host.banner.startsWith("Couldn't save") ? "writeFailed" : host.banner !== null && host.banner.startsWith("This project changed") ? "staleRev" : "";
  const banner = host.banner === null ? "" : `<p class="banner bad" role="alert"${code === "" ? "" : ` data-error="${code}"`}>${esc(host.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`;
  const dot = host.dirty || sess.draft !== null ? `<span class="dot" aria-label="Unsaved"></span>` : "";
  const bar = `<button type="button" class="stage-pill" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button>`;
  const cell = sess.sheet, mark = cell === null ? null : placed.find((item) => same(item, cell)) ?? null;
  const names = stageRows(host.files);
  const stood = mark === null ? "" : `${unitButtons(mark.pill === "NPC", mark.id !== "" && stageFor(got.parsed, mark.id) !== null)}`;
  const place = cell !== null && linkable(got, placed, cell) ? placeButtons(placeRows(got.stage)) : "";
  const title = mark === null ? "Add here" : `${esc(mark.name)} · ${esc(teamOf(mark.pill))}`;
  const where = mark === null && cell !== null ? `<p class="sub">Tile ${cell.c},${cell.r}</p>` : "";
  const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
  const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}${seg("Simple blocks", sess.simple, "s:simple")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
  const confirm = !host.readOnly && sess.confirm ? `<div class="scrim"><div class="sheet" role="dialog"><h2>Start new</h2><p>Every tile goes back to Floor, and every NPC and enemy is removed. Your team's start tiles stay. You can Undo this.</p><button type="button" class="btn danger" data-act="s:fresh-go">Start new</button><button type="button" class="btn ghost" data-act="s:close">Cancel</button></div></div>` : "";
  const noted = sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
  const painting = sess.painting === null ? "" : `<div class="chip" role="status"><span>Painting ${esc(sess.label)} · Tap more tiles</span><button type="button" class="btn ghost" data-act="s:done">Done</button></div>`;
  const ghost = sess.tool === "objects" && sess.obj === null ? ghostBar(got, placed) : "";
  const chip = `${sess.tool === "paint" ? "" : painting}${sess.moving === null ? "" : moveChip(sess.moving.name)}${sess.objMoving === null ? "" : moveChip("object")}${ghost}${noted}`;
  const dock = chip === "" ? "" : `<div class="dock">${chip}</div>`;
  const info = infoText(got.stage, chosen(got.parsed, got.stage).length).map((line) => `<p class="sub">${esc(line)}</p>`).join("");
  const who = sess.ask === null ? "" : askName(got.parsed, got.stage, sess.ask);
  const ask = sess.ask === null ? "" : sess.talking ? talkSheet(who, talkLimit(got.slice), sess.line) : askSheet(who);
  const pick = sess.pick === null ? "" : unitPicker(unitChoices(got.parsed));
  const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
  const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
  const pills = pillBar({ readOnly: host.readOnly, canUndo: canUndo(sess.stack), canRedo: canRedo(sess) });
  const rail = railHtml({ files: got.parsed, stage: got.stage, readOnly: host.readOnly, painting: sess.painting !== null || sess.tool === "paint" || sess.tool === "erase" || sess.tool === "events", gridOn: sess.gridOn, simple: sess.simple });
  const mapCols = typeof got.map["cols"] === "number" ? got.map["cols"] : 0, mapRows = typeof got.map["rows"] === "number" ? got.map["rows"] : 0, objs = mapOpen() ? placedRows(got.map, tileOf(got)) : [];
  const mini: MiniCell[] = [];
  for (let r = 0; mapOpen() && r < mapRows; r += 1) {
    for (let c = 0; c < mapCols; c += 1) {
      mini.push({ tone: tone(tileId(got.map, c, r)), unit: placed.some((m) => m.c === c && m.r === r), object: objs.some((row) => row.cells.some((at) => at.c === c && at.r === r)) });
    }
  }
  const overMap = mapOpen() ? mapOverview(name, mapCols, mapRows, mini) : "";
  const wheel = radialView(got, placed, host);
  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><div class="lit-layer lit-${lightingOf(got.parsed["project.json"], got.stage)}" aria-hidden="true"></div>${rail}${overMap}${pills}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${dockBar({ open: rulesOpen() ? "rules" : sess.tool, readOnly: host.readOnly, walls: sess.walls && sess.tool === "paint", moving: sess.movePick || sess.moving !== null || sess.objMoving !== null })}${over}<div class="radial-layer">${wheel}</div>`;
}
/** The docs as they are now, in the old snapshot shapes, so Undo can keep them for Redo. */
function currentDocs(files: DocText): { readonly map: Obj | null; readonly stage: Obj | null } {
  const map = live(files), parsed = parseProject(files);
  const stage = parsed.ok && sess.stagePath !== null ? parsed.files[sess.stagePath] : undefined;
  return { map: map === null ? null : structuredClone(map) as Obj, stage: isObj(stage) ? structuredClone(stage) as Obj : null };
}
/** Put a snapshot back: a bare map (paint), { map } and/or { stage }, or the { map, stage } docs kept for Redo. */
async function restoreSnap(io: Io, host: Host, snap: unknown): Promise<StageOut> {
  if (isObj(snap) && typeof snap["cols"] === "number") {
    sess.draft = snap;
    const saved = await writeMap(io, host.files, host.rev, snap);
    if (!saved.ok) {
      return { ...host, dirty: true, banner: saved.message, leave: false, test: false };
    }
    return { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: null, leave: false, test: false };
  }
  if (!isObj(snap)) {
    return kept(host);
  }
  const map = isObj(snap["map"]) ? snap["map"] : null, stage = isObj(snap["stage"]) ? snap["stage"] : null, parts: Record<string, Obj> = {};
  if (map !== null && sess.path !== null) {
    parts[sess.path] = map;
  }
  if (stage !== null && sess.stagePath !== null) {
    parts[sess.stagePath] = stage;
  }
  if (Object.keys(parts).length === 0) {
    return kept(host);
  }
  sess.draft = null;
  return saveDocs(io, host, parts);
}
function kept(host: Host): StageOut { return { ...host, leave: false, test: false }; }
function dropObject(): void {
  sess.art = null;
  sess.ghost = null;
  sess.obj = null;
  sess.objMoving = null;
}
async function pickTool(next: Tool | null, stageId: string, host: Host, io: Io): Promise<StageOut> {
  if (next === null) return kept(host);
  if (host.readOnly && next !== "more") return kept(host);
  sess.tool = next === sess.tool || next === "rules" ? null : next;
  for (const key of TRAY_KEYS) drawerSetMin(key, false);
  sess.walls = false;
  sess.movePick = false;
  sess.aim = null;
  sess.sheet = null;
  sess.note = null;
  dropObject();
  const out = sess.painting === null ? kept(host) : await stageClick("s:done", stageId, host, io);
  return next === "rules" ? { ...out, then: ["r:open"] } : out;
}
function moreRow(name: string, stageId: string, host: Host): StageOut {
  sess.tool = null;
  const got = bundle(host.files, stageId);
  const mapId = "error" in got || typeof got.stage["mapRef"] !== "string" ? "" : got.stage["mapRef"];
  if (name === "resize" && mapId === "") return { ...kept(host), banner: "Can't open this map" };
  const rows: Record<string, readonly string[]> = { bakeSketchbook: ["sb:open"], effects: ["m:effects"], art: ["b:open"], fresh: ["m:close", "s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
  const then = rows[name];
  return then === undefined ? kept(host) : { ...kept(host), then };
}
/** M1-1n: the first canvas tap while a picker drawer is expanded tucks it into the collapsed strip. */
function tuck(key: string): void {
  drawerSetMin(key, true);
}
/** M1-1n Erase tap: terrain back to Floor, the prop covering the cell and any stage link on it go; units stay. One combined { map, stage } Undo. */
async function eraseTap(got: Got, cell: Cell, host: Host, io: Io): Promise<StageOut> {
  const hit = placedAt(placedRows(got.map, tileOf(got)), cell), linked = linkOn(got.stage, cell.c, cell.r) !== null, ground = tileId(got.map, cell.c, cell.r) !== FLOOR;
  sess.note = null;
  if (hit === null && !linked && !ground) {
    return kept(host);
  }
  if (sess.path === null || sess.stagePath === null) {
    return { ...host, banner: "Can't open this map", leave: false, test: false };
  }
  const bare = hit === null ? got.map : removeObject(got.map, hit.index), stroke = ground ? painted(host, bare, [cell], FLOOR, got.parsed["project.json"]) : { files: host.files, map: bare };
  const prev = sess.stack, prevRedo = sess.redo;
  recordEdit(sess, { map: structuredClone(got.map) as Obj, stage: structuredClone(got.stage) as Obj }, "erase");
  const parts: Record<string, Obj> = { [sess.path]: stroke.map };
  if (linked) {
    parts[sess.stagePath] = removeLink(got.stage, cell.c, cell.r);
  }
  const out = await saveDocs(io, { ...host, files: stroke.files }, parts);
  if (out.banner !== null) {
    sess.stack = prev;
    sess.redo = prevRedo;
  }
  return out;
}
/** M1-1n Events tap: an existing link opens its Autosave here / Remove link tail; with a link type picked, a free tile opens Goes-to. */
function eventTap(got: Got, placed: readonly Mark[], cell: Cell, host: Host): StageOut {
  sess.sel = pickSel(got, placed, cell);
  if (linkOn(got.stage, cell.c, cell.r) !== null) {
    drawerSetMin("events", false);
    sess.sheet = cell;
    sess.note = null;
    return kept(host);
  }
  tuck("events");
  sess.sheet = null;
  if (sess.aim === null) {
    return kept(host);
  }
  if (!linkable(got, placed, cell)) {
    sess.note = "Can't link here";
    return kept(host);
  }
  sess.note = null;
  sess.sheet = cell;
  sess.link = sess.aim;
  sess.aim = null;
  return kept(host);
}
function aimTool(got: Got, placed: readonly Mark[], cell: Cell, host: Host): StageOut {
  if (sess.tool !== "objects" || sess.aim === null) return kept(host);
  sess.sel = pickSel(got, placed, cell);
  if (!linkable(got, placed, cell)) {
    sess.note = "Can't link here";
    return kept(host);
  }
  sess.note = null;
  sess.sheet = cell;
  sess.link = sess.aim;
  sess.aim = null;
  return kept(host);
}
const TRAY_KEYS: readonly string[] = ["paint", "objects", "events"], FLOOR = "floor", WALL = "wall-block", MOVE_NOTE = "Tap a unit or object to move";
function assetsOf(got: Got): Obj {
  const root = got.parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
  return isObj(project["assets"]) ? project["assets"] : {};
}
/** Dock Walls opens the Paint sheet with Wall block picked; dock Move waits for a tap on a unit or object, then uses the existing move. */
async function dockPick(walls: boolean, stageId: string, host: Host, io: Io): Promise<StageOut> {
  if (walls) {
    const again = sess.walls && sess.tool === "paint";
    const out = await pickTool(again ? "paint" : sess.tool === "paint" ? null : "paint", stageId, host, io);
    if (again) {
      return out;
    }
    sess.tool = "paint";
    sess.walls = true;
    const got = bundle(host.files, stageId), row = "error" in got ? undefined : sheetRows(got.slice, false).find((item) => item.id === WALL);
    if (row !== undefined) {
      sess.painting = row.id;
      sess.label = row.label;
    }
    return out;
  }
  const was = sess.movePick;
  sess.tool = null;
  sess.walls = false;
  sess.sheet = null;
  sess.movePick = !was;
  sess.note = was ? null : MOVE_NOTE;
  return kept(host);
}
const SOUTH = "S", FACES: readonly ObjFacing[] = ["S", "W", "N", "E"];
/** M1-1k: the next drawn facing after the stored one (South when none is stored), or null when the object has no facing frames. */
function nextFacing(got: Got, row: Placed): ObjFacing | null {
  const meta = row.assetId === null ? undefined : assetsOf(got)[row.assetId], clips = isObj(meta) ? meta["clips"] : undefined;
  if (row.assetId === null || !objectDirectional(clips)) return null;
  const cur = readObjectFacing(row.facing).facing ?? SOUTH, drawn = FACES.filter((f) => f === cur || objectDrawnFacing(clips, f));
  return drawn.length < 2 ? null : drawn[(drawn.indexOf(cur) + 1) % drawn.length] ?? null;
}
function radialActions(got: Got, placed: readonly Mark[], rad: Radial): RadialAction[] {
  const mark = placed.find((item) => same(item, rad.cell)) ?? null, row = ["object"].includes(rad.who) ? placedRows(got.map, tileOf(got)).find((item) => item.index === rad.index) ?? null : null;
  return RADIAL_ACTIONS[rad.who].filter((a) => {
    if (["unit"].includes(rad.who) && a.id === "what" && mark !== null && !["npc"].includes(mark.list)) return mark.id !== "";
    if (["unit"].includes(rad.who) && a.id === "what") return mark !== null && ["npc"].includes(mark.list);
    if (["unit"].includes(rad.who) && a.id === "try") return mark !== null && mark.id !== "" && stageFor(got.parsed, mark.id) !== null;
    return !(["object"].includes(rad.who) && a.id === "turn") || (row !== null && nextFacing(got, row) !== null);
  });
}
/** M1-1k: the contextual wheel for the tap-selected unit, object or tile; nothing while a sheet or prompt is open. */
function radialView(got: Got, placed: readonly Mark[], host: Host): string {
  const rad = sess.radial;
  if (rad === null || host.readOnly || !stageRadialTap() || sess.sheet !== null || sess.ask !== null || sess.pick !== null || sess.link !== null || sess.tool !== null) return "";
  const mark = placed.find((item) => same(item, rad.cell)) ?? null, obj = rad.index === null ? null : placedRows(got.map, tileOf(got)).find((item) => item.index === rad.index) ?? null, title = ["unit"].includes(rad.who) && mark !== null ? mark.name : ["object"].includes(rad.who) ? (obj === null ? OBJECT_LABEL : objectTitle(got, obj)) : "Tile " + String(rad.cell.c) + "," + String(rad.cell.r);
  return radialHtml({ who: rad.who, at: String(rad.cell.c) + "," + String(rad.cell.r), title, actions: radialActions(got, placed, rad), first: ["unit"].includes(rad.who) ? "what" : null, page: rad.page });
}
function openRadial(got: Got, placed: readonly Mark[], cell: Cell): void {
  const sel = pickSel(got, placed, cell), obj = placedAt(placedRows(got.map, tileOf(got)), cell) ?? null;
  const who: RadialKind = sel !== null && ["unit"].includes(sel.kind) ? "unit" : sel !== null && ["object"].includes(sel.kind) ? "object" : "tile";
  sess.sel = sel;
  sess.sheet = null;
  sess.view = false;
  sess.confirm = false;
  sess.radial = { cell, who, index: ["object"].includes(who) && obj !== null ? obj.index : null, page: 0 };
  mapShut();
}
async function radialDo(what: string, got: Got, placed: readonly Mark[], stageId: string, host: Host, io: Io): Promise<StageOut> {
  const rad = sess.radial;
  if (rad === null) return kept(host);
  if (what === "page:next" || what === "page:back") {
    rad.page = what === "page:next" ? 1 : 0;
    return kept(host);
  }
  if (what === "close") {
    sess.radial = null;
    return kept(host);
  }
  const row = rad.index === null ? null : placedRows(got.map, tileOf(got)).find((item) => item.index === rad.index) ?? null;
  if (["object"].includes(rad.who) && row !== null && what === "turn") {
    const next = nextFacing(got, row);
    return next === null ? kept(host) : commitMap(io, host, setFacing(got.map, row.index, next), got.map);
  }
  if (["object"].includes(rad.who) && row !== null && what === "blocks") {
    if (!row.seat.blocks && !objectFits(got.map, row.seat.at, row.seat.footprint ?? ONE_CELL, true, row.index, blockBusyAt(got, placed))) {
      sess.radial = null;
      sess.note = blockReason(row, placed);
      return kept(host);
    }
    sess.note = null;
    return commitMap(io, host, setBlocks(got.map, row.index, !row.seat.blocks), got.map);
  }
  sess.radial = null;
  if (what === "details" || what === "add" || what === "unit") {
    if (["object"].includes(rad.who) && row !== null) {
      sess.tool = "objects";
      sess.obj = row.index;
      return kept(host);
    }
    sess.sheet = rad.cell;
    return kept(host);
  }
  if (what === "paint" || what === "object") return pickTool(what === "paint" ? "paint" : "objects", stageId, host, io);
  if (["object"].includes(rad.who) && row !== null && (what === "move" || what === "remove")) {
    sess.tool = "objects";
    sess.obj = row.index;
    const out = await stageClick(what === "move" ? "s:obj-move" : "s:obj-delete", stageId, host, io);
    sess.tool = null;
    sess.obj = null;
    return out;
  }
  sess.sheet = rad.cell;
  const mark = placed.find((item) => same(item, rad.cell)) ?? null;
  const unitAct: Readonly<Record<string, string>> = { what: mark !== null && ["npc"].includes(mark.list) ? "s:ask" : "s:edit", move: "s:move", try: "s:try", remove: "s:delete" }, act = unitAct[what];
  if (!["unit"].includes(rad.who) || act === undefined) {
    sess.sheet = null;
    return kept(host);
  }
  const out = await stageClick(act, stageId, host, io);
  sess.sheet = null;
  return out;
}
export async function stageClick(act: string, stageId: string, host: Host, io: Io): Promise<StageOut> {
  if (act === "s:back") { if (host.readOnly || sess.draft === null) return { ...host, leave: true, test: false }; const saved = await writeMap(io, host.files, host.rev, sess.draft); return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: host.readOnly ? host.banner : null, leave: true, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false }; }
  if (act === "s:test") return { ...host, leave: false, test: true };
  if (act.startsWith("s:rad:")) {
    const what = act.slice(6);
    if (what === "close") {
      sess.radial = null;
      return kept(host);
    }
    if (host.readOnly) return kept(host);
    const at = bundle(host.files, stageId);
    if ("error" in at) return kept(host);
    if (what.startsWith("open:")) {
      const [cs, rs] = what.slice(5).split(","), c = Number(cs), r = Number(rs);
      if (!Number.isInteger(c) || !Number.isInteger(r) || !stageRadialTap()) return kept(host);
      openRadial(at, marks(at.parsed, at.stage), { c, r });
      return kept(host);
    }
    return radialDo(what, at, marks(at.parsed, at.stage), stageId, host, io);
  }
  sess.radial = null;
  if (act === "s:close") { sess.sheet = null; sess.view = false; sess.confirm = false; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null; return kept(host); }
  if (act === "s:recentre") return kept(host);
  if (act === "s:map") {
    mapToggle();
    return kept(host);
  }
  if (act === "s:map:close" || act.startsWith("s:map:go:")) {
    mapShut();
    return kept(host);
  }
  if (drawerChip(act)) return kept(host);
  if (drawerFold(act)) return kept(host);
  if (act === "s:view") { sess.view = true; sess.sheet = null; sess.confirm = false; return kept(host); }
  if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
  if (act === "s:simple") {
    sess.simple = !sess.simple;
    return kept(host);
  }
  if (act.startsWith("s:tool:")) return pickTool(toolOf(act.slice(7)), stageId, host, io);
  if (act === "s:dock:walls" || act === "s:dock:move") {
    if (host.readOnly) return kept(host);
    return dockPick(act === "s:dock:walls", stageId, host, io);
  }
  if (act.startsWith("s:more:")) return moreRow(act.slice(7), stageId, host);
  if (railTap(act)) {
    return act === "s:rail:rules" ? { ...kept(host), then: ["r:open"] } : kept(host);
  }
  if (act.startsWith("s:rail:paint:")) {
    if (host.readOnly) {
      return kept(host);
    }
    const out = await pickTool("paint", stageId, host, io);
    if (out.banner !== null) {
      return out;
    }
    sess.tool = "paint";
    return stageClick("s:paint:" + act.slice(13), stageId, out, io);
  }
  if (host.readOnly) return kept(host);
  const got = bundle(host.files, stageId); if ("error" in got) return { ...host, banner: got.error, leave: false, test: false };
  const placed = marks(got.parsed, got.stage);
  const lit = litPick(act);
  if (lit !== null) {
    if (lit.level === "stage") {
      return commitStage(io, host, withStageLit(got.stage, lit.value), got.stage);
    }
    const root = got.parsed["project.json"];
    if (lit.value === null || !isObj(root)) {
      return kept(host);
    }
    return saveDocs(io, host, { "project.json": withProjectLit(root, lit.value) });
  }
  if (act === "s:fresh") { sess.confirm = true; sess.sheet = null; sess.view = false; return kept(host); }
  if (act === "s:undo" || act === "s:redo") {
    const now = currentDocs(host.files);
    const snap = act === "s:undo" ? undoEdit(sess, now) : redoEdit(sess);
    if (snap === null) {
      return kept(host);
    }
    dropObject();
    sess.painting = null;
    sess.label = "";
    sess.sheet = null;
    sess.confirm = false;
    sess.note = null;
    sess.moving = null;
    sess.pick = null;
    sess.ask = null;
    sess.talking = false;
    sess.link = null;
    return restoreSnap(io, host, snap);
  }
  if (act === "s:fresh-go") {
    const map = live(host.files); if (map === null || sess.path === null || sess.stagePath === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
    const fresh = startNew(map, got.stage);
    recordEdit(sess, { map: structuredClone(map), stage: structuredClone(got.stage) }, "start new");
    sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.moving = null; sess.draft = null; sess.pick = null; sess.ask = null; sess.talking = false;
    return saveDocs(io, host, { [sess.path]: retile(fresh.map, got.parsed["project.json"]), [sess.stagePath]: fresh.stage });
  }
  if (act === "s:done") {
    const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
    sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.draft = map;
    const saved = await writeMap(io, host.files, host.rev, map);
    return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: null, leave: false, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false };
  }
  if (act.startsWith("s:cell:")) {
    const [cs, rs] = act.slice(7).split(","), c = Number(cs), r = Number(rs);
    if (!Number.isInteger(c) || !Number.isInteger(r)) return kept(host);
    const cell = { c, r };
    if (sess.movePick && sess.moving === null && sess.objMoving === null) {
      sess.movePick = false;
      const mark = placed.find((item) => same(item, cell)), hit = placedAt(placedRows(got.map, tileOf(got)), cell);
      sess.sel = pickSel(got, placed, cell);
      sess.sheet = null;
      if (mark !== undefined) {
        sess.moving = { list: mark.list, index: mark.index, name: mark.name };
        return kept(host);
      }
      if (hit !== undefined && hit !== null) {
        sess.objMoving = hit.index;
        return kept(host);
      }
      sess.note = MOVE_NOTE;
      return kept(host);
    }
    if (sess.moving !== null) {
      const id = tileId(got.map, c, r), why = refuse(placed.some((item) => same(item, cell)) ? "occupied" : closedType(got.slice, id) ? "closed" : null, typeLabel(got.slice, id));
      if (why !== null) { sess.note = why; sess.sel = pickSel(got, placed, cell); return { ...kept(host), dirty: true }; }
      const next = moveEntry(got.stage, sess.moving, cell); sess.moving = null; sess.note = null; sess.sheet = null;
      return commitStage(io, host, next, got.stage);
    }
    if (sess.painting !== null) {
      const busy = placed.some((item) => same(item, cell));
      if (busy && closedType(got.slice, sess.painting)) { sess.note = "A unit stands here"; sess.sel = pickSel(got, placed, cell); return { ...kept(host), dirty: true }; }
      const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
      if (sess.draft === null) {
        recordEdit(sess, structuredClone(map) as Obj, "paint");
      }
      const stroke = painted(host, map, [cell], sess.painting, got.parsed["project.json"]);
      tuck("paint");
      sess.draft = stroke.map; sess.note = null; sess.sel = pickSel(got, placed, cell); sess.sheet = null;
      return { ...host, files: stroke.files, dirty: true, leave: false, test: false };
    }
    if (sess.tool === "erase") return eraseTap(got, cell, host, io);
    if (sess.tool === "events") return eventTap(got, placed, cell, host);
    if ((sess.tool === "objects" || (sess.tool === null && sess.objMoving !== null)) && sess.aim === null) {
      if (sess.tool === "objects") {
        tuck("objects");
      }
      return objectTap(got, placed, cell, host, io);
    }
    if (sess.tool !== null) return aimTool(got, placed, cell, host);
    sess.sheet = cell; sess.sel = pickSel(got, placed, cell); sess.view = false; sess.confirm = false; return kept(host);
  }
  if (act.startsWith("s:paint:") && sess.tool === "paint") {
    const row = sheetRows(got.slice, false).find((item) => item.id === act.slice(8));
    if (row === undefined) return kept(host);
    sess.painting = row.id;
    sess.label = row.label;
    sess.note = null;
    tuck("paint");
    return kept(host);
  }
  if (act.startsWith("s:aim:") && sess.tool === "events" && stageRows(host.files).some((row) => row.id !== stageId)) {
    sess.aim = aimOf(act.slice(6));
    sess.note = null;
    sess.sheet = null;
    tuck("events");
    return kept(host);
  }
  if (act.startsWith("s:art:") && sess.tool === "objects" && objectArt(got).some((chip) => chip.id === act.slice(6))) {
    dropObject();
    sess.art = act.slice(6);
    sess.aim = null;
    sess.note = null;
    tuck("objects");
    return kept(host);
  }
  if (act === "s:put" && sess.art !== null && sess.ghost !== null) {
    const fp = artFootprint(got, sess.art), at = sess.ghost, ref = recipeRefOfChip(sess.art);
    if (io.bytes === undefined || !objectFits(got.map, at, fp, PLACE_BLOCKS, null, busyAt(got, placed))) return kept(host);
    sess.ghost = null;
    const id = `obj_${ulid(Date.parse(io.now), io.bytes())}`;
    const art = sess.art;
    return commitMap(io, { ...host, files: starterPlace(host.files, art, ref) }, ref === null ? addObject(got.map, id, art, at, fp, PLACE_BLOCKS) : addRecipeObject(got.map, id, ref, at, fp, PLACE_BLOCKS), got.map);
  }
  const row = openRow(got);
  if (act.startsWith("s:obj-face:") && row !== null) {
    const f = act.slice(11);
    return f === "N" || f === "E" || f === "S" || f === "W" ? commitMap(io, host, setFacing(got.map, row.index, f), got.map) : kept(host);
  }
  if (act === "s:obj-blocks" && row !== null) {
    if (!row.seat.blocks && !objectFits(got.map, row.seat.at, row.seat.footprint ?? ONE_CELL, true, row.index, blockBusyAt(got, placed))) {
      sess.note = blockReason(row, placed);
      return kept(host);
    }
    sess.note = null;
    return commitMap(io, host, setBlocks(got.map, row.index, !row.seat.blocks), got.map);
  }
  if (act.startsWith("s:nudge:") && row !== null) {
    const step = Object.hasOwn(NUDGE, act.slice(8)) ? NUDGE[act.slice(8)] : undefined, next = step === undefined ? null : nudgeObject(got.map, row.index, step[0], step[1], tileOf(got));
    return next === null ? kept(host) : commitMap(io, host, next, got.map);
  }
  if (act === "s:obj-move" && row !== null) {
    sess.objMoving = row.index;
    sess.obj = null;
    sess.note = null;
    return kept(host);
  }
  if (act === "s:obj-delete" && row !== null) {
    sess.obj = null;
    return commitMap(io, host, removeObject(got.map, row.index), got.map);
  }
  if (act === "s:obj-done") {
    sess.obj = null;
    return kept(host);
  }
  if (act === "s:move-cancel") {
    sess.objMoving = null;
    sess.ghost = null;
  }
  if (act === "s:ghost-cancel") {
    sess.ghost = null;
    sess.note = null;
    return kept(host);
  }
  if (act.startsWith("s:type:")) {
    const id = act.slice(7), rows = sheetRows(got.slice, sess.sheet !== null && placed.some((item) => sess.sheet !== null && same(item, sess.sheet))), row = rows.find((item) => item.id === id);
    if (row === undefined || sess.sheet === null) return kept(host);
    const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
    if (sess.painting === null) recordEdit(sess, structuredClone(map) as Obj, "paint");
    sess.painting = row.id;
    sess.label = row.label;
    const first = painted(host, map, [sess.sheet], row.id, got.parsed["project.json"]);
    sess.draft = first.map;
    sess.note = null; sess.sel = sess.sheet === null ? null : pickSel(got, placed, sess.sheet); sess.sheet = null;
    return { ...host, files: first.files, dirty: true, leave: false, test: false };
  }
  const here = (): Mark | null => sess.sheet === null ? null : placed.find((item) => sess.sheet !== null && same(item, sess.sheet)) ?? null;
  if (act === "s:place:spawn" && sess.sheet !== null) { const at = sess.sheet; sess.sheet = null; return commitStage(io, host, addSpawn(got.stage, at), got.stage); }
  if (act.startsWith("s:link:") && sess.sheet !== null) { const type = act.slice(7); if (type !== "stairs" && type !== "door" && type !== "gate") return kept(host); sess.link = type; return kept(host); }
  if (act.startsWith("s:to:") && sess.link !== null && sess.sheet !== null) { const id = act.slice(5); if (!stageRows(host.files).some((row) => row.id === id)) return kept(host); const next = addLink(got.stage, sess.link, sess.sheet.c, sess.sheet.r, id); if (next === null) return kept(host); sess.link = null; sess.sheet = null; return commitStage(io, host, next, got.stage); }
  if (act === "s:unlink" && sess.sheet !== null) { const at = sess.sheet; sess.link = null; sess.sheet = null; return commitStage(io, host, removeLink(got.stage, at.c, at.r), got.stage); }
  if (act === "s:autosave" && sess.sheet !== null) { const at = sess.sheet, on = linkOn(got.stage, at.c, at.r)?.["autosave"] === true; return commitStage(io, host, setAutosave(got.stage, at.c, at.r, !on), got.stage); }
  if (act === "s:place:npc" || act === "s:place:enemy") { if (sess.sheet === null) return kept(host); sess.pick = act.endsWith("enemy") ? "enemy" : "npc"; return kept(host); }
  if (act.startsWith("s:unit:") && sess.pick !== null && sess.sheet !== null) {
    const id = act.slice(7), at = sess.sheet;
    if (sess.pick === "enemy") { const next = addEnemy(got.stage, id, at); if (next === null) return kept(host); sess.pick = null; sess.sheet = null; return commitStage(io, host, next, got.stage); }
    const index = list(got.stage["neutrals"]).length;
    sess.pick = null;
    sess.sheet = null;
    const out = await commitStage(io, host, addNeutral(got.stage, id, at), got.stage);
    if (out.banner === null) {
      sess.ask = index;
      sess.talking = false;
      sess.line = "";
    }
    return out;
  }
  if (act === "s:stand" && sess.ask !== null) { const index = sess.ask; sess.ask = null; sess.talking = false; return commitStage(io, host, standHere(got.stage, index), got.stage); }
  if (act === "s:talk-open" && sess.ask !== null) { sess.talking = true; sess.line = lineOf(got.parsed, got.stage, sess.ask); return kept(host); }
  if (act === "s:talk-save" && sess.ask !== null) {
    if (skeleton === null || io.bytes === undefined) return { ...host, banner: "Can't open: setup.talk.json", leave: false, test: false };
    const rev = got.slice["catalogue_rev"]; if (typeof rev !== "number") return { ...host, banner: "Can't open: catalogue/slice.json", leave: false, test: false };
    const index = sess.ask, id = `setup_${ulid(Date.parse(io.now), io.bytes())}`, name = askName(got.parsed, got.stage, index), line = sess.line;
    sess.ask = null; sess.talking = false; sess.line = "";
    return commitStage(io, host, attachTalk(got.stage, index, id), got.stage, { [`setups/${id}.json`]: fillTalk(skeleton, id, name, rev, line, talkKnobs(got.slice)) });
  }
  if (act === "s:ask") { const mark = here(); if (mark === null || mark.list !== "npc") return kept(host); sess.ask = mark.index; sess.sheet = null; sess.talking = false; sess.line = lineOf(got.parsed, got.stage, mark.index); return kept(host); }
  if (act === "s:edit" || act === "s:try") {
    const mark = here(); if (mark === null || mark.id === "") return kept(host);
    if (act === "s:edit") { sess.sheet = null; return { ...kept(host), unitId: mark.id }; }
    const found = stageFor(got.parsed, mark.id); if (found === null) return kept(host);
    sess.sheet = null; return { ...host, leave: false, test: true, unitId: mark.id, stageId: found };
  }
  if (act === "s:move") { const mark = here(); if (mark === null) return kept(host); sess.moving = { list: mark.list, index: mark.index, name: mark.name }; sess.sheet = null; sess.note = null; return kept(host); }
  if (act === "s:move-cancel") { sess.moving = null; sess.note = null; return kept(host); }
  if (act === "s:delete") { const mark = here(); if (mark === null) return kept(host); sess.sheet = null; return commitStage(io, host, removeEntry(got.stage, mark), got.stage); }
  return kept(host);
}
