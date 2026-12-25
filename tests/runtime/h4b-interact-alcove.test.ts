import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { H4B_DEFAULTS, LOOT_CRATE, areaPassages, findAdjacentInteractable, interactButtonView, openFlash, passageAt, planInteractLayout, solidInteractableTiles, toastText, triggerInteractable, type Interactable } from "../../tools/play-stage/roam-interact.ts";
import { planRoamDpadLayout, roamStep, roamTapPath } from "../../tools/play-stage/roam-afterglow.ts";
import { planCombatHudLayout, type HudRect } from "../../tools/play-stage/combat-hud-model.ts";

const overlaps = (a: HudRect, b: HudRect): boolean => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const inside = (b: HudRect, w: number, h: number): boolean => b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h;
const shrine: Interactable = { id: "shrine-bell", role: "hazard", area: "combat", at: { c: 3, r: 2 }, tag: "BELL", actionLabel: "RING BELL", reward: "+1 CHARM", solid: false, consumed: false };

describe("H4b passage, generic Interactable and INTERACT pad", () => {
  it("finds only 1-tile orthogonal, unconsumed interactables in the current area, for crates and custom roles alike", () => {
    const items = [LOOT_CRATE, shrine];
    assert.equal(findAdjacentInteractable({ c: 4, r: 3 }, items, "alcove")?.id, "alcove-crate");
    assert.equal(findAdjacentInteractable({ c: 5, r: 4 }, items, "alcove")?.actionLabel, "OPEN CRATE");
    assert.equal(findAdjacentInteractable({ c: 3, r: 3 }, items, "alcove"), null);
    assert.equal(findAdjacentInteractable({ c: 4, r: 4 }, items, "alcove"), null);
    assert.equal(findAdjacentInteractable({ c: 5, r: 3 }, items, "alcove"), null);
    assert.equal(findAdjacentInteractable({ c: 4, r: 3 }, items, "combat"), null);
    assert.equal(findAdjacentInteractable({ c: 3, r: 3 }, items, "combat")?.id, "shrine-bell");
    const opened = triggerInteractable(items, "alcove-crate", 500).interactables;
    assert.equal(findAdjacentInteractable({ c: 4, r: 3 }, opened, "alcove"), null);
    assert.equal(findAdjacentInteractable({ c: 3, r: 1 }, opened, "combat")?.actionLabel, "RING BELL");
  });
  it("moves through >> and << with fixed spawns, blocks solid interactables, and keeps consumed state across round-trips", () => {
    assert.deepEqual(passageAt("combat", { c: 7, r: 3 }), { area: "combat", at: { c: 7, r: 3 }, glyph: ">>", to: "alcove", spawn: { c: 1, r: 3 } });
    assert.deepEqual([passageAt("alcove", { c: 0, r: 3 })?.to, passageAt("alcove", { c: 0, r: 3 })?.spawn, passageAt("combat", { c: 6, r: 3 }), passageAt("alcove", { c: 7, r: 3 })], ["combat", { c: 6, r: 3 }, null, null]);
    assert.deepEqual([areaPassages("combat").map((p) => p.glyph), areaPassages("alcove").map((p) => p.glyph)], [[">>"], ["<<"]]);
    const solid = solidInteractableTiles([LOOT_CRATE, shrine], "alcove"), units = [{ c: 2, r: 4 }];
    assert.deepEqual([solid, solidInteractableTiles([LOOT_CRATE, shrine], "combat")], [[{ c: 5, r: 3 }], []]);
    assert.deepEqual([roamStep({ c: 4, r: 3 }, 1, 0, 8, 6, solid), roamStep({ c: 6, r: 3 }, 1, 0, 8, 6, solid), roamStep({ c: 1, r: 4 }, 1, 0, 8, 6, units)], [null, { c: 7, r: 3 }, null]);
    assert.equal(roamTapPath({ c: 1, r: 3 }, { c: 5, r: 3 }, 8, 6, solid), null);
    assert.deepEqual(roamTapPath({ c: 1, r: 3 }, { c: 7, r: 3 }, 8, 6, solid)?.at(-1), { c: 7, r: 3 });
    assert.deepEqual(roamTapPath({ c: 1, r: 3 }, { c: 4, r: 3 }, 8, 6, solid), [{ c: 1, r: 3 }, { c: 2, r: 3 }, { c: 3, r: 3 }, { c: 4, r: 3 }]);
    let area = passageAt("combat", { c: 7, r: 3 })?.to, items: readonly Interactable[] = [LOOT_CRATE];
    items = triggerInteractable(items, "alcove-crate", 1000).interactables;
    area = passageAt("alcove", { c: 0, r: 3 })?.to;
    assert.equal(area, "combat");
    area = passageAt("combat", { c: 7, r: 3 })?.to;
    assert.deepEqual([area, items[0]?.consumed, items[0]?.openedAtMs, solidInteractableTiles(items, "alcove")], ["alcove", true, 1000, [{ c: 5, r: 3 }]]);
  });
  it("triggers an interactable on the single clock: open flash, reward toast, then INTERACT back to dimmed disabled", () => {
    const before = interactButtonView(findAdjacentInteractable({ c: 4, r: 3 }, [LOOT_CRATE], "alcove"), false);
    assert.deepEqual([before, interactButtonView(null, false), interactButtonView(LOOT_CRATE, true)], [{ label: "INTERACT", sub: "OPEN CRATE", lit: true, disabled: false }, { label: "INTERACT", sub: "", lit: false, disabled: true }, { label: "INTERACT", sub: "", lit: false, disabled: true }]);
    const got = triggerInteractable([LOOT_CRATE], "alcove-crate", 2000), crate = got.interactables[0] ?? LOOT_CRATE;
    assert.deepEqual([got.toast, got.openedAtMs, crate.consumed, LOOT_CRATE.consumed], ["+1 AURA CELL \u00b7 CRATE OPENED", 2000, true, false]);
    assert.deepEqual([openFlash(crate, 2000, false), openFlash(crate, 2210, false), openFlash(crate, 2420, false), openFlash(crate, 2100, true), openFlash(LOOT_CRATE, 2000, false)], [1, 0.5, 0, 0, 0]);
    assert.deepEqual([toastText(got.interactables, 2000), toastText(got.interactables, 2000 + H4B_DEFAULTS.toastMs - 1), toastText(got.interactables, 2000 + H4B_DEFAULTS.toastMs), toastText([LOOT_CRATE], 2000)], ["+1 AURA CELL \u00b7 CRATE OPENED", "+1 AURA CELL \u00b7 CRATE OPENED", "", ""]);
    assert.equal(triggerInteractable(got.interactables, "alcove-crate", 3000).toast, "");
    const bell = triggerInteractable([shrine], "shrine-bell", 10);
    assert.equal(bell.toast, "+1 CHARM \u00b7 BELL OPENED");
    assert.deepEqual(interactButtonView(findAdjacentInteractable({ c: 4, r: 3 }, got.interactables, "alcove"), false).disabled, true);
  });
  it("keeps the INTERACT pad >= 56 CSS px tall and >= 44x44, right of the D-pad, with 0 overlap and 0 overflow", () => {
    for (const [w, h] of [[360, 800], [390, 844]] as const) {
      const lay = planInteractLayout(w, h), dpad = planRoamDpadLayout(w, h), hud = planCombatHudLayout(w, h);
      assert.ok(lay.button.h >= 56 && lay.button.h >= 44 && lay.button.w >= 44 && inside(lay.button, w, h) && inside(lay.toast, w, h));
      assert.ok(lay.button.x >= dpad.pad.x + dpad.pad.w);
      for (const other of [...dpad.arms, hud.portrait, hud.topRight, lay.toast]) assert.equal(overlaps(lay.button, other), false);
    }
  });
});
