# Step H2 r1 — Triple-A Combat HUD v2 Shell on `steadyUi()`

**Done means:** on `?preset=combat-demo`, the Combat Test Realm displays the Triple-A Combat HUD v2 shell over the Style B full-screen stage: a top-left MMO portrait plate (`32×32` Nearest-Neighbor bust at exact `2×` integer scale, parameterized `1/2/3`-segment amber `CTR` track driven by `{ ctr, maxCtr }` clamped `1..3` with `2` px gaps and named default `HUD_DEFAULTS.maxCtr`, `ULT` purple-to-cyan energy bar, and dynamic companion mini-badge + HP bar omitted cleanly when absent), a top-right `W1/2 | 2X | ||` strip (strictly wave + speed + pause, no turn-owner tag; `2X` toggles `1×/2×` on the single engine clock and `||` toggles pause/resume), and a bottom deck with chamfered ruby HP & cyan Aura orbs on the left and `END` + 4 skill tiles (`IAIDO`, `DASH`, `WIRE`, `ULT`) on the right. Every interactive button (`2X`, `||`, `IAIDO`, `DASH`, `WIRE`, `ULT`, `END`) holds a `≥44×44 CSS px` hitbox with `0` pairwise overlap and `0` horizontal/vertical overflow on both `360×800` and `390×844`. All gauges are driven by generic named resource slots (unused gauges and absent companions omit cleanly), an optional `readOnly?: boolean` view-model flag dims/disables the 4 skill tiles + `END` for off-turn unit inspection (rendering both Arbiter and Kestrel profiles cleanly), and the HUD stays rock-steady (`0 px` shift) during camera shake alongside `steadyUi()` for `band: "ui"` draw commands. Editor stays on calm `r62`, zero `src/sim/` or `src/core/` edits, zero schema bumps, and all H1/C2/C2b framing, Roam D-pad, and Maker tests stay green.

Trial size: `338` counted lines (`+319 -19`), under the `350` target (hard cap `400`).

## What this step adds

1. **Pure HUD view-model, generic named resource slots, `CTR` parameterization & NN pixel bakers (`tools/play-stage/combat-hud-model.ts`).**
   - `HUD_DEFAULTS`: Law 12 named defaults (`minCtr: 1`, `maxCtr: 3`, `maxCtrCap: 3`, `ctrGapPx: 2`, `minHitPx: 44`, `topRightW: 138`, `orbPlateW: 84`, `endW: 72`, `endH: 44`, `skillH: 60`, `normalScale: 1`, `fastScale: 2`, `readOnly: false`). Zero bare literals right of `??`.
   - `resolveCtrTrack({ ctr, maxCtr }, trackPx)`: clamps `maxCtr` to `1..3` and `ctr` to `0..maxCtr`, returning `1..3` amber segments with `2` px gaps.
   - `resolveHudModel(state)`: partitions generic named resource slots by `shape` (`"orb" | "segments" | "bar"`) — omitting any unused slot or absent `companion` cleanly — and resolves `readOnly` for off-turn inspection (e.g. Kestrel `maxCtr: 1`, `ULT`, Arbiter partner badge, `BLAST`/`WIRE`/`SHIELD`/`ORBIT`).
   - `planCombatHudLayout(viewW, viewH, skillIds)`: deterministic CSS-pixel layout placing top-left portrait plate, top-right `W1/2 | 2X | ||` strip (`44×44` buttons), bottom-left orb plate (`84×108`), `END` (`72×44`), and 4 skill tiles (`61×60` on `360×800`, `69×60` on `390×844`) with `0` overlap and `0` overflow.
   - `bakeUnitBust(unitId)` (`32×32` NN Arbiter & Kestrel busts), `bakePartnerMini(unitId)` (`16×16` NN partner icons), and `bakeSkillIcon(id)` (`24×24` NN skill icons for `iaido`, `dash`, `wire`, `ult`, `blast`, `shield`).
2. **Triple-A Combat HUD v2 DOM/canvas shell (`tools/play-stage/combat-hud.ts`).**
   - `createCombatHud(initial, callbacks)` mounts fixed `#combat-hud` (`0 px` shift during `shakeCam`), paints `32×32` NN busts and icons with `imageSmoothingEnabled = false` and `image-rendering: pixelated`, disables/dims the 4 skill tiles + `END` when `readOnly` is true, keeps top-right strictly `W1/2 | 2X | ||`, and updates cleanly on `resize`.
3. **Combat Demo wiring (`tools/play-stage/page.ts`).**
   - Replaces the temporary `#demo-bar` in `startCombatDemo("combat")` with `createCombatHud(...)`, wiring `2X` to `clock.setTimeScale(1 | 2)`, `||` to `clock.pause() / clock.resume()`, `IAIDO`/`DASH`/`WIRE`/`ULT` to the existing Combat Demo beats, and `END` to turn/wave refresh (supporting `?ctr=1|2|3` and `?companion=0` for live inspection). Roam mode (`?preset=roam-demo`) keeps `#roam-dpad` only.

## Scope and layer rules

- Play/Test-side only; the maker editor stays on calm `r62`.
- Zero `src/sim/`, `src/core/`, or `src/types/` edits; zero schema bumps.
- One clock: `2X` and `||` drive the existing `createClock` instance (`setTimeScale`, `pause`, `resume`). No extra timers or rAF loops.
- Law 12 named defaults (`HUD_DEFAULTS`, `FALLBACK_ICON`), Law 13 bounded memory, Rule 8 one statement per line (including tests), zero `shadowBlur`, zero `kind ===` in `tools/play-stage/`.

## Out of scope / do not touch

- Do NOT pull H3 (Smart Target Picker / Queue → `READY`) or Phase 2 QTE into H2.
- Permanent pins: `tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`.
- Also untouched: `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `tools/maker/`, `src/editor/`, `tools/export/`, this guide, and `gh-pages`.

## Files

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `1c631e1` | `0a02468` |
| `tests/runtime/h2-combat-hud.test.ts` | A | — | `adcff27` |
| `tools/play-stage/combat-hud-model.ts` | A | — | `f75b353` |
| `tools/play-stage/combat-hud.ts` | A | — | `22430dd` |
| `tools/play-stage/page.ts` | M | `68ea628` | `21be84c` |

A builder may write equivalent code, but the behaviour, the file list and the gates are the step. Every changed path must be in this table.

## Tests

- New `tests/runtime/h2-combat-hud.test.ts` (4 tests). `tests/FLOOR` goes from `1568` to `1572`.
  1. `resolveCtrTrack` parameterizes `maxCtr` for `1`, `2`, and `3` segments with `1..2` px gaps, clamps out-of-range `ctr`/`maxCtr` to `[0..maxCtr]` / `[1..3]`, and applies `HUD_DEFAULTS.maxCtr` when omitted.
  2. `resolveHudModel` omits unused generic resource slots and absent companions cleanly, supports off-turn `readOnly: true` Kestrel profiles (`maxCtr: 1`, `ULT`, Arbiter partner badge, `BLAST`/`WIRE`/`SHIELD`/`ORBIT`), and `bakeUnitBust` produces `32×32` NN pixels for both Arbiter and Kestrel.
  3. `steadyUi` keeps `band: "ui"` draw commands at `0 px` net shift while `shakeCam` shifts the board during camera shake.
  4. `planCombatHudLayout` holds `≥44×44 CSS px` hitboxes for all 7 interactive buttons (`2X`, `||`, `END`, and 4 skill tiles) with `0` pairwise overlap and `0` horizontal/vertical overflow on `360×800` and `390×844`.

## Gates

- Environment: `export TMPDIR=/tmp`
- `npm run green`: exit 0, `1572` pass, `0` fail, `FLOOR 1572`, `typecheck`, `typecheck:tools`, `eslint`, `depcruise` 0, `check:state`, `check:law`, `check:diff` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh <base>`: at most `350` counted lines as the target, `400` hard cap.
- `node --test tests/tools/checks-box-paths.test.ts`: `7/7`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live phone-size check at `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3, with no backing-store override: `?preset=combat-demo` renders the Triple-A Combat HUD v2 (`32×32` NN bust, `1/2/3`-segment `CTR` via `?ctr=1|2|3`, `ULT` bar, companion badge, `W1/2 | 2X | ||`, ruby HP & cyan Aura orbs, `END` + 4 skill tiles) with all 7 buttons `≥44×44 CSS px`, `0` overlap, `0` overflow, `0 px` HUD shift during camera shake, all 4 idle units unclipped, zero side gutters, zero dead bottom void, `#roam-dpad` omitted; `?preset=roam-demo` keeps `#roam-dpad` and omits `#combat-hud`; Maker Demo Test & Empty Test pass with `0` errors.

## Base

- Build on main `ef440e719ae45788d385b5542948a46a3799fd68` (`FLOOR 1568`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-h2.md`. Never build on a later main that has other work.
- Branch `step/h2-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `a4cc84b7` on `ef440e71`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 1c631e1..0a02468 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1568
+1572
diff --git a/tests/runtime/h2-combat-hud.test.ts b/tests/runtime/h2-combat-hud.test.ts
new file mode 100644
index 0000000..adcff27
--- /dev/null
+++ b/tests/runtime/h2-combat-hud.test.ts
@@ -0,0 +1,56 @@
+import assert from "node:assert/strict";
+import { describe, it } from "node:test";
+import { fitView, shakeCam, snapCamera, steadyUi, type DrawList } from "../../src/runtime/render/index.ts";
+import { HUD_DEFAULTS, bakeUnitBust, planCombatHudLayout, resolveCtrTrack, resolveHudModel, type CombatHudState } from "../../tools/play-stage/combat-hud-model.ts";
+
+describe("H2 Triple-A Combat HUD v2", () => {
+  it("parameterizes CTR tracks for 1, 2, and 3 segments and clamps out-of-range values", () => {
+    for (const maxCtr of [1, 2, 3] as const) {
+      const t = resolveCtrTrack({ ctr: maxCtr - 1, maxCtr });
+      assert.deepEqual([t.maxCtr, t.segments.length, t.segments.filter((s) => s.filled).length], [maxCtr, maxCtr, maxCtr - 1]);
+      assert.ok(t.gapPx >= 1 && t.gapPx <= 2 && t.segments.every((s) => s.widthPx > 0));
+    }
+    assert.deepEqual([resolveCtrTrack({ ctr: -4, maxCtr: 0 }).maxCtr, resolveCtrTrack({ ctr: 9, maxCtr: 7 }).maxCtr], [HUD_DEFAULTS.minCtr, HUD_DEFAULTS.maxCtrCap]);
+    assert.deepEqual([resolveCtrTrack(undefined).ctr, resolveCtrTrack(undefined).maxCtr], [HUD_DEFAULTS.maxCtr, HUD_DEFAULTS.maxCtr]);
+  });
+
+  it("omits unused generic slots and supports readOnly off-turn Kestrel profiles", () => {
+    const minimal: CombatHudState = { unitId: "arbiter", unitName: "Knight", waveLabel: "W1/1", speed: 1, paused: false, resources: [{ id: "hp", label: "HP", shape: "orb", tone: "ruby", value: 40, max: 50 }], skills: [{ id: "iaido", label: "SLASH" }] };
+    const m = resolveHudModel(minimal);
+    assert.deepEqual([m.readOnly, m.orbs.length, m.segments.length, m.bars.length, m.companion], [false, 1, 0, 0, null]);
+    const kestrel: CombatHudState = { unitId: "kestrel", unitName: "Kestrel", waveLabel: "W1/2", speed: 1, paused: false, readOnly: true, resources: [{ id: "hp", label: "HP", shape: "orb", tone: "ruby", value: 90, max: 90 }, { id: "ctr", label: "CTR", shape: "segments", tone: "amber", value: 1, max: 1 }, { id: "ult", label: "ULT", shape: "bar", tone: "ult", value: 60, max: 100 }], companion: { id: "arbiter", name: "Arbiter", hp: 120, maxHp: 120 }, skills: [{ id: "blast", label: "BLAST" }, { id: "wire", label: "WIRE", cost: 20 }, { id: "shield", label: "SHIELD", cost: 15 }, { id: "orbit", label: "ORBIT", emphasis: "ult" }] };
+    const km = resolveHudModel(kestrel);
+    assert.deepEqual([km.readOnly, km.segments[0]?.track.maxCtr, km.companion?.id, km.bars.length], [true, 1, "arbiter", 1]);
+    assert.deepEqual([bakeUnitBust("arbiter").w, bakeUnitBust("kestrel").h], [32, 32]);
+  });
+
+  it("keeps band ui draw commands steady via steadyUi during camera shake", () => {
+    const fit = fitView(360, 800, 2, 32, 32);
+    const base = snapCamera(0, 0, 2);
+    const shaken = shakeCam(base, 6, -4, 256, 192, fit);
+    const dx = shaken.devX - base.devX;
+    const dy = shaken.devY - base.devY;
+    assert.ok(dx !== 0 || dy !== 0);
+    const raw: DrawList = { dueMs: 16, cmds: [{ band: "base", sheet: "cd:arbiter", sx: 0, sy: 0, sw: 32, sh: 32, dx: 64 - dx, dy: 96 - dy, dw: 64, dh: 64, op: "normal", flipX: false }, { band: "ui", sheet: "hud:plate", sx: 0, sy: 0, sw: 32, sh: 32, dx: 12 - dx, dy: 12 - dy, dw: 64, dh: 64, op: "normal", flipX: false }] };
+    const fixed = steadyUi(raw, dx, dy);
+    assert.deepEqual([fixed.cmds[1]?.dx, fixed.cmds[1]?.dy, fixed.cmds[0]?.dx], [12, 12, 64 - dx]);
+  });
+
+  it("holds >=44 CSS px hitboxes with 0 overlap and 0 overflow on 360x800 and 390x844", () => {
+    for (const [w, h] of [[360, 800], [390, 844]] as const) {
+      const lay = planCombatHudLayout(w, h, ["blast", "wire", "shield", "orbit"]);
+      assert.equal(lay.buttons.length, 7);
+      for (const b of lay.buttons) {
+        assert.ok(b.w >= 44 && b.h >= 44 && b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h, w + "x" + h + " " + b.id);
+      }
+      for (let i = 0; i < lay.buttons.length; i += 1) {
+        for (let j = i + 1; j < lay.buttons.length; j += 1) {
+          const a = lay.buttons[i];
+          const b = lay.buttons[j];
+          assert.ok(a !== undefined && b !== undefined);
+          assert.equal(a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y, false, a.id + " vs " + b.id);
+        }
+      }
+    }
+  });
+});
diff --git a/tools/play-stage/combat-hud-model.ts b/tools/play-stage/combat-hud-model.ts
new file mode 100644
index 0000000..f75b353
--- /dev/null
+++ b/tools/play-stage/combat-hud-model.ts
@@ -0,0 +1,81 @@
+import { STYLE_BIBLE, type Pixels, type Rgba } from "../../src/runtime/render/index.ts";
+export type HudResourceShape = "orb" | "segments" | "bar";
+export type HudResourceTone = "ruby" | "cyan" | "amber" | "ult";
+export type HudResourceSlot = { readonly id: string; readonly label: string; readonly shape: HudResourceShape; readonly tone: HudResourceTone; readonly value: number; readonly max: number };
+export type HudCompanionSpec = { readonly id: string; readonly name: string; readonly hp: number; readonly maxHp: number };
+export type HudSkillSpec = { readonly id: string; readonly label: string; readonly cost?: number | undefined; readonly emphasis?: "primary" | "ult" | undefined };
+export type CombatHudState = { readonly unitId: string; readonly unitName: string; readonly waveLabel: string; readonly speed: 1 | 2; readonly paused: boolean; readonly readOnly?: boolean | undefined; readonly resources: readonly HudResourceSlot[]; readonly companion?: HudCompanionSpec | undefined; readonly skills: readonly HudSkillSpec[] };
+export type CtrTrackView = { readonly ctr: number; readonly maxCtr: number; readonly gapPx: number; readonly segments: readonly { readonly index: number; readonly filled: boolean; readonly widthPx: number }[] };
+export type HudRect = { readonly id: string; readonly x: number; readonly y: number; readonly w: number; readonly h: number };
+export type CombatHudLayout = { readonly viewW: number; readonly viewH: number; readonly portrait: HudRect; readonly topRight: HudRect; readonly orbPlate: HudRect; readonly buttons: readonly HudRect[] };
+export const HUD_DEFAULTS = { minCtr: 1, maxCtr: 3, maxCtrCap: 3, ctrTrackPx: 90, ctrGapPx: 2, minHitPx: 44, padPx: 6, gapPx: 4, topRightW: 138, topRightH: 48, portraitH: 76, orbPlateW: 84, orbPlateH: 108, endW: 72, endH: 44, skillH: 60, normalScale: 1 as const, fastScale: 2 as const, zero: 0, bustSize: 32, miniSize: 16, iconSize: 24, readOnly: false } as const;
+const clampInt = (n: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, Math.floor(n)));
+export function resolveCtrTrack(input: { readonly ctr?: number; readonly maxCtr?: number } | undefined, trackPx: number = HUD_DEFAULTS.ctrTrackPx): CtrTrackView {
+  const maxCtr = clampInt(input?.maxCtr ?? HUD_DEFAULTS.maxCtr, HUD_DEFAULTS.minCtr, HUD_DEFAULTS.maxCtrCap);
+  const ctr = clampInt(input?.ctr ?? maxCtr, HUD_DEFAULTS.zero, maxCtr);
+  const gapPx = HUD_DEFAULTS.ctrGapPx;
+  const widthPx = Math.max(HUD_DEFAULTS.minCtr, Math.floor((trackPx - gapPx * (maxCtr - 1)) / maxCtr));
+  return { ctr, maxCtr, gapPx, segments: Array.from({ length: maxCtr }, (_, index) => ({ index, filled: index < ctr, widthPx })) };
+}
+export function resolveHudModel(state: CombatHudState): { readonly readOnly: boolean; readonly orbs: readonly HudResourceSlot[]; readonly segments: readonly (HudResourceSlot & { readonly track: CtrTrackView })[]; readonly bars: readonly HudResourceSlot[]; readonly companion: HudCompanionSpec | null } {
+  const orbs = state.resources.filter((r) => r.shape === "orb" && r.max > HUD_DEFAULTS.zero);
+  const segments = state.resources.filter((r) => r.shape === "segments" && r.max > HUD_DEFAULTS.zero).map((r) => ({ ...r, track: resolveCtrTrack({ ctr: r.value, maxCtr: r.max }) }));
+  const bars = state.resources.filter((r) => r.shape === "bar" && r.max > HUD_DEFAULTS.zero);
+  const companion = state.companion !== undefined && state.companion.maxHp > HUD_DEFAULTS.zero ? state.companion : null;
+  return { readOnly: state.readOnly ?? HUD_DEFAULTS.readOnly, orbs, segments, bars, companion };
+}
+export function planCombatHudLayout(viewW: number, viewH: number, skillIds: readonly string[] = ["iaido", "dash", "wire", "ult"]): CombatHudLayout {
+  const p = HUD_DEFAULTS.padPx, g = HUD_DEFAULTS.gapPx, hit = HUD_DEFAULTS.minHitPx;
+  const topRight: HudRect = { id: "top-right", x: Math.max(p, viewW - p - HUD_DEFAULTS.topRightW), y: p, w: HUD_DEFAULTS.topRightW, h: HUD_DEFAULTS.topRightH };
+  const portrait: HudRect = { id: "portrait", x: p, y: p, w: Math.max(120, Math.min(208, topRight.x - p - g)), h: HUD_DEFAULTS.portraitH };
+  const pauseBtn: HudRect = { id: "pause", x: topRight.x + topRight.w - 2 - hit, y: topRight.y + 2, w: hit, h: hit };
+  const speedBtn: HudRect = { id: "speed", x: pauseBtn.x - 2 - hit, y: topRight.y + 2, w: hit, h: hit };
+  const orbPlate: HudRect = { id: "orb-plate", x: p, y: viewH - p - HUD_DEFAULTS.orbPlateH, w: HUD_DEFAULTS.orbPlateW, h: HUD_DEFAULTS.orbPlateH };
+  const count = Math.max(1, skillIds.length), deckW = Math.max(hit * count, viewW - p - (orbPlate.x + orbPlate.w + p));
+  const tileW = Math.max(hit, Math.floor((deckW - g * (count - 1)) / count)), rowX = viewW - p - (tileW * count + g * (count - 1));
+  const skillY = viewH - p - HUD_DEFAULTS.skillH;
+  const endBtn: HudRect = { id: "end", x: viewW - p - HUD_DEFAULTS.endW, y: skillY - p - HUD_DEFAULTS.endH, w: HUD_DEFAULTS.endW, h: HUD_DEFAULTS.endH };
+  const skillBtns: HudRect[] = skillIds.map((id, i) => ({ id, x: rowX + i * (tileW + g), y: skillY, w: tileW, h: HUD_DEFAULTS.skillH }));
+  return { viewW, viewH, portrait, topRight, orbPlate, buttons: [speedBtn, pauseBtn, endBtn, ...skillBtns] };
+}
+type RectOp = readonly [number, number, number, number, Rgba];
+const WHITE: Rgba = [238, 244, 255, 255], CLOAK: Rgba = [36, 44, 62, 255], HAT_HI: Rgba = [66, 78, 102, 255];
+function bakeRects(s: number, ops: readonly RectOp[]): Pixels {
+  const px: Pixels = { w: s, h: s, data: new Uint8ClampedArray(s * s * 4) };
+  for (const [x0, y0, w, h, c] of ops) {
+    for (let y = Math.max(0, y0); y < Math.min(s, y0 + h); y += 1) {
+      for (let x = Math.max(0, x0); x < Math.min(s, x0 + w); x += 1) px.data.set(c, (y * s + x) * 4);
+    }
+  }
+  return px;
+}
+const ARBITER_BUST: readonly RectOp[] = [
+  [0, 0, 32, 32, STYLE_BIBLE.stageBg], [12, 4, 8, 3, STYLE_BIBLE.outline], [14, 5, 4, 2, STYLE_BIBLE.accentGold],
+  [4, 7, 24, 5, STYLE_BIBLE.outline], [6, 8, 20, 3, HAT_HI], [2, 11, 28, 3, CLOAK], [9, 14, 14, 7, STYLE_BIBLE.outline],
+  [10, 15, 5, 4, STYLE_BIBLE.accentCyan], [17, 15, 5, 4, STYLE_BIBLE.accentCyan], [11, 16, 2, 1, WHITE], [18, 16, 2, 1, WHITE],
+  [4, 21, 24, 11, STYLE_BIBLE.outline], [6, 22, 20, 10, CLOAK], [11, 21, 10, 9, STYLE_BIBLE.accentCrimson], [13, 22, 6, 5, WHITE], [14, 24, 4, 5, STYLE_BIBLE.accentCrimson],
+];
+const KESTREL_BUST: readonly RectOp[] = [
+  [0, 0, 32, 32, STYLE_BIBLE.stageBg], [14, 4, 4, 4, WHITE], [4, 14, 4, 4, WHITE], [24, 14, 4, 4, WHITE], [14, 24, 4, 4, STYLE_BIBLE.accentCrimson],
+  [8, 8, 16, 16, STYLE_BIBLE.outline], [10, 10, 12, 12, HAT_HI], [12, 12, 8, 8, STYLE_BIBLE.accentCyan], [13, 13, 3, 2, WHITE],
+];
+const KESTREL_MINI: readonly RectOp[] = [
+  [0, 0, 16, 16, STYLE_BIBLE.stageBg], [4, 4, 8, 8, STYLE_BIBLE.outline], [5, 5, 6, 6, HAT_HI], [6, 6, 4, 4, STYLE_BIBLE.accentCyan],
+  [7, 2, 2, 2, WHITE], [2, 7, 2, 2, WHITE], [12, 7, 2, 2, WHITE], [7, 12, 2, 2, STYLE_BIBLE.accentCrimson],
+];
+const ARBITER_MINI: readonly RectOp[] = [
+  [0, 0, 16, 16, STYLE_BIBLE.stageBg], [2, 3, 12, 3, HAT_HI], [4, 6, 8, 4, STYLE_BIBLE.outline],
+  [5, 7, 2, 2, STYLE_BIBLE.accentCyan], [9, 7, 2, 2, STYLE_BIBLE.accentCyan], [3, 10, 10, 6, CLOAK], [6, 10, 4, 5, STYLE_BIBLE.accentCrimson],
+];
+const SKILL_ICONS: Readonly<Record<string, readonly RectOp[]>> = {
+  iaido: [[5, 17, 3, 3, WHITE], [8, 14, 3, 3, WHITE], [11, 11, 3, 3, WHITE], [14, 8, 3, 3, WHITE], [17, 5, 3, 3, STYLE_BIBLE.accentCyan], [4, 18, 4, 3, STYLE_BIBLE.accentGold]],
+  dash: [[3, 6, 7, 13, STYLE_BIBLE.allyFill], [11, 5, 9, 15, CLOAK], [13, 7, 5, 3, STYLE_BIBLE.accentCyan], [13, 11, 5, 5, STYLE_BIBLE.accentCrimson]],
+  wire: [[3, 10, 18, 3, STYLE_BIBLE.accentCyan], [5, 9, 2, 5, WHITE], [17, 9, 2, 5, WHITE]],
+  shield: [[6, 4, 12, 14, STYLE_BIBLE.accentCyan], [8, 6, 8, 10, CLOAK], [10, 8, 4, 6, WHITE]],
+  blast: [[4, 10, 16, 4, STYLE_BIBLE.accentCyan], [10, 4, 4, 16, STYLE_BIBLE.accentCyan], [8, 8, 8, 8, WHITE]],
+  ult: [[10, 5, 4, 14, STYLE_BIBLE.accentCyan], [6, 7, 12, 4, STYLE_BIBLE.accentGold], [9, 5, 6, 6, WHITE]],
+};
+export const bakeUnitBust = (unitId: string): Pixels => bakeRects(HUD_DEFAULTS.bustSize, unitId === "kestrel" ? KESTREL_BUST : ARBITER_BUST);
+export const bakePartnerMini = (unitId: string): Pixels => bakeRects(HUD_DEFAULTS.miniSize, unitId === "arbiter" ? ARBITER_MINI : KESTREL_MINI);
+const FALLBACK_ICON: readonly RectOp[] = [[10, 5, 4, 14, STYLE_BIBLE.accentCyan], [6, 7, 12, 4, STYLE_BIBLE.accentGold], [9, 5, 6, 6, WHITE]];
+export const bakeSkillIcon = (id: string): Pixels => bakeRects(HUD_DEFAULTS.iconSize, [[0, 0, 24, 24, STYLE_BIBLE.stageBg], ...(SKILL_ICONS[id] ?? FALLBACK_ICON)]);
diff --git a/tools/play-stage/combat-hud.ts b/tools/play-stage/combat-hud.ts
new file mode 100644
index 0000000..22430dd
--- /dev/null
+++ b/tools/play-stage/combat-hud.ts
@@ -0,0 +1,130 @@
+import type { Pixels } from "../../src/runtime/render/index.ts";
+import { HUD_DEFAULTS, bakePartnerMini, bakeSkillIcon, bakeUnitBust, planCombatHudLayout, resolveHudModel, type CombatHudState, type HudRect } from "./combat-hud-model.ts";
+export type CombatHudCallbacks = { readonly onSpeed: () => void; readonly onPause: () => void; readonly onSkill: (skillId: string) => void; readonly onEnd: () => void };
+export type CombatHudHandle = { readonly el: HTMLElement; update(state: CombatHudState): void; remove(): void };
+const CSS = "#combat-hud{position:fixed;inset:0;z-index:20;pointer-events:none;font-family:monospace;color:#eef4ff;user-select:none;box-sizing:border-box}#combat-hud *{box-sizing:border-box}.ch-plate{position:fixed;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;pointer-events:auto}.ch-portrait{display:flex;align-items:center;gap:6px;padding:4px}.ch-bust{width:64px;height:64px;border:2px solid #d8b24c;background:#101420;image-rendering:pixelated;flex:none}.ch-gauges{display:flex;flex-direction:column;gap:5px;flex:1;min-width:0}.ch-row{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;letter-spacing:0.5px;line-height:1}.ch-lbl{width:26px;flex:none}.ch-ctr-lbl{color:#f8cc48}.ch-ult-lbl{color:#b698ff}.ch-segs{display:flex;align-items:center;height:11px;flex:1}.ch-seg{height:11px;border:1px solid #6b5222;background:#221c16;flex:1}.ch-seg.on{background:linear-gradient(180deg,#ffd870,#f4b43a);border-color:#ffe594}.ch-bar{height:10px;flex:1;border:1px solid #485878;background:#161c2c;overflow:hidden}.ch-bar-fill{height:100%;background:linear-gradient(90deg,#8c5aff,#4ce8ff)}.ch-comp{display:flex;align-items:center;gap:5px}.ch-mini{width:22px;height:16px;border:1px solid #48f4ff;background:#101420;image-rendering:pixelated;flex:none}.ch-comp-bar{height:7px;flex:1;border:1px solid #2b6878;background:#121c24;overflow:hidden}.ch-comp-fill{height:100%;background:#48f4ff}.ch-topr{display:flex;align-items:center;gap:2px;padding:0 2px}.ch-wave{font-size:11px;font-weight:700;color:#f8cc48;padding:0 4px;white-space:nowrap;flex:1;text-align:center}.ch-btn{margin:0;padding:0;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 12px monospace;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;flex:none}.ch-btn.active{border-color:#48f4ff;color:#48f4ff;background:#18273e}.ch-btn:disabled{opacity:0.45;cursor:default}.ch-orbs{display:flex;flex-direction:column;justify-content:space-between;padding:5px 7px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)}.ch-orb{width:46px;height:46px;border-radius:50%;border:2px solid #d8b24c;background:#181422;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;font:700 14px monospace;color:#fff;text-shadow:1px 1px 0 #0a0b14}.ch-orb:nth-child(2){align-self:flex-end}.ch-orb-fill{position:absolute;left:0;right:0;bottom:0}.ch-orb.ruby .ch-orb-fill{background:linear-gradient(180deg,#ff6670,#c82438)}.ch-orb.cyan .ch-orb-fill{background:linear-gradient(180deg,#70f0ff,#1a98c8)}.ch-orb-val{position:relative;z-index:1}.ch-end{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#141a2c;color:#f8cc48;font:700 13px monospace;letter-spacing:1px}.ch-skill{position:fixed;pointer-events:auto;flex-direction:column;gap:2px;padding:3px 2px;border:2px solid #8a7340;background:#101628}.ch-skill.ult{border-color:#f8cc48}.ch-skill-ico{width:32px;height:32px;image-rendering:pixelated}.ch-skill-lbl{font-size:10px;font-weight:700;letter-spacing:0.4px;line-height:1}.ch-skill-cost{position:absolute;top:2px;right:2px;padding:0 3px;background:#0a0e1a;border:1px solid #48f4ff;color:#48f4ff;font-size:9px;line-height:12px}";
+const pct = (v: number, m: number): string => Math.max(0, Math.min(100, Math.round((v / m) * 100))) + "%";
+const mk = <K extends keyof HTMLElementTagNameMap>(tag: K, props?: Partial<HTMLElementTagNameMap[K]>): HTMLElementTagNameMap[K] => Object.assign(document.createElement(tag), props);
+const place = (el: HTMLElement, r: HudRect | undefined): void => {
+  if (r === undefined) return;
+  Object.assign(el.style, { left: r.x + "px", top: r.y + "px", width: r.w + "px", height: r.h + "px" });
+};
+const size = (el: HTMLElement, r: HudRect | undefined): void => {
+  if (r === undefined) return;
+  Object.assign(el.style, { width: r.w + "px", height: r.h + "px" });
+};
+function paint(c: HTMLCanvasElement, px: Pixels): void {
+  const g = c.getContext("2d");
+  if (g === null) return;
+  g.imageSmoothingEnabled = false;
+  g.putImageData(new ImageData(new Uint8ClampedArray(px.data), px.w, px.h), 0, 0);
+}
+export function createCombatHud(initial: CombatHudState, cb: CombatHudCallbacks): CombatHudHandle {
+  const el = mk("div", { id: "combat-hud" });
+  el.append(mk("style", { textContent: CSS }));
+  const portrait = mk("div", { className: "ch-plate ch-portrait" });
+  const bust = mk("canvas", { width: HUD_DEFAULTS.bustSize, height: HUD_DEFAULTS.bustSize, className: "ch-bust" });
+  const gauges = mk("div", { className: "ch-gauges" });
+  portrait.append(bust, gauges);
+  const topRight = mk("div", { className: "ch-plate ch-topr" });
+  const waveEl = mk("span", { className: "ch-wave" });
+  const speedBtn = mk("button", { type: "button", className: "ch-btn" });
+  speedBtn.dataset["hud"] = "speed";
+  speedBtn.addEventListener("click", cb.onSpeed);
+  const pauseBtn = mk("button", { type: "button", className: "ch-btn" });
+  pauseBtn.dataset["hud"] = "pause";
+  pauseBtn.addEventListener("click", cb.onPause);
+  topRight.append(waveEl, speedBtn, pauseBtn);
+  const orbPlate = mk("div", { className: "ch-plate ch-orbs" });
+  const endBtn = mk("button", { type: "button", className: "ch-btn ch-end", textContent: "END" });
+  endBtn.dataset["hud"] = "end";
+  endBtn.addEventListener("click", cb.onEnd);
+  const miniCanvas = mk("canvas", { width: HUD_DEFAULTS.miniSize, height: HUD_DEFAULTS.miniSize, className: "ch-mini" });
+  const skillButtons = new Map<string, HTMLButtonElement>();
+  el.append(portrait, topRight, orbPlate, endBtn);
+  let lastState = initial;
+  const update = (state: CombatHudState): void => {
+    lastState = state;
+    const layout = planCombatHudLayout(window.innerWidth || 360, window.innerHeight || 800, state.skills.map((s) => s.id));
+    const model = resolveHudModel(state);
+    paint(bust, bakeUnitBust(state.unitId));
+    place(portrait, layout.portrait);
+    place(topRight, layout.topRight);
+    place(orbPlate, layout.orbPlate);
+    const btnMap = new Map(layout.buttons.map((b) => [b.id, b]));
+    size(speedBtn, btnMap.get("speed"));
+    size(pauseBtn, btnMap.get("pause"));
+    place(endBtn, btnMap.get("end"));
+    endBtn.disabled = model.readOnly;
+    waveEl.textContent = state.waveLabel;
+    speedBtn.textContent = state.speed === HUD_DEFAULTS.fastScale ? "2X" : "1X";
+    speedBtn.classList.toggle("active", state.speed === HUD_DEFAULTS.fastScale);
+    pauseBtn.textContent = state.paused ? "▶" : "||";
+    pauseBtn.classList.toggle("active", state.paused);
+    gauges.replaceChildren();
+    for (const seg of model.segments) {
+      const row = mk("div", { className: "ch-row" }), track = mk("div", { className: "ch-segs" });
+      track.style.gap = seg.track.gapPx + "px";
+      for (const s of seg.track.segments) track.append(mk("span", { className: s.filled ? "ch-seg on" : "ch-seg" }));
+      row.append(mk("span", { className: "ch-lbl ch-ctr-lbl", textContent: seg.label }), track);
+      gauges.append(row);
+    }
+    for (const bar of model.bars) {
+      const row = mk("div", { className: "ch-row" }), box = mk("div", { className: "ch-bar" }), fill = mk("div", { className: "ch-bar-fill" });
+      fill.style.width = pct(bar.value, bar.max);
+      box.append(fill);
+      row.append(mk("span", { className: "ch-lbl ch-ult-lbl", textContent: bar.label }), box);
+      gauges.append(row);
+    }
+    if (model.companion !== null) {
+      paint(miniCanvas, bakePartnerMini(model.companion.id));
+      const comp = mk("div", { className: "ch-comp" }), bar = mk("div", { className: "ch-comp-bar" }), fill = mk("div", { className: "ch-comp-fill" });
+      fill.style.width = pct(model.companion.hp, model.companion.maxHp);
+      bar.append(fill);
+      comp.append(miniCanvas, bar);
+      gauges.append(comp);
+    }
+    orbPlate.style.display = model.orbs.length > 0 ? "flex" : "none";
+    orbPlate.replaceChildren();
+    for (const orb of model.orbs) {
+      const o = mk("div", { className: "ch-orb " + orb.tone }), fill = mk("div", { className: "ch-orb-fill" });
+      fill.style.height = pct(orb.value, orb.max);
+      o.append(fill, mk("span", { className: "ch-orb-val", textContent: String(orb.value) }));
+      orbPlate.append(o);
+    }
+    const activeIds = new Set(state.skills.map((s) => s.id));
+    for (const [id, b] of skillButtons) {
+      if (activeIds.has(id)) continue;
+      b.remove();
+      skillButtons.delete(id);
+    }
+    for (const skill of state.skills) {
+      let btn = skillButtons.get(skill.id);
+      if (btn === undefined) {
+        btn = mk("button", { type: "button", className: skill.emphasis === "ult" ? "ch-btn ch-skill ult" : "ch-btn ch-skill" });
+        btn.dataset["hud"] = skill.id;
+        const ico = mk("canvas", { width: HUD_DEFAULTS.iconSize, height: HUD_DEFAULTS.iconSize, className: "ch-skill-ico" });
+        paint(ico, bakeSkillIcon(skill.id));
+        btn.append(ico);
+        if (skill.cost !== undefined) {
+          btn.append(mk("span", { className: "ch-skill-cost", textContent: String(skill.cost) }));
+        }
+        btn.append(mk("span", { className: "ch-skill-lbl", textContent: skill.label }));
+        btn.addEventListener("click", () => cb.onSkill(skill.id));
+        skillButtons.set(skill.id, btn);
+        el.append(btn);
+      }
+      btn.disabled = model.readOnly;
+      place(btn, btnMap.get(skill.id));
+    }
+  };
+  const onResize = (): void => update(lastState);
+  window.addEventListener("resize", onResize);
+  document.body.append(el);
+  update(initial);
+  const remove = (): void => {
+    window.removeEventListener("resize", onResize);
+    el.remove();
+  };
+  return { el, update, remove };
+}
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 68ea628..21be84c 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -17,7 +17,9 @@ import { createMatch, DEFAULT_SPELL_REACH } from "./match.ts";
 import { arriveIn, openBundled, openProject } from "./project.ts";
 import { PROJECT } from "./game.ts";
 import { createTouch } from "./touch.ts";
-import { COMBAT_DEMO_MOVES, COMBAT_DEMO_STAGE, createCombatDemo } from "./combat-demo.ts";
+import { COMBAT_DEMO_STAGE, createCombatDemo } from "./combat-demo.ts";
+import { createCombatHud } from "./combat-hud.ts";
+import { HUD_DEFAULTS, type CombatHudState } from "./combat-hud-model.ts";
 import { createDpad } from "./dpad.ts";
 import { planStageFrame, type FramePreference } from "./stage-frame.ts";
 import { DEV } from "./dev.ts"; // dev-only
@@ -232,25 +234,56 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     driver.start();
     return;
   }
-  const bar = Object.assign(document.createElement("div"), { id: "demo-bar" });
-  Object.assign(bar.style, { position: "fixed", left: "8px", right: "8px", bottom: "8px", display: "flex", flexWrap: "wrap", gap: "6px", zIndex: "20" });
-  for (const move of COMBAT_DEMO_MOVES) {
-    const btn = Object.assign(document.createElement("button"), { type: "button", textContent: move.label });
-    btn.dataset["move"] = move.id;
-    btn.addEventListener("click", () => {
-      demo.trigger(move.id, clock.now());
+  const q = new URLSearchParams(location.search), rawCtr = Number(q.get("ctr"));
+  const maxCtr = rawCtr === 1 || rawCtr === 2 || rawCtr === 3 ? rawCtr : HUD_DEFAULTS.maxCtr, showComp = q.get("companion") !== "0";
+  let aura = 60, ult = 75, ctr = maxCtr, wave = 1;
+  const hudState = (): CombatHudState => {
+    const mc = demo.units.find((u) => u.id === "arbiter"), ally = demo.units.find((u) => u.id === "kestrel");
+    return {
+      unitId: "arbiter", unitName: "Arbiter", waveLabel: "W" + wave + "/2",
+      speed: clock.timeScale === HUD_DEFAULTS.fastScale ? HUD_DEFAULTS.fastScale : HUD_DEFAULTS.normalScale, paused: clock.paused,
+      resources: [
+        { id: "hp", label: "HP", shape: "orb", tone: "ruby", value: mc ? mc.val : 0, max: mc ? mc.maxVal : 120 },
+        { id: "aura", label: "AURA", shape: "orb", tone: "cyan", value: aura, max: 100 },
+        { id: "ctr", label: "CTR", shape: "segments", tone: "amber", value: ctr, max: maxCtr },
+        { id: "ult", label: "ULT", shape: "bar", tone: "ult", value: ult, max: 100 },
+      ],
+      companion: showComp && ally !== undefined ? { id: ally.id, name: "Kestrel", hp: ally.val, maxHp: ally.maxVal } : undefined,
+      skills: [{ id: "iaido", label: "IAIDO", cost: 0 }, { id: "dash", label: "DASH", cost: 15 }, { id: "wire", label: "WIRE", cost: 20 }, { id: "ult", label: "ULT", emphasis: "ult" }],
+    };
+  };
+  const hud = createCombatHud(hudState(), {
+    onSpeed: () => {
+      clock.setTimeScale(clock.timeScale === HUD_DEFAULTS.fastScale ? HUD_DEFAULTS.normalScale : HUD_DEFAULTS.fastScale);
+      hud.update(hudState());
+    },
+    onPause: () => {
+      if (clock.paused) {
+        clock.resume();
+      } else {
+        clock.pause();
+      }
+      hud.update(hudState());
+    },
+    onSkill: (id) => {
+      const move = id === "iaido" ? "iaido" : id === "dash" ? "dash-through" : id === "wire" ? "tripwire" : demo.units.find((u) => u.id === "ronin-1")?.alive ? "crit-ko" : "execution";
+      demo.trigger(move, clock.now());
+      aura = Math.max(0, aura - (id === "dash" ? 15 : id === "wire" ? 20 : 0));
+      ult = id === "ult" ? 0 : Math.min(100, ult + (id === "iaido" ? 15 : id === "dash" ? 20 : 0));
       driver.touch();
-    });
-    bar.append(btn);
-  }
-  const rst = Object.assign(document.createElement("button"), { type: "button", textContent: "Reset" });
-  rst.addEventListener("click", () => {
-    demo.reset();
-    driver.touch();
+      hud.update(hudState());
+    },
+    onEnd: () => {
+      if (!demo.units.some((u) => u.side === "foe" && u.alive)) {
+        demo.reset();
+        wave = wave === 1 ? 2 : 1;
+      }
+      aura = Math.min(100, aura + 25);
+      ctr = maxCtr;
+      driver.touch();
+      hud.update(hudState());
+    },
   });
-  bar.append(rst);
-  bar.append(Object.assign(document.createElement("style"), { textContent: "#demo-bar button{min-height:44px;padding:8px 12px;box-sizing:border-box}" }));
-  document.body.append(bar);
   driver.start();
 }
 const bootCanvas = document.querySelector("#board");
```
