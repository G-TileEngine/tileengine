/** M1-1c: the one Maker edit pipe. Every Stage edit is one MakerCommand: a label plus the docs it writes. The shell records it, saves it, and can undo and redo it. */
                                                                                                          
/** Law 13: the Undo and Redo stacks each keep at most this many edits. */
export const MAX_UNDO = 50;
/** One recorded edit. snap is the old-style Undo snapshot (the docs before the edit); back is the docs as they were just before an Undo, kept for Redo. */
                                                                                      
                                                        
const isEdit = (v         )            => typeof v === "object" && v !== null && "snap" in v && "label" in v;
/** The old-style snapshot inside a stack entry (entries recorded before M1-1c are bare snapshots). */
export const snapOf = (entry         )          => (isEdit(entry) ? entry.snap : entry);
const bounded =    (list              )      => (list.length > MAX_UNDO ? list.slice(list.length - MAX_UNDO) : [...list]);
/** Record one command's Undo snapshot (bounded to MAX_UNDO) and forget Redo, because a new edit starts a new branch. */
export function recordEdit(s        , snap         , label        )       {
  s.stack = bounded([...s.stack, { label, snap }               ]);
  s.redo = [];
}
/** Undo: move the top edit to Redo, remembering the docs as they are now (now) so Redo can put them back. Returns the snapshot to restore, or null. */
export function undoEdit(s        , now         )                 {
  const top = s.stack[s.stack.length - 1];
  if (top === undefined) {
    return null;
  }
  s.stack = s.stack.slice(0, -1);
  const edit       = isEdit(top) ? { ...top, back: now } : { label: "", snap: top, back: now };
  s.redo = bounded([...s.redo, edit]);
  return snapOf(top);
}
/** Redo: move the top undone edit back to the Undo stack. Returns the docs to put back, or null. */
export function redoEdit(s        )                 {
  const top = s.redo[s.redo.length - 1];
  if (top === undefined) {
    return null;
  }
  s.redo = s.redo.slice(0, -1);
  s.stack = bounded([...s.stack, { label: top.label, snap: top.snap }               ]);
  return top.back ?? null;
}
export const canRedo = (s        )          => s.redo.length > 0;
