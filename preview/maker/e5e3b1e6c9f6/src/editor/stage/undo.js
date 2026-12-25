export const canUndo = (stack                    )          => stack.length > 0;
export function push   (stack              , snap   )      { return [...stack, snap]; }
export function pop   (stack              )                                                  {
  const snap = stack[stack.length - 1];
  return snap === undefined ? null : { snap, rest: stack.slice(0, -1) };
}
