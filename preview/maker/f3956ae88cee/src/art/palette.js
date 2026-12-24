import rawPalette from "./palette.json.js";
                                                    
                       
                         
                                                                                                            
                                                       
                       
                                                  
                                                              
  
export const die = (msg        )        => {
  throw new Error(msg);
};
export function rgb(hex        )      {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return die(`art: colour "${hex}" is not #rrggbb`);
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export const PALETTE          = rawPalette;
export function ramp(name        )                 {
  const hexes = PALETTE.ramps[name];
  return hexes === undefined ? die(`art: no ramp "${name}"`) : hexes.map(rgb);
}
export function stepOf(name        , step        )      {
  const got = ramp(name)[step];
  return got === undefined ? die(`art: ramp "${name}" has no step ${step}`) : got;
}
export function outlineRgb(name        )      {
  const listed = PALETTE.outlineBy[name];
  if (listed !== undefined) return rgb(listed);
  const dark = stepOf(name, 0), mix = rgb(PALETTE.outline.colour);
  const ch = (i           )         => Math.trunc(dark[i] * PALETTE.outline.rampWeight + mix[i] * PALETTE.outline.colourWeight);
  return [ch(0), ch(1), ch(2)];
}
