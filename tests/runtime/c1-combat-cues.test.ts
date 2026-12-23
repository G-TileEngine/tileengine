import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { STYLE_BIBLE, bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, measurePxText } from "../../src/runtime/render/index.ts";
import { COMBAT_CUES, createCombatCues, readClipMeta } from "../../src/runtime/scene/combat-cues.ts";
import { assetOf } from "../../tools/play-stage/art.ts";

const hasRgba = (px: { readonly data: Uint8ClampedArray }, c: readonly [number, number, number, number]): boolean => {
  for (let i = 0; i < px.data.length; i += 4) {
    if (px.data[i] === c[0] && px.data[i + 1] === c[1] && px.data[i + 2] === c[2] && px.data[i + 3] === c[3]) return true;
  }
  return false;
};

describe("C1 Combat Presentation Bridge", () => {
  it("flushImpact fires cleanup, chip-drain, hit-stop, shake, pops, and post-impact chain atomically", () => {
    const cues = createCombatCues();
    let cleared = 0;
    const onImpact = (): number => (cleared += 1);
    cues.armImpact({ actionId: "cast:1", atMs: 100, targetId: "e1", at: { c: 2, r: 1 }, valBefore: 20, valAfter: 8, maxVal: 20, amount: 12, badge: "STUNNED!", plated: true, chain: "post-impact", onImpact });
    assert.equal(cues.flushImpact("cast:1", 150, false, "full"), true);
    assert.equal(cues.flushImpact("cast:1", 160, false, "full"), false);
    assert.equal(cleared, 1);
    assert.equal(cues.flushed[0]?.chain, "post-impact");
    assert.ok(cues.hitStopMs(150) > 0);
    const unit = { id: "e1", sprite: "s", at: { c: 2, r: 1 }, offset: null, facing: "S" as const, alive: true };
    const info = new Map([["e1", { id: "e1", side: "foe", val: 8, maxVal: 20, at: { c: 2, r: 1 }, sprite: "s", facing: "S" as const, alive: true }]]);
    const ov = cues.overlays([unit], info, "hero", 16, 16, 160);
    assert.ok(ov.some((o) => o.sheet.id.startsWith("cc:bar:elite:8:20:20")) && ov.some((o) => o.sheet.id === "cc:pop:-12:1") && ov.some((o) => o.sheet.id === "cc:bdg:STUNNED!:1"));
  });
  it("caps pending impacts & death-hold ghosts at Law 13 bounds and honours reduce", () => {
    const cues = createCombatCues();
    for (let i = 0; i < 12; i += 1) cues.armImpact({ actionId: `a${i}`, atMs: 0, targetId: "e1", at: { c: 1, r: 1 }, valBefore: 10, valAfter: 5, maxVal: 10, amount: 5 });
    assert.equal(cues.pendingCount, COMBAT_CUES.impacts);
    assert.equal(cues.flushByEvent([{ fx: "a11", type: "clip:event", name: "contact", at: 50 }], 50, true, "full"), 1);
    assert.deepEqual(cues.shake(50, true, "full"), { x: 0, y: 0 });
    const entries = Array.from({ length: 10 }, (_, i) => ({ seq: i + 1, tick: i + 1, action: { id: `k${i}`, kind: "ability" as const, actor: "p1", target: { pipe: "unit" as const, unitId: `e${i}` }, durationMs: null, turns: 1, effects: [] } }));
    const units = [{ id: "p1", side: "hero", val: 10, maxVal: 10, at: { c: 0, r: 0 }, sprite: "p", facing: "E" as const, alive: true }, ...Array.from({ length: 10 }, (_, i) => ({ id: `e${i}`, side: "foe", val: 0, maxVal: 10, at: { c: 1, r: 0 }, sprite: "e", facing: "W" as const, alive: false }))];
    cues.ingestLog(entries, units, 100, 100, false, "full");
    assert.equal(cues.ghostCount, COMBAT_CUES.deathGhosts);
    const lunged = cues.applyUnits([{ id: "p1", sprite: "p", at: { c: 0, r: 0 }, offset: null, facing: "E", alive: true }], 1050, 16, 16, false);
    assert.equal(lunged[0]?.action, "attack");
    assert.ok((lunged[0]?.offset?.dx ?? 0) > 0);
    assert.equal(cues.applyUnits([{ id: "p1", sprite: "p", at: { c: 0, r: 0 }, offset: null, facing: "E", alive: true }], 1050, 16, 16, true)[0]?.offset, null);
  });
  it("wires clip points and events into SceneAsset and reads them via readClipMeta", () => {
    const asset = assetOf({ kind: "sprite", frame: { w: 16, h: 16 }, clips: [{ name: "attack", frames: [0, 1], points: { hand: [[8, 6], null], tip: [[14, 5], [14, 5]] }, events: [{ frame: 1, name: "contact" }] }] }, "hero", 32, 16, { w: 16, h: 16, from: "map" });
    assert.ok(asset !== null);
    const meta = readClipMeta(asset, "attack", "E");
    assert.deepEqual(meta.points.hand[0], { x: 8, y: 6 });
    assert.deepEqual(meta.points.tip[1], { x: 14, y: 5 });
    assert.equal(meta.events[0]?.name, "contact");
  });
  it("bakes Style Bible 5x7 pops, plated badges, elite/ally HP bars, and contact ellipses", () => {
    assert.deepEqual(measurePxText("CRIT!", 2), { w: 58, h: 14 });
    assert.ok(hasRgba(bakeDamagePop("-95", true), STYLE_BIBLE.dmgImpact) && hasRgba(bakeDamagePop("-95", true), STYLE_BIBLE.dmgShadow) && hasRgba(bakeDamagePop("-95", false), STYLE_BIBLE.dmgRise));
    const badge = bakeCalloutBadge("STUNNED!", true, 2), elite = bakeHpBar(50, 100, 80, "elite"), ally = bakeHpBar(80, 100, 80, "ally");
    assert.ok(hasRgba(badge, STYLE_BIBLE.badgePlate) && hasRgba(badge, STYLE_BIBLE.badgeGold) && hasRgba(badge, STYLE_BIBLE.badgeCyan));
    assert.ok(hasRgba(elite, STYLE_BIBLE.eliteBorder) && hasRgba(elite, STYLE_BIBLE.eliteFill) && hasRgba(elite, STYLE_BIBLE.chipTail));
    assert.ok(hasRgba(ally, STYLE_BIBLE.allyFill) && hasRgba(ally, STYLE_BIBLE.allyBorder) && hasRgba(bakeContactEllipse(12, 4), STYLE_BIBLE.contact));
  });
});
