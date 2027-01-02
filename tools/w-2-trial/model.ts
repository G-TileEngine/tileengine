import type { SceneUnit } from "../../src/runtime/scene/world-scene.ts";
import { DROP_PCT, dropOk, dropText } from "../f3c-b-trial/gate.ts";
import { DROP, dropped, stats } from "../f3c-trial/table.ts";

/** W-2t pure model: 4-direction walking loop on the one shared clock (Law 19), browser label, and F3c-b2t timing readout formatter. */
export const GATE = { p95Ms: 8.3, droppedPct: DROP_PCT, probeP50Ms: 2.0, setupMs: 8.0 } as const;
export const ASSET_ID = "synth_walker", LEG_MS = 480;
const ZERO = 0, ONE = 1, TWO = 2, EMPTY = "", DEF_DIR = "E" as const, ZERO_PAIR: readonly [number, number] = [0, 0];
const DIRS: readonly ("E" | "S" | "W" | "N")[] = ["E", "S", "W", "N"];
const DELTA: readonly (readonly [number, number])[] = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const CORNERS: readonly (readonly [number, number])[] = [[0, 0], [1, 0], [1, 1], [0, 1]];

export type Doc = Record<string, unknown>;
export type WalkUnitSpec = { readonly id: string; readonly at: { readonly c: number; readonly r: number } };
export type WalkMapDoc = { readonly cols: number; readonly rows: number; readonly tile: { readonly w: number; readonly h: number }; readonly units: readonly WalkUnitSpec[] };
export type ReadoutInput = { readonly browser: string; readonly ua: string; readonly dpr: number; readonly boardW: number; readonly boardH: number; readonly s: number; readonly panelMs: number; readonly frames: number; readonly ms: readonly number[]; readonly gaps: readonly number[]; readonly probeMs: readonly number[]; readonly setupWorstMs: number; readonly ctxMs: number; readonly firstGradedMs: number; readonly capped: boolean; readonly packedFrames: number };

export const browserLabel = (ua: string): "Android WebView" | "Chrome" => (/;\s*wv\)/.test(ua) ? "Android WebView" : "Chrome");

export function buildClipDoc(base: Doc): Doc {
  const clips = base["clips"] as Record<string, Doc>, wd = clips["walk_down"] as Doc;
  return { ...base, clips: { ...clips, walk_right: structuredClone(wd), walk_left: structuredClone(wd), walk_up: structuredClone(wd) } };
}

export function walkUnitsAt(specs: readonly WalkUnitSpec[], cols: number, rows: number, tMs: number): SceneUnit[] {
  const maxC = Math.max(ONE, cols - TWO), maxR = Math.max(ONE, rows - TWO);
  return specs.map((u, idx) => {
    const phase = (Math.max(ZERO, tMs) + idx * LEG_MS) % (LEG_MS * DIRS.length), leg = Math.floor(phase / LEG_MS) % DIRS.length, frac = (phase % LEG_MS) / LEG_MS;
    const c0 = Math.max(ONE, Math.min(maxC - ONE, u.at.c - ONE)), r0 = Math.max(ONE, Math.min(maxR - ONE, u.at.r - ONE));
    const [cx, cy] = CORNERS[leg] ?? ZERO_PAIR, [dx, dy] = DELTA[leg] ?? ZERO_PAIR, facing = DIRS[leg] ?? DEF_DIR;
    return { id: u.id, sprite: ASSET_ID, at: { c: c0 + cx, r: r0 + cy }, offset: { dx: dx * frac, dy: dy * frac }, facing, alive: true, action: "move" };
  });
}

const f1 = (v: number): string => v.toFixed(1);

export function formatReadout(d: ReadoutInput): string {
  const f = stats(d.ms), g = d.gaps.slice(ONE), drop = dropped(g, DROP.panel * d.panelMs), probeP50 = d.probeMs.length === ZERO ? null : stats(d.probeMs).p50;
  const setupOk = d.setupWorstMs <= GATE.setupMs, pass = f.p95 <= GATE.p95Ms && dropOk(drop, d.frames) && (probeP50 === null || probeP50 <= GATE.probeP50Ms) && setupOk && !d.capped && d.frames > ZERO;
  const hz = d.panelMs > ZERO ? Math.round(1000 / d.panelMs) : ZERO;
  return [
    `W-2t · ${d.browser} · ${d.ua.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${d.dpr} · board ${d.boardW}x${d.boardH} s ${d.s} · packed frames ${d.packedFrames}`,
    `gates: frame p95 <= ${GATE.p95Ms} ms, dropped <= ${GATE.droppedPct}%, probe p50 <= ${GATE.probeP50Ms} ms, setup (excl. context & first graded) <= ${GATE.setupMs} ms · panel ${f1(d.panelMs)} ms (${hz} Hz)`,
    `setup frames: context ${f1(d.ctxMs)} ms (excluded), first graded ${f1(d.firstGradedMs)} ms (excluded), worst other setup frame ${f1(d.setupWorstMs)} ms ${setupOk ? "PASS" : "FAIL"}`,
    `walk ${d.frames} | frame p50 ${f1(f.p50)} p95 ${f1(f.p95)} max ${f1(f.max)} | probe p50 ${probeP50 === null ? "n/a" : f1(probeP50)} ms | dropped ${dropText(drop, d.frames)} | ${pass ? "PASS" : "FAIL"}${d.capped ? " CAPPED" : EMPTY}`,
  ].join("\n");
}
