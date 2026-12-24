import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { planCombatHudLayout, planH3OverlayLayout } from "../../tools/play-stage/combat-hud-model.ts";
import { DEMO_QUEUE_SKILLS, QUEUE_DEFAULTS, createQueuePlayback, findAutoWalkPath, previewQueue, type GridPos, type QueuedAction, type QueueUnit } from "../../tools/play-stage/combat-queue.ts";

const mkUnits = (): QueueUnit[] => [
  { id: "arbiter", label: "M", name: "Arbiter", side: "me", at: { c: 1, r: 3 }, hp: 120, maxHp: 120, alive: true },
  { id: "ronin-1", label: "A", name: "Ronin", side: "foe", at: { c: 4, r: 3 }, hp: 240, maxHp: 240, alive: true },
  { id: "ronin-2", label: "B", name: "Blade", side: "foe", at: { c: 5, r: 2 }, hp: 210, maxHp: 210, alive: true },
];

describe("H3 Smart Target Picker + Queue -> READY", () => {
  it("routes hazard-aware BFS around hazards when safe detour exists and flags unavoidable hazards", () => {
    const safe = findAutoWalkPath({ c: 1, r: 3 }, { c: 4, r: 3 }, 8, 6, [{ c: 4, r: 3 }], [{ c: 2, r: 3 }], 1);
    assert.deepEqual([safe.reachable, safe.stepsOnHazard, safe.tiles.some((t) => t.c === 2 && t.r === 3)], [true, false, false]);
    const forced = findAutoWalkPath({ c: 0, r: 1 }, { c: 3, r: 1 }, 4, 2, [{ c: 3, r: 1 }], [{ c: 1, r: 1 }], 1);
    assert.deepEqual([forced.reachable, forced.stepsOnHazard], [true, true]);
    assert.equal(findAutoWalkPath({ c: 0, r: 1 }, { c: 4, r: 3 }, 6, 5, [{ c: 1, r: 1 }, { c: 0, r: 2 }], [], 1).reachable, false);
  });

  it("chains pure previewQueue position, projected Aura delta, and enforces cost & queue cap", () => {
    const dash = DEMO_QUEUE_SKILLS["dash"], iaido = DEMO_QUEUE_SKILLS["iaido"];
    assert.ok(dash !== undefined && iaido !== undefined);
    const q: QueuedAction[] = [{ id: "q1", skillId: "iaido", label: "IAIDO", targetId: "ronin-1", targetLabel: "A", cost: 0 }, { id: "q2", skillId: "dash", label: "DASH", targetId: "ronin-2", targetLabel: "B", cost: 15 }];
    const prev = previewQueue({ actorId: "arbiter", aura: 25, ult: 75, cols: 8, rows: 6 }, q, mkUnits(), [], DEMO_QUEUE_SKILLS);
    assert.deepEqual([prev.projectedAura, prev.auraDelta, prev.steps.length, prev.steps.every((s) => s.valid), prev.canQueue(dash), prev.canQueue(iaido)], [10, -15, 2, true, false, true]);
    const full = Array.from({ length: QUEUE_DEFAULTS.maxQueueLen }, (_, i) => ({ id: "f" + i, skillId: "iaido", label: "IAIDO", targetId: "ronin-1", targetLabel: "A", cost: 0 }));
    assert.equal(previewQueue({ actorId: "arbiter", aura: 60, ult: 0, cols: 8, rows: 6 }, full, mkUnits(), [], DEMO_QUEUE_SKILLS).canQueue(iaido), false);
  });

  it("executes READY queue step-by-step on one clock and triggers cancel_and_refund on mid-queue KO", () => {
    const units = mkUnits();
    let liveAura = 45;
    const pb = createQueuePlayback(400);
    pb.start([{ id: "q1", skillId: "ult", label: "ULT", targetId: "ronin-1", targetLabel: "A", cost: 0 }, { id: "q2", skillId: "dash", label: "DASH", targetId: "ronin-1", targetLabel: "A", cost: 15 }], 1000);
    const live = {
      cols: 8, rows: 6, hazards: [] as readonly GridPos[], actor: () => units.find((u) => u.id === "arbiter"), target: (id: string) => units.find((u) => u.id === id), blocked: (aid: string) => units.filter((u) => u.alive && u.id !== aid).map((u) => u.at), skill: (id: string) => DEMO_QUEUE_SKILLS[id],
      refund: (amt: number) => (liveAura += amt),
      execute: (step: QueuedAction) => {
        const idx = units.findIndex((u) => u.id === step.targetId), cur = units[idx];
        if (cur !== undefined) {
          units[idx] = { ...cur, hp: 0, alive: false };
        }
      },
    };
    const r1 = pb.tick(1000, live);
    assert.deepEqual([r1.length, r1[0]?.outcome, pb.isPlaying(), pb.tick(1200, live).length], [1, "executed", true, 0]);
    const r2 = pb.tick(1400, live);
    assert.deepEqual([r2.length, r2[0]?.outcome, r2[0]?.refundedAura, liveAura, pb.isPlaying()], [1, "cancel_and_refund", 15, 60, false]);
  });

  it("holds >=44 CSS px hitboxes with 0 overlap and 0 overflow for H3 picker, CLEAR, and READY", () => {
    for (const [w, h] of [[360, 800], [390, 844]] as const) {
      const base = planCombatHudLayout(w, h), h3 = planH3OverlayLayout(base, ["ronin-1", "ronin-2"], 2), full = planH3OverlayLayout(base, ["ronin-1", "ronin-2"], 4);
      assert.ok(h3.clearBtn !== null && h3.queueRibbon !== null && h3.pickerTray !== null && h3.pickerBack !== null && full.queueChips.length === 4);
      for (const b of [...base.buttons, h3.clearBtn, h3.pickerBack, ...h3.targetCards, ...h3.queueChips, ...full.queueChips]) assert.ok(b.w >= 44 && b.h >= 44 && b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h, w + "x" + h + " " + b.id);
      const boxes = [base.portrait, base.topRight, base.orbPlate, ...base.buttons.filter((b) => b.id !== "speed" && b.id !== "pause"), h3.clearBtn, h3.pickerBack, ...h3.targetCards, ...full.queueChips];
      for (let i = 0; i < boxes.length; i += 1) {
        for (let j = i + 1; j < boxes.length; j += 1) {
          const a = boxes[i], b = boxes[j];
          assert.ok(a !== undefined && b !== undefined);
          assert.equal(a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y, false, a.id + " vs " + b.id);
        }
      }
    }
  });
});
