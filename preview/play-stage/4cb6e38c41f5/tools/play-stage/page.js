import { createClock } from "../../src/core/clock/index.js";
import { createDriver,                               } from "../../src/runtime/host/raf-driver.js";
import { createLighting, createMoonlit, fitView,             } from "../../src/runtime/render/index.js";
import { lightingOf } from "../../src/project/load/index.js";
import { createCombatCues,                  } from "../../src/runtime/scene/combat-cues.js";
import { createSceneLink,                 } from "../../src/runtime/scene/world-scene.js";
import { inOrthogonalReach } from "../../src/rules/battle/range.js";
                                                                  
                                                                  
import { loadLayer,             } from "./backdrop.js";
import { boardBox, fit } from "./board.js";
import { picturesFor } from "./art.js";
import { backingOf, centreOn, centreTarget, clamp, createCam, floorS, seatCam, tickCam,              } from "./camera-touch.js";
import { createHud, XP_H } from "./hud.js";
import { litPlan, nightPools, nightSwap, picturesOf, sourceOf } from "./looks.js";
import { createMatch, DEFAULT_SPELL_REACH } from "./match.js";
import { arriveIn, openBundled, openProject } from "./project.js";
import { PROJECT } from "./game.js";
import { createTouch } from "./touch.js";
import { COMBAT_DEMO_MOVES, COMBAT_DEMO_STAGE, createCombatDemo } from "./combat-demo.js";
import { createDpad } from "./dpad.js";
import { planStageFrame,                      } from "./stage-frame.js";

const NO_RULE_UNITS                                                          = [];
                                                                                                                   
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
const match = createMatch(docs), cues = createCombatCues(), reduceMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, shakeSetting = reduceMotion ? "off" : "full";
/** M1-2b: this stage's time of day, stage.lighting then project.settings.lighting then "day" (r47). */
const regime = lightingOf(docs.manifest, docs.stage), moon = createMoonlit(), night = regime === "night" ? nightSwap(docs.manifest) : new Map                (), pools = regime === "night" ? nightPools(docs.map, docs.manifest, match.cell) : [];
const link = createSceneLink(sourceOf((id) => match.pixels(id))), lighting = createLighting(), pixels = picturesOf((id) => cues.pixels(id) ?? match.pixels(id), link);
const sheets = new Map                         (), alphas = new Map                (), misses           = [];
                                                                                                                                                                                                       
let painted                     = null, held                                                                                         = null, cueMemo                                                            = null;
const cam          = createCam(1);
let seated = false;
let seatKey = "";
const dpr = ()         => devicePixelRatio || 1;
const band = ()                                                                                       => {
  const b = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, dpr());
  return { ...fit(b.devW, b.devH, match.world.grid.cols, match.world.grid.rows, b.ratio, match.cell), ...b };
};
const centreAt = (b                                                  )       => {
  const at = centreTarget(match.recentreTarget(), match.world.grid.cols, match.world.grid.rows);
  const f = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h);
  centreOn(cam, at, f, 0, match.cell.w, 0, match.cell.h);
  clamp(cam, f, match.world.grid.cols, match.world.grid.rows, match.cell);
};
const seat = ()       => {
  if (canvas.clientWidth <= 0) return;
  const box = band();
  seatCam(cam, box.s, box.ratio, match.cell);
  centreAt(box);
  seatKey = `${box.devW}x${box.devH}`;
  seated = true;
};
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
  restart: () => {
    if (back !== undefined) {
      end.go();
    } else {
      location.reload();
    }
  },
  closeTalk: () => match.closeTalk(),
  recentre: () => {
    const b = band();
    seatCam(cam, b.s, b.ratio, match.cell);
    centreAt(b);
  },
});
const driver = createDriver({
  env, canvas: canvas              , clock: match.world.clock, clear: CLEAR, load, pixels, alpha: (id) => alphas.get(id), sun: true, sunPane: pane, lighting: regime, sunFloorS: () => floorS(canvas.width / (canvas.getBoundingClientRect().width || canvas.width), match.cell),
  view: () => {
    const probe = band();
    if (!seated || `${probe.devW}x${probe.devH}` !== seatKey) {
      seat();
    }
    const box = band();
    const shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
    if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown, match.cell); }
    const seen = match.view(), note = misses.length === 0 ? seen.note : seen.note === null ? misses.join("\n") : `${seen.note}\n${misses.join("\n")}`; hud.render({ ...seen, note });
    const lite = driver.stats.lite, now = match.world.clock.now(), raw = match.scene(), hpMap = new Map((match.world.rules?.state().units ?? NO_RULE_UNITS).map((row) => [row.id, row.hp]));
    const infoList                = match.world.units.all().map((u, i) => ({ id: u.id, side: u.side, val: u.alive ? hpMap.get(u.id) ?? docs.rules.base.hp : 0, maxVal: (Object.hasOwn(docs.rules.stats, u.unitId) ? docs.rules.stats[u.unitId]?.hp : docs.rules.base.hp) ?? docs.rules.base.hp, at: { c: u.at.c, r: u.at.r }, sprite: raw.units[i]?.sprite ?? u.unitId, facing: u.facing, alive: u.alive }));
    cues.ingestLog(match.world.log.entries(), infoList, match.world.clock.stepMs, now, reduceMotion, shakeSetting);
    const live = cues.active(now), mKey = live ? `live:${now}` : infoList.map((u) => `${u.id}:${u.at.c},${u.at.r}:${u.val}:${u.alive}`).join("|");
    const world = !live && cueMemo !== null && cueMemo.key === mKey && cueMemo.rawOv === raw.overlays ? cueMemo.world : (()             => {
      const cuUnits = cues.applyUnits(raw.units, now, raw.tileW, raw.tileH, reduceMotion), cuOverlays = cues.overlays(cuUnits, new Map(infoList.map((row) => [row.id, row])), match.sides.me, raw.tileW, raw.tileH, now, { cols: raw.cols, rows: raw.rows, rain: false });
      const next = { ...raw, units: cuUnits, overlays: [...raw.overlays, ...cuOverlays] };
      cueMemo = { key: mKey, rawOv: raw.overlays, world: next };
      return next;
    })();
    const day = link.scene(world, { tMs: now, stepMs: match.world.clock.stepMs, lite, reduce: reduceMotion, shake: shakeSetting }), base = night.size === 0 ? day : moon(day, night), scene = painted === null || painted.length === 0 ? base : held !== null && held.src === base && held.list === painted ? held.scene : (held = { src: base, list: painted, scene: { ...base, backdrop: painted } }).scene;
    cues.flushByEvent(link.fired, now, reduceMotion, shakeSetting);
    const cueShake = cues.shake(now, reduceMotion, shakeSetting);
    if (live) {
      driver.touch();
    }
    return { scene, lights: litPlan(lighting, match.looks, link.lit, regime, lite, pools), shake: { x: link.shake.x + cueShake.x, y: link.shake.y + cueShake.y }, x: cam.x, y: cam.y, s: cam.s };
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
  driver.start();
});
void Promise.all((docs.backdrop ?? []).map((layer) => loadLayer(layer, docs.art, (blob) => createImageBitmap(blob), keep(layer.assetId, layer.file)))).then((rows) => { for (const row of rows) if (row.miss !== null) { misses.push(row.miss); driver.stats.failed += 1; } const list = rows.flatMap((row) => row.row === null ? [] : [row.row]); painted = list; held = null; if (list.length > 0) match.bare(); });
const touch = createTouch({ match, cam, box: () => { const ratio = dpr(), rect = canvas.getBoundingClientRect(), raw = canvas.width === 300 && canvas.height === 150, devW = !raw && canvas.width > 0 ? canvas.width : canvas.clientWidth * ratio, devH = !raw && canvas.height > 0 ? canvas.height : canvas.clientHeight * ratio; return { devW, devH, kx: rect.width > 0 && !raw && canvas.width > 0 ? canvas.width / rect.width : ratio, ky: rect.height > 0 && !raw && canvas.height > 0 ? canvas.height / rect.height : ratio, cols: match.world.grid.cols, rows: match.world.grid.rows }; } });
for (const k of ["pointerdown", "pointermove", "pointerup", "pointercancel", "lostpointercapture"]         ) canvas.addEventListener(k, (e) => { const p = { id: e.pointerId, offsetX: e.offsetX, offsetY: e.offsetY, clientX: e.clientX, clientY: e.clientY, timeStamp: e.timeStamp, pointerType: e.pointerType }; if (k === "pointerdown") { canvas.setPointerCapture(e.pointerId); touch.down(p); } else if (k === "pointermove") touch.move(p); else if (k === "pointerup") touch.up(p); else touch.cancel(p); });
const place = ()       => { const box = boardBox(innerHeight - (match.view().xp === null ? 0 : XP_H)); Object.assign(canvas.style, { position: "fixed", left: "0", right: "0", width: "100%", top: `${box.top}px`, height: `${box.height}px`, touchAction: "none" });
  Object.assign(clip.style, { display: "block", position: "fixed", left: "0", right: "0", width: "100%", top: `${box.top}px`, height: `${box.height}px`, overflow: "hidden", pointerEvents: "none" });
};
const onResize = ()       => { place(); seated = false; };
place(); addEventListener("resize", onResize);
const dpad = match.sides.contest ? null : createDpad((dc, dr) => {
  if (match.world.phases.battle === "actMenu") {
    match.wait();
  }
  const cur = match.selected === null ? undefined : match.world.units.get(match.selected), unit = cur !== undefined && cur.alive && cur.side === match.sides.me ? cur : match.world.units.all().find((u) => u.alive && u.side === match.sides.me);
  if (unit === undefined) return;
  if (match.selected !== unit.id) {
    match.feed({ type: "SelectUnit", unitId: unit.id });
  }
  match.feed({ type: "TargetCell", at: { c: unit.at.c + dc, r: unit.at.r + dr } });
  driver.touch();
});
const stop = ()       => {
  driver.dispose();
  removeEventListener("resize", onResize);
  clip.style.display = "none";
};
const leave = ()       => {
  stop();
  dpad?.remove();
};
end.go = ()       => { leave(); if (back !== undefined) back(); };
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
if (travel !== undefined) match.onLink((link) => { const party = match.party(); leave(); travel(link, party); });
if (back !== undefined) { const btn = document.createElement("button"); btn.id = "back-maker"; btn.type = "button"; btn.textContent = "Back to maker"; btn.addEventListener("click", () => { leave(); back(); }); const top = document.querySelector("#top"); if (top !== null) top.prepend(btn); }
}
export function startCombatDemo(mode                    = "combat")       {
  const canvas = document.querySelector("#board");
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error("play: #board");
  }
  const rawFrame = new URLSearchParams(location.search).get("frame"), prefer                  = rawFrame === "vertical" || rawFrame === "corridor" ? rawFrame : "auto";
  const reduceMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, shakeSetting = reduceMotion ? "off" : "full";
  const clock = createClock({ stepMs: 16 }), demo = createCombatDemo(reduceMotion, shakeSetting);
  const env = { requestAnimationFrame: (cb                      ) => requestAnimationFrame(cb), cancelAnimationFrame: (id        ) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, warn: (message        ) => console.warn(message), get devicePixelRatio() { return devicePixelRatio; } }           ;
  const load = (id        )                           => {
    const px = demo.pixels(id);
    if (px === undefined) return Promise.reject(new Error(id));
    const baked = new OffscreenCanvas(px.w, px.h), g = baked.getContext("2d");
    if (g === null) return Promise.reject(new Error(id));
    g.putImageData(new ImageData(new Uint8ClampedArray(px.data), px.w, px.h), 0, 0);
    return Promise.resolve(baked);
  };
  const driver = createDriver({
    env, canvas: canvas              , clock, clear: COMBAT_DEMO_STAGE.clear, load, pixels: demo.pixels,
    view: () => {
      const ratio = devicePixelRatio || 1, b = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, ratio);
      const frame = planStageFrame(b.devW, b.devH, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, demo.focusX(), prefer);
      const out = demo.scene(clock.now(), frame);
      driver.touch();
      return { scene: out.scene, shake: out.shake, x: frame.camX, y: frame.camY, s: frame.s };
    },
  });
  if (mode === "roam") {
    createDpad((dc, dr) => {
      demo.stepRoam(dc, dr);
      driver.touch();
    });
    driver.start();
    return;
  }
  const bar = Object.assign(document.createElement("div"), { id: "demo-bar" });
  Object.assign(bar.style, { position: "fixed", left: "8px", right: "8px", bottom: "8px", display: "flex", flexWrap: "wrap", gap: "6px", zIndex: "20" });
  for (const move of COMBAT_DEMO_MOVES) {
    const btn = Object.assign(document.createElement("button"), { type: "button", textContent: move.label });
    btn.dataset["move"] = move.id;
    btn.addEventListener("click", () => {
      demo.trigger(move.id, clock.now());
      driver.touch();
    });
    bar.append(btn);
  }
  const rst = Object.assign(document.createElement("button"), { type: "button", textContent: "Reset" });
  rst.addEventListener("click", () => {
    demo.reset();
    driver.touch();
  });
  bar.append(rst);
  bar.append(Object.assign(document.createElement("style"), { textContent: "#demo-bar button{min-height:44px;padding:8px 12px;box-sizing:border-box}" }));
  document.body.append(bar);
  driver.start();
}
const bootCanvas = document.querySelector("#board");
if (bootCanvas instanceof HTMLCanvasElement) {
  const spec = bootCanvas.getAttribute("data-game"), preset = new URLSearchParams(location.search).get("preset");
  if (preset === "combat-demo" || preset === "roam-demo") {
    startCombatDemo(preset === "roam-demo" ? "roam" : "combat");
  } else if (spec === null) { const opened = openBundled(); if (opened.docs === null) document.body.textContent = opened.error; else startMatch(opened.docs); }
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
