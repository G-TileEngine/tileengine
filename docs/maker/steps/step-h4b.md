# Step H4b r1 — Area Passage (`>>` / `<<`), Rain-Slicked Shrine Alcove, Generic `Interactable` and Contextual `INTERACT` Pad

**Done means:** on `?preset=combat-demo`, once wave 2 is cleared and the H4a `AREA CLEAR` beat has passed into Free Roam (`phase === "roam"`), the cleared Combat room (`"combat"` area) shows a glowing cyan **`>>`** passage on the right walkable edge, tile `(7, 3)`. Walking onto `(7, 3)` with **either** the D-pad or tap-to-move loads the **rain-slicked shrine alcove** (`"alcove"` area: darker wet floor with rain streaks and a red torii with a cyan shrine light on the back wall) and places the actor at the alcove entrance `(1, 3)`, with a glowing **`<<`** return passage on the left edge `(0, 3)`. Walking onto `(0, 3)` returns to the cleared Combat room and places the actor beside the right passage at `(6, 3)`; Free Roam stays active and consumed interactables stay consumed across any number of round-trips. The alcove holds an obsidian-gold-cyan **futuristic loot crate** on `(5, 3)`, which is solid: neither the D-pad nor tap-to-move can step onto it (the crate stays solid after it is opened). While closed it shows a cyan floor glow and a `[!] LOOT CRATE` holo tag above it; once opened the lid lifts, the glow dims and the tag clears. The bottom-right **`INTERACT`** pad (`#roam-interact`, `176×64 CSS px`, right of the D-pad) is hidden in Combat and visible in Free Roam only. Out of range it is a dimmed neutral `INTERACT` and `disabled`; when the actor stands 1 tile orthogonally from an unconsumed interactable it lights up gold-cyan with `INTERACT` over `OPEN CRATE` (accessible name `INTERACT · OPEN CRATE`) and is enabled. Tapping it opens the crate on the one engine clock (open state plus a short cyan flash, no flash under `prefers-reduced-motion`, frozen while paused), shows the calm toast `+1 AURA CELL · CRATE OPENED` (`#roam-toast`) for `1800 ms` of clock time, marks the interactable consumed and returns `INTERACT` to dimmed disabled. `INTERACT` stays disabled under `?readonly=1`, while the actor is gliding, and while the `||` Pause/Settings sheet is open (the sheet hides it). Every visible `<button>` in Free Roam, the alcove and the Pause sheet holds `≥44×44 CSS px`, with `0` pairwise overlap and `0` viewport overflow on `360×800` and `390×844`. The `Interactable` contract is generic (a non-crate role works through the same helpers). Editor stays on calm `r62`, zero `src/sim/` or `src/core/` edits, zero schema bumps, and all H1/H2/H3/H3b/H4a framing, Roam D-pad, Pause and Maker tests stay green.

Trial size: `273` counted lines (`+259 -14`), within the `320` target (hard cap `400`).

## What this step adds

1. **Pure passage and `Interactable` logic (`tools/play-stage/roam-interact.ts`, DOM-free so root tests can import it).**
   - `AreaId` (`"combat" | "alcove"`), `Interactable` (`id`, `role`, `area`, `at`, `tag`, `actionLabel`, `reward`, `solid`, `consumed`, optional `openedAtMs`), `Passage`, `H4B_DEFAULTS` (Law 12 named defaults: passage and spawn columns, row `3`, `openMs: 420`, `toastMs: 1800`, pad sizes), `LOOT_CRATE`, `PASSAGES`.
   - `findAdjacentInteractable(actorAt, interactables, area)` (1-tile orthogonal, unconsumed, current area), `triggerInteractable(interactables, id, nowMs)` (returns updated list, toast text and the single-clock `openedAtMs`), `passageAt(area, at)`, `areaPassages(area)`, `solidInteractableTiles(interactables, area)`.
   - `interactButtonView(near, locked)`, `openFlash(it, nowMs, reduce)`, `toastText(interactables, nowMs)`, `planInteractLayout(viewW, viewH)`.
   - The role field is named `role`, not `kind`, so the P2 one-parser test stays clean.
2. **Alcove, passage and crate art (`tools/play-stage/combat-demo.ts`).**
   - Baked pixel sprites: alcove backdrop, closed and open crate, cyan floor glow (bright and dim), `>>` / `<<` glyphs and the `[!] LOOT CRATE` tag (tiny 3×5 pixel font).
   - `setRoamArt({ area, items } | null)` turns the roam art on; in the alcove the backdrop swaps, and Kestrel and any tripwire are hidden so only the actor shows. `placeRoamActor(at)` moves the actor on an area change and clears the glide markers.
3. **`INTERACT` pad and toast DOM (`tools/play-stage/roam-ui.ts`).**
   - `showInteract(on, view)` and `showToast(text)`; the Pause sheet also hides `#roam-interact`.
4. **Combat Demo wiring (`tools/play-stage/page.ts`).**
   - Tracks `area` and `items`; `roamBlocked()` adds solid interactables (and drops hidden units in the alcove) for both D-pad and tap-to-move; `syncInteract(nowMs)` runs inside the driver's tick: when a glide has finished on a passage tile it changes area and places the actor at the spawn, then updates the art, the `INTERACT` pad and the toast. `onInteract` triggers the adjacent interactable at `clock.now()`.

## Scope and layer rules

- Play/Test-side only (`tools/play-stage/`, `tests/runtime/`, `tests/FLOOR`); the maker editor stays on calm `r62`.
- Zero `src/sim/`, `src/core/`, `src/types/`, `src/art/`, or `tools/maker/` edits; zero schema bumps.
- One clock: the crate-open flash, the toast lifetime and the area change all read `clock.now()` inside the driver's tick. Zero `setTimeout` chains or second clocks.
- Law 12 named defaults, Rule 8 one statement per line (including tests), zero `kind ===` added in `tools/play-stage/`.

## Out of scope / do not touch

- No rewards applied to Aura or inventory (the toast is presentation only); no Ghost Kestrel environment or hazard interactions yet; no further areas beyond the alcove.
- `?preset=roam-demo` keeps the H1 `#roam-dpad` (`44×44`) unchanged and shows no `INTERACT` pad.
- Permanent pins: `tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`.
- Also untouched: `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `tools/maker/`, `src/editor/`, `tools/export/`, this guide, and `gh-pages`.

## Files

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `5882485` | `8ba317e` |
| `tests/runtime/h4b-interact-alcove.test.ts` | A | — | `b3769ca` |
| `tools/play-stage/combat-demo.ts` | M | `ef1480f` | `1aa0d6b` |
| `tools/play-stage/page.ts` | M | `d2466ac` | `5a5f2f6` |
| `tools/play-stage/roam-interact.ts` | A | — | `59fe549` |
| `tools/play-stage/roam-ui.ts` | M | `f96c182` | `a211f7a` |

A builder may write equivalent code, but the behaviour, the file list and the gates are the step. Every changed path must be in this table.

## Tests

- New `tests/runtime/h4b-interact-alcove.test.ts` (4 tests). `tests/FLOOR` goes from `1585` to `1589`.
  1. `findAdjacentInteractable`: in range on each orthogonal side, out of range, diagonal excluded, standing on the tile excluded, other area excluded, consumed excluded, and a non-crate custom interactable found through the same helper.
  2. `passageAt` / `areaPassages`: `>>` combat → alcove spawn `(1, 3)`, `<<` alcove → combat spawn `(6, 3)`, non-passage tiles `null`; `solidInteractableTiles` plus `roamStep` / `roamTapPath` refuse the crate tile; consumed state survives a simulated round-trip.
  3. `triggerInteractable` on the single clock: button view lit/enabled vs dimmed/disabled (including locked), open flash `1` → `0.5` → `0` and `0` under reduced motion, toast text and its `1800 ms` lifetime, second trigger is a no-op, custom role toast, `INTERACT` disabled after opening.
  4. `planInteractLayout`: `INTERACT` pad `≥56` tall and `≥44×44`, right of the D-pad, `0` overlap with D-pad arms, portrait, top-right pill and toast, `0` overflow on `360×800` and `390×844`.

## Gates

- Environment: `export TMPDIR=/tmp`
- `npm run green`: exit 0, `1589` pass, `0` fail, `FLOOR 1589`, `typecheck`, `typecheck:tools`, `eslint`, `depcruise` 0, `check:state`, `check:law`, `check:diff` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh <base>`: at most `320` counted lines as the target (`350` max target), `400` hard cap.
- `node --test tests/tools/checks-box-paths.test.ts`: `7/7`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live phone-size check at `360×800` DPR 3, `360×800` DPR 1, and `390×844` DPR 3: `?preset=combat-demo` starts with `INTERACT` and the D-pad hidden; after wave 1 and wave 2 are cleared by real taps and `AREA CLEAR` passes, Free Roam shows `INTERACT` bottom-right (`176×64`, dimmed, disabled) with `0` overlap/overflow; the cleared room shows `>>`; walking onto `>>` by D-pad, and by tap-to-move, loads the alcove with `<<`, the closed crate, cyan glow and `[!] LOOT CRATE`; standing beside the crate lights `INTERACT · OPEN CRATE`; `||` opens and `Escape` closes the Pause sheet in the alcove; tapping `INTERACT` opens the crate, shows `+1 AURA CELL · CRATE OPENED`, and dims `INTERACT`; `<<` returns to the cleared Combat room and `>>` again shows the crate still open; `IAIDO [A]` → `WIRE` → `READY` still works with `0.000 px` HUD delta; `?readonly=1`, `?preset=roam-demo` and `?frame=vertical` unchanged; `0` console/page errors, `0` `readPixels`.

## Base

- Build on main `8da8a448938cc63735500c961a06fcad7c76e5bc` (`FLOOR 1585`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-h4b.md`. Never build on a later main that has other work.
- Branch `step/h4b-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `5648af1e` on `8da8a448`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 5882485..8ba317e 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1585
+1589
diff --git a/tests/runtime/h4b-interact-alcove.test.ts b/tests/runtime/h4b-interact-alcove.test.ts
new file mode 100644
index 0000000..b3769ca
--- /dev/null
+++ b/tests/runtime/h4b-interact-alcove.test.ts
@@ -0,0 +1,62 @@
+import assert from "node:assert/strict";
+import { describe, it } from "node:test";
+import { H4B_DEFAULTS, LOOT_CRATE, areaPassages, findAdjacentInteractable, interactButtonView, openFlash, passageAt, planInteractLayout, solidInteractableTiles, toastText, triggerInteractable, type Interactable } from "../../tools/play-stage/roam-interact.ts";
+import { planRoamDpadLayout, roamStep, roamTapPath } from "../../tools/play-stage/roam-afterglow.ts";
+import { planCombatHudLayout, type HudRect } from "../../tools/play-stage/combat-hud-model.ts";
+
+const overlaps = (a: HudRect, b: HudRect): boolean => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
+const inside = (b: HudRect, w: number, h: number): boolean => b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h;
+const shrine: Interactable = { id: "shrine-bell", role: "hazard", area: "combat", at: { c: 3, r: 2 }, tag: "BELL", actionLabel: "RING BELL", reward: "+1 CHARM", solid: false, consumed: false };
+
+describe("H4b passage, generic Interactable and INTERACT pad", () => {
+  it("finds only 1-tile orthogonal, unconsumed interactables in the current area, for crates and custom roles alike", () => {
+    const items = [LOOT_CRATE, shrine];
+    assert.equal(findAdjacentInteractable({ c: 4, r: 3 }, items, "alcove")?.id, "alcove-crate");
+    assert.equal(findAdjacentInteractable({ c: 5, r: 4 }, items, "alcove")?.actionLabel, "OPEN CRATE");
+    assert.equal(findAdjacentInteractable({ c: 3, r: 3 }, items, "alcove"), null);
+    assert.equal(findAdjacentInteractable({ c: 4, r: 4 }, items, "alcove"), null);
+    assert.equal(findAdjacentInteractable({ c: 5, r: 3 }, items, "alcove"), null);
+    assert.equal(findAdjacentInteractable({ c: 4, r: 3 }, items, "combat"), null);
+    assert.equal(findAdjacentInteractable({ c: 3, r: 3 }, items, "combat")?.id, "shrine-bell");
+    const opened = triggerInteractable(items, "alcove-crate", 500).interactables;
+    assert.equal(findAdjacentInteractable({ c: 4, r: 3 }, opened, "alcove"), null);
+    assert.equal(findAdjacentInteractable({ c: 3, r: 1 }, opened, "combat")?.actionLabel, "RING BELL");
+  });
+  it("moves through >> and << with fixed spawns, blocks solid interactables, and keeps consumed state across round-trips", () => {
+    assert.deepEqual(passageAt("combat", { c: 7, r: 3 }), { area: "combat", at: { c: 7, r: 3 }, glyph: ">>", to: "alcove", spawn: { c: 1, r: 3 } });
+    assert.deepEqual([passageAt("alcove", { c: 0, r: 3 })?.to, passageAt("alcove", { c: 0, r: 3 })?.spawn, passageAt("combat", { c: 6, r: 3 }), passageAt("alcove", { c: 7, r: 3 })], ["combat", { c: 6, r: 3 }, null, null]);
+    assert.deepEqual([areaPassages("combat").map((p) => p.glyph), areaPassages("alcove").map((p) => p.glyph)], [[">>"], ["<<"]]);
+    const solid = solidInteractableTiles([LOOT_CRATE, shrine], "alcove"), units = [{ c: 2, r: 4 }];
+    assert.deepEqual([solid, solidInteractableTiles([LOOT_CRATE, shrine], "combat")], [[{ c: 5, r: 3 }], []]);
+    assert.deepEqual([roamStep({ c: 4, r: 3 }, 1, 0, 8, 6, solid), roamStep({ c: 6, r: 3 }, 1, 0, 8, 6, solid), roamStep({ c: 1, r: 4 }, 1, 0, 8, 6, units)], [null, { c: 7, r: 3 }, null]);
+    assert.equal(roamTapPath({ c: 1, r: 3 }, { c: 5, r: 3 }, 8, 6, solid), null);
+    assert.deepEqual(roamTapPath({ c: 1, r: 3 }, { c: 7, r: 3 }, 8, 6, solid)?.at(-1), { c: 7, r: 3 });
+    assert.deepEqual(roamTapPath({ c: 1, r: 3 }, { c: 4, r: 3 }, 8, 6, solid), [{ c: 1, r: 3 }, { c: 2, r: 3 }, { c: 3, r: 3 }, { c: 4, r: 3 }]);
+    let area = passageAt("combat", { c: 7, r: 3 })?.to, items: readonly Interactable[] = [LOOT_CRATE];
+    items = triggerInteractable(items, "alcove-crate", 1000).interactables;
+    area = passageAt("alcove", { c: 0, r: 3 })?.to;
+    assert.equal(area, "combat");
+    area = passageAt("combat", { c: 7, r: 3 })?.to;
+    assert.deepEqual([area, items[0]?.consumed, items[0]?.openedAtMs, solidInteractableTiles(items, "alcove")], ["alcove", true, 1000, [{ c: 5, r: 3 }]]);
+  });
+  it("triggers an interactable on the single clock: open flash, reward toast, then INTERACT back to dimmed disabled", () => {
+    const before = interactButtonView(findAdjacentInteractable({ c: 4, r: 3 }, [LOOT_CRATE], "alcove"), false);
+    assert.deepEqual([before, interactButtonView(null, false), interactButtonView(LOOT_CRATE, true)], [{ label: "INTERACT", sub: "OPEN CRATE", lit: true, disabled: false }, { label: "INTERACT", sub: "", lit: false, disabled: true }, { label: "INTERACT", sub: "", lit: false, disabled: true }]);
+    const got = triggerInteractable([LOOT_CRATE], "alcove-crate", 2000), crate = got.interactables[0] ?? LOOT_CRATE;
+    assert.deepEqual([got.toast, got.openedAtMs, crate.consumed, LOOT_CRATE.consumed], ["+1 AURA CELL \u00b7 CRATE OPENED", 2000, true, false]);
+    assert.deepEqual([openFlash(crate, 2000, false), openFlash(crate, 2210, false), openFlash(crate, 2420, false), openFlash(crate, 2100, true), openFlash(LOOT_CRATE, 2000, false)], [1, 0.5, 0, 0, 0]);
+    assert.deepEqual([toastText(got.interactables, 2000), toastText(got.interactables, 2000 + H4B_DEFAULTS.toastMs - 1), toastText(got.interactables, 2000 + H4B_DEFAULTS.toastMs), toastText([LOOT_CRATE], 2000)], ["+1 AURA CELL \u00b7 CRATE OPENED", "+1 AURA CELL \u00b7 CRATE OPENED", "", ""]);
+    assert.equal(triggerInteractable(got.interactables, "alcove-crate", 3000).toast, "");
+    const bell = triggerInteractable([shrine], "shrine-bell", 10);
+    assert.equal(bell.toast, "+1 CHARM \u00b7 BELL OPENED");
+    assert.deepEqual(interactButtonView(findAdjacentInteractable({ c: 4, r: 3 }, got.interactables, "alcove"), false).disabled, true);
+  });
+  it("keeps the INTERACT pad >= 56 CSS px tall and >= 44x44, right of the D-pad, with 0 overlap and 0 overflow", () => {
+    for (const [w, h] of [[360, 800], [390, 844]] as const) {
+      const lay = planInteractLayout(w, h), dpad = planRoamDpadLayout(w, h), hud = planCombatHudLayout(w, h);
+      assert.ok(lay.button.h >= 56 && lay.button.h >= 44 && lay.button.w >= 44 && inside(lay.button, w, h) && inside(lay.toast, w, h));
+      assert.ok(lay.button.x >= dpad.pad.x + dpad.pad.w);
+      for (const other of [...dpad.arms, hud.portrait, hud.topRight, lay.toast]) assert.equal(overlaps(lay.button, other), false);
+    }
+  });
+});
diff --git a/tools/play-stage/combat-demo.ts b/tools/play-stage/combat-demo.ts
index ef1480f..1aa0d6b 100644
--- a/tools/play-stage/combat-demo.ts
+++ b/tools/play-stage/combat-demo.ts
@@ -4,6 +4,7 @@ import type { SceneUnit } from "../../src/runtime/scene/world-scene.ts";
 import { STAGE_FRAME, createFrameCache, type StageFrame } from "./stage-frame.ts";
 import { wireBeamTiles, type GridPos, type WireOrient } from "./combat-queue.ts";
 import { roamWalkPose, type RoamWalk } from "./roam-afterglow.ts";
+import { areaPassages, openFlash, type AreaId, type Interactable } from "./roam-interact.ts";
 export type DemoMoveId = "tripwire" | "iaido" | "dash-through" | "crit-ko" | "execution";
 export type DemoUnitSpec = { readonly id: string; readonly name: string; readonly side: "me" | "foe"; readonly control: "player" | "ai"; readonly role: "mc" | "ally" | "elite"; readonly at: { readonly c: number; readonly r: number }; readonly facing: SceneUnit["facing"]; readonly val: number; readonly maxVal: number };
 export type DemoMoveSpec = { readonly id: DemoMoveId; readonly label: string; readonly actor: string; readonly target: string; readonly amount: number; readonly badge?: string; readonly plated?: boolean; readonly hitStopMs: number; readonly crit: boolean; readonly shake: number; readonly shakeDir: ShakeDir; readonly inkFlash: boolean; readonly dashTo?: { readonly c: number; readonly r: number }; readonly setsTrap?: boolean; readonly clearsTrap?: boolean };
@@ -64,6 +65,63 @@ function bakeWireBeam(orient: WireOrient): Pixels {
   fillRect(px, 14, 14, 4, 4, core);
   return px;
 }
+const BLANK_GLYPH = "000000000000000";
+const GLYPHS: Readonly<Record<string, string>> = { "[": "110100100100110", "]": "011001001001011", "!": "010010010000010", "<": "001010100010001", ">": "100010001010100", A: "010101111101101", C: "011100100100011", E: "111100110100111", L: "100100100100111", O: "111101101101111", R: "110101110101101", T: "111010010010010", " ": "000000000000000" };
+function bakeText(text: string, scale: number, colour: Rgba, plate: Rgba | null): Pixels {
+  const w = text.length * 4 * scale + 2 * scale, h = 5 * scale + 2 * scale, px: Pixels = { w, h, data: new Uint8ClampedArray(w * h * 4) };
+  if (plate !== null) {
+    fillRect(px, 0, 0, w, h, plate);
+    fillRect(px, 0, 0, w, 1, STYLE_BIBLE.accentCyan);
+    fillRect(px, 0, h - 1, w, 1, STYLE_BIBLE.accentCyan);
+  }
+  for (const [i, ch] of [...text].entries()) {
+    const bits = GLYPHS[ch] ?? BLANK_GLYPH;
+    for (let k = 0; k < 15; k += 1) {
+      if (bits?.[k] === "1") {
+        fillRect(px, scale + i * 4 * scale + (k % 3) * scale, scale + Math.floor(k / 3) * scale, scale, scale, colour);
+      }
+    }
+  }
+  return px;
+}
+function bakeCrate(open: boolean): Pixels {
+  const gold = STYLE_BIBLE.accentGold, cyan = STYLE_BIBLE.accentCyan, body: Rgba = [18, 20, 30, 255], lid: Rgba = open ? [26, 30, 44, 255] : [34, 38, 54, 255];
+  return bakeBox([
+    [4, open ? 3 : 7, 24, 6, STYLE_BIBLE.unitInk], [5, open ? 4 : 8, 22, 4, lid], [6, open ? 5 : 9, 20, 1, gold],
+    [4, 13, 24, 15, STYLE_BIBLE.unitInk], [5, 14, 22, 13, body], [5, 14, 22, 1, gold], [5, 26, 22, 1, gold], [5, 14, 1, 13, gold], [26, 14, 1, 13, gold],
+    [14, open ? 9 : 12, 4, 4, cyan], [15, open ? 10 : 13, 2, 2, [238, 244, 255, 255]], [8, 19, 16, 2, open ? [30, 60, 72, 255] : cyan],
+  ]);
+}
+function bakeGlow(dim: boolean): Pixels {
+  const px: Pixels = { w: TILE_PX, h: TILE_PX, data: new Uint8ClampedArray(TILE_PX * TILE_PX * 4) };
+  for (let y = 0; y < TILE_PX; y += 1) {
+    for (let x = 0; x < TILE_PX; x += 1) {
+      const d = ((x - 15.5) / 15) ** 2 + ((y - 17) / 11) ** 2;
+      if (d < 1) {
+        fillRect(px, x, y, 1, 1, [72, 244, 255, Math.round((1 - d) * (dim ? 70 : 150))]);
+      }
+    }
+  }
+  return px;
+}
+function bakeAlcove(): Pixels {
+  const { cols, rows } = COMBAT_DEMO_STAGE, px = bakeMidnightStage(cols, rows, TILE_PX, TILE_PX), wet: Rgba = [120, 170, 220, 90], red: Rgba = [196, 40, 48, 255];
+  for (let r = 1; r < rows; r += 1) {
+    for (let c = 0; c < cols; c += 1) {
+      fillRect(px, c * TILE_PX + 1, r * TILE_PX + 1, TILE_PX - 2, TILE_PX - 2, (r + c) % 2 === 0 ? [18, 24, 40, 255] : [22, 29, 48, 255]);
+      fillRect(px, c * TILE_PX + 4 + ((r * 7 + c * 3) % 12), r * TILE_PX + 20, 9, 1, wet);
+      fillRect(px, c * TILE_PX + 18 - ((r * 5 + c) % 9), r * TILE_PX + 9, 6, 1, wet);
+    }
+  }
+  fillRect(px, 0, 0, cols * TILE_PX, TILE_PX, [14, 16, 28, 255]);
+  for (const x of [176, 232]) fillRect(px, x, 4, 6, 28, red);
+  fillRect(px, 168, 2, 78, 4, red);
+  fillRect(px, 172, 10, 70, 3, red);
+  fillRect(px, 168, 2, 78, 1, STYLE_BIBLE.accentGold);
+  fillRect(px, 200, 16, 14, 12, [10, 30, 40, 255]);
+  fillRect(px, 204, 19, 6, 6, STYLE_BIBLE.accentCyan);
+  return px;
+}
 type LiveUnit = { id: string; name: string; side: "me" | "foe"; control: "player" | "ai"; role: "mc" | "ally" | "elite"; at: { c: number; r: number }; facing: SceneUnit["facing"]; val: number; maxVal: number; alive: boolean };
 export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full") {
   const cues = createCombatCues(), frameCache = createFrameCache(), pics = new Map<string, Pixels>([
@@ -76,6 +134,8 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     ["cd:wire-legal", bakeBox([[1, 1, 30, 30, [40, 180, 210, 42]], [1, 1, 30, 1, [72, 244, 255, 165]], [1, 30, 30, 1, [72, 244, 255, 165]], [1, 1, 1, 30, [72, 244, 255, 165]], [30, 1, 1, 30, [72, 244, 255, 165]]])],
     ["cd:wire-sel", bakeBox([[0, 0, 32, 2, STYLE_BIBLE.accentGold], [0, 30, 32, 2, STYLE_BIBLE.accentGold], [0, 0, 2, 32, STYLE_BIBLE.accentGold], [30, 0, 2, 32, STYLE_BIBLE.accentGold]])],
     ["cd:wire-h", bakeWireBeam("h")], ["cd:wire-v", bakeWireBeam("v")], ["cd:wire-d1", bakeWireBeam("d1")], ["cd:wire-d2", bakeWireBeam("d2")],
+    ["cd:alcove", bakeAlcove()], ["cd:crate", bakeCrate(false)], ["cd:crate-open", bakeCrate(true)], ["cd:glow", bakeGlow(false)], ["cd:glow-dim", bakeGlow(true)],
+    ["cd:pass->>", bakeText(">>", 3, STYLE_BIBLE.accentCyan, null)], ["cd:pass-<<", bakeText("<<", 3, STYLE_BIBLE.accentCyan, null)], ["cd:tag-crate", bakeText("[!] LOOT CRATE", 2, STYLE_BIBLE.accentCyan, [8, 22, 32, 210])],
   ]);
   let units: LiveUnit[] = [], trapAt: { c: number; r: number } | null = null, trapOrient: WireOrient = "h", seq = 0, lastMove: DemoMoveId | null = null, focus = IDLE_X;
   let preview: { readonly path: readonly GridPos[]; readonly targetIds: readonly string[]; readonly wire?: { readonly legal: readonly GridPos[]; readonly tile: GridPos | null; readonly orient: WireOrient } | undefined } | null = null;
@@ -143,6 +203,18 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     return true;
   };
   let walk: RoamWalk | null = null, walkTarget: GridPos | null = null;
+  let roamArt: { readonly area: AreaId; readonly items: readonly Interactable[] } | null = null;
+  const setRoamArt = (next: { readonly area: AreaId; readonly items: readonly Interactable[] } | null): void => {
+    roamArt = next;
+  };
+  const placeRoamActor = (at: GridPos): void => {
+    const lead = units.find((u) => u.id === "arbiter" && u.alive);
+    if (lead === undefined) return;
+    lead.at = { ...at };
+    walk = null;
+    walkTarget = null;
+    focus = (lead.at.c + STAGE_FRAME.half) * TILE_PX;
+  };
   const scene = (nowMs: number, frame?: StageFrame): { readonly scene: RenderScene; readonly shake: { readonly x: number; readonly y: number }; readonly rainPaused: boolean; readonly trapActive: boolean } => {
     cues.tick(nowMs, reduce, shakeMode);
     const { cols, rows, tileW, tileH } = COMBAT_DEMO_STAGE;
@@ -151,7 +223,8 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
       walk = null;
       walkTarget = null;
     }
-    const sceneUnits: SceneUnit[] = units.filter((u) => u.alive).map((u) => ({ id: u.id, sprite: "cd:" + u.id, at: u.at, offset: null, facing: u.facing, alive: u.alive, action: "idle" }));
+    const away = roamArt !== null && roamArt.area === "alcove";
+    const sceneUnits: SceneUnit[] = units.filter((u) => u.alive && (!away || u.id === "arbiter")).map((u) => ({ id: u.id, sprite: "cd:" + u.id, at: u.at, offset: null, facing: u.facing, alive: u.alive, action: "idle" }));
     const infoMap = new Map<string, CueUnitInfo>(units.map((u) => [u.id, { id: u.id, side: u.side, val: u.val, maxVal: u.maxVal, at: u.at, sprite: "cd:" + u.id, facing: u.facing, alive: u.alive }]));
     const cuUnits = cues.applyUnits(sceneUnits, nowMs, tileW, tileH, reduce);
     const glide = pose !== null && !pose.done ? pose : null;
@@ -160,7 +233,7 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
       const ox = (u.offset === null ? 0 : u.offset.dx) + (g === null ? 0 : (g.to.c - g.from.c) * g.frac), oy = (u.offset === null ? 0 : u.offset.dy) + (g === null ? 0 : (g.to.r - g.from.r) * g.frac);
       return { kind: "unit", sheet: { id: u.sprite, columns: 1, fw: tileW, fh: tileH }, c, r, flipX: u.facing === "W", ...(ox === 0 && oy === 0 ? {} : { ox: ox * tileW, oy: oy * tileH }) };
     });
-    const stagePx = pics.get(COMBAT_DEMO_STAGE.id);
+    const stageId = away ? "cd:alcove" : COMBAT_DEMO_STAGE.id, stagePx = pics.get(stageId);
     const frameLayers: Overlay[] = [];
     if (frame !== undefined) {
       const bleed = STAGE_FRAME.shakeBleed, layerW = Math.max(cols * tileW, frame.artW) + bleed * 2, layerX = Math.min(STAGE_FRAME.zero, frame.camX) - bleed;
@@ -185,9 +258,25 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
       ...units.filter((u) => u.alive && pv.targetIds.includes(u.id)).map((u): Overlay => ({ band: "fxAir", sheet: { id: "cd:target-box", columns: 1, fw: tileW, fh: tileH }, x: u.at.c * tileW, y: u.at.r * tileH })),
     ];
     const roamLayers: Overlay[] = walkTarget === null ? [] : [...(walk === null ? [] : walk.path.slice(1).map((q): Overlay => ({ band: "fxGround", sheet: { id: "cd:path-step", columns: 1, fw: tileW, fh: tileH }, x: q.c * tileW, y: q.r * tileH }))), { band: "fxAir", sheet: { id: "cd:target-box", columns: 1, fw: tileW, fh: tileH }, x: walkTarget.c * tileW, y: walkTarget.r * tileH }];
-    const trapLayers: Overlay[] = trapAt === null ? [] : wireBeamTiles(trapAt, trapOrient, cols, rows).map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:wire-" + trapOrient, columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH }));
-    const overlays: Overlay[] = [...frameLayers, ...wirePreview, ...previewLayers, ...trapLayers, ...roamLayers, ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
-    const backdrop = stagePx === undefined ? [] : [{ sheet: { id: COMBAT_DEMO_STAGE.id, columns: 1, fw: stagePx.w, fh: stagePx.h }, depth: 1, repeat: "none" as const }];
+    const trapLayers: Overlay[] = trapAt === null || away ? [] : wireBeamTiles(trapAt, trapOrient, cols, rows).map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:wire-" + trapOrient, columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH }));
+    const art = roamArt, tile = (id: string, x: number, y: number, band: Overlay["band"] = "fxGround"): Overlay => {
+      const px = pics.get(id);
+      return { band, sheet: { id, columns: 1, fw: px?.w ?? tileW, fh: px?.h ?? tileH }, x, y };
+    };
+    const areaLayers: Overlay[] = art === null ? [] : [
+      ...areaPassages(art.area).map((ps) => tile("cd:pass-" + ps.glyph, ps.at.c * tileW + 7, ps.at.r * tileH + 8, "fxAir")),
+      ...art.items.filter((it) => it.area === art.area).flatMap((it): Overlay[] => {
+        const flash = openFlash(it, nowMs, reduce), gx = it.at.c * tileW, gy = it.at.r * tileH;
+        return [
+          tile(it.consumed ? "cd:glow-dim" : "cd:glow", gx, gy),
+          { ...tile(it.consumed ? "cd:crate-open" : "cd:crate", gx, gy), band: "fxAir" },
+          ...(it.consumed ? [] : [tile("cd:tag-crate", gx + tileW / 2 - (pics.get("cd:tag-crate")?.w ?? tileW) / 2, gy - 26, "fxAir")]),
+          ...(flash > 0 ? [tile("cd:glow", gx, gy, "fxAir")] : []),
+        ];
+      }),
+    ];
+    const overlays: Overlay[] = [...frameLayers, ...areaLayers, ...wirePreview, ...previewLayers, ...trapLayers, ...roamLayers, ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
+    const backdrop = stagePx === undefined ? [] : [{ sheet: { id: stageId, columns: 1, fw: stagePx.w, fh: stagePx.h }, depth: 1, repeat: "none" as const }];
     return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays, backdrop }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
   };
   const placeWire = (tile: GridPos, orient: WireOrient, nowMs: number): boolean => {
@@ -225,5 +314,5 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
   const setPreview = (next: { readonly path: readonly GridPos[]; readonly targetIds: readonly string[]; readonly wire?: { readonly legal: readonly GridPos[]; readonly tile: GridPos | null; readonly orient: WireOrient } | undefined } | null): void => {
     preview = next;
   };
-  return { trigger, placeWire, moveUnit, stepRoam, startRoamWalk, roamWalking, reset, setPreview, scene, cues, focusX: (): number => focus, cacheSize: (): number => frameCache.size(), pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
+  return { trigger, placeWire, moveUnit, stepRoam, startRoamWalk, roamWalking, setRoamArt, placeRoamActor, reset, setPreview, scene, cues, focusX: (): number => focus, cacheSize: (): number => frameCache.size(), pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
 }
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index d2466ac..5a5f2f6 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -24,6 +24,7 @@ import { DEMO_QUEUE_SKILLS, MOVE_SKILL_SPEC, QUEUE_DEFAULTS, createQueuePlayback
 import { createDpad } from "./dpad.ts";
 import { PAUSE_CLOSED, ROAM_DEFAULTS, advancePhase, pauseReduce, requestStageFullscreen, roamHudView, roamStep, roamTapPath, type PauseState, type StagePhase } from "./roam-afterglow.ts";
 import { createRoamUi } from "./roam-ui.ts";
+import { LOOT_CRATE, findAdjacentInteractable, interactButtonView, passageAt, solidInteractableTiles, toastText, triggerInteractable, type AreaId, type Interactable } from "./roam-interact.ts";
 import { clientToStageTile, planStageFrame, type FramePreference, type StageFrame } from "./stage-frame.ts";
 import { DEV } from "./dev.ts"; // dev-only
 
@@ -244,6 +245,22 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
   const q = new URLSearchParams(location.search), rawCtr = Number(q.get("ctr")), badges = ["A", "B", "C", "D"], hazards: readonly GridPos[] = [], playback = createQueuePlayback();
   const maxCtr = rawCtr === 1 || rawCtr === 2 || rawCtr === 3 ? rawCtr : HUD_DEFAULTS.maxCtr, showComp = q.get("companion") !== "0", readOnly = q.get("readonly") === "1";
   let phase: StagePhase = "combat", clearAtMs = 0, pause: PauseState = PAUSE_CLOSED;
+  let area: AreaId = "combat", items: readonly Interactable[] = [LOOT_CRATE];
+  const roamBlocked = (): GridPos[] => [...(area === "alcove" ? [] : demo.units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at)), ...solidInteractableTiles(items, area)];
+  const syncInteract = (nowMs: number): void => {
+    const lead = demo.units.find((u) => u.id === "arbiter" && u.alive), roam = phase === "roam";
+    if (roam && lead !== undefined && !demo.roamWalking(nowMs)) {
+      const hop = passageAt(area, lead.at);
+      if (hop !== null) {
+        area = hop.to;
+        demo.placeRoamActor(hop.spawn);
+      }
+    }
+    demo.setRoamArt(roam ? { area, items } : null);
+    const near = lead === undefined ? null : findAdjacentInteractable(lead.at, items, area);
+    ui.showInteract(roam, interactButtonView(near, readOnly || pause.open || demo.roamWalking(nowMs)));
+    ui.showToast(roam ? toastText(items, nowMs) : "");
+  };
   let aura = 60, ult = 75, ctr = maxCtr, wave = 1, qSeq = 0, pickingSkill: string | null = null, wireState: { tile: GridPos | null; orient: WireOrient } | null = null, queue: QueuedAction[] = [];
   const liveUnits = (): QueueUnit[] => {
     let fi = 0;
@@ -363,6 +380,7 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
       }
       hud.update(hudState());
     }
+    syncInteract(nowMs);
     if (!playback.isPlaying()) return;
     const emitted = playback.tick(nowMs, {
       cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows, hazards,
@@ -402,7 +420,7 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
       if (readOnly || phase !== "roam" || pause.open || demo.roamWalking(clock.now())) return;
       const lead = demo.units.find((u) => u.id === "arbiter" && u.alive);
       if (lead === undefined) return;
-      const to = roamStep(lead.at, dc, dr, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, demo.units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at));
+      const to = roamStep(lead.at, dc, dr, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, roamBlocked());
       if (to !== null) {
         demo.startRoamWalk([lead.at, to], clock.now(), ROAM_DEFAULTS.roamStepMs);
       }
@@ -411,6 +429,15 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     onResume: resume,
     onFullscreen: () => fullscreen(document.fullscreenElement === null),
     onAutoFullscreen: () => ui.showPause((pause = pauseReduce(pause, "toggle-auto")), document.fullscreenElement !== null),
+    onInteract: () => {
+      const lead = demo.units.find((u) => u.id === "arbiter" && u.alive);
+      if (readOnly || phase !== "roam" || pause.open || lead === undefined || demo.roamWalking(clock.now())) return;
+      const near = findAdjacentInteractable(lead.at, items, area);
+      if (near === null) return;
+      items = triggerInteractable(items, near.id, clock.now()).interactables;
+      syncInteract(clock.now());
+      driver.touch();
+    },
   });
   ui.showPause(pause, false);
   window.addEventListener("keydown", (ev) => {
@@ -431,7 +458,7 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
       const hit = clientToStageTile(ev.clientX, ev.clientY, canvas.getBoundingClientRect(), rb.devW, rb.devH, lastFrame, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH);
       const lead = demo.units.find((u) => u.id === "arbiter" && u.alive);
       if (hit === null || lead === undefined) return;
-      const path = roamTapPath(lead.at, hit, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, demo.units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at));
+      const path = roamTapPath(lead.at, hit, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, roamBlocked());
       if (path !== null) {
         demo.startRoamWalk(path, clock.now(), ROAM_DEFAULTS.roamStepMs);
       }
diff --git a/tools/play-stage/roam-interact.ts b/tools/play-stage/roam-interact.ts
new file mode 100644
index 0000000..59fe549
--- /dev/null
+++ b/tools/play-stage/roam-interact.ts
@@ -0,0 +1,48 @@
+import { type HudRect } from "./combat-hud-model.ts";
+import { type GridPos } from "./combat-queue.ts";
+
+export type AreaId = "combat" | "alcove";
+export type Interactable = { readonly id: string; readonly role: string; readonly area: AreaId; readonly at: GridPos; readonly tag: string; readonly actionLabel: string; readonly reward: string; readonly solid: boolean; readonly consumed: boolean; readonly openedAtMs?: number };
+export type Passage = { readonly area: AreaId; readonly at: GridPos; readonly glyph: string; readonly to: AreaId; readonly spawn: GridPos };
+export const H4B_DEFAULTS = { passageCol: 7, leftCol: 0, row: 3, alcoveSpawnCol: 1, combatSpawnCol: 6, crateCol: 5, openMs: 420, toastMs: 1800, btnH: 64, btnMinH: 56, btnMaxW: 176, insetPx: 12, gapPx: 10, dpadSidePx: 146, toastH: 28, toastTopPx: 132, zero: 0, one: 1 } as const;
+export const LOOT_CRATE: Interactable = { id: "alcove-crate", role: "crate", area: "alcove", at: { c: H4B_DEFAULTS.crateCol, r: H4B_DEFAULTS.row }, tag: "[!] LOOT CRATE", actionLabel: "OPEN CRATE", reward: "+1 AURA CELL", solid: true, consumed: false };
+export const PASSAGES: readonly Passage[] = [
+  { area: "combat", at: { c: H4B_DEFAULTS.passageCol, r: H4B_DEFAULTS.row }, glyph: ">>", to: "alcove", spawn: { c: H4B_DEFAULTS.alcoveSpawnCol, r: H4B_DEFAULTS.row } },
+  { area: "alcove", at: { c: H4B_DEFAULTS.leftCol, r: H4B_DEFAULTS.row }, glyph: "<<", to: "combat", spawn: { c: H4B_DEFAULTS.combatSpawnCol, r: H4B_DEFAULTS.row } },
+];
+const same = (a: GridPos, b: GridPos): boolean => a.c === b.c && a.r === b.r;
+export function findAdjacentInteractable(actorAt: GridPos, interactables: readonly Interactable[], area: AreaId): Interactable | null {
+  return interactables.find((it) => it.area === area && !it.consumed && Math.abs(it.at.c - actorAt.c) + Math.abs(it.at.r - actorAt.r) === H4B_DEFAULTS.one) ?? null;
+}
+export function triggerInteractable(interactables: readonly Interactable[], id: string, nowMs: number): { readonly interactables: readonly Interactable[]; readonly toast: string; readonly openedAtMs: number } {
+  const hit = interactables.find((it) => it.id === id && !it.consumed);
+  if (hit === undefined) return { interactables, toast: "", openedAtMs: nowMs };
+  return { interactables: interactables.map((it) => (it.id === id ? { ...it, consumed: true, openedAtMs: nowMs } : it)), toast: openedToast(hit), openedAtMs: nowMs };
+}
+export function passageAt(area: AreaId, at: GridPos): Passage | null {
+  return PASSAGES.find((p) => p.area === area && same(p.at, at)) ?? null;
+}
+export function areaPassages(area: AreaId): readonly Passage[] {
+  return PASSAGES.filter((p) => p.area === area);
+}
+export function solidInteractableTiles(interactables: readonly Interactable[], area: AreaId): readonly GridPos[] {
+  return interactables.filter((it) => it.area === area && it.solid).map((it) => it.at);
+}
+export function interactButtonView(near: Interactable | null, locked: boolean): { readonly label: string; readonly sub: string; readonly lit: boolean; readonly disabled: boolean } {
+  if (near === null || locked) return { label: "INTERACT", sub: "", lit: false, disabled: true };
+  return { label: "INTERACT", sub: near.actionLabel, lit: true, disabled: false };
+}
+const openedToast = (it: Interactable): string => it.reward + " \u00b7 " + (it.role === "crate" ? "CRATE" : it.tag) + " OPENED";
+export function openFlash(it: Interactable, nowMs: number, reduce: boolean): number {
+  if (it.openedAtMs === undefined || reduce) return H4B_DEFAULTS.zero;
+  const t = (nowMs - it.openedAtMs) / H4B_DEFAULTS.openMs;
+  return t >= H4B_DEFAULTS.one || t < H4B_DEFAULTS.zero ? H4B_DEFAULTS.zero : H4B_DEFAULTS.one - t;
+}
+export function toastText(interactables: readonly Interactable[], nowMs: number): string {
+  const last = interactables.filter((it) => it.openedAtMs !== undefined && nowMs >= it.openedAtMs && nowMs - it.openedAtMs < H4B_DEFAULTS.toastMs).at(-1);
+  return last === undefined ? "" : openedToast(last);
+}
+export function planInteractLayout(viewW: number, viewH: number): { readonly button: HudRect; readonly toast: HudRect } {
+  const d = H4B_DEFAULTS, left = d.insetPx + d.dpadSidePx + d.gapPx, w = Math.max(44, Math.min(d.btnMaxW, viewW - d.insetPx - left));
+  return { button: { id: "roam-interact", x: viewW - d.insetPx - w, y: viewH - d.insetPx - d.btnH, w, h: d.btnH }, toast: { id: "roam-toast", x: d.insetPx, y: d.toastTopPx, w: viewW - d.insetPx * 2, h: d.toastH } };
+}
diff --git a/tools/play-stage/roam-ui.ts b/tools/play-stage/roam-ui.ts
index f96c182..a211f7a 100644
--- a/tools/play-stage/roam-ui.ts
+++ b/tools/play-stage/roam-ui.ts
@@ -1,9 +1,13 @@
 import { DPAD_DIRS } from "./stage-frame.ts";
 import { QTE_SLOT_TEXT, ROAM_DEFAULTS, type PauseState } from "./roam-afterglow.ts";
 const mk = <K extends keyof HTMLElementTagNameMap>(tag: K, props?: Partial<HTMLElementTagNameMap[K]>): HTMLElementTagNameMap[K] => Object.assign(document.createElement(tag), props);
-const ROAM_CSS = "#area-clear{position:fixed;left:0;right:0;top:96px;z-index:25;text-align:center;font:700 28px monospace;letter-spacing:6px;color:#f8cc48;text-shadow:0 0 10px #000,2px 2px 0 #0a0b14;pointer-events:none;display:none}#area-clear.on{display:block}#roam-dpad.h4a button{width:46px;height:46px;min-width:46px;min-height:46px;padding:0;border:2px solid #8a7340;border-radius:8px;background:#161c2c;color:#48f4ff;font-size:16px;line-height:1;box-sizing:border-box;touch-action:manipulation}#roam-dpad.h4a button:active{border-color:#48f4ff;background:#1e2940}#roam-dpad.h4a{grid-template-columns:repeat(3,46px);grid-template-rows:repeat(3,46px);gap:4px;left:12px;bottom:12px;animation:h4a-slide .42s ease both}#roam-dpad.h4a.still{animation:none}#roam-dpad.h4a .dpad-hub{grid-column:2;grid-row:2;border-color:#8a7340;border-radius:50%}@keyframes h4a-slide{from{transform:translateY(180px);opacity:0}to{transform:none;opacity:1}}#pause-layer{position:fixed;inset:0;z-index:40;background:rgba(6,8,16,.62);display:none}#pause-layer.on{display:block}#pause-sheet{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(300px,calc(100vw - 24px));padding:12px;display:flex;flex-direction:column;gap:8px;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;font-family:monospace;color:#eef4ff;box-sizing:border-box}#pause-sheet *{box-sizing:border-box}.ps-title{height:32px;flex:none;display:flex;align-items:center;justify-content:center;font:700 15px monospace;letter-spacing:3px;color:#f8cc48}.ps-btn{height:48px;flex:none;margin:0;padding:0 8px;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 13px monospace;cursor:pointer;touch-action:manipulation}.ps-btn.on{border-color:#48f4ff;color:#48f4ff}.ps-qte{height:48px;flex:none;display:flex;align-items:center;justify-content:center;border:1px dashed #485878;color:#8fa3c8;font:700 12px monospace}.ps-status{position:absolute;left:0;right:0;top:100%;margin-top:6px;text-align:center;font:700 11px monospace;color:#f8cc48}#combat-hud .ch-orbs,#combat-hud .ch-end,#combat-hud .ch-skill{transition:transform .42s ease,opacity .42s ease}#combat-hud.roam .ch-orbs,#combat-hud.roam .ch-end,#combat-hud.roam .ch-skill,#combat-hud.roam #combat-queue,#combat-hud.roam #combat-picker,#combat-hud.roam #combat-wire-tray,#combat-hud.roam .ch-clear,#combat-hud.roam .ch-pback,#combat-hud.roam .ch-tcard,#combat-hud.roam .ch-wtray,#combat-hud.roam .ch-worient,#combat-hud.roam .ch-wconfirm{transform:translateY(220px);opacity:0;pointer-events:none}#combat-hud.roam [data-hud=speed]{display:none!important}#combat-hud .ch-bar-fill.ruby{background:linear-gradient(180deg,#ff6670,#c82438)}@media (prefers-reduced-motion:reduce){#combat-hud .ch-orbs,#combat-hud .ch-end,#combat-hud .ch-skill{transition:none}#roam-dpad.h4a{animation:none}}";
-export type RoamUiCallbacks = { readonly onStep: (dc: number, dr: number) => void; readonly onResume: () => void; readonly onFullscreen: () => void; readonly onAutoFullscreen: () => void };
-export type RoamUiHandle = { showAreaClear(on: boolean): void; showDpad(on: boolean, slideIn: boolean): void; showPause(state: PauseState, fullscreenOn: boolean): void };
+const ROAM_CSS = "#area-clear{position:fixed;left:0;right:0;top:96px;z-index:25;text-align:center;font:700 28px monospace;letter-spacing:6px;color:#f8cc48;text-shadow:0 0 10px #000,2px 2px 0 #0a0b14;pointer-events:none;display:none}#area-clear.on{display:block}#roam-dpad.h4a button{width:46px;height:46px;min-width:46px;min-height:46px;padding:0;border:2px solid #8a7340;border-radius:8px;background:#161c2c;color:#48f4ff;font-size:16px;line-height:1;box-sizing:border-box;touch-action:manipulation}#roam-dpad.h4a button:active{border-color:#48f4ff;background:#1e2940}#roam-dpad.h4a{grid-template-columns:repeat(3,46px);grid-template-rows:repeat(3,46px);gap:4px;left:12px;bottom:12px;animation:h4a-slide .42s ease both}#roam-dpad.h4a.still{animation:none}#roam-dpad.h4a .dpad-hub{grid-column:2;grid-row:2;border-color:#8a7340;border-radius:50%}@keyframes h4a-slide{from{transform:translateY(180px);opacity:0}to{transform:none;opacity:1}}#roam-interact{position:fixed;right:12px;bottom:12px;z-index:20;width:min(176px,calc(100vw - 180px));height:64px;min-height:56px;display:none;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:0;border:2px solid #3a445e;border-radius:6px;background:#101522;color:#5d6a86;font:700 15px monospace;letter-spacing:2px;box-sizing:border-box;touch-action:manipulation}#roam-interact.on{display:flex}#roam-interact.lit{border-color:#d8b24c;color:#f8cc48;background:#0c1424;box-shadow:inset 0 0 0 1px #48f4ff,0 0 10px rgba(72,244,255,.35)}#roam-interact .ri-sub{font-size:12px;color:#48f4ff;letter-spacing:1px}#roam-interact .ri-sub:empty{display:none}#roam-toast{position:fixed;left:12px;right:12px;top:132px;z-index:25;text-align:center;font:700 13px monospace;letter-spacing:1px;color:#48f4ff;text-shadow:0 0 8px #000,1px 1px 0 #0a0b14;pointer-events:none;display:none}#roam-toast.on{display:block}#pause-layer{position:fixed;inset:0;z-index:40;background:rgba(6,8,16,.62);display:none}#pause-layer.on{display:block}#pause-sheet{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(300px,calc(100vw - 24px));padding:12px;display:flex;flex-direction:column;gap:8px;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;font-family:monospace;color:#eef4ff;box-sizing:border-box}#pause-sheet *{box-sizing:border-box}.ps-title{height:32px;flex:none;display:flex;align-items:center;justify-content:center;font:700 15px monospace;letter-spacing:3px;color:#f8cc48}.ps-btn{height:48px;flex:none;margin:0;padding:0 8px;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 13px monospace;cursor:pointer;touch-action:manipulation}.ps-btn.on{border-color:#48f4ff;color:#48f4ff}.ps-qte{height:48px;flex:none;display:flex;align-items:center;justify-content:center;border:1px dashed #485878;color:#8fa3c8;font:700 12px monospace}.ps-status{position:absolute;left:0;right:0;top:100%;margin-top:6px;text-align:center;font:700 11px monospace;color:#f8cc48}#combat-hud .ch-orbs,#combat-hud .ch-end,#combat-hud .ch-skill{transition:transform .42s ease,opacity .42s ease}#combat-hud.roam .ch-orbs,#combat-hud.roam .ch-end,#combat-hud.roam .ch-skill,#combat-hud.roam #combat-queue,#combat-hud.roam #combat-picker,#combat-hud.roam #combat-wire-tray,#combat-hud.roam .ch-clear,#combat-hud.roam .ch-pback,#combat-hud.roam .ch-tcard,#combat-hud.roam .ch-wtray,#combat-hud.roam .ch-worient,#combat-hud.roam .ch-wconfirm{transform:translateY(220px);opacity:0;pointer-events:none}#combat-hud.roam [data-hud=speed]{display:none!important}#combat-hud .ch-bar-fill.ruby{background:linear-gradient(180deg,#ff6670,#c82438)}@media (prefers-reduced-motion:reduce){#combat-hud .ch-orbs,#combat-hud .ch-end,#combat-hud .ch-skill{transition:none}#roam-dpad.h4a{animation:none}}";
+export type RoamUiCallbacks = { readonly onInteract: () => void; readonly onStep: (dc: number, dr: number) => void; readonly onResume: () => void; readonly onFullscreen: () => void; readonly onAutoFullscreen: () => void };
+export type RoamUiHandle = {
+  showAreaClear(on: boolean): void; showDpad(on: boolean, slideIn: boolean): void; showPause(state: PauseState, fullscreenOn: boolean): void;
+  showInteract(on: boolean, view: { readonly label: string; readonly sub: string; readonly lit: boolean; readonly disabled: boolean }): void;
+  showToast(text: string): void;
+};
 export function createRoamUi(cb: RoamUiCallbacks): RoamUiHandle {
   const banner = mk("div", { id: "area-clear", textContent: "AREA CLEAR" });
   const pad = mk("div", { id: "roam-dpad" });
@@ -37,7 +41,10 @@ export function createRoamUi(cb: RoamUiCallbacks): RoamUiHandle {
       cb.onResume();
     }
   });
-  document.body.append(mk("style", { textContent: ROAM_CSS }), banner, pad, layer);
+  const btn = mk("button", { type: "button", id: "roam-interact" }), main = mk("span", { className: "ri-main" }), sub = mk("span", { className: "ri-sub" }), toast = mk("div", { id: "roam-toast" });
+  btn.append(main, sub);
+  btn.addEventListener("click", cb.onInteract);
+  document.body.append(mk("style", { textContent: ROAM_CSS }), banner, pad, layer, btn, toast);
   return {
     showAreaClear: (on) => banner.classList.toggle("on", on),
     showDpad: (on, animate) => {
@@ -46,11 +53,23 @@ export function createRoamUi(cb: RoamUiCallbacks): RoamUiHandle {
     },
     showPause: (state, fullscreenOn) => {
       layer.classList.toggle("on", state.open);
-      for (const n of document.querySelectorAll<HTMLElement>("#combat-hud, #roam-dpad")) n.style.visibility = state.open ? "hidden" : "";
+      for (const n of document.querySelectorAll<HTMLElement>("#combat-hud, #roam-dpad, #roam-interact")) n.style.visibility = state.open ? "hidden" : "";
       fsBtn.textContent = fullscreenOn ? "EXIT FULLSCREEN" : "ENTER FULLSCREEN";
       autoBtn.textContent = "AUTO-FULLSCREEN ON FIRST TAP: " + (state.autoFs ? "ON" : "OFF");
       autoBtn.classList.toggle("on", state.autoFs);
       status.textContent = state.status ?? ROAM_DEFAULTS.noStatus;
     },
+    showInteract: (on, view) => {
+      btn.classList.toggle("on", on);
+      btn.classList.toggle("lit", view.lit);
+      btn.disabled = view.disabled;
+      main.textContent = view.label;
+      sub.textContent = view.sub;
+      btn.setAttribute("aria-label", view.sub === "" ? view.label : view.label + " \u00b7 " + view.sub);
+    },
+    showToast: (text) => {
+      toast.textContent = text;
+      toast.classList.toggle("on", text !== "");
+    },
   };
 }
```
