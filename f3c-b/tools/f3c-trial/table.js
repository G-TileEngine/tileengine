/** F3c-T result table (plan § (i) metrics): drawn-frame ms percentiles, dropped frames against the measured panel interval and at 60 Hz, memory and build counters. Plain text the CEO pastes. */
                                                                                                                                   
/** A frame counts as dropped when its gap is over 1.5 measured panel intervals (`panel`), and dropped@60Hz is a gap over 25 ms, for ?cap=60 runs. */
export const DROP = { panel: 1.5, hz60: 25 }         ;
export const VARIANTS = ["0", "A", "C"]         , CONDS = ["still", "pan", "place"]         ;
/** The variants to run: 0 and C unless ?variants= names others (any of 0, A, C; run in that order). */
export const variantsOf = (param               )           => VARIANTS.filter((v) => (param ?? "0C").includes(v));
/** A condition runs until it has FLOOR drawn frames and its minimum time (and, for place, all ten placements), or until CAP_MS. */
export const FLOOR = 600, CAP_MS = 30_000;
export function ends(elMs        , frames        , minMs        , ready         , floor        , capMs        )                            {
  if (elMs >= capMs) return "capped";
  return elMs >= minMs && frames >= floor && ready ? "done" : "run";
}
/** Pan position 0..1 at elMs: a ping-pong across the map, one way every panMs, so the camera keeps moving for the whole condition. */
export const panK = (elMs        , panMs        )         => ((elMs / panMs) % 2 <= 1 ? (elMs / panMs) % 2 : 2 - ((elMs / panMs) % 2));
/** The measured panel interval: the median rAF gap of the 0 still row (the first row when 0 was not run). */
export const panelMs = (rows                )         => stats((rows.find((r) => r.variant === "0" && r.cond === "still") ?? rows[0])?.gaps ?? []).p50;
                                                                                                                                                                  
                                                                                                                                                                                                                                                                                                                                          
export function stats(ms                   )        {
  const s = [...ms].sort((a, b) => a - b), at = (q        )         => s[Math.min(s.length - 1, Math.floor(s.length * q))] ?? 0;
  return { n: s.length, p50: at(0.5), p95: at(0.95), p99: at(0.99), max: s[s.length - 1] ?? 0 };
}
export const dropped = (gaps                   , over        )         => gaps.filter((g) => g > over).length;
const f1 = (v        )         => v.toFixed(1);
export function table(head        , rows                , mems                )         {
  const panel = panelMs(rows), lines = [head, `panel ${f1(panel)} ms (${panel > 0 ? Math.round(1000 / panel) : 0} Hz), the median rAF gap of 0 still; dropped = a gap over ${DROP.panel} x panel`, "variant cond  frames p50 p95 p99 max | dropped@panel dropped@60Hz of gaps flag"];
  for (const r of rows) {
    const s = stats(r.ms);
    lines.push(`${r.variant} ${r.cond} ${s.n} ${f1(s.p50)} ${f1(s.p95)} ${f1(s.p99)} ${f1(s.max)} | ${dropped(r.gaps, DROP.panel * panel)} ${dropped(r.gaps, DROP.hz60)} of ${r.gaps.length}${r.capped && s.n < FLOOR ? " CAPPED-30s-UNDER-600" : ""}`);
  }
  lines.push("variant canvasMB layerMB builds layerBuilds heapMB firstDrawMs chunkRebuildMs contextLost");
  for (const m of mems) lines.push(`${m.variant} ${f1(m.mb)} ${f1(m.layerMb)} ${m.builds} ${m.layerBuilds} ${m.heapMb === null ? "n/a" : f1(m.heapMb)} ${f1(m.firstMs)} ${m.chunkMs === null ? "-" : f1(m.chunkMs)} ${m.lost ? "yes" : "no"}`);
  for (const m of mems.filter((v)                                                                  => typeof v.coldMs === "number" && typeof v.warmMs === "number")) {
    lines.push(`${m.variant} rebuild: cold ${f1(m.coldMs)} ms (first placement), worst warm ${f1(m.warmMs)} ms (the rest); chunkRebuildMs is the worst of all (F3c-T3)`);
  }
  lines.push("Android graphics memory: read it from the phone's developer options (not visible to a page)");
  return lines.join("\n");
}
