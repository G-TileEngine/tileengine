import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { FULLSCREEN_UNAVAILABLE, PAUSE_CLOSED, advancePhase, pauseReduce, planPauseSheetLayout, planRoamDpadLayout, requestStageFullscreen, roamHudView, roamStep, roamTapPath, roamWalkPose } from "../../tools/play-stage/roam-afterglow.ts";
import { planCombatHudLayout, type HudRect } from "../../tools/play-stage/combat-hud-model.ts";

const overlaps = (a: HudRect, b: HudRect): boolean => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const inside = (b: HudRect, w: number, h: number): boolean => b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h;

describe("H4a Afterglow Free Roam, D-pad and Pause/Settings sheet", () => {
  it("moves combat -> AREA CLEAR (800 ms) -> roam only once the final wave is cleared", () => {
    assert.deepEqual(advancePhase("combat", 1, 0, 1000, 0), { phase: "combat", clearAtMs: 0 });
    assert.deepEqual(advancePhase("combat", 2, 1, 1000, 0), { phase: "combat", clearAtMs: 0 });
    const clear = advancePhase("combat", 2, 0, 1000, 0);
    assert.deepEqual(clear, { phase: "area-clear", clearAtMs: 1000 });
    assert.equal(advancePhase(clear.phase, 2, 0, 1799, clear.clearAtMs).phase, "area-clear");
    assert.equal(advancePhase(clear.phase, 2, 0, 1800, clear.clearAtMs).phase, "roam");
    assert.equal(advancePhase("roam", 2, 0, 9000, 1000).phase, "roam");
    const view = roamHudView(120, 120, 0);
    assert.deepEqual([view.waveLabel, view.resources.map((r) => r.label), view.resources.some((r) => r.id === "ctr")], ["ROAM", ["HP", "ULT"], false]);
  });
  it("steps the Free Roam D-pad within bounds and off alive units, and paths tap-to-move onto empty tiles", () => {
    const blocked = [{ c: 2, r: 4 }];
    assert.deepEqual([roamStep({ c: 1, r: 3 }, 1, 0, 8, 6, blocked), roamStep({ c: 1, r: 3 }, 1, 1, 8, 6, blocked), roamStep({ c: 0, r: 3 }, -1, 0, 8, 6, blocked), roamStep({ c: 1, r: 1 }, 0, -1, 8, 6, blocked), roamStep({ c: 7, r: 5 }, 0, 1, 8, 6, blocked)], [{ c: 2, r: 3 }, null, null, null, null]);
    assert.deepEqual(roamTapPath({ c: 1, r: 3 }, { c: 4, r: 4 }, 8, 6, blocked), [{ c: 1, r: 3 }, { c: 2, r: 3 }, { c: 3, r: 3 }, { c: 4, r: 3 }, { c: 4, r: 4 }]);
    assert.deepEqual([roamTapPath({ c: 1, r: 3 }, { c: 2, r: 4 }, 8, 6, blocked), roamTapPath({ c: 1, r: 3 }, { c: 1, r: 3 }, 8, 6, blocked), roamTapPath({ c: 1, r: 3 }, { c: 3, r: 0 }, 8, 6, blocked)], [null, null, null]);
    const walk = { path: [{ c: 1, r: 3 }, { c: 2, r: 3 }, { c: 3, r: 3 }], startMs: 0, stepMs: 150 };
    assert.deepEqual([roamWalkPose(walk, 75), roamWalkPose(walk, 300)], [{ from: { c: 1, r: 3 }, to: { c: 2, r: 3 }, frac: 0.5, done: false }, { from: { c: 3, r: 3 }, to: { c: 3, r: 3 }, frac: 0, done: true }]);
  });
  it("tracks the Pause/Settings sheet and falls back calmly when fullscreen is missing or rejects", async () => {
    const open = pauseReduce(PAUSE_CLOSED, "open");
    assert.deepEqual([open.open, pauseReduce(open, "close").open], [true, false]);
    const armed = pauseReduce(open, "toggle-auto");
    assert.deepEqual([armed.autoFs, armed.armed, pauseReduce(armed, "auto-used").armed, pauseReduce(armed, "toggle-auto").armed], [true, true, false, false]);
    assert.equal(pauseReduce(open, "fs-failed").status, FULLSCREEN_UNAVAILABLE);
    assert.equal(pauseReduce(pauseReduce(open, "fs-failed"), "fs-ok").status, null);
    assert.equal(await requestStageFullscreen({ documentElement: {} }, true), FULLSCREEN_UNAVAILABLE);
    assert.equal(await requestStageFullscreen({ fullscreenEnabled: false, documentElement: { requestFullscreen: () => Promise.resolve() } }, true), FULLSCREEN_UNAVAILABLE);
    assert.equal(await requestStageFullscreen({ fullscreenEnabled: true, documentElement: { requestFullscreen: () => Promise.reject(new Error("denied")) } }, true), FULLSCREEN_UNAVAILABLE);
    let calls = 0;
    assert.equal(await requestStageFullscreen({ fullscreenEnabled: true, documentElement: { requestFullscreen: () => ((calls += 1), Promise.resolve()) } }, true), null);
    assert.equal(await requestStageFullscreen({ fullscreenEnabled: true, fullscreenElement: {}, documentElement: {}, exitFullscreen: () => Promise.reject(new Error("x")) }, false), FULLSCREEN_UNAVAILABLE);
    assert.equal(calls, 1);
  });
  it("keeps Free Roam D-pad arms >= 46x46 and Pause/Settings buttons >= 44x44 with 0 overlap and 0 overflow", () => {
    for (const [w, h] of [[360, 800], [390, 844]] as const) {
      const dpad = planRoamDpadLayout(w, h), pauseBtn = planCombatHudLayout(w, h).buttons.filter((b) => b.id === "pause"), sheet = planPauseSheetLayout(w, h);
      assert.equal(dpad.arms.length, 4);
      for (const arm of dpad.arms) {
        assert.ok(arm.w >= 46 && arm.h >= 46 && inside(arm, w, h));
      }
      const roamBoxes = [...dpad.arms, ...pauseBtn];
      for (const b of pauseBtn) assert.ok(b.w >= 44 && b.h >= 44);
      for (const b of sheet.buttons) assert.ok(b.w >= 44 && b.h >= 44 && inside(b, w, h));
      assert.ok(inside(sheet.sheet, w, h) && inside(dpad.pad, w, h));
      for (const boxes of [roamBoxes, [...sheet.buttons, sheet.qteSlot]]) {
        for (const [i, a] of boxes.entries()) {
          for (const b of boxes.slice(i + 1)) assert.equal(overlaps(a, b), false);
        }
      }
    }
  });
});
