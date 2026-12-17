import { createDriver,                               } from "../../src/runtime/host/raf-driver.js";
import { createLighting, fitView,             } from "../../src/runtime/render/index.js";
import { createSceneLink } from "../../src/runtime/scene/world-scene.js";
import { inOrthogonalReach } from "../../src/rules/battle/range.js";
                                                                  
                                                                  
import { loadLayer,             } from "./backdrop.js";
import { boardBox, fit } from "./board.js";
import { picturesFor } from "./art.js";
import { centreOn, clamp, createCam, floorS, seatCam, tickCam,              } from "./camera-touch.js";
import { createHud, XP_H } from "./hud.js";
import { litPlan, picturesOf, sourceOf } from "./looks.js";
import { createMatch, DEFAULT_SPELL_REACH } from "./match.js";
import { arriveIn, openBundled, openProject } from "./project.js";
import { PROJECT } from "./game.js";
import { createTouch } from "./touch.js";
import { DEV } from "./dev.js"; // dev-only

                                                                                                                   
export function startMatch(docs                                                     , back             , aim           , travel                                                 )       {
const canvas = document.querySelector("#board");
if (!(canvas instanceof HTMLCanvasElement)) throw new Error("play: #board");
/** F3c-b2 r7: the look's one GL pane in this page (one GL context for every Test open), in a clip box just before this board (so under it); place() gives the box the board's own box, the driver scales and shows the pane in it. */
const was = document.querySelector("#board-look"), pane = was instanceof HTMLCanvasElement ? was : Object.assign(document.createElement("canvas"), { id: "board-look" }), clip = pane.parentElement?.id === "board-clip" ? pane.parentElement : Object.assign(document.createElement("div"), { id: "board-clip" });
clip.append(pane);
canvas.before(clip);
/** The board's clear colour: the driver's, and the letterbox the clip shows under a shown GL pane (the board is then clear but for the HUD, and no CSS background on the board or above the pane may cover it, QA R4). Back to maker hides the clip box in stop() and place() shows it again, the pane staying (QA R1). */
const CLEAR = "#0d1220";
clip.style.background = CLEAR;
Object.assign(pane.style, { position: "absolute", left: "0", top: "0", maxWidth: "none", transformOrigin: "0 0", imageRendering: "pixelated" });
const match = createMatch(docs);
const link = createSceneLink(sourceOf((id) => match.pixels(id))), lighting = createLighting(), pixels = picturesOf((id) => match.pixels(id), link);
const sheets = new Map                         (), alphas = new Map                (), misses           = [];
                                                                                                                                                                                                       
let painted                     = null, held                                                                                         = null;
const cam          = createCam(1);
let seated = false;
const dpr = ()         => devicePixelRatio || 1;
const band = ()                                                                        => {
  const ratio = dpr(), devW = canvas.clientWidth * ratio, devH = canvas.clientHeight * ratio;
  return { ...fit(devW, devH, match.world.grid.cols, match.world.grid.rows, ratio, match.cell), devW, devH };
};
const seat = ()       => { const box = band(); if (canvas.clientWidth > 0) { seatCam(cam, box.s, dpr(), match.cell); seated = true; } };
const env = { requestAnimationFrame: (cb                      ) => requestAnimationFrame(cb), cancelAnimationFrame: (id        ) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, warn: (message        ) => console.warn(message), get devicePixelRatio() { return devicePixelRatio; } }           ;
const load = (id        )                           => {
  const ready = sheets.get(id); if (ready !== undefined) return Promise.resolve(ready);
  const px = pixels(id);
  if (px === undefined) return Promise.reject(new Error(id));
  const baked = new OffscreenCanvas(px.w, px.h), g = baked.getContext("2d");
  if (g === null) return Promise.reject(new Error(id));
  const image = new ImageData(new Uint8ClampedArray(px.data), px.w, px.h);
  g.putImageData(image, 0, 0);
  return Promise.resolve(baked);
};
const end = { go()       { location.reload(); } };
const hud = createHud({
  choose: (kind) => match.choose(kind), wait: () => match.wait(), endTurn: () => match.endTurn(), menu: () => undefined,
  restart: () => { if (back !== undefined) end.go(); else location.reload(); }, closeTalk: () => match.closeTalk(), recentre: () => { const at = match.recentreTarget(); if (at === null) return; const b = band(), f = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, at, f, 0, match.cell.w, 0, match.cell.h); clamp(cam, f, match.world.grid.cols, match.world.grid.rows, match.cell); },
});
const driver = createDriver({
  env, canvas: canvas              , clock: match.world.clock, clear: CLEAR, load, pixels, alpha: (id) => alphas.get(id), sun: true, sunPane: pane, sunFloorS: () => floorS(canvas.width / (canvas.getBoundingClientRect().width || canvas.width), match.cell),
  view: () => {
    if (!seated) seat();
    const box = band(), shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
    if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown, match.cell); }
    const seen = match.view(), note = misses.length === 0 ? seen.note : seen.note === null ? misses.join("\n") : `${seen.note}\n${misses.join("\n")}`; hud.render({ ...seen, note });
    const base = link.scene(match.scene(), { tMs: match.world.clock.now(), stepMs: match.world.clock.stepMs }), scene = painted === null || painted.length === 0 ? base : held !== null && held.src === base && held.list === painted ? held.scene : (held = { src: base, list: painted, scene: { ...base, backdrop: painted } }).scene;
    return { scene, lights: litPlan(lighting, match.looks, link.lit), shake: link.shake, x: cam.x, y: cam.y, s: cam.s };
  },
});
const keep = (id        , file        , read = false) => (bmp        )       => {
  const canvas = new OffscreenCanvas(bmp.width, bmp.height), g = canvas.getContext("2d");
  if (g === null) {
    throw new Error(file);
  }
  g.imageSmoothingEnabled = false;
  g.drawImage(bmp, 0, 0);
  sheets.set(id, canvas);
  /** F4b0 (QA F1): a unit or object picture's pixels (the on-top mask's alpha), read once as it loads, on the CPU, so no frame reads a sheet back. One per such picture (as sheets), tiles and backdrops never. */
  if (read) {
    const cpu = new OffscreenCanvas(bmp.width, bmp.height).getContext("2d", { willReadFrequently: true });
    cpu?.drawImage(bmp, 0, 0);
    alphas.set(id, { w: bmp.width, h: bmp.height, data: (cpu ?? g).getImageData(0, 0, bmp.width, bmp.height).data });
  }
};
const pics = picturesFor(docs.manifest, docs.map, docs.sprites ?? {});
void Promise.all(pics.map((pic) => loadLayer({ assetId: pic.assetId, file: pic.file, depth: 1, repeat: "none" }, docs.art, (blob) => createImageBitmap(blob), keep(pic.assetId, pic.file, !pic.tiles), pic.tiles ? "Tile picture" : "Unit picture"))).then((rows) => {
  const shown = rows.flatMap((row, i) => (row.row === null ? [] : [{ assetId: pics[i]?.assetId ?? "", w: row.row.sheet.fw, h: row.row.sheet.fh }])), lines = [...rows.flatMap((row) => (row.miss === null ? [] : [row.miss])), ...match.pictures(shown).map((id) => `Picture ${id} can't be drawn: check its tile, frame and grid`)];
  misses.push(...lines);
  driver.stats.failed += lines.length;
});
void Promise.all((docs.backdrop ?? []).map((layer) => loadLayer(layer, docs.art, (blob) => createImageBitmap(blob), keep(layer.assetId, layer.file)))).then((rows) => { for (const row of rows) if (row.miss !== null) { misses.push(row.miss); driver.stats.failed += 1; } const list = rows.flatMap((row) => row.row === null ? [] : [row.row]); painted = list; held = null; if (list.length > 0) match.bare(); });
const touch = createTouch({ match, cam, box: () => { const ratio = dpr(), rect = canvas.getBoundingClientRect(), raw = canvas.width === 300 && canvas.height === 150, devW = !raw && canvas.width > 0 ? canvas.width : canvas.clientWidth * ratio, devH = !raw && canvas.height > 0 ? canvas.height : canvas.clientHeight * ratio; return { devW, devH, kx: rect.width > 0 && !raw && canvas.width > 0 ? canvas.width / rect.width : ratio, ky: rect.height > 0 && !raw && canvas.height > 0 ? canvas.height / rect.height : ratio, cols: match.world.grid.cols, rows: match.world.grid.rows }; } });
for (const k of ["pointerdown", "pointermove", "pointerup", "pointercancel", "lostpointercapture"]         ) canvas.addEventListener(k, (e) => { const p = { id: e.pointerId, offsetX: e.offsetX, offsetY: e.offsetY, clientX: e.clientX, clientY: e.clientY, timeStamp: e.timeStamp, pointerType: e.pointerType }; if (k === "pointerdown") { canvas.setPointerCapture(e.pointerId); touch.down(p); } else if (k === "pointermove") touch.move(p); else if (k === "pointerup") touch.up(p); else touch.cancel(p); });
const place = ()       => { const box = boardBox(innerHeight - (match.view().xp === null ? 0 : XP_H)); Object.assign(canvas.style, { position: "fixed", left: "0", right: "0", width: "100%", top: `${box.top}px`, height: `${box.height}px`, touchAction: "none" });
  Object.assign(clip.style, { display: "block", position: "fixed", left: "0", right: "0", width: "100%", top: `${box.top}px`, height: `${box.height}px`, overflow: "hidden", pointerEvents: "none" });
};
const onResize = ()       => { place(); seated = false; };
place(); addEventListener("resize", onResize);
const stop = ()       => {
  driver.dispose();
  removeEventListener("resize", onResize);
  clip.style.display = "none";
};
end.go = ()       => { stop(); if (back !== undefined) back(); };
seat();
if (aim?.unitId !== undefined) {
  const mine = match.world.units.all().find((u) => u.alive && u.unitId === aim.unitId && u.side === match.sides.me);
  if (mine === undefined) {
    const body = match.world.units.all().find((u) => u.alive && u.unitId === aim.unitId);
    if (body !== undefined) { const b = band(), shown = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, body.at, shown, 0, match.cell.w, 0, match.cell.h); clamp(cam, shown, match.world.grid.cols, match.world.grid.rows, match.cell); }
  } else {
    match.feed({ type: "SelectUnit", unitId: mine.id });
    if (aim.aim === "basic" || aim.aim === "spell") {
      const kind = aim.aim;
      if (match.choose(kind) !== null) match.intend({ type: "ChooseAction", actionId: kind, unitId: mine.id });
      const table = kind === "spell" ? docs.rules.abilities?.[mine.unitId]?.[0]?.reach : docs.rules.reach?.[mine.unitId];
      const reach = typeof table === "number" && Number.isInteger(table) && table >= 1 ? table : kind === "spell" ? DEFAULT_SPELL_REACH : match.step.reach;
      const cells                             = [];
      for (let r = 0; r < match.world.grid.rows; r += 1) for (let c = 0; c < match.world.grid.cols; c += 1) if (inOrthogonalReach(mine.at, { c, r }, reach)) cells.push({ c, r });
      match.aims = cells; match.aimKind = kind;
    }
  }
}
if (DEV) Object.assign(window, { __play: match, __driver: driver, __cam: cam, __hud: hud, __fx: match.fx, __link: link, __docs: docs, __load: load }); // dev-only
if (travel !== undefined) match.onLink((link) => { const party = match.party(); stop(); travel(link, party); });
if (back !== undefined) { const btn = document.createElement("button"); btn.id = "back-maker"; btn.type = "button"; btn.textContent = "Back to maker"; btn.addEventListener("click", () => { stop(); back(); }); const top = document.querySelector("#top"); if (top !== null) top.prepend(btn); }
driver.start();
}
const bootCanvas = document.querySelector("#board");
if (bootCanvas instanceof HTMLCanvasElement) {
  const spec = bootCanvas.getAttribute("data-game");
  if (spec === null) { const opened = openBundled(); if (opened.docs === null) document.body.textContent = opened.error; else startMatch(opened.docs); }
  else void runGame(spec);
}
async function runGame(spec        )                {
  try {
    const mod = await import(new URL(spec, document.baseURI).href)                                                  ;
    const files = mod.default;
    const opened = openProject(files);
    if (opened.docs === null) { document.body.textContent = opened.error; return; }
    const art = (file        )                       => fetch(new URL(`${PROJECT}${file}`, document.baseURI)).then((res) => res.ok ? res.blob() : null);
    const travel = (link           , party              )       => {
      const got = arriveIn(files, link.from, link.to, party);
      if (got.docs === null) { document.body.textContent = got.error; return; }
      document.querySelector("#hud")?.remove();
      document.querySelector("#board")?.remove();
      const canvas = document.createElement("canvas");
      canvas.id = "board";
      document.body.append(canvas);
      startMatch({ ...got.docs, art }, undefined, undefined, travel);
    };
    startMatch({ ...opened.docs, art }, undefined, undefined, travel);
  } catch (e) { document.body.textContent = e instanceof Error ? e.message : "Can't open this project"; }
}
