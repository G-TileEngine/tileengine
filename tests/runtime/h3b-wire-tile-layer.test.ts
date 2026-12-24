import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { planCombatHudLayout, planH3OverlayLayout, planWireTrayLayout } from "../../tools/play-stage/combat-hud-model.ts";
import { DEMO_QUEUE_SKILLS, MOVE_SKILL_SPEC, createQueuePlayback, legalWireTiles, pickDefaultWireTile, previewQueue, wireBeamTiles, type QueuedAction, type QueueUnit, type WalkPath } from "../../tools/play-stage/combat-queue.ts";
import { clientToStageTile, planStageFrame } from "../../tools/play-stage/stage-frame.ts";

const UNITS: readonly QueueUnit[] = [
  { id: "arbiter", label: "M", name: "Arbiter", side: "me", at: { c: 1, r: 3 }, hp: 120, maxHp: 120, alive: true },
  { id: "kestrel", label: "M", name: "Kestrel", side: "me", at: { c: 2, r: 4 }, hp: 90, maxHp: 90, alive: true },
  { id: "ronin-1", label: "A", name: "Ronin", side: "foe", at: { c: 4, r: 3 }, hp: 240, maxHp: 240, alive: true },
  { id: "ronin-2", label: "B", name: "Ronin", side: "foe", at: { c: 5, r: 2 }, hp: 210, maxHp: 210, alive: true },
];

describe("H3b WIRE directional TILE layer & direct MOVE", () => {
  it("computes legal wire tiles, default chokepoint, and clamped directional beam tiles", () => {
    const legal = legalWireTiles(8, 6, UNITS, [{ c: 3, r: 3 }]);
    assert.deepEqual([legal.length, legal.some((p) => (p.c === 1 && p.r === 3) || (p.c === 3 && p.r === 3))], [35, false]);
    const def = pickDefaultWireTile(legal, { c: 1, r: 3 }, UNITS.filter((u) => u.side === "foe"));
    assert.ok(def !== null && legal.some((p) => p.c === def.c && p.r === def.r));
    assert.deepEqual([wireBeamTiles({ c: 3, r: 3 }, "h", 8, 6).length, wireBeamTiles({ c: 3, r: 3 }, "v", 8, 6).length, wireBeamTiles({ c: 3, r: 3 }, "d1", 8, 6)[0], wireBeamTiles({ c: 0, r: 1 }, "d2", 8, 6)], [3, 3, { c: 2, r: 4 }, [{ c: 0, r: 1 }, { c: 1, r: 2 }]]);
  });
  it("previews WIRE [TILE] Aura delta + duplicate-tile block and chains direct MOVE", () => {
    const q: QueuedAction[] = [
      { id: "q1", skillId: "move", label: "MOVE", targetType: "move", targetId: "tile:2,3", targetLabel: "2,3", cost: 0, tile: { c: 2, r: 3 } },
      { id: "q2", skillId: "wire", label: "WIRE", targetType: "tile", targetId: "tile:3,3", targetLabel: "TILE", cost: 20, tile: { c: 3, r: 3 }, orient: "d2" },
      { id: "q3", skillId: "wire", label: "WIRE", targetType: "tile", targetId: "tile:3,3", targetLabel: "TILE", cost: 20, tile: { c: 3, r: 3 }, orient: "h" },
    ];
    const pv = previewQueue({ actorId: "arbiter", aura: 60, ult: 75, cols: 8, rows: 6 }, q, UNITS, [], DEMO_QUEUE_SKILLS);
    assert.deepEqual([pv.projectedPos, pv.projectedAura, pv.auraDelta, pv.steps.map((s) => s.valid), pv.steps[2]?.reason], [{ c: 2, r: 3 }, 40, -20, [true, true, false], "tile_blocked"]);
  });
  it("re-validates WIRE [TILE] on READY playback, refunds Aura if occupied mid-queue, and keeps the default WIRE after IAIDO [A] off the projected actor tile", () => {
    const units = UNITS.map((u) => ({ ...u, at: { ...u.at } }));
    let liveAura = 40;
    const pb = createQueuePlayback(400);
    pb.start([{ id: "q1", skillId: "move", label: "MOVE", targetType: "move", targetId: "tile:3,3", targetLabel: "3,3", cost: 0, tile: { c: 3, r: 3 } }, { id: "q2", skillId: "wire", label: "WIRE", targetType: "tile", targetId: "tile:3,3", targetLabel: "TILE", cost: 20, tile: { c: 3, r: 3 }, orient: "v" }], 1000);
    const live = {
      cols: 8, rows: 6, hazards: [], actor: () => units[0], target: (id: string) => units.find((u) => u.id === id),
      blocked: (aid: string) => units.filter((u) => u.alive && u.id !== aid).map((u) => u.at),
      skill: (id: string) => DEMO_QUEUE_SKILLS[id] ?? (id === "move" ? MOVE_SKILL_SPEC : undefined),
      refund: (amt: number) => (liveAura += amt),
      execute: (step: QueuedAction, path: WalkPath) => {
        const end = step.targetType === "move" ? step.tile : step.skillId === "iaido" ? path.tiles[path.tiles.length - 1] : undefined;
        if (end !== undefined && units[0] !== undefined) {
          units[0] = { ...units[0], at: { ...end } };
        }
      },
    };
    const r1 = pb.tick(1000, live), r2 = pb.tick(1400, live);
    assert.deepEqual([r1[0]?.outcome, units[0]?.at, r2[0]?.outcome, r2[0]?.reason, r2[0]?.refundedAura, liveAura, pb.isPlaying()], ["executed", { c: 3, r: 3 }, "cancel_and_refund", "tile_blocked", 20, 60, false]);
    const iaido: QueuedAction = { id: "q3", skillId: "iaido", label: "IAIDO", targetId: "ronin-1", targetLabel: "A", cost: 0 }, before = previewQueue({ actorId: "arbiter", aura: 60, ult: 75, cols: 8, rows: 6 }, [iaido], UNITS, [], DEMO_QUEUE_SKILLS);
    const legal = legalWireTiles(8, 6, UNITS, [before.projectedPos]), foes = UNITS.filter((u) => u.side === "foe"), def = pickDefaultWireTile(legal, before.projectedPos, foes) ?? before.projectedPos;
    assert.deepEqual([before.projectedPos, pickDefaultWireTile(legalWireTiles(8, 6, UNITS), before.projectedPos, foes), legal.some((l) => l.c === 3 && l.r === 3), def.c === 3 && def.r === 3], [{ c: 3, r: 3 }, { c: 3, r: 3 }, false, false]);
    const wire: QueuedAction = { id: "q4", skillId: "wire", label: "WIRE", targetType: "tile", targetId: "tile:" + def.c + "," + def.r, targetLabel: "TILE", cost: 20, tile: def, orient: "h" }, pv = previewQueue({ actorId: "arbiter", aura: 60, ult: 75, cols: 8, rows: 6 }, [iaido, wire], UNITS, [], DEMO_QUEUE_SKILLS);
    units.splice(0, units.length, ...UNITS.map((u) => ({ ...u, at: { ...u.at } })));
    liveAura = 40;
    pb.start([iaido, wire], 2000);
    const r3 = pb.tick(2000, live), r4 = pb.tick(2400, live);
    assert.deepEqual([pv.steps[1]?.valid, pv.auraDelta, pv.projectedAura, r3[0]?.outcome, units[0]?.at, r4[0]?.outcome, liveAura, pb.isPlaying()], [true, -20, 40, "executed", { c: 3, r: 3 }, "executed", 40, false]);
  });
  it("maps client coordinates to exact stage tiles across 360x800 & 390x844 DPR 1 and 3", () => {
    for (const [cssW, cssH, dpr] of [[360, 800, 1], [360, 800, 3], [390, 844, 3]] as const) {
      const devW = cssW * dpr, devH = cssH * dpr, frame = planStageFrame(devW, devH, 8, 6, 32, 32, 112);
      const padX = Math.floor((devW - frame.artW * frame.s) / 2), padY = Math.floor((devH - frame.artH * frame.s) / 2);
      const cx = (padX + (3.5 * 32 - frame.camX) * frame.s) / dpr, cy = (padY + (2.5 * 32 - frame.camY) * frame.s) / dpr;
      assert.deepEqual(clientToStageTile(cx, cy, { left: 0, top: 0, width: cssW, height: cssH }, devW, devH, frame, 8, 6, 32, 32), { c: 3, r: 2 });
    }
  });
  it("holds >=44 CSS px hitboxes with 0 overlap and 0 overflow for WIRE tray over 0..4 queue chips", () => {
    for (const [w, h] of [[360, 800], [390, 844]] as const) {
      const base = planCombatHudLayout(w, h);
      for (const qn of [0, 2, 4] as const) {
        const h3 = planH3OverlayLayout(base, [], qn), wl = planWireTrayLayout(base, qn);
        const btns = [...base.buttons, ...(h3.clearBtn !== null ? [h3.clearBtn] : []), ...h3.queueChips, wl.backBtn, ...wl.orientBtns, wl.confirmBtn];
        for (const b of btns) assert.ok(b.w >= 44 && b.h >= 44 && b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h, w + "x" + h + " q=" + qn + " " + b.id);
        const boxes = [base.portrait, base.topRight, base.orbPlate, ...base.buttons.filter((b) => b.id !== "speed" && b.id !== "pause"), ...(h3.clearBtn !== null ? [h3.clearBtn] : []), ...h3.queueChips, wl.backBtn, ...wl.orientBtns, wl.confirmBtn];
        for (let i = 0; i < boxes.length; i += 1) {
          for (let j = i + 1; j < boxes.length; j += 1) {
            const a = boxes[i], b = boxes[j];
            assert.ok(a !== undefined && b !== undefined);
            assert.equal(a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y, false, a.id + " vs " + b.id);
          }
        }
      }
    }
  });
});
