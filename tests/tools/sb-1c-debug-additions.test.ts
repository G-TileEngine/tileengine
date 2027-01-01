import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { lintRecipe, RECIPE_MACROS, type RecipeLintCheck, type RecipeLintReport } from "../../src/art/index.ts";
import { openSketchbook, sketchAct, sketchCopyDebug, sketchReset, sketchSheet, sketchState } from "../../tools/maker/sketchbook.ts";
import { checksJsonText, healthHtml, macrosText, paletteLockPillHtml } from "../../tools/maker/sketchbook-health.ts";

const T = { none: "", root: process.cwd() + "/data/templates/demo.tileproj/", stage: "stage_01JDAS00000000000000000001", zero: 0 };
const demoFiles = (): Record<string, string> => Object.fromEntries(["project.json", "stages/" + T.stage + ".json", "maps/map_01JDAM00000000000000000001.json", "recipes/moss-crate@1.json", "recipes/stone-lantern@2.json"].map((rel) => [rel, readFileSync(T.root + rel, "utf8")]));
function setup(ref: string): Record<string, string> {
  sketchReset();
  const files = demoFiles();
  openSketchbook(files, T.stage, null);
  for (const act of ["sb:pick:ref:" + ref, "sb:tab:debug"]) sketchAct(act);
  return files;
}
afterEach(sketchReset);

test("SB-1c: Op-ID, Marks and Normals chips are live toggles, and a tap names the drawing step", () => {
  setup("moss-crate@1");
  const html = sketchSheet();
  for (const label of ["Op-ID", "Marks", "Normals"]) assert.match(html, new RegExp(">" + label + "</button>"));
  sketchAct("sb:debug:opId");
  assert.equal(sketchState().debugPanel, "opId");
  assert.match(sketchSheet(), /data-act="sb:dbg:tap"/);
  sketchAct("sb:dbg:tap:4,4");
  assert.notEqual(sketchState().opNote, null);
  assert.match(sketchSheet(), /Step |No drawing step/);
  sketchAct("sb:debug:normals");
  assert.equal(sketchState().debugPanel, "normals");
  assert.doesNotMatch(sketchSheet(), /data-act="sb:dbg:tap"/);
  sketchAct("sb:debug:marks");
  assert.equal(sketchState().debugPanel, "marks");
});

test("SB-1c: Art Health is open by default, lists warnings with a fix line, and tapping a check marks its pixels", () => {
  setup("moss-crate@1");
  const html = sketchSheet();
  assert.match(html, /data-act="sb:dbg:health" aria-expanded="true"/);
  assert.match(html, /Art Health/);
  assert.match(html, /Fix: /);
  assert.match(html, /checks pass/);
  sketchAct("sb:dbg:mark:fillRatio");
  assert.equal(sketchState().debugPanel, "marks");
  assert.equal(sketchState().markCheck, "fillRatio");
  sketchAct("sb:dbg:health");
  assert.equal(sketchState().healthOpen, false);
  assert.equal(sketchState().focusTab, "health");
});

test("SB-1c: Copy checks.json copies exactly the recipe-lint v1 envelope and writes nothing", async () => {
  const files = setup("moss-crate@1");
  const snap = JSON.stringify(files);
  const item = sketchState().item;
  assert.ok(item !== null);
  const report = lintRecipe(item.doc, { seed: sketchState().seed, tile: sketchState().tile });
  assert.ok("checks" in report);
  const text = checksJsonText(report);
  const parsed = JSON.parse(text) as Record<string, unknown>;
  assert.deepEqual(Object.keys(parsed), ["kind", "formatVersion", "ok", "recipeRef", "score", "metrics", "checks"]);
  assert.equal(parsed["kind"], "recipe-lint");
  const got = await sketchCopyDebug("sb:dbg:copyChecks");
  assert.ok(got.method === "clipboard" || got.method === "exec" || got.method === "inline");
  assert.equal(JSON.stringify(files), snap);
});

test("SB-1c: Macros accordion lists M1 to M8, Show M opens it, and macro copies exclude M9", () => {
  setup("moss-crate@1");
  assert.match(sketchSheet(), /data-act="sb:dbg:macros" aria-expanded="false"/);
  sketchAct("sb:dbg:macros");
  assert.equal(sketchState().macrosOpen, true);
  assert.equal(sketchState().focusTab, "macros");
  const html = sketchSheet();
  for (const m of RECIPE_MACROS.filter((x) => !x.aliasOnly)) assert.match(html, new RegExp(">" + m.id + "</span>"));
  assert.doesNotMatch(html, />M9</);
  sketchAct("sb:dbg:show:M4");
  assert.equal(sketchState().macrosOpen, true);
  assert.equal(sketchState().focusMacro, "M4");
  const all = macrosText(null);
  assert.match(all, /^M1 /);
  assert.match(all, /M8 /);
  assert.doesNotMatch(all, /M9/);
  assert.match(macrosText("M4"), /^M4 /);
  assert.doesNotMatch(macrosText("M4"), /M5 /);
});

test("SB-1c: paletteLock pill is display-only on the Palette recipe card", () => {
  setup("stone-lantern@2");
  sketchAct("sb:tab:palette");
  const html = sketchSheet();
  assert.match(html, /<span class="sb-pill ok" data-sb-pal-lock="1">✓ Palette lock<\/span>/);
  assert.doesNotMatch(html, /<button[^>]*data-sb-pal-lock/);
});

test("SB-1c: debug views and copies leave the baked recipe and stored files unchanged", async () => {
  const files = setup("moss-crate@1");
  const snap = JSON.stringify(files);
  const before = JSON.stringify(sketchState().baked);
  for (const act of ["sb:debug:opId", "sb:debug:marks", "sb:debug:normals", "sb:dbg:health", "sb:dbg:macros", "sb:dbg:mark:footGap"]) sketchAct(act);
  await sketchCopyDebug("sb:dbg:copyMacros");
  await sketchCopyDebug("sb:dbg:copyM:M1");
  assert.equal(JSON.stringify(sketchState().baked), before);
  assert.equal(JSON.stringify(files), snap);
});

function reportWith(...changes: Partial<RecipeLintCheck>[]): RecipeLintReport {
  setup("moss-crate@1");
  const report = lintRecipe(sketchState().item?.doc);
  assert.ok("checks" in report);
  return { ...report, checks: changes.map((c) => ({ id: "footGap", level: "warn", value: T.zero, limit: T.zero, message: "Check", suggestion: "Change it", pixels: [], ...c })) };
}
const health = (report: RecipeLintReport): string => healthHtml(report, sketchState(), true);

test("SB-1c: failed palette lock shows a display-only fail pill with the off-palette pixel count", () => {
  assert.equal(paletteLockPillHtml(reportWith({ id: "paletteLock", level: "fail", value: 7 })), '<span class="sb-pill bad" data-sb-pal-lock="1">✗ Palette lock · 7</span>');
  assert.match(readFileSync("tools/maker/app.css", "utf8"), /\.sb-pill\.bad \{ color: var\(--danger\); background: var\(--danger-soft\); border-color: var\(--danger-line\); \}/);
  assert.match(paletteLockPillHtml(null), /Palette lock/);
});

test("SB-1c: fix line shows the suggestion and is absent when there is none", () => {
  assert.match(health(reportWith({ suggestion: "Move the feet" })), /<span class="sb-health-fix">Fix: Move the feet<\/span>/);
  for (const suggestion of ["", "   "]) assert.doesNotMatch(health(reportWith({ suggestion })), /sb-health-fix|Fix:/);
});

test("SB-1c: Show M follows the check and readability failure reason, with no link for unmapped checks", () => {
  const cases: [string, Partial<RecipeLintCheck>[]][] = [
    ["M1", [{ id: "footGap" }]],
    ["M2", [{ id: "readability1x" }, { id: "readability1x", reasons: ["faceTooSmall"] }]],
    ["M3", [{ id: "readability1x", reasons: ["weaponMerged"] }, { id: "contrastSpan" }]],
    ["M4", [{ id: "mirrorWeaponTrap" }]],
    ["M5", [{ id: "fillRatio" }, { id: "outlineDoubles" }]],
    ["M8", [{ id: "vfxGroundShadow" }]],
    ["", [{ id: "bgContrast" }, { id: "edgeClip" }]],
  ];
  for (const [macro, change] of cases.flatMap(([m, list]) => list.map((c): [string, Partial<RecipeLintCheck>] => [m, c]))) assert.deepEqual([...health(reportWith(change)).matchAll(/data-act="sb:dbg:show:([^"]+)"/g)].map((m) => m[1]), macro === T.none ? [] : [macro]);
  assert.doesNotMatch(health(reportWith({ id: "bgContrast" })), /sb-show-macro|Show M/);
});

test("SB-1c: failing checks come first outside the inner scroll, and ? expands the Op-ID note", () => {
  const html = health(reportWith({ id: "footGap", level: "pass" }, { id: "fillRatio", level: "warn" }, { id: "readability1x", level: "fail" }));
  const inner = html.indexOf("data-sb-health-list");
  assert.ok(html.indexOf("sb:dbg:mark:readability1x") < html.indexOf("sb:dbg:mark:fillRatio"));
  assert.ok(html.indexOf("sb:dbg:mark:fillRatio") < inner);
  assert.ok(html.indexOf("checks pass") > inner);
  sketchAct("sb:debug:opId");
  sketchAct("sb:dbg:tap:4,4");
  assert.match(sketchSheet(), /data-act="sb:dbg:note" aria-expanded="false"[^>]*>\?<\/button>/);
  sketchAct("sb:dbg:note");
  assert.match(sketchSheet(), /sb-op-note is-expanded/);
  assert.match(sketchSheet(), /data-act="sb:dbg:note" aria-expanded="true"[^>]*>\?<\/button>/);
  sketchAct("sb:dbg:note");
  assert.match(sketchSheet(), /data-act="sb:dbg:note" aria-expanded="false"/);
});
