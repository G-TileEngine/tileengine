import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ACROSS, CELL, cameraCss, cameraFor, clampCamera, defaultCamera, dropCamera, heldCamera, isDrag, panBy, recentreCamera, setCamera, zoomAt, type View } from "../../tools/maker/camera.ts";
import { bindStage, stageSess } from "../../tools/maker/stage.ts";
import { studioBack, studioOpen } from "../../tools/maker/studio.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const src = (p: string): string => readFileSync(join(root, p), "utf8");
const phone: View = { w: 390, h: 700, cols: 40, rows: 40 }, small: View = { w: 360, h: 600, cols: 6, rows: 9 };
function near(a: number, b: number): void {
  assert.ok(Math.abs(a - b) < 1e-9, a + " vs " + b);
}

test("M1-1b default framing: about 13-16 tiles across at 390 px on a large map, small maps fitted and centred", () => {
  const d = defaultCamera(phone), across = phone.w / (CELL * d.s);
  assert.ok(across >= 13 && across <= 16, String(across));
  assert.equal(ACROSS, 14);
  const s = defaultCamera(small), mw = small.cols * CELL * s.s;
  assert.ok(s.s <= 1);
  near(s.x, (small.w - mw) / 2);
  assert.ok(s.x >= 0);
});

test("M1-1b pan stays where released, clamp keeps the map in view, pinch zoom keeps the touch midpoint fixed, Recentre resets", () => {
  const d = defaultCamera(phone);
  const p = panBy(d, -60, -30, phone);
  near(p.x, d.x - 60);
  near(p.y, d.y - 30);
  const far = panBy(p, -1e6, -1e6, phone), mw = phone.cols * CELL * far.s;
  near(far.x, phone.w - mw);
  near(panBy(p, 1e6, 1e6, phone).x, 0);
  assert.deepEqual(clampCamera(defaultCamera(small), small), defaultCamera(small));
  const z = zoomAt(p, 1.5, 120, 200, phone);
  near((120 - z.x) / z.s, (120 - p.x) / p.s);
  near((200 - z.y) / z.s, (200 - p.y) / p.s);
  near(z.s, p.s * 1.5);
  assert.deepEqual(recentreCamera(phone), d);
  assert.equal(cameraCss(p), "translate3d(" + p.x + "px, " + p.y + "px, 0) scale(" + p.s + ")");
});

test("M1-1b drag-vs-tap guard: under the threshold is a tap, past it is a drag", () => {
  assert.equal(isDrag(5, 5), false);
  assert.equal(isDrag(12, 0), true);
  assert.equal(isDrag(-9, 9), true);
  const home = src("tools/maker/home.ts");
  assert.equal(home.includes('act.startsWith("s:cell:") && board.dirty'), true);
});


test("M1-1b map resize re-fits the camera: 6x9 to 24x24 frames about 14 tiles across, panned and zoomed 24x24 back to 6x9 centres the small map, Studio Back keeps or resets by size", () => {
  const v69: View = { w: 390, h: 700, cols: 6, rows: 9 }, v24: View = { w: 390, h: 700, cols: 24, rows: 24 };
  dropCamera();
  const fitted = cameraFor("p1/stageA", v69);
  assert.deepEqual(fitted, defaultCamera(v69));
  const grown = cameraFor("p1/stageA", v24), across = v24.w / (CELL * grown.s);
  assert.deepEqual(grown, defaultCamera(v24));
  assert.ok(across >= 13 && across <= 16, String(across));
  const off = panBy(zoomAt(grown, 1.4, 200, 300, v24), -400, -500, v24);
  setCamera(off);
  assert.deepEqual(cameraFor("p1/stageA", v24), off);
  const shrunk = cameraFor("p1/stageA", v69), mw = v69.cols * CELL * shrunk.s, mh = v69.rows * CELL * shrunk.s;
  assert.deepEqual(shrunk, defaultCamera(v69));
  near(shrunk.x, (v69.w - mw) / 2);
  near(shrunk.y, (v69.h - mh) / 2);
  assert.deepEqual(cameraFor("p1/stageA", v24), defaultCamera(v24));
  setCamera(off);
  studioOpen("stageA", stageSess());
  assert.equal(studioBack("stageA", stageSess()), true);
  assert.deepEqual(cameraFor("p1/stageA", v24), off);
  studioOpen("stageA", stageSess());
  assert.equal(studioBack("stageA", stageSess()), true);
  assert.deepEqual(cameraFor("p1/stageA", v69), defaultCamera(v69));
  dropCamera();
});

test("M1-1b camera kept across edits and tool changes, restored by Studio Sheet Back to Stage, reset on stage switch and Recentre", () => {
  dropCamera();
  bindStage("stageA", "p1");
  const a = cameraFor("p1/stageA", phone), moved = panBy(a, -80, -40, phone);
  setCamera(moved);
  assert.deepEqual(cameraFor("p1/stageA", phone), moved);
  studioOpen("stageA", stageSess());
  setCamera(panBy(moved, 30, 10, phone));
  assert.equal(studioBack("stageA", stageSess()), true);
  assert.deepEqual(heldCamera(), moved);
  dropCamera();
  assert.deepEqual(cameraFor("p1/stageA", phone), defaultCamera(phone));
  setCamera(moved);
  assert.deepEqual(cameraFor("p1/stageB", phone), defaultCamera(phone));
  const home = src("tools/maker/home.ts");
  assert.equal(home.includes("grid.style.transform = cameraCss("), true);
  assert.equal(home.includes('act === "s:recentre"'), true);
});

test("M1-1b Recentre pill: Maker pill and Play HUD pill are at least 44 px, named Recentre, and do not clip their label", () => {
  const stage = src("tools/maker/stage.ts"), css = src("tools/maker/app.css"), hud = src("tools/play-stage/hud.ts");
  assert.match(stage, /<button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre<\/button>/);
  const pill = /\.recentre-pill \{[^}]*\}/.exec(css)?.[0] ?? "";
  assert.match(pill, /min-width: 44px/);
  assert.match(pill, /min-height: 44px/);
  assert.match(pill, /white-space: nowrap/);
  assert.match(pill, /width: max-content/);
  assert.equal(hud.includes('id="recentre" type="button">Recentre</button>'), true);
  const rule = /#recentre\{[^}]*\}/.exec(hud)?.[0] ?? "";
  assert.match(rule, /white-space:nowrap/);
  assert.match(rule, /width:max-content/);
  assert.match(rule, /min-width:48px/);
  assert.equal(/⋯|▶/.test(src("tools/maker/camera.ts")), false);
});
