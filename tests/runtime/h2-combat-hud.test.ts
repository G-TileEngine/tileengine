import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fitView, shakeCam, snapCamera, steadyUi, type DrawList } from "../../src/runtime/render/index.ts";
import { HUD_DEFAULTS, bakeUnitBust, planCombatHudLayout, resolveCtrTrack, resolveHudModel, type CombatHudState } from "../../tools/play-stage/combat-hud-model.ts";

describe("H2 Triple-A Combat HUD v2", () => {
  it("parameterizes CTR tracks for 1, 2, and 3 segments and clamps out-of-range values", () => {
    for (const maxCtr of [1, 2, 3] as const) {
      const t = resolveCtrTrack({ ctr: maxCtr - 1, maxCtr });
      assert.deepEqual([t.maxCtr, t.segments.length, t.segments.filter((s) => s.filled).length], [maxCtr, maxCtr, maxCtr - 1]);
      assert.ok(t.gapPx >= 1 && t.gapPx <= 2 && t.segments.every((s) => s.widthPx > 0));
    }
    assert.deepEqual([resolveCtrTrack({ ctr: -4, maxCtr: 0 }).maxCtr, resolveCtrTrack({ ctr: 9, maxCtr: 7 }).maxCtr], [HUD_DEFAULTS.minCtr, HUD_DEFAULTS.maxCtrCap]);
    assert.deepEqual([resolveCtrTrack(undefined).ctr, resolveCtrTrack(undefined).maxCtr], [HUD_DEFAULTS.maxCtr, HUD_DEFAULTS.maxCtr]);
  });

  it("omits unused generic slots and supports readOnly off-turn Kestrel profiles", () => {
    const minimal: CombatHudState = { unitId: "arbiter", unitName: "Knight", waveLabel: "W1/1", speed: 1, paused: false, resources: [{ id: "hp", label: "HP", shape: "orb", tone: "ruby", value: 40, max: 50 }], skills: [{ id: "iaido", label: "SLASH" }] };
    const m = resolveHudModel(minimal);
    assert.deepEqual([m.readOnly, m.orbs.length, m.segments.length, m.bars.length, m.companion], [false, 1, 0, 0, null]);
    const kestrel: CombatHudState = { unitId: "kestrel", unitName: "Kestrel", waveLabel: "W1/2", speed: 1, paused: false, readOnly: true, resources: [{ id: "hp", label: "HP", shape: "orb", tone: "ruby", value: 90, max: 90 }, { id: "ctr", label: "CTR", shape: "segments", tone: "amber", value: 1, max: 1 }, { id: "ult", label: "ULT", shape: "bar", tone: "ult", value: 60, max: 100 }], companion: { id: "arbiter", name: "Arbiter", hp: 120, maxHp: 120 }, skills: [{ id: "blast", label: "BLAST" }, { id: "wire", label: "WIRE", cost: 20 }, { id: "shield", label: "SHIELD", cost: 15 }, { id: "orbit", label: "ORBIT", emphasis: "ult" }] };
    const km = resolveHudModel(kestrel);
    assert.deepEqual([km.readOnly, km.segments[0]?.track.maxCtr, km.companion?.id, km.bars.length], [true, 1, "arbiter", 1]);
    assert.deepEqual([bakeUnitBust("arbiter").w, bakeUnitBust("kestrel").h], [32, 32]);
  });

  it("keeps band ui draw commands steady via steadyUi during camera shake", () => {
    const fit = fitView(360, 800, 2, 32, 32);
    const base = snapCamera(0, 0, 2);
    const shaken = shakeCam(base, 6, -4, 256, 192, fit);
    const dx = shaken.devX - base.devX;
    const dy = shaken.devY - base.devY;
    assert.ok(dx !== 0 || dy !== 0);
    const raw: DrawList = { dueMs: 16, cmds: [{ band: "base", sheet: "cd:arbiter", sx: 0, sy: 0, sw: 32, sh: 32, dx: 64 - dx, dy: 96 - dy, dw: 64, dh: 64, op: "normal", flipX: false }, { band: "ui", sheet: "hud:plate", sx: 0, sy: 0, sw: 32, sh: 32, dx: 12 - dx, dy: 12 - dy, dw: 64, dh: 64, op: "normal", flipX: false }] };
    const fixed = steadyUi(raw, dx, dy);
    assert.deepEqual([fixed.cmds[1]?.dx, fixed.cmds[1]?.dy, fixed.cmds[0]?.dx], [12, 12, 64 - dx]);
  });

  it("holds >=44 CSS px hitboxes with 0 overlap and 0 overflow on 360x800 and 390x844", () => {
    for (const [w, h] of [[360, 800], [390, 844]] as const) {
      const lay = planCombatHudLayout(w, h, ["blast", "wire", "shield", "orbit"]);
      assert.equal(lay.buttons.length, 7);
      for (const b of lay.buttons) {
        assert.ok(b.w >= 44 && b.h >= 44 && b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h, w + "x" + h + " " + b.id);
      }
      for (let i = 0; i < lay.buttons.length; i += 1) {
        for (let j = i + 1; j < lay.buttons.length; j += 1) {
          const a = lay.buttons[i];
          const b = lay.buttons[j];
          assert.ok(a !== undefined && b !== undefined);
          assert.equal(a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y, false, a.id + " vs " + b.id);
        }
      }
    }
  });
});
