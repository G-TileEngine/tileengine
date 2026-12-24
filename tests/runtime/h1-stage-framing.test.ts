import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { STYLE_BIBLE, bakeRoofForeground, bakeTempleEaves } from "../../src/runtime/render/index.ts";
import { COMBAT_DEMO_STAGE, COMBAT_DEMO_UNITS, createCombatDemo } from "../../tools/play-stage/combat-demo.ts";
import { DPAD_DIRS, STAGE_FRAME, createFrameCache, planStageFrame } from "../../tools/play-stage/stage-frame.ts";

describe("H1 Style B Full-Screen Stage Framing", () => {
  it("uses 32x32 native tiles and crisp integer NN scale with zero dead bottom void on 390x844 and 360x800", () => {
    assert.deepEqual([COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH], [32, 32]);
    for (const [devW, devH, wantS, wantW, wantH] of [
      [1170, 2532, 6, 195, 422],
      [390, 844, 2, 195, 422],
      [1080, 2400, 6, 180, 400],
      [360, 800, 2, 180, 400],
    ] as const) {
      const f = planStageFrame(devW, devH, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH);
      assert.deepEqual([f.s, f.artW, f.artH, f.orientation, f.bleedX], [wantS, wantW, wantH, "corridor", COMBAT_DEMO_STAGE.cols * COMBAT_DEMO_STAGE.tileW > wantW]);
      assert.equal(f.eavesH + COMBAT_DEMO_STAGE.rows * COMBAT_DEMO_STAGE.tileH + f.roofH, f.artH);
      assert.equal(f.camY, -f.eavesH);
    }
  });

  it("drives corridor bleed from camera focus and falls back to vertical when aspect requires it", () => {
    const left = planStageFrame(1170, 2532, 8, 6, 32, 32, 16);
    const right = planStageFrame(1170, 2532, 8, 6, 32, 32, 240);
    assert.ok(left.camX === 0 && right.camX === 256 - right.artW && right.camX > left.camX);
    const tall = planStageFrame(960, 2400, 8, 6, 32, 32);
    const forced = planStageFrame(1170, 2532, 8, 6, 32, 32, undefined, "vertical");
    assert.deepEqual([tall.orientation, forced.orientation], ["vertical", "vertical"]);
    const wide = planStageFrame(2532, 1170, 8, 6, 32, 32);
    assert.equal(wide.bleedX, false);
  });

  it("caches static temple eaves and roof foreground layers with bounded memory (Law 13) and zero per-frame rebake", () => {
    const cache = createFrameCache();
    const a = cache.eaves(264, 114, "corridor");
    const b = cache.eaves(264, 114, "corridor");
    assert.equal(a.px, b.px);
    for (let i = 0; i < 8; i += 1) {
      cache.roof(200 + i, 100, i % 2 === 0 ? "corridor" : "vertical");
    }
    assert.ok(cache.size() <= STAGE_FRAME.cacheMax);
    const eaves = bakeTempleEaves(256, 110, "corridor");
    const vert = bakeTempleEaves(195, 110, "vertical");
    const roof = bakeRoofForeground(256, 120, "corridor");
    assert.ok(eaves.data.some((v, i) => i % 4 === 0 && v === STYLE_BIBLE.accentCrimson[0]));
    assert.ok(vert.data.some((v, i) => i % 4 === 0 && v === STYLE_BIBLE.accentCyan[0]));
    assert.equal(roof.data[(roof.h - 1) * roof.w * 4 + 3], 255);
  });

  it("attaches cached eaves/roof layers to Combat Demo scenes and steps Arbiter in Roam mode", () => {
    const demo = createCombatDemo();
    const f = planStageFrame(1170, 2532, 8, 6, 32, 32, demo.focusX());
    const s1 = demo.scene(100, f).scene;
    assert.ok(s1.overlays.some((o) => o.sheet.id.startsWith("cd:eaves:")));
    assert.ok(s1.overlays.some((o) => o.sheet.id.startsWith("cd:roof:")));
    assert.equal(demo.cacheSize(), 2);
    demo.scene(200, f);
    assert.equal(demo.cacheSize(), 2);
    const before = demo.focusX();
    assert.equal(demo.stepRoam(1, 0), true);
    assert.notEqual(demo.focusX(), before);
    assert.deepEqual(DPAD_DIRS.map((d) => d.dir), ["N", "W", "E", "S"]);
  });
  it("fills the full viewport width and keeps all 4 idle unit tiles inside [0, artW] at the live 360x800, 1080x2400, 390x844 and 1170x2532 sizes on corridor and vertical framing", () => {
    const { cols, rows, tileW, tileH } = COMBAT_DEMO_STAGE, demo = createCombatDemo();
    for (const [devW, devH] of [[360, 800], [1080, 2400], [390, 844], [1170, 2532]] as const) {
      for (const prefer of ["corridor", "vertical"] as const) {
        const f = planStageFrame(devW, devH, cols, rows, tileW, tileH, demo.focusX(), prefer), tag = devW + "x" + devH + " " + prefer;
        assert.equal(f.orientation, prefer, tag);
        assert.ok(f.artW <= cols * tileW && f.bleedX, tag + " artW " + f.artW + " mapW " + cols * tileW);
        for (const u of COMBAT_DEMO_UNITS) {
          const x0 = u.at.c * tileW - f.camX;
          assert.ok(x0 >= 0 && x0 + tileW <= f.artW, tag + " " + u.id + " tile x " + x0 + ".." + (x0 + tileW) + " artW " + f.artW);
        }
      }
    }
  });
});
