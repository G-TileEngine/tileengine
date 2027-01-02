import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { build, SYNTHETIC_CLIPS, WALK_MAP } from "../../tools/w-2-trial/build.ts";
import { browserLabel, formatReadout, walkUnitsAt } from "../../tools/w-2-trial/model.ts";

const ZERO = 0;

test("W-2t build packages walk-map and synthetic-clips by reference, loads trial before page, and writes trial.json", () => {
  const out = mkdtempSync(join(tmpdir(), "w2t-build-"));
  try {
    const body = build(out, "0".repeat(40)), meta = JSON.parse(body) as { fixtures: { walkMap: string; syntheticClips: string }; files: Record<string, string> };
    const html = readFileSync(join(out, "index.html"), "utf8"), files = readFileSync(join(out, "project/files.js"), "utf8");
    assert.deepEqual([meta.fixtures.walkMap, meta.fixtures.syntheticClips], [WALK_MAP, SYNTHETIC_CLIPS]);
    assert.equal(html.includes('data-game="project/files.js"') && html.indexOf("tools/w-2-trial/trial.js") < html.indexOf("tools/play-stage/page.js"), true);
    assert.equal(files.includes("walk-map.json") && files.includes("synthetic-clips.json") && typeof meta.files["tools/w-2-trial/trial.js"] === "string", true);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});

test("W-2t walking loop covers all four directions on the one shared clock with no timers", () => {
  const specs = [{ id: "walker", at: { c: 2, r: 2 } }, { id: "striker", at: { c: 4, r: 2 } }] as const;
  assert.deepEqual([ZERO, 480, 960, 1440].map((t) => walkUnitsAt(specs, 6, 4, t)[ZERO]?.facing), ["E", "S", "W", "N"]);
  const mid = walkUnitsAt(specs, 6, 4, 240);
  assert.equal(mid[ZERO]?.action === "move" && (mid[ZERO]?.offset?.dx ?? ZERO) > ZERO && mid[ZERO]?.facing !== mid[1]?.facing, true);
});

test("W-2t readout formats frames, p95, dropped count/pct, probe p50, setup frames, and browser label", () => {
  assert.deepEqual([browserLabel("Mozilla/5.0 (Linux; Android 14; NX769J; wv) AppleWebKit/537.36"), browserLabel("Mozilla/5.0 (Linux; Android 14; SM-G998B) Chrome/131.0")], ["Android WebView", "Chrome"]);
  const text = formatReadout({ browser: "Android WebView", ua: "Mozilla/5.0 (Linux; Android 14; NX769J; wv)", dpr: 3, boardW: 1080, boardH: 2400, s: 6, panelMs: 16.7, frames: 600, ms: Array.from({ length: 600 }, () => 3.2), gaps: Array.from({ length: 600 }, () => 16.7), probeMs: [1.1, 1.2, 1.3], setupWorstMs: 4.5, ctxMs: 18.0, firstGradedMs: 6.2, capped: false, packedFrames: 3 });
  assert.equal(text.includes("Android WebView") && text.includes("walk 600") && text.includes("p95 3.2") && text.includes("probe p50 1.2") && text.includes("dropped 0/600 0.0%") && text.includes("worst other setup frame 4.5 ms PASS") && text.includes("PASS"), true);
});
