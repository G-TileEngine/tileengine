import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
import { CELL, MIN_CELL, defaultCamera } from "../../tools/maker/camera.ts";
import { dressPx, picturesOf, sourceOf } from "../../tools/play-stage/looks.ts";
import { createMatch } from "../../tools/play-stage/match.ts";
import { openProject } from "../../tools/play-stage/project.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const readText = (p: string): string => readFileSync(join(root, p), "utf8");

test("S1 P1-1 Blank stage cells are at least 44 px at 390x844 and 360x800 while narrow Demo stays 48 px centred", () => {
  const blank390 = defaultCamera({ w: 390, h: 700, cols: 14, rows: 18 });
  const blank360 = defaultCamera({ w: 360, h: 660, cols: 14, rows: 18 });
  const demo360 = defaultCamera({ w: 360, h: 660, cols: 6, rows: 9 });
  assert.ok(CELL * blank390.s >= MIN_CELL);
  assert.ok(CELL * blank360.s >= MIN_CELL);
  assert.equal(CELL * demo360.s, CELL);
  assert.equal(demo360.x, (360 - 6 * CELL) / 2);
});

test("S1 P1-1 unpainted Blank Test ground tile renders a visible grid border and placed units resolve", () => {
  const px = dressPx("play:ground");
  assert.ok(px !== undefined);
  const edgeR = px.data[0];
  const fillR = px.data[(1 * px.w + 1) * 4];
  assert.notEqual(edgeR, fillR);
  const stagePath = "stages/stage_01JDEM00000000000000000003.json";
  const unitPath = "units/unit_01JDAN00000000000000000001.json";
  const baseStage = JSON.parse(readText("data/templates/empty.tileproj/" + stagePath)) as Record<string, unknown>;
  const files: Record<string, unknown> = {
    "project.json": JSON.parse(readText("data/templates/empty.tileproj/project.json")),
    "catalogue/slice.json": JSON.parse(readText("data/templates/empty.tileproj/catalogue/slice.json")),
    "maps/map_01JDEM00000000000000000002.json": JSON.parse(readText("data/templates/empty.tileproj/maps/map_01JDEM00000000000000000002.json")),
    "setups/setup_01M7XPE6006A10000000000000.json": JSON.parse(readText("data/templates/empty.tileproj/setups/setup_01M7XPE6006A10000000000000.json")),
    [stagePath]: { ...baseStage, playerSpawns: [{ c: 6, r: 6 }], neutrals: [{ unitId: "unit_01JDAN00000000000000000001", at: { c: 7, r: 7 }, side: "enemy" }, { unitId: "unit_01JDAN00000000000000000001", at: { c: 8, r: 8 } }] },
    [unitPath]: JSON.parse(readText("data/templates/demo.tileproj/" + unitPath)),
  };
  const opened = openProject(files, "stage_01JDEM00000000000000000003");
  assert.ok(opened.docs !== null, opened.error ?? "openProject failed");
  if (opened.docs === null) return;
  const match = createMatch(opened.docs);
  const raw = match.scene();
  assert.equal(raw.layers[0]?.tileset, "play:ground");
  const link = createSceneLink(sourceOf((id) => match.pixels(id)));
  const pixels = picturesOf((id) => match.pixels(id), link);
  const linked = link.scene(raw, { tMs: 0, stepMs: 16, lite: false });
  const standingUnits = linked.standing.filter((s) => s.kind === "unit");
  assert.equal(standingUnits.length, 2);
  for (const unit of standingUnits) {
    assert.ok(pixels(unit.sheet.id) !== undefined);
  }
});

test("S1 P1-2 stage banner clears the right-edge side-rail toggle", () => {
  const css = readText("tools/maker/app.css");
  assert.match(css, /\.body\.stage > \.banner \{ margin-right: 56px; \}/);
  assert.match(css, /\.body\.stage > \.banner:first-child[^{]*\{ margin-top: 62px; \}/);
});

test("S1 P1-3 and toast rules clear studio controls, collapsed tray strip, and bottom sheets", () => {
  const css = readText("tools/maker/app.css");
  assert.match(css, /\.toast\.above \{ top: auto; bottom: calc\(16px \+ env\(safe-area-inset-bottom\)\); z-index: 6; \}/);
  assert.match(css, /\.app:has\(\.toast\.above\) \.studio-scrim > \.sheet\.studio \{ padding-bottom: calc\(96px \+ env\(safe-area-inset-bottom\)\); box-sizing: border-box; \}/);
  assert.match(css, /\.app:has\(\.tool-sheet\.tray-min\) \.toast:not\(\.above\) \{ bottom: calc\(154px \+ env\(safe-area-inset-bottom\)\); \}/);
  assert.match(css, /\.app:has\(\.scrim:not\(\.studio-scrim\)\) \.toast:not\(\.above\)/);
});
