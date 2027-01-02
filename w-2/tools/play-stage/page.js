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
import { COMBAT_DEMO_STAGE, createCombatDemo } from "./combat-demo.js";
import { createCombatHud } from "./combat-hud.js";
import { HUD_DEFAULTS,                     } from "./combat-hud-model.js";
import { DEMO_QUEUE_SKILLS, MOVE_SKILL_SPEC, QUEUE_DEFAULTS, createQueuePlayback, findAutoWalkPath, legalWireTiles, pickDefaultWireTile, previewQueue,                                                                  } from "./combat-queue.js";
import { createDpad } from "./dpad.js";
import { PAUSE_CLOSED, ROAM_DEFAULTS, advancePhase, pauseReduce, requestStageFullscreen, roamHudView, roamStep, roamTapPath,                                  } from "./roam-afterglow.js";
import { createRoamUi } from "./roam-ui.js";
import { LOOT_CRATE, findAdjacentInteractable, interactButtonView, passageAt, solidInteractableTiles, toastText, triggerInteractable,                                } from "./roam-interact.js";
import { clientToStageTile, planStageFrame,                                       } from "./stage-frame.js";
import { DEV } from "./dev.js"; // dev-only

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
if (DEV) Object.assign(window, { __play: match, __driver: driver, __cam: cam, __hud: hud, __fx: match.fx, __link: link, __docs: docs, __load: load }); // dev-only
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
  let onCombatTick                          = () => undefined, lastFrame                    = null;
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
      lastFrame = frame;
      const nowMs = clock.now();
      onCombatTick(nowMs);
      const out = demo.scene(nowMs, frame);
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
  const q = new URLSearchParams(location.search), rawCtr = Number(q.get("ctr")), badges = ["A", "B", "C", "D"], hazards                     = [], playback = createQueuePlayback();
  const maxCtr = rawCtr === 1 || rawCtr === 2 || rawCtr === 3 ? rawCtr : HUD_DEFAULTS.maxCtr, showComp = q.get("companion") !== "0", readOnly = q.get("readonly") === "1";
  let phase             = "combat", clearAtMs = 0, pause             = PAUSE_CLOSED;
  let area         = "combat", items                          = [LOOT_CRATE];
  const roamBlocked = ()            => [...(area === "alcove" ? [] : demo.units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at)), ...solidInteractableTiles(items, area)];
  const syncInteract = (nowMs        )       => {
    const lead = demo.units.find((u) => u.id === "arbiter" && u.alive), roam = phase === "roam";
    if (roam && lead !== undefined && !demo.roamWalking(nowMs)) {
      const hop = passageAt(area, lead.at);
      if (hop !== null) {
        area = hop.to;
        demo.placeRoamActor(hop.spawn);
      }
    }
    demo.setRoamArt(roam ? { area, items } : null);
    const near = lead === undefined ? null : findAdjacentInteractable(lead.at, items, area);
    ui.showInteract(roam, interactButtonView(near, readOnly || pause.open || demo.roamWalking(nowMs)));
    ui.showToast(roam ? toastText(items, nowMs) : "");
  };
  let aura = 60, ult = 75, ctr = maxCtr, wave = 1, qSeq = 0, pickingSkill                = null, wireState                                                      = null, queue                 = [];
  const liveUnits = ()              => {
    let fi = 0;
    return demo.units.map((u) => ({ id: u.id, label: u.side === "foe" ? (badges[fi++] ?? QUEUE_DEFAULTS.fallbackBadge) : "M", name: u.name.split(" ")[0] ?? u.name, side: u.side, at: u.at, hp: u.val, maxHp: u.maxVal, alive: u.alive }));
  };
  const hudState = ()                 => {
    const units = liveUnits(), mc = demo.units.find((u) => u.id === "arbiter"), ally = demo.units.find((u) => u.id === "kestrel"), roam = phase === "roam", rv = roamHudView(mc ? mc.val : 0, mc ? mc.maxVal : 120, ult);
    const prev = previewQueue({ actorId: "arbiter", aura, ult, cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows }, queue, units, hazards, DEMO_QUEUE_SKILLS);
    const foes = units.filter((u) => u.side === "foe" && u.alive), blocked = units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at), pick = pickingSkill !== null ? DEMO_QUEUE_SKILLS[pickingSkill] : undefined;
    const targetPicker = pick !== undefined && foes.length > 0 ? { skillId: pick.id, skillLabel: pick.label, targets: foes.map((f) => ({ id: f.id, badge: f.label, name: f.name, hp: f.hp, maxHp: f.maxHp, stepsOnHazard: findAutoWalkPath(prev.projectedPos, f.at, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, blocked, hazards, pick.range).stepsOnHazard })) } : undefined;
    const path = targetPicker !== undefined && foes[0] !== undefined ? findAutoWalkPath(prev.projectedPos, foes[0].at, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, blocked, hazards, pick?.range ?? QUEUE_DEFAULTS.defaultRange).tiles.slice(1) : prev.steps.flatMap((s) => s.path.tiles.slice(1));
    const targetIds = targetPicker !== undefined ? foes.map((f) => f.id) : queue.filter((a) => a.targetType === undefined || a.targetType === "unit").map((a) => a.targetId);
    const wireSpec = DEMO_QUEUE_SKILLS["wire"], qTiles = [...queue.filter((a) => a.targetType === "tile" && a.tile !== undefined).map((a) => a.tile           ), prev.projectedPos];
    const legal = wireState !== null ? legalWireTiles(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, units, qTiles) : [];
    const wCost = wireState !== null && wireSpec !== undefined ? wireSpec.cost : QUEUE_DEFAULTS.zero;
    const wirePrev = wireState !== null ? { legal, tile: wireState.tile, orient: wireState.orient } : undefined;
    demo.setPreview(path.length > 0 || targetIds.length > 0 || wirePrev !== undefined ? { path, targetIds, ...(wirePrev === undefined ? {} : { wire: wirePrev }) } : null);
    return {
      unitId: "arbiter", unitName: "Arbiter", waveLabel: roam ? rv.waveLabel : "W" + wave + "/2", readOnly, playing: playback.isPlaying(), auraDelta: prev.auraDelta - wCost,
      disabledSkills: Object.values(DEMO_QUEUE_SKILLS).filter((s) => !prev.canQueue(s)).map((s) => s.id), targetPicker, wirePicker: wireState !== null ? { orient: wireState.orient, canConfirm: wireState.tile !== null && wireSpec !== undefined && prev.canQueue(wireSpec) } : undefined,
      queue: queue.map((a) => ({ id: a.id, label: a.label + " [" + a.targetLabel + "]" })),
      speed: clock.timeScale === HUD_DEFAULTS.fastScale ? HUD_DEFAULTS.fastScale : HUD_DEFAULTS.normalScale, paused: false,
      resources: roam ? rv.resources : [
        { id: "hp", label: "HP", shape: "orb", tone: "ruby", value: mc ? mc.val : 0, max: mc ? mc.maxVal : 120 },
        { id: "aura", label: "AURA", shape: "orb", tone: "cyan", value: Math.max(QUEUE_DEFAULTS.zero, prev.projectedAura - wCost), max: 100 },
        { id: "ctr", label: "CTR", shape: "segments", tone: "amber", value: ctr, max: maxCtr },
        { id: "ult", label: "ULT", shape: "bar", tone: "ult", value: prev.projectedUlt, max: 100 },
      ],
      companion: !roam && showComp && ally !== undefined ? { id: ally.id, name: "Kestrel", hp: ally.val, maxHp: ally.maxVal } : undefined,
      skills: [{ id: "iaido", label: "IAIDO", cost: 0 }, { id: "dash", label: "DASH", cost: 15 }, { id: "wire", label: "WIRE", cost: 20 }, { id: "ult", label: "ULT", emphasis: "ult" }],
    };
  };
  const hud = createCombatHud(hudState(), {
    onSpeed: () => {
      clock.setTimeScale(clock.timeScale === HUD_DEFAULTS.fastScale ? HUD_DEFAULTS.normalScale : HUD_DEFAULTS.fastScale);
      hud.update(hudState());
    },
    onPause: () => {
      pause = pauseReduce(pause, "open");
      clock.pause();
      ui.showPause(pause, document.fullscreenElement !== null);
      hud.update(hudState());
    },
    onSkill: (id) => {
      const spec = DEMO_QUEUE_SKILLS[id];
      if (spec === undefined) return;
      if (spec.targetType === "unit") {
        wireState = null;
        pickingSkill = pickingSkill === id ? null : id;
      } else if (wireState !== null) {
        wireState = null;
      } else {
        pickingSkill = null;
        const units = liveUnits(), prev = previewQueue({ actorId: "arbiter", aura, ult, cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows }, queue, units, hazards, DEMO_QUEUE_SKILLS);
        const legal = legalWireTiles(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, units, [...queue.filter((a) => a.targetType === "tile" && a.tile !== undefined).map((a) => a.tile           ), prev.projectedPos]);
        wireState = { tile: pickDefaultWireTile(legal, prev.projectedPos, units.filter((u) => u.side === "foe" && u.alive)), orient: QUEUE_DEFAULTS.defaultWireOrient };
      }
      hud.update(hudState());
    },
    onTargetPick: (targetId) => {
      const spec = pickingSkill !== null ? DEMO_QUEUE_SKILLS[pickingSkill] : undefined, foe = liveUnits().find((u) => u.id === targetId && u.alive);
      if (spec === undefined || foe === undefined) return;
      queue = [...queue, { id: "q-" + (++qSeq), skillId: spec.id, label: spec.label, targetId: foe.id, targetLabel: foe.label, cost: spec.cost }];
      pickingSkill = null;
      hud.update(hudState());
    },
    onTargetCancel: () => hud.update(((pickingSkill = null), hudState())),
    onQueueRemove: (id) => hud.update(((queue = queue.filter((a) => a.id !== id)), hudState())),
    onWireOrient: (orient) => wireState !== null && hud.update(((wireState = { ...wireState, orient }), hudState())),
    onWireConfirm: () => {
      const spec = DEMO_QUEUE_SKILLS["wire"];
      if (wireState === null || wireState.tile === null || spec === undefined) return;
      queue = [...queue, { id: "q-" + (++qSeq), skillId: spec.id, label: spec.label, targetType: "tile", targetId: "tile:" + wireState.tile.c + "," + wireState.tile.r, targetLabel: "TILE", cost: spec.cost, tile: wireState.tile, orient: wireState.orient }];
      wireState = null;
      hud.update(hudState());
    },
    onWireCancel: () => hud.update(((wireState = null), hudState())),
    onQueueClear: () => hud.update(((queue = []), (pickingSkill = null), (wireState = null), hudState())),
    onReady: () => {
      if (queue.length === 0 || playback.isPlaying()) return;
      const batch = queue;
      aura = Math.max(0, aura - batch.reduce((s, a) => s + a.cost, 0));
      queue = [];
      pickingSkill = null;
      wireState = null;
      playback.start(batch, clock.now());
      driver.touch();
      hud.update(hudState());
    },
    onEnd: () => {
      queue = [];
      pickingSkill = null;
      wireState = null;
      if (phase === "combat" && wave < ROAM_DEFAULTS.finalWave && !demo.units.some((u) => u.side === "foe" && u.alive)) {
        demo.reset();
        wave = wave === 1 ? 2 : 1;
      }
      aura = Math.min(100, aura + 25);
      ctr = maxCtr;
      driver.touch();
      hud.update(hudState());
    },
  });
  onCombatTick = (nowMs        )       => {
    const was = phase, next = advancePhase(phase, wave, demo.units.filter((u) => u.side === "foe" && u.alive).length, nowMs, clearAtMs);
    phase = playback.isPlaying() && was === "combat" ? "combat" : next.phase;
    clearAtMs = next.clearAtMs;
    if (phase !== was) {
      ui.showAreaClear(phase === "area-clear");
      if (phase === "roam") {
        queue = [];
        pickingSkill = null;
        wireState = null;
        demo.setPreview(null);
        hud.el.classList.add("roam");
        ui.showDpad(true, !reduceMotion);
      }
      hud.update(hudState());
    }
    syncInteract(nowMs);
    if (!playback.isPlaying()) return;
    const emitted = playback.tick(nowMs, {
      cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows, hazards,
      actor: () => liveUnits().find((u) => u.id === "arbiter"), target: (id) => liveUnits().find((u) => u.id === id),
      blocked: (aid) => liveUnits().filter((u) => u.alive && u.id !== aid).map((u) => u.at), skill: (id) => DEMO_QUEUE_SKILLS[id] ?? (id === "move" ? MOVE_SKILL_SPEC : undefined),
      refund: (amt) => (aura = Math.min(100, aura + amt)),
      execute: (step, path, t) => {
        if (step.targetType === "tile" && step.tile !== undefined) {
          demo.placeWire(step.tile, step.orient ?? QUEUE_DEFAULTS.defaultWireOrient, t);
        } else if (step.targetType === "move" && step.tile !== undefined) {
          demo.moveUnit("arbiter", step.tile, t);
        } else {
          demo.trigger(step.skillId === "iaido" ? "iaido" : step.skillId === "dash" ? "dash-through" : step.targetId === "ronin-2" ? "execution" : "crit-ko", t, true, step.targetId, path.tiles[path.tiles.length - 1]);
        }
        const sp = DEMO_QUEUE_SKILLS[step.skillId];
        ult = sp === undefined ? ult : sp.clearsUlt === true ? 0 : Math.min(100, ult + sp.ultGain);
      },
    });
    if (emitted.length > 0 || !playback.isPlaying()) {
      hud.update(hudState());
    }
  };
  const resume = ()       => {
    pause = pauseReduce(pause, "close");
    clock.resume();
    ui.showPause(pause, document.fullscreenElement !== null);
    hud.update(hudState());
  };
  const fullscreen = (enter         )       => {
    void requestStageFullscreen(document, enter).then((status) => {
      pause = pauseReduce(pause, status === null ? "fs-ok" : "fs-failed");
      ui.showPause(pause, document.fullscreenElement !== null);
    });
  };
  const ui = createRoamUi({
    onStep: (dc, dr) => {
      if (readOnly || phase !== "roam" || pause.open || demo.roamWalking(clock.now())) return;
      const lead = demo.units.find((u) => u.id === "arbiter" && u.alive);
      if (lead === undefined) return;
      const to = roamStep(lead.at, dc, dr, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, roamBlocked());
      if (to !== null) {
        demo.startRoamWalk([lead.at, to], clock.now(), ROAM_DEFAULTS.roamStepMs);
      }
      driver.touch();
    },
    onResume: resume,
    onFullscreen: () => fullscreen(document.fullscreenElement === null),
    onAutoFullscreen: () => ui.showPause((pause = pauseReduce(pause, "toggle-auto")), document.fullscreenElement !== null),
    onInteract: () => {
      const lead = demo.units.find((u) => u.id === "arbiter" && u.alive);
      if (readOnly || phase !== "roam" || pause.open || lead === undefined || demo.roamWalking(clock.now())) return;
      const near = findAdjacentInteractable(lead.at, items, area);
      if (near === null) return;
      items = triggerInteractable(items, near.id, clock.now()).interactables;
      syncInteract(clock.now());
      driver.touch();
    },
  });
  ui.showPause(pause, false);
  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && pause.open) {
      resume();
    }
  });
  document.addEventListener("fullscreenchange", () => ui.showPause(pause, document.fullscreenElement !== null));
  canvas.addEventListener("pointerdown", (ev) => {
    if (pause.armed) {
      pause = pauseReduce(pause, "auto-used");
      fullscreen(true);
    }
    if (pause.open || phase === "area-clear") return;
    if (phase === "roam") {
      if (readOnly || lastFrame === null || demo.roamWalking(clock.now())) return;
      const rb = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, devicePixelRatio || 1);
      const hit = clientToStageTile(ev.clientX, ev.clientY, canvas.getBoundingClientRect(), rb.devW, rb.devH, lastFrame, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH);
      const lead = demo.units.find((u) => u.id === "arbiter" && u.alive);
      if (hit === null || lead === undefined) return;
      const path = roamTapPath(lead.at, hit, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, roamBlocked());
      if (path !== null) {
        demo.startRoamWalk(path, clock.now(), ROAM_DEFAULTS.roamStepMs);
      }
      driver.touch();
      return;
    }
    if (readOnly || playback.isPlaying() || lastFrame === null) return;
    const b = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, devicePixelRatio || 1);
    const hit = clientToStageTile(ev.clientX, ev.clientY, canvas.getBoundingClientRect(), b.devW, b.devH, lastFrame, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH);
    if (hit === null || hit.r < QUEUE_DEFAULTS.minRow) return;
    const units = liveUnits(), prev = previewQueue({ actorId: "arbiter", aura, ult, cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows }, queue, units, hazards, DEMO_QUEUE_SKILLS);
    if (wireState !== null) {
      const qTiles = [...queue.filter((a) => a.targetType === "tile" && a.tile !== undefined).map((a) => a.tile           ), prev.projectedPos];
      if (legalWireTiles(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, units, qTiles).some((t) => t.c === hit.c && t.r === hit.r)) {
        hud.update(((wireState = { ...wireState, tile: hit }), hudState()));
      }
      return;
    }
    if (pickingSkill !== null || queue.length >= QUEUE_DEFAULTS.maxQueueLen) return;
    const blocked = units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at);
    if ((hit.c === prev.projectedPos.c && hit.r === prev.projectedPos.r) || blocked.some((p) => p.c === hit.c && p.r === hit.r) || !findAutoWalkPath(prev.projectedPos, hit, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, blocked, hazards, QUEUE_DEFAULTS.zero).reachable) return;
    queue = [...queue, { id: "q-" + (++qSeq), skillId: "move", label: "MOVE", targetType: "move", targetId: "tile:" + hit.c + "," + hit.r, targetLabel: hit.c + "," + hit.r, cost: QUEUE_DEFAULTS.zero, tile: hit }];
    hud.update(hudState());
  });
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
