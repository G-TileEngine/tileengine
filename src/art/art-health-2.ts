import { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthCode, type ArtHealthMetrics, type ArtHealthOptions, type ArtHealthPixel, type ArtHealthPixels, type ArtHealthSeverity } from "./art-health.ts";
import { opAt, type OpAttribution } from "./recipe-inspect.ts";

/** Art Health lint II (A1-1c). Pure over baked pixels plus the A1-1a op-ID attribution. */
export type ArtHealth2Code = "paletteCount" | "lumaContrast" | "hotCore" | "eyeBar" | "coverageBounds";
export type ArtHealthAnyFinding = { readonly code: ArtHealthCode | ArtHealth2Code; readonly severity: ArtHealthSeverity; readonly message: string; readonly opIndex?: number; readonly pixels?: readonly ArtHealthPixel[]; readonly value?: number; readonly limit?: number };
export type ArtHealth2Metrics = { readonly opaquePixels: number; readonly paletteColors: number; readonly lumaSpread: number; readonly hotCorePixels: number; readonly hotCoreShare: number; readonly canvasCoverage: number; readonly eyeBarRuns: number };
export type ArtHealth2Report = { readonly ok: boolean; readonly width: number; readonly height: number; readonly findings: readonly ArtHealthAnyFinding[]; readonly metrics: ArtHealth2Metrics };
export type ArtHealth2Options = { readonly checkEyeBar?: boolean; readonly checkCoverage?: boolean; readonly maxPaletteColors?: number; readonly minLumaSpread?: number; readonly hotCoreMinLuma?: number; readonly maxHotCoreShare?: number; readonly eyeBarMaxLuma?: number; readonly eyeBarMinRun?: number; readonly eyeBarMinRuns?: number };
export type ArtHealthAllOptions = ArtHealthOptions & ArtHealth2Options;
export type ArtHealthAllReport = { readonly ok: boolean; readonly width: number; readonly height: number; readonly findings: readonly ArtHealthAnyFinding[]; readonly metrics: ArtHealthMetrics & ArtHealth2Metrics };

/** Named defaults (Law 12). hotCore judges the largest 4-connected bright cluster (DSK §6 main cluster). eyeBar needs at least 2 separated dark runs in the head band (DSK §6). maxReportPixels caps each finding's pixel list (Law 13). */
export const ART_HEALTH_2_DEFAULTS = {
  maxPaletteColors: 16, minLumaSpread: 45, hotCoreMinLuma: 220, maxHotCoreShare: 0.25,
  eyeBarMaxLuma: 75, eyeBarMinRun: 4, eyeBarMinRuns: 2, eyeBarTopFrac: 0.15, eyeBarBottomFrac: 0.45,
  minCoverage: 0.04, maxCoverage: 0.85, maxReportPixels: 256, checkEyeBar: false, checkCoverage: false,
} as const;

const STRIDE = 4, ALPHA = 3, ZERO = 0, ONE = 1, SEEN = 1, NONE = -1;
const N4: readonly number[] = [0, -1, -1, 0, 1, 0, 0, 1];
const byteAt = (b: Uint8Array, i: number): number => b[i] ?? ZERO;
const opaqueAt = (px: ArtHealthPixels, x: number, y: number): boolean => x >= ZERO && y >= ZERO && x < px.w && y < px.h && byteAt(px.rgba, (y * px.w + x) * STRIDE + ALPHA) > ZERO;
const lumaAt = (px: ArtHealthPixels, x: number, y: number): number => {
  const i = (y * px.w + x) * STRIDE;
  return ART_HEALTH_DEFAULTS.lumaR * byteAt(px.rgba, i) + ART_HEALTH_DEFAULTS.lumaG * byteAt(px.rgba, i + ONE) + ART_HEALTH_DEFAULTS.lumaB * byteAt(px.rgba, i + ONE + ONE);
};
const colourAt = (px: ArtHealthPixels, x: number, y: number): number => {
  const i = (y * px.w + x) * STRIDE;
  return (byteAt(px.rgba, i) << 16) | (byteAt(px.rgba, i + ONE) << 8) | byteAt(px.rgba, i + ONE + ONE);
};
const brightAt = (px: ArtHealthPixels, x: number, y: number, min: number): boolean => opaqueAt(px, x, y) && lumaAt(px, x, y) >= min;
/** Owning op index, or the first authored 4-neighbour when the pixel itself is outline, else NONE. */
function ownerNear(attr: OpAttribution, x: number, y: number): number {
  const own = opAt(attr, x, y);
  if (own !== null) return own.index;
  for (let k = ZERO; k < N4.length; k += 2) {
    const near = opAt(attr, x + (N4[k] ?? ZERO), y + (N4[k + ONE] ?? ZERO));
    if (near !== null) return near.index;
  }
  return NONE;
}
const interior = (px: ArtHealthPixels, x: number, y: number): boolean => opaqueAt(px, x - ONE, y) && opaqueAt(px, x + ONE, y) && opaqueAt(px, x, y - ONE) && opaqueAt(px, x, y + ONE);
function warn(code: ArtHealth2Code, message: string, op: number, pixels: readonly ArtHealthPixel[], value: number, limit: number): ArtHealthAnyFinding {
  const list = pixels.slice(ZERO, ART_HEALTH_2_DEFAULTS.maxReportPixels);
  const base: ArtHealthAnyFinding = { code, severity: "warn", message, pixels: list, value, limit };
  return op === NONE ? base : { ...base, opIndex: op };
}

type Scan2 = { opaque: number; colours: Set<number>; spill: ArtHealthPixel[]; spillOp: number; min: number; max: number; core: ArtHealthPixel[]; coreOp: number; runs: number; bars: ArtHealthPixel[]; barOp: number };

function scanColours(px: ArtHealthPixels, attr: OpAttribution, maxColours: number, out: Scan2): void {
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (!opaqueAt(px, x, y)) continue;
      out.opaque += ONE;
      const colour = colourAt(px, x, y);
      if (!out.colours.has(colour) && out.colours.size >= maxColours) {
        out.spill.push({ x, y });
        if (out.spillOp === NONE) {
          out.spillOp = ownerNear(attr, x, y);
        }
      }
      out.colours.add(colour);
      const luma = lumaAt(px, x, y);
      out.min = Math.min(out.min, luma);
      out.max = Math.max(out.max, luma);
    }
  }
}

/** Largest 4-connected cluster of bright opaque pixels. Iterative stack over one visited map (Law 13). */
function scanHotCore(px: ArtHealthPixels, attr: OpAttribution, hotLuma: number, out: Scan2): void {
  const visited = new Uint8Array(px.w * px.h), stack: number[] = [], votes = new Map<number, number>();
  for (let start = ZERO; start < visited.length; start++) {
    if (visited[start] === SEEN || !brightAt(px, start % px.w, Math.floor(start / px.w), hotLuma)) continue;
    const cluster: ArtHealthPixel[] = [];
    votes.clear();
    stack.push(start);
    visited[start] = SEEN;
    while (stack.length > ZERO) {
      const i = stack.pop() ?? start, x = i % px.w, y = Math.floor(i / px.w), owner = ownerNear(attr, x, y);
      cluster.push({ x, y });
      if (owner !== NONE) {
        votes.set(owner, (votes.get(owner) ?? ZERO) + ONE);
      }
      for (let k = ZERO; k < N4.length; k += 2) {
        const nx = x + (N4[k] ?? ZERO), ny = y + (N4[k + ONE] ?? ZERO), ni = ny * px.w + nx;
        if (!brightAt(px, nx, ny, hotLuma) || visited[ni] === SEEN) continue;
        visited[ni] = SEEN;
        stack.push(ni);
      }
    }
    if (cluster.length <= out.core.length) continue;
    out.core = cluster;
    out.coreOp = dominant(votes);
  }
}
function dominant(votes: ReadonlyMap<number, number>): number {
  let best = NONE, bestCount = ZERO;
  for (const [op, count] of votes) {
    if (count > bestCount || (count === bestCount && op < best)) {
      best = op;
      bestCount = count;
    }
  }
  return best;
}

/** Head-band rows: dark interior runs. A row flags when it holds a wide dark run and fewer than eyeBarMinRuns separated dark runs. */
function scanEyeBar(px: ArtHealthPixels, attr: OpAttribution, opts: ArtHealth2Options | undefined, out: Scan2): void {
  const eyeLuma = opts?.eyeBarMaxLuma ?? ART_HEALTH_2_DEFAULTS.eyeBarMaxLuma, minRun = opts?.eyeBarMinRun ?? ART_HEALTH_2_DEFAULTS.eyeBarMinRun, minRuns = opts?.eyeBarMinRuns ?? ART_HEALTH_2_DEFAULTS.eyeBarMinRuns;
  const top = Math.floor(px.h * ART_HEALTH_2_DEFAULTS.eyeBarTopFrac), bottom = Math.min(px.h, Math.ceil(px.h * ART_HEALTH_2_DEFAULTS.eyeBarBottomFrac));
  for (let y = top; y < bottom; y++) {
    let runs = ZERO, len = ZERO, widest = ZERO, widestAt = ZERO;
    for (let x = ZERO; x <= px.w; x++) {
      if (x < px.w && interior(px, x, y) && lumaAt(px, x, y) <= eyeLuma) {
        if (len === ZERO) {
          runs += ONE;
        }
        len += ONE;
        continue;
      }
      if (len > widest) {
        widest = len;
        widestAt = x - len;
      }
      len = ZERO;
    }
    out.runs = Math.max(out.runs, runs);
    if (widest < minRun || runs >= minRuns) continue;
    for (let x = widestAt; x < widestAt + widest; x++) out.bars.push({ x, y });
    if (out.barOp === NONE) {
      out.barOp = ownerNear(attr, widestAt, y);
    }
  }
}

/** Art Health lint II. Findings are advisory (Law 10). eyeBar and coverageBounds stay off unless opted in, so a clean prop such as moss-crate passes. */
export function lintArtHealthII(pixels: ArtHealthPixels, attribution: OpAttribution, opts?: ArtHealth2Options): ArtHealth2Report {
  const maxColours = opts?.maxPaletteColors ?? ART_HEALTH_2_DEFAULTS.maxPaletteColors, minSpread = opts?.minLumaSpread ?? ART_HEALTH_2_DEFAULTS.minLumaSpread;
  const hotShare = opts?.maxHotCoreShare ?? ART_HEALTH_2_DEFAULTS.maxHotCoreShare;
  const out: Scan2 = { opaque: ZERO, colours: new Set(), spill: [], spillOp: NONE, min: Infinity, max: NONE, core: [], coreOp: NONE, runs: ZERO, bars: [], barOp: NONE };
  scanColours(pixels, attribution, maxColours, out);
  scanHotCore(pixels, attribution, opts?.hotCoreMinLuma ?? ART_HEALTH_2_DEFAULTS.hotCoreMinLuma, out);
  if (opts?.checkEyeBar ?? ART_HEALTH_2_DEFAULTS.checkEyeBar) {
    scanEyeBar(pixels, attribution, opts, out);
  }
  const area = pixels.w * pixels.h, coverage = area === ZERO ? ZERO : out.opaque / area;
  const spread = out.opaque === ZERO ? ZERO : out.max - out.min, coreShare = out.opaque === ZERO ? ZERO : out.core.length / out.opaque;
  const findings: ArtHealthAnyFinding[] = [];
  if (out.colours.size > maxColours) {
    findings.push(warn("paletteCount", "Sprite uses more distinct colours than the palette limit.", out.spillOp, out.spill, out.colours.size, maxColours));
  }
  if (out.opaque > ZERO && spread < minSpread) {
    findings.push(warn("lumaContrast", "Sprite luminance spread is flat or muddy.", NONE, [], spread, minSpread));
  }
  if (coreShare > hotShare) {
    findings.push(warn("hotCore", "One bright cluster covers too much of the sprite.", out.coreOp, out.core, coreShare, hotShare));
  }
  if (out.bars.length > ZERO) {
    findings.push(warn("eyeBar", "Head band has one wide dark bar instead of separated eyes.", out.barOp, out.bars, out.runs, opts?.eyeBarMinRuns ?? ART_HEALTH_2_DEFAULTS.eyeBarMinRuns));
  }
  if ((opts?.checkCoverage ?? ART_HEALTH_2_DEFAULTS.checkCoverage) && out.opaque > ZERO && (coverage < ART_HEALTH_2_DEFAULTS.minCoverage || coverage > ART_HEALTH_2_DEFAULTS.maxCoverage)) {
    findings.push(warn("coverageBounds", "Silhouette coverage is too sparse or overfilled.", NONE, [], coverage, coverage < ART_HEALTH_2_DEFAULTS.minCoverage ? ART_HEALTH_2_DEFAULTS.minCoverage : ART_HEALTH_2_DEFAULTS.maxCoverage));
  }
  const metrics: ArtHealth2Metrics = { opaquePixels: out.opaque, paletteColors: out.colours.size, lumaSpread: spread, hotCorePixels: out.core.length, hotCoreShare: coreShare, canvasCoverage: coverage, eyeBarRuns: out.runs };
  return { ok: findings.every((f) => f.severity === "info"), width: pixels.w, height: pixels.h, findings, metrics };
}

/** Unified Art Health: Part I findings followed by Part II findings. ok is false only when a finding is an error. */
export function lintArtHealth(pixels: ArtHealthPixels, attribution: OpAttribution, opts?: ArtHealthAllOptions): ArtHealthAllReport {
  const one = lintArtHealthI(pixels, attribution, opts), two = lintArtHealthII(pixels, attribution, opts);
  const findings: ArtHealthAnyFinding[] = [...one.findings, ...two.findings];
  return { ok: findings.every((f) => f.severity !== "error"), width: pixels.w, height: pixels.h, findings, metrics: { ...one.metrics, ...two.metrics } };
}
