import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { dropStage, keptStage, patchStage, type Node as PNode } from "../../tools/maker/grid-patch.ts";
import { bindStage, stageScreen, stageSess } from "../../tools/maker/stage.ts";
import { forgetMount, mountHtml } from "../../tools/maker/studio.ts";
const root = fileURLToPath(new URL("../..", import.meta.url)), STAGE = "stage_01JDAS00000000000000000001", MAP = "maps/map_01JDAM00000000000000000001.json";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => statSync(join(at, name)).isDirectory() ? readDir(join(at, name), base === "" ? name : base + "/" + name) : { [base === "" ? name : base + "/" + name]: readFileSync(join(at, name), "utf8") }));
const VOID = new Set(["INPUT", "BR", "IMG", "HR"]);
class El implements PNode {
  nodeType = 1;
  nodeValue: string | null = null;
  tagName = "";
  attrs = new Map<string, string>();
  kids: El[] = [];
  writes = 0;
  stored = "";
  get className(): string { return this.attrs.get("class") ?? "x"; }
  get childNodes(): El[] { return this.kids; }
  get attributes(): { name: string }[] { return [...this.attrs.keys()].map((name) => ({ name })); }
  getAttribute(n: string): string | null { return this.attrs.get(n) ?? null; }
  setAttribute(n: string, v: string): void { this.attrs.set(n, v); }
  removeAttribute(n: string): void { this.attrs.delete(n); }
  replaceChild(next: PNode, old: PNode): void { this.kids[this.kids.indexOf(old as El)] = next as El; }
  get innerHTML(): string { return this.stored; }
  set innerHTML(html: string) {
    this.writes += 1;
    this.stored = html.replace(/<(path|circle|rect)([^>]*?)\/>/g, "<$1$2></$1>");
    this.kids = build(html);
  }
  all(cls: string): El[] { return this.kids.flatMap((k) => [...((k.attrs.get("class") ?? "").split(" ").includes(cls) ? [k] : []), ...k.all(cls)]); }
}
function build(html: string): El[] {
  const top = new El(), stack = [top];
  const re = /<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|[^<]+|</g;
  for (let m = re.exec(html); m !== null; m = re.exec(html)) {
    const up = stack[stack.length - 1] as El, raw = m[3] ?? "";
    if (m[2] !== undefined) {
      const el = new El();
      el.tagName = m[2].toUpperCase();
      for (const a of raw.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)) el.attrs.set(a[1] as string, a[2] ?? "");
      up.kids.push(el);
      if (!raw.trimEnd().endsWith("/") && !VOID.has(el.tagName)) {
        stack.push(el);
      }
    } else if (m[1] !== undefined) {
      if (stack.length > 1) {
        stack.pop();
      }
    } else {
      const t = new El();
      t.nodeType = 3;
      t.nodeValue = m[0];
      up.kids.push(t);
    }
  }
  return top.kids;
}
const show = (n: El): string => n.nodeType === 3 ? "T" + JSON.stringify(n.nodeValue) : "<" + n.tagName + [...n.attrs].map(([k, v]) => " " + k + "=" + JSON.stringify(v)).sort().join("") + ">" + n.kids.map(show).join("") + "</" + n.tagName + ">";
const screen = (files: Record<string, string>): string => stageScreen(STAGE, { files, rev: 1, readOnly: false, banner: null, dirty: false });
const fresh = (html: string): string => build(html).map(show).join("");
const app = new El();
function mount(html: string, stage: string | null): string {
  if (stage !== null && patchStage(app, stage, html, build)) return "patch";
  if (stage === null) {
    dropStage();
  }
  const wrote = mountHtml(app, html);
  keptStage();
  return wrote ? "mount" : "skip";
}
const stage = (files: Record<string, string>, id = STAGE): string => mount(screen(files), id);
const demo = (): Record<string, string> => readDir(join(root, "data/templates/demo.tileproj"));
const withMap = (files: Record<string, string>, edit: (m: Record<string, unknown>) => void): Record<string, string> => {
  const m = JSON.parse(files[MAP] as string) as Record<string, unknown>;
  edit(m);
  return { ...files, [MAP]: JSON.stringify(m) };
};
const step = (files: Record<string, string>): void => {
  assert.equal(stage(files), "patch");
  parity(files);
};
const terrain3 = (files: Record<string, string>): Record<string, string> => withMap(files, (m) => {
  const logic = m["logic"] as { terrain: number[] };
  logic.terrain[3] = logic.terrain[3] === 1 ? 2 : 1;
});
const dropFirst = (files: Record<string, string>): Record<string, string> => withMap(files, (m) => {
  m["objects"] = (m["objects"] as unknown[]).slice(1);
});
const moveFirst = (files: Record<string, string>): Record<string, string> => withMap(files, (m) => {
  const o = (m["objects"] as { at: { c: number; r: number } }[])[0] as { at: { c: number; r: number } };
  o.at = { c: 0, r: 0 };
});
const ST = "stages/" + STAGE + ".json";
const moveUnit = (files: Record<string, string>): Record<string, string> => {
  const d = JSON.parse(files[ST] as string) as { neutrals: { at: { c: number; r: number } }[] };
  (d.neutrals[0] as { at: { c: number; r: number } }).at = { c: 0, r: 8 };
  return { ...files, [ST]: JSON.stringify(d) };
};
const dropUnit = (files: Record<string, string>): Record<string, string> => {
  const d = JSON.parse(files[ST] as string) as { neutrals: unknown[] };
  d.neutrals = d.neutrals.slice(1);
  return { ...files, [ST]: JSON.stringify(d) };
};
const sel23 = (): void => {
  stageSess().sel = { c: 2, r: 3 };
};
const deselect = (): void => {
  stageSess().sel = null;
};
function reset(): void {
  forgetMount();
  dropStage();
  bindStage(STAGE, "t");
  stageSess().sel = null;
}
function parity(files: Record<string, string>): void {
  assert.equal(app.kids.map(show).join(""), fresh(screen(files)));
}
test("M1-1a2 one changed cell: only that cell node is replaced, the grid and every other cell stay, and #app is not rewritten", () => {
  reset();
  const files = demo();
  assert.equal(stage(files), "mount");
  const grid = app.all("grid")[0], before = app.all("cell");
  stageSess().sel = { c: 1, r: 1 };
  assert.equal(stage(files), "patch");
  const after = app.all("cell");
  assert.equal(app.writes, 1);
  assert.equal(app.all("grid")[0], grid);
  assert.deepEqual(after.map((c, i) => c === before[i]), after.map((_, i) => i !== 7));
  assert.equal((after[7] as El).attrs.get("class")?.includes("on"), true);
  assert.notEqual(app.innerHTML, screen(files));
  assert.equal(stage(files), "patch");
  assert.deepEqual(app.all("cell").map((c, i) => c === after[i]), after.map(() => true));
  parity(files);
});
test("M1-1a2 parity: the patched stage matches a fresh full render after terrain, object, unit and selection changes, with 0 #app rewrites", () => {
  reset();
  let files = demo();
  app.writes = 0;
  stage(files);
  sel23();
  step(files);
  files = terrain3(files);
  step(files);
  files = dropFirst(files);
  step(files);
  files = moveFirst(files);
  step(files);
  files = moveUnit(files);
  step(files);
  files = dropUnit(files);
  step(files);
  deselect();
  step(files);
  assert.equal(app.writes, 1);
});
test("M1-1a2 fallbacks: map resize, stage switch, leaving the Stage and a Studio Sheet mount in full; Test return keeps the identical-repaint skip", () => {
  reset();
  const files = demo();
  stage(files);
  const resized = withMap(files, (m) => {
    m["cols"] = (m["cols"] as number) + 1;
    (m["logic"] as { terrain: number[] }).terrain.push(0);
  });
  assert.equal(stage(resized), "mount");
  parity(resized);
  const renamed = { ...resized, ["stages/" + STAGE + ".json"]: (resized["stages/" + STAGE + ".json"] as string).replace(/"name": "[^"]*"/, '"name": "Other"') };
  assert.notEqual(screen(renamed), screen(resized));
  assert.equal(stage(renamed, "stage_other"), "mount");
  assert.equal(stage(resized), "mount");
  assert.equal(mount('<header class="topbar"><h1>My games</h1></header><div class="body"></div>', null), "mount");
  assert.equal(stage(resized), "mount");
  const studio = screen(resized) + '<div class="scrim studio-scrim"><div class="sheet studio"></div></div>';
  assert.equal(mount(studio, STAGE), "mount");
  assert.equal(stage(resized), "mount");
  dropStage();
  assert.equal(stage(resized), "skip");
  parity(resized);
  const writes = app.writes;
  stageSess().sel = { c: 0, r: 0 };
  assert.equal(stage(resized), "patch");
  assert.equal(app.writes, writes);
  parity(resized);
});
test("M1-1a2 O(1) cell lookup replaces the per-cell scans, and the action gate and save-first flushes are unchanged", () => {
  const src = readFileSync(join(root, "tools/maker/stage.ts"), "utf8");
  const cells = src.slice(src.indexOf("function cellsHtml"), src.indexOf("export function stageRows"));
  assert.equal(/placed\.find\(|objs\.find\(|placedAt\(objs/.test(cells), false);
  assert.equal(cells.includes("marksBy"), true);
  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
  assert.equal(home.includes("gate = gate.then"), true);
  assert.equal((home.match(/await saveStage\(\)/g) ?? []).length >= 3, true);
  assert.equal(home.includes("patchStage(root, stage, html, makeNodes)"), true);
});
