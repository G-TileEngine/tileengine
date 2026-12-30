import { heldCamera, setCamera, type Cam } from "./camera.ts";
import { esc } from "./html.ts";
/** Shell-owned stage state a full-screen Studio Sheet must give back unchanged: selection, open sheet, tool and the Undo stack. Camera (x, y, zoom) joins this snapshot in M1-1b. */
export type StageSnap = { sel: unknown; sheet: unknown; tool: unknown; stack: readonly unknown[]; redo?: unknown; cam?: Cam | undefined };
let held: { readonly stage: string; readonly snap: StageSnap } | null = null;
/** Opening a Studio Sheet: remember the stage and its shell-owned state once (a sheet opened from inside a sheet keeps the first snapshot). */
export function studioOpen(stage: string, sess: StageSnap): void {
  if (held === null) {
    held = { stage, snap: { sel: sess.sel, sheet: sess.sheet, tool: sess.tool, stack: sess.stack, redo: sess.redo, cam: heldCamera() ?? undefined } };
  }
}
/** "← Back to Stage": put the remembered selection, sheet, tool and Undo stack back when the same stage is still open. */
export function studioBack(stage: string, sess: StageSnap): boolean {
  const got = held;
  held = null;
  if (got === null || got.stage !== stage) {
    return false;
  }
  sess.sel = got.snap.sel;
  sess.sheet = got.snap.sheet;
  sess.tool = got.snap.tool;
  sess.stack = got.snap.stack;
  if (got.snap.redo !== undefined) {
    sess.redo = got.snap.redo;
  }
  if (got.snap.cam !== undefined) {
    setCamera({ ...got.snap.cam });
  }
  return true;
}
export const studioHeld = (): string | null => (held === null ? null : held.stage);
/** Shared full-screen 390x844 Studio Sheet shell: a calm r62 header with "← Back to Stage" over the sheet body. */
export function studioShell(kind: string, backAct: string, title: string, body: string, backLabel = "← Back to Stage", tail = ""): string {
  const back = `<button type="button" class="btn ghost studio-back" data-act="${esc(backAct)}">${esc(backLabel)}</button>`;
  return `<section class="sheet studio" data-studio="${esc(kind)}" role="dialog" aria-modal="true"><header class="topbar studio-head">${back}<h1>${esc(title)}</h1>${tail}</header><div class="studio-body">${body}</div></section>`;
}
/** M1-1a r2: the last HTML string mount() wrote into #app, or null when something else wrote #app since. Compared with the new string, never with the browser's serialization of root.innerHTML (Chrome writes `<path/>` back as `<path></path>`). */
let lastHtml: string | null = null;
/** Writes html into root unless it is the same string mount() wrote last time. Returns true when it wrote. */
export function mountHtml(root: { innerHTML: string }, html: string): boolean {
  if (lastHtml === html) return false;
  root.innerHTML = html;
  lastHtml = html;
  return true;
}
/** Call after any write to #app that does not go through mountHtml (the "Can't open" screen), so the next mountHtml writes again. */
export function forgetMount(): void {
  lastHtml = null;
}
/** M1-1a2: after a stage patch changed #app without a full write, record html as the string #app now shows. */
export function noteHtml(html: string): void {
  lastHtml = html;
}

export type ScrollSnap = { readonly key: string; readonly top: number; readonly body: number; readonly inner: number };
export type ScrollNode = { scrollTop: number; getAttribute?: (name: string) => string | null; querySelector?: (sel: string) => ScrollNode | null };
const NO_ATTR = "";
const TOP_SCROLL = 0;
const MAX_SCROLL_KEYS = 8;
const scrollMemory = new Map<string, ScrollSnap>();
export const TOAST_SWIPE_PX = 28;
export function resetStudioScroll(): void {
  scrollMemory.clear();
}
export const toastSwipeDismiss = (dx: number, dy: number): boolean => Math.hypot(dx, dy) >= TOAST_SWIPE_PX;
export function studioScrollKey(root: ScrollNode): string | null {
  const sheet = root.querySelector?.("section.sheet.studio") ?? null;
  if (sheet === null) return null;
  const kind = sheet.getAttribute?.("data-studio") ?? NO_ATTR;
  const inner = sheet.querySelector?.(".studio-body > .body") ?? null;
  const sub = inner?.getAttribute?.("data-ability") ?? inner?.getAttribute?.("data-tab") ?? NO_ATTR;
  return `${kind}|${inner?.getAttribute?.("data-unit") ?? NO_ATTR}|${sub}`;
}
export function captureStudioScroll(root: ScrollNode): ScrollSnap | null {
  const key = studioScrollKey(root);
  const sheet = key === null ? null : (root.querySelector?.("section.sheet.studio") ?? null);
  if (key === null || sheet === null) return null;
  const body = sheet.querySelector?.(".studio-body") ?? null;
  const inner = sheet.querySelector?.(".studio-body > .body") ?? null;
  const snap: ScrollSnap = { key, top: sheet.scrollTop, body: body?.scrollTop ?? TOP_SCROLL, inner: inner?.scrollTop ?? TOP_SCROLL };
  if (scrollMemory.has(key)) {
    scrollMemory.delete(key);
  } else if (scrollMemory.size >= MAX_SCROLL_KEYS) {
    const oldest = scrollMemory.keys().next().value;
    if (oldest !== undefined) {
      scrollMemory.delete(oldest);
    }
  }
  scrollMemory.set(key, snap);
  return snap;
}
export function restoreStudioScroll(root: ScrollNode, snap: ScrollSnap | null): boolean {
  const key = studioScrollKey(root);
  if (key === null) return false;
  const target = snap !== null && snap.key === key ? snap : (scrollMemory.get(key) ?? null);
  if (target === null) return false;
  const sheet = root.querySelector?.("section.sheet.studio") ?? null;
  if (sheet === null) return false;
  const body = sheet.querySelector?.(".studio-body") ?? null;
  const inner = sheet.querySelector?.(".studio-body > .body") ?? null;
  sheet.scrollTop = target.top;
  if (body !== null) {
    body.scrollTop = target.body;
  }
  if (inner !== null) {
    inner.scrollTop = target.inner;
  }
  return true;
}
