import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { cachedProject, parseProject } from "../../tools/maker/project-files.ts";
import { clampRing, dockLayout, drawerList, pillLayout, radialPages, REGISTRY, SLOTS, slotItems, TOUCH_MIN, type Item, type ShellCtx } from "../../tools/maker/registry.ts";
import { roomClick, roomSheet } from "../../tools/maker/rooms.ts";
import { bindStage, stageClick, stageScreen, stageSess, type Host } from "../../tools/maker/stage.ts";
import { forgetMount, mountHtml, studioBack, studioHeld, studioOpen, studioShell } from "../../tools/maker/studio.ts";
class ChromeRoot {
  stored = "";
  writes = 0;
  node: object = {};
  get innerHTML(): string {
    return this.stored;
  }
  set innerHTML(html: string) {
    this.stored = html.replace(/<(path|circle|rect)([^>]*?)\/>/g, "<$1$2></$1>");
    this.writes += 1;
    this.node = {};
  }
}
const root = fileURLToPath(new URL("../..", import.meta.url)), DEMO = join(root, "data/templates/demo.tileproj");
const STAGE = "stage_01JDAS00000000000000000001";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
const demo = (): Record<string, string> => readDir(DEMO);
const ctx = (over: Partial<ShellCtx> = {}): ShellCtx => ({ readOnly: false, caps: ["recipes"], selection: "none", ...over });
test("M1-1a registry: six static slots dock | rail | drawer | pill | radial | sheet, every row lives in one of them, and ids are unique", () => {
  assert.deepEqual([...SLOTS], ["dock", "rail", "drawer", "pill", "radial", "sheet"]);
  assert.equal(REGISTRY.every((item) => SLOTS.includes(item.slot)), true);
  assert.equal(new Set(REGISTRY.map((item) => item.id)).size, REGISTRY.length);
  for (const slot of SLOTS) assert.equal(REGISTRY.some((item) => item.slot === slot), true, slot);
  assert.deepEqual(REGISTRY.filter((item) => item.slot === "dock").map((item) => item.label), ["Paint", "Erase", "Events", "Walls", "More"]);
  assert.equal(TOUCH_MIN >= 44, true);
});
test("M1-1a caps: the bottom dock shows at most 6 slots, top-right pills at most 4 plus one overflow, and extras are reported", () => {
  const dock = dockLayout(ctx());
  assert.equal(dock.shown.length <= 6 && dock.overflow.length === 0, true);
  const extras: Item[] = [1, 2].map((n) => ({ id: `dock:extra${n}`, slot: "dock", label: `Extra ${n}`, needs: [], when: () => true }));
  const over = dockLayout(ctx({ caps: ["recipes", "eraseTool", "eventsTool", "wallsTool"] }), [...REGISTRY, ...extras]);
  assert.deepEqual([over.shown.length, over.overflow.map((i) => i.id)], [6, ["dock:extra2"]]);
  const pills = pillLayout(ctx());
  assert.equal(pills.shown.length <= 4, true);
  const more: Item[] = [1, 2].map((n) => ({ id: `pill:x${n}`, slot: "pill", label: `X${n}`, needs: [], when: () => true }));
  const wide = pillLayout(ctx(), [...REGISTRY, ...more]);
  assert.deepEqual([wide.shown.length, wide.overflow.length, wide.more], [4, 2, true]);
  assert.equal(pillLayout(ctx()).more, false);
});
test("M1-1a when(ctx): rows hide when their when(ctx) is false, when a needed capability is missing, and edit rows hide in read-only", () => {
  assert.deepEqual(slotItems("radial", ctx()).map((i) => i.id), []);
  assert.deepEqual(slotItems("radial", ctx({ selection: "unit" })).map((i) => i.id), ["radial:unit"]);
  assert.deepEqual(slotItems("radial", ctx({ selection: "object" })).map((i) => i.id), ["radial:object"]);
  assert.equal(slotItems("drawer", ctx({ caps: [] })).some((i) => i.id === "drawer:recipes"), false);
  assert.equal(slotItems("drawer", ctx()).some((i) => i.id === "drawer:recipes"), true);
  assert.equal(slotItems("rail", ctx()).some((i) => i.id === "rail:lighting"), false);
  const ro = dockLayout(ctx({ readOnly: true })).shown.map((i) => i.label);
  assert.deepEqual(ro, ["More"]);
});
test("M1-1a paged radial: at most 6 wedges per ring and 2 pages, a next/back page wedge when paging, and Unit What do they do? stays on page 1", () => {
  const unit = ["Move", "Edit", "Ability", "What do they do?", "Test", "Delete"].map((label) => ({ id: label, label }));
  const one = radialPages(unit, "What do they do?");
  assert.equal(one.length, 1);
  assert.deepEqual(one[0]?.map((w) => w.label), ["What do they do?", "Move", "Edit", "Ability", "Test", "Delete"]);
  const many = Array.from({ length: 14 }, (_, n) => ({ id: `a${n}`, label: `A${n}` }));
  const pages = radialPages([...many, { id: "what", label: "What do they do?" }], "what");
  assert.equal(pages.length, 2);
  assert.equal(pages.every((p) => p.length <= 6), true);
  assert.equal(pages[0]?.some((w) => w.id === "what"), true);
  assert.deepEqual(pages[0]?.at(-1), { id: "page:next", label: "More ▸", page: true });
  assert.deepEqual(pages[1]?.[0], { id: "page:back", label: "Back ◂", page: true });
});
test("M1-1a radial clamp: the ring stays inside 390x844 and 360x800 and clear of the bottom dock", () => {
  const radius = 3 * 58 / 2 + 29, dock = 84;
  for (const view of [{ w: 390, h: 844 }, { w: 360, h: 800 }]) {
    for (const at of [{ x: 0, y: 0 }, { x: view.w, y: view.h }, { x: 5, y: view.h - 10 }, { x: 200, y: 400 }]) {
      const c = clampRing(at, view, radius, dock);
      assert.equal(c.x - radius >= 0 && c.x + radius <= view.w, true, `${view.w} x`);
      assert.equal(c.y - radius >= 0 && c.y + radius <= view.h - dock, true, `${view.h} y`);
    }
    assert.deepEqual(clampRing({ x: 200, y: 400 }, view, radius, dock), { x: 200, y: 400 });
  }
});
test("M1-1a shared drawer host: sources are declared once and filtered by search text and chip", () => {
  const sources = [{ id: "props", items: [{ id: "oak", label: "Oak tree", tags: ["Fantasy"] }, { id: "sign", label: "Neon sign", tags: ["Neon", "Store"] }] }, { id: "mine", items: [{ id: "crate", label: "Moss crate", tags: ["Mine"] }] }];
  assert.deepEqual(drawerList(sources, "", "All").map((i) => i.id), ["oak", "sign", "crate"]);
  assert.deepEqual(drawerList(sources, "", "Neon").map((i) => i.id), ["sign"]);
  assert.deepEqual(drawerList(sources, "crate", "All").map((i) => i.id), ["crate"]);
  assert.deepEqual(drawerList(sources, "OAK", "Mine").map((i) => i.id), []);
});
test("M1-1a Studio Sheet: Back to Stage gives back the stage selection, open sheet, tool and Undo stack", async () => {
  const files = demo(), host: Host = { files, rev: 1, readOnly: false, banner: null, dirty: false };
  bindStage(STAGE, "m11a");
  await stageClick("s:cell:1,1", STAGE, host, { store: (await import("../../tools/maker/store.ts")).memoryStore(), id: "m11a", now: "2026-12-20T00:00:00.000Z" });
  const before = { ...stageSess(), stack: stageSess().stack };
  studioOpen(STAGE, stageSess());
  studioOpen("other", stageSess());
  assert.equal(studioHeld(), STAGE);
  const sess = stageSess();
  sess.sel = null;
  sess.sheet = null;
  sess.tool = "paint";
  sess.stack = [];
  assert.equal(studioBack(STAGE, stageSess()), true);
  const after = stageSess();
  assert.deepEqual([after.sel, after.sheet, after.tool, after.stack], [before.sel, before.sheet, before.tool, before.stack]);
  assert.equal(studioHeld(), null);
  studioOpen(STAGE, stageSess());
  assert.equal(studioBack("another-stage", stageSess()), false);
  const shell = studioShell("effect", "e:close", "Spark", "<p>body</p>");
  assert.equal(shell.includes("← Back to Stage") && shell.includes(`data-act="e:close"`) && shell.includes(`data-studio="effect"`), true);
});
test("M1-1a Stage Switcher: the top-bar stage title opens the switcher in 1 tap, and the Map sheet has a Stages shortcut that closes itself and opens the switcher", async () => {
  const files = demo(), host: Host = { files, rev: 1, readOnly: false, banner: null, dirty: false };
  bindStage(STAGE, "m11a-sw");
  assert.match(stageScreen(STAGE, host), /^<button type="button" class="stage-pill" data-act="m:switch">/);
  const mapId = /maps\/(map_[0-9A-Z]+)\.json/.exec(Object.keys(files).find((p) => p.startsWith("maps/")) ?? "")?.[1] ?? "";
  const io = { store: (await import("../../tools/maker/store.ts")).memoryStore(), id: "m11a-sw", now: "2026-12-20T00:00:00.000Z", bytes: () => new Uint8Array(16), empty: {} };
  await roomClick(`r:menu:map:${mapId}`, { files, rev: 1, readOnly: false, dirty: false }, io);
  const sheet = roomSheet(files);
  assert.match(sheet, /data-act="r:stages"/);
  assert.match(sheet, /data-act="r:resize"/);
  const hit = await roomClick("r:stages", { files, rev: 1, readOnly: false, dirty: false }, io);
  assert.deepEqual(hit.then, ["m:switch"]);
  assert.equal(roomSheet(files), "");
  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
  assert.equal(home.includes("if (hit.then !== undefined) {"), true);
});
test("M1-1a parsed-project cache: the same files object is parsed once, and a write (a new files object) re-parses", () => {
  const files = demo();
  const a = cachedProject(files), b = cachedProject(files);
  assert.equal(a, b);
  assert.deepEqual(a, parseProject(files));
  const written = { ...files, "notes/x.txt": "changed" };
  const c = cachedProject(written);
  assert.notEqual(c, a);
  assert.deepEqual(c, parseProject(written));
  assert.equal(cachedProject(files) === c, false);
});
test("M1-1a responsiveness CSS: touch-action manipulation on html, body and button, pressed feedback, and the full-screen Studio Sheet shell", () => {
  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
  assert.match(css, /html, body, button \{ touch-action: manipulation; \}/);
  assert.match(css, /button:active:not\(:disabled\)/);
  assert.match(css, /\.sheet\.studio \{[^}]*height: 100dvh/);
  assert.match(css, /\.studio-back \{ min-height: 44px; min-width: 44px;/);
});
test("M1-1a r2 identical repaint: mount skips rewriting #app when the HTML string is the one it wrote last, even when the browser serializes self-closing <path/> back as <path></path>; a write to #app outside mount forces the next mount to write again", () => {
  forgetMount();
  const app = new ChromeRoot();
  const html = `<header class="topbar"><button type="button"><svg class="ico"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><h1>Stage</h1></header><div class="body"><i data-n="1"></i></div>`;
  assert.equal(mountHtml(app, html), true);
  assert.equal(app.writes, 1);
  assert.notEqual(app.innerHTML, html);
  assert.equal(app.innerHTML.includes("</path>"), true);
  const node = app.node;
  assert.equal(mountHtml(app, html), false);
  assert.equal(app.writes, 1);
  assert.equal(app.node, node);
  assert.equal(mountHtml(app, html.replace(`data-n="1"`, `data-n="2"`)), true);
  assert.equal(app.writes, 2);
  assert.notEqual(app.node, node);
  forgetMount();
  const after = app.node;
  assert.equal(mountHtml(app, html.replace(`data-n="1"`, `data-n="2"`)), true);
  assert.equal(app.writes, 3);
  assert.notEqual(app.node, after);
  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
  assert.equal(home.includes("mountHtml(root, html);\n"), true);
  assert.match(home, /if \(state\.screen === "missing"\) \{\n    forgetMount\(\);\n  \}\n  if \(state\.screen === "missing"\) \{ root\.innerHTML = /);
  assert.equal((home.match(/root\.innerHTML = /g) ?? []).length, 1);
  assert.equal(/replaceChildren|root\.replaceWith|root\.append/.test(home), false);
});
