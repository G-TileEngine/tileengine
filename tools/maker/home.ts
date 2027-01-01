const NO_ACT = "";
const SB_SCALE_ONE = "1";
const NO_COLS = 0, NO_KEY = "", NO_CHIP = "All", ZOOM_STEP = 1.25;
import { cameraCss, cameraFor, clampCamera, CELL, dropCamera, heldCamera, isDrag, panBy, setCamera, zoomAt, type Cam } from "./camera.ts";
import { drawerQuery, drawerScroll, drawerScrollOf, drawerShows, mapShut } from "./drawer.ts";
import { aimKind } from "../../src/editor/unit/panel.ts";
import { checkName, duplicate, LIVE, prefix, projectId, renameTo, restorePlan, rowBlocked, rowFrom, sortRows, stampNew, storedRev, subline, TRASH, type DocText, type Row } from "../../src/editor/project/home.ts";
import { asWrites, planSave } from "../../src/editor/project/save.ts";
import { parseProject } from "./project-files.ts";
import { gameMenu, menuSet, menuView, sectionSheet, stageSwitcher } from "./game-menu.ts";
import { heroCard, heroOf, type Hero } from "./hero.ts";
import { buildButton, buildSheet, type BuildSheet, type BuildView } from "./build-sheet.ts";
import { icon, thumb } from "./icons.ts";
import { budgetsRow, budgetsTap } from "./budgets.ts";
import { buildGame, gameBase } from "./export.ts";
import { bindRooms, roomClick, roomLine, roomSheet, roomTail } from "./rooms.ts";
import { bindUnits, openUnit, rememberUnit, unitClick, unitCount, unitEditing, unitLine, unitPage, unitSheet, unitTail } from "./units.ts";
import { addFind, rememberAbility } from "./add-ability.ts";
import { DEV } from "./dev.ts"; // dev-only
import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchCopyDebug, sketchCopyRamps, sketchDropUndo, sketchKey, sketchOpen, sketchPickerOpen, sketchRefError, sketchReset, sketchSetRef, sketchSheet } from "./sketchbook.ts";
import { decodeImageFile, decodeRefInWorker, hasRefWorker, SB_REF_DEFAULTS } from "./sketchbook-ref.ts";
import { SB_SWIPE_CLOSE_PX } from "./sketchbook-picker.ts";
import { mountPreview, stopPreview } from "./fx-preview.ts";
import { browserDriver } from "./fx-strip.ts";
import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess, stageTapCell, stageRadialTap } from "./stage.ts";
import { DOCK_H, EDGE_PAD, RADIAL_REACH, clampRing } from "./radial.ts";
import type { SpriteBox } from "./hit-test.ts";
import { captureStudioScroll, forgetMount, mountHtml, noteHtml, restoreStudioScroll, studioBack, studioOpen, toastSwipeDismiss } from "./studio.ts";
import { applyTheme, railShut, readTheme, setTheme, settingsPage } from "./rail.ts";
import { dropStage, keptStage, patchStage, type Node as PatchNode } from "./grid-patch.ts";
import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
import { loadPictures } from "./map-pictures.ts";
import { setStarter } from "./starter.ts";
import { backScreen, launchTest, openSaved, type AimAt, type Next, type PlayReady } from "./test-launch.ts";
import { startMatch } from "../play-stage/page.ts";
import { ENGINE_VERSION } from "../../src/index.ts";
import { addPicture, artLines, artSheet, dropLayer, hideArt, setArtLines, setArtNote, showArt, uploadBytes } from "./art.ts";
import type { SessionParty, SessionSave } from "../../src/types/core-types.ts";
import type { LinkEvent } from "../../src/rules/session/links.ts";
import { keptLine, readAutosave, writeAutosave } from "./session.ts";
import { esc } from "./html.ts";
const OPFS = "This browser can't save projects here. Open the app from its web address.";
type State = { screen: "load" | "home" | "pick" | "name" | "rename" | "menu" | "stage" | "trash" | "fatal" | "missing"; rows: readonly Row[]; trash: readonly Row[]; banner: string | null; toast: { readonly text: string; undo: (() => void | Promise<void>) | undefined; release?: (() => void) | undefined } | null; readonly undo: "room" | "unit" | "rule" | "level" | "effect" | "sketch" | null; tpl: "demo" | "empty"; name: string; menu: string | null; current: string | null; stageId: string | null; files: DocText; rev: number; dirty: boolean; readOnly: boolean; problems: readonly string[] };
const state: State = { screen: "load", rows: [], trash: [], banner: null, toast: null, get undo() { return (Object.keys(toastUndo) as (keyof typeof toastUndo)[]).find((k) => toastUndo[k] === state.toast?.undo) ?? null; }, tpl: "demo", name: "My game", menu: null, current: null, stageId: null, files: {}, rev: 0, dirty: false, readOnly: false, problems: [] };
let kept = new Map<string, string>();
let hero: Hero | null = null;
const lastOf = (id: string): string => `tileengine/last/${id}.txt`;
let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle", shown: Promise<void> = Promise.resolve();
const app = (): HTMLElement => { const node = document.querySelector("#app"); if (!(node instanceof HTMLElement)) throw new Error("maker: #app"); return node; };
const nowIso = (): string => new Date().toISOString(), bytes = (): Uint8Array => crypto.getRandomValues(new Uint8Array(16)), say = (m: string): void => { state.banner = m; paint(); };
const fail = (e: unknown): void => say(e instanceof Error ? e.message : "Couldn't save project.json. Your phone may be full. Your last save is safe.");
/** M1-1k: a plain tap on a cell with no tool open selects it and opens the contextual radial wheel instead of the cell sheet. */
function go(act: string): void {
  const tap = act.startsWith("s:cell:") && state.screen === "stage" && !state.readOnly && stageRadialTap();
  gate = gate.then(() => act === "undo" ? undoToast() : run(tap ? "s:rad:open:" + act.slice(7) : act)).catch(fail);
}
const rowHtml = (row: Row): string => { const open = row.error === null, tag = open ? "button" : "div"; return `<article class="card">${thumb("stages")}<${tag} class="grow card-hit"${open ? ` type="button" data-act="open:${row.id}"` : ""}><span class="name">${esc(row.name)}</span><span class="sub">${esc(row.error ?? subline(row, Date.now()))}</span>${row.badge === null ? "" : `<span class="badge">${esc(row.badge)}</span>`}</${tag}><button type="button" class="btn icon" data-act="menu:${row.id}" aria-label="Project menu">${icon("more")}</button>${icon("chevron")}</article>`; };
function sheet(): string {
  if (state.screen === "pick") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Pick a start</h2><button type="button" class="choice" data-act="tpl:demo" aria-pressed="${state.tpl === "demo" ? "true" : "false"}">Demo</button><button type="button" class="choice" data-act="tpl:empty" aria-pressed="${state.tpl === "empty" ? "true" : "false"}">Empty</button><button type="button" class="btn primary" data-act="toname">Continue</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`;
  if (state.screen === "menu") { const row = state.rows.find((item) => item.id === state.menu), ok = row?.error === null; return `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(row?.name ?? "Project")}</h2>${ok ? `<button type="button" class="btn ghost" data-act="askrename">Rename</button><button type="button" class="btn ghost" data-act="duplicate">Duplicate</button>` : ""}<button type="button" class="btn danger" data-act="delete">Delete</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`; }
  if (state.screen !== "name" && state.screen !== "rename") return "";
  return `<div class="scrim"><div class="sheet" role="dialog"><h2>${state.screen === "rename" ? "Rename" : "Name it"}</h2><input class="name-field" data-name value="${esc(state.name)}" aria-label="Game name"><p class="hint">${esc(state.banner ?? "1-40 characters")}</p><button type="button" class="btn primary" data-act="${state.screen === "rename" ? "dore" : "create"}">${state.screen === "rename" ? `${icon("save")}Save name` : "Create"}</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`;
}
let painted = "";
/** M1-1a persistent shell: keep each screen's .body scroll across repaints, and leave the DOM alone when the paint is identical. */
const makeNodes = (html: string): readonly PatchNode[] => {
  const t = document.createElement("template");
  t.innerHTML = html;
  return Array.from(t.content.childNodes);
};
/** M1-1j: keep each drawer's item-list and chip-row scroll across repaints and open/close. */
function keepDrawers(root: HTMLElement): void {
  for (const list of root.querySelectorAll("[data-drawer-list]")) {
    const chips = list.parentElement?.querySelector("[data-drawer-chips]");
    if (list instanceof HTMLElement) {
      drawerScroll(list.getAttribute("data-drawer-list") ?? NO_KEY, list.scrollTop, chips instanceof HTMLElement ? chips.scrollLeft : 0);
    }
  }
}
function putDrawers(root: HTMLElement): void {
  for (const list of root.querySelectorAll("[data-drawer-list]")) {
    const got = drawerScrollOf(list.getAttribute("data-drawer-list") ?? NO_KEY), chips = list.parentElement?.querySelector("[data-drawer-chips]");
    if (list instanceof HTMLElement) {
      list.scrollTop = got.top;
    }
    if (chips instanceof HTMLElement) {
      chips.scrollLeft = got.left;
    }
  }
}
function mount(root: HTMLElement, key: string, html: string, stage: string | null = null): void {
  keepDrawers(root);
  const body = root.querySelector(":scope > .body"), same = painted === key, top = same && body instanceof HTMLElement ? body.scrollTop : 0, left = same && body instanceof HTMLElement ? body.scrollLeft : 0;
  painted = key;
  if (stage !== null && patchStage(root, stage, html, makeNodes)) {
    noteHtml(html);
  } else {
    if (stage === null) {
      dropStage();
    }
    mountHtml(root, html);
    keptStage();
  }
  const next = root.querySelector(":scope > .body");
  if (next instanceof HTMLElement && same) {
    next.scrollTop = top;
    next.scrollLeft = left;
  }
  putDrawers(root);
}
/** M1-1b: put the live camera on the mounted stage grid; no DOM rebuild. */
function applyCamera(root: HTMLElement, stageId: string): void {
  const body = root.querySelector(":scope > .body.stage"), grid = body === null ? null : body.querySelector(":scope > .grid");
  if (!(body instanceof HTMLElement) || !(grid instanceof HTMLElement)) {
    return;
  }
  const cols = Number(/repeat\((\d+)/.exec(grid.style.gridTemplateColumns)?.[1] ?? NO_COLS), cells = grid.querySelectorAll(".cell").length;
  const view = { w: body.clientWidth, h: body.clientHeight, cols, rows: cols > 0 ? cells / cols : 0 };
  grid.style.transformOrigin = "0 0";
  grid.style.transform = cameraCss(cameraFor((state.current ?? NO_KEY) + "/" + stageId, view));
}
/** M1-1k: put the open radial wheel on its tapped cell, clamped so every wedge stays inside the viewport and above the dock. */
function placeRadial(root: HTMLElement): void {
  const ring = root.querySelector(".radial");
  if (!(ring instanceof HTMLElement)) {
    return;
  }
  const cell = root.querySelector('[data-act="s:cell:' + (ring.getAttribute("data-at") ?? NO_KEY) + '"]'), box = (cell ?? ring).getBoundingClientRect();
  const dock = root.querySelector(".toolbar.dock6"), top = root.querySelector(".pills, .stage-pill"), dockTop = dock === null ? window.innerHeight - DOCK_H : dock.getBoundingClientRect().top;
  const at = clampRing(box.left + box.width / 2, box.top + box.height / 2, RADIAL_REACH, window.innerWidth, window.innerHeight, { top: top === null ? EDGE_PAD : top.getBoundingClientRect().bottom + EDGE_PAD, right: EDGE_PAD, bottom: window.innerHeight - dockTop + EDGE_PAD, left: EDGE_PAD });
  ring.style.left = at.x + "px";
  ring.style.top = at.y + "px";
}
function endToast(): void {
  const release = state.toast?.release;
  window.clearTimeout(timer);
  state.toast = null;
  release?.();
}
function showToast(text: string | null | undefined, undo?: () => void | Promise<void>, release?: () => void): void {
  endToast();
  if (text === null || text === undefined) return;
  state.toast = { text, undo, release };
  timer = window.setTimeout(() => {
    endToast();
    paint();
  }, 6000);
}
function showHitToast(hit: { readonly toast?: string | null }, kind: keyof typeof toastUndo): void {
  if (hit.toast === undefined) return;
  showToast(hit.toast, toastUndo[kind]);
}
const toastUndo = { room: () => run("undo"), unit: () => run("undo"), rule: () => run("undo"), level: () => run("undo"), effect: () => run("undo"), sketch: () => run("undo") };
async function undoToast(): Promise<void> {
  const t = state.toast;
  await t?.undo?.();
  if (t?.undo !== undefined && state.toast === t) {
    endToast();
    syncToast();
  }
}
const toastHtml = (): string => state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || sketchOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast.text)}</span>${state.toast.undo === undefined ? "" : '<button type="button" class="btn ghost" data-act="undo">Undo</button>'}</div>`;
function syncToast(): void {
  const host = app(), old = host.querySelector(".toast"), html = toastHtml();
  if (html === "") {
    if (old !== null) {
      old.remove();
      forgetMount();
    }
    return;
  }
  const box = document.createElement("div");
  box.innerHTML = html;
  const next = box.firstElementChild;
  if (next !== null) {
    if (old !== null) {
      old.replaceWith(next);
    } else {
      host.insertAdjacentElement("beforeend", next);
    }
    forgetMount();
  }
}
function paint(): void {
  stopPreview();
  const root = app(), banner = state.banner === null ? "" : `<p class="banner bad" role="alert">${esc(state.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`, toast = toastHtml();
  if (state.screen === "fatal") { mount(root, state.screen, `<div class="body"><p class="banner bad" role="alert">${esc(OPFS)}</p></div>`); return; }
  if (state.screen === "missing") {
    dropStage();
  }
  if (state.screen === "missing") {
    forgetMount();
  }
  if (state.screen === "missing") { root.innerHTML = `<header class="topbar"><h1>Can't open</h1></header><div class="body"><p class="banner bad" role="alert">${esc(state.banner ?? "Can't open this project")}</p><button type="button" class="btn primary" data-act="back">Back to maker</button></div>`; return; }
  if (state.screen === "load") { mount(root, state.screen, `<header class="topbar"><h1>My games</h1></header><div class="body">${banner}<p>Loading your games…</p></div>`); return; }
  if (state.screen === "stage" && state.current !== null && state.stageId !== null) {
    const edit = unitEditing() ? `<div class="scrim studio-scrim">${unitPage(state.files, state.readOnly, state.banner)}</div>` : "";
    const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + sketchSheet() + buildSheet(built);
    const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
    const scrollSnap = captureStudioScroll(root);
    mount(root, state.screen, stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast, state.stageId);
    restoreStudioScroll(root, scrollSnap);
    const addedCard = root.querySelector('[data-just-added="true"]');
    if (addedCard instanceof HTMLElement && typeof addedCard.scrollIntoView === "function") {
      addedCard.scrollIntoView({ block: "nearest" });
    }
    applyCamera(root, state.stageId);
    placeRadial(root);
    mountPreview(root, browserDriver);
    mountSketchCanvas(root);
    return;
  }
  const list = (state.screen === "trash" ? state.trash : state.rows).map((row) => state.screen === "trash" ? `<article class="card"><div class="grow"><div class="name">${esc(row.name)}</div><p class="sub">${esc(row.error ?? "In trash")}</p></div><button type="button" class="btn ghost" data-act="restore:${row.id}">Restore</button></article>` : rowHtml(row)).join("");
  const empty = state.screen === "home" && state.rows.length === 0 ? `<p class="hint">Your games live on this device.</p>` : "", link = state.screen === "home" && state.trash.length > 0 ? `<button type="button" class="btn ghost" data-act="trash">Trash</button>` : "";
  const bar = state.screen === "trash" ? `<header class="topbar"><button type="button" class="btn ghost" data-act="back">${icon("back")}Back</button><h1>Trash</h1></header>` : `<header class="topbar"><h1>My games</h1></header>`;
  const top = state.screen === "trash" || state.rows.length === 0 ? "" : `${heroCard(hero)}<p class="eyebrow">All games</p>`;
  mount(root, state.screen, `${bar}<div class="body">${banner}${top}${empty}${list}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${link}</div>${sheet()}${toast}`);
}
function menuSheet(stageId: string): string {
  const shown = menuView();
  if (shown === "menu") {
    const row = state.rows.find((item) => item.id === state.current);
    return gameMenu({ name: row?.name ?? "Game", stages: stageRows(state.files).length, units: unitCount(state.files), effects: effectCount(state.files), budgets: budgetsRow(state.files), build: buildButton(building), dirty: state.dirty, readOnly: state.readOnly, resume: resume !== null });
  }
  if (shown === "switch") return stageSwitcher(stageRows(state.files), stageId, state.readOnly, roomTail(state.files, state.readOnly));
  if (shown === "units") return sectionSheet(shown, unitTail(state.files, state.readOnly));
  if (shown === "effects") return sectionSheet(shown, effectsSection(state.files, state.readOnly));
  if (shown === "levels") return sectionSheet(shown, levelsSection(state.files, state.readOnly));
  if (shown === "settings") return settingsPage(parseProject(state.files).ok ? (parseProject(state.files) as { files: Record<string, unknown> }).files : {});
  return "";
}
function landOn(id: string, files: DocText, stage: string | null): boolean {
  const first = stage ?? stageRows(files).find((row) => row.id === kept.get(id))?.id ?? stageRows(files)[0]?.id ?? null;
  if (first === null) {
    state.screen = "missing";
    state.banner = "This game has no stages, so it can't open.";
    paint();
    return false;
  }
  state.stageId = first;
  bindStage(first, id);
  shown = mapPictures(id, files);
  menuSet("none");
  state.screen = "stage";
  return true;
}
async function leaveGame(): Promise<void> {
  rulesShut();
  railShut();
  hideArt();
  endToast();
  sketchReset();
  menuSet("none");
  forgetBuild();
  state.screen = "home";
  state.banner = null;
  state.problems = [];
  history.pushState(null, "", location.pathname);
  await refresh();
  paint();
}
async function menuAct(which: string): Promise<void> {
  if (which === "close") {
    if (state.stageId !== null) {
      studioBack(state.stageId, stageSess());
    }
    menuSet("none");
    paint();
    return;
  }
  if (which !== "units" && which !== "effects" && which !== "levels" && !await saveStage()) {
    paint();
    return;
  }
  if (which === "games") return leaveGame();
  if (which.startsWith("theme:")) {
    setTheme(which.slice(6));
    paint();
    return;
  }
  if (state.stageId !== null && (which === "switch" || which === "units" || which === "effects" || which === "settings")) {
    studioOpen(state.stageId, stageSess());
  }
  mapShut();
  menuSet(which);
  paint();
}
async function saveNow(): Promise<void> {
  await saveStage();
  paint();
}
async function refresh(): Promise<void> {
  const live = store;
  if (live === null) return;
  const load = async (dir: string): Promise<readonly Row[]> => {
    const rows: Row[] = [];
    for (const id of (await live.list(dir)).filter((name) => name !== ".deleted")) {
      const text = await readTree(live, `${dir}${id}/`);
      if (Object.keys(text).length === 0) continue;
      const parsed = parseProject(text);
      rows.push(parsed.ok ? rowFrom(id, parsed.files) : rowBlocked(id, parsed.message));
    }
    return sortRows(rows);
  };
  state.rows = await load(LIVE);
  state.trash = await load(TRASH);
  kept = new Map<string, string>();
  for (const row of state.rows) {
    const stage = await live.read(lastOf(row.id));
    if (stage !== null) {
      kept.set(row.id, stage);
    }
  }
  const top = state.rows.find((row) => row.error === null);
  hero = top === undefined ? null : heroOf(top, stageRows(await readTree(live, prefix(top.id))), kept.get(top.id), Date.now());
}
function keepStage(stage: string): void {
  const live = store;
  if (live === null || state.current === null) return;
  const path = lastOf(state.current);
  kept.set(state.current, stage);
  gate = gate.then(() => live.write(path, stage)).catch(fail);
}
async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); await shown.then(paint); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), withPictures(pics[state.tpl], asWrites(stampNew(templates[state.tpl], state.name, id, nowIso())))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
async function rename(): Promise<void> { if (store === null || state.menu === null) return; const err = checkName(state.name); if (err !== null) { say(err); return; } const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } if (rowFrom(state.menu, parsed.files).readOnly) { say("Made with a newer TileEngine. Open only."); return; } const plan = planSave(text, renameTo(text, state.name), storedRev(parsed.files), nowIso()); if (!plan.ok) { say(plan.message); return; } const got = await commitWrites(store, prefix(state.menu), plan.writes); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
async function copy(): Promise<void> { if (store === null || state.menu === null) return; const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const id = projectId(Date.now(), bytes()), from = prefix(state.menu), bins: { path: string; bytes: Uint8Array }[] = []; for (const name of await store.list(`${from}assets/`)) { const blob = await store.readBlob(`${from}assets/${name}`); if (blob !== null) bins.push({ path: `assets/${name}`, bytes: new Uint8Array(await blob.arrayBuffer()) }); } const got = await commitWrites(store, prefix(id), [...bins, ...asWrites(duplicate(text, id, nowIso(), state.rows.map((row) => row.name)))]); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
async function remove(): Promise<void> { if (store === null || state.menu === null) return; const id = state.menu; await movePrefix(store, prefix(id), prefix(id, true)); showToast("Deleted · Undo", () => restore(id)); state.screen = "home"; await refresh(); paint(); }
async function restore(id: string): Promise<void> { if (store === null || id === "") return; const taken = (await store.list(LIVE)).includes(id), text = await readTree(store, prefix(id, true)), plan = restorePlan(id, taken, text, projectId(Date.now(), bytes()), nowIso(), state.rows.map((row) => row.name)); if (taken) { const got = await commitWrites(store, prefix(plan.id), asWrites(plan.files)); if (!got.ok) { say(got.message); return; } for (const rel of Object.keys(text)) await store.remove(`${prefix(id, true)}${rel}`); } else await movePrefix(store, prefix(id, true), prefix(id)); endToast(); state.screen = "home"; state.banner = null; await refresh(); paint(); }
function saveTrip(link: LinkEvent, party: SessionParty): void { if (store === null || state.current === null) return; const header = { projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION, projectId: state.current, savedAt: nowIso() }; writeAutosave(store, header, link.from, link.to, party).then((res) => { if (!res.ok) { state.banner = res.message; paint(); return; } resume = res.save; }).catch((e: unknown) => { state.banner = `Autosave skipped (${e instanceof Error ? e.message : "error"}). The saved game is kept.`; paint(); }); }
function enterPlay(docs: PlayReady, scroll: number, aim?: AimAt, next?: Next): void {
  const root = app(), canvas = document.createElement("canvas"); canvas.id = "board"; document.body.append(canvas);
  const out = (): void => { canvas.remove(); document.querySelector("#hud")?.remove(); root.hidden = false; state.screen = backScreen(new URLSearchParams(location.search).get("from")); state.problems = []; history.pushState(null, "", location.pathname); paint(); const body = document.querySelector(".body"); if (body instanceof HTMLElement) body.scrollTop = scroll; };
  const travel = next === undefined ? undefined : (link: LinkEvent, party: SessionParty): void => { const got = next(docs, link, party); if (got.docs === null) { out(); state.banner = got.error; paint(); return; } if (link.autosave) saveTrip(link, party); canvas.remove(); document.querySelector("#hud")?.remove(); enterPlay(got.docs, scroll, undefined, next); };
  stopPreview();
  dropStage();
  try { startMatch(docs, out, aim, travel); root.hidden = true; } catch (e) { canvas.remove(); throw e; }
}
async function saveStage(): Promise<boolean> {
  if (store === null || state.current === null) return false;
  const out = await stageCommit({ store, id: state.current, now: nowIso() }, state.files, state.rev);
  state.files = out.files; state.rev = out.rev; state.dirty = out.dirty; if (!out.ok) state.banner = out.message; else if (!state.readOnly) state.banner = null; return out.ok;
}
async function beginTest(aim?: AimAt & { readonly stageId?: string }, held?: SessionSave): Promise<void> {
  if (store === null || state.current === null) return;
  if (menuView() === "menu") {
    menuSet("none");
  }
  const stageId = aim?.stageId ?? (state.screen === "stage" ? state.stageId : null);
  if (stageId !== null && state.screen === "stage" && !await saveStage()) { paint(); return; }
  const body = document.querySelector(".body"), scroll = body instanceof HTMLElement ? body.scrollTop : 0;
  const launched = aim?.unitId === undefined ? undefined : { ...(aim.abilityId === undefined ? { unitId: aim.unitId } : { unitId: aim.unitId, abilityId: aim.abilityId }), ...(aim.aim === undefined ? {} : { aim: aim.aim }) };
  const got = await launchTest({ store, id: state.current, stored: state.files, next: state.files, rev: state.rev, from: stageId !== null && state.screen === "stage" ? "stage" : "project", ...(stageId !== null ? { stageId } : {}), ...(launched === undefined ? {} : { aim: launched }), ...(held === undefined ? {} : { resume: held }), now: nowIso(), start: (docs, at, next) => enterPlay(docs, scroll, at, next) });
  state.files = got.files; state.rev = got.rev;
  if (!got.ok) { const line = got.lines[0] ?? ""; const save = line.startsWith("Couldn't save") || line.startsWith("This project changed") || line.startsWith("Can't open"); const onStage = state.screen === "stage"; state.banner = onStage ? (got.lines.join(" ") || null) : save ? line : null; state.problems = onStage || save ? [] : got.lines; paint(); return; }
  if (held !== undefined) {
    const fresh = store === null || state.current === null ? null : await readAutosave(store, { projectId: state.current, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }), resumeNotes = fresh !== null && fresh.ok ? fresh.notes : [];
    const parts: string[] = []; if (resumeNotes.some((n) => n.code === "saveProjectMismatch") || (got.notes ?? []).some((n) => n.code === "saveProjectMismatch")) parts.push("the project changed"); if (resumeNotes.some((n) => n.code === "saveEngineMismatch") || (got.notes ?? []).some((n) => n.code === "saveEngineMismatch")) parts.push("TileEngine changed"); for (const n of [...resumeNotes, ...(got.notes ?? [])]) if (n.code === "saveRefDropped") parts.push(n.message === held.to ? `dropped the stage it was going to ${n.message}` : n.message === held.from ? `dropped the stage it came from ${n.message}` : `dropped unitId ${n.message}`); if (parts.length > 0) state.banner = `Continued. Since the save: ${parts.join("; ")}`; paint();
  }
  state.dirty = false; state.problems = [];
}
function aimAt(text: DocText, unit: string, ability: string | null): AimAt {
  if (ability === null) return { unitId: unit };
  const parsed = parseProject(text); let behaviour = "";
  if (parsed.ok) for (const [path, doc] of Object.entries(parsed.files)) if (path.startsWith("setups/") && typeof doc === "object" && doc !== null && !Array.isArray(doc) && "id" in doc && doc["id"] === ability && "behaviourId" in doc && typeof doc["behaviourId"] === "string") behaviour = doc["behaviourId"];
  const aim = aimKind(behaviour);
  return { unitId: unit, abilityId: ability, ...(aim === undefined ? {} : { aim }) };
}
async function fromUrl(): Promise<void> {
  const params = new URLSearchParams(location.search), id = params.get("project");
  if (id === null || store === null) return;
  const stage = params.get("stage"), from = params.get("from") ?? "project", unit = params.get("unit"), ability = params.get("ability");
  const text = await readTree(store, prefix(id)), aim = unit === null ? undefined : aimAt(text, unit, ability);
  const got = await openSaved({ store, id, from, ...(stage === null ? {} : { stageId: stage }), ...(aim === undefined ? {} : { aim }), start: (docs, at, next) => enterPlay(docs, 0, at, next) });
  if (!got.ok) { state.screen = "missing"; state.banner = got.lines[0] ?? "Can't open this project"; state.problems = got.lines; paint(); return; }
  if (!landOn(id, got.files, stage)) return;
  state.current = id; state.files = got.files; state.rev = got.rev; state.readOnly = false; state.dirty = false; state.problems = []; bindRooms(id); bindUnits(id);
}
async function run(act: string): Promise<void> {
  if (state.stageId !== null && store !== null && state.current !== null && ((state.screen === "stage" && ((act.startsWith("r:") && (act === "r:open" || rulesOpen())) || (rulesOpen() && !unitEditing() && act.startsWith("k:")))) || (act === "undo" && state.undo === "rule"))) {
    const hit = await rulesAct(act === "undo" ? "r:undo" : act, state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    showHitToast(hit, "rule");
    paint(); return;
  }
  const unitUndo = act === "undo" && state.undo === "unit";
  if (((act.startsWith("l:") && state.screen === "stage") || (act === "undo" && state.undo === "level")) && store !== null && state.current !== null) {
    const hit = await levelsAct(act === "undo" ? "l:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    showHitToast(hit, "level");
    paint(); return;
  }
  if (act === "sb:open" && state.screen === "stage" && state.stageId !== null) {
    const snap = stageSess();
    studioOpen(state.stageId, snap);
    openSketchbook(state.files, state.stageId, snap.sel);
    paint();
    return;
  }
  if ((act.startsWith("sb:") || (act === "undo" && state.undo === "sketch")) && state.screen === "stage") {
    const copying = act === "sb:pal:copy" || act === "sb:dbg:copyChecks" || act === "sb:dbg:copyMacros" || act.startsWith("sb:dbg:copyM:");
    const copyAction = (): ReturnType<typeof sketchCopyDebug> => act === "sb:pal:copy" ? sketchCopyRamps() : sketchCopyDebug(act);
    const res = copying ? { closed: false, ...(await copyAction()) } : sketchAct(act === "undo" ? "sb:pal:undo" : act);
    if (res.closed) {
      endToast();
      if (state.stageId !== null) studioBack(state.stageId, stageSess());
    } else if (res.toast !== undefined && (!copying || res.toast !== null)) {
      showToast(res.toast, copying ? undefined : toastUndo.sketch, copying ? undefined : sketchDropUndo);
    }
    paint();
    return;
  }
  if ((((act.startsWith("e:") || (fxOpen() && act.startsWith("k:"))) && state.screen === "stage") || (act === "undo" && state.undo === "effect")) && store !== null && state.current !== null) {
    if (state.stageId !== null && (act.startsWith("e:open:") || act === "e:new")) {
      studioOpen(state.stageId, stageSess());
    }
    const hit = await effectsAct(act === "undo" ? "e:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    if (state.stageId !== null && (act === "e:close" || !fxOpen())) {
      studioBack(state.stageId, stageSess());
    }
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    showHitToast(hit, "effect");
    paint(); return;
  }
  if ((act.startsWith("g:") || act.startsWith("u:") || act.startsWith("a:") || act.startsWith("k:") || act.startsWith("t:") || unitUndo) && state.screen === "stage" && store !== null && state.current !== null && templates !== null) {
    const hadBanner = state.banner !== null;
    if (state.stageId !== null && act.startsWith("u:open:")) {
      studioOpen(state.stageId, stageSess());
    }
    const hit = await unitClick(unitUndo ? "u:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    showHitToast(hit, "unit");
    if (state.stageId !== null && !unitEditing()) {
      studioBack(state.stageId, stageSess());
    }
    if (hit.play !== undefined) return beginTest({ unitId: hit.play.unitId, stageId: hit.play.stageId, ...(hit.play.abilityId === undefined ? {} : { abilityId: hit.play.abilityId }), ...(hit.play.aim === undefined ? {} : { aim: hit.play.aim }) });
    if (act.startsWith("u:stat:") && hit.banner === null && !hadBanner && typeof hit.shown === "string") {
      const key = act.split(":")[2] ?? "", span = /^[A-Za-z0-9_-]+$/.test(key) ? document.querySelector(`[data-val="${key}"]`) : null;
      if (span !== null) span.textContent = hit.shown;
      const defTag = /^[A-Za-z0-9_-]+$/.test(key) ? document.querySelector(`[data-stat-def="${key}"]`) : null;
      if (defTag instanceof HTMLElement) {
        const label = document.querySelector(`label[for="k-${key}"]`)?.textContent ?? key;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn ghost icon stat-reset";
        btn.setAttribute("data-act", `u:reset:${key}`);
        btn.setAttribute("aria-label", `Reset ${label}`);
        btn.textContent = "↺";
        defTag.replaceWith(btn);
      }
      syncToast();
      return;
    }
    paint(); return;
  }
  if ((act.startsWith("r:") || (act === "undo" && state.undo === "room")) && state.screen === "stage" && store !== null && state.current !== null && templates !== null) {
    const hit = await roomClick(act === "undo" ? "r:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes, empty: templates.empty });
    if (hit.then !== undefined) {
      for (const next of hit.then) await run(next);
      return;
    }
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    showHitToast(hit, "room");
    const gone = !stageRows(state.files).some((row) => row.id === state.stageId);
    const next = hit.stageId ?? (gone ? stageRows(state.files)[0]?.id ?? null : null);
    if (next !== null) {
      state.stageId = next;
      bindStage(next, state.current);
      keepStage(next);
      history.pushState(null, "", `?project=${encodeURIComponent(state.current)}&stage=${encodeURIComponent(next)}&from=stage`);
    }
    if (hit.stageId !== null) {
      menuSet("none");
    }
    paint();
    return;
  }
  if (act.startsWith("m:") && state.screen === "stage") return menuAct(act.slice(2));
  if (act.startsWith("stage:") && state.screen === "stage" && !await saveStage()) {
    paint();
    return;
  }
  if (act.startsWith("stage:")) {
    menuSet("none");
    rulesShut();
    state.stageId = act.slice(6);
    bindStage(state.stageId, state.current ?? "");
    keepStage(state.stageId);
    state.screen = "stage";
    if (!state.readOnly) {
      state.banner = null;
    }
    if (state.current !== null) {
      history.pushState(null, "", `?project=${encodeURIComponent(state.current)}&stage=${encodeURIComponent(state.stageId)}&from=stage`);
    }
    paint();
    return;
  }
  if ((act === "b:open" || act === "b:close" || act.startsWith("b:del:")) && state.screen === "stage" && state.stageId !== null && store !== null && state.current !== null) {
    if (act === "b:close") hideArt(); else if (act === "b:open") { showArt(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); } else if (!state.readOnly) { if (!await saveStage()) setArtNote(state.banner ?? "Couldn't save."); else { const got = await dropLayer(store, state.current, state.files, state.rev, state.stageId, Number(act.slice(6)), nowIso()); if (!got.ok) setArtNote(got.line); else { state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); } } }
    paint(); return;
  }
  if (act.startsWith("s:") && state.screen === "stage" && state.stageId !== null && store !== null && state.current !== null) {
    const out = await stageClick(act, state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = out.files; state.rev = out.rev; state.banner = out.banner; state.dirty = out.dirty;
    if (out.then !== undefined) {
      for (const next of out.then) await run(next);
      return;
    }
    if (out.unitId !== undefined && !out.test) {
      if (state.stageId !== null) {
        studioOpen(state.stageId, stageSess());
      }
      openUnit(out.unitId);
      paint();
      return;
    }
    if (out.test) return beginTest(out.unitId === undefined ? undefined : { unitId: out.unitId, ...(out.stageId === undefined ? {} : { stageId: out.stageId }) });
    if (out.leave) return leaveGame();
    paint();
    return;
  }
  if (act === "dismiss") { state.banner = null; paint(); return; } if (act === "new") { state.screen = "pick"; state.tpl = "demo"; state.banner = null; paint(); return; } if (act.startsWith("tpl:")) { state.tpl = act.endsWith("empty") ? "empty" : "demo"; paint(); return; }
  if (act === "toname") { state.screen = "name"; state.name = "My game"; state.banner = null; paint(); return; } if (act === "create") return create(); if (act === "back") { state.screen = "home"; state.banner = null; state.problems = []; await refresh(); paint(); return; } if (act === "trash") { state.screen = "trash"; paint(); return; }
  if (act === "budgets") return budgetsTap(paint);
  if (act.startsWith("open:")) forgetBuild();
  if (act === "build:share") return shareBuild();
  if (act === "build:done") return closeBuild();
  if (act.startsWith("open:")) return openId(act.slice(5)); if (act.startsWith("menu:")) { state.menu = act.slice(5); state.screen = "menu"; paint(); return; } if (act === "askrename") { state.name = state.rows.find((item) => item.id === state.menu)?.name ?? ""; state.screen = "rename"; state.banner = null; paint(); return; }
  if (act === "dore") return rename(); if (act === "duplicate") return copy(); if (act === "delete") return remove(); if (act.startsWith("restore:")) return restore(act.slice(8)); if (act === "undo") return; if (act === "save") return saveNow(); if (act === "test") return beginTest(); if (act === "build") return buildNow(); if (act === "continue" && resume !== null) return beginTest(undefined, resume); if (act === "fix") { state.problems = []; paint(); }
}
let built: BuildSheet = null;
let builtFile: File | null = null;
function download(file: File): void {
  const url = URL.createObjectURL(file), a = document.createElement("a");
  a.href = url; a.download = file.name; a.click(); URL.revokeObjectURL(url);
}
async function buildNow(): Promise<void> {
  if (store === null || state.current === null) return;
  if (!await saveStage()) {
    paint();
    return;
  }
  const id = state.current;
  built = null;
  building = "busy"; state.problems = []; paint();
  try {
    const got = await buildGame(store, id, async (path) => { const res = await fetch(new URL(path, gameBase(import.meta.url))); if (!res.ok) throw new Error(`Can't build: ${path}`); return res.text(); });
    if (!got.ok) { state.banner = got.lines.join(" "); building = "idle"; paint(); return; }
    builtFile = new File([got.bytes as BlobPart], `${id}-game.zip`, { type: "application/zip" });
    download(builtFile);
    built = { mode: "ready", file: builtFile.name, share: navigator.canShare?.({ files: [builtFile] }) === true };
  } catch (e) { built = { mode: "error", reason: e instanceof Error ? e.message : "Can't build" }; }
  building = "idle"; paint();
}
async function shareBuild(): Promise<void> {
  if (builtFile === null || built === null || built.mode !== "ready") return;
  try {
    if (navigator.share === undefined) throw new Error("Couldn't share your game.");
    await navigator.share({ files: [builtFile], title: builtFile.name });
  } catch (e) {
    if (e instanceof Error && e.name === "AbortError") return;
    built = { mode: "error", reason: e instanceof Error && e.message !== "" ? e.message : "Couldn't share your game." };
    paint();
  }
}
function forgetBuild(): void {
  built = null;
  builtFile = null;
}
function closeBuild(): void {
  forgetBuild();
  paint();
}
const pics: Record<"demo" | "empty", Record<string, Uint8Array>> = { demo: {}, empty: {} };
function mapPictures(id: string, files: DocText): Promise<void> {
  if (store === null) return Promise.resolve();
  return loadPictures(store, prefix(id), files).then((n) => (n > 0 && state.screen === "stage" ? paint() : undefined)).catch(fail);
}
/** A template picture, fetched as bytes (never as text). */
const bytesOf = async (path: string): Promise<Uint8Array> => {
  const got = await fetch(new URL(`../../${path}`, import.meta.url));
  if (!got.ok) return Promise.reject(new Error(`Can't open: ${path}`));
  return new Uint8Array(await got.arrayBuffer());
};
async function boot(): Promise<void> {
  applyTheme(readTheme());
  paint();
  try { if (navigator.storage?.getDirectory === undefined) throw new Error(OPFS); store = makerStore(await navigator.storage.getDirectory()); } catch { state.screen = "fatal"; state.banner = OPFS; paint(); return; }
  try {
    const listed = await fetch(new URL("../../templates/files.json", import.meta.url)); if (!listed.ok) throw new Error("Can't open: templates/files.json"); const body = await listed.json() as { files?: unknown }; if (!Array.isArray(body.files)) throw new Error("Can't open: templates/files.json");
    const demo: Record<string, string> = {}, empty: Record<string, string> = {}; for (const path of body.files.filter((f) => typeof f !== "string" || !templatePicture(f))) { if (typeof path !== "string") throw new Error("Can't open: templates/files.json"); const got = await fetch(new URL(`../../${path}`, import.meta.url)); if (!got.ok) throw new Error(`Can't open: ${path}`); const text = await got.text(); if (path.endsWith("/setup.ability.json")) { const parsed = parseProject({ "setups/setup.ability.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberAbility(parsed.files["setups/setup.ability.json"]); continue; } if (path.endsWith("/setup.talk.json")) { const parsed = parseProject({ "setups/setup.talk.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberTalk(parsed.files["setups/setup.talk.json"]); continue; } if (path.endsWith("/setup.rule.json")) { const parsed = parseProject({ "setups/setup.rule.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberRule(parsed.files["setups/setup.rule.json"]); rememberLevels(parsed.files["setups/setup.rule.json"]); continue; } if (path.endsWith("/unit.json") && !path.includes(".tileproj/")) { const parsed = parseProject({ "units/unit.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberUnit(parsed.files["units/unit.json"]); continue; } (path.includes("/demo.tileproj/") ? demo : empty)[path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = text; }
    for (const path of body.files.filter((f): f is string => typeof f === "string" && templatePicture(f))) pics[path.includes("/demo.tileproj/") ? "demo" : "empty"][path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = await bytesOf(path);
    setStarter(demo, pics.demo);
    templates = { demo, empty }; await refresh(); state.screen = "home"; paint(); await fromUrl();
  } catch (e) { state.screen = "home"; say(e instanceof Error ? e.message : "Can't open: templates"); }
}
/** F4b2b (UX Option A detail 5): a board tap counts only when it is a clean tap: one pointer, moved less than CLEAN_TAP_PX (the play stage's tap slop). */
const touch = new Map<number, { x: number; y: number }>();
let drag: { x: number; y: number; on: boolean } | null = null, pinch: { d: number; mx: number; my: number } | null = null;
const stageView = (): { body: HTMLElement; grid: HTMLElement; view: { w: number; h: number; cols: number; rows: number } } | null => {
  const body = app().querySelector(":scope > .body.stage"), grid = body === null ? null : body.querySelector(":scope > .grid");
  if (state.screen !== "stage" || !(body instanceof HTMLElement) || !(grid instanceof HTMLElement)) {
    return null;
  }
  const cols = Number(/repeat\((\d+)/.exec(grid.style.gridTemplateColumns)?.[1] ?? NO_COLS), cells = grid.querySelectorAll(".cell").length;
  return { body, grid, view: { w: body.clientWidth, h: body.clientHeight, cols, rows: cols > 0 ? cells / cols : 0 } };
};
const showCam = (grid: HTMLElement, cam: Cam): void => {
  setCamera(cam);
  grid.style.transform = cameraCss(cam);
};
const pinchNow = (body: HTMLElement): { d: number; mx: number; my: number } => {
  const [a, b] = [...touch.values()], box = body.getBoundingClientRect();
  if (a === undefined || b === undefined) {
    return { d: 1, mx: 0, my: 0 };
  }
  return { d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), mx: (a.x + b.x) / 2 - box.left, my: (a.y + b.y) / 2 - box.top };
};
function cameraPointer(ev: PointerEvent): void {
  const got = stageView();
  if (got === null || !(ev.target instanceof Element) || ev.target.closest(".body.stage") === null) {
    return;
  }
  if (ev.type === "pointerdown") {
    touch.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (touch.size === 1) {
      drag = { x: ev.clientX, y: ev.clientY, on: false };
    } else if (touch.size === 2) {
      pinch = pinchNow(got.body);
      drag = null;
    }
    return;
  }
  if (ev.type === "pointermove") {
    if (!touch.has(ev.pointerId)) {
      return;
    }
    touch.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    const cam = cameraFor((state.current ?? NO_KEY) + "/" + (state.stageId ?? NO_KEY), got.view);
    if (pinch !== null && touch.size >= 2) {
      const now = pinchNow(got.body);
      showCam(got.grid, panBy(zoomAt(cam, now.d / pinch.d, pinch.mx, pinch.my, got.view), now.mx - pinch.mx, now.my - pinch.my, got.view));
      pinch = now;
      return;
    }
    if (drag !== null) {
      drag.on = drag.on || isDrag(ev.clientX - drag.x, ev.clientY - drag.y);
      if (drag.on) {
        showCam(got.grid, panBy(cam, ev.clientX - drag.x, ev.clientY - drag.y, got.view));
        drag.x = ev.clientX;
        drag.y = ev.clientY;
      }
    }
    return;
  }
  touch.delete(ev.pointerId);
  if (touch.size < 2) {
    pinch = null;
  }
  if (touch.size === 0) {
    drag = null;
  }
}
document.querySelector("#app")?.addEventListener("wheel", (ev) => {
  const w = ev as WheelEvent, got = stageView();
  if (got === null || !(w.target instanceof Element) || w.target.closest(".body.stage") === null) {
    return;
  }
  w.preventDefault();
  const box = got.body.getBoundingClientRect(), cam = cameraFor((state.current ?? NO_KEY) + "/" + (state.stageId ?? NO_KEY), got.view);
  showCam(got.grid, zoomAt(cam, Math.exp(-w.deltaY / 400), w.clientX - box.left, w.clientY - box.top, got.view));
}, { passive: false });
const CLEAN_TAP_PX = 12;
let toastDrag: { id: number; x: number; y: number } | null = null;
function toastPointer(ev: PointerEvent): void {
  if (ev.type === "pointerdown") {
    if (state.toast === null || !(ev.target instanceof Element) || ev.target.closest(".toast") === null || ev.target.closest("[data-act='undo']") !== null) {
      return;
    }
    toastDrag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY };
    return;
  }
  if (toastDrag === null || ev.pointerId !== toastDrag.id) {
    return;
  }
  if ((ev.type === "pointermove" || ev.type === "pointerup") && toastSwipeDismiss(ev.clientX - toastDrag.x, ev.clientY - toastDrag.y)) {
    toastDrag = null;
    endToast();
    swallowClick = true;
    syncToast();
    return;
  }
  if (ev.type !== "pointermove") {
    toastDrag = null;
  }
}
const board = { ids: new Set<number>(), x: 0, y: 0, dirty: false };
const track = (ev: Event): void => {
  const p = ev as PointerEvent;
  if (ev.type === "pointerdown") {
    board.ids.add(p.pointerId);
    if (board.ids.size === 1) {
      [board.x, board.y, board.dirty] = [p.clientX, p.clientY, false];
    }
  } else if (ev.type !== "pointermove") {
    board.ids.delete(p.pointerId);
  }
  board.dirty = board.dirty || board.ids.size > 1 || ev.type === "pointercancel" || Math.hypot(p.clientX - board.x, p.clientY - board.y) >= CLEAN_TAP_PX;
};

/** M1-1d: a plain tap on a cell is re-aimed at the unit or tall object picture under the finger, through the camera-transformed grid box. */
function aimTap(act: string, ev: MouseEvent): string {
  if (act === "sb:dbg:tap" && ev.target instanceof HTMLCanvasElement) {
    const box = ev.target.getBoundingClientRect();
    const scale = Number(ev.target.getAttribute("data-sb-scale") ?? SB_SCALE_ONE);
    const x = Math.floor((ev.clientX - box.left) / box.width * ev.target.width / scale);
    const y = Math.floor((ev.clientY - box.top) / box.height * ev.target.height / scale);
    return "sb:dbg:tap:" + String(x) + "," + String(y);
  }
  if (!act.startsWith("s:cell:") || state.screen !== "stage" || state.stageId === null || (ev.clientX === 0 && ev.clientY === 0)) {
    return act;
  }
  const grid = app().querySelector(".body.stage > .grid");
  if (!(grid instanceof HTMLElement)) {
    return act;
  }
  const box = grid.getBoundingClientRect(), cols = Number(/repeat\((\d+)/.exec(grid.style.gridTemplateColumns)?.[1] ?? NO_COLS), cells = grid.querySelectorAll(".cell").length;
  const sprites: SpriteBox[] = [];
  for (const pic of grid.querySelectorAll(".cell .tall")) {
    const owner = pic.closest("[data-act]")?.getAttribute("data-act") ?? NO_ACT, [cs, rs] = owner.slice(7).split(","), r = pic.getBoundingClientRect();
    sprites.push({ kind: pic.classList.contains("obj") ? "object" : "unit", cell: { c: Number(cs), r: Number(rs) }, left: r.left, top: r.top, right: r.right, bottom: r.bottom });
  }
  const hit = stageTapCell(state.files, state.stageId, ev.clientX, ev.clientY, { left: box.left, top: box.top, width: box.width, height: box.height, cols, rows: cols > 0 ? cells / cols : 0 }, sprites);
  return hit === null ? act : "s:cell:" + String(hit.c) + "," + String(hit.r);
}
/** M1-1j: the drawer search filters the drawn items in place, so the search box keeps focus while typing. */
function drawerFind(node: HTMLInputElement): void {
  const key = node.getAttribute("data-drawer-find") ?? NO_KEY, box = node.closest("[data-drawer]"), chip = box?.querySelector(".drawer-chip[aria-pressed='true']")?.textContent ?? NO_CHIP;
  drawerQuery(key, node.value);
  if (box === null) {
    return;
  }
  let shown = 0;
  for (const item of box.querySelectorAll("[data-drawer-item]")) {
    const tags = (item.getAttribute("data-tags") ?? NO_KEY).split("|"), on = drawerShows({ id: key, label: item.getAttribute("data-drawer-item") ?? NO_KEY, tags, html: "" }, node.value, chip);
    if (item instanceof HTMLElement) {
      item.hidden = !on;
    }
    shown += on ? 1 : 0;
  }
  const empty = box.querySelector(".drawer-empty");
  if (empty instanceof HTMLElement) {
    empty.hidden = shown > 0;
  }
}
function filterPicker(raw: string): void {
  addFind(raw);
  const q = raw.trim().toLowerCase();
  let shown = 0;
  for (const el of document.querySelectorAll("[data-picker-card]")) {
    if (!(el instanceof HTMLElement)) continue;
    const hide = q !== "" && !(el.getAttribute("data-picker-card") ?? NO_KEY).toLowerCase().includes(q);
    el.hidden = hide;
    if (!hide) {
      shown += 1;
    }
  }
  const empty = document.querySelector("[data-picker-empty]");
  if (empty instanceof HTMLElement) {
    empty.hidden = shown > 0;
  }
}
document.addEventListener("input", (ev) => {
  if (!(ev.target instanceof HTMLInputElement)) return;
  if (ev.target.hasAttribute("data-drawer-find")) {
    drawerFind(ev.target);
  } else if (ev.target.hasAttribute("data-picker-find")) {
    filterPicker(ev.target.value);
  }
});
document.addEventListener("click", (ev) => {
  if (swallowClick) {
    swallowClick = false;
    return;
  }
  const inToast = ev.target instanceof Element && ev.target.closest(".toast") !== null;
  const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node === null ? null : node.getAttribute("data-act");
  if (inToast && act !== "undo") return;
  if (act === "s:recentre") {
    dropCamera();
    mapShut();
    paint();
    return;
  }
  if (act !== null && act.startsWith("s:map:go:")) {
    const got = stageView(), [cs, rs] = act.slice(9).split(","), c = Number(cs), r = Number(rs);
    if (got !== null && Number.isInteger(c) && Number.isInteger(r)) {
      const cam = cameraFor((state.current ?? NO_KEY) + "/" + (state.stageId ?? NO_KEY), got.view);
      setCamera(clampCamera({ x: got.view.w / 2 - (c + 0.5) * CELL * cam.s, y: got.view.h / 2 - (r + 0.5) * CELL * cam.s, s: cam.s }, got.view));
    }
  }
  if (act === "s:cam:in" || act === "s:cam:out") {
    const got = stageView();
    if (got !== null) {
      const cam = cameraFor((state.current ?? NO_KEY) + "/" + (state.stageId ?? NO_KEY), got.view), step = act === "s:cam:in" ? ZOOM_STEP : 1 / ZOOM_STEP;
      showCam(got.grid, zoomAt(cam, step, got.view.w / 2, got.view.h / 2, got.view));
    }
    return;
  }
  if (act === null && !board.dirty && ev.target instanceof Element && ev.target.matches(".body.stage")) {
    const over = aimTap("s:cell:", ev);
    if (over !== "s:cell:") {
      go(over);
    }
    return;
  }
  if (act !== null && !(act.startsWith("s:cell:") && board.dirty)) {
    go(aimTap(act, ev));
  }
});
let held: { act: string; t: number } | null = null;
/** M1-1k: a touch hold opens the wheel on pointerup; the click that follows the same hold is swallowed once, so it does not land on the new catch layer and close the wheel. */
let swallowClick = false;
function holdPointer(ev: PointerEvent): void {
  if (ev.type !== "pointerdown" && ev.type !== "pointerup") {
    return;
  }
  const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node?.getAttribute("data-act") ?? NO_ACT;
  if (ev.type === "pointerdown") {
    held = act.startsWith("s:cell:") ? { act, t: ev.timeStamp } : null;
    swallowClick = false;
    return;
  }
  if (held !== null && held.act === act && ev.timeStamp - held.t >= 500 && !board.dirty) {
    swallowClick = true;
    go(aimTap(act, ev));
  }
  held = null;
}
let sbGrab: { id: number; y: number } | null = null;
function sbGrabPointer(ev: PointerEvent): void {
  if (!sketchPickerOpen()) return;
  if (ev.type === "pointerdown") {
    sbGrab = ev.target instanceof Element && ev.target.closest('[data-sb-grab="1"]') !== null ? { id: ev.pointerId, y: ev.clientY } : null;
    return;
  }
  if (sbGrab === null || ev.pointerId !== sbGrab.id || (ev.type !== "pointerup" && ev.type !== "pointercancel")) return;
  const swiped = ev.type === "pointerup" && ev.clientY - sbGrab.y >= SB_SWIPE_CLOSE_PX;
  sbGrab = null;
  if (swiped) {
    go("sb:pick:close");
  }
}
document.addEventListener("keydown", (ev) => {
  if (!sketchOpen()) return;
  const act = sketchKey(ev, app());
  if (act !== null) {
    ev.preventDefault();
    void go(act);
  }
});
document.addEventListener("change", (ev) => {
  const node = ev.target;
  if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-sb-ref")) return;
  const file = node.files?.[0];
  node.value = "";
  if (file === undefined) return;
  const useWorker = hasRefWorker(), token = sketchBeginRef(useWorker ? undefined : SB_REF_DEFAULTS.fallbackNote);
  paint();
  const done = useWorker
    ? decodeRefInWorker(file.name, file, token).then((o) => void (o.tag === "ok" ? sketchApplyRef(o.ref, token) : o.tag === "err" ? sketchRefError(SB_REF_DEFAULTS.badFile, token) : undefined))
    : decodeImageFile(file).then((px) => void sketchSetRef(file.name, px, token)).catch(() => sketchRefError(SB_REF_DEFAULTS.badFile, token));
  void done.then(() => paint());
});
const POINTER_EVENTS = ["pointerdown", "pointermove", "pointerup", "pointercancel"] as const;
for (const kind of POINTER_EVENTS) {
  document.addEventListener(kind, (ev) => {
    const p = ev as PointerEvent;
    toastPointer(p);
    sbGrabPointer(p);
    track(p);
  }, true);
  document.addEventListener(kind, (ev) => {
    const p = ev as PointerEvent;
    cameraPointer(p);
    holdPointer(p);
  });
}
document.addEventListener("input", (ev) => { const node = ev.target; if (!(node instanceof HTMLInputElement)) return; if (node.hasAttribute("data-lvl")) { go(`l:set:${node.getAttribute("data-lvl") ?? ""}:${node.value}`); return; } if (node.hasAttribute("data-find")) { addFind(node.value); const q = node.value.toLowerCase(); for (const el of document.querySelectorAll("[data-add]")) if (el instanceof HTMLElement) el.hidden = q !== "" && !(el.getAttribute("data-add") ?? "").toLowerCase().includes(q); return; } if (node.hasAttribute("data-name")) state.name = node.value; if (node.hasAttribute("data-room")) roomLine(node.value); if (node.hasAttribute("data-unit")) unitLine(node.value); if (node.hasAttribute("data-knob")) { const key = node.getAttribute("data-knob") ?? ""; go(fxOpen() ? `e:set:${key}:${node.value}` : key === "unit_hp" || key === "unit_atk" ? `u:stat:${key}:${node.value}` : `a:set:${key}:${node.value}`); } if (node.hasAttribute("data-talk")) { const max = Number(node.getAttribute("data-max")), next = stageLine(node.value, max); if (node.value !== next) node.value = next; } });
document.addEventListener("change", (ev) => { const node = ev.target; if (node instanceof HTMLInputElement && node.hasAttribute("data-fxname")) { go(`e:name:${node.value}`); return; } if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-art")) return; const file = node.files?.[0]; node.value = ""; if (file === undefined) return; gate = gate.then(async () => { if (store === null || state.current === null || state.stageId === null || state.screen !== "stage" || state.readOnly) return; if (!await saveStage()) { setArtNote(state.banner ?? "Couldn't save."); paint(); return; } let raw: Uint8Array; try { raw = await uploadBytes(file); } catch (e) { setArtNote(`Couldn't add ${file.name}: ${e instanceof Error ? e.message : "read failed"}`); paint(); return; } const got = await addPicture(store, state.current, state.files, state.rev, state.stageId, nowIso(), file.name, raw); if (!got.ok) { setArtNote(got.line); paint(); return; } state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); paint(); }).catch(fail); });
// M1-1h: a viewport change (rotation, browser chrome) re-clamps the live stage camera to the new view at once.
window.addEventListener("resize", () => {
  const cam = heldCamera();
  if (state.screen !== "stage" || state.stageId === null || cam === null) {
    return;
  }
  const body = app().querySelector(":scope > .body.stage"), grid = body === null ? null : body.querySelector(":scope > .grid");
  if (!(body instanceof HTMLElement) || !(grid instanceof HTMLElement)) {
    return;
  }
  const cols = Number(/repeat\((\d+)/.exec(grid.style.gridTemplateColumns)?.[1] ?? NO_COLS), cells = grid.querySelectorAll(".cell").length;
  setCamera(clampCamera(cam, { w: body.clientWidth, h: body.clientHeight, cols, rows: cols > 0 ? cells / cols : 0 }));
  applyCamera(app(), state.stageId);
});
document.addEventListener("visibilitychange", () => {
  const stage = state.screen === "stage";
  if (document.visibilityState !== "hidden") {
    if (stage) {
      mountPreview(app(), browserDriver);
    }
    return;
  }
  stopPreview();
  if (!stage) return;
  void saveStage().then(() => (state.screen === "stage" ? paint() : undefined));
});
if (DEV) Object.assign(window, { __read: () => ({ ...state.files }), __write: (path: string, text: string) => { state.files = { ...state.files, [path]: text }; paint(); } }); // dev-only
void boot();
