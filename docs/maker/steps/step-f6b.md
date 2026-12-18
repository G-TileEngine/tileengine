# step-f6b: colour chips change the effect

Step id: step-f6b          Revision: **r1** (EA kit, 2026-12-18)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **main `53c0c8fe59a0b4108f87f444c8077ba7114c6ca6`** (F6 merged, PR #167, plus the F6 r1 QA review and rebuild docs), **or the F6b kit commit**: CoS's one docs-only push of this kit to main (this guide and `handoff/steps/tests/step-f6b/`), made on `53c0c8fe59a0b4108f87f444c8077ba7114c6ca6`, or on a later main that has only docs-only commits since `53c0c8fe59a0b4108f87f444c8077ba7114c6ca6` (main now has `0a360fa`, the F6 r1 post-merge QA check, which touches no F6b path). Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-f6b.md`. Cut your branch from the kit commit if it is on main; never from a later main that has other work.
Step size: measure from your base, **`53c0c8fe59a0b4108f87f444c8077ba7114c6ca6`**, or from the kit commit when the kit commit is your base (measuring from `53c0c8fe` then would count the kit's docs): `sh scripts/step-size.sh 53c0c8fe59a0b4108f87f444c8077ba7114c6ca6`, or `sh scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-f6b.md)"`. Run it on a clean tree with no untracked files; the script counts every line of an untracked file. It must print `step-size: 159 changed lines (+142 -17) against <your base's first 8>: 150-400: normal`.
Branch: **step/f6b-r1-chatA**, from that base. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA only, no A/B), one QA review, and a rework round only if QA finds must-fixes. Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/f6b-r1-chatA` only.
Hand-back location: handback/step-f6b/r1/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths). HANDBACK.md quotes the tip sha and the test counts.
Order: F5 (merged, PR #166) → F6 (merged, PR #167) → **F6b (this step)** → RE (Milestone 1 begins; design pass first).

**Done means:** picking one of the 8 colour chips (grass, dirt, stone, water, fire, frost, holy, venom) on an effect recolours that effect's stamp to the chip's middle stop, index `(length - 1) >> 1`, in the Effects preview, in the ability Effect row preview and in Test, through a new `tn#rrggbb` look tag that only stamp pieces get, placed after the turn tag and before `hw:` and `ol#`; effects with no colour chip (the house look, a neutral "New effect", the neutral "Archer spark" seed from C-F5-1) draw exactly as on main; the maker's preview draws look pictures (tinted, outlined, hit-white) through the scene link, which now has a frame source; Test and the preview share one table of the 8 chip ramps (`CHIP_RAMPS`); the Effects colour row shows exactly those 8 chips, hiding rock and bloom (Editor & UX Designer ruling, Option 1), in two rows of 4 at 390 and 360 px; `tests/tools/f6b-colour-chips.test.ts` has 6 new tests and FLOOR is 1391; green 1391 pass / 0 fail; 159 counted lines (+142 −17); the F6b smoke prints 27 ok and `SMOKE PASS`; the six plants are caught, with `restored: clean` and `PLANTS PASS`; the F6 tap-path smoke prints 42 ok and `SMOKE PASS`; the b2s smoke prints 37 ok and `SMOKE PASS`; the C-F5-1 Archer spark seed, b2s SHA256SUMS `cb9e37b4`, `body.ts` blob `4977e22c` and `core-types.ts` sha256 `897d51db` are unchanged; no page is published.

Kit: `handoff/steps/tests/step-f6b/` (`smoke-f6b.mjs`, `plants-f6b.py`, `SHA256SUMS`), on main in the kit commit, so it is at your base. Check it with `(cd handoff/steps/tests/step-f6b && sha256sum -c SHA256SUMS)`. Never edit the guide or the kit.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal (plain words)
Today the colour chips on an effect page do nothing you can see: the stamp stays the same yellow whichever chip you pick, and two chips (rock and bloom) have no colour at all. After this step:
1. Picking a colour chip recolours the effect's stamp to that colour, in the Effects preview, in the ability's Effect row preview and in Test.
2. An effect with no colour chip looks exactly as it does today.
3. The colour row shows only the 8 chips that have a colour, in two neat rows of 4 on a phone.
The maker only saves the chosen chip; the engine decides the colour.

## Rulings (18 Dec 2026)
1. **UX Option 1 (Editor & UX Designer).** Show only the 8 chips with defined colour ramps (grass, dirt, stone, water, fire, frost, holy, venom) and hide rock and bloom in the Effects chip row. The chip row is driven from the defined ramps (`SWATCHES`, which is the shared `CHIP_RAMPS` table), so the chips and the renderer stay in sync: two balanced rows of 4 at 390 px, and no dead yellow chips. rock and bloom stay valid saved values; an effect that already stores one simply gets no tint, as today.
2. **Middle stop (EA).** A tinted stamp takes its ramp's middle stop, index `(length - 1) >> 1`, in the named function `middleStop` (Law 12). Fire's lightest stop is the same yellow as the plain stamp, so the lightest stop would leave fire looking unchanged.
3. **Stamps only (EA).** Only a piece whose kind is `stamp` gets the `tn#` tag. Other pieces keep their look.
4. **One shared ramp table (EA).** `CHIP_RAMPS` in `tools/play-stage/looks.ts` holds the 8 ramps. Test's `dress` passes it as `style.ramps`, and the preview's `PLAY_RAMPS` and `SWATCHES` are the same table.
5. **Preview look pictures (EA).** Wiring `link.pixels(id)` into the preview's `load` was not enough on its own: the preview made its scene link with no frame source, so the link could not bake look pictures and a tinted stamp disappeared. The preview link now gets a frame source built from the same pictures Test uses (`fxPx`, `RASTERS`, `frameOf`), a thin adapter.
6. **One existing pin changes (EA).** `tests/runtime/scene/fx-particles.test.ts` expected `"r4|ol#402040"` for a stamp with `tint_ramp` bloom in a test world whose ramps include bloom. That stamp now gets the tint tag, so the pin reads `"r4|tn#a04080|ol#402040"` (bloom's middle stop). No assertion is dropped. No test checked for 10 chips, so no chip-count pin changes.
7. **C-F5-1 stays as it is.** The Archer spark seed has no colour chip and is not edited.
8. **No publish in F6b.** The builder never publishes `gh-pages`.

## Phone look check (phone-gated)
F6b does not publish a web page. When the CEO wants to see the colours on the phone, Chief Of Staff asks for the CEO's typed OK before any page is published. Then, on a fresh Demo game:
1. Tap ☰, Effects, Archer spark. The colour row shows 8 chips in two rows of 4, with no rock and no bloom.
2. Tap each chip. The moving stamp in the preview changes colour each time, and none of the 8 is the plain yellow.
3. Go back, open the Archer, Line Shot, and look at the Effect row preview: it shows the same colour.
4. Tap ▶ Test and cast the Archer's Line Shot: the stamp shows the chosen colour. Set the chip back to none (Reset to default) and the stamp is yellow again.

## Files (every file's blob must equal this table)
| File | Blob before (53c0c8fe) | Blob after | Counted (+/−) |
|---|---|---|---|
| `src/runtime/render/fx-live.ts` | `a088b9371e8fc93e08bbc217566f19e8627c8e7f` | `44d3ac8b81c8d2cc99026e219b8c21eb61d99840` | +1 −1 |
| `src/runtime/render/fx-look.ts` | `0c60d948cfd4d7ccc2c034b5f43d958df73eb784` | `53e65a883571a5fbff5f780fe5ec3af703a7a8da` | +25 −3 |
| `tests/FLOOR` | `7a1ed495c142a378abe13a1e144d3586015a7833` | `700bb6889fe9dd8bcc6450df2cd60265e27f2e60` | +1 −1 |
| `tests/runtime/scene/fx-particles.test.ts` | `80c36ed9e5125e175167c71ef4df61e7a33bb452` | `232b7499600143bd1424f795f8d146033cb6fd0e` | +1 −1 |
| `tests/tools/f6b-colour-chips.test.ts` | `new` | `952b4a0108e76ffab271abf85df0e9d85712116f` | +82 −0 |
| `tools/maker/app.css` | `1d226c81a966b054912870afb89eca2dee401217` | `645b747d62aaeca969130faa1eebcce02390207d` | +5 −0 |
| `tools/maker/effects.ts` | `26142bde75b018d03485402dca76a0ff9f1ba952` | `1b74faf107903f855ad96c2d73aecd7980f4ad00` | +9 −1 |
| `tools/maker/fx-preview.ts` | `a265a16240e79f7192b4df7de08ba8a67cb33109` | `4865e9bb3a71e51fb27bbb89d03d231346eefa84` | +5 −7 |
| `tools/maker/fx-strip.ts` | `07a4ba700aaae1f59f2f04549d4c405c9a17a584` | `3071b7ac53b171828fdb6e539d747c9ddaf0a1fd` | +8 −2 |
| `tools/play-stage/looks.ts` | `fb59b26ed39f3ea0227e6ceb1dcb2ceb602c460a` | `fedb7372c47a820f2b94fa1980ae8c5862853653` | +5 −1 |

Total: **159 counted lines (+142 −17)** across 10 files.

## Code (embedded diff)
```diff
diff --git a/src/runtime/render/fx-live.ts b/src/runtime/render/fx-live.ts
index a088b93..44d3ac8 100644
--- a/src/runtime/render/fx-live.ts
+++ b/src/runtime/render/fx-live.ts
@@ -98,7 +98,7 @@ export function createFxLive(): FxLive {
           }
           const parts = reads[i];
           if (parts != null && placed !== null) { const seed = hash32(grid.mapSeed, e.id, i, seeded.seed), ramp = rampOf([p.tint_ramp, e.tint_ramp], grid.ramps).ramp, centre = mid(placed, grid.tileW, grid.tileH), band = "kind" in placed ? "fxAir" as const : placed.band === "ui" ? "flash" as const : placed.band; for (let n = 0, nCap = caps.counts[i] ?? 0; n < (lite ? Math.ceil(nCap / 2) : nCap); n += 1) { const dot = particleAt(parts, n, seed, drawT - (start + p.at), ramp, grid.reduce === true, grid.tileW); if (dot !== null) bag.push({ born: start + p.at, ei, si: i, pi: n, dot: { band, x: centre.x + dot.x * scale.k, y: centre.y + dot.y * scale.k, size: dot.size * scale.k, colour: dot.colour, alpha: dot.alpha } }); } }
-          else if (placed !== null && drew < FX_BUDGET.effect && fxDraws < FX_BUDGET.total) { drew += 1; fxDraws += 1; const look = pieceLook(p.sheet.fw, p.sheet.fh, p.outline, p.blend, ang, rampOf([p.tint_ramp, e.tint_ramp], grid.ramps).ramp, lite, p.kind === "stamp" ? stamp : null); const extra = { ...(look === undefined ? {} : { look }), ...(scale.k > 1 ? { scale: scale.k } : {}), ...(p.blend === "add" ? { op: "add" as const } : {}) }; if ("kind" in placed) standing.push(Object.assign(placed, ownLight(p) ? extra : { sceneLit: true as const, ...extra })); else overlays.push(Object.assign(placed, ownLight(p) ? { selfLit: true as const, ...extra } : extra)); }
+          else if (placed !== null && drew < FX_BUDGET.effect && fxDraws < FX_BUDGET.total) { drew += 1; fxDraws += 1; const look = pieceLook(p.sheet.fw, p.sheet.fh, p.outline, p.blend, ang, rampOf([p.tint_ramp, e.tint_ramp], grid.ramps).ramp, lite, p.kind === "stamp" ? stamp : null, p.kind === "stamp"); const extra = { ...(look === undefined ? {} : { look }), ...(scale.k > 1 ? { scale: scale.k } : {}), ...(p.blend === "add" ? { op: "add" as const } : {}) }; if ("kind" in placed) standing.push(Object.assign(placed, ownLight(p) ? extra : { sceneLit: true as const, ...extra })); else overlays.push(Object.assign(placed, ownLight(p) ? { selfLit: true as const, ...extra } : extra)); }
           if (mode0 === "off") continue;
           used += 1; if (used > (lite ? 1 : FX_LIGHT.perEffect)) { if (!warned) { notes.push({ code: "fxLightsOverCap", message: e.id }); warned = true; } continue; }
           const rad = lightRadius(p.light_radius); if (rad.bad) notes.push({ code: "outOfRange", message: "light_radius" });
diff --git a/src/runtime/render/fx-look.ts b/src/runtime/render/fx-look.ts
index 0c60d94..53e65a8 100644
--- a/src/runtime/render/fx-look.ts
+++ b/src/runtime/render/fx-look.ts
@@ -42,15 +42,37 @@ export function recolour(src: Pixels, arg: string, ramps: Ramps | undefined): Pi
   for (let i = 0; i < data.length; i += 4) { if ((data[i + 3] ?? 0) === 0) continue; data[i] = c[0] ?? 255; data[i + 1] = c[1] ?? 255; data[i + 2] = c[2] ?? 255; }
   return { w: src.w, h: src.h, data };
 }
+/** Law 12: a look id always carries its tags, so a missing tag list reads as no tags. */
+const NO_TAGS = "";
 type Source = (sheetId: string, frame: number, fw: number, fh: number) => Pixels | undefined;
 export function lookPixels(id: string, source: Source, ramps: Ramps | undefined): Pixels | undefined {
   const m = /^(.*)~fx(\d+)~(\d+)x(\d+)~(.+)$/.exec(id); if (m === null) return undefined;
   const fw = Number(m[3]), fh = Number(m[4]), src = source(m[1] ?? "", Number(m[2]), fw, fh); if (src === undefined || src.w !== fw || src.h !== fh) return undefined;
-  let img = src; for (const tag of (m[5] ?? "").split("|")) { if (/^[rn]\d+$/.test(tag)) img = turned(img, tag); else if (tag.startsWith("hw:")) img = recolour(img, tag.slice(3), ramps); else if (tag.startsWith("ol#")) img = ring(img, tag.slice(2)); }
+  let img = src;
+  for (const tag of (m[5] ?? NO_TAGS).split("|")) {
+    if (/^[rn]\d+$/.test(tag)) {
+      img = turned(img, tag);
+    } else if (tag.startsWith("tn#")) {
+      img = recolour(img, tag.slice(2), ramps);
+    } else if (tag.startsWith("hw:")) {
+      img = recolour(img, tag.slice(3), ramps);
+    } else if (tag.startsWith("ol#")) {
+      img = ring(img, tag.slice(2));
+    }
+  }
   return img;
 }
-export const pieceLook = (fw: number, fh: number, outline: string | undefined, blend: string | undefined, angle: number | undefined, ramp: readonly string[] | null, lite: boolean, hw: string | null): string | undefined => {
-  const tags: string[] = []; const turn = turnTag(angle, lite); if (turn !== null) tags.push(turn); if (hw !== null) tags.push(`hw:${hw}`);
+/** Law 12 (step-f6b): a tinted stamp takes its ramp's middle stop, index (length - 1) >> 1, so every colour chip, fire included, differs from the plain yellow stamp. */
+export const middleStop = (ramp: readonly string[]): string | undefined => ramp[(ramp.length - 1) >> 1];
+export const pieceLook = (fw: number, fh: number, outline: string | undefined, blend: string | undefined, angle: number | undefined, ramp: readonly string[] | null, lite: boolean, hw: string | null, tint = false): string | undefined => {
+  const tags: string[] = []; const turn = turnTag(angle, lite); if (turn !== null) tags.push(turn);
+  const mid = tint && ramp !== null ? middleStop(ramp) : undefined;
+  if (mid !== undefined) {
+    tags.push(`tn${mid}`);
+  }
+  if (hw !== null) {
+    tags.push(`hw:${hw}`);
+  }
   if (blend !== "add" && (outline === "on" || (outline === "auto" && (fw > LOOK.outlineOverPx || fh > LOOK.outlineOverPx)))) tags.push(`ol${ramp?.[0] ?? "#000000"}`);
   return tags.length > 0 ? tags.join("|") : undefined;
 };
diff --git a/tests/FLOOR b/tests/FLOOR
index 7a1ed49..700bb68 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1385
+1391
diff --git a/tests/runtime/scene/fx-particles.test.ts b/tests/runtime/scene/fx-particles.test.ts
index 80c36ed..232b749 100644
--- a/tests/runtime/scene/fx-particles.test.ts
+++ b/tests/runtime/scene/fx-particles.test.ts
@@ -119,7 +119,7 @@ test("RotSprite: a piece's angle picks one of 16 buckets (lite 8, nearest), buck
   const smooth = lookPixels("d~fx0~6x6~r2", dsrc, undefined), near = lookPixels("d~fx0~6x6~n2", dsrc, undefined); assert.ok(smooth !== undefined && near !== undefined);
   assert.deepEqual([smooth.w, smooth.h], [9, 9]); assert.notDeepEqual(cells(smooth), cells(near)); for (const c of [...cells(smooth), ...cells(near), ...cells(lookPixels("d~fx0~6x6~r1", dsrc, undefined) ?? diag)]) assert.ok([0, A, B, C].includes(c), c.toString(16));
   const turned = (p: FxPiece, lite = false): (string | undefined)[] => at(world([fx({ tint_ramp: "bloom", pieces: [p] })]), 1250, { lite }).overlays.map((o) => o.look);
-  assert.deepEqual([turned({ ...piece, angle: 90 }), turned({ ...piece, angle: 90 }, true), turned({ ...piece, angle: 30 }, true), turned({ ...piece, angle: 90, outline: "auto", kind: "stamp" }), turned({ ...piece, angle: 0 })], [["r4"], ["n4"], ["n2"], ["r4|ol#402040"], [undefined]]);
+  assert.deepEqual([turned({ ...piece, angle: 90 }), turned({ ...piece, angle: 90 }, true), turned({ ...piece, angle: 30 }, true), turned({ ...piece, angle: 90, outline: "auto", kind: "stamp" }), turned({ ...piece, angle: 0 })], [["r4"], ["n4"], ["n2"], ["r4|tn#a04080|ol#402040"], [undefined]]);
   const stamped = at(world([fx({ hit_white_ms: 60, hit_white_target: "stamp", pieces: [{ ...piece, angle: 90, outline: "on", kind: "stamp" }] })]), 1320).overlays[0]?.look; assert.equal(stamped, "r4|hw:white|ol#000000");
   const o = { band: "fxAir" as const, sheet: spark, x: 20, y: 20, frame: 0, look: "r2" }, cmd = buildDrawList({ cols: 10, rows: 6, tileW: 16, tileH: 16, mapSeed: 3, ground: [], above: [], standing: [], overlays: [o] }, fit, cam, 0, 10).cmds[0];
   assert.deepEqual([cmd?.sheet, cmd?.sw, cmd?.dx], ["spark~fx0~8x8~r2", 12, toDevice(18, 18, cam, fit).x]);
diff --git a/tests/tools/f6b-colour-chips.test.ts b/tests/tools/f6b-colour-chips.test.ts
new file mode 100644
index 0000000..952b4a0
--- /dev/null
+++ b/tests/tools/f6b-colour-chips.test.ts
@@ -0,0 +1,82 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { prefix } from "../../src/editor/project/home.ts";
+import { asWrites } from "../../src/editor/project/save.ts";
+import { lookPixels, pieceLook } from "../../src/runtime/render/fx-look.ts";
+import type { FxPiece, LiveFx } from "../../src/runtime/render/index.ts";
+import { createSceneLink, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
+import { effectsAct, effectsSheet } from "../../tools/maker/effects.ts";
+import { PLAY_RAMPS, SWATCHES } from "../../tools/maker/fx-preview.ts";
+import { commitWrites, memoryStore } from "../../tools/maker/store.ts";
+import { CHIP_RAMPS, dress, FLAME_RAMP } from "../../tools/play-stage/looks.ts";
+import { loadFixture } from "./demo-fixture.ts";
+
+const CHIPS = ["grass", "dirt", "stone", "water", "fire", "frost", "holy", "venom"];
+const MIDDLE: Readonly<Record<string, string>> = { grass: "#486624", dirt: "#906338", stone: "#56565c", water: "#2a5d8a", fire: "#e8762a", frost: "#2270b2", holy: "#c88a2c", venom: "#3c8424" };
+const AT = "2026-12-18T05:00:00.000Z", PID = "project_01JDAP00000000000000000005";
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const spark: FxPiece = { at: 0, ms: 600, sheet: { id: "spark", columns: 1, fw: 8, fh: 8 }, kind: "stamp" };
+const fx = (over: Partial<LiveFx> = {}): LiveFx => ({ id: "e1", castMs: 1000, caster: "a", target: "b", pieces: [spark], ...over });
+const world = (effects: LiveFx[]): SceneWorld => ({ cols: 10, rows: 6, tileW: 16, tileH: 16, mapSeed: 3, assets: { hero: { sheet: { id: "hero-sheet", columns: 1, fw: 16, fh: 16 } } }, layers: [], units: [{ id: "a", sprite: "hero", at: { c: 2, r: 2 }, offset: null, facing: "E", alive: true, action: "idle" }, { id: "b", sprite: "hero", at: { c: 5, r: 2 }, offset: null, facing: "W", alive: true, action: "idle" }], objects: [], overlays: [], effects, style: { ramps: CHIP_RAMPS } });
+const looks = (e: LiveFx, t = 1250): (string | undefined)[] => createSceneLink().scene(world([e]), { tMs: t, stepMs: 10 }).overlays.map((o) => o.look);
+
+test("F6b stamp tint: a stamp whose tint_ramp resolves gets tn# with the ramp's middle stop, after the turn and before hit-white and outline", () => {
+  for (const k of CHIPS) assert.deepEqual(looks(fx({ tint_ramp: k })), ["tn" + MIDDLE[k]], k);
+  assert.deepEqual(looks(fx({ pieces: [{ ...spark, tint_ramp: "frost" }] })), ["tn#2270b2"]);
+  assert.deepEqual(looks(fx({ tint_ramp: "frost", pieces: [{ ...spark, angle: 90, outline: "on" }] })), ["r4|tn#2270b2|ol#0c1c3e"]);
+  assert.equal(pieceLook(8, 8, "on", undefined, undefined, ["#111111", "#222222", "#333333"], false, "white", true), "tn#222222|hw:white|ol#111111");
+});
+
+test("F6b stamp tint: no tint_ramp, an unresolved ramp (rock, bloom), and pieces that are not stamps get no tn# tag", () => {
+  assert.deepEqual(looks(fx()), [undefined]);
+  assert.deepEqual(looks(fx({ tint_ramp: "rock" })), [undefined]);
+  assert.deepEqual(looks(fx({ tint_ramp: "bloom" })), [undefined]);
+  assert.deepEqual(looks(fx({ tint_ramp: "frost", pieces: [{ ...spark, kind: "straight" }] })), [undefined]);
+  assert.deepEqual(looks(fx({ tint_ramp: "frost", pieces: [{ ...spark, kind: "swerve", outline: "on" }] })), ["ol#0c1c3e"]);
+  const plain: FxPiece = { at: 0, ms: 600, sheet: spark.sheet };
+  assert.deepEqual(looks(fx({ tint_ramp: "frost", pieces: [plain] })), [undefined]);
+});
+
+test("F6b lookPixels: a tn# tag recolours every opaque pixel of the frame and keeps transparent pixels clear", () => {
+  const src = { w: 2, h: 1, data: new Uint8ClampedArray([246, 192, 74, 255, 9, 9, 9, 0]) };
+  const got = lookPixels("spark~fx0~2x1~tn#2270b2", () => src, undefined);
+  assert.ok(got !== undefined);
+  assert.deepEqual([...got.data], [0x22, 0x70, 0xb2, 255, 9, 9, 9, 0]);
+  const both = lookPixels("spark~fx0~2x1~tn#2270b2|hw:white", () => src, undefined);
+  assert.deepEqual([...(both?.data ?? [])].slice(0, 4), [255, 255, 255, 255]);
+});
+
+test("F6b ramps: Test and the preview share one table of the 8 chip ramps; fire stays Test's own ramp", () => {
+  assert.deepEqual(Object.keys(CHIP_RAMPS).sort(), [...CHIPS].sort());
+  assert.equal(PLAY_RAMPS, CHIP_RAMPS);
+  assert.equal(SWATCHES, CHIP_RAMPS);
+  assert.deepEqual(CHIP_RAMPS["fire"], [...FLAME_RAMP]);
+  const grid = { cols: 4, rows: 4, tileTypeAt: () => ({ id: "grass" }) };
+  assert.equal(dress(grid).style.ramps, CHIP_RAMPS);
+  for (const k of CHIPS) assert.equal(CHIP_RAMPS[k]?.[(CHIP_RAMPS[k].length - 1) >> 1], MIDDLE[k], k);
+});
+
+test("F6b preview load: the maker's preview asks the scene link for look pictures (tinted, outlined, hit-white)", () => {
+  const src = readFileSync(new URL("../../tools/maker/fx-strip.ts", import.meta.url), "utf8");
+  assert.match(src, /fxPx\(id\) \?\? pixelsOf\(RASTERS\[id\]\) \?\? link\.pixels\(id\)/);
+});
+
+test("F6b chips (UX Option 1): the Effects colour row shows exactly the 8 chips with a defined ramp, no rock or bloom", async () => {
+  const text: Record<string, string> = {};
+  for (const [k, v] of Object.entries(loadFixture())) {
+    if (isObj(v)) {
+      text[k] = JSON.stringify(v);
+    }
+  }
+  const store = memoryStore();
+  assert.equal((await commitWrites(store, prefix(PID), asWrites(text))).ok, true);
+  const io = { store, id: PID, now: AT, bytes: () => new Uint8Array(16).fill(5) };
+  const hit = await effectsAct("e:new", { files: text, rev: 1, readOnly: false, dirty: false }, io);
+  const sheet = effectsSheet(hit.files, false);
+  const chips = [...sheet.matchAll(/data-act="k:pick:tint_ramp:(\w+)"/g)].map((m) => m[1] ?? "");
+  assert.deepEqual([...chips].sort(), [...CHIPS].sort());
+  const sw = [...sheet.matchAll(/data-ramp="(\w+)"/g)].map((m) => m[1] ?? "");
+  assert.deepEqual([...sw].sort(), [...CHIPS].sort());
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 1d226c8..645b747 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -110,3 +110,8 @@ button.card.ability-add .grow { min-width: 0; overflow: hidden; } button.card.ab
 .cell.pic-on { background: none; } .cell.pic-on > span:not([class]) { display: none; }
 i.sw { image-rendering: pixelated; }
 .cell .tall.obj { z-index: 1; } .cell[data-obj] { box-shadow: inset 0 0 0 2px var(--accent-soft); } .cell[data-ghost="ok"] { box-shadow: inset 0 0 0 3px var(--accent); } .cell[data-ghost="bad"] { box-shadow: inset 0 0 0 3px var(--danger); } .pad { display: flex; gap: 8px; } .sub.bad { color: var(--danger); }
+/* step-f6b (UX Option 1): the 8 colour chips sit in two balanced rows of 4 at 390 and 360. */
+.chip-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
+.chip-row > .sub { grid-column: 1 / -1; }
+.chip-row .pick { padding: 0 4px; gap: 4px; min-width: 0; font-size: 0.8rem; }
+.chip-row .sw { width: 20px; height: 20px; }
diff --git a/tools/maker/effects.ts b/tools/maker/effects.ts
index 26142bd..1b74faf 100644
--- a/tools/maker/effects.ts
+++ b/tools/maker/effects.ts
@@ -21,6 +21,14 @@ export function fxOpen(): boolean { return mode !== "closed"; }
 function bagOf(files: DocText): Record<string, Obj> | null { const got = parseProject(files); if (!got.ok) return null; const bag: Record<string, Obj> = {}; for (const [path, doc] of Object.entries(got.files)) if (isObj(doc)) bag[path] = doc; return bag; }
 const kept = (host: Host): EffectsHit => ({ ...host, banner: null });
 const specOf = (knob: PanelKnob): KnobSpec => ({ id: knob.id, label: knob.label, type: knob.type, ...(knob.min === undefined ? {} : { min: knob.min }), ...(knob.max === undefined ? {} : { max: knob.max }), ...(knob.step === undefined ? {} : { step: knob.step }), ...(knob.max_len === undefined ? {} : { max_len: knob.max_len }), ...(knob.options === undefined ? {} : { options: knob.options }), ...(knob.builtin === undefined ? {} : { builtin: knob.builtin }) });
+/** UX Option 1 (step-f6b): the Effects colour row shows only the chips that have a defined ramp (SWATCHES), so rock and bloom are hidden. */
+const tintSpec = (knob: PanelKnob): KnobSpec => {
+  const spec = specOf(knob);
+  if (spec.options === undefined || spec.options === null) {
+    return { ...spec, swatches: SWATCHES };
+  }
+  return { ...spec, swatches: SWATCHES, options: spec.options.filter((o) => Object.hasOwn(SWATCHES, typeof o === "string" ? o : o.value)) };
+};
 const useLine = (n: number): string => (n === 0 ? "Not used yet" : n === 1 ? "1 ability uses this" : `${n} abilities use this`);
 export function effectsSection(files: DocText, readOnly: boolean): string {
   const bag = bagOf(files); if (bag === null) return "";
@@ -43,7 +51,7 @@ export function effectsSheet(files: DocText, readOnly: boolean): string {
   let doc: Obj | null = null; for (const [path, item] of Object.entries(bag)) if (path.startsWith("effects/") && !path.slice("effects/".length).includes("/") && item["id"] === openId) doc = item;
   const answers = doc !== null && isObj(doc["answers"]) ? doc["answers"] : {}, knobs = panelOf(BUNDLED, { effect: FX_KNOBS }, "effect", answers).sections.flatMap((section) => [...section.knobs]);
   const uses = useRows(bag, openId), used = uses.filter((u) => u.on).map((u) => `<div class="card"><span class="grow"><span class="name">${esc(u.unit)}</span><span class="sub">${esc(u.ability)}</span></span></div>`).join(""), offer = uses.filter((u) => !u.on).map((u) => `<button type="button" class="pick" data-act="e:use:${esc(u.setupId)}">${esc(`${u.unit} · ${u.ability}`)}</button>`).join("");
-  const body = knobs.map((knob) => `${knobWidget(knob.id === "tint_ramp" ? { ...specOf(knob), swatches: SWATCHES } : specOf(knob), knob.value)}<button type="button" class="btn ghost" data-act="e:reset:${esc(knob.id)}">Reset to default</button>`).join("");
+  const body = knobs.map((knob) => `${knob.id === "tint_ramp" ? `<div class="chip-row">${knobWidget(tintSpec(knob), knob.value)}</div>` : knobWidget(specOf(knob), knob.value)}<button type="button" class="btn ghost" data-act="e:reset:${esc(knob.id)}">Reset to default</button>`).join("");
   return `<div class="scrim" data-sheet="effect"><div class="sheet" role="dialog"><header class="topbar"><button type="button" class="btn ghost" data-act="e:close">Back</button><h1>${esc(name)}</h1></header>${previewBox(effectValues(doc))}<input class="name-field" data-fxname value="${esc(name)}" aria-label="Effect name">${body}<p class="eyebrow">Used by · ${uses.filter((u) => u.on).length}</p>${used}${offer === "" ? "" : `<p class="eyebrow">Use it on…</p>${offer}`}<button type="button" class="btn ghost" data-act="e:dup">Duplicate</button><button type="button" class="btn primary" data-act="test">${icon("play")}Test</button></div></div>`;
 }
 function applyBag(stored: DocText, before: Record<string, Obj>, after: Record<string, Obj>): DocText {
diff --git a/tools/maker/fx-preview.ts b/tools/maker/fx-preview.ts
index a265a16..4865e9b 100644
--- a/tools/maker/fx-preview.ts
+++ b/tools/maker/fx-preview.ts
@@ -2,15 +2,13 @@ import { builtinFx } from "../../src/project/builtin-fx.ts";
 import { readEffect } from "../../src/project/read/index.ts";
 import type { HostCanvas } from "../../src/runtime/host/raf-driver.ts";
 import type { FxDocValues } from "../../src/runtime/render/fx-doc.ts";
-import palette from "../art-bake/palette.json" with { type: "json" };
-import { SWATCH } from "../device-page/bold-swatch.ts";
 import { HOUSE_DOC, LINE_SHOT_DOC } from "../play-stage/fx.ts";
-import { FLAME_RAMP, WATER_RAMP } from "../play-stage/looks.ts";
+import { CHIP_RAMPS } from "../play-stage/looks.ts";
 type Obj = Record<string, unknown>;
-/** Test's own ramps (`dress`, tools/play-stage/looks.ts): the preview draws with exactly these, so it shows what Test shows. */
-export const PLAY_RAMPS: Readonly<Record<string, readonly string[]>> = { water: [...WATER_RAMP], fire: [...FLAME_RAMP] };
-/** Law 12, the colour chips' swatches: Test's ramps where Test has one, else the CEO-approved btf-ashroad@3 effect ramps (16 Nov), else the ART2 pack palette's same-named terrain ramp. rock and bloom have none (no swatch). */
-export const SWATCHES: Readonly<Record<string, readonly string[]>> = { grass: palette.ramps.grass, dirt: palette.ramps.dirt, stone: palette.ramps.stone, ...SWATCH.styles["btf-ashroad@3"], ...PLAY_RAMPS };
+/** The colour chips' ramps (`CHIP_RAMPS`, tools/play-stage/looks.ts), the same table Test's `dress` passes, so the preview draws with exactly Test's ramps. */
+export const PLAY_RAMPS: Readonly<Record<string, readonly string[]>> = CHIP_RAMPS;
+/** Law 12, the colour chips' swatches: the shared chip ramps (CHIP_RAMPS). rock and bloom have none. */
+export const SWATCHES: Readonly<Record<string, readonly string[]>> = CHIP_RAMPS;
 /** Law 12 (style-spec §7 "Effect preview"): the box is 150 px (CSS), the strip is Effect Designer's 3 x 2 board, a still frame (reduced motion) is taken this far into the cast. */
 export const PREVIEW = { caption: "Sample cast · loops", tile: 16, stillMs: 240, token: "--stage-bg" } as const;
 /** The values Test plays for an ability's Effect answer (createPlayFx's table): a saved effect, a built-in, else the stock look (house attack, or Line Shot's own). */
diff --git a/tools/maker/fx-strip.ts b/tools/maker/fx-strip.ts
index 07a4ba7..3071b7a 100644
--- a/tools/maker/fx-strip.ts
+++ b/tools/maker/fx-strip.ts
@@ -2,18 +2,24 @@ import { createClock } from "../../src/core/clock/index.ts";
 import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
 import type { Pixels } from "../../src/runtime/render/bakes.ts";
 import type { FxDocValues } from "../../src/runtime/render/fx-doc.ts";
+import type { FrameSource } from "../../src/runtime/render/world-motion.ts";
 import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
 import { fitZoom, preview, STRIP, VIEW0 } from "../effect-designer/strip.ts";
 import { RASTERS } from "../pixel-suite/fixture.ts";
 import { FX_SHEET, fxPx } from "../play-stage/fx.ts";
+import { frameOf } from "../play-stage/looks.ts";
 import { PLAY_RAMPS, PREVIEW, type Live } from "./fx-preview.ts";
 const sheet = { id: "a", fw: PREVIEW.tile, fh: PREVIEW.tile, columns: 4 }, ground = { id: "g", fw: PREVIEW.tile, fh: PREVIEW.tile, columns: 4 }, board = Array.from({ length: STRIP.cols * STRIP.rows }, () => 1);
 const pixelsOf = (r: { readonly w: number; readonly h: number; readonly px: ArrayLike<number> } | undefined): Pixels | undefined => (r === undefined ? undefined : { w: r.w, h: r.h, data: Uint8ClampedArray.from(Array.from(r.px).flatMap((n) => [(n >>> 16) & 255, (n >>> 8) & 255, n & 255, 255])) });
 /** A thin adapter over Effect Designer's strip (tools/effect-designer/page.ts `boot`): the same board, unit sheets and scene link, with Test's own effect sheet (play:fx) and ramps. */
 export function browserDriver(canvas: HostCanvas, values: FxDocValues, still: boolean): Live {
-  const link = createSceneLink(), clock = createClock(), castAt = clock.now(), made = new Map<string, HTMLCanvasElement>(), p = preview(values, VIEW0, castAt, FX_SHEET);
+  const frames: FrameSource = (id, f, fw, fh) => {
+    const px = fxPx(id) ?? pixelsOf(RASTERS[id]);
+    return px === undefined ? undefined : frameOf(px, f, fw, fh);
+  };
+  const link = createSceneLink(frames), clock = createClock(), castAt = clock.now(), made = new Map<string, HTMLCanvasElement>(), p = preview(values, VIEW0, castAt, FX_SHEET);
   const load = (id: string): Promise<HTMLCanvasElement> => {
-    const hit = made.get(id), px = fxPx(id) ?? pixelsOf(RASTERS[id]);
+    const hit = made.get(id), px = fxPx(id) ?? pixelsOf(RASTERS[id]) ?? link.pixels(id);
     if (hit !== undefined) return Promise.resolve(hit);
     if (px === undefined) return Promise.reject(new Error(id));
     const c = document.createElement("canvas");
diff --git a/tools/play-stage/looks.ts b/tools/play-stage/looks.ts
index fb59b26..fedb737 100644
--- a/tools/play-stage/looks.ts
+++ b/tools/play-stage/looks.ts
@@ -2,6 +2,8 @@ import type { Pixels } from "../../src/runtime/render/bakes.ts";
 import type { FxLit, Light, LightPlan, LightWorld } from "../../src/runtime/render/light.ts";
 import type { FrameSource } from "../../src/runtime/render/world-motion.ts";
 import type { SceneAsset } from "../../src/runtime/scene/world-scene.ts";
+import palette from "../art-bake/palette.json" with { type: "json" };
+import { SWATCH } from "../device-page/bold-swatch.ts";
 import { RECIPES, TEAM, TILE, type Looks } from "./load.ts";
 
 export const DEMO_LOOKS: Looks = { canopy: [[4, 1], [5, 1], [5, 2]], braziers: [[1, 2], [5, 6]] };
@@ -9,6 +11,8 @@ export const DEMO_LOOKS: Looks = { canopy: [[4, 1], [5, 1], [5, 2]], braziers: [
 export const WATER_RAMP = ["#1b3a5c", "#2a5d8a", "#4f8fc0", "#cfe8f5"] as const;
 export const FLAME_RAMP = ["#b8401c", "#e8762a", "#f6c04a"] as const;
 export const WASH = 0.5, LIGHT_RES = 4;
+/** Law 12 (step-f6b): the colour chips' ramps, one table for Test and the maker's effect preview: Test's own water and fire, the CEO-approved btf-ashroad@3 effect ramps (16 Nov) for frost, holy and venom, and the ART2 pack palette for grass, dirt and stone. rock and bloom have none. */
+export const CHIP_RAMPS: Readonly<Record<string, readonly string[]>> = { grass: palette.ramps.grass, dirt: palette.ramps.dirt, stone: palette.ramps.stone, water: [...WATER_RAMP], fire: [...FLAME_RAMP], frost: SWATCH.styles["btf-ashroad@3"].frost, holy: SWATCH.styles["btf-ashroad@3"].holy, venom: SWATCH.styles["btf-ashroad@3"].venom };
 export const animId = (id: string): string => `play:anim:${id}`;
 const hex = (s: string): number => Number.parseInt(s.slice(1), 16);
 const put = (data: Uint8ClampedArray, o: number, n: number): void => { data[o] = (n >>> 16) & 255; data[o + 1] = (n >>> 8) & 255; data[o + 2] = n & 255; data[o + 3] = 255; };
@@ -56,7 +60,7 @@ export function dress(grid: Grid, looks?: Looks, bare = false, cell: Size = BASE
     assets,
     layers: [{ tileset: "play:ground", aboveUnits: false, visible: true, tiles }, ...(canopy === undefined ? [] : [{ tileset: "play:canopy", aboveUnits: true, visible: true, tiles: canopy }])],
     objects: braziers.map(([c, r]) => ({ assetId: "play:brazier", at: { c, r } })),
-    style: { ramps: { water: [...WATER_RAMP], fire: [...FLAME_RAMP] } },
+    style: { ramps: CHIP_RAMPS },
     waterTiles: { "play:ground": [1] as const },
     light: { cols: grid.cols, rows: grid.rows, tileW: cell.w, tileH: cell.h, blocks },
     lights: braziers.map(([c, r]) => ({ x: (c + 0.5) * cell.w, y: (r + 0.5) * cell.h, radius: 3 * cell.w, colour: FLAME_RAMP[2] })),
```

## What the code does
- `src/runtime/render/fx-look.ts`: `lookPixels` handles a `tn#` tag with `recolour(img, tag.slice(2), ramps)`, using the look pictures the driver already caches per id, so no new cache (Law 13). A missing tag list reads as the named `NO_TAGS` (Law 12). `middleStop(ramp)` returns the middle stop. `pieceLook` gets a last argument `tint = false` and, when it is true and the ramp is not empty, pushes `tn` plus the middle stop after the turn tag and before `hw:` and `ol#`.
- `src/runtime/render/fx-live.ts`: passes `p.kind === "stamp"` as that argument.
- `tools/play-stage/looks.ts`: `CHIP_RAMPS`, the 8 chip ramps; `dress().style.ramps` is `CHIP_RAMPS`.
- `tools/maker/fx-preview.ts`: `PLAY_RAMPS` and `SWATCHES` are `CHIP_RAMPS`; the unused palette, swatch and ramp imports are removed.
- `tools/maker/fx-strip.ts`: the preview link is `createSceneLink(frames)` with a frame source, and `load` reads `fxPx(id) ?? pixelsOf(RASTERS[id]) ?? link.pixels(id)`, so tinted, outlined and hit-white pieces render in the Effects preview and the ability Effect row preview.
- `tools/maker/effects.ts`: `tintSpec` keeps only the chip options that are in `SWATCHES`, and the colour widget is wrapped in `<div class="chip-row">`.
- `tools/maker/app.css`: `.chip-row` is a 4-column grid; its chips use a 20 px swatch and 0.8 rem text so the labels fit at 360 px, and each chip stays at least 44 px tall and wide.

## Tests (6 new; FLOOR 1385 → 1391)
`tests/tools/f6b-colour-chips.test.ts`:
1. A stamp whose `tint_ramp` resolves gets `tn#` with the ramp's middle stop, after the turn and before hit-white and outline.
2. No `tint_ramp`, an unresolved ramp (rock, bloom), and pieces that are not stamps get no `tn#` tag.
3. `lookPixels` with a `tn#` tag recolours every opaque pixel and keeps transparent pixels clear; hit-white after it still wins.
4. Test and the preview share one table of the 8 chip ramps; fire stays Test's own ramp; each middle stop is the expected colour.
5. The maker's preview asks the scene link for look pictures.
6. The Effects colour row shows exactly the 8 chips with a defined ramp, no rock or bloom (UX Option 1).

Plus the one pin update in `tests/runtime/scene/fx-particles.test.ts` (ruling 6).

## F6b smoke (kit, not counted)
`PLAYWRIGHT_CORE=<playwright-core dir> CHROME=<chrome binary> node handoff/steps/tests/step-f6b/smoke-f6b.mjs . [port]` builds the maker and runs at 390×844, 360×800 and 390×844 with reduced motion. If no port is given it uses 18995; port 0 also works because the smoke reads the port the server got. 9 checks per run, 27 `ok` lines, then `SMOKE PASS`.
- 1 Effects chip row: exactly the 8 chips with a ramp, no rock or bloom, two rows of 4, each chip at least 44 px, no cut label, no sideways page overflow.
- 2 Effects preview: Archer spark with no chip keeps the plain yellow stamp (246,192,74).
- 3 Effects preview: each of the 8 chips recolours the stamp to its middle stop; all 8 differ from each other and from yellow. Frost is picked again at the end, so it is the saved chip.
- 4 Ability Effect row preview: Line Shot with Archer spark set to Frost shows the frost middle stop (34,112,178).
- 5 Ability Effect row preview: None plays Line Shot's own look, with hit-white pieces and outlined pieces (#b8401c) drawn; Archer spark is picked again afterwards. Under reduced motion the still frame shows the hit-white pose, so only hit-white is required there.
- 6 Back to the map: 0 preview loops and 0 preview canvases.
- 7 Test: the Archer's Line Shot with Archer spark set to Frost draws the stamp look `tn#2270b2`, with blue stamp pixels and no yellow stamp pixels on screen.
- Page errors: 0.
- 8 Test on a fresh demo (Archer spark with no chip) keeps the plain yellow stamp.
Visible buttons are checked for 44 px in check 1 (none smaller in the EA run).

## Plants (kit, not counted)
`PLAYWRIGHT_CORE=<dir> CHROME=<bin> python3 handoff/steps/tests/step-f6b/plants-f6b.py .` applies six plants one at a time. For each it checks the planted tree is valid (eslint clean, tools typecheck only the three known lines, root typecheck clean), runs the F6b unit tests (a–d) or the F6b smoke (e–f), and restores the file. A plant counts as CAUGHT only when that run fails on behaviour, never on a crash. Run it on a clean committed tree, and not while another test run uses the same folder.
- a a tinted stamp takes the lightest stop instead of the middle stop: CAUGHT by the unit tests.
- b pieces that are not stamps also get the tint tag: CAUGHT by the unit tests.
- c the tint tag goes after hit-white instead of before it: CAUGHT by the unit tests.
- d the Effects colour row shows rock and bloom again: CAUGHT by the unit tests.
- e Test is not given the chip ramps: CAUGHT by the smoke.
- f the maker preview no longer asks the scene link for look pictures: CAUGHT by the smoke.
It ends with `restored: clean` and `PLANTS PASS`.

## Acceptance
1. Every blob in the Files table matches (`git ls-tree HEAD <file>`).
2. `npm ci && npm run green` exits 0: 1391 pass, 0 fail, `check:floor OK (pass 1391, floor 1391)`, `check:law OK (src)`, `check:diff findings: 0`.
3. Step size 159 (+142 −17) against your base.
4. `npx eslint --max-warnings 0 .` is clean; `npx tsc -p tools/tsconfig.json --noEmit` shows only the three known error lines.
5. The F6b smoke prints 27 ok and `SMOKE PASS`.
6. The plants print `PLANTS PASS` with all six CAUGHT and `restored: clean`.
7. The F6 tap-path smoke prints 42 ok and `SMOKE PASS`; the b2s smoke (`handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port such as 18983, never 0) prints 37 ok and `SMOKE PASS`.
8. The C-F5-1 seed files under `data/` and `fixtures/` are unchanged; `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`.
9. HANDBACK.md is the last commit, quotes the tip sha and test counts, and has § Helpers & self-review; `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f6b` prints `handback paths: 0 hits`.

## Must NOT
- No edits outside the Files table; no change to the demo data or fixtures; no format change, version bump or dependency; no new cache.
- `docs/**`, any kit folder, `package.json` and `package-lock.json` stay as they are.
- Never publish a page. The F6b builder never publishes `gh-pages`.

## EA trial record (2026-12-18, London UTC+0)
See VERIFY.md in the kit share for the fresh-clone run.
