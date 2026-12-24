import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { canvas2d } from "../../src/runtime/canvas/canvas2d.ts";
import { FEEL, chunkedList, fitView, playerPx, present, shakeAt, shakeCam, snapCamera, type DrawCmd, type Kick, type Overlay, type Pixels, type RenderScene } from "../../src/runtime/render/index.ts";
import { COMBAT_DEMO_STAGE, createCombatDemo, type DemoMoveId } from "../../tools/play-stage/combat-demo.ts";
import { FakeCanvas, type Raster } from "./canvas/fake-canvas.ts";
type Demo = ReturnType<typeof createCombatDemo>;
type Frame = { readonly view: FakeCanvas; readonly sc: RenderScene; readonly cmds: readonly DrawCmd[] };
type Box = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
const TILE = COMBAT_DEMO_STAGE.tileW, STAGE_W = COMBAT_DEMO_STAGE.cols * TILE, STAGE_H = COMBAT_DEMO_STAGE.rows * TILE, UNIT_IDS = ["cd:arbiter", "cd:kestrel", "cd:ronin-1", "cd:ronin-2"];
const pack = (px: Pixels, i: number): number => {
  const a = px.data[i * 4 + 3] ?? 0;
  if (a === 0) return 0;
  return (((a << 24) >>> 0) + ((px.data[i * 4] ?? 0) << 16) + ((px.data[i * 4 + 1] ?? 0) << 8) + (px.data[i * 4 + 2] ?? 0)) >>> 0;
};
const raster = (px: Pixels): Raster => ({ w: px.w, h: px.h, px: Uint32Array.from({ length: px.w * px.h }, (_, i) => pack(px, i)) });
const render = (demo: Demo, now: number): Frame => {
  const sc = demo.scene(now).scene, bank = new Map<string, Raster>();
  for (const id of [...sc.standing.map((u) => u.sheet.id), ...(sc.backdrop ?? []).map((b) => b.sheet.id), ...sc.overlays.map((o) => o.sheet.id)]) {
    const px = demo.pixels(id);
    if (px !== undefined) {
      bank.set(id, raster(px));
    }
  }
  const sized = (w: number, h: number): FakeCanvas => Object.assign(new FakeCanvas(), { width: w, height: h });
  const view = sized(STAGE_W, STAGE_H), makeCanvas = sized;
  const r = canvas2d(view, { images: (id) => bank.get(id), makeCanvas });
  const fit = fitView(STAGE_W, STAGE_H, 1, TILE, TILE), list = chunkedList(sc, fit, snapCamera(0, 0, 1), now, TILE);
  r.world(sc, 1);
  present(r, fit, list, "#101420");
  assert.equal(r.stats.missing, false);
  return { view, sc, cmds: list.cmds };
};
const unitPixels = (demo: Demo, f: Frame, id: string): { visible: number; distinct: number } => {
  const st = f.sc.standing.find((s) => s.sheet.id === id), px = demo.pixels(id), stage = demo.pixels("cd:stage");
  if (st === undefined || px === undefined || stage === undefined) return { visible: -1, distinct: 0 };
  let visible = 0, distinct = 0;
  for (let y = 0; y < TILE; y += 1) {
    for (let x = 0; x < TILE; x += 1) {
      const v = pack(px, y * TILE + (st.flipX === true ? TILE - 1 - x : x)), at = (st.r * TILE + y) * STAGE_W + st.c * TILE + x;
      if (v === 0 || v === pack(stage, at)) continue;
      distinct += 1;
      if (f.view.px[at] === v) {
        visible += 1;
      }
    }
  }
  return { visible, distinct };
};
const cmdPixels = (demo: Demo, f: Frame, c: DrawCmd): { visible: number; total: number } => {
  const px = demo.pixels(c.sheet);
  if (px === undefined) return { visible: -1, total: 0 };
  let visible = 0, total = 0;
  for (let y = 0; y < px.h; y += 1) {
    for (let x = 0; x < px.w; x += 1) {
      const v = pack(px, y * px.w + x), fx = c.dy + y, fy = c.dx + x;
      if (v === 0 || fx < 0 || fy < 0 || fx >= STAGE_H || fy >= STAGE_W) continue;
      total += 1;
      if (f.view.px[fx * STAGE_W + fy] === v) {
        visible += 1;
      }
    }
  }
  return { visible, total };
};
const boxOf = (o: Overlay): Box => ({ x: o.x, y: o.y, w: o.sheet.fw, h: o.sheet.fh });
const hits = (a: Box, b: Box): boolean => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const BEATS: readonly DemoMoveId[] = ["tripwire", "iaido", "dash-through", "crit-ko", "execution"];
describe("C2b Combat Demo unit visibility", () => {
  it("draws all 4 Combat Demo units and dash afterimages above the midnight stage on the chunked Canvas2D path", () => {
    const demo = createCombatDemo(), idle = render(demo, 60), stageAt = idle.cmds.findIndex((c) => c.sheet === "cd:stage");
    assert.ok(stageAt >= 0);
    assert.equal(idle.cmds.filter((c) => c.sheet === "cd:stage").length, 1);
    assert.deepEqual(idle.sc.overlays.some((o) => o.sheet.id === "cd:stage"), false);
    for (const id of UNIT_IDS) {
      const unitAt = idle.cmds.findIndex((c) => c.sheet === id), got = unitPixels(demo, idle, id);
      assert.ok(unitAt > stageAt, id + " draws after cd:stage");
      assert.ok(got.distinct >= 100 && got.visible * 20 >= got.distinct * 19, id + " visible " + got.visible + "/" + got.distinct);
    }
    const ellipseAt = idle.cmds.map((c, i) => (c.sheet.startsWith("cc:el:") ? i : -1)).filter((i) => i >= 0), firstUnit = Math.min(...UNIT_IDS.map((id) => idle.cmds.findIndex((c) => c.sheet === id)));
    assert.deepEqual([ellipseAt.length, ellipseAt.every((i) => i > stageAt && i < firstUnit)], [4, true]);
    demo.trigger("dash-through", 1000);
    const dash = render(demo, 1010), dashStage = dash.cmds.findIndex((c) => c.sheet === "cd:stage"), after = dash.cmds.filter((c) => c.sheet.startsWith("cc:ai:"));
    assert.equal(after.length, 4);
    for (const c of after) {
      const got = cmdPixels(demo, dash, c);
      assert.ok(dash.cmds.indexOf(c) > dashStage && got.total >= 80 && got.visible * 4 >= got.total * 3, c.sheet + " visible " + got.visible + "/" + got.total);
    }
    for (const id of ["cd:arbiter", "cd:kestrel"]) {
      const got = unitPixels(demo, dash, id);
      assert.ok(got.distinct >= 100 && got.visible * 10 >= got.distinct * 9, id + " after dash visible " + got.visible + "/" + got.distinct);
    }
  });
  it("keeps HP bars, damage pops and callout badges in separate lanes inside the stage on every Combat Demo beat", () => {
    const demo = createCombatDemo();
    let checked = 0;
    BEATS.forEach((move, i) => {
      const t = 1000 * (i + 1);
      assert.equal(demo.trigger(move, t), true);
      for (const dt of [10, 120, 300, 500]) {
        const ov = demo.scene(t + dt).scene.overlays, bars = ov.filter((o) => o.sheet.id.startsWith("cc:bar:")).map(boxOf), texts = ov.filter((o) => o.sheet.id.startsWith("cc:pop:") || o.sheet.id.startsWith("cc:bdg:"));
        for (const o of texts) {
          const b = boxOf(o);
          assert.ok(b.x >= 0 && b.x + b.w <= STAGE_W && b.y >= 0 && b.y + b.h <= STAGE_H, move + " " + o.sheet.id + " inside stage");
          assert.ok(b.w <= (o.sheet.id.startsWith("cc:pop:") ? 26 : 65) && b.h <= 11, move + " " + o.sheet.id + " world-tile size " + b.w + "x" + b.h);
          for (const bar of bars) {
            assert.equal(hits(b, bar), false, move + " " + o.sheet.id + " overlaps an HP bar");
          }
        }
        const pops = texts.filter((o) => o.sheet.id.startsWith("cc:pop:")).map(boxOf), badges = texts.filter((o) => o.sheet.id.startsWith("cc:bdg:")).map(boxOf);
        for (const p of pops) {
          for (const b of badges) {
            assert.equal(hits(p, b), false, move + " damage pop overlaps callout badge at +" + dt);
          }
        }
        checked += texts.length;
      }
    });
    assert.ok(checked >= 10);
  });
  it("draws a slash arc on iaido, dash-through, crit-ko and execution impacts, never on tripwire or with reduce", () => {
    const demo = createCombatDemo();
    let t = 1000;
    for (const move of BEATS) {
      assert.equal(demo.trigger(move, t), true);
      const f = render(demo, t + 100), slash = f.cmds.filter((c) => c.sheet.startsWith("cc:slash:"));
      if (move === "tripwire") {
        assert.equal(slash.length, 0);
      } else {
        assert.equal(slash.length, 1, move);
        for (const c of slash) {
          const got = cmdPixels(demo, f, c);
          assert.ok(got.total >= 20 && got.visible * 2 >= got.total, move + " " + c.sheet + " visible " + got.visible + "/" + got.total);
        }
        assert.equal(slash[0]?.sheet.startsWith(move === "crit-ko" || move === "execution" ? "cc:slash:crit" : "cc:slash:hit"), true, move);
      }
      assert.deepEqual(render(demo, t + 600).cmds.some((c) => c.sheet.startsWith("cc:slash:")), false, move + " strike ends");
      t += 1000;
    }
    const calm = createCombatDemo(true);
    calm.trigger("iaido", 1000);
    assert.equal(calm.scene(1010).scene.overlays.some((o) => o.sheet.id.startsWith("cc:slash:")), false);
  });

  it("lets screen shake move the camera on maps that fit the view, and keeps it still with shake off or reduce", () => {
    const fit = fitView(390, 844, 1, TILE, TILE), zero = snapCamera(0, 0, fit.s), kick: Kick[] = [{ at: 100, px: 3, ms: 200, dx: 1, dy: 1, seed: 7, dir: "diag" }];
    assert.ok(COMBAT_DEMO_STAGE.cols * TILE <= fit.artW && COMBAT_DEMO_STAGE.rows * TILE <= fit.artH);
    const on = shakeAt(kick, 100), full = shakeCam(zero, playerPx(on.x, "full", false) * fit.s, playerPx(on.y, "full", false) * fit.s, COMBAT_DEMO_STAGE.cols * TILE, COMBAT_DEMO_STAGE.rows * TILE, fit);
    assert.ok(on.x !== 0 && on.y !== 0);
    assert.deepEqual([full.devX !== 0, full.devY !== 0, Math.abs(full.devX) <= FEEL.shakeMax * fit.s, Math.abs(full.devY) <= FEEL.shakeMax * fit.s], [true, true, true, true]);
    for (const [setting, reduce] of [["off", false], ["full", true]] as const) {
      const still = shakeCam(zero, playerPx(on.x, setting, reduce) * fit.s, playerPx(on.y, setting, reduce) * fit.s, COMBAT_DEMO_STAGE.cols * TILE, COMBAT_DEMO_STAGE.rows * TILE, fit);
      assert.deepEqual([still.devX, still.devY], [0, 0]);
    }
    const wide = fitView(128, 128, 2, TILE, TILE), corner = snapCamera(0, 0, 2);
    assert.deepEqual(shakeCam(corner, 6, 6, 320, 320, wide), corner);
  });

  it("lunges, recoils, holds a death ghost on KO, and freezes rain and motion while a hit-stop runs", () => {
    const demo = createCombatDemo(), stand = (t: number): string[] => demo.scene(t).scene.standing.map((s) => s.sheet.id + "+" + (s.ox ?? 0) + "," + (s.oy ?? 0)), rain = (t: number): string => demo.scene(t).scene.overlays.filter((o) => o.sheet.id.startsWith("cc:rain:")).map((o) => o.sheet.id).join("");
    demo.trigger("iaido", 1000);
    assert.ok(demo.cues.hitStopMs(1040) > 0);
    assert.deepEqual([stand(1010), stand(1040), rain(1010) === rain(1040)], [stand(1010), stand(1010), true]);
    const after = stand(1000 + demo.cues.hitStopMs(1000) + 40);
    assert.ok(after.some((s) => s.startsWith("cd:arbiter+") && !s.endsWith("+0,0")), "arbiter lunge " + after.join(" "));
    assert.ok(after.some((s) => s.startsWith("cd:ronin-1+") && !s.endsWith("+0,0")), "ronin-1 recoil " + after.join(" "));
    assert.notEqual(rain(1000 + demo.cues.hitStopMs(1000) + 200), rain(1010));
    demo.trigger("dash-through", 2000);
    demo.trigger("crit-ko", 3000);
    assert.equal(demo.units.find((u) => u.id === "ronin-1")?.alive, false);
    assert.deepEqual([stand(3010).filter((s) => s.startsWith("cd:ronin-1")).length, stand(3300).filter((s) => s.startsWith("cd:ronin-1")).length, stand(3900).filter((s) => s.startsWith("cd:ronin-1")).length], [1, 1, 0]);
  });
});
