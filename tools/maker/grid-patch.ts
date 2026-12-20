export type Node = {
  readonly nodeType: number;
  readonly tagName?: string;
  readonly className?: string;
  getAttribute?(name: string): string | null;
  setAttribute?(name: string, value: string): void;
  removeAttribute?(name: string): void;
  readonly attributes?: ArrayLike<{ readonly name: string }>;
  readonly childNodes: ArrayLike<Node>;
  replaceChild(next: Node, old: Node): unknown;
};
export type Make = (html: string) => readonly Node[];
type Piece = { readonly html: string; readonly tag: string; readonly inner: string };
const NO_ATTRS = "", NO_CLASS = "", NO_ATTR_LIST: readonly { readonly name: string }[] = [];
const VOID = new Set(["input", "br", "img", "hr", "meta", "link"]);
function pieces(html: string): Piece[] {
  const out: Piece[] = [];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|[^<]+|</g;
  let depth = 0, start = 0, tag = "", innerAt = 0;
  for (let m = re.exec(html); m !== null; m = re.exec(html)) {
    if (m[2] !== undefined) {
      const name = m[2].toLowerCase(), self = (m[3] ?? NO_ATTRS).trimEnd().endsWith("/") || VOID.has(name);
      if (depth === 0) {
        start = m.index;
        tag = name;
        innerAt = re.lastIndex;
      }
      if (!self) {
        depth += 1;
      } else if (depth === 0) {
        out.push({ html: html.slice(start, re.lastIndex), tag, inner: "" });
      }
    } else if (m[1] !== undefined) {
      depth -= 1;
      if (depth === 0) {
        out.push({ html: html.slice(start, re.lastIndex), tag, inner: html.slice(innerAt, m.index) });
      }
    } else if (depth === 0 && !m[0].startsWith("<!--")) {
      out.push({ html: m[0], tag: "", inner: "" });
    }
  }
  return out;
}
const cls = (p: Piece): string => /(?:^|\s)class="([^"]*)"/.exec(p.html.slice(0, p.html.indexOf(">") + 1))?.[1] ?? NO_CLASS;
const has = (p: Piece, c: string): boolean => cls(p).split(" ").includes(c);
const openOf = (p: Piece): string => p.html.slice(0, p.html.indexOf(">") + 1);
const kidsOf = (n: Node): Node[] => Array.from(n.childNodes);
const find = (n: Node, c: string): Node | null => kidsOf(n).find((k) => k.nodeType === 1 && (k.className ?? NO_CLASS).split(" ").includes(c)) ?? null;
const tags = (list: readonly Piece[]): string => list.map((p) => p.tag).join(",");
type Live = { stage: string; sig: string; top: Piece[]; body: Piece[]; cells: Piece[] };
let live: Live | null = null, fresh: Live | null = null;
export function dropStage(): void {
  live = null;
  fresh = null;
}
function swap(parent: Node, old: Node, html: string, make: Make): boolean {
  const made = make(html);
  if (made.length !== 1 || made[0] === undefined) return false;
  parent.replaceChild(made[0], old);
  return true;
}
/** Makes parent's children match want, keeping child i while its authored piece is unchanged. skip names a kept child (the grid) that is never replaced here. False when the shape can't be matched in place. */
function sync(parent: Node, want: readonly Piece[], had: readonly Piece[], make: Make, skip: number): boolean {
  if (want.length !== had.length || kidsOf(parent).length !== had.length || want.some((p) => p.tag === "") || had.some((p) => p.tag === "")) return false;
  for (let i = 0; i < want.length; i += 1) {
    const a = want[i] as Piece, b = had[i] as Piece;
    if (i === skip || a.html === b.html) continue;
    if (a.tag !== b.tag) return false;
    const at = kidsOf(parent)[i];
    if (at === undefined || !swap(parent, at, a.html, make)) return false;
  }
  return true;
}
function syncOpen(grid: Node, want: Piece): void {
  const made = make0(want.html)[0];
  if (made === undefined || grid.attributes === undefined) {
    return;
  }
  for (const a of Array.from(grid.attributes)) {
    const v = made.getAttribute?.(a.name);
    if (v === null || v === undefined) {
      grid.removeAttribute?.(a.name);
    }
  }
  for (const a of Array.from(made.attributes ?? NO_ATTR_LIST)) {
    const v = made.getAttribute?.(a.name);
    if (v !== null && v !== undefined && grid.getAttribute?.(a.name) !== v) {
      grid.setAttribute?.(a.name, v);
    }
  }
}
let make0: Make = () => [];
function read(stage: string, html: string): Live | null {
  const top = pieces(html), body = top.find((p) => p.tag === "div" && has(p, "body"));
  if (body === undefined || html.includes("studio-scrim")) return null;
  const inner = pieces(body.inner), grid = inner.find((p) => p.tag === "div" && has(p, "grid"));
  if (grid === undefined) return null;
  const cells = pieces(grid.inner);
  return { stage, sig: openOf(grid).replace(/ class="[^"]*"/, "") + "|" + String(cells.length), top, body: inner, cells };
}
/**
 * Patches a mounted stage in place when the same stage and grid size are mounted and neither paint shows a Studio Sheet.
 * True when this paint was handled (changed parts rewritten, unchanged nodes kept); false when the caller must mount in full.
 */
export function patchStage(root: Node, stage: string, html: string, make: Make): boolean {
  make0 = make;
  const was = live, next = read(stage, html);
  live = null;
  fresh = next;
  if (was === null || next === null || was.stage !== stage || was.sig !== next.sig) return false;
  const bodyEl = find(root, "body"), grid = bodyEl === null ? null : find(bodyEl, "grid");
  if (bodyEl === null || grid === null) return false;
  const bi = was.top.findIndex((p) => p.tag === "div" && has(p, "body")), bj = next.top.findIndex((p) => p.tag === "div" && has(p, "body"));
  const gi = was.body.findIndex((p) => p.tag === "div" && has(p, "grid")), gj = next.body.findIndex((p) => p.tag === "div" && has(p, "grid"));
  if (bi !== bj || gi !== gj || tags(was.top) !== tags(next.top) || kidsOf(root).length !== was.top.length) return false;
  const gridWas = was.body[gi], gridNow = next.body[gj];
  if (gridWas === undefined || gridNow === undefined) return false;
  if (!sync(bodyEl, next.body, was.body, make, gj)) return false;
  if (openOf(gridWas) !== openOf(gridNow)) {
    syncOpen(grid, gridNow);
  }
  if (!sync(grid, next.cells, was.cells, make, -1)) return false;
  for (let i = 0; i < next.top.length; i += 1) {
    const a = next.top[i], b = was.top[i];
    if (i === bj || a === undefined || b === undefined || a.html === b.html) continue;
    const at = kidsOf(root)[i];
    if (at === undefined || !swap(root, at, a.html, make)) return false;
  }
  live = next;
  return true;
}
/** Call after a full mount wrote html into root: remembers the stage when html is a plain stage screen. */
export function keptStage(): void {
  live = fresh;
  fresh = null;
}
