import rawPalette from "./palette.json" with { type: "json" };
export type Rgb = readonly [number, number, number];
export type Palette = {
  readonly style: string;
  readonly outline: { readonly colour: string; readonly rampWeight: number; readonly colourWeight: number };
  readonly outlineBy: Readonly<Record<string, string>>;
  readonly rim: number;
  readonly bias: Readonly<Record<string, number>>;
  readonly ramps: Readonly<Record<string, readonly string[]>>;
};
export const die = (msg: string): never => {
  throw new Error(msg);
};
export function rgb(hex: string): Rgb {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return die(`art: colour "${hex}" is not #rrggbb`);
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export const PALETTE: Palette = rawPalette;
export function ramp(name: string): readonly Rgb[] {
  const hexes = PALETTE.ramps[name];
  return hexes === undefined ? die(`art: no ramp "${name}"`) : hexes.map(rgb);
}
export function stepOf(name: string, step: number): Rgb {
  const got = ramp(name)[step];
  return got === undefined ? die(`art: ramp "${name}" has no step ${step}`) : got;
}
export function outlineRgb(name: string): Rgb {
  const listed = PALETTE.outlineBy[name];
  if (listed !== undefined) return rgb(listed);
  const dark = stepOf(name, 0), mix = rgb(PALETTE.outline.colour);
  const ch = (i: 0 | 1 | 2): number => Math.trunc(dark[i] * PALETTE.outline.rampWeight + mix[i] * PALETTE.outline.colourWeight);
  return [ch(0), ch(1), ch(2)];
}
