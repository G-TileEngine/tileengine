# Step C1 r1 — Phase 1a Combat Presentation Bridge

**Done means:**
- **Combat cues (`src/runtime/scene/combat-cues.ts`, EA-R6):** `createCombatCues()` owns `SceneUnit.action` (`move` / `attack` / `hit` / `die`), whole-pixel procedural lunge (4 px) and recoil (3 px) over 140 ms, and death-hold ghosts capped at 8. `flushImpact(actionId)` is an atomic latch, once per action id, with at most 8 pending impacts. It is driven by the single `raf-driver.ts` clock. Impact comes from fx-player `contact` / `fx:hit`, or from the 90 ms `impactMs` fallback. A flushed impact is recorded with `chain?: "post-impact"`. On impact the cue releases held visual cleanup, starts the `#FFF0C8` chip-drain from the pre-hit value, applies feel.ts hit-stop and shake while respecting reduced motion, and spawns a world-band 5×7 damage pop or callout.
- **Clip points and events:** `tools/play-stage/art.ts` keeps stored clip `points` (`hand` / `tip` / `head` / `centre`) and `events` (`release` / `contact`) on the scene asset. `readClipMeta` reads them through `clipPoints` and `clipEvents`.
- **Compact 5×7 bitmap font (`src/runtime/render/pixel-ui.ts`):** 1 px strokes, 1 px tracking, integer nearest-neighbour ×2/×3/×4, and a 1 px 8-way outline. Glyphs cover A–Z, 0–9, `!-+.,:?` and space. Damage pops are `#FFFFFF` ×4 on impact, then `#FFD65A` ×3 while rising, with a `#781E14` shadow. Badges `STUNNED!` / `CRIT!` / `COUNTER!` / `BONUS!` use a `#0A1622` plate at alpha 225, a 2 px gold `#F8CC48` outer edge and an inner cyan `#48F4FF` edge at alpha 200.
- **HP bars and contact ellipse:** elite bars use a `#D6AA46` border, `#E83842` fill and `#FFF0C8` chip-drain. Ally bars use a `#38D6DE` fill and `#30788C` outline. Each living unit gets a grounded contact ellipse of `(6, 8, 14)` at alpha 165.
- **Play-stage wiring (`tools/play-stage/page.ts`):** Test reads reduced motion and shake (`off` when reduced motion is on, otherwise `full`) and feeds them into combat cues and the scene link. Cue pixels are served before match pixels. The cue world is memoised while idle so the scene cache still holds. `driver.start()` runs after the picture load finishes and `match.pictures` has applied, so the first drawn sheets are the loaded pictures rather than placeholders. Presentation is wired in `page.ts`, not `board.ts`: changing `board.ts` overlay identity broke the existing picture, marker and overlay-count tests.
- **Tests and floor:** add `tests/runtime/c1-combat-cues.test.ts` (4 tests) covering the atomic `flushImpact` latch, `chain: "post-impact"`, the death-hold cap of 8, lunge/recoil, reduce gating, clip points/events, 5×7 metrics and render, HP chip-drain and the contact ellipse. Update the scene fence for `combat-cues.ts`. Bump `tests/FLOOR` from `1549` to `1553`.

## Scope & layer rules

- C1 reopens `src/runtime/scene/` and `src/runtime/render/`. The touched `src/` files are `src/runtime/scene/combat-cues.ts`, `src/runtime/render/pixel-ui.ts` and `src/runtime/render/index.ts`.
- `match-link.ts` stays pure and stateless (EA-R6). `src/sim/` and `src/rules/battle/` stay untouched (EA-R1). Game rules (HP, mana, card cost) stay out of the core. Cue code uses `val` / `amount`, because the scene fence bans the words `hp` and `damage`.
- Rule 8 (one statement per line, including tests; no braceless `if` except `continue` / `return`), Law 12 (no bare literal right of `??` in src/tools/scripts) and Law 13 (bounded memory) apply.
- The maker only authors data. The engine runs the rules.

## Out of scope / do not touch

- Permanent pins, never edited:
  - `tools/art-bake/body.ts`
  - `src/types/core-types.ts`
  - `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`
  - `.dependency-cruiser.cjs`
  - `package.json`
  - `scripts/check-law.sh`
- Also do not touch `src/sim/`, `src/rules/battle/`, `src/runtime/scene/match-link.ts`, `tools/play-stage/board.ts`, this guide, and `gh-pages`.
- Blank / Empty Test does not start until a unit is on the stage. An Empty project has no units, and its unit picker is empty, so Test shows `Place a unit on this stage to test it.` That is existing product behaviour, not part of C1.

## Files

| File | Action | Blob |
|---|---|---|
| `src/runtime/render/index.ts` | M | `4a2703d` |
| `src/runtime/render/pixel-ui.ts` | A | `ecd2cad` |
| `src/runtime/scene/combat-cues.ts` | A | `4faa596` |
| `tests/FLOOR` | M | `7860a54` |
| `tests/runtime/c1-combat-cues.test.ts` | A | `f8eb680` |
| `tests/runtime/scene/scene-fence.test.ts` | M | `93a7af7` |
| `tools/play-stage/art.ts` | M | `132da3c` |
| `tools/play-stage/page.ts` | M | `98fccac` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table. For an added file the blob is the trial blob. For a modified file the blob is the blob at the base.

## Tests

- `tests/runtime/c1-combat-cues.test.ts` (4):
  1. `flushImpact` fires cleanup, chip-drain, hit-stop, shake, pops and the post-impact chain atomically.
  2. Pending impacts and death-hold ghosts stay within the Law 13 caps, and reduce is honoured.
  3. Clip points and events are kept on the scene asset and read by `readClipMeta`.
  4. Style Bible 5×7 pops, plated badges, elite/ally HP bars and contact ellipses bake.
- `tests/runtime/scene/scene-fence.test.ts`: the scene folder list includes `combat-cues.ts`, with its import allow-list.

## Environment

- Set `export TMPDIR=/tmp` before running tests and smokes.
- Run `b2s` smoke on a fixed non-zero port (never port 0).

## Base

- Build on main `494e7b5b90af936d7e5408fdb70d8b0c30db0b06` (FLOOR 1549). Current `origin/main` is that commit. If main has moved only by docs commits, or CoS has pushed the C1 kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-c1.md` and cut `step/c1-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `26a2f950`, tree `36a0627b` on `494e7b5b`; full diff)

```diff
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 4a2703dcd8fec9d36808d25d5a0dfd881f62bf2d..2c3f5ed40b5b37c6d4e7c762496e58c62c2c2a2b 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -21,3 +21,4 @@ export { FX_BUDGET, FX_GROUND_ORDER, PARTICLES, capCounts, particleAt, particleR
 export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag } from "./fx-look.ts";
 export { clipIndex, createFxLive, type FxLive, type LiveEvent, type LiveFx, type LiveGrid, type LiveOut, type LiveUnit } from "./fx-live.ts";
 export { GLOW, LIGHTING_DEFAULT, LIGHTING_REGIMES, QUANT, REGIMES, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH, regimeIndex, rint, sunApply, sunTables, sunTop, type Lighting, type Regime, type SunTables } from "./sun.ts";
+export { GLYPHS_5X7, STYLE_BIBLE, bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, drawPxText, measurePxText, type Rgba } from "./pixel-ui.ts";
diff --git a/src/runtime/render/pixel-ui.ts b/src/runtime/render/pixel-ui.ts
new file mode 100644
index 0000000000000000000000000000000000000000..ecd2cad981acbacfc3606673dc31d949ae2d4288
--- /dev/null
+++ b/src/runtime/render/pixel-ui.ts
@@ -0,0 +1,88 @@
+import type { Pixels } from "./bakes.ts";
+
+export type Rgba = readonly [number, number, number, number];
+export const STYLE_BIBLE = {
+  contact: [6, 8, 14, 165] as Rgba, outline: [10, 11, 20, 255] as Rgba, dmgShadow: [120, 30, 20, 255] as Rgba,
+  dmgImpact: [255, 255, 255, 255] as Rgba, dmgRise: [255, 214, 90, 255] as Rgba, badgePlate: [10, 22, 34, 225] as Rgba,
+  badgeGold: [248, 204, 72, 255] as Rgba, badgeCyan: [72, 244, 255, 200] as Rgba, badgeFill: [255, 236, 110, 255] as Rgba,
+  badgeOutline: [20, 50, 70, 255] as Rgba, barPlate: [12, 15, 24, 225] as Rgba, eliteBorder: [214, 170, 70, 255] as Rgba,
+  eliteFill: [232, 56, 66, 255] as Rgba, eliteHi: [255, 130, 136, 255] as Rgba, chipTail: [255, 240, 200, 255] as Rgba,
+  allyBorder: [48, 120, 140, 255] as Rgba, allyFill: [56, 214, 222, 255] as Rgba, allyHi: [170, 252, 255, 255] as Rgba, notch: [12, 15, 24, 170] as Rgba,
+} as const;
+const NO_ROW = 0, SPACE = " ", BLANK_GLYPH: readonly number[] = [0, 0, 0, 0, 0, 0, 0];
+export const GLYPHS_5X7: Readonly<Record<string, readonly number[]>> = {
+  "0": [14, 17, 19, 21, 25, 17, 14], "1": [4, 12, 4, 4, 4, 4, 14], "2": [14, 17, 1, 2, 4, 8, 31], "3": [30, 1, 1, 14, 1, 1, 30], "4": [2, 6, 10, 18, 31, 2, 2],
+  "5": [31, 16, 30, 1, 1, 17, 14], "6": [6, 8, 16, 30, 17, 17, 14], "7": [31, 1, 2, 4, 8, 8, 8], "8": [14, 17, 17, 14, 17, 17, 14], "9": [14, 17, 17, 15, 1, 1, 14],
+  A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14], D: [30, 17, 17, 17, 17, 17, 30], E: [31, 16, 16, 30, 16, 16, 31],
+  F: [31, 16, 16, 30, 16, 16, 16], G: [14, 17, 16, 19, 17, 17, 14], H: [17, 17, 17, 31, 17, 17, 17], I: [31, 4, 4, 4, 4, 4, 31], J: [7, 2, 2, 2, 18, 18, 12],
+  K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31], M: [17, 27, 21, 21, 17, 17, 17], N: [17, 25, 25, 21, 19, 19, 17], O: [14, 17, 17, 17, 17, 17, 14],
+  P: [30, 17, 17, 30, 16, 16, 16], Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4],
+  U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 27, 17], X: [17, 17, 10, 4, 10, 17, 17], Y: [17, 17, 10, 4, 4, 4, 4],
+  Z: [31, 1, 2, 4, 8, 16, 31], "!": [4, 4, 4, 4, 4, 0, 4], "-": [0, 0, 0, 31, 0, 0, 0], "+": [0, 4, 4, 31, 4, 4, 0], ".": [0, 0, 0, 0, 0, 0, 4],
+  ",": [0, 0, 0, 0, 0, 4, 8], ":": [0, 4, 0, 0, 0, 4, 0], "?": [14, 17, 2, 4, 4, 0, 4], " ": BLANK_GLYPH,
+};
+const blank = (w: number, h: number): Pixels => ({ w, h, data: new Uint8ClampedArray(w * h * 4) });
+function putRect(px: Pixels, x0: number, y0: number, w: number, h: number, rgba: Rgba): void {
+  const x1 = Math.min(px.w, x0 + w), y1 = Math.min(px.h, y0 + h);
+  for (let y = Math.max(0, y0); y < y1; y += 1) {
+    for (let x = Math.max(0, x0); x < x1; x += 1) px.data.set(rgba, (y * px.w + x) * 4);
+  }
+}
+export const measurePxText = (text: string, scale: number): { readonly w: number; readonly h: number } => {
+  const s = Math.max(1, Math.round(scale));
+  return text.length === 0 ? { w: 0, h: 0 } : { w: (text.length * 6 - 1) * s, h: 7 * s };
+};
+export function drawPxText(px: Pixels, text: string, ox: number, oy: number, scale: number, fill: Rgba, outline: Rgba = STYLE_BIBLE.outline, shadow?: Rgba): void {
+  const s = Math.max(1, Math.round(scale)), up = text.toUpperCase();
+  const plot = (dx: number, dy: number, sz: number, rgba: Rgba): void => {
+    for (let i = 0; i < up.length; i += 1) {
+      const ch = up[i] ?? SPACE, rows = Object.hasOwn(GLYPHS_5X7, ch) ? GLYPHS_5X7[ch] ?? BLANK_GLYPH : BLANK_GLYPH;
+      for (let r = 0; r < 7; r += 1) {
+        const bits = rows[r] ?? NO_ROW;
+        for (let c = 0; c < 5; c += 1) {
+          if ((bits & (1 << (4 - c))) === 0) continue;
+          putRect(px, ox + (i * 6 + c) * s + dx, oy + r * s + dy, sz, sz, rgba);
+        }
+      }
+    }
+  };
+  for (const [dx, dy, sz, col] of [...(shadow === undefined ? [] : [[0, 0, s * 3, shadow] as const]), [-s, -s, s * 3, outline] as const, [0, 0, s, fill] as const]) plot(dx, dy, sz, col);
+}
+export function bakeDamagePop(text: string, impact: boolean): Pixels {
+  const s = impact ? 4 : 3, sz = measurePxText(text, s), px = blank(sz.w + s * 3, sz.h + s * 3);
+  drawPxText(px, text, s, s, s, impact ? STYLE_BIBLE.dmgImpact : STYLE_BIBLE.dmgRise, STYLE_BIBLE.outline, STYLE_BIBLE.dmgShadow);
+  return px;
+}
+export function bakeCalloutBadge(text: string, plated: boolean, scale = 2): Pixels {
+  const s = Math.max(1, Math.round(scale)), sz = measurePxText(text, s), padX = plated ? 8 : s * 2, padY = plated ? 6 : s * 2, w = sz.w + padX * 2, h = sz.h + padY * 2, px = blank(w, h);
+  if (plated) {
+    putRect(px, 0, 0, w, h, STYLE_BIBLE.badgeGold);
+    putRect(px, 2, 2, w - 4, h - 4, STYLE_BIBLE.badgePlate);
+    for (const [rx, ry, rw, rh] of [[3, 3, w - 6, 1], [3, h - 4, w - 6, 1], [3, 3, 1, h - 6], [w - 4, 3, 1, h - 6]] as const) putRect(px, rx, ry, rw, rh, STYLE_BIBLE.badgeCyan);
+  }
+  drawPxText(px, text, padX, padY, s, STYLE_BIBLE.badgeFill, STYLE_BIBLE.badgeOutline);
+  return px;
+}
+export function bakeHpBar(hp: number, maxHp: number, tailHp: number, kind: "elite" | "ally", w = kind === "elite" ? 20 : 16, h = 4): Pixels {
+  const px = blank(w, h), inner = Math.max(1, w - 2), cap = Math.max(1, maxHp), fillW = Math.max(0, Math.min(inner, Math.round((hp / cap) * inner))), tailW = Math.max(fillW, Math.min(inner, Math.round((tailHp / cap) * inner)));
+  putRect(px, 0, 0, w, h, kind === "elite" ? STYLE_BIBLE.eliteBorder : STYLE_BIBLE.allyBorder);
+  putRect(px, 1, 1, w - 2, h - 2, STYLE_BIBLE.barPlate);
+  putRect(px, 1 + fillW, 1, Math.max(0, tailW - fillW), h - 2, STYLE_BIBLE.chipTail);
+  putRect(px, 1, 1, fillW, h - 2, kind === "elite" ? STYLE_BIBLE.eliteFill : STYLE_BIBLE.allyFill);
+  putRect(px, 1, 1, fillW, 1, kind === "elite" ? STYLE_BIBLE.eliteHi : STYLE_BIBLE.allyHi);
+  if (kind === "elite" && inner >= 8) {
+    for (let q = 1; q <= 3; q += 1) putRect(px, 1 + Math.round((inner * q) / 4), 1, 1, h - 2, STYLE_BIBLE.notch);
+  }
+  return px;
+}
+export function bakeContactEllipse(w: number, h: number): Pixels {
+  const px = blank(w, h), rx = w / 2, ry = h / 2;
+  for (let y = 0; y < h; y += 1) {
+    for (let x = 0; x < w; x += 1) {
+      const dx = (x + 0.5 - rx) / rx, dy = (y + 0.5 - ry) / ry;
+      if (dx * dx + dy * dy > 1) continue;
+      px.data.set(STYLE_BIBLE.contact, (y * w + x) * 4);
+    }
+  }
+  return px;
+}
diff --git a/src/runtime/scene/combat-cues.ts b/src/runtime/scene/combat-cues.ts
new file mode 100644
index 0000000000000000000000000000000000000000..4faa59623bc73ec7c6aa89bd629bf42c07adf376
--- /dev/null
+++ b/src/runtime/scene/combat-cues.ts
@@ -0,0 +1,156 @@
+import type { LogEntry } from "../../core/log/types.ts";
+import { bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, clipEvents, clipPoints, playerPx, shakeAt, shakeLen, shakePx, stopMs, type Clip, type ClipEvent, type Kick, type LiveEvent, type Overlay, type Pixels, type PointTable, type ShakeSetting } from "../render/index.ts";
+import { pickClip, type SceneAsset, type SceneUnit } from "./world-scene.ts";
+export const COMBAT_CUES = {
+  deathGhosts: 8, impacts: 8, pops: 8, cache: 64, lungeMs: 140, recoilMs: 140, deathHoldMs: 420,
+  popMs: 650, badgeMs: 750, drainDelayMs: 150, drainMs: 360, defaultImpactMs: 90,
+  lungePx: 4, recoilPx: 3, defaultHitStopMs: 80, defaultShake: 2, stepMs: 16, zero: 0, noText: "",
+} as const;
+const AT_REST = { dx: 0, dy: 0 } as const;
+const EMPTY_POINTS: PointTable = { hand: [], tip: [], head: [], centre: [] };
+export type ImpactBeat = {
+  readonly actionId: string; readonly atMs: number; readonly impactMs?: number; readonly targetId: string;
+  readonly at: { readonly c: number; readonly r: number }; readonly valBefore: number; readonly valAfter: number; readonly maxVal: number;
+  readonly amount?: number; readonly badge?: string; readonly plated?: boolean; readonly hitStopMs?: number; readonly shake?: number;
+  readonly chain?: "post-impact"; readonly onImpact?: () => void;
+};
+export type FlushedImpact = { readonly actionId: string; readonly chain?: "post-impact"; readonly atMs: number };
+export type CueUnitInfo = { readonly id: string; readonly side: string; readonly val: number; readonly maxVal: number; readonly at: { readonly c: number; readonly r: number }; readonly sprite: string; readonly facing: SceneUnit["facing"]; readonly alive: boolean };
+export type ClipMeta = { readonly clip?: Clip; readonly points: PointTable; readonly events: readonly ClipEvent[] };
+export function readClipMeta(asset: SceneAsset | undefined, action: string, facing: SceneUnit["facing"]): ClipMeta {
+  if (asset === undefined) return { points: EMPTY_POINTS, events: [] };
+  const clip = pickClip(asset, action, facing).clip, n = clip?.frames.length ?? COMBAT_CUES.zero;
+  if (clip === undefined || n < 1) return { points: EMPTY_POINTS, events: [] };
+  return { clip, points: clipPoints(clip.points, n, asset.sheet.fw, asset.sheet.fh).points, events: clipEvents(clip.events, n).events };
+}
+type Act = { readonly kind: "move" | "attack" | "hit" | "die"; readonly atMs: number; readonly endMs: number; readonly dx: number; readonly dy: number };
+type Pop = { readonly id: string; readonly text: string; readonly at: { readonly c: number; readonly r: number }; readonly atMs: number; readonly endMs: number; readonly kind: "num" | "badge"; readonly plated: boolean };
+type Drain = { readonly from: number; readonly to: number; readonly atMs: number };
+type Ghost = { readonly unit: SceneUnit; readonly endMs: number };
+const pushCap = <T>(list: T[], item: T, cap: number): void => {
+  list.push(item);
+  list.splice(0, Math.max(0, list.length - cap));
+};
+const setCap = <K, V>(map: Map<K, V>, key: K, val: V, cap: number): void => {
+  if (!map.has(key) && map.size >= cap) {
+    map.delete(map.keys().next().value as K);
+  }
+  map.set(key, val);
+};
+const pruneMap = <K, V>(map: Map<K, V>, dead: (v: V) => boolean): void => {
+  for (const [k, v] of [...map]) {
+    if (!dead(v)) continue;
+    map.delete(k);
+  }
+};
+export function createCombatCues() {
+  const actions = new Map<string, Act>(), pending = new Map<string, ImpactBeat>(), done = new Set<string>(), flushed: FlushedImpact[] = [];
+  const drains = new Map<string, Drain>(), lastVal = new Map<string, number>(), pixCache = new Map<string, Pixels>();
+  let ghosts: Ghost[] = [], pops: Pop[] = [], kicks: Kick[] = [], seenSeq = 0, stopEnd = 0;
+  const remember = (id: string, px: Pixels): Pixels => (setCap(pixCache, id, px, COMBAT_CUES.cache), px);
+  const armImpact = (beat: ImpactBeat): void => {
+    if (done.has(beat.actionId) || pending.has(beat.actionId)) return;
+    setCap(pending, beat.actionId, beat, COMBAT_CUES.impacts);
+  };
+  const flushImpact = (actionId: string, nowMs: number, reduce = false, shakeMode: ShakeSetting = "full", stepMs: number = COMBAT_CUES.stepMs): boolean => {
+    const beat = pending.get(actionId);
+    if (beat === undefined) return false;
+    pending.delete(actionId);
+    done.add(actionId);
+    beat.onImpact?.();
+    if (beat.valBefore > beat.valAfter) {
+      drains.set(beat.targetId, { from: beat.valBefore, to: beat.valAfter, atMs: nowMs });
+    }
+    const hold = stopMs(beat.hitStopMs ?? COMBAT_CUES.defaultHitStopMs, stepMs, reduce, false), px = playerPx(shakePx(beat.shake ?? COMBAT_CUES.defaultShake).px, shakeMode, reduce);
+    stopEnd = hold > 0 ? Math.max(stopEnd, nowMs + hold) : stopEnd;
+    if (px > 0) {
+      pushCap(kicks, { at: nowMs, px, ms: shakeLen(undefined, px).ms, dx: 1, dy: 0, seed: actionId.length * 31 + beat.at.c * 7 + beat.at.r }, COMBAT_CUES.impacts);
+    }
+    for (const p of [...((beat.amount ?? COMBAT_CUES.zero) > 0 ? [{ id: actionId, text: `-${beat.amount}`, at: beat.at, atMs: nowMs, endMs: nowMs + COMBAT_CUES.popMs, kind: "num" as const, plated: false }] : []), ...(beat.badge !== undefined && beat.badge !== COMBAT_CUES.noText ? [{ id: `${actionId}:b`, text: beat.badge, at: beat.at, atMs: nowMs, endMs: nowMs + COMBAT_CUES.badgeMs, kind: "badge" as const, plated: beat.plated === true }] : [])]) pushCap(pops, p, COMBAT_CUES.pops);
+    pushCap(flushed, { actionId, ...(beat.chain === undefined ? {} : { chain: beat.chain }), atMs: nowMs }, COMBAT_CUES.impacts);
+    return true;
+  };
+  const flushByEvent = (events: readonly LiveEvent[], nowMs: number, reduce = false, shakeMode: ShakeSetting = "full"): number => events.reduce((n, ev) => n + ((ev.type === "fx:hit" || (ev.type === "clip:event" && ev.name === "contact")) && flushImpact(ev.fx, nowMs, reduce, shakeMode) ? 1 : 0), 0);
+  const tick = (nowMs: number, reduce = false, shakeMode: ShakeSetting = "full", stepMs: number = COMBAT_CUES.stepMs): void => {
+    for (const [id, beat] of [...pending]) {
+      if (nowMs < beat.atMs + (beat.impactMs ?? COMBAT_CUES.defaultImpactMs)) continue;
+      flushImpact(id, nowMs, reduce, shakeMode, stepMs);
+    }
+    pruneMap(actions, (a) => nowMs > a.endMs);
+    pruneMap(drains, (d) => nowMs > d.atMs + COMBAT_CUES.drainDelayMs + COMBAT_CUES.drainMs);
+    ghosts = ghosts.filter((g) => g.endMs > nowMs);
+    pops = pops.filter((p) => p.endMs > nowMs);
+    kicks = kicks.filter((k) => nowMs < k.at + k.ms);
+  };
+  const ingestLog = (entries: readonly LogEntry[], units: readonly CueUnitInfo[], stepMs: number, nowMs: number, reduce = false, shakeMode: ShakeSetting = "full"): void => {
+    const byId = new Map(units.map((u) => [u.id, u]));
+    for (const u of units) {
+      if (lastVal.has(u.id)) continue;
+      lastVal.set(u.id, u.val);
+    }
+    for (const entry of entries) {
+      if (entry.seq <= seenSeq) continue;
+      seenSeq = entry.seq;
+      const act = entry.action, atMs = entry.tick * stepMs, actor = byId.get(act.actor);
+      if (act.kind === "move" && actor !== undefined) {
+        actions.set(actor.id, { kind: "move", atMs, endMs: atMs + (act.durationMs ?? COMBAT_CUES.lungeMs), dx: 0, dy: 0 });
+      }
+      if (act.kind !== "ability") continue;
+      const tid = act.target !== null && act.target.pipe === "unit" ? act.target.unitId : undefined, target = tid === undefined ? undefined : byId.get(tid);
+      const dx = actor !== undefined && target !== undefined ? Math.sign(target.at.c - actor.at.c) : COMBAT_CUES.zero, dy = actor !== undefined && target !== undefined ? Math.sign(target.at.r - actor.at.r) : COMBAT_CUES.zero;
+      if (actor !== undefined) {
+        actions.set(actor.id, { kind: "attack", atMs, endMs: atMs + COMBAT_CUES.lungeMs, dx, dy });
+      }
+      if (target === undefined) continue;
+      const prev = lastVal.get(target.id) ?? target.val, diff = Math.max(0, prev - target.val);
+      actions.set(target.id, { kind: target.alive ? "hit" : "die", atMs, endMs: atMs + COMBAT_CUES.recoilMs, dx, dy });
+      if (!target.alive) {
+        pushCap(ghosts, { unit: { id: target.id, sprite: target.sprite, at: target.at, offset: null, facing: target.facing, alive: true, action: "die" }, endMs: nowMs + COMBAT_CUES.deathHoldMs }, COMBAT_CUES.deathGhosts);
+      }
+      armImpact({ actionId: `cast:${entry.seq}`, atMs, targetId: target.id, at: target.at, valBefore: prev, valAfter: target.val, maxVal: target.maxVal, amount: diff, chain: "post-impact" });
+    }
+    for (const u of units) lastVal.set(u.id, u.val);
+    tick(nowMs, reduce, shakeMode, stepMs);
+  };
+  const applyUnits = (units: readonly SceneUnit[], nowMs: number, tileW: number, tileH: number, reduce = false): SceneUnit[] => {
+    const out = units.map((u): SceneUnit => {
+      const a = actions.get(u.id);
+      if (a === undefined || nowMs > a.endMs) return u;
+      if (reduce || (a.kind !== "attack" && a.kind !== "hit")) return { ...u, action: a.kind };
+      const t = Math.max(0, Math.min(1, (nowMs - a.atMs) / Math.max(1, a.endMs - a.atMs))), peak = t < 0.5 ? t * 2 : (1 - t) * 2;
+      const mag = Math.round((a.kind === "attack" ? COMBAT_CUES.lungePx : COMBAT_CUES.recoilPx) * peak), base = u.offset ?? AT_REST;
+      return { ...u, action: a.kind, offset: { dx: base.dx + (a.dx * mag) / tileW, dy: base.dy + (a.dy * mag) / tileH } };
+    });
+    const liveIds = new Set(units.filter((u) => u.alive).map((u) => u.id));
+    return [...out, ...ghosts.filter((g) => g.endMs > nowMs && !liveIds.has(g.unit.id)).map((g) => g.unit)];
+  };
+  const overlays = (units: readonly SceneUnit[], info: ReadonlyMap<string, CueUnitInfo>, meSide: string, tileW: number, tileH: number, nowMs: number): Overlay[] => {
+    const out: Overlay[] = [], cw = Math.max(8, Math.round(tileW * 0.65)), ch = Math.max(4, Math.round(tileH * 0.25)), cid = `cc:el:${cw}x${ch}`, cpx = pixCache.get(cid) ?? remember(cid, bakeContactEllipse(cw, ch));
+    for (const u of units) {
+      if (!u.alive) continue;
+      const off = u.offset ?? AT_REST, wx = Math.round((u.at.c + off.dx) * tileW), wy = Math.round((u.at.r + off.dy) * tileH);
+      out.push({ band: "fxGround", sheet: { id: cid, columns: 1, fw: cpx.w, fh: cpx.h }, x: wx + Math.round((tileW - cpx.w) / 2), y: wy + tileH - cpx.h });
+      const meta = info.get(u.id);
+      if (meta === undefined || !meta.alive) continue;
+      const d = drains.get(u.id), tail = d === undefined ? meta.val : nowMs <= d.atMs + COMBAT_CUES.drainDelayMs ? d.from : d.to + (d.from - d.to) * Math.max(0, 1 - (nowMs - d.atMs - COMBAT_CUES.drainDelayMs) / COMBAT_CUES.drainMs);
+      const kind = meta.side === meSide ? "ally" : "elite", hid = `cc:bar:${kind}:${meta.val}:${meta.maxVal}:${Math.round(tail)}`, hpx = pixCache.get(hid) ?? remember(hid, bakeHpBar(meta.val, meta.maxVal, tail, kind));
+      out.push({ band: "ui", sheet: { id: hid, columns: 1, fw: hpx.w, fh: hpx.h }, x: wx + Math.round((tileW - hpx.w) / 2), y: wy - hpx.h - 1 });
+    }
+    for (const p of pops) {
+      const age = Math.max(0, nowMs - p.atMs), rise = Math.round((age / Math.max(1, p.endMs - p.atMs)) * 10), impact = p.kind === "num" && rise < 6;
+      const pid = p.kind === "num" ? `cc:pop:${p.text}:${impact ? 1 : 0}` : `cc:bdg:${p.text}:${p.plated ? 1 : 0}`, ppx = pixCache.get(pid) ?? remember(pid, p.kind === "num" ? bakeDamagePop(p.text, impact) : bakeCalloutBadge(p.text, p.plated));
+      out.push({ band: "ui", sheet: { id: pid, columns: 1, fw: ppx.w, fh: ppx.h }, x: p.at.c * tileW + Math.round((tileW - ppx.w) / 2), y: p.at.r * tileH - ppx.h - rise });
+    }
+    return out;
+  };
+  const shake = (nowMs: number, reduce = false, setting: ShakeSetting = "full"): { readonly x: number; readonly y: number } => (reduce || setting === "off" || kicks.length === 0 ? { x: 0, y: 0 } : (({ x, y }) => ({ x, y }))(shakeAt(kicks, nowMs)));
+  const active = (nowMs: number): boolean => pending.size > 0 || actions.size > 0 || drains.size > 0 || pops.length > 0 || ghosts.length > 0 || kicks.length > 0 || nowMs < stopEnd;
+  return {
+    armImpact, flushImpact, flushByEvent, ingestLog, tick, applyUnits, overlays, shake, active,
+    pixels: (id: string): Pixels | undefined => pixCache.get(id),
+    hitStopMs: (nowMs: number): number => Math.max(0, stopEnd - nowMs),
+    get flushed(): readonly FlushedImpact[] { return flushed; },
+    get pendingCount(): number { return pending.size; },
+    get ghostCount(): number { return ghosts.length; },
+  };
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 7860a54236bde1394d1476ba3189556fe267b09d..6b6c6e5363b90925dc5feead6485c55c07c1994f 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1549
+1553
diff --git a/tests/runtime/c1-combat-cues.test.ts b/tests/runtime/c1-combat-cues.test.ts
new file mode 100644
index 0000000000000000000000000000000000000000..f8eb6803eaa8ded631107a90a0e09e9ea5c669c5
--- /dev/null
+++ b/tests/runtime/c1-combat-cues.test.ts
@@ -0,0 +1,61 @@
+import assert from "node:assert/strict";
+import { describe, it } from "node:test";
+import { STYLE_BIBLE, bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, measurePxText } from "../../src/runtime/render/index.ts";
+import { COMBAT_CUES, createCombatCues, readClipMeta } from "../../src/runtime/scene/combat-cues.ts";
+import { assetOf } from "../../tools/play-stage/art.ts";
+
+const hasRgba = (px: { readonly data: Uint8ClampedArray }, c: readonly [number, number, number, number]): boolean => {
+  for (let i = 0; i < px.data.length; i += 4) {
+    if (px.data[i] === c[0] && px.data[i + 1] === c[1] && px.data[i + 2] === c[2] && px.data[i + 3] === c[3]) return true;
+  }
+  return false;
+};
+
+describe("C1 Combat Presentation Bridge", () => {
+  it("flushImpact fires cleanup, chip-drain, hit-stop, shake, pops, and post-impact chain atomically", () => {
+    const cues = createCombatCues();
+    let cleared = 0;
+    const onImpact = (): number => (cleared += 1);
+    cues.armImpact({ actionId: "cast:1", atMs: 100, targetId: "e1", at: { c: 2, r: 1 }, valBefore: 20, valAfter: 8, maxVal: 20, amount: 12, badge: "STUNNED!", plated: true, chain: "post-impact", onImpact });
+    assert.equal(cues.flushImpact("cast:1", 150, false, "full"), true);
+    assert.equal(cues.flushImpact("cast:1", 160, false, "full"), false);
+    assert.equal(cleared, 1);
+    assert.equal(cues.flushed[0]?.chain, "post-impact");
+    assert.ok(cues.hitStopMs(150) > 0);
+    const unit = { id: "e1", sprite: "s", at: { c: 2, r: 1 }, offset: null, facing: "S" as const, alive: true };
+    const info = new Map([["e1", { id: "e1", side: "foe", val: 8, maxVal: 20, at: { c: 2, r: 1 }, sprite: "s", facing: "S" as const, alive: true }]]);
+    const ov = cues.overlays([unit], info, "hero", 16, 16, 160);
+    assert.ok(ov.some((o) => o.sheet.id.startsWith("cc:bar:elite:8:20:20")) && ov.some((o) => o.sheet.id === "cc:pop:-12:1") && ov.some((o) => o.sheet.id === "cc:bdg:STUNNED!:1"));
+  });
+  it("caps pending impacts & death-hold ghosts at Law 13 bounds and honours reduce", () => {
+    const cues = createCombatCues();
+    for (let i = 0; i < 12; i += 1) cues.armImpact({ actionId: `a${i}`, atMs: 0, targetId: "e1", at: { c: 1, r: 1 }, valBefore: 10, valAfter: 5, maxVal: 10, amount: 5 });
+    assert.equal(cues.pendingCount, COMBAT_CUES.impacts);
+    assert.equal(cues.flushByEvent([{ fx: "a11", type: "clip:event", name: "contact", at: 50 }], 50, true, "full"), 1);
+    assert.deepEqual(cues.shake(50, true, "full"), { x: 0, y: 0 });
+    const entries = Array.from({ length: 10 }, (_, i) => ({ seq: i + 1, tick: i + 1, action: { id: `k${i}`, kind: "ability" as const, actor: "p1", target: { pipe: "unit" as const, unitId: `e${i}` }, durationMs: null, turns: 1, effects: [] } }));
+    const units = [{ id: "p1", side: "hero", val: 10, maxVal: 10, at: { c: 0, r: 0 }, sprite: "p", facing: "E" as const, alive: true }, ...Array.from({ length: 10 }, (_, i) => ({ id: `e${i}`, side: "foe", val: 0, maxVal: 10, at: { c: 1, r: 0 }, sprite: "e", facing: "W" as const, alive: false }))];
+    cues.ingestLog(entries, units, 100, 100, false, "full");
+    assert.equal(cues.ghostCount, COMBAT_CUES.deathGhosts);
+    const lunged = cues.applyUnits([{ id: "p1", sprite: "p", at: { c: 0, r: 0 }, offset: null, facing: "E", alive: true }], 1050, 16, 16, false);
+    assert.equal(lunged[0]?.action, "attack");
+    assert.ok((lunged[0]?.offset?.dx ?? 0) > 0);
+    assert.equal(cues.applyUnits([{ id: "p1", sprite: "p", at: { c: 0, r: 0 }, offset: null, facing: "E", alive: true }], 1050, 16, 16, true)[0]?.offset, null);
+  });
+  it("wires clip points and events into SceneAsset and reads them via readClipMeta", () => {
+    const asset = assetOf({ kind: "sprite", frame: { w: 16, h: 16 }, clips: [{ name: "attack", frames: [0, 1], points: { hand: [[8, 6], null], tip: [[14, 5], [14, 5]] }, events: [{ frame: 1, name: "contact" }] }] }, "hero", 32, 16, { w: 16, h: 16, from: "map" });
+    assert.ok(asset !== null);
+    const meta = readClipMeta(asset, "attack", "E");
+    assert.deepEqual(meta.points.hand[0], { x: 8, y: 6 });
+    assert.deepEqual(meta.points.tip[1], { x: 14, y: 5 });
+    assert.equal(meta.events[0]?.name, "contact");
+  });
+  it("bakes Style Bible 5x7 pops, plated badges, elite/ally HP bars, and contact ellipses", () => {
+    assert.deepEqual(measurePxText("CRIT!", 2), { w: 58, h: 14 });
+    assert.ok(hasRgba(bakeDamagePop("-95", true), STYLE_BIBLE.dmgImpact) && hasRgba(bakeDamagePop("-95", true), STYLE_BIBLE.dmgShadow) && hasRgba(bakeDamagePop("-95", false), STYLE_BIBLE.dmgRise));
+    const badge = bakeCalloutBadge("STUNNED!", true, 2), elite = bakeHpBar(50, 100, 80, "elite"), ally = bakeHpBar(80, 100, 80, "ally");
+    assert.ok(hasRgba(badge, STYLE_BIBLE.badgePlate) && hasRgba(badge, STYLE_BIBLE.badgeGold) && hasRgba(badge, STYLE_BIBLE.badgeCyan));
+    assert.ok(hasRgba(elite, STYLE_BIBLE.eliteBorder) && hasRgba(elite, STYLE_BIBLE.eliteFill) && hasRgba(elite, STYLE_BIBLE.chipTail));
+    assert.ok(hasRgba(ally, STYLE_BIBLE.allyFill) && hasRgba(ally, STYLE_BIBLE.allyBorder) && hasRgba(bakeContactEllipse(12, 4), STYLE_BIBLE.contact));
+  });
+});
diff --git a/tests/runtime/scene/scene-fence.test.ts b/tests/runtime/scene/scene-fence.test.ts
index 93a7af7a2582fe0811a4fd37852592279eaaeee0..824ebd69bad9ae1f1bb43adf84dde9cb0e0ec6c0 100644
--- a/tests/runtime/scene/scene-fence.test.ts
+++ b/tests/runtime/scene/scene-fence.test.ts
@@ -5,13 +5,14 @@ import { fileURLToPath } from "node:url";
 
 test("the scene folder holds cast-fx, match-link and world-scene; world-scene imports only the render index and the notice type, match-link only types from world-scene and the notice type, cast-fx only core log/notice/plain types and fx-doc/fx-live; no game words, DOM names or wall time (step 31; ED-E3; E7p)", () => {
   const dir = fileURLToPath(new URL("../../../src/runtime/scene/", import.meta.url));
-  assert.deepEqual(readdirSync(dir).filter((name) => name.endsWith(".ts")), ["cast-fx.ts", "match-link.ts", "world-scene.ts"]);
+  assert.deepEqual(readdirSync(dir).filter((name) => name.endsWith(".ts")), ["cast-fx.ts", "combat-cues.ts", "match-link.ts", "world-scene.ts"]);
   const code = (text: string): string => text.replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\*[\s\S]*?\*\/|\/\/.*$/gm, "$1");
   const words = (text: string): string => code(text).replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)/g, "");
   const banned = /\b(?:hp|mana|cost|deck|damage|cards|phase|document|window|navigator|HTMLCanvasElement|HTMLElement|Element|Node|Event|localStorage|fetch|Date|performance|setTimeout|setInterval|queueMicrotask|requestAnimationFrame|globalThis|process)\b/;
-  const allow = { "world-scene.ts": /^(?:\.\.\/render\/index\.ts|\.\.\/\.\.\/core\/notice\.ts)$/, "match-link.ts": /^(?:\.\/world-scene\.ts|\.\.\/\.\.\/core\/notice\.ts)$/, "cast-fx.ts": /^(?:\.\.\/\.\.\/core\/(?:log\/types|notice|plain)\.ts|\.\.\/render\/(?:fx-doc|fx-live)\.ts)$/ } as const;
+  const allow = { "world-scene.ts": /^(?:\.\.\/render\/index\.ts|\.\.\/\.\.\/core\/notice\.ts)$/, "match-link.ts": /^(?:\.\/world-scene\.ts|\.\.\/\.\.\/core\/notice\.ts)$/, "cast-fx.ts": /^(?:\.\.\/\.\.\/core\/(?:log\/types|notice|plain)\.ts|\.\.\/render\/(?:fx-doc|fx-live)\.ts)$/, "combat-cues.ts": /^(?:\.\.\/\.\.\/core\/log\/types\.ts|\.\.\/render\/index\.ts|\.\/world-scene\.ts)$/ } as const;
   const check = (file: keyof typeof allow, src: string): void => { assert.equal(banned.test(words(src)), false); for (const hit of code(src).matchAll(/(?:from|import)\s*[`'"]([^`'"]+)[`'"]/g)) assert.match(hit[1] ?? "", allow[file]); if (file === "match-link.ts") assert.equal(/^\s*import\s+(?!type\b)/m.test(code(src)), false); };
   const text = readFileSync(`${dir}/world-scene.ts`, "utf8"), link = readFileSync(`${dir}/match-link.ts`, "utf8"), fx = readFileSync(`${dir}/cast-fx.ts`, "utf8"); check("world-scene.ts", text); check("match-link.ts", link); check("cast-fx.ts", fx);
+  check("combat-cues.ts", readFileSync(`${dir}/combat-cues.ts`, "utf8"));
   for (const extra of ['import "../../state/xgo.ts";', 'import "../host/raf-driver.ts";', "export const hp = 1;", 'import "../../sim/index.ts";', 'import "./match-link.ts";']) assert.throws(() => check("world-scene.ts", `${text}\n${extra}`));
   for (const extra of ['import "../render/index.ts";', 'import { createSceneLink } from "./world-scene.ts";', 'import "../../sim/index.ts";', "export const hp = 1;"]) assert.throws(() => check("match-link.ts", `${link}\n${extra}`));
   for (const extra of ['import "../../sim/index.ts";', "export const hp = 1;", 'import "./match-link.ts";', 'import "../host/raf-driver.ts";']) assert.throws(() => check("cast-fx.ts", `${fx}\n${extra}`));
diff --git a/tools/play-stage/art.ts b/tools/play-stage/art.ts
index 132da3c9f5437e7ed8acbf7b50e83d9434cc5299..392c37c3b1966cffe5b21125e46e59460de9a5fc 100644
--- a/tools/play-stage/art.ts
+++ b/tools/play-stage/art.ts
@@ -38,8 +38,8 @@ export function picturesFor(manifest: unknown, map: unknown, sprites: Readonly<R
 function clipsOf(meta: Obj, frames: number): Clip[] {
   return list(meta["clips"]).flatMap((c) => {
     if (!isObj(c) || typeof c["name"] !== "string" || !Array.isArray(c["frames"]) || c["frames"].length === 0 || !c["frames"].every((f) => index(f) && f < frames)) return [];
-    const fps = c["fps"], ms = c["ms"], loop = c["loop"];
-    return [{ name: c["name"], frames: c["frames"] as number[], ...(typeof fps === "number" && fps > 0 ? { fps } : {}), ...(Array.isArray(ms) && ms.length > 0 && ms.every(index) ? { ms: ms as number[] } : {}), ...(typeof loop === "boolean" ? { loop } : {}) }];
+    const fps = c["fps"], ms = c["ms"], loop = c["loop"], points = c["points"], events = c["events"];
+    return [{ name: c["name"], frames: c["frames"] as number[], ...(typeof fps === "number" && fps > 0 ? { fps } : {}), ...(Array.isArray(ms) && ms.length > 0 && ms.every(index) ? { ms: ms as number[] } : {}), ...(typeof loop === "boolean" ? { loop } : {}), ...(points !== undefined ? { points } : {}), ...(events !== undefined ? { events } : {}) }];
   });
 }
 /** §6.2 meta → a scene asset for a w × h picture (null if the meta is not an object). A tileset tile defaults to the cell width (h = w); a sprite frame to the whole picture. Null: margin, spacing, a packed layout or a frame bigger than the picture. */
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 98fccac68f316dcbc75df0cc0bcecdf090e0cfdd..88ca5ddfff6b80e0433207208e5a52d858a0970f 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -1,7 +1,8 @@
 import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
 import { createLighting, createMoonlit, fitView, type Pixels } from "../../src/runtime/render/index.ts";
 import { lightingOf } from "../../src/project/load/index.ts";
-import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
+import { createCombatCues, type CueUnitInfo } from "../../src/runtime/scene/combat-cues.ts";
+import { createSceneLink, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
 import { inOrthogonalReach } from "../../src/rules/battle/range.ts";
 import type { LinkEvent } from "../../src/rules/session/links.ts";
 import type { SessionParty } from "../../src/types/core-types.ts";
@@ -17,6 +18,7 @@ import { PROJECT } from "./game.ts";
 import { createTouch } from "./touch.ts";
 import { DEV } from "./dev.ts"; // dev-only
 
+const NO_RULE_UNITS: readonly { readonly id: string; readonly hp: number }[] = [];
 export type StartAim = { readonly unitId?: string; readonly abilityId?: string; readonly aim?: "basic" | "spell" };
 export function startMatch(docs: NonNullable<ReturnType<typeof openBundled>["docs"]>, back?: () => void, aim?: StartAim, travel?: (link: LinkEvent, party: SessionParty) => void): void {
 const canvas = document.querySelector("#board");
@@ -29,13 +31,13 @@ canvas.before(clip);
 const CLEAR = "#0d1220";
 clip.style.background = CLEAR;
 Object.assign(pane.style, { position: "absolute", left: "0", top: "0", maxWidth: "none", transformOrigin: "0 0", imageRendering: "pixelated" });
-const match = createMatch(docs);
+const match = createMatch(docs), cues = createCombatCues(), reduceMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, shakeSetting = reduceMotion ? "off" : "full";
 /** M1-2b: this stage's time of day, stage.lighting then project.settings.lighting then "day" (r47). */
 const regime = lightingOf(docs.manifest, docs.stage), moon = createMoonlit(), night = regime === "night" ? nightSwap(docs.manifest) : new Map<string, string>(), pools = regime === "night" ? nightPools(docs.map, docs.manifest, match.cell) : [];
-const link = createSceneLink(sourceOf((id) => match.pixels(id))), lighting = createLighting(), pixels = picturesOf((id) => match.pixels(id), link);
+const link = createSceneLink(sourceOf((id) => match.pixels(id))), lighting = createLighting(), pixels = picturesOf((id) => cues.pixels(id) ?? match.pixels(id), link);
 const sheets = new Map<string, OffscreenCanvas>(), alphas = new Map<string, Pixels>(), misses: string[] = [];
 type BackSheet = { readonly sheet: { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number }; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" };
-let painted: BackSheet[] | null = null, held: { src: object; list: BackSheet[] | null; scene: ReturnType<typeof link.scene> } | null = null;
+let painted: BackSheet[] | null = null, held: { src: object; list: BackSheet[] | null; scene: ReturnType<typeof link.scene> } | null = null, cueMemo: { key: string; rawOv: unknown; world: SceneWorld } | null = null;
 const cam: PlayCam = createCam(1);
 let seated = false;
 let seatKey = "";
@@ -97,9 +99,23 @@ const driver = createDriver({
     const shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
     if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown, match.cell); }
     const seen = match.view(), note = misses.length === 0 ? seen.note : seen.note === null ? misses.join("\n") : `${seen.note}\n${misses.join("\n")}`; hud.render({ ...seen, note });
-    const lite = driver.stats.lite;
-    const day = link.scene(match.scene(), { tMs: match.world.clock.now(), stepMs: match.world.clock.stepMs, lite }), base = night.size === 0 ? day : moon(day, night), scene = painted === null || painted.length === 0 ? base : held !== null && held.src === base && held.list === painted ? held.scene : (held = { src: base, list: painted, scene: { ...base, backdrop: painted } }).scene;
-    return { scene, lights: litPlan(lighting, match.looks, link.lit, regime, lite, pools), shake: link.shake, x: cam.x, y: cam.y, s: cam.s };
+    const lite = driver.stats.lite, now = match.world.clock.now(), raw = match.scene(), hpMap = new Map((match.world.rules?.state().units ?? NO_RULE_UNITS).map((row) => [row.id, row.hp]));
+    const infoList: CueUnitInfo[] = match.world.units.all().map((u, i) => ({ id: u.id, side: u.side, val: u.alive ? hpMap.get(u.id) ?? docs.rules.base.hp : 0, maxVal: (Object.hasOwn(docs.rules.stats, u.unitId) ? docs.rules.stats[u.unitId]?.hp : docs.rules.base.hp) ?? docs.rules.base.hp, at: { c: u.at.c, r: u.at.r }, sprite: raw.units[i]?.sprite ?? u.unitId, facing: u.facing, alive: u.alive }));
+    cues.ingestLog(match.world.log.entries(), infoList, match.world.clock.stepMs, now, reduceMotion, shakeSetting);
+    const live = cues.active(now), mKey = live ? `live:${now}` : infoList.map((u) => `${u.id}:${u.at.c},${u.at.r}:${u.val}:${u.alive}`).join("|");
+    const world = !live && cueMemo !== null && cueMemo.key === mKey && cueMemo.rawOv === raw.overlays ? cueMemo.world : ((): SceneWorld => {
+      const cuUnits = cues.applyUnits(raw.units, now, raw.tileW, raw.tileH, reduceMotion), cuOverlays = cues.overlays(cuUnits, new Map(infoList.map((row) => [row.id, row])), match.sides.me, raw.tileW, raw.tileH, now);
+      const next = { ...raw, units: cuUnits, overlays: [...raw.overlays, ...cuOverlays] };
+      cueMemo = { key: mKey, rawOv: raw.overlays, world: next };
+      return next;
+    })();
+    const day = link.scene(world, { tMs: now, stepMs: match.world.clock.stepMs, lite, reduce: reduceMotion, shake: shakeSetting }), base = night.size === 0 ? day : moon(day, night), scene = painted === null || painted.length === 0 ? base : held !== null && held.src === base && held.list === painted ? held.scene : (held = { src: base, list: painted, scene: { ...base, backdrop: painted } }).scene;
+    cues.flushByEvent(link.fired, now, reduceMotion, shakeSetting);
+    const cueShake = cues.shake(now, reduceMotion, shakeSetting);
+    if (live) {
+      driver.touch();
+    }
+    return { scene, lights: litPlan(lighting, match.looks, link.lit, regime, lite, pools), shake: { x: link.shake.x + cueShake.x, y: link.shake.y + cueShake.y }, x: cam.x, y: cam.y, s: cam.s };
   },
 });
 const keep = (id: string, file: string, read = false) => (bmp: Bitmap): void => {
@@ -122,6 +138,7 @@ void Promise.all(pics.map((pic) => loadLayer({ assetId: pic.assetId, file: pic.f
   const shown = rows.flatMap((row, i) => (row.row === null ? [] : [{ assetId: pics[i]?.assetId ?? "", w: row.row.sheet.fw, h: row.row.sheet.fh }])), lines = [...rows.flatMap((row) => (row.miss === null ? [] : [row.miss])), ...match.pictures(shown).map((id) => `Picture ${id} can't be drawn: check its tile, frame and grid`)];
   misses.push(...lines);
   driver.stats.failed += lines.length;
+  driver.start();
 });
 void Promise.all((docs.backdrop ?? []).map((layer) => loadLayer(layer, docs.art, (blob) => createImageBitmap(blob), keep(layer.assetId, layer.file)))).then((rows) => { for (const row of rows) if (row.miss !== null) { misses.push(row.miss); driver.stats.failed += 1; } const list = rows.flatMap((row) => row.row === null ? [] : [row.row]); painted = list; held = null; if (list.length > 0) match.bare(); });
 const touch = createTouch({ match, cam, box: () => { const ratio = dpr(), rect = canvas.getBoundingClientRect(), raw = canvas.width === 300 && canvas.height === 150, devW = !raw && canvas.width > 0 ? canvas.width : canvas.clientWidth * ratio, devH = !raw && canvas.height > 0 ? canvas.height : canvas.clientHeight * ratio; return { devW, devH, kx: rect.width > 0 && !raw && canvas.width > 0 ? canvas.width / rect.width : ratio, ky: rect.height > 0 && !raw && canvas.height > 0 ? canvas.height / rect.height : ratio, cols: match.world.grid.cols, rows: match.world.grid.rows }; } });
@@ -159,7 +176,6 @@ if (aim?.unitId !== undefined) {
 if (DEV) Object.assign(window, { __play: match, __driver: driver, __cam: cam, __hud: hud, __fx: match.fx, __link: link, __docs: docs, __load: load }); // dev-only
 if (travel !== undefined) match.onLink((link) => { const party = match.party(); stop(); travel(link, party); });
 if (back !== undefined) { const btn = document.createElement("button"); btn.id = "back-maker"; btn.type = "button"; btn.textContent = "Back to maker"; btn.addEventListener("click", () => { stop(); back(); }); const top = document.querySelector("#top"); if (top !== null) top.prepend(btn); }
-driver.start();
 }
 const bootCanvas = document.querySelector("#board");
 if (bootCanvas instanceof HTMLCanvasElement) {
```
