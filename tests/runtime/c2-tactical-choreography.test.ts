import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { FEEL, STYLE_BIBLE, bakeAfterimage, bakeCalloutBadge, bakeInkFlash, bakeMidnightStage, bakeRainFrame, shakeAt, stopMs, type Overlay, type Pixels, type Rgba } from "../../src/runtime/render/index.ts";
import { createCombatCues } from "../../src/runtime/scene/combat-cues.ts";
import { COMBAT_DEMO_MOVES, COMBAT_DEMO_STAGE, COMBAT_DEMO_UNITS, createCombatDemo } from "../../tools/play-stage/combat-demo.ts";
const hasRgba = (px: Pixels, rgba: Rgba): boolean => {
  for (let i = 0; i < px.data.length; i += 4) {
    if (px.data[i] === rgba[0] && px.data[i + 1] === rgba[1] && px.data[i + 2] === rgba[2] && px.data[i + 3] === rgba[3]) return true;
  }
  return false;
};
describe("C2 Tactical Choreography & Combat Demo Preset", () => {
  it("supports stopCritMaxMs 320, keeps stopMaxMs 150 / stopFlashMs 50, and adds bounded diag shake", () => {
    assert.deepEqual([FEEL.stopCritMaxMs, stopMs(400, 16, false, false, false), stopMs(400, 16, false, true, true), stopMs(400, 16, false, false, true), stopMs(400, 16, true, false, true)], [320, 150, 50, 320, 0]);
    const s0 = shakeAt([{ at: 100, px: 3, ms: 200, dx: 1, dy: 1, seed: 7, dir: "diag" }], 100), s1 = shakeAt([{ at: 100, px: 3, ms: 200, dx: 1, dy: 1, seed: 7, dir: "diag" }], 130);
    assert.deepEqual([s0.x, s0.y], [3, 3]);
    assert.ok(s1.x < 0 && s1.y < 0 && Math.abs(s1.x) <= FEEL.shakeMax && Math.abs(s1.y) <= FEEL.shakeMax);
  });
  it("triggers 90 ms #0C0A24 a225 inkflash pausing rain and caps dash/blink afterimages at 4 per unit", () => {
    const cues = createCombatCues();
    cues.spawnAfterimages("u1", { c: 1, r: 3 }, { c: 5, r: 3 }, 16, 16, 1000, false, 9);
    cues.spawnAfterimages("u2", { c: 1, r: 2 }, { c: 4, r: 2 }, 16, 16, 1000, true, 4);
    assert.deepEqual([cues.afterimageCount("u1"), cues.afterimageCount("u2")], [4, 0]);
    cues.armImpact({ actionId: "crit1", atMs: 1000, targetId: "e1", at: { c: 4, r: 3 }, valBefore: 148, valAfter: 0, maxVal: 240, amount: 148, badge: "CRIT!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true, chain: "post-impact" });
    cues.flushImpact("crit1", 1000, false, "full");
    assert.deepEqual([cues.inkFlashActive(1000), cues.inkFlashActive(1089), cues.inkFlashActive(1090)], [true, true, false]);
    const ovDuring = cues.overlays([], new Map(), "me", 16, 16, 1020, { cols: 8, rows: 6, rain: true }), ovAfter = cues.overlays([], new Map(), "me", 16, 16, 1120, { cols: 8, rows: 6, rain: true });
    assert.deepEqual([ovDuring.some((o) => o.sheet.id.startsWith("cc:ink:")), ovDuring.some((o) => o.sheet.id.startsWith("cc:rain:")), ovAfter.some((o) => o.sheet.id.startsWith("cc:rain:"))], [true, false, true]);
  });
  it("bakes midnight-indigo rain stage, 3-accent palette, rain streaks, inkflash, and stepped halos with zero blur", () => {
    const stage = bakeMidnightStage(8, 6, 16, 16);
    assert.ok(hasRgba(stage, STYLE_BIBLE.stageBg) && hasRgba(stage, STYLE_BIBLE.tileA) && hasRgba(stage, STYLE_BIBLE.tileB));
    assert.ok(hasRgba(stage, STYLE_BIBLE.accentCyan) && hasRgba(stage, STYLE_BIBLE.accentGold) && hasRgba(stage, STYLE_BIBLE.accentCrimson));
    assert.ok(hasRgba(bakeInkFlash(16, 16), STYLE_BIBLE.inkFlash) && hasRgba(bakeRainFrame(128, 96, 1), STYLE_BIBLE.rain) && bakeAfterimage(16, 16, 0).data.some((v) => v > 0));
  });
  it("runs the data-only Combat Demo preset with Arbiter V2-B, Ghost Kestrel, and 2 enemies through all choreography beats", () => {
    assert.deepEqual([COMBAT_DEMO_UNITS.filter((u) => u.side === "foe").length, COMBAT_DEMO_UNITS.filter((u) => u.control === "player").length, COMBAT_DEMO_MOVES.length, COMBAT_DEMO_STAGE.cols], [2, 2, 5, 8]);
    const demo = createCombatDemo(false, "full");
    assert.deepEqual([demo.trigger("tripwire", 100), demo.trapActive, demo.trigger("iaido", 200), demo.trigger("dash-through", 300), demo.trapActive, demo.cues.afterimageCount("arbiter")], [true, true, true, true, false, 4]);
    assert.equal(demo.trigger("crit-ko", 500), true);
    assert.deepEqual([demo.scene(520).rainPaused, demo.cues.hitStopMs(500), demo.units.find((u) => u.id === "ronin-1")?.alive], [true, 320, false]);
    assert.deepEqual([demo.trigger("execution", 900), demo.units.find((u) => u.id === "ronin-2")?.alive], [true, false]);
    const cols = COMBAT_DEMO_STAGE.cols, stageW = cols * COMBAT_DEMO_STAGE.tileW, inside = (o: Overlay): boolean => o.x >= 0 && o.x + o.sheet.fw <= stageW, fit = createCombatDemo(false, "full"), cues = createCombatCues();
    fit.trigger("execution", 900);
    const badges = fit.scene(950).scene.overlays.filter((o) => o.sheet.id.startsWith("cc:bdg:EXECUTION!")), exec = bakeCalloutBadge("EXECUTION!", true, 1);
    assert.deepEqual([stageW, bakeCalloutBadge("EXECUTION!", true).w > stageW, badges.length, badges.every(inside), badges[0]?.sheet.id, badges[0]?.sheet.fw, badges[0]?.sheet.fh], [256, false, 1, true, "cc:bdg:EXECUTION!:1", exec.w, exec.h]);
    for (const c of [0, 1, 6, 7]) {
      cues.armImpact({ actionId: `edge${c}`, atMs: 1000, impactMs: 0, targetId: `t${c}`, at: { c, r: 3 }, valBefore: 10, valAfter: 5, maxVal: 10, amount: 5, badge: c % 2 === 0 ? "EXECUTION!" : "STUNNED!", plated: true });
      cues.flushImpact(`edge${c}`, 1000, false, "full");
    }
    const edge = cues.overlays([], new Map(), "me", 16, 16, 1010, { cols, rows: 6 }).filter((o) => o.sheet.id.startsWith("cc:bdg:") || o.sheet.id.startsWith("cc:pop:"));
    assert.deepEqual([edge.length, edge.every(inside)], [8, true]);
    const pops = fit.scene(950).scene.overlays.filter((o) => o.sheet.id.startsWith("cc:pop:-210")), wide = createCombatCues();
    wide.armImpact({ actionId: "wide", atMs: 1000, impactMs: 0, targetId: "w", at: { c: 13, r: 3 }, valBefore: 4, valAfter: 3, maxVal: 4, amount: 1 });
    wide.flushImpact("wide", 1000, false, "full");
    const at14 = wide.overlays([], new Map(), "me", 16, 16, 1010, { cols: 14, rows: 18 }).find((o) => o.sheet.id.startsWith("cc:pop:-1")), noStage = wide.overlays([], new Map(), "me", 16, 16, 1010).find((o) => o.sheet.id.startsWith("cc:pop:-1"));
    assert.deepEqual([pops.length, pops.every((o) => o.y >= 0 && inside(o)), at14 !== undefined && at14.x > 128 && at14.x + at14.sheet.fw <= 224, noStage?.x], [1, true, true, 13 * 16 + Math.round((16 - (noStage?.sheet.fw ?? 0)) / 2)]);
  });
  it("enforces EA r3 boundary and zero shadowBlur in combat-demo and pixel-ui", () => {
    const demoSrc = readFileSync(new URL("../../tools/play-stage/combat-demo.ts", import.meta.url), "utf8"), uiSrc = readFileSync(new URL("../../src/runtime/render/pixel-ui.ts", import.meta.url), "utf8");
    assert.deepEqual([/shadowBlur|Gaussian/i.test(demoSrc), /shadowBlur|Gaussian/i.test(uiSrc)], [false, false]);
  });
});
