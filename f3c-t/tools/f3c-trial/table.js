/** F3c-T result table (plan § (i) metrics): drawn-frame ms percentiles, dropped frames at 120 Hz and 60 Hz, memory and build counters. Plain text the CEO pastes. */
                                                                                                                                   
/** A frame counts as dropped when its gap is over 1.5 panel frames: 12.5 ms at 120 Hz (8.3 ms), 25 ms at 60 Hz. */
export const DROP = { hz120: 12.5, hz60: 25 }         ;
export const VARIANTS = ["0", "A", "C"]         , CONDS = ["still", "pan", "place"]         ;
                                                                                                                                        
                                                                                                                                                                                                                                                                        
export function stats(ms                   )        {
  const s = [...ms].sort((a, b) => a - b), at = (q        )         => s[Math.min(s.length - 1, Math.floor(s.length * q))] ?? 0;
  return { n: s.length, p50: at(0.5), p95: at(0.95), p99: at(0.99), max: s[s.length - 1] ?? 0 };
}
export const dropped = (gaps                   , over        )         => gaps.filter((g) => g > over).length;
const f1 = (v        )         => v.toFixed(1);
export function table(head        , rows                , mems                )         {
  const lines = [head, "variant cond  frames p50 p95 p99 max | dropped@120Hz dropped@60Hz of gaps"];
  for (const r of rows) {
    const s = stats(r.ms);
    lines.push(`${r.variant} ${r.cond} ${s.n} ${f1(s.p50)} ${f1(s.p95)} ${f1(s.p99)} ${f1(s.max)} | ${dropped(r.gaps, DROP.hz120)} ${dropped(r.gaps, DROP.hz60)} of ${r.gaps.length}`);
  }
  lines.push("variant canvasMB layerMB builds layerBuilds heapMB firstDrawMs chunkRebuildMs contextLost");
  for (const m of mems) lines.push(`${m.variant} ${f1(m.mb)} ${f1(m.layerMb)} ${m.builds} ${m.layerBuilds} ${m.heapMb === null ? "n/a" : f1(m.heapMb)} ${f1(m.firstMs)} ${m.chunkMs === null ? "-" : f1(m.chunkMs)} ${m.lost ? "yes" : "no"}`);
  lines.push("Android graphics memory: read it from the phone's developer options (not visible to a page)");
  return lines.join("\n");
}
