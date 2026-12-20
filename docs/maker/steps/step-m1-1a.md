# Step M1-1a r2: Maker UX shell foundations + stability-first responsiveness (Part 1, Item 1, slice a)

**Done means:** `tools/maker/registry.ts` is the static shell registry with the six converged slots `dock | rail | drawer | pill | radial | sheet`, typed rows with `when(ctx)` capability gating, the hard chrome caps (bottom dock at most 6 slots, top-right pills at most 4 plus one overflow `⋯`, paged radial at most 6 wedges per ring and at most 2 pages with Unit "What do they do?" kept on page 1, ring clamped inside 390x844 and 360x800 and clear of the bottom dock, touch targets at least 44x44 CSS px), and one shared searchable `DrawerSource` host; `tools/maker/studio.ts` is the shared full-screen 390x844 Studio Sheet shell with `← Back to Stage`, and the Effect editor and Unit page use it and give back the stage selection, open sheet, tool and Undo stack on Back; the top-bar stage title stays the 1-tap Stage Switcher and the Map sheet (a map's `⋯` sheet in Stages & maps) gains a `Stages` shortcut that opens the switcher; stability-first responsiveness keeps the existing action order (`gate`) and the save flushes before Test, Export and stage switch unchanged, keeps each screen's scroll across repaints and skips identical repaints by comparing the new HTML string with the last string `mount()` wrote (never with the browser's `root.innerHTML`), caches the parsed project while the files object is unchanged and re-parses after every write, and adds `touch-action: manipulation` on `html, body, button` plus pressed feedback; no existing Maker menu, test or workflow is removed or changed in behaviour; all with 11 new tests in `tests/tools/m1-1a-shell.test.ts` (FLOOR `1443` -> `1454`), 387 counted numstat lines (+372 -15) in the EA trial, `npm run green` 1454/0, tools tsc 0, check:diff 0, Checks r1 7/7, b2s 37/37 ok, and all five permanent pins untouched.

## Scope & layer rules

- **Static registry (`tools/maker/registry.ts`, new):**
  - `Slot = "dock" | "rail" | "drawer" | "pill" | "radial" | "sheet"`, `SLOTS`, caps `DOCK_MAX = 6`, `PILL_MAX = 4`, `RADIAL_WEDGES = 6`, `RADIAL_PAGES = 2`, `TOUCH_MIN = 44`.
  - `Item = { id, slot, label, needs, when(ctx) }`; `ShellCtx = { readOnly, caps, selection: "none" | "unit" | "object" | "tile" }`. A row shows only when `when(ctx)` holds and ctx grants every capability in `needs` (for example `recipes`, `lighting`).
  - `REGISTRY` declares the rows for every home: dock Paint, Walls, Objects, Units, Move, More; rail Colours / Materials, Lighting / Night, Camera, Stage Rules; drawer Terrain, Props, Recipes, Units, Links; pills Undo, Map, Play, More; radial Unit / Object / Tile actions; sheets Effect Studio, Unit Studio, Stages & maps. Static data only, no runtime plugin loading.
  - `dockLayout(ctx)` returns at most 6 shown rows plus any overflow; `pillLayout(ctx)` returns at most 4 shown pills, the overflow, and `more` (the one overflow entry).
  - `radialPages(actions, first)`: up to 6 actions on one ring; with more, page 1 holds 5 actions plus `More ▸`, page 2 holds `Back ◂` plus up to 5 actions (at most 2 pages, so at most 10 actions; later actions wait for a future slice). `first` (Unit "What do they do?") is moved to the front so it is on page 1.
  - `clampRing(at, view, radius, dockH)` keeps the whole ring inside the viewport and above the bottom dock.
  - `drawerList(sources, query, chip)`: one shared searchable drawer host over `DrawerSource` lists declared once, filtered by search text and chip (`DRAWER_CHIPS`: All, Fantasy, Neon, Store, Mine).
  - The registry sits behind the existing bar: this slice does not replace the bottom bar, pills or sheets with registry-drawn chrome. Toy-Box 2.5D dock styling, the 6-slot dock layout and the top-right pills are drawn by later slices that read these rows.
- **Studio Sheet shell and Stage Switcher (`tools/maker/studio.ts` new, `effects.ts`, `units.ts`, `home.ts`, `rooms.ts`):**
  - `studioShell(kind, backAct, title, body)` renders the shared full-screen shell with `← Back to Stage`.
  - The Effect editor sheet and the Unit page get the `studio` class and a `← Back to Stage` button that keeps their existing acts (`e:close`, `u:back`). CSS makes `.sheet.studio` full-screen (`100dvh`) in the calm r62 look, with a Back target of at least 44x44.
  - `studioOpen(stage, sess)` remembers the stage session (selection `sel`, open sheet, tool, Undo stack) when the Effect editor opens (`e:open:`, `e:new`) or a unit opens for editing (`s:edit` path, `u:open:`). `studioBack(stage, sess)` puts it back when the sheet closes on the same stage. Camera `(x, y, zoom)` joins the snapshot in M1-1b, which adds the camera.
  - Stage Switcher: the top-bar stage title keeps `data-act="m:switch"` (1 tap). The Map sheet (map `⋯` menu in Stages & maps) adds `Stages` (`r:stages`), which closes the map sheet and runs `m:switch`, so stage switching still saves first through the existing `m:switch` path.
- **Stability-first responsiveness (CEO rule: never trade input stability or screen-state checks for raw speed):**
  - The action `gate` (strict ordering) and the save flushes before Test, Export and stage switch are unchanged.
  - Persistent shell: `mount(root, key, html)` in `home.ts` keeps each screen's `.body` scroll position across repaints and leaves the DOM untouched when the new paint is identical. **r2 fix (QA must-fix on r1):** the skip compares the new `html` string with the last string `mount()` wrote, kept in `tools/maker/studio.ts` (`mountHtml(root, html)` writes and records it, and returns false without touching the DOM when the string is the same; `forgetMount()` clears the record). It never compares with `root.innerHTML`, because Chrome serializes authored self-closing `<path .../>` back as `<path ...></path>`, so the r1 compare never matched. Every write to `#app` in `tools/maker/home.ts` was audited: the only write outside `mountHtml` is the "Can't open" (`missing`) screen, which calls `forgetMount()` just before its unchanged write line, so the next `mount()` writes again. Returning from Test only sets `root.hidden = false` and repaints through `mount()`, and no code calls `replaceChildren`, `replaceWith` or `append` on `#app`. A new unit test proves the identical repaint skips the rewrite and keeps the same node even when the stand-in `#app` serializes `<path/>` as `<path></path>`, that changed HTML writes, and that `forgetMount()` forces the next identical mount to write again; it also checks that `home.ts` routes `mount()` through `mountHtml`, resets before the "Can't open" write, and has exactly one direct `root.innerHTML = `. The "Can't open" screen keeps its old write, because editing that line would trip check:diff Law 12 on a legacy `??`.
  - Parsed-project cache: `cachedProject(files)` in `project-files.ts` reuses the parse while the files object is the same one; every write hands the maker a new files object, so the cache re-parses after a write. `bundle` and `stageRows` in `stage.ts` use it. Callers must not mutate a files object in place (none do today).
  - `app.css`: `html, body, button { touch-action: manipulation; }` and `button:active:not(:disabled) { filter: brightness(0.94); }`.
- **Layer rules:** the maker only authors data and the engine runs the rules; `src/core/` and `src/sim/` are untouched; depcruise stays at 0.

## Out of scope / do not touch

- **Deferred to M1-1a2 (~150-250 counted lines): dirty-cell stage-grid patching** (repainting only changed cells instead of rebuilding the stage grid).
- **M1-1b** camera pan / zoom / clamp, wider default, no snap-back, and the Recentre pill.
- **M1-1c** selection model and `MakerCommand` undo.
- **M1-1d** unified object hit-testing and contextual radial on tap.
- Drawing the 6-slot Toy-Box dock, top-right pills, side rail, shared drawer UI and the radial on screen; full-screen edge-to-edge stage canvas.
- Do not touch `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The M1-1a builder never publishes `gh-pages`.
- Zero-drop parity: never remove or rename an existing Maker menu entry, act or workflow.
- Rule 8 (one statement per line) and Law 12 (no bare literal right of `??`) apply to every line this step adds or changes. The F1 icon test forbids the glyphs `⋯` and `▶` in `tools/maker/*.ts`, comments included.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `6991c76` |
| `tests/tools/m1-1a-shell.test.ts` | A | `5eef3da` |
| `tools/maker/app.css` | M | `b04e5d1` |
| `tools/maker/effects.ts` | M | `4be07fe` |
| `tools/maker/home.ts` | M | `01d67b1` |
| `tools/maker/project-files.ts` | M | `a58f1f5` |
| `tools/maker/registry.ts` | A | `6bc74e0` |
| `tools/maker/rooms.ts` | M | `f42cd21` |
| `tools/maker/stage.ts` | M | `c4e1d70` |
| `tools/maker/studio.ts` | A | `ce4a129` |
| `tools/maker/units.ts` | M | `e3c97e8` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.


## Base

- Build on main `4ca6a212071940163ad162daf6593a0d25766f7d` (FLOOR 1443), on current `origin/main` `767ff91519ba7bf872e282b9303f87a9ddcbb1a3` (a docs-only child of `4ca6a212`; the reference diff applies cleanly there with `git apply --check`), or on the M1-1a r2 kit commit: CoS's one docs-only push of this r2 kit, made on `767ff915` or a later docs-only main. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1a.md` and cut `step/m1-1a-r2-chatA` from it if it is on main, never from a later main that has other work.
- This r2 supersedes the r1 kit. Build r2 fresh from that base; do not build on the r1 branch.

## Reference diff (EA r2 trial `9dd04a17`, tree `b576ab6e`; full diff from main `4ca6a212`)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 1eb0c5e..6991c76 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1443
+1454
diff --git a/tests/tools/m1-1a-shell.test.ts b/tests/tools/m1-1a-shell.test.ts
new file mode 100644
index 0000000..5eef3da
--- /dev/null
+++ b/tests/tools/m1-1a-shell.test.ts
@@ -0,0 +1,176 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { cachedProject, parseProject } from "../../tools/maker/project-files.ts";
+import { clampRing, dockLayout, drawerList, pillLayout, radialPages, REGISTRY, SLOTS, slotItems, TOUCH_MIN, type Item, type ShellCtx } from "../../tools/maker/registry.ts";
+import { roomClick, roomSheet } from "../../tools/maker/rooms.ts";
+import { bindStage, stageClick, stageScreen, stageSess, type Host } from "../../tools/maker/stage.ts";
+import { forgetMount, mountHtml, studioBack, studioHeld, studioOpen, studioShell } from "../../tools/maker/studio.ts";
+class ChromeRoot {
+  stored = "";
+  writes = 0;
+  node: object = {};
+  get innerHTML(): string {
+    return this.stored;
+  }
+  set innerHTML(html: string) {
+    this.stored = html.replace(/<(path|circle|rect)([^>]*?)\/>/g, "<$1$2></$1>");
+    this.writes += 1;
+    this.node = {};
+  }
+}
+const root = fileURLToPath(new URL("../..", import.meta.url)), DEMO = join(root, "data/templates/demo.tileproj");
+const STAGE = "stage_01JDAS00000000000000000001";
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
+  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
+  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
+}));
+const demo = (): Record<string, string> => readDir(DEMO);
+const ctx = (over: Partial<ShellCtx> = {}): ShellCtx => ({ readOnly: false, caps: ["recipes"], selection: "none", ...over });
+test("M1-1a registry: six static slots dock | rail | drawer | pill | radial | sheet, every row lives in one of them, and ids are unique", () => {
+  assert.deepEqual([...SLOTS], ["dock", "rail", "drawer", "pill", "radial", "sheet"]);
+  assert.equal(REGISTRY.every((item) => SLOTS.includes(item.slot)), true);
+  assert.equal(new Set(REGISTRY.map((item) => item.id)).size, REGISTRY.length);
+  for (const slot of SLOTS) assert.equal(REGISTRY.some((item) => item.slot === slot), true, slot);
+  assert.deepEqual(REGISTRY.filter((item) => item.slot === "dock").map((item) => item.label), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
+  assert.equal(TOUCH_MIN >= 44, true);
+});
+test("M1-1a caps: the bottom dock shows at most 6 slots, top-right pills at most 4 plus one overflow, and extras are reported", () => {
+  const dock = dockLayout(ctx());
+  assert.equal(dock.shown.length <= 6 && dock.overflow.length === 0, true);
+  const extra: Item = { id: "dock:extra", slot: "dock", label: "Extra", needs: [], when: () => true };
+  const over = dockLayout(ctx(), [...REGISTRY, extra]);
+  assert.deepEqual([over.shown.length, over.overflow.map((i) => i.id)], [6, ["dock:extra"]]);
+  const pills = pillLayout(ctx());
+  assert.equal(pills.shown.length <= 4, true);
+  const more: Item[] = [1, 2].map((n) => ({ id: `pill:x${n}`, slot: "pill", label: `X${n}`, needs: [], when: () => true }));
+  const wide = pillLayout(ctx(), [...REGISTRY, ...more]);
+  assert.deepEqual([wide.shown.length, wide.overflow.length, wide.more], [4, 2, true]);
+  assert.equal(pillLayout(ctx()).more, false);
+});
+test("M1-1a when(ctx): rows hide when their when(ctx) is false, when a needed capability is missing, and edit rows hide in read-only", () => {
+  assert.deepEqual(slotItems("radial", ctx()).map((i) => i.id), []);
+  assert.deepEqual(slotItems("radial", ctx({ selection: "unit" })).map((i) => i.id), ["radial:unit"]);
+  assert.deepEqual(slotItems("radial", ctx({ selection: "object" })).map((i) => i.id), ["radial:object"]);
+  assert.equal(slotItems("drawer", ctx({ caps: [] })).some((i) => i.id === "drawer:recipes"), false);
+  assert.equal(slotItems("drawer", ctx()).some((i) => i.id === "drawer:recipes"), true);
+  assert.equal(slotItems("rail", ctx()).some((i) => i.id === "rail:lighting"), false);
+  const ro = dockLayout(ctx({ readOnly: true })).shown.map((i) => i.label);
+  assert.deepEqual(ro, ["Units", "More"]);
+});
+test("M1-1a paged radial: at most 6 wedges per ring and 2 pages, a next/back page wedge when paging, and Unit What do they do? stays on page 1", () => {
+  const unit = ["Move", "Edit", "Ability", "What do they do?", "Test", "Delete"].map((label) => ({ id: label, label }));
+  const one = radialPages(unit, "What do they do?");
+  assert.equal(one.length, 1);
+  assert.deepEqual(one[0]?.map((w) => w.label), ["What do they do?", "Move", "Edit", "Ability", "Test", "Delete"]);
+  const many = Array.from({ length: 14 }, (_, n) => ({ id: `a${n}`, label: `A${n}` }));
+  const pages = radialPages([...many, { id: "what", label: "What do they do?" }], "what");
+  assert.equal(pages.length, 2);
+  assert.equal(pages.every((p) => p.length <= 6), true);
+  assert.equal(pages[0]?.some((w) => w.id === "what"), true);
+  assert.deepEqual(pages[0]?.at(-1), { id: "page:next", label: "More ▸", page: true });
+  assert.deepEqual(pages[1]?.[0], { id: "page:back", label: "Back ◂", page: true });
+});
+test("M1-1a radial clamp: the ring stays inside 390x844 and 360x800 and clear of the bottom dock", () => {
+  const radius = 3 * 58 / 2 + 29, dock = 84;
+  for (const view of [{ w: 390, h: 844 }, { w: 360, h: 800 }]) {
+    for (const at of [{ x: 0, y: 0 }, { x: view.w, y: view.h }, { x: 5, y: view.h - 10 }, { x: 200, y: 400 }]) {
+      const c = clampRing(at, view, radius, dock);
+      assert.equal(c.x - radius >= 0 && c.x + radius <= view.w, true, `${view.w} x`);
+      assert.equal(c.y - radius >= 0 && c.y + radius <= view.h - dock, true, `${view.h} y`);
+    }
+    assert.deepEqual(clampRing({ x: 200, y: 400 }, view, radius, dock), { x: 200, y: 400 });
+  }
+});
+test("M1-1a shared drawer host: sources are declared once and filtered by search text and chip", () => {
+  const sources = [{ id: "props", items: [{ id: "oak", label: "Oak tree", tags: ["Fantasy"] }, { id: "sign", label: "Neon sign", tags: ["Neon", "Store"] }] }, { id: "mine", items: [{ id: "crate", label: "Moss crate", tags: ["Mine"] }] }];
+  assert.deepEqual(drawerList(sources, "", "All").map((i) => i.id), ["oak", "sign", "crate"]);
+  assert.deepEqual(drawerList(sources, "", "Neon").map((i) => i.id), ["sign"]);
+  assert.deepEqual(drawerList(sources, "crate", "All").map((i) => i.id), ["crate"]);
+  assert.deepEqual(drawerList(sources, "OAK", "Mine").map((i) => i.id), []);
+});
+test("M1-1a Studio Sheet: Back to Stage gives back the stage selection, open sheet, tool and Undo stack", async () => {
+  const files = demo(), host: Host = { files, rev: 1, readOnly: false, banner: null, dirty: false };
+  bindStage(STAGE, "m11a");
+  await stageClick("s:cell:1,1", STAGE, host, { store: (await import("../../tools/maker/store.ts")).memoryStore(), id: "m11a", now: "2026-12-20T00:00:00.000Z" });
+  const before = { ...stageSess(), stack: stageSess().stack };
+  studioOpen(STAGE, stageSess());
+  studioOpen("other", stageSess());
+  assert.equal(studioHeld(), STAGE);
+  const sess = stageSess();
+  sess.sel = null;
+  sess.sheet = null;
+  sess.tool = "paint";
+  sess.stack = [];
+  assert.equal(studioBack(STAGE, stageSess()), true);
+  const after = stageSess();
+  assert.deepEqual([after.sel, after.sheet, after.tool, after.stack], [before.sel, before.sheet, before.tool, before.stack]);
+  assert.equal(studioHeld(), null);
+  studioOpen(STAGE, stageSess());
+  assert.equal(studioBack("another-stage", stageSess()), false);
+  const shell = studioShell("effect", "e:close", "Spark", "<p>body</p>");
+  assert.equal(shell.includes("← Back to Stage") && shell.includes(`data-act="e:close"`) && shell.includes(`data-studio="effect"`), true);
+});
+test("M1-1a Stage Switcher: the top-bar stage title opens the switcher in 1 tap, and the Map sheet has a Stages shortcut that closes itself and opens the switcher", async () => {
+  const files = demo(), host: Host = { files, rev: 1, readOnly: false, banner: null, dirty: false };
+  bindStage(STAGE, "m11a-sw");
+  const top = stageScreen(STAGE, host).split("</header>")[0] ?? "";
+  assert.match(top, /<button type="button" class="switch" data-act="m:switch">/);
+  const mapId = /maps\/(map_[0-9A-Z]+)\.json/.exec(Object.keys(files).find((p) => p.startsWith("maps/")) ?? "")?.[1] ?? "";
+  const io = { store: (await import("../../tools/maker/store.ts")).memoryStore(), id: "m11a-sw", now: "2026-12-20T00:00:00.000Z", bytes: () => new Uint8Array(16), empty: {} };
+  await roomClick(`r:menu:map:${mapId}`, { files, rev: 1, readOnly: false, dirty: false }, io);
+  const sheet = roomSheet(files);
+  assert.match(sheet, /data-act="r:stages"/);
+  assert.match(sheet, /data-act="r:resize"/);
+  const hit = await roomClick("r:stages", { files, rev: 1, readOnly: false, dirty: false }, io);
+  assert.deepEqual(hit.then, ["m:switch"]);
+  assert.equal(roomSheet(files), "");
+  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
+  assert.equal(home.includes("if (hit.then !== undefined) {"), true);
+});
+test("M1-1a parsed-project cache: the same files object is parsed once, and a write (a new files object) re-parses", () => {
+  const files = demo();
+  const a = cachedProject(files), b = cachedProject(files);
+  assert.equal(a, b);
+  assert.deepEqual(a, parseProject(files));
+  const written = { ...files, "notes/x.txt": "changed" };
+  const c = cachedProject(written);
+  assert.notEqual(c, a);
+  assert.deepEqual(c, parseProject(written));
+  assert.equal(cachedProject(files) === c, false);
+});
+test("M1-1a responsiveness CSS: touch-action manipulation on html, body and button, pressed feedback, and the full-screen Studio Sheet shell", () => {
+  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
+  assert.match(css, /html, body, button \{ touch-action: manipulation; \}/);
+  assert.match(css, /button:active:not\(:disabled\)/);
+  assert.match(css, /\.sheet\.studio \{[^}]*height: 100dvh/);
+  assert.match(css, /\.studio-back \{ min-height: 44px; min-width: 44px;/);
+});
+test("M1-1a r2 identical repaint: mount skips rewriting #app when the HTML string is the one it wrote last, even when the browser serializes self-closing <path/> back as <path></path>; a write to #app outside mount forces the next mount to write again", () => {
+  forgetMount();
+  const app = new ChromeRoot();
+  const html = `<header class="topbar"><button type="button"><svg class="ico"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><h1>Stage</h1></header><div class="body"><i data-n="1"></i></div>`;
+  assert.equal(mountHtml(app, html), true);
+  assert.equal(app.writes, 1);
+  assert.notEqual(app.innerHTML, html);
+  assert.equal(app.innerHTML.includes("</path>"), true);
+  const node = app.node;
+  assert.equal(mountHtml(app, html), false);
+  assert.equal(app.writes, 1);
+  assert.equal(app.node, node);
+  assert.equal(mountHtml(app, html.replace(`data-n="1"`, `data-n="2"`)), true);
+  assert.equal(app.writes, 2);
+  assert.notEqual(app.node, node);
+  forgetMount();
+  const after = app.node;
+  assert.equal(mountHtml(app, html.replace(`data-n="1"`, `data-n="2"`)), true);
+  assert.equal(app.writes, 3);
+  assert.notEqual(app.node, after);
+  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
+  assert.equal(home.includes("  mountHtml(root, html);\n"), true);
+  assert.match(home, /if \(state\.screen === "missing"\) \{\n    forgetMount\(\);\n  \}\n  if \(state\.screen === "missing"\) \{ root\.innerHTML = /);
+  assert.equal((home.match(/root\.innerHTML = /g) ?? []).length, 1);
+  assert.equal(/replaceChildren|root\.replaceWith|root\.append/.test(home), false);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 645b747..b04e5d1 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -115,3 +115,10 @@ i.sw { image-rendering: pixelated; }
 .chip-row > .sub { grid-column: 1 / -1; }
 .chip-row .pick { padding: 0 4px; gap: 4px; min-width: 0; font-size: 0.8rem; }
 .chip-row .sw { width: 20px; height: 20px; }
+/* M1-1a stability-first responsiveness: no double-tap zoom delay on controls, and pressed feedback. */
+html, body, button { touch-action: manipulation; }
+button:active:not(:disabled) { filter: brightness(0.94); }
+/* M1-1a Studio Sheet shell: full-screen 390x844 sheet in the calm r62 look, with a 44 px Back to Stage target. */
+.studio-scrim { padding: 0; align-items: stretch; }
+.sheet.studio { width: 100%; max-width: none; height: 100dvh; max-height: 100dvh; border-radius: 0; display: flex; flex-direction: column; overflow: auto; }
+.studio-back { min-height: 44px; min-width: 44px; white-space: nowrap; }
diff --git a/tools/maker/effects.ts b/tools/maker/effects.ts
index 1b74faf..4be07fe 100644
--- a/tools/maker/effects.ts
+++ b/tools/maker/effects.ts
@@ -52,7 +52,7 @@ export function effectsSheet(files: DocText, readOnly: boolean): string {
   const answers = doc !== null && isObj(doc["answers"]) ? doc["answers"] : {}, knobs = panelOf(BUNDLED, { effect: FX_KNOBS }, "effect", answers).sections.flatMap((section) => [...section.knobs]);
   const uses = useRows(bag, openId), used = uses.filter((u) => u.on).map((u) => `<div class="card"><span class="grow"><span class="name">${esc(u.unit)}</span><span class="sub">${esc(u.ability)}</span></span></div>`).join(""), offer = uses.filter((u) => !u.on).map((u) => `<button type="button" class="pick" data-act="e:use:${esc(u.setupId)}">${esc(`${u.unit} · ${u.ability}`)}</button>`).join("");
   const body = knobs.map((knob) => `${knob.id === "tint_ramp" ? `<div class="chip-row">${knobWidget(tintSpec(knob), knob.value)}</div>` : knobWidget(specOf(knob), knob.value)}<button type="button" class="btn ghost" data-act="e:reset:${esc(knob.id)}">Reset to default</button>`).join("");
-  return `<div class="scrim" data-sheet="effect"><div class="sheet" role="dialog"><header class="topbar"><button type="button" class="btn ghost" data-act="e:close">Back</button><h1>${esc(name)}</h1></header>${previewBox(effectValues(doc))}<input class="name-field" data-fxname value="${esc(name)}" aria-label="Effect name">${body}<p class="eyebrow">Used by · ${uses.filter((u) => u.on).length}</p>${used}${offer === "" ? "" : `<p class="eyebrow">Use it on…</p>${offer}`}<button type="button" class="btn ghost" data-act="e:dup">Duplicate</button><button type="button" class="btn primary" data-act="test">${icon("play")}Test</button></div></div>`;
+  return `<div class="scrim studio-scrim" data-sheet="effect"><div class="sheet studio" data-studio="effect" role="dialog"><header class="topbar"><button type="button" class="btn ghost studio-back" data-act="e:close">← Back to Stage</button><h1>${esc(name)}</h1></header>${previewBox(effectValues(doc))}<input class="name-field" data-fxname value="${esc(name)}" aria-label="Effect name">${body}<p class="eyebrow">Used by · ${uses.filter((u) => u.on).length}</p>${used}${offer === "" ? "" : `<p class="eyebrow">Use it on…</p>${offer}`}<button type="button" class="btn ghost" data-act="e:dup">Duplicate</button><button type="button" class="btn primary" data-act="test">${icon("play")}Test</button></div></div>`;
 }
 function applyBag(stored: DocText, before: Record<string, Obj>, after: Record<string, Obj>): DocText {
   const next: Record<string, string> = {};
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 63e5836..01d67b1 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -17,7 +17,8 @@ import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } fro
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
 import { mountPreview, stopPreview } from "./fx-preview.ts";
 import { browserDriver } from "./fx-strip.ts";
-import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen } from "./stage.ts";
+import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess } from "./stage.ts";
+import { forgetMount, mountHtml, studioBack, studioOpen } from "./studio.ts";
 import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
 import { loadPictures } from "./map-pictures.ts";
 import { backScreen, launchTest, openSaved, type AimAt, type Next, type PlayReady } from "./test-launch.ts";
@@ -47,17 +48,32 @@ function sheet(): string {
   if (state.screen !== "name" && state.screen !== "rename") return "";
   return `<div class="scrim"><div class="sheet" role="dialog"><h2>${state.screen === "rename" ? "Rename" : "Name it"}</h2><input class="name-field" data-name value="${esc(state.name)}" aria-label="Game name"><p class="hint">${esc(state.banner ?? "1-40 characters")}</p><button type="button" class="btn primary" data-act="${state.screen === "rename" ? "dore" : "create"}">${state.screen === "rename" ? `${icon("save")}Save name` : "Create"}</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`;
 }
+let painted = "";
+/** M1-1a persistent shell: keep each screen's .body scroll across repaints, and leave the DOM alone when the paint is identical. */
+function mount(root: HTMLElement, key: string, html: string): void {
+  const body = root.querySelector(":scope > .body"), same = painted === key, top = same && body instanceof HTMLElement ? body.scrollTop : 0, left = same && body instanceof HTMLElement ? body.scrollLeft : 0;
+  painted = key;
+  mountHtml(root, html);
+  const next = root.querySelector(":scope > .body");
+  if (next instanceof HTMLElement && same) {
+    next.scrollTop = top;
+    next.scrollLeft = left;
+  }
+}
 function paint(): void {
   stopPreview();
   const root = app(), banner = state.banner === null ? "" : `<p class="banner bad" role="alert">${esc(state.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`, toast = state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
-  if (state.screen === "fatal") { root.innerHTML = `<div class="body"><p class="banner bad" role="alert">${esc(OPFS)}</p></div>`; return; }
+  if (state.screen === "fatal") { mount(root, state.screen, `<div class="body"><p class="banner bad" role="alert">${esc(OPFS)}</p></div>`); return; }
+  if (state.screen === "missing") {
+    forgetMount();
+  }
   if (state.screen === "missing") { root.innerHTML = `<header class="topbar"><h1>Can't open</h1></header><div class="body"><p class="banner bad" role="alert">${esc(state.banner ?? "Can't open this project")}</p><button type="button" class="btn primary" data-act="back">Back to maker</button></div>`; return; }
-  if (state.screen === "load") { root.innerHTML = `<header class="topbar"><h1>My games</h1></header><div class="body">${banner}<p>Loading your games…</p></div>`; return; }
+  if (state.screen === "load") { mount(root, state.screen, `<header class="topbar"><h1>My games</h1></header><div class="body">${banner}<p>Loading your games…</p></div>`); return; }
   if (state.screen === "stage" && state.current !== null && state.stageId !== null) {
-    const edit = unitEditing() ? `<div class="scrim"><div class="sheet">${unitPage(state.files, state.readOnly, state.banner)}</div></div>` : "";
+    const edit = unitEditing() ? `<div class="scrim studio-scrim"><div class="sheet studio" data-studio="unit">${unitPage(state.files, state.readOnly, state.banner)}</div></div>` : "";
     const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + buildSheet(built);
     const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
-    root.innerHTML = stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast;
+    mount(root, state.screen, stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast);
     mountPreview(root, browserDriver);
     return;
   }
@@ -65,7 +81,7 @@ function paint(): void {
   const empty = state.screen === "home" && state.rows.length === 0 ? `<p class="hint">Your games live on this device.</p>` : "", link = state.screen === "home" && state.trash.length > 0 ? `<button type="button" class="btn ghost" data-act="trash">Trash</button>` : "";
   const bar = state.screen === "trash" ? `<header class="topbar"><button type="button" class="btn ghost" data-act="back">${icon("back")}Back</button><h1>Trash</h1></header>` : `<header class="topbar"><h1>My games</h1></header>`;
   const top = state.screen === "trash" || state.rows.length === 0 ? "" : `${heroCard(hero)}<p class="eyebrow">All games</p>`;
-  root.innerHTML = `${bar}<div class="body">${banner}${top}${empty}${list}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${link}</div>${sheet()}${toast}`;
+  mount(root, state.screen, `${bar}<div class="body">${banner}${top}${empty}${list}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${link}</div>${sheet()}${toast}`);
 }
 function menuSheet(stageId: string): string {
   const shown = menuView();
@@ -225,16 +241,28 @@ async function run(act: string): Promise<void> {
     paint(); return;
   }
   if ((((act.startsWith("e:") || (fxOpen() && act.startsWith("k:"))) && state.screen === "stage") || (act === "undo" && state.undo === "effect")) && store !== null && state.current !== null) {
+    if (state.stageId !== null && (act.startsWith("e:open:") || act === "e:new")) {
+      studioOpen(state.stageId, stageSess());
+    }
     const hit = await effectsAct(act === "undo" ? "e:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
+    if (state.stageId !== null && (act === "e:close" || !fxOpen())) {
+      studioBack(state.stageId, stageSess());
+    }
     state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
     if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "effect"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
     paint(); return;
   }
   if ((act.startsWith("g:") || act.startsWith("u:") || act.startsWith("a:") || act.startsWith("k:") || act.startsWith("t:") || unitUndo) && state.screen === "stage" && store !== null && state.current !== null && templates !== null) {
     const hadBanner = state.banner !== null;
+    if (state.stageId !== null && act.startsWith("u:open:")) {
+      studioOpen(state.stageId, stageSess());
+    }
     const hit = await unitClick(unitUndo ? "u:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
     state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
     if ("toast" in hit) { window.clearTimeout(timer); state.toast = hit.toast ?? null; state.undo = state.toast === null ? null : "unit"; if (state.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
+    if (state.stageId !== null && !unitEditing()) {
+      studioBack(state.stageId, stageSess());
+    }
     if (hit.play !== undefined) return beginTest({ unitId: hit.play.unitId, stageId: hit.play.stageId, ...(hit.play.abilityId === undefined ? {} : { abilityId: hit.play.abilityId }), ...(hit.play.aim === undefined ? {} : { aim: hit.play.aim }) });
     if (act.startsWith("u:stat:") && hit.banner === null && !hadBanner && typeof hit.shown === "string") {
       const key = act.split(":")[2] ?? "", span = /^[A-Za-z0-9_-]+$/.test(key) ? document.querySelector(`[data-val="${key}"]`) : null;
@@ -247,6 +275,10 @@ async function run(act: string): Promise<void> {
   }
   if ((act.startsWith("r:") || (act === "undo" && state.undo === "room")) && state.screen === "stage" && store !== null && state.current !== null && templates !== null) {
     const hit = await roomClick(act === "undo" ? "r:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes, empty: templates.empty });
+    if (hit.then !== undefined) {
+      for (const next of hit.then) await run(next);
+      return;
+    }
     state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
     if ("toast" in hit) { window.clearTimeout(timer); state.toast = hit.toast ?? null; state.undo = state.toast === null ? null : "room"; if (state.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
     const gone = !stageRows(state.files).some((row) => row.id === state.stageId);
@@ -295,7 +327,14 @@ async function run(act: string): Promise<void> {
       for (const next of out.then) await run(next);
       return;
     }
-    if (out.unitId !== undefined && !out.test) { openUnit(out.unitId); paint(); return; }
+    if (out.unitId !== undefined && !out.test) {
+      if (state.stageId !== null) {
+        studioOpen(state.stageId, stageSess());
+      }
+      openUnit(out.unitId);
+      paint();
+      return;
+    }
     if (out.test) return beginTest(out.unitId === undefined ? undefined : { unitId: out.unitId, ...(out.stageId === undefined ? {} : { stageId: out.stageId }) });
     if (out.leave) return leaveGame();
     paint();
diff --git a/tools/maker/project-files.ts b/tools/maker/project-files.ts
index 0766961..a58f1f5 100644
--- a/tools/maker/project-files.ts
+++ b/tools/maker/project-files.ts
@@ -10,3 +10,15 @@ export function parseProject(files: Readonly<Record<string, string>>): { readonl
   }
   return { ok: true, files: out };
 }
+
+type Parsed = ReturnType<typeof parseProject>;
+let heldFiles: Readonly<Record<string, string>> | null = null, heldParsed: Parsed | null = null;
+/** M1-1a parsed-project cache: a repaint reuses the parse while the files object is the same one. Every write hands the maker a new files object, which re-parses. Callers must not mutate a files object in place. */
+export function cachedProject(files: Readonly<Record<string, string>>): Parsed {
+  if (heldParsed !== null && heldFiles === files) {
+    return heldParsed;
+  }
+  heldFiles = files;
+  heldParsed = parseProject(files);
+  return heldParsed;
+}
diff --git a/tools/maker/registry.ts b/tools/maker/registry.ts
new file mode 100644
index 0000000..6bc74e0
--- /dev/null
+++ b/tools/maker/registry.ts
@@ -0,0 +1,68 @@
+/** M1-1a static shell registry: six fixed slots, hard chrome caps, capability gating. Data plus pure functions only; no runtime plugin loading. */
+export type Slot = "dock" | "rail" | "drawer" | "pill" | "radial" | "sheet";
+export const SLOTS: readonly Slot[] = ["dock", "rail", "drawer", "pill", "radial", "sheet"];
+export const DOCK_MAX = 6, PILL_MAX = 4, RADIAL_WEDGES = 6, RADIAL_PAGES = 2, TOUCH_MIN = 44;
+export type SelKind = "none" | "unit" | "object" | "tile";
+export type ShellCtx = { readonly readOnly: boolean; readonly caps: readonly string[]; readonly selection: SelKind };
+export type Item = { readonly id: string; readonly slot: Slot; readonly label: string; readonly needs: readonly string[]; readonly when: (ctx: ShellCtx) => boolean };
+const always = (): boolean => true;
+const editable = (ctx: ShellCtx): boolean => !ctx.readOnly;
+const on = (kind: SelKind) => (ctx: ShellCtx): boolean => ctx.selection === kind;
+const row = (id: string, slot: Slot, label: string, needs: readonly string[] = [], when: (ctx: ShellCtx) => boolean = always): Item => ({ id, slot, label, needs, when });
+/** Every Maker control has exactly one home. Rows for later slices (Walls, Move, lenses, radial wedges) are declared here and shown by the slice that mounts them. */
+export const REGISTRY: readonly Item[] = [
+  row("dock:paint", "dock", "Paint", [], editable), row("dock:walls", "dock", "Walls", [], editable), row("dock:objects", "dock", "Objects", [], editable),
+  row("dock:units", "dock", "Units"), row("dock:move", "dock", "Move", [], editable), row("dock:more", "dock", "More"),
+  row("rail:colours", "rail", "Colours / Materials"), row("rail:lighting", "rail", "Lighting / Night", ["lighting"]), row("rail:camera", "rail", "Camera"), row("rail:rules", "rail", "Stage Rules"),
+  row("drawer:terrain", "drawer", "Terrain"), row("drawer:props", "drawer", "Props"), row("drawer:recipes", "drawer", "Recipes", ["recipes"]), row("drawer:units", "drawer", "Units"), row("drawer:links", "drawer", "Links"),
+  row("pill:undo", "pill", "Undo", [], editable), row("pill:map", "pill", "Map"), row("pill:play", "pill", "Play"), row("pill:more", "pill", "More"),
+  row("radial:unit", "radial", "Unit actions", [], on("unit")), row("radial:object", "radial", "Object actions", [], on("object")), row("radial:tile", "radial", "Tile actions", [], on("tile")),
+  row("sheet:effects", "sheet", "Effect Studio"), row("sheet:unit", "sheet", "Unit Studio"), row("sheet:stages", "sheet", "Stages & maps"),
+];
+/** A row shows only when its when(ctx) holds and ctx grants every capability it needs. */
+export function shown(item: Item, ctx: ShellCtx): boolean {
+  return item.when(ctx) && item.needs.every((cap) => ctx.caps.includes(cap));
+}
+export function slotItems(slot: Slot, ctx: ShellCtx, items: readonly Item[] = REGISTRY): readonly Item[] {
+  return items.filter((item) => item.slot === slot && shown(item, ctx));
+}
+export type Capped = { readonly shown: readonly Item[]; readonly overflow: readonly Item[] };
+/** Bottom dock: at most 6 slots; anything past the cap is reported, never silently drawn. */
+export function dockLayout(ctx: ShellCtx, items: readonly Item[] = REGISTRY): Capped {
+  const all = slotItems("dock", ctx, items);
+  return { shown: all.slice(0, DOCK_MAX), overflow: all.slice(DOCK_MAX) };
+}
+/** Top-right pills: at most 4 pills, the rest behind one overflow (...). */
+export function pillLayout(ctx: ShellCtx, items: readonly Item[] = REGISTRY): Capped & { readonly more: boolean } {
+  const all = slotItems("pill", ctx, items);
+  return { shown: all.slice(0, PILL_MAX), overflow: all.slice(PILL_MAX), more: all.length > PILL_MAX };
+}
+export type Wedge = { readonly id: string; readonly label: string; readonly page: boolean };
+const PAGE_ROOM = RADIAL_WEDGES - 1;
+/** Paged radial: <= 6 wedges per ring, max 2 pages. With more than 6 actions a ring spends one wedge on ▸ next / ◂ back. `first` (Unit "What do they do?") is kept on page 1. */
+export function radialPages(actions: readonly { readonly id: string; readonly label: string }[], first: string | null = null): readonly (readonly Wedge[])[] {
+  const pin = actions.find((a) => a.id === first), rest = actions.filter((a) => a.id !== first);
+  const list = pin === undefined ? [...actions] : [pin, ...rest];
+  const wedge = (a: { readonly id: string; readonly label: string }): Wedge => ({ id: a.id, label: a.label, page: false });
+  if (list.length <= RADIAL_WEDGES) {
+    return [list.map(wedge)];
+  }
+  const kept = list.slice(0, PAGE_ROOM * RADIAL_PAGES);
+  const one: Wedge[] = [...kept.slice(0, PAGE_ROOM).map(wedge), { id: "page:next", label: "More ▸", page: true }];
+  const two: Wedge[] = [{ id: "page:back", label: "Back ◂", page: true }, ...kept.slice(PAGE_ROOM).map(wedge)];
+  return [one, two];
+}
+export type Ring = { readonly x: number; readonly y: number };
+/** Clamp the radial centre so the whole ring stays inside the viewport and above the bottom dock. */
+export function clampRing(at: Ring, view: { readonly w: number; readonly h: number }, radius: number, dockH: number): Ring {
+  const fit = (v: number, lo: number, hi: number): number => (hi < lo ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));
+  return { x: fit(at.x, radius, view.w - radius), y: fit(at.y, radius, view.h - dockH - radius) };
+}
+export type DrawerItem = { readonly id: string; readonly label: string; readonly tags: readonly string[] };
+export type DrawerSource = { readonly id: string; readonly items: readonly DrawerItem[] };
+export const DRAWER_CHIPS: readonly string[] = ["All", "Fantasy", "Neon", "Store", "Mine"];
+/** One shared searchable drawer host: sources are declared once and every drawer reads the same filtered list. */
+export function drawerList(sources: readonly DrawerSource[], query: string, chip: string): readonly DrawerItem[] {
+  const q = query.trim().toLowerCase();
+  return sources.flatMap((s) => s.items).filter((item) => (chip === "All" || item.tags.includes(chip)) && (q === "" || item.label.toLowerCase().includes(q)));
+}
diff --git a/tools/maker/rooms.ts b/tools/maker/rooms.ts
index 9a08830..f42cd21 100644
--- a/tools/maker/rooms.ts
+++ b/tools/maker/rooms.ts
@@ -9,7 +9,7 @@ import { icon, thumb } from "./icons.ts";
 type Obj = Record<string, unknown>;
 type Snap = { readonly files: DocText; readonly hidden: readonly string[] };
 type Sess = { project: string; mode: "add" | "menu" | "rename" | "resize" | "ask" | "note" | null; which: "stage" | "map"; target: string; cols: number; rows: number; name: string; lines: string[]; hidden: string[]; stack: Snap[] };
-export type RoomHit = { readonly files: DocText; readonly rev: number; readonly banner: string | null; readonly dirty: boolean; readonly stageId: string | null; readonly toast?: string | null };
+export type RoomHit = { readonly files: DocText; readonly rev: number; readonly banner: string | null; readonly dirty: boolean; readonly stageId: string | null; readonly toast?: string | null; readonly then?: readonly string[] };
 export type RoomIo = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes: () => Uint8Array; readonly empty: DocText };
 type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly dirty: boolean };
 const amp = String.fromCharCode(38);
@@ -73,7 +73,7 @@ export function roomSheet(files: DocText): string {
     const uses = maps.map(({ doc }) => `<button type="button" class="btn ghost" data-act="r:use:${esc(String(doc["id"]))}">Use map: ${esc(typeof doc["name"] === "string" ? doc["name"] : "Map")}</button>`).join("");
     return `<div class="scrim"><div class="sheet" role="dialog"><h2>Add stage</h2><button type="button" class="btn ghost" data-act="r:new">New map</button>${uses}${close}</div></div>`;
   }
-  if (sess.mode === "menu") return `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(sess.name || "Edit")}</h2><button type="button" class="btn ghost" data-act="r:rename">${icon("edit")}Rename</button>${sess.which === "stage" ? `<button type="button" class="btn ghost" data-act="r:start">Game starts here</button>` : `<button type="button" class="btn ghost" data-act="r:resize">${icon("resize")}Resize</button>`}<button type="button" class="btn danger" data-act="r:delete">Delete</button>${close}</div></div>`;
+  if (sess.mode === "menu") return `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(sess.name || "Edit")}</h2><button type="button" class="btn ghost" data-act="r:rename">${icon("edit")}Rename</button>${sess.which === "stage" ? `<button type="button" class="btn ghost" data-act="r:start">Game starts here</button>` : `<button type="button" class="btn ghost" data-act="r:resize">${icon("resize")}Resize</button><button type="button" class="btn ghost" data-act="r:stages">${icon("stages")}Stages</button>`}<button type="button" class="btn danger" data-act="r:delete">Delete</button>${close}</div></div>`;
   if (sess.mode === "rename") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Rename</h2><input class="name-field" data-room value="${esc(sess.name)}" aria-label="Name"><button type="button" class="btn primary" data-act="r:save-name">${icon("save")}Save</button>${close}</div></div>`;
   if (sess.mode === "ask") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Resize</h2>${sess.lines.map((line) => `<p>${esc(line)}</p>`).join("")}<button type="button" class="btn danger" data-act="r:anyway">Resize anyway</button><button type="button" class="btn ghost" data-act="r:close">Cancel</button></div></div>`;
   const big = sess.cols > 256 || sess.rows > 256 ? `<p>Big maps may stutter on phones</p>` : "";
@@ -94,6 +94,11 @@ async function undo(io: RoomIo, host: Host): Promise<RoomHit> {
 }
 export async function roomClick(act: string, host: Host, io: RoomIo): Promise<RoomHit> {
   if (act === "r:close") { sess.mode = null; sess.lines = []; return kept(host, null); }
+  if (act === "r:stages") {
+    sess.mode = null;
+    sess.lines = [];
+    return { ...kept(host, null), then: ["m:switch"] };
+  }
   if (act === "r:undo") return undo(io, host);
   if (host.readOnly) return kept(host, "Made with a newer TileEngine. Open only.");
   if (act === "r:add") { sess.mode = "add"; sess.lines = []; return kept(host, null); }
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 1d7edbb..c4e1d70 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -9,7 +9,8 @@ import { closedType, sheetRows, typeLabel, type SheetRow } from "../../src/edito
 import { fillTalk, talkKnobs, talkLimit } from "../../src/editor/stage/talk.ts";
 import { canUndo, pop, push } from "../../src/editor/stage/undo.ts";
 import type { ProjectFiles } from "../../src/project/load/types.ts";
-import { parseProject } from "./project-files.ts";
+import { cachedProject, parseProject } from "./project-files.ts";
+import type { StageSnap } from "./studio.ts";
 import { rulesOpen, rulesSheet } from "./rules-panel.ts";
 import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
@@ -40,6 +41,8 @@ const blank = (id: string, project: string): Sess => ({ id, project, draft: null
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
 export function bindStage(id: string, project: string): void { if (sess.id !== id || sess.project !== project) sess = blank(id, project); }
 export const dropUndo = (): void => { sess.stack = []; };
+/** M1-1a: the shell-owned stage session, for the Studio Sheet snapshot (selection, sheet, tool, Undo stack). */
+export const stageSess = (): StageSnap => sess;
 export function rememberTalk(doc: unknown): void { if (isObj(doc)) skeleton = doc; }
 export function stageLine(value: string, max: number): string { const next = Number.isInteger(max) && max >= 0 ? [...value].slice(0, max).join("") : value; sess.line = next; return next; }
 function same(a: Cell, b: Cell): boolean { return a.c === b.c && a.r === b.r; }
@@ -98,7 +101,7 @@ export async function stageCommit(io: Io, files: DocText, rev: number): Promise<
   return sess.draft === null ? { ok: true, files, rev, dirty: false } : writeMap(io, files, rev, sess.draft);
 }
 function bundle(files: DocText, stageId: string): { readonly parsed: ProjectFiles; readonly stage: Obj; readonly map: Obj; readonly slice: Obj } | { readonly error: string } {
-  const parsed = parseProject(files); if (!parsed.ok) return { error: parsed.message };
+  const parsed = cachedProject(files); if (!parsed.ok) return { error: parsed.message };
   const stage = docAt(parsed.files, "stages", stageId); if (stage === null) return { error: "Can't open this stage" };
   const ref = stage.doc["mapRef"]; if (typeof ref !== "string") return { error: "Can't open this stage" };
   const map = docAt(parsed.files, "maps", ref); if (map === null) return { error: "Can't open this map" };
@@ -237,7 +240,7 @@ function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], se
   return `${html}</div>`;
 }
 export function stageRows(files: DocText): { readonly id: string; readonly name: string }[] {
-  const parsed = parseProject(files); if (!parsed.ok) return [];
+  const parsed = cachedProject(files); if (!parsed.ok) return [];
   const root = parsed.files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
   return list(project["stages"]).flatMap((id) => { if (typeof id !== "string") return []; const stage = docAt(parsed.files, "stages", id); return stage === null ? [] : [{ id, name: typeof stage.doc["name"] === "string" ? stage.doc["name"] : id }]; });
 }
diff --git a/tools/maker/studio.ts b/tools/maker/studio.ts
new file mode 100644
index 0000000..ce4a129
--- /dev/null
+++ b/tools/maker/studio.ts
@@ -0,0 +1,47 @@
+const amp = String.fromCharCode(38);
+const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
+const esc = (t: string): string => [...t].map((ch) => {
+  const hit = ENT[ch];
+  return hit === undefined ? ch : hit;
+}).join("");
+/** Shell-owned stage state a full-screen Studio Sheet must give back unchanged: selection, open sheet, tool and the Undo stack. Camera (x, y, zoom) joins this snapshot in M1-1b. */
+export type StageSnap = { sel: unknown; sheet: unknown; tool: unknown; stack: readonly unknown[] };
+let held: { readonly stage: string; readonly snap: StageSnap } | null = null;
+/** Opening a Studio Sheet: remember the stage and its shell-owned state once (a sheet opened from inside a sheet keeps the first snapshot). */
+export function studioOpen(stage: string, sess: StageSnap): void {
+  if (held === null) {
+    held = { stage, snap: { sel: sess.sel, sheet: sess.sheet, tool: sess.tool, stack: sess.stack } };
+  }
+}
+/** "← Back to Stage": put the remembered selection, sheet, tool and Undo stack back when the same stage is still open. */
+export function studioBack(stage: string, sess: StageSnap): boolean {
+  const got = held;
+  held = null;
+  if (got === null || got.stage !== stage) {
+    return false;
+  }
+  sess.sel = got.snap.sel;
+  sess.sheet = got.snap.sheet;
+  sess.tool = got.snap.tool;
+  sess.stack = got.snap.stack;
+  return true;
+}
+export const studioHeld = (): string | null => (held === null ? null : held.stage);
+/** Shared full-screen 390x844 Studio Sheet shell: a calm r62 header with "← Back to Stage" over the sheet body. */
+export function studioShell(kind: string, backAct: string, title: string, body: string): string {
+  const back = `<button type="button" class="btn ghost studio-back" data-act="${esc(backAct)}">← Back to Stage</button>`;
+  return `<section class="studio" data-studio="${esc(kind)}" role="dialog" aria-modal="true"><header class="topbar studio-head">${back}<h1>${esc(title)}</h1></header><div class="studio-body">${body}</div></section>`;
+}
+/** M1-1a r2: the last HTML string mount() wrote into #app, or null when something else wrote #app since. Compared with the new string, never with the browser's serialization of root.innerHTML (Chrome writes `<path/>` back as `<path></path>`). */
+let lastHtml: string | null = null;
+/** Writes html into root unless it is the same string mount() wrote last time. Returns true when it wrote. */
+export function mountHtml(root: { innerHTML: string }, html: string): boolean {
+  if (lastHtml === html) return false;
+  root.innerHTML = html;
+  lastHtml = html;
+  return true;
+}
+/** Call after any write to #app that does not go through mountHtml (the "Can't open" screen), so the next mountHtml writes again. */
+export function forgetMount(): void {
+  lastHtml = null;
+}
diff --git a/tools/maker/units.ts b/tools/maker/units.ts
index d26064d..e3c97e8 100644
--- a/tools/maker/units.ts
+++ b/tools/maker/units.ts
@@ -113,7 +113,7 @@ export function unitPage(files: DocText, readOnly: boolean, banner: string | nul
   const roleSheet = sess.mode !== "role" ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>Start from a role</h2>${roles.map((role) => `<button type="button" class="btn ghost" data-act="u:apply:${esc(role.id)}">${esc(role.label)}</button>`).join("")}<button type="button" class="btn ghost" data-act="u:close">Close</button></div></div>`;
   const note = banner === null ? "" : `<p class="banner bad" role="alert">${esc(banner)}</p>`;
   const rename = readOnly ? "" : `<p class="sub">Name</p><button type="button" class="btn ghost" data-act="u:rename">${icon("edit")}${esc(name)}</button>`;
-  return `<header class="topbar"><button type="button" class="btn ghost" data-act="u:back">${icon("back")}Back</button><h1>${esc(name)}</h1></header><div class="body">${note}${rename}${roleBtn}${stats}${team}${abilities}</div>${sess.mode === "rename" ? sheet() : ""}${roleSheet}`;
+  return `<header class="topbar"><button type="button" class="btn ghost studio-back" data-act="u:back">← Back to Stage</button><h1>${esc(name)}</h1></header><div class="body">${note}${rename}${roleBtn}${stats}${team}${abilities}</div>${sess.mode === "rename" ? sheet() : ""}${roleSheet}`;
 }
 async function undo(io: UnitIo, host: Host): Promise<UnitHit> {
   const snap = sess.stack.pop(); if (snap === undefined) return { ...kept(host), toast: null };
```

## Verification

- `npm run green`: 1454 pass, 0 fail (FLOOR 1454); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations (201 modules, 568 deps); `eslint` 0 warnings; root `tsc` clean; tools `tsc` 0 errors.
- `bash scripts/step-size.sh <base>`: 387 changed lines (+372 -15), under the 400 cap (above the 370 aim, because the r2 fix and its test add lines).
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- b2s smoke on port 19031: 37/37 ok (`SMOKE PASS`), so Maker -> Test still passes.
- `npm test` with `TMPDIR` set to an empty scratch folder leaves 0 entries.
- The EA trial patch applies with `git apply --check` on a clean `4ca6a212` checkout and gives tree `b576ab6e`, and applies cleanly on `767ff915`, where the 11 step files match tree `b576ab6e`.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched.
