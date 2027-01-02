                                                                        
import { DROP_PCT, dropOk, dropText } from "../f3c-b-trial/gate.js";
import { DROP, dropped, stats } from "../f3c-trial/table.js";

/** W-2t pure model: 4-direction walking loop on the one shared clock (Law 19), browser label, and F3c-b2t timing readout formatter. */
export const GATE = { p95Ms: 8.3, droppedPct: DROP_PCT, probeP50Ms: 2.0, setupMs: 8.0 }         ;
export const ASSET_ID = "synth_walker", LEG_MS = 480;
const ZERO = 0, ONE = 1, TWO = 2, EMPTY = "", DEF_DIR = "E"         , ZERO_PAIR                            = [0, 0];
const DIRS                                     = ["E", "S", "W", "N"];
const DELTA                                         = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const CORNERS                                         = [[0, 0], [1, 0], [1, 1], [0, 1]];

                                          
                                                                                                            
                                                                                                                                                                              
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   

export const browserLabel = (ua        )                               => (/;\s*wv\)/.test(ua) ? "Android WebView" : "Chrome");

export function buildClipDoc(base     )      {
  const clips = base["clips"]                       , wd = clips["walk_down"]       ;
  return { ...base, clips: { ...clips, walk_right: structuredClone(wd), walk_left: structuredClone(wd), walk_up: structuredClone(wd) } };
}

export function walkUnitsAt(specs                         , cols        , rows        , tMs        )              {
  const maxC = Math.max(ONE, cols - TWO), maxR = Math.max(ONE, rows - TWO);
  return specs.map((u, idx) => {
    const phase = (Math.max(ZERO, tMs) + idx * LEG_MS) % (LEG_MS * DIRS.length), leg = Math.floor(phase / LEG_MS) % DIRS.length, frac = (phase % LEG_MS) / LEG_MS;
    const c0 = Math.max(ONE, Math.min(maxC - ONE, u.at.c - ONE)), r0 = Math.max(ONE, Math.min(maxR - ONE, u.at.r - ONE));
    const [cx, cy] = CORNERS[leg] ?? ZERO_PAIR, [dx, dy] = DELTA[leg] ?? ZERO_PAIR, facing = DIRS[leg] ?? DEF_DIR;
    return { id: u.id, sprite: ASSET_ID, at: { c: c0 + cx, r: r0 + cy }, offset: { dx: dx * frac, dy: dy * frac }, facing, alive: true, action: "move" };
  });
}

const f1 = (v        )         => v.toFixed(1);

export function formatReadout(d              )         {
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
