# Step M1-1a2: Dirty-cell stage-grid patching and persistent stage DOM (Part 1, Item 1, slice a2)

**Done means:** when `paint()` re-renders the Stage screen and the same stage grid (same stage id, same `cols` and `rows`) is already mounted in `#app`, the maker does not rewrite `#app`'s `innerHTML` and does not tear down the `.grid` container; it patches only the non-grid stage chrome and sheet regions whose authored HTML changed, comparing against the last string written to each region (never the browser's re-serialized `innerHTML`), and replaces only the cell `<button>` nodes whose authored HTML changed, leaving every untouched cell button and its picture nodes the same by DOM reference; `cellsHtml` finds each cell's unit, link, seated object and covering object through cell-keyed maps built once per render instead of per-cell `find` / `placedAt` scans; switching screens (Stage to Home or another screen), switching stages, resizing the map, opening or closing a Studio Sheet, the "Can't open" screen and entering Test fall back to the full `mountHtml` path, and `lastHtml` / `forgetMount()` stay consistent so the M1-1a r2 identical-repaint skip and the "Can't open" / Test return stay airtight; every patched cell and region matches a fresh full render exactly; the action `gate` and the save flushes before Test, Export and stage switch are untouched; with 4 new tests in `tests/tools/m1-1a2-grid-patch.test.ts` (FLOOR `1454` -> `1458`), 398 counted numstat lines (+388 -10) in the EA trial, `npm run green` 1458/0, tools tsc 0, check:diff 0, Checks r1 7/7, b2s 37/37 ok, and all five permanent pins untouched.

## Scope & layer rules

- **Persistent stage grid (`tools/maker/grid-patch.ts`, new; `home.ts`, `studio.ts`):**
  - `pieces(html)` splits an authored HTML string into its top-level pieces (elements and text runs) and keeps each piece's authored source. The Stage screen is `header.topbar`, `div.body.stage` (banner, info and note lines, then `div.grid` with the cell buttons), then the undo float, dock, tool sheet, toolbar, sheets, menus and toast as later siblings.
  - `patchStage(root, stage, html, make)` remembers, per mounted stage, the stage id, the grid's size signature (its opening tag without `class`, plus the cell count) and the authored string of every top-level region, body child and cell. It patches only when the previous Stage paint was remembered, the stage id and size signature match, `#app` still holds `.body` and `.grid`, the region tag lists match, and neither the new HTML nor the remembered paint contains `studio-scrim` (a Studio Sheet). Otherwise it returns false.
  - When it patches: each top-level region and each body child except the grid is replaced only if its authored string changed; the grid element is kept, and if its opening tag changed (grid lines on or off) only its attributes are copied over; each cell button is replaced only if its authored string changed. A changed region or cell is replaced whole, so no stale attribute, class, label or child can survive. Comparison is always between authored strings.
  - `make(html)` builds nodes from an authored piece; `home.ts` uses a `<template>` element, tests use a stand-in tree.
  - `home.ts` `mount(root, key, html, stage)` passes the stage id only for the Stage screen. If `patchStage` handled the paint, `noteHtml(html)` (new in `studio.ts`) records `html` as the string `#app` now shows, so a later identical full mount still skips. Otherwise the normal `mountHtml` runs and `keptStage()` remembers the new stage (or forgets it when the paint is not a plain stage screen). Any other screen calls `dropStage()` before `mountHtml`.
  - Fallbacks: the "Can't open" (`missing`) screen calls `dropStage()` in its own guarded block before the unchanged `forgetMount()` block and the unchanged write line (editing that line would trip Law 12 on its legacy `??`). Entering Test calls `dropStage()`. On return from Test the Stage DOM is still in place: an identical repaint is skipped by `mountHtml` as before, and a changed repaint is patched in place, which keeps the grid and untouched cells. Scroll restore in `mount()` is unchanged.
- **O(1) cell lookups (`tools/maker/stage.ts`):** `cellsHtml` builds `marksBy` (first mark per cell), `linksBy` (first link per cell), `seatsBy` (first object seated on a cell) and `coversBy` (cells covered by any object, for `data-obj`) once, then reads them per cell. Output is identical to the old scans, including "first wins" and `placedAt`'s "last covering object wins" (every covering object is added in order).
- **Stability-first (CEO rule):** the action `gate` ordering and the save flushes before Test, Export and stage switch are not touched. Patching never changes what is shown, only how it reaches the DOM.
- **Layer rules:** the maker only authors data and the engine runs the rules; `src/core/` and `src/sim/` are untouched; depcruise stays at 0.
- **Known limits (fine for this slice):** if the number of top-level regions or body children changes (for example a toast or dock appears or goes), or a text run sits between regions, the paint falls back to a full mount. Sheets opened over the Stage that are not Studio Sheets (cell sheet, View, tool sheets, game menu) are patched as regions, and the grid stays.

## Out of scope / do not touch

- **M1-1b** camera pan / zoom / clamp, wider default, no snap-back, and the Recentre pill (it wraps this persistent grid in a camera viewport).
- **M1-1c** selection model and `MakerCommand` undo.
- **M1-1d** unified object hit-testing and contextual radial on tap.
- Drawing the registry chrome, and any change to Maker menus, acts or workflows.
- Do not touch `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The M1-1a2 builder never publishes `gh-pages`.
- Rule 8 (one statement per line; a braceless `if` only for `continue` / `return`) and Law 12 (no bare literal right of `??`) apply to every line this step adds or changes. The F1 icon test forbids the glyphs in `tools/maker/*.ts`, comments included.
- Size: the EA trial is 398 counted lines, just under the 400 cap and above the ~150-250 target, mostly because the stand-in DOM and the patcher are new. A builder over 400 must trim; 400 is the hard cap.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `2794bbe` |
| `tests/tools/m1-1a-shell.test.ts` | M | `ec22735` |
| `tests/tools/m1-1a2-grid-patch.test.ts` | A | `8503185` |
| `tools/maker/grid-patch.ts` | A | `be4d4ed` |
| `tools/maker/home.ts` | M | `a7d3bbd` |
| `tools/maker/stage.ts` | M | `8d1021a` |
| `tools/maker/studio.ts` | M | `f763eed` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table. The one change in `tests/tools/m1-1a-shell.test.ts` relaxes its source check from `"  mountHtml(root, html);\n"` to `"mountHtml(root, html);\n"`, because `mountHtml(root, html)` now sits inside the fallback branch.

## Tests

`tests/tools/m1-1a2-grid-patch.test.ts` drives a stand-in DOM whose root serializes like Chrome (self-closing `<path/>` comes back as `<path></path>`) and runs the same mount logic as `home.ts`:
1. One changed cell (selection): only that one cell node is replaced, the `.grid` and every other cell stay the same by reference, `#app` is written 0 more times, and an identical repaint keeps every cell node.
2. Parity: after selection, terrain paint, object removal, object move, unit move, unit removal and deselection, each paint is patched with 0 extra `#app` writes and the stand-in DOM equals a fresh parse of the full render.
3. Fallbacks: map resize (`cols` changed), stage switch, leaving to Home, and opening and closing a Studio Sheet each mount in full; a Test return with identical HTML is skipped by `mountHtml`, and the next changed repaint patches with 0 `#app` writes; parity holds.
4. `cellsHtml` no longer uses `placed.find`, `objs.find` or `placedAt(objs`; the gate line and the `saveStage()` flushes are still present; `home.ts` routes the Stage through `patchStage`.

## Base

- Build on main `7a9c4f9e612082aa053b58bd9f0ab4ef071154b0` (FLOOR 1454), on current `origin/main` `20a664d9e2fd97e5e17780714cfd1dbb7566a7cf` (a docs-only child of `7a9c4f9e`, 4 QA docs; the reference diff applies cleanly there with `git apply --check`), or on the M1-1a2 kit commit: CoS's one docs-only push of this kit, made on `20a664d9` or a later docs-only main. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1a2.md` and cut `step/m1-1a2-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `6fac4270`, tree `3b3fae06`; full diff from main `7a9c4f9e`)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 6991c76..2794bbe 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1454
+1458
diff --git a/tests/tools/m1-1a-shell.test.ts b/tests/tools/m1-1a-shell.test.ts
index 5eef3da..ec22735 100644
--- a/tests/tools/m1-1a-shell.test.ts
+++ b/tests/tools/m1-1a-shell.test.ts
@@ -169,7 +169,7 @@ test("M1-1a r2 identical repaint: mount skips rewriting #app when the HTML strin
   assert.equal(app.writes, 3);
   assert.notEqual(app.node, after);
   const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
-  assert.equal(home.includes("  mountHtml(root, html);\n"), true);
+  assert.equal(home.includes("mountHtml(root, html);\n"), true);
   assert.match(home, /if \(state\.screen === "missing"\) \{\n    forgetMount\(\);\n  \}\n  if \(state\.screen === "missing"\) \{ root\.innerHTML = /);
   assert.equal((home.match(/root\.innerHTML = /g) ?? []).length, 1);
   assert.equal(/replaceChildren|root\.replaceWith|root\.append/.test(home), false);
diff --git a/tests/tools/m1-1a2-grid-patch.test.ts b/tests/tools/m1-1a2-grid-patch.test.ts
new file mode 100644
index 0000000..8503185
--- /dev/null
+++ b/tests/tools/m1-1a2-grid-patch.test.ts
@@ -0,0 +1,197 @@
+import assert from "node:assert/strict";
+import { readFileSync, readdirSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { dropStage, keptStage, patchStage, type Node as PNode } from "../../tools/maker/grid-patch.ts";
+import { bindStage, stageScreen, stageSess } from "../../tools/maker/stage.ts";
+import { forgetMount, mountHtml } from "../../tools/maker/studio.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url)), STAGE = "stage_01JDAS00000000000000000001", MAP = "maps/map_01JDAM00000000000000000001.json";
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => statSync(join(at, name)).isDirectory() ? readDir(join(at, name), base === "" ? name : base + "/" + name) : { [base === "" ? name : base + "/" + name]: readFileSync(join(at, name), "utf8") }));
+const VOID = new Set(["INPUT", "BR", "IMG", "HR"]);
+class El implements PNode {
+  nodeType = 1;
+  nodeValue: string | null = null;
+  tagName = "";
+  attrs = new Map<string, string>();
+  kids: El[] = [];
+  writes = 0;
+  stored = "";
+  get className(): string { return this.attrs.get("class") ?? "x"; }
+  get childNodes(): El[] { return this.kids; }
+  get attributes(): { name: string }[] { return [...this.attrs.keys()].map((name) => ({ name })); }
+  getAttribute(n: string): string | null { return this.attrs.get(n) ?? null; }
+  setAttribute(n: string, v: string): void { this.attrs.set(n, v); }
+  removeAttribute(n: string): void { this.attrs.delete(n); }
+  replaceChild(next: PNode, old: PNode): void { this.kids[this.kids.indexOf(old as El)] = next as El; }
+  get innerHTML(): string { return this.stored; }
+  set innerHTML(html: string) {
+    this.writes += 1;
+    this.stored = html.replace(/<(path|circle|rect)([^>]*?)\/>/g, "<$1$2></$1>");
+    this.kids = build(html);
+  }
+  all(cls: string): El[] { return this.kids.flatMap((k) => [...((k.attrs.get("class") ?? "").split(" ").includes(cls) ? [k] : []), ...k.all(cls)]); }
+}
+function build(html: string): El[] {
+  const top = new El(), stack = [top];
+  const re = /<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|[^<]+|</g;
+  for (let m = re.exec(html); m !== null; m = re.exec(html)) {
+    const up = stack[stack.length - 1] as El, raw = m[3] ?? "";
+    if (m[2] !== undefined) {
+      const el = new El();
+      el.tagName = m[2].toUpperCase();
+      for (const a of raw.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)) el.attrs.set(a[1] as string, a[2] ?? "");
+      up.kids.push(el);
+      if (!raw.trimEnd().endsWith("/") && !VOID.has(el.tagName)) {
+        stack.push(el);
+      }
+    } else if (m[1] !== undefined) {
+      if (stack.length > 1) {
+        stack.pop();
+      }
+    } else {
+      const t = new El();
+      t.nodeType = 3;
+      t.nodeValue = m[0];
+      up.kids.push(t);
+    }
+  }
+  return top.kids;
+}
+const show = (n: El): string => n.nodeType === 3 ? "T" + JSON.stringify(n.nodeValue) : "<" + n.tagName + [...n.attrs].map(([k, v]) => " " + k + "=" + JSON.stringify(v)).sort().join("") + ">" + n.kids.map(show).join("") + "</" + n.tagName + ">";
+const screen = (files: Record<string, string>): string => stageScreen(STAGE, { files, rev: 1, readOnly: false, banner: null, dirty: false });
+const fresh = (html: string): string => build(html).map(show).join("");
+const app = new El();
+function mount(html: string, stage: string | null): string {
+  if (stage !== null && patchStage(app, stage, html, build)) return "patch";
+  if (stage === null) {
+    dropStage();
+  }
+  const wrote = mountHtml(app, html);
+  keptStage();
+  return wrote ? "mount" : "skip";
+}
+const stage = (files: Record<string, string>, id = STAGE): string => mount(screen(files), id);
+const demo = (): Record<string, string> => readDir(join(root, "data/templates/demo.tileproj"));
+const withMap = (files: Record<string, string>, edit: (m: Record<string, unknown>) => void): Record<string, string> => {
+  const m = JSON.parse(files[MAP] as string) as Record<string, unknown>;
+  edit(m);
+  return { ...files, [MAP]: JSON.stringify(m) };
+};
+const step = (files: Record<string, string>): void => {
+  assert.equal(stage(files), "patch");
+  parity(files);
+};
+const terrain3 = (files: Record<string, string>): Record<string, string> => withMap(files, (m) => {
+  const logic = m["logic"] as { terrain: number[] };
+  logic.terrain[3] = logic.terrain[3] === 1 ? 2 : 1;
+});
+const dropFirst = (files: Record<string, string>): Record<string, string> => withMap(files, (m) => {
+  m["objects"] = (m["objects"] as unknown[]).slice(1);
+});
+const moveFirst = (files: Record<string, string>): Record<string, string> => withMap(files, (m) => {
+  const o = (m["objects"] as { at: { c: number; r: number } }[])[0] as { at: { c: number; r: number } };
+  o.at = { c: 0, r: 0 };
+});
+const ST = "stages/" + STAGE + ".json";
+const moveUnit = (files: Record<string, string>): Record<string, string> => {
+  const d = JSON.parse(files[ST] as string) as { neutrals: { at: { c: number; r: number } }[] };
+  (d.neutrals[0] as { at: { c: number; r: number } }).at = { c: 0, r: 8 };
+  return { ...files, [ST]: JSON.stringify(d) };
+};
+const dropUnit = (files: Record<string, string>): Record<string, string> => {
+  const d = JSON.parse(files[ST] as string) as { neutrals: unknown[] };
+  d.neutrals = d.neutrals.slice(1);
+  return { ...files, [ST]: JSON.stringify(d) };
+};
+const sel23 = (): void => {
+  stageSess().sel = { c: 2, r: 3 };
+};
+const deselect = (): void => {
+  stageSess().sel = null;
+};
+function reset(): void {
+  forgetMount();
+  dropStage();
+  bindStage(STAGE, "t");
+  stageSess().sel = null;
+}
+function parity(files: Record<string, string>): void {
+  assert.equal(app.kids.map(show).join(""), fresh(screen(files)));
+}
+test("M1-1a2 one changed cell: only that cell node is replaced, the grid and every other cell stay, and #app is not rewritten", () => {
+  reset();
+  const files = demo();
+  assert.equal(stage(files), "mount");
+  const grid = app.all("grid")[0], before = app.all("cell");
+  stageSess().sel = { c: 1, r: 1 };
+  assert.equal(stage(files), "patch");
+  const after = app.all("cell");
+  assert.equal(app.writes, 1);
+  assert.equal(app.all("grid")[0], grid);
+  assert.deepEqual(after.map((c, i) => c === before[i]), after.map((_, i) => i !== 7));
+  assert.equal((after[7] as El).attrs.get("class")?.includes("on"), true);
+  assert.notEqual(app.innerHTML, screen(files));
+  assert.equal(stage(files), "patch");
+  assert.deepEqual(app.all("cell").map((c, i) => c === after[i]), after.map(() => true));
+  parity(files);
+});
+test("M1-1a2 parity: the patched stage matches a fresh full render after terrain, object, unit and selection changes, with 0 #app rewrites", () => {
+  reset();
+  let files = demo();
+  app.writes = 0;
+  stage(files);
+  sel23();
+  step(files);
+  files = terrain3(files);
+  step(files);
+  files = dropFirst(files);
+  step(files);
+  files = moveFirst(files);
+  step(files);
+  files = moveUnit(files);
+  step(files);
+  files = dropUnit(files);
+  step(files);
+  deselect();
+  step(files);
+  assert.equal(app.writes, 1);
+});
+test("M1-1a2 fallbacks: map resize, stage switch, leaving the Stage and a Studio Sheet mount in full; Test return keeps the identical-repaint skip", () => {
+  reset();
+  const files = demo();
+  stage(files);
+  const resized = withMap(files, (m) => {
+    m["cols"] = (m["cols"] as number) + 1;
+    (m["logic"] as { terrain: number[] }).terrain.push(0);
+  });
+  assert.equal(stage(resized), "mount");
+  parity(resized);
+  const renamed = { ...resized, ["stages/" + STAGE + ".json"]: (resized["stages/" + STAGE + ".json"] as string).replace(/"name": "[^"]*"/, '"name": "Other"') };
+  assert.notEqual(screen(renamed), screen(resized));
+  assert.equal(stage(renamed, "stage_other"), "mount");
+  assert.equal(stage(resized), "mount");
+  assert.equal(mount('<header class="topbar"><h1>My games</h1></header><div class="body"></div>', null), "mount");
+  assert.equal(stage(resized), "mount");
+  const studio = screen(resized) + '<div class="scrim studio-scrim"><div class="sheet studio"></div></div>';
+  assert.equal(mount(studio, STAGE), "mount");
+  assert.equal(stage(resized), "mount");
+  dropStage();
+  assert.equal(stage(resized), "skip");
+  parity(resized);
+  const writes = app.writes;
+  stageSess().sel = { c: 0, r: 0 };
+  assert.equal(stage(resized), "patch");
+  assert.equal(app.writes, writes);
+  parity(resized);
+});
+test("M1-1a2 O(1) cell lookup replaces the per-cell scans, and the action gate and save-first flushes are unchanged", () => {
+  const src = readFileSync(join(root, "tools/maker/stage.ts"), "utf8");
+  const cells = src.slice(src.indexOf("function cellsHtml"), src.indexOf("export function stageRows"));
+  assert.equal(/placed\.find\(|objs\.find\(|placedAt\(objs/.test(cells), false);
+  assert.equal(cells.includes("marksBy"), true);
+  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
+  assert.equal(home.includes("gate = gate.then"), true);
+  assert.equal((home.match(/await saveStage\(\)/g) ?? []).length >= 3, true);
+  assert.equal(home.includes("patchStage(root, stage, html, makeNodes)"), true);
+});
diff --git a/tools/maker/grid-patch.ts b/tools/maker/grid-patch.ts
new file mode 100644
index 0000000..be4d4ed
--- /dev/null
+++ b/tools/maker/grid-patch.ts
@@ -0,0 +1,136 @@
+export type Node = {
+  readonly nodeType: number;
+  readonly tagName?: string;
+  readonly className?: string;
+  getAttribute?(name: string): string | null;
+  setAttribute?(name: string, value: string): void;
+  removeAttribute?(name: string): void;
+  readonly attributes?: ArrayLike<{ readonly name: string }>;
+  readonly childNodes: ArrayLike<Node>;
+  replaceChild(next: Node, old: Node): unknown;
+};
+export type Make = (html: string) => readonly Node[];
+type Piece = { readonly html: string; readonly tag: string; readonly inner: string };
+const NO_ATTRS = "", NO_CLASS = "", NO_ATTR_LIST: readonly { readonly name: string }[] = [];
+const VOID = new Set(["input", "br", "img", "hr", "meta", "link"]);
+function pieces(html: string): Piece[] {
+  const out: Piece[] = [];
+  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|[^<]+|</g;
+  let depth = 0, start = 0, tag = "", innerAt = 0;
+  for (let m = re.exec(html); m !== null; m = re.exec(html)) {
+    if (m[2] !== undefined) {
+      const name = m[2].toLowerCase(), self = (m[3] ?? NO_ATTRS).trimEnd().endsWith("/") || VOID.has(name);
+      if (depth === 0) {
+        start = m.index;
+        tag = name;
+        innerAt = re.lastIndex;
+      }
+      if (!self) {
+        depth += 1;
+      } else if (depth === 0) {
+        out.push({ html: html.slice(start, re.lastIndex), tag, inner: "" });
+      }
+    } else if (m[1] !== undefined) {
+      depth -= 1;
+      if (depth === 0) {
+        out.push({ html: html.slice(start, re.lastIndex), tag, inner: html.slice(innerAt, m.index) });
+      }
+    } else if (depth === 0 && !m[0].startsWith("<!--")) {
+      out.push({ html: m[0], tag: "", inner: "" });
+    }
+  }
+  return out;
+}
+const cls = (p: Piece): string => /(?:^|\s)class="([^"]*)"/.exec(p.html.slice(0, p.html.indexOf(">") + 1))?.[1] ?? NO_CLASS;
+const has = (p: Piece, c: string): boolean => cls(p).split(" ").includes(c);
+const openOf = (p: Piece): string => p.html.slice(0, p.html.indexOf(">") + 1);
+const kidsOf = (n: Node): Node[] => Array.from(n.childNodes);
+const find = (n: Node, c: string): Node | null => kidsOf(n).find((k) => k.nodeType === 1 && (k.className ?? NO_CLASS).split(" ").includes(c)) ?? null;
+const tags = (list: readonly Piece[]): string => list.map((p) => p.tag).join(",");
+type Live = { stage: string; sig: string; top: Piece[]; body: Piece[]; cells: Piece[] };
+let live: Live | null = null, fresh: Live | null = null;
+export function dropStage(): void {
+  live = null;
+  fresh = null;
+}
+function swap(parent: Node, old: Node, html: string, make: Make): boolean {
+  const made = make(html);
+  if (made.length !== 1 || made[0] === undefined) return false;
+  parent.replaceChild(made[0], old);
+  return true;
+}
+/** Makes parent's children match want, keeping child i while its authored piece is unchanged. skip names a kept child (the grid) that is never replaced here. False when the shape can't be matched in place. */
+function sync(parent: Node, want: readonly Piece[], had: readonly Piece[], make: Make, skip: number): boolean {
+  if (want.length !== had.length || kidsOf(parent).length !== had.length || want.some((p) => p.tag === "") || had.some((p) => p.tag === "")) return false;
+  for (let i = 0; i < want.length; i += 1) {
+    const a = want[i] as Piece, b = had[i] as Piece;
+    if (i === skip || a.html === b.html) continue;
+    if (a.tag !== b.tag) return false;
+    const at = kidsOf(parent)[i];
+    if (at === undefined || !swap(parent, at, a.html, make)) return false;
+  }
+  return true;
+}
+function syncOpen(grid: Node, want: Piece): void {
+  const made = make0(want.html)[0];
+  if (made === undefined || grid.attributes === undefined) {
+    return;
+  }
+  for (const a of Array.from(grid.attributes)) {
+    const v = made.getAttribute?.(a.name);
+    if (v === null || v === undefined) {
+      grid.removeAttribute?.(a.name);
+    }
+  }
+  for (const a of Array.from(made.attributes ?? NO_ATTR_LIST)) {
+    const v = made.getAttribute?.(a.name);
+    if (v !== null && v !== undefined && grid.getAttribute?.(a.name) !== v) {
+      grid.setAttribute?.(a.name, v);
+    }
+  }
+}
+let make0: Make = () => [];
+function read(stage: string, html: string): Live | null {
+  const top = pieces(html), body = top.find((p) => p.tag === "div" && has(p, "body"));
+  if (body === undefined || html.includes("studio-scrim")) return null;
+  const inner = pieces(body.inner), grid = inner.find((p) => p.tag === "div" && has(p, "grid"));
+  if (grid === undefined) return null;
+  const cells = pieces(grid.inner);
+  return { stage, sig: openOf(grid).replace(/ class="[^"]*"/, "") + "|" + String(cells.length), top, body: inner, cells };
+}
+/**
+ * Patches a mounted stage in place when the same stage and grid size are mounted and neither paint shows a Studio Sheet.
+ * True when this paint was handled (changed parts rewritten, unchanged nodes kept); false when the caller must mount in full.
+ */
+export function patchStage(root: Node, stage: string, html: string, make: Make): boolean {
+  make0 = make;
+  const was = live, next = read(stage, html);
+  live = null;
+  fresh = next;
+  if (was === null || next === null || was.stage !== stage || was.sig !== next.sig) return false;
+  const bodyEl = find(root, "body"), grid = bodyEl === null ? null : find(bodyEl, "grid");
+  if (bodyEl === null || grid === null) return false;
+  const bi = was.top.findIndex((p) => p.tag === "div" && has(p, "body")), bj = next.top.findIndex((p) => p.tag === "div" && has(p, "body"));
+  const gi = was.body.findIndex((p) => p.tag === "div" && has(p, "grid")), gj = next.body.findIndex((p) => p.tag === "div" && has(p, "grid"));
+  if (bi !== bj || gi !== gj || tags(was.top) !== tags(next.top) || kidsOf(root).length !== was.top.length) return false;
+  const gridWas = was.body[gi], gridNow = next.body[gj];
+  if (gridWas === undefined || gridNow === undefined) return false;
+  if (!sync(bodyEl, next.body, was.body, make, gj)) return false;
+  if (openOf(gridWas) !== openOf(gridNow)) {
+    syncOpen(grid, gridNow);
+  }
+  if (!sync(grid, next.cells, was.cells, make, -1)) return false;
+  for (let i = 0; i < next.top.length; i += 1) {
+    const a = next.top[i], b = was.top[i];
+    if (i === bj || a === undefined || b === undefined || a.html === b.html) continue;
+    const at = kidsOf(root)[i];
+    if (at === undefined || !swap(root, at, a.html, make)) return false;
+  }
+  live = next;
+  return true;
+}
+/** Call after a full mount wrote html into root: remembers the stage when html is a plain stage screen. */
+export function keptStage(): void {
+  live = fresh;
+  fresh = null;
+}
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 01d67b1..a7d3bbd 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -18,7 +18,8 @@ import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from ".
 import { mountPreview, stopPreview } from "./fx-preview.ts";
 import { browserDriver } from "./fx-strip.ts";
 import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess } from "./stage.ts";
-import { forgetMount, mountHtml, studioBack, studioOpen } from "./studio.ts";
+import { forgetMount, mountHtml, noteHtml, studioBack, studioOpen } from "./studio.ts";
+import { dropStage, keptStage, patchStage, type Node as PatchNode } from "./grid-patch.ts";
 import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
 import { loadPictures } from "./map-pictures.ts";
 import { backScreen, launchTest, openSaved, type AimAt, type Next, type PlayReady } from "./test-launch.ts";
@@ -50,10 +51,23 @@ function sheet(): string {
 }
 let painted = "";
 /** M1-1a persistent shell: keep each screen's .body scroll across repaints, and leave the DOM alone when the paint is identical. */
-function mount(root: HTMLElement, key: string, html: string): void {
+const makeNodes = (html: string): readonly PatchNode[] => {
+  const t = document.createElement("template");
+  t.innerHTML = html;
+  return Array.from(t.content.childNodes);
+};
+function mount(root: HTMLElement, key: string, html: string, stage: string | null = null): void {
   const body = root.querySelector(":scope > .body"), same = painted === key, top = same && body instanceof HTMLElement ? body.scrollTop : 0, left = same && body instanceof HTMLElement ? body.scrollLeft : 0;
   painted = key;
-  mountHtml(root, html);
+  if (stage !== null && patchStage(root, stage, html, makeNodes)) {
+    noteHtml(html);
+  } else {
+    if (stage === null) {
+      dropStage();
+    }
+    mountHtml(root, html);
+    keptStage();
+  }
   const next = root.querySelector(":scope > .body");
   if (next instanceof HTMLElement && same) {
     next.scrollTop = top;
@@ -64,6 +78,9 @@ function paint(): void {
   stopPreview();
   const root = app(), banner = state.banner === null ? "" : `<p class="banner bad" role="alert">${esc(state.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`, toast = state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
   if (state.screen === "fatal") { mount(root, state.screen, `<div class="body"><p class="banner bad" role="alert">${esc(OPFS)}</p></div>`); return; }
+  if (state.screen === "missing") {
+    dropStage();
+  }
   if (state.screen === "missing") {
     forgetMount();
   }
@@ -73,7 +90,7 @@ function paint(): void {
     const edit = unitEditing() ? `<div class="scrim studio-scrim"><div class="sheet studio" data-studio="unit">${unitPage(state.files, state.readOnly, state.banner)}</div></div>` : "";
     const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + buildSheet(built);
     const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
-    mount(root, state.screen, stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast);
+    mount(root, state.screen, stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast, state.stageId);
     mountPreview(root, browserDriver);
     return;
   }
@@ -184,6 +201,7 @@ function enterPlay(docs: PlayReady, scroll: number, aim?: AimAt, next?: Next): v
   const out = (): void => { canvas.remove(); document.querySelector("#hud")?.remove(); root.hidden = false; state.screen = backScreen(new URLSearchParams(location.search).get("from")); state.problems = []; history.pushState(null, "", location.pathname); paint(); const body = document.querySelector(".body"); if (body instanceof HTMLElement) body.scrollTop = scroll; };
   const travel = next === undefined ? undefined : (link: LinkEvent, party: SessionParty): void => { const got = next(docs, link, party); if (got.docs === null) { out(); state.banner = got.error; paint(); return; } if (link.autosave) saveTrip(link, party); canvas.remove(); document.querySelector("#hud")?.remove(); enterPlay(got.docs, scroll, undefined, next); };
   stopPreview();
+  dropStage();
   try { startMatch(docs, out, aim, travel); root.hidden = true; } catch (e) { canvas.remove(); throw e; }
 }
 async function saveStage(): Promise<boolean> {
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index c4e1d70..8d1021a 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -225,16 +225,39 @@ function toolHtml(got: Got, host: Host, others: boolean): string {
 function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
 function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles, objs: readonly Placed[], ghost: Ghost): string {
   const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
+  const marksBy = new Map<string, Mark>(), linksBy = new Map<string, unknown>(), seatsBy = new Map<string, Placed>(), coversBy = new Set<string>();
+  for (const item of placed) {
+    if (!marksBy.has(`${item.c},${item.r}`)) {
+      marksBy.set(`${item.c},${item.r}`, item);
+    }
+  }
+  for (const link of list(stage["links"])) {
+    if (isObj(link) && isObj(link["at"])) {
+      const key = `${String(link["at"]["c"])},${String(link["at"]["r"])}`;
+      if (!linksBy.has(key)) {
+        linksBy.set(key, link);
+      }
+    }
+  }
+  for (const row of objs) {
+    const seat = `${row.seat.at.c},${row.seat.at.r}`;
+    if (!seatsBy.has(seat)) {
+      seatsBy.set(seat, row);
+    }
+    for (const cell of row.cells) {
+      coversBy.add(`${cell.c},${cell.r}`);
+    }
+  }
   let html = `<div class="grid${sess.gridOn ? "" : " off"}" style="grid-template-columns:repeat(${cols},48px)">`;
   for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
-    const id = tileId(map, c, r), label = typeLabel(slice, id), mark = placed.find((item) => item.c === c && item.r === r) ?? null;
-    const hit = list(stage["links"]).find((link) => isObj(link) && isObj(link["at"]) && link["at"]["c"] === c && link["at"]["r"] === r), word = isObj(hit) && hit["type"] === "stairs" ? "Stairs" : isObj(hit) && hit["type"] === "door" ? "Door" : isObj(hit) && hit["type"] === "gate" ? "Gate" : "", glyph = word === "Stairs" ? "S↗" : word === "Door" ? "D↗" : word === "Gate" ? "G↗" : "", text = glyph !== "" && mark === null ? glyph : mark !== null || label.length > 5 ? label.slice(0, 1) : label, on = sel !== null && sel.c === c && sel.r === r ? " on" : "";
+    const id = tileId(map, c, r), label = typeLabel(slice, id), mark = marksBy.get(`${c},${r}`) ?? null;
+    const hit = linksBy.get(`${c},${r}`), word = isObj(hit) && hit["type"] === "stairs" ? "Stairs" : isObj(hit) && hit["type"] === "door" ? "Door" : isObj(hit) && hit["type"] === "gate" ? "Gate" : "", glyph = word === "Stairs" ? "S↗" : word === "Door" ? "D↗" : word === "Gate" ? "G↗" : "", text = glyph !== "" && mark === null ? glyph : mark !== null || label.length > 5 ? label.slice(0, 1) : label, on = sel !== null && sel.c === c && sel.r === r ? " on" : "";
     const who = mark === null ? "" : `<span class="who">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
     const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
-    const sit = objs.find((row) => row.seat.at.c === c && row.seat.at.r === r), wide = sit === undefined ? 1 : (sit.seat.footprint ?? ONE_CELL).w;
+    const sit = seatsBy.get(`${c},${r}`), wide = sit === undefined ? 1 : (sit.seat.footprint ?? ONE_CELL).w;
     const art = sit === undefined || sess.simple ? "" : sit.recipe !== null ? recipeObjectPicture(files, map, sit.recipe, wide, sit.nudge) : sit.assetId === null ? "" : objectPicture(files, map, sit.assetId, wide, sit.nudge);
     const pics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id) + art, bare = pics !== "" && glyph === "" ? " pic-on" : "";
-    const marked = `${placedAt(objs, { c, r }) === null ? "" : " data-obj"}${ghost.cells.has(`${c},${r}`) ? ` data-ghost="${ghost.cls}"` : ""}`;
+    const marked = `${coversBy.has(`${c},${r}`) ? " data-obj" : ""}${ghost.cells.has(`${c},${r}`) ? ` data-ghost="${ghost.cls}"` : ""}`;
     html += `<button type="button" class="cell t-${tone(id)}${on}${bare}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}"${marked}>${pics}<span>${esc(text)}</span>${who}${star}</button>`;
   }
   return `${html}</div>`;
diff --git a/tools/maker/studio.ts b/tools/maker/studio.ts
index ce4a129..f763eed 100644
--- a/tools/maker/studio.ts
+++ b/tools/maker/studio.ts
@@ -45,3 +45,7 @@ export function mountHtml(root: { innerHTML: string }, html: string): boolean {
 export function forgetMount(): void {
   lastHtml = null;
 }
+/** M1-1a2: after a stage patch changed #app without a full write, record html as the string #app now shows. */
+export function noteHtml(html: string): void {
+  lastHtml = html;
+}
```

## Verification

- `npm run green`: 1458 pass, 0 fail (FLOOR 1458); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations (201 modules, 568 deps); `eslint` 0 warnings; root `tsc` clean; tools `tsc` 0 errors.
- `bash scripts/step-size.sh 7a9c4f9e`: 398 changed lines (+388 -10), under the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- b2s smoke on port 19033: 37/37 ok (`SMOKE PASS`), so Maker -> Test still passes.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1458/0, and the folder keeps 0 entries.
- The EA trial patch applies with `git apply --check` on a clean `7a9c4f9e` checkout and gives tree `3b3fae06`, and applies cleanly on `20a664d9`, where the 7 step files match tree `3b3fae06`.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched.
