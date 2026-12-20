/** M1-1c: the one Maker edit pipe. Every Stage edit is one MakerCommand: a label plus the docs it writes. The shell records it, saves it, and can undo and redo it. */
export type MakerCommand = { readonly label: string; readonly writes: Readonly<Record<string, unknown>> };
/** Law 13: the Undo and Redo stacks each keep at most this many edits. */
export const MAX_UNDO = 50;
/** One recorded edit. snap is the old-style Undo snapshot (the docs before the edit); back is the docs as they were just before an Undo, kept for Redo. */
export type Edit = { readonly label: string; readonly snap: unknown; back?: unknown };
export type Stacks = { stack: unknown[]; redo: Edit[] };
const isEdit = (v: unknown): v is Edit => typeof v === "object" && v !== null && "snap" in v && "label" in v;
/** The old-style snapshot inside a stack entry (entries recorded before M1-1c are bare snapshots). */
export const snapOf = (entry: unknown): unknown => (isEdit(entry) ? entry.snap : entry);
const bounded = <T>(list: readonly T[]): T[] => (list.length > MAX_UNDO ? list.slice(list.length - MAX_UNDO) : [...list]);
/** Record one command's Undo snapshot (bounded to MAX_UNDO) and forget Redo, because a new edit starts a new branch. */
export function recordEdit(s: Stacks, snap: unknown, label: string): void {
  s.stack = bounded([...s.stack, { label, snap } satisfies Edit]);
  s.redo = [];
}
/** Undo: move the top edit to Redo, remembering the docs as they are now (now) so Redo can put them back. Returns the snapshot to restore, or null. */
export function undoEdit(s: Stacks, now: unknown): unknown | null {
  const top = s.stack[s.stack.length - 1];
  if (top === undefined) {
    return null;
  }
  s.stack = s.stack.slice(0, -1);
  const edit: Edit = isEdit(top) ? { ...top, back: now } : { label: "", snap: top, back: now };
  s.redo = bounded([...s.redo, edit]);
  return snapOf(top);
}
/** Redo: move the top undone edit back to the Undo stack. Returns the docs to put back, or null. */
export function redoEdit(s: Stacks): unknown | null {
  const top = s.redo[s.redo.length - 1];
  if (top === undefined) {
    return null;
  }
  s.redo = s.redo.slice(0, -1);
  s.stack = bounded([...s.stack, { label: top.label, snap: top.snap } satisfies Edit]);
  return top.back ?? null;
}
export const canRedo = (s: Stacks): boolean => s.redo.length > 0;
