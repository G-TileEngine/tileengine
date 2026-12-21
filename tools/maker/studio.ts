import { heldCamera, setCamera, type Cam } from "./camera.ts";
const amp = String.fromCharCode(38);
const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
const esc = (t: string): string => [...t].map((ch) => {
  const hit = ENT[ch];
  return hit === undefined ? ch : hit;
}).join("");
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
export function studioShell(kind: string, backAct: string, title: string, body: string): string {
  const back = `<button type="button" class="btn ghost studio-back" data-act="${esc(backAct)}">← Back to Stage</button>`;
  return `<section class="sheet studio" data-studio="${esc(kind)}" role="dialog" aria-modal="true"><header class="topbar studio-head">${back}<h1>${esc(title)}</h1></header><div class="studio-body">${body}</div></section>`;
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
