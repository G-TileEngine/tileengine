import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
import { dockBar } from "../../tools/maker/chrome.ts";
import { ICON_NAMES, icon } from "../../tools/maker/icons.ts";
import { RADIAL_ACTIONS, radialHtml } from "../../tools/maker/radial.ts";
import { placeButtons } from "../../tools/maker/stage-sheets.ts";
import { moreSheet } from "../../tools/maker/tool-bar.ts";
import { TOY_ICON_NAMES, toyBadge, toyIcon } from "../../tools/maker/toy-icons.ts";
import { fit } from "../../tools/play-stage/board.ts";
import { backingOf, centreTarget } from "../../tools/play-stage/camera-touch.ts";
import { picturesOf, sourceOf } from "../../tools/play-stage/looks.ts";
import { createMatch } from "../../tools/play-stage/match.ts";
import { openProject } from "../../tools/play-stage/project.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const readJsonTree = (dir: string, base = ""): Record<string, unknown> => {
  const out: Record<string, unknown> = {};
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const rel = base === "" ? name : `${base}/${name}`;
    if (statSync(full).isDirectory()) {
      Object.assign(out, readJsonTree(full, rel));
    } else if (name.endsWith(".json")) {
      out[rel] = JSON.parse(readFileSync(full, "utf8")) as unknown;
    }
  }
  return out;
};

test("M1-1o P0-1: backingOf uses actual canvas backing size and ratio so Test mode does not over-zoom and hide units", () => {
  const cssBacked = backingOf(390, 664, 390, 664, 3);
  assert.deepEqual(cssBacked, { devW: 390, devH: 664, ratio: 1 });
  assert.equal(fit(cssBacked.devW, cssBacked.devH, 6, 9, cssBacked.ratio, { w: 32, h: 32 }).s, 2);
  const hiDpi = backingOf(1170, 1992, 390, 664, 3);
  assert.deepEqual(hiDpi, { devW: 1170, devH: 1992, ratio: 3 });
  assert.equal(fit(hiDpi.devW, hiDpi.devH, 6, 9, hiDpi.ratio, { w: 32, h: 32 }).s, 6);
  const rawDefault = backingOf(300, 150, 390, 664, 3);
  assert.deepEqual(rawDefault, { devW: 1170, devH: 1992, ratio: 3 });
  assert.deepEqual(centreTarget(null, 14, 18), { c: 7, r: 9 });
  assert.deepEqual(centreTarget({ c: 0, r: 8 }, 6, 9), { c: 0, r: 8 });
});

test("M1-1o P0-1: Demo Test scene exposes all 7 units with resolvable assets and pixels", () => {
  const opened = openProject(readJsonTree(join(root, "data/templates/demo.tileproj")));
  if (opened.docs === null) {
    assert.fail("demo docs missing");
  }
  const match = createMatch(opened.docs);
  const raw = match.scene();
  assert.equal(raw.units.length, 7);
  const link = createSceneLink(sourceOf((id) => match.pixels(id)));
  const pixels = picturesOf((id) => match.pixels(id), link);
  const linked = link.scene(raw, { tMs: 0, stepMs: 16, lite: false });
  const standingUnits = linked.standing.filter((s) => s.kind === "unit");
  assert.equal(standingUnits.length, 7);
  for (const unit of standingUnits) {
    assert.notEqual(pixels(unit.sheet.id), undefined, unit.sheet.id);
  }
});

test("M1-1o Slice D: Toy-Box tokens live in all 3 theme blocks of tokens.css and toy-icons use only CSS variables", () => {
  const css = readFileSync(join(root, "tools/maker/tokens.css"), "utf8");
  const darkAt = css.indexOf('html[data-theme="dark"]');
  const mediaAt = css.indexOf("@media (prefers-color-scheme: dark)");
  const bodyAt = css.indexOf("\nbody");
  for (const name of ["--toy-rim:", "--toy-shadow:", "--toy-paint-a:", "--toy-erase-a:", "--toy-events-a:", "--toy-more-a:", "--toy-ok-a:", "--toy-indigo-a:"]) {
    assert.equal(css.slice(0, darkAt).includes(name), true, `light ${name}`);
    assert.equal(css.slice(darkAt, mediaAt).includes(name), true, `dark ${name}`);
    assert.equal(css.slice(mediaAt, bodyAt).includes(name), true, `media ${name}`);
  }
  assert.ok(TOY_ICON_NAMES.length >= 16);
  for (const name of TOY_ICON_NAMES) {
    const svg = toyIcon(name);
    assert.match(svg, /^<svg class="toy-ico" viewBox="0 0 24 24" aria-hidden="true">.+<\/svg>$/);
    assert.equal(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/.test(svg), false, name);
  }
  assert.deepEqual(ICON_NAMES.filter((n) => icon(n).includes("fill=")), ["play", "more"]);
});

test("M1-1o Slice D: dock, radial wedges, studio cards, and Add-here rows carry data-tone and multi-tone picture icons", () => {
  const dock = dockBar({ open: null, readOnly: false, walls: false, moving: false });
  assert.equal(dock.includes('data-tone="paint"') && dock.includes('data-tone="erase"') && dock.includes('data-tone="events"') && dock.includes('data-tone="more"'), true);
  assert.equal(dock.includes('class="toy-ico"'), true);
  const wheel = radialHtml({ who: "unit", at: "0,8", title: "Knight", actions: RADIAL_ACTIONS.unit, first: "what", page: 0 });
  assert.equal(wheel.includes('data-tone="events"') && wheel.includes('data-tone="paint"') && wheel.includes('data-tone="erase"'), true);
  assert.equal(wheel.includes('class="toy-ico"'), true);
  const studios = moreSheet(["bakeSketchbook", "combatRoom", "sceneDirector", "mods"]);
  assert.equal(studios.includes('class="toy-badge"'), true);
  const addHere = placeButtons([{ id: "spawn", label: "Your team start" }, { id: "npc", label: "NPC" }, { id: "enemy", label: "Enemy" }]);
  assert.equal(addHere.includes('class="toy-badge" data-tone="ok"') && addHere.includes('class="toy-badge" data-tone="events"') && addHere.includes('class="toy-badge" data-tone="erase"'), true);
  assert.equal(toyBadge("effects", "more").includes('data-tone="more"'), true);
});
