/** M1-1d: unified hit-testing. A tap point (client px) is turned into a grid cell through the camera transform, then resolved to what stands there: unit, else object, else tile. */
                                                              
/** A drawn picture that sticks out of its cell (a tall sprite), in client px, with the cell that owns it. Later entries are drawn on top. */
                                                                                                                                                                                
                                                                                                                                                                     
                                                                                     
const inside = (b           , x        , y        )          => x >= b.left && x < b.right && y >= b.top && y < b.bottom;
/** The grid cell under a client point, or null when the point is off the map. The grid box is the transformed box, so pan and zoom are already in it. */
export function cellAt(x        , y        , grid         )              {
  if (grid.cols <= 0 || grid.rows <= 0 || grid.width <= 0 || grid.height <= 0) {
    return null;
  }
  const c = Math.floor((x - grid.left) / (grid.width / grid.cols)), r = Math.floor((y - grid.top) / (grid.height / grid.rows));
  if (c < 0 || r < 0 || c >= grid.cols || r >= grid.rows) {
    return null;
  }
  return { c, r };
}
const same = (a      , b      )          => a.c === b.c && a.r === b.r;
/** Resolve a tap: a unit on the tapped cell wins; else the topmost tall picture under the point (unit before object); else an object covering the cell; else the tile. */
export function resolveHit(cell      , x        , y        , units                 , objects                              , sprites                      )      {
  if (units.some((u) => same(u, cell))) {
    return { kind: "unit", cell };
  }
  for (const kind of ["unit", "object"]         ) {
    for (let i = sprites.length - 1; i >= 0; i -= 1) {
      const s = sprites[i];
      if (s !== undefined && [kind].includes(s.kind) && inside(s, x, y)) {
        return { kind, cell: s.cell };
      }
    }
  }
  if (objects.some((cells) => cells.some((o) => same(o, cell)))) {
    return { kind: "object", cell };
  }
  return { kind: "tile", cell };
}
