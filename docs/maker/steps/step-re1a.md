# Step RE1a — Browser-safe bake core in `src/art/` + dep rules + `art-style.md` §(j) wording fix (r1)

- **Base:** `edf485a810827819f589388221289f8c4df13c83` (on `main`: `67c35f4` CN-032 art-recipe v1 + project-format r45 + QA review, followed by `edf485a8` Step F6b r1 post-merge QA check), or the **RE1a kit commit** (CoS's one docs-only push of this kit on `edf485a8` or a later docs-only `main`). Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-re1a.md` and cut `step/re1a-r1-chatA` from it if present on `main`; measure `step-size` against your base so kit docs are not counted.
- **Size:** **366 changed lines (+364 -2)** across 10 files (hard cap 400; 34 lines headroom).
- **Floor:** `1391` -> `1397` (+6 tests in `tests/art/re1a-bake-core.test.ts`).
- **Branch:** `step/re1a-r1-chatA` (one builder, ChatA only, no A/B). Never push `main`, never publish `gh-pages`.

**Done means:** `src/art/` provides a pure browser-safe bake core (palette + `outlineBy`, deterministic `vnoise`/`fbm`, sprite/canvas ops including `place` with legend and `keep` material mask and RGBA `outline`, declarative `ShadeSpec` shading, and built-in `"crate"` base matching the locked 32 px `17x25` grid / `19x27` outlined RGBA spec and 48 px parity), `.dependency-cruiser.cjs` enforces that `src/art/` imports no Node/CLI/PNG-I/O modules or `src/editor`/`src/maker` and that `src/core/` and `src/sim/` cannot import `src/art/`, `docs/maker/art-style.md` L62 §(j) clarifies that the thin browser-safe bake core lives in `src/art/` while Node/CLI/PNG-I/O bake scripts stay in `tools/art-bake/`, `npm run green` exits 0 at 1397/0 with `tests/FLOOR` 1397, `b2s` passes 37/37, all 6 plants in `handoff/steps/tests/step-re1a/plants-re1a.py` are CAUGHT on a clean committed tree, and all 3 permanent pins stay byte-identical.

## Rulings & contracts pinned for RE1b / RE1c

1. **Browser-safe core, zero Node/CLI/PNG-I/O imports:** `src/art/` imports only `./palette.json` (JSON module import) and sibling `src/art/*.ts` files (plus `src/types/` if needed). No `node:*`, `fs`, `path`, `url`, `sharp`, `pngjs`, or `src/editor`/`src/maker`. Also note `tests/tools/art1a-bake.test.ts` forbids the literal substring `art-bake` anywhere under `src/` — keep all `src/art/` error prefixes as `art:`.
2. **`Shadow` type matches CN-030 `Shadow` (§16 `ShadowShape[]`):** `src/art/sprite.ts` exports `Shadow = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]]`, identical in shape to CN-030 `Shadow` and `src/project/read/shadow.ts` `ShadowShape`, so `RE1b`/`RE1c` can pass `Shadow[]` through without any adapter shim.
3. **Built-in base recipe ids are bare lowercase ids:** `src/art/bases.ts` registers built-in bases by bare lowercase id (`BASES = { crate: crateBase }`), matching `{ "op": "base", "id": "crate" }` in CN-032 and staying syntactically distinct from project asset refs (`"<id>@<version>"`).
4. **Locked `"crate"` base parity:** `bakeBase("crate", 32)` produces the exact `17x25` grid / `19x27` outlined RGBA sprite (`foot: [10, 26]`, `k: 1.3`, `crate6` ground shadow `["e", 1.6, -0.3, w + 1.6, 2.4]` + right cast polygon) whose outlined RGBA sha256 matches `tools/art-bake` `crate` (`99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88`), and `bakeBase("crate", 48)` produces `25x38` grid / `27x40` outlined RGBA matching `97047142...`.
5. **Layer rules (`.dependency-cruiser.cjs`):**
   - `art-imports-only-types`: `^src/art/` may only import `^src/art/` or `^src/types/`.
   - `art-no-node-or-io`: `^src/art/` may not import Node built-ins, npm packages, or unknown modules (`dependencyTypes: ["core", "npm", "unknown"]`, blocking `node:*`, `fs`, `path`, `sharp`, `pngjs`, etc.).
   - `only-runtime-editor-import-art`: anything outside `src/art/`, `src/runtime/`, `src/editor/` (including `src/core/` and `src/sim/`) cannot import `^src/art/`.

## Files (exact blobs)

| File | Before (`edf485a8`) | After (trial tip) | Lines |
|---|---|---|---|
| `.dependency-cruiser.cjs` | `64d740b43f2674098a117d184961a0dd054985c2` | `6fa4688e86cd71b71224138fc0c0657755b19780` | +3 -0 |
| `docs/maker/art-style.md` | `e112099cede633d60e9fa46bfb8ae6df318fba4a` | `81a587ee5e67e9f7e3b2d60ba31db5bbd25754ad` | +1 -1 |
| `src/art/bases.ts` | new | `97448058482a07a31f63f7ab922bb1f365e5ffaa` | +47 -0 |
| `src/art/blocks.ts` | new | `27599df5698d8a8aeacb9b20d6ebaee210db6e69` | +63 -0 |
| `src/art/index.ts` | new | `389674ea17d2c70f3ee78a01a8e16845b367abff` | +4 -0 |
| `src/art/palette.json` | new | `de27468ef3e1a36cf17943cc5b727519bc8d3a70` | +1 -0 |
| `src/art/palette.ts` | new | `44f2a294afa15321afbbcd2c447b88e7f875f12b` | +34 -0 |
| `src/art/sprite.ts` | new | `8f268bff0e6f21a4f7e49631e30d21d9ab909066` | +124 -0 |
| `tests/FLOOR` | `700bb6889fe9dd8bcc6450df2cd60265e27f2e60` | `1a7d37eec18f9ba06931ef29649addac190ac0c5` | +1 -1 |
| `tests/art/re1a-bake-core.test.ts` | new | `0455112c8270cd10036ba095812f8555386adf4b` | +86 -0 |

## Acceptance

1. `sh scripts/step-size.sh <base>` prints `366 changed lines (+364 -2)` (`<= 400`).
2. `npm ci && npm run green` exits 0 with `1397` pass, `0` fail, `tests/FLOOR` `1397`, `check:state OK`, `check:law OK`, `check:diff findings: 0`, `depcruise` 0 violations.
3. `npx eslint --max-warnings 0 .` exits 0; `npx tsc -p tools/tsconfig.json --noEmit` has only the 3 known error lines.
4. `b2s` smoke (`node handoff/steps/tests/step-f3c-b2s/smoke.mjs . 18983`, explicit non-zero port) prints 37 `ok` lines and `SMOKE PASS`.
5. `python3 handoff/steps/tests/step-re1a/plants-re1a.py .` on a clean committed tree prints all 6 plants (`a`–`f`) `valid TS yes` and `CAUGHT`, `restored: clean`, and `PLANTS PASS`.
6. Permanent pins unchanged:
   - `tools/art-bake/body.ts` git blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
   - `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
   - `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`

## Must NOT

- Do not edit files outside the Files table (except committing `handback/step-re1a/r1/HANDBACK.md` as the final commit).
- Do not touch `tools/art-bake/**`, `package.json`, `package-lock.json`, `data/**`, `fixtures/**`, or any kit folder.
- Do not add any Node/CLI/PNG-I/O import or the literal substring `art-bake` under `src/`.
- Do not push `main`, force-push, open/merge a PR, or publish `gh-pages`.

## Exact code diff

```diff
diff --git a/.dependency-cruiser.cjs b/.dependency-cruiser.cjs
index 64d740b..6fa4688 100644
--- a/.dependency-cruiser.cjs
+++ b/.dependency-cruiser.cjs
@@ -11,6 +11,9 @@ module.exports = {
     { name: "input-imports-only-types-core", severity: "error", from: { path: "^src/runtime/input" }, to: { path: "^src/(?!runtime/input|types|core)" } },
     { name: "fx-imports-only-types-core", severity: "error", from: { path: "^src/fx" }, to: { path: "^src/(?!fx|types|core)" } },
     { name: "paint-imports-only-types-notice", severity: "error", from: { path: "^src/paint" }, to: { path: "^src/(?!paint|types|core/notice\\.ts$)" } },
+    { name: "art-imports-only-types", severity: "error", from: { path: "^src/art" }, to: { path: "^src/(?!art|types)" } },
+    { name: "art-no-node-or-io", severity: "error", from: { path: "^src/art" }, to: { dependencyTypes: ["core", "npm", "unknown"] } },
+    { name: "only-runtime-editor-import-art", severity: "error", from: { path: "^src/(?!art|runtime|editor)" }, to: { path: "^src/art" } },
     { name: "only-runtime-editor-import-paint", severity: "error", from: { path: "^src/(?!paint|runtime|editor|btf-adapters)" }, to: { path: "^src/paint" } },
     { name: "nothing-imports-sim", severity: "error", from: { path: "^src/(?!sim)" }, to: { path: "^src/sim" } },
     { name: "no-btf-folder", severity: "error", from: {}, to: { path: "(g-tile-engine|towerchess)" } },
diff --git a/docs/maker/art-style.md b/docs/maker/art-style.md
index e112099..81a587e 100644
--- a/docs/maker/art-style.md
+++ b/docs/maker/art-style.md
@@ -59,7 +59,7 @@ Evidence (team share, not in the repo): maker-look art0 styles-code.
 ## 5. Port check (pass/fail for the bake port)
 - The JavaScript port of each recipe matches the Python checkpoint for the same seed and tile size: sprites pixel for pixel, and the graded village within 2 levels per channel with 0 px off by more than 2 (the rule the sprites export already passes).
 - If float noise makes a pixel-for-pixel sprite match impossible, the Engine Architect sets the tolerance in the ART1a guide and QA checks it.
-- The port stays in `tools/art-bake/` with its own `package.json`. No bake code or library reaches the root `package.json`, the engine or games.
+- The offline Node/CLI/PNG-I/O port stays in `tools/art-bake/` with its own `package.json`. A thin browser-safe bake core lives in `src/art/` (roadmap row RE, plan § (h) and § (j)); no Node, CLI or PNG-I/O bake code or dependency reaches the root `package.json`, the engine or games.
 
 ## 6. Readability at 390 px (pass/fail for ART2)
 - A 390 px phone shows the map at whole-number zoom with tiles at least 44 css px (the play-stage rule).
diff --git a/src/art/bases.ts b/src/art/bases.ts
new file mode 100644
index 0000000..9744805
--- /dev/null
+++ b/src/art/bases.ts
@@ -0,0 +1,47 @@
+import { die } from "./palette.ts";
+import { gridSprite, newGrid, put, type Grid, type Made, type Tile } from "./sprite.ts";
+const CRATE_SCALE = 1.3;
+function lidStep(tile: Tile, w: number, ht: number, b: number, x: number, y: number): number {
+  if (y < b || x < b || x >= w - b || y >= ht - b) return y < b || x < b || y >= ht - b ? 5 : 4;
+  const st = y === b || x === b ? 2 : 3, iy = y - b, dd = iy - (x - b) * ((ht - 2 * b) / (w - 2 * b));
+  if (-b <= dd && dd < 0.4) return 4;
+  if (0.4 <= dd && dd < 1.4) return 2;
+  if (iy % (tile === 48 ? 4 : 3) === 3 && st === 3) return 2;
+  return st;
+}
+function frontStep(tile: Tile, w: number, hf: number, b: number, x: number, fy: number): number {
+  if (fy === 0) return 0;
+  const frame = fy <= b || x < b || x >= w - b || fy >= hf - b;
+  let st = frame ? (x < b ? 4 : x >= w - b ? 2 : fy >= hf - b ? 1 : 3) : (fy - b) % (tile === 48 ? 5 : 4) === 0 ? 0 : 1;
+  if (!frame) {
+    const ix = (x - b) / (w - 2 * b - 1), iy = (fy - b - 1) / (hf - 2 * b - 2), band = (tile === 48 ? 2.2 : 1.6) / (w - 2 * b);
+    for (const d of [ix - iy, ix - (1 - iy)]) {
+      st = Math.abs(d) < band * 0.75 ? 3 : band * 0.75 <= d && d < band * 1.5 && st !== 3 ? 0 : st;
+    }
+  }
+  return x >= w - 3 * b - (tile === 48 ? 1 : 0) && x < w - b ? st - 1 : st;
+}
+export function crateGrid(tile: Tile): Grid {
+  const [b, w, ht, hf] = tile === 48 ? [2, 25, 17, 21] : [1, 17, 11, 14];
+  const g = newGrid(w, ht + hf, "crate");
+  for (let y = 0; y < ht + hf; y++) {
+    for (let x = 0; x < w; x++) {
+      put(g, x, y, "crate", y < ht ? lidStep(tile, w, ht, b, x, y) : frontStep(tile, w, hf, b, x, y - ht));
+    }
+  }
+  if (tile === 48) {
+    for (const [y, x] of [[ht + 2, 1], [ht + 2, w - 2], [ht + hf - 2, 1], [ht + hf - 2, w - 2], [1, 1], [1, w - 2]] as const) {
+      put(g, x, y, "steel8", x < w / 2 ? 5 : 3);
+    }
+  }
+  return g;
+}
+export function crateBase(tile: Tile): Made {
+  const g = crateGrid(tile), k = (tile / 32) * CRATE_SCALE, w = g.w / k / 2;
+  return { sprite: gridSprite(g), k, shadow: [["e", 1.6, -0.3, w + 1.6, 2.4], ["p", [[w - 0.4, 0.4], [w + 2.6, -0.2], [w + 2.6, -5.0], [w - 0.4, -6.4]]]] };
+}
+export const BASES: Readonly<Record<string, (tile: Tile) => Made>> = { crate: crateBase };
+export function bakeBase(name: string, tile: Tile): Made {
+  const make = BASES[name];
+  return make === undefined ? die(`art: no base "${name}"`) : make(tile);
+}
diff --git a/src/art/blocks.ts b/src/art/blocks.ts
new file mode 100644
index 0000000..27599df
--- /dev/null
+++ b/src/art/blocks.ts
@@ -0,0 +1,63 @@
+import { die } from "./palette.ts";
+export const clamp = (v: number, lo: number, hi: number): number => Math.min(Math.max(v, lo), hi);
+export function roundEven(v: number): number {
+  const f = Math.floor(v), frac = v - f;
+  if (frac < 0.5) return f;
+  if (frac > 0.5) return f + 1;
+  return f % 2 === 0 ? f : f + 1;
+}
+export function at<T>(list: readonly T[], i: number): T {
+  const v = list[i];
+  return v === undefined ? die(`art: index ${i} outside list of ${list.length}`) : v;
+}
+export function hash2(i: number, j: number, s: number): number {
+  const h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041)) >>> 0;
+  const m = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
+  return ((m ^ (m >>> 16)) >>> 0) / 4294967296;
+}
+export function vnoise(x: number, y: number, sc: number, s: number): number {
+  const u = x / sc, v = y / sc, i = Math.floor(u), j = Math.floor(v), fx = u - i, fy = v - j;
+  const a = hash2(i, j, s), b = hash2(i + 1, j, s), c = hash2(i, j + 1, s), d = hash2(i + 1, j + 1, s);
+  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
+  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
+}
+export function fbm(x: number, y: number, sc: number, s: number, oct = 4): number {
+  let t = 0, amp = 1, tot = 0;
+  for (let o = 0; o < oct; o++) {
+    t += amp * vnoise(x, y, sc / 2 ** o, s + o * 31);
+    tot += amp;
+    amp *= 0.5;
+  }
+  return t / tot;
+}
+const NORM = Math.sqrt(0.55 * 0.55 + 0.62 * 0.62 + 0.56 * 0.56);
+export const LIGHT = [-0.55 / NORM, -0.62 / NORM, 0.56 / NORM] as const;
+export function sphere(nx: number, ny: number): number {
+  const z = Math.sqrt(clamp(1 - nx * nx - ny * ny, 0, 1));
+  return 0.5 + 0.5 * (nx * LIGHT[0] + ny * LIGHT[1] + z * LIGHT[2]);
+}
+export const band = (t: number, n: number): number => roundEven(clamp(t, 0, 1) * (n - 1));
+export const sstep = (a: number, b: number, x: number): number => {
+  const t = clamp((x - a) / (b - a), 0, 1);
+  return t * t * (3 - 2 * t);
+};
+export function lightShift(px: number, py: number, rx: number, ry: number): number {
+  const nx = clamp(px / rx, -1, 1), ny = clamp(py / ry, -1, 1);
+  const g = sphere(nx, ny * 0.9) - 0.12 * sstep(0.1, 0.9, px / rx);
+  return clamp(roundEven(-0.3 + g * 4.4 - 1.6 * sstep(0.15, 1.0, py / ry)), 0, 4);
+}
+export type NoiseJitter = { readonly seed: number; readonly scale: number; readonly amp: number; readonly oct?: number };
+export type ShadeSpec =
+  | { readonly kind: "flat"; readonly value: number; readonly jitter?: NoiseJitter }
+  | { readonly kind: "sphere"; readonly scaleY?: number; readonly jitter?: NoiseJitter }
+  | { readonly kind: "lightShift"; readonly rx: number; readonly ry: number; readonly cx?: number; readonly cy?: number };
+function jitterOf(j: NoiseJitter | undefined, x: number, y: number): number {
+  if (j === undefined) return 0;
+  const n = j.oct === undefined ? vnoise(x, y, j.scale, j.seed) : fbm(x, y, j.scale, j.seed, j.oct);
+  return (n - 0.5) * 2 * j.amp;
+}
+export function evalShade(spec: ShadeSpec, x: number, y: number, nx: number, ny: number): number {
+  if (spec.kind === "flat") return spec.value + jitterOf(spec.jitter, x, y);
+  if (spec.kind === "sphere") return sphere(nx, ny * (spec.scaleY === undefined ? 1 : spec.scaleY)) + jitterOf(spec.jitter, x, y);
+  return lightShift(x - (spec.cx === undefined ? 0 : spec.cx), y - (spec.cy === undefined ? 0 : spec.cy), spec.rx, spec.ry) / 4;
+}
diff --git a/src/art/index.ts b/src/art/index.ts
new file mode 100644
index 0000000..389674e
--- /dev/null
+++ b/src/art/index.ts
@@ -0,0 +1,4 @@
+export { at, band, clamp, evalShade, fbm, hash2, LIGHT, lightShift, roundEven, sphere, sstep, vnoise, type NoiseJitter, type ShadeSpec } from "./blocks.ts";
+export { outlineRgb, PALETTE, ramp, rgb, stepOf, type Palette, type Rgb } from "./palette.ts";
+export { canvasSprite, colourise, ellipse, gridSprite, newCanvas, newGrid, outlineOf, place, put, rect, stamp, stampAt, type Canvas, type Grid, type Legend, type Made, type Shade, type Shadow, type Sprite, type Tile } from "./sprite.ts";
+export { bakeBase, BASES, crateBase, crateGrid } from "./bases.ts";
diff --git a/src/art/palette.json b/src/art/palette.json
new file mode 100644
index 0000000..de27468
--- /dev/null
+++ b/src/art/palette.json
@@ -0,0 +1 @@
+{"style":"B r6b (CEO 2026-11-27 20:14 and 20:16 London; docs/maker/art-style.md)","outline":{"colour":"#2a1630","rampWeight":0.45,"colourWeight":0.55},"outlineBy":{"leaf":"#1a1628"},"rim":0.16,"bias":{"steel":-0.16,"stone":-0.1},"ramps":{"grass":["#1f2c2c","#283e2a","#365226","#486624","#5e7a26","#7a8a2c","#9c9a34","#c4aa4a"],"leaf":["#0e1824","#12282c","#173a2e","#204e26","#30621f","#477822","#64902a","#8ea832","#c8c04a"],"bark":["#2a1828","#4a2a2a","#6a3e2c","#8a5634","#a8703e"],"dirt":["#4a3018","#6e4b28","#906338","#ad7d48","#c2925a","#d6ad78"],"bank":["#20160e","#3a2716","#5a3d22","#7a5532","#94704a"],"water":["#0c2234","#0f3048","#14405c","#18506e","#226482","#3a7e9a","#76b0c4"],"roof_red":["#3e180f","#5e2416","#83321c","#a44426","#c05632","#d97044","#ec9660"],"roof_slate":["#1c1f2a","#2a2e3c","#3a3e4e","#4c5062","#5f6477","#767c90","#9aa0b2"],"roof_wood":["#2c1a0e","#432a17","#5c3b22","#764e2e","#8f633c","#a97b4f","#c49a6a"],"wall":["#4a3a28","#7c6648","#a89070","#cdb894","#e4d3ae","#f2e6c6"],"timber":["#1e130a","#352214","#4e331e","#6a4a2c","#86633c"],"glass":["#141a24","#1f2a3a","#2e4258","#5a7a96","#a4c2d8"],"door":["#261609","#3e2512","#5a381c","#764d29","#8e6336"],"stone":["#26262a","#3c3c42","#56565c","#717176","#8e8e92","#adadb0"],"crate":["#2e1c0e","#4e3219","#6e4924","#8e6232","#ab7c44","#c69a60"],"barrel":["#2a180c","#46291a","#664024","#86582f","#a5713e","#bf8e58"],"fence":["#24160c","#3e2716","#5c3c21","#7a532f","#97693c","#b4844e"],"iron":["#16141f","#262638","#3a3c52","#56596e"],"glow":["#c88a2a","#f2c45a","#fff2b0"],"steel":["#1c1a2e","#2e3048","#454b68","#5f6886","#8089a2","#a8b0c0","#dcd8d0"],"leather":["#2c1a0e","#4a2e18","#6c4626","#8a5e34"],"plume":["#5a1420","#962030","#cc3a34","#f06a44"],"team_blue":["#0e1e4e","#18327a","#2448a6","#3a66c8","#5e8ae0"],"team_red":["#4a0c10","#7a1418","#a82422","#d03a2e","#ec6248"],"gold":["#7a5410","#b8861e","#e6b832","#fae070"],"shirt_green":["#14301a","#1e4a24","#2c6630","#3e8240","#5aa052"],"shirt_red":["#3a140c","#5e2214","#86341e","#a8482a","#c4663c"],"pants":["#1e140c","#33231a","#4a3626","#614a36"],"skin":["#5a3220","#8a5236","#b8784e","#dca070","#f2c294"],"hair":["#1a0e08","#3a2212","#5a3820","#7a522e"],"straw":["#6a4e1e","#9a7632","#c6a04c","#e2c26e","#f4e0a0"],"fl_pink":["#e86a9a"],"fl_purple":["#9a6ad8"],"fl_white":["#f2eef0"],"petal_pink":["#b0406a","#e86a9a","#f6b0c8"],"petal_purple":["#6a46a8","#9a6ad8","#c8aef2"],"steel8":["#18161f","#2c2c3a","#454857","#646876","#878b97","#acb0b9","#d7d9dd","#fbf8f0"],"chimney":["#26232a","#3d393f","#585459","#737073","#8f8b8c","#aca7a4","#cdc7be","#e6e0d3"]}}
diff --git a/src/art/palette.ts b/src/art/palette.ts
new file mode 100644
index 0000000..44f2a29
--- /dev/null
+++ b/src/art/palette.ts
@@ -0,0 +1,34 @@
+import rawPalette from "./palette.json" with { type: "json" };
+export type Rgb = readonly [number, number, number];
+export type Palette = {
+  readonly style: string;
+  readonly outline: { readonly colour: string; readonly rampWeight: number; readonly colourWeight: number };
+  readonly outlineBy: Readonly<Record<string, string>>;
+  readonly rim: number;
+  readonly bias: Readonly<Record<string, number>>;
+  readonly ramps: Readonly<Record<string, readonly string[]>>;
+};
+export const die = (msg: string): never => {
+  throw new Error(msg);
+};
+export function rgb(hex: string): Rgb {
+  if (!/^#[0-9a-f]{6}$/i.test(hex)) return die(`art: colour "${hex}" is not #rrggbb`);
+  const n = Number.parseInt(hex.slice(1), 16);
+  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
+}
+export const PALETTE: Palette = rawPalette;
+export function ramp(name: string): readonly Rgb[] {
+  const hexes = PALETTE.ramps[name];
+  return hexes === undefined ? die(`art: no ramp "${name}"`) : hexes.map(rgb);
+}
+export function stepOf(name: string, step: number): Rgb {
+  const got = ramp(name)[step];
+  return got === undefined ? die(`art: ramp "${name}" has no step ${step}`) : got;
+}
+export function outlineRgb(name: string): Rgb {
+  const listed = PALETTE.outlineBy[name];
+  if (listed !== undefined) return rgb(listed);
+  const dark = stepOf(name, 0), mix = rgb(PALETTE.outline.colour);
+  const ch = (i: 0 | 1 | 2): number => Math.trunc(dark[i] * PALETTE.outline.rampWeight + mix[i] * PALETTE.outline.colourWeight);
+  return [ch(0), ch(1), ch(2)];
+}
diff --git a/src/art/sprite.ts b/src/art/sprite.ts
new file mode 100644
index 0000000..8f268bf
--- /dev/null
+++ b/src/art/sprite.ts
@@ -0,0 +1,124 @@
+import { at, band, clamp, evalShade, roundEven, type ShadeSpec } from "./blocks.ts";
+import { die, outlineRgb, PALETTE, ramp, stepOf, type Rgb } from "./palette.ts";
+export type Tile = 32 | 48;
+export type Grid = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[] };
+export type Sprite = { readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly sh: readonly number[]; readonly nolin: readonly boolean[] };
+export type Shadow = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
+export type Made = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[] };
+export type Canvas = { readonly w: number; readonly h: number; readonly k: number; readonly ax: number; readonly ay: number; readonly mat: (string | null)[]; readonly step: number[]; readonly sh: number[]; readonly nolin: boolean[] };
+export type Shade = number | ShadeSpec | ((x: number, y: number, nx: number, ny: number) => number);
+export type Legend = Readonly<Record<string, readonly [string, number]>>;
+const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
+const NO_BIAS = 0;
+const arr = <T>(n: number, v: T): T[] => Array.from({ length: n }, () => v);
+export function newGrid(w: number, h: number, mat: string | null): Grid {
+  return { w, h, mat: arr(w * h, mat), step: arr(w * h, 0) };
+}
+export function put(grid: Grid, x: number, y: number, mat: string | null, step: number): void {
+  const i = y * grid.w + x;
+  grid.mat[i] = mat;
+  grid.step[i] = step;
+}
+export function gridSprite(grid: Grid): Sprite {
+  const w = grid.w + 2, h = grid.h + 2, n = w * h;
+  const mat = arr<string | null>(n, null), step = arr(n, 0), sh = arr(n, 0), nolin = arr(n, false);
+  for (let y = 0; y < grid.h; y++) {
+    for (let x = 0; x < grid.w; x++) {
+      const m = at(grid.mat, y * grid.w + x);
+      if (m === null) continue;
+      const i = (y + 1) * w + x + 1;
+      mat[i] = m;
+      step[i] = clamp(at(grid.step, y * grid.w + x), 0, ramp(m).length - 1);
+    }
+  }
+  return { w, h, foot: [Math.floor(w / 2 + 0.5), h - 1], mat, step, sh, nolin };
+}
+export function outlineOf(s: Sprite): (string | null)[] {
+  const out = arr<string | null>(s.mat.length, null);
+  for (let y = 0; y < s.h; y++) {
+    for (let x = 0; x < s.w; x++) {
+      const i = y * s.w + x;
+      if (at(s.mat, i) !== null) continue;
+      for (const [dx, dy] of DIRS) {
+        const nx = x + dx, ny = y + dy;
+        if (nx < 0 || ny < 0 || nx >= s.w || ny >= s.h) continue;
+        const ni = ny * s.w + nx, nb = at(s.mat, ni);
+        if (nb === null || at(s.nolin, ni)) continue;
+        out[i] = nb;
+        break;
+      }
+    }
+  }
+  return out;
+}
+function pixelRgb(s: Sprite, i: number, m: string | null, name: string): Rgb {
+  if (m === null) return outlineRgb(name);
+  const step = at(s.step, i);
+  if (step >= 0) return stepOf(m, step);
+  const rim = !at(s.nolin, i) && (!(i >= s.w && at(s.mat, i - s.w) !== null) || !(i % s.w > 0 && at(s.mat, i - 1) !== null));
+  const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? NO_BIAS)) + (rim ? PALETTE.rim : 0);
+  return stepOf(m, band(t, ramp(m).length));
+}
+export function colourise(s: Sprite): Uint8Array {
+  const rgba = new Uint8Array(s.w * s.h * 4), edge = outlineOf(s);
+  for (let i = 0; i < s.mat.length; i++) {
+    const m = at(s.mat, i), name = m === null ? at(edge, i) : m;
+    if (name === null) continue;
+    const c = pixelRgb(s, i, m, name);
+    rgba.set([c[0], c[1], c[2], 255], i * 4);
+  }
+  return rgba;
+}
+export function newCanvas(w: number, h: number, ax: number, ay: number, k: number): Canvas {
+  const cw = roundEven(w * k), ch = roundEven(h * k), n = cw * ch;
+  return { w: cw, h: ch, k, ax, ay, mat: arr<string | null>(n, null), step: arr(n, -1), sh: arr(n, 0), nolin: arr(n, false) };
+}
+function fill(c: Canvas, i: number, mat: string, f: Shade, nol: boolean, x: number, y: number, nx: number, ny: number): void {
+  const raw = typeof f === "function" ? f(x, y, nx, ny) : typeof f === "number" ? f : evalShade(f, x, y, nx, ny);
+  c.mat[i] = mat;
+  c.step[i] = -1;
+  c.sh[i] = clamp(Math.fround(raw), 0, 1);
+  c.nolin[i] = nol;
+}
+export function ellipse(c: Canvas, cx: number, cy: number, rx: number, ry: number, mat: string, f: Shade, nol = false): void {
+  for (let i = 0; i < c.mat.length; i++) {
+    const x = (i % c.w + 0.5) / c.k, y = (Math.floor(i / c.w) + 0.5) / c.k, nx = (x - cx) / rx, ny = (y - cy) / ry;
+    if (nx * nx + ny * ny > 1) continue;
+    fill(c, i, mat, f, nol, x, y, nx, ny);
+  }
+}
+export function rect(c: Canvas, x0: number, y0: number, x1: number, y1: number, mat: string, f: Shade, nol = false): void {
+  for (let i = 0; i < c.mat.length; i++) {
+    const x = (i % c.w + 0.5) / c.k, y = (Math.floor(i / c.w) + 0.5) / c.k;
+    if (x < x0 || x >= x1 || y < y0 || y >= y1) continue;
+    fill(c, i, mat, f, nol, x, y, (x - x0) / Math.max(x1 - x0, 1e-6), (y - y0) / Math.max(y1 - y0, 1e-6));
+  }
+}
+export function canvasSprite(c: Canvas): Sprite {
+  return { w: c.w, h: c.h, foot: [Math.floor(c.ax * c.k + 0.5), Math.floor(c.ay * c.k + 0.5)], mat: c.mat, step: c.step, sh: c.sh, nolin: c.nolin };
+}
+export function place(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string | null, legend: Legend | null, flip = false, shift = 0, keep: string | null = null): void {
+  for (let j = 0; j < grid.length; j++) {
+    const row = flip ? [...at(grid, j)].reverse() : [...at(grid, j)], y = y0 + j;
+    if (y < 0 || y >= c.h) continue;
+    for (let i = 0; i < row.length; i++) {
+      const ch = at(row, i), x = x0 + i;
+      if (ch === "." || x < 0 || x >= c.w) continue;
+      const digit = ch >= "0" && ch <= "9", hit = digit ? null : legend === null ? undefined : legend[ch];
+      if ((digit && mat === null) || (!digit && hit === undefined)) return die(`art: bad stamp pixel "${ch}"`);
+      const name = digit ? (mat as string) : (hit as readonly [string, number])[0], top = ramp(name).length - 1;
+      const st = clamp((digit ? Number(ch) : (hit as readonly [string, number])[1]) + shift, 0, top), p = y * c.w + x;
+      if (keep !== null && at(c.mat, p) !== keep) continue;
+      c.mat[p] = name;
+      c.sh[p] = Math.fround(st / Math.max(top, 1));
+      c.step[p] = st;
+      c.nolin[p] = false;
+    }
+  }
+}
+export function stamp(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string, flip = false, shift = 0): void {
+  place(c, x0, y0, grid, mat, null, flip, shift, null);
+}
+export function stampAt(c: Canvas, bx: number, by: number, grid: readonly string[], mat: string, flip = false, shift = 0): void {
+  stamp(c, roundEven(bx * c.k - at(grid, 0).length / 2), roundEven(by * c.k - grid.length / 2), grid, mat, flip, shift);
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 700bb68..1a7d37e 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1391
+1397
diff --git a/tests/art/re1a-bake-core.test.ts b/tests/art/re1a-bake-core.test.ts
new file mode 100644
index 0000000..0455112
--- /dev/null
+++ b/tests/art/re1a-bake-core.test.ts
@@ -0,0 +1,86 @@
+import assert from "node:assert/strict";
+import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
+import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
+import { test } from "node:test";
+import { bakeBase, canvasSprite, colourise, crateBase, crateGrid, ellipse, evalShade, fbm, gridSprite, lightShift, newCanvas, newGrid, outlineOf, outlineRgb, PALETTE, place, put, ramp, rect, rgb, sphere, stamp, stampAt, stepOf, vnoise } from "../../src/art/index.ts";
+import { fbm as bakeFbm, vnoise as bakeVnoise } from "../../tools/art-bake/blocks.ts";
+const CRATE_32_SHA = "99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88";
+const CRATE_48_SHA = "97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984";
+test("RE1a palette: matches palette.json data, exposes ramps, stepOf and outlineBy", () => {
+  assert.deepEqual(PALETTE, JSON.parse(readFileSync("tools/art-bake/palette.json", "utf8")));
+  assert.equal(Object.keys(PALETTE.ramps).length, 38);
+  assert.deepEqual([stepOf("crate", 0), outlineRgb("leaf"), outlineRgb("crate")], [rgb("#2e1c0e"), rgb("#1a1628"), [43, 24, 32]]);
+  assert.throws(() => ramp("missing"), /no ramp "missing"/);
+  assert.throws(() => stepOf("crate", 99), /no step 99/);
+});
+test("RE1a noise: vnoise and fbm are deterministic, seed-sensitive, and match tools/art-bake/blocks.ts", () => {
+  assert.equal(vnoise(3.5, 7.25, 4, 11), vnoise(3.5, 7.25, 4, 11));
+  assert.notEqual(vnoise(3.5, 7.25, 4, 11), vnoise(3.5, 7.25, 4, 12));
+  assert.equal(vnoise(3.5, 7.25, 4, 11), bakeVnoise(3.5, 7.25, 4, 11));
+  assert.equal(fbm(5.2, 2.8, 6, 42, 4), fbm(5.2, 2.8, 6, 42, 4));
+  assert.notEqual(fbm(5.2, 2.8, 6, 42, 4), fbm(5.2, 2.8, 6, 99, 4));
+  assert.equal(fbm(5.2, 2.8, 6, 42, 4), bakeFbm(5.2, 2.8, 6, 42, 4));
+});
+test("RE1a sprite ops: put, rect, ellipse, stamp/stampAt, place with legend + keep mask, outline -> RGBA", () => {
+  const g = newGrid(3, 1, null);
+  put(g, 0, 0, "leaf", 4);
+  put(g, 2, 0, "crate", 2);
+  const gs = gridSprite(g), rgba = colourise(gs);
+  const px = (x: number, y: number): number[] => [...rgba.subarray((y * gs.w + x) * 4, (y * gs.w + x) * 4 + 4)];
+  assert.deepEqual([gs.w, gs.h, gs.foot, outlineOf(gs)[gs.w]], [5, 3, [3, 2], "leaf"]);
+  assert.deepEqual([px(0, 1), px(4, 1)], [[...rgb("#1a1628"), 255], [43, 24, 32, 255]]);
+  const c = newCanvas(8, 8, 4, 8, 1);
+  rect(c, 1, 1, 6, 6, "crate", { kind: "flat", value: 0.5 });
+  ellipse(c, 4, 4, 2, 2, "stone", { kind: "sphere" });
+  stamp(c, 1, 1, ["2"], "crate", false, 0);
+  stampAt(c, 4, 4, ["3"], "stone", false, 0);
+  place(c, 0, 1, ["MM"], null, { M: ["leaf", 5] }, false, 0, "crate");
+  const cs = canvasSprite(c);
+  assert.deepEqual([cs.mat[cs.w], cs.mat[cs.w + 1], cs.step[cs.w + 1]], [null, "leaf", 5]);
+});
+test("RE1a blocks shading: declarative flat, sphere, lightShift and deterministic noise jitter", () => {
+  assert.equal(evalShade({ kind: "flat", value: 0.4 }, 2, 3, 0, 0), 0.4);
+  assert.equal(evalShade({ kind: "sphere" }, 0, 0, -0.5, -0.5), sphere(-0.5, -0.5));
+  assert.equal(evalShade({ kind: "lightShift", rx: 4, ry: 4 }, 2, 1, 0, 0), lightShift(2, 1, 4, 4) / 4);
+  const j1 = evalShade({ kind: "flat", value: 0.5, jitter: { seed: 7, scale: 3, amp: 0.2 } }, 1.5, 2.5, 0, 0);
+  assert.equal(j1, evalShade({ kind: "flat", value: 0.5, jitter: { seed: 7, scale: 3, amp: 0.2 } }, 1.5, 2.5, 0, 0));
+  assert.notEqual(j1, evalShade({ kind: "flat", value: 0.5, jitter: { seed: 8, scale: 3, amp: 0.2 } }, 1.5, 2.5, 0, 0));
+});
+test("RE1a crate base: 17x25 grid, 19x27 outlined RGBA at 32 px (and 48 px), foot, k, shadow, determinism", () => {
+  const g32 = crateGrid(32), a = bakeBase("crate", 32), w = 17 / 1.3 / 2;
+  assert.deepEqual([g32.w, g32.h, a.sprite.w, a.sprite.h, a.sprite.foot, a.k], [17, 25, 19, 27, [10, 26], 1.3]);
+  assert.deepEqual(a.shadow, [["e", 1.6, -0.3, w + 1.6, 2.4], ["p", [[w - 0.4, 0.4], [w + 2.6, -0.2], [w + 2.6, -5.0], [w - 0.4, -6.4]]]]);
+  const rgba32 = colourise(a.sprite);
+  assert.deepEqual(rgba32, colourise(crateBase(32).sprite));
+  assert.equal(createHash("sha256").update(rgba32).digest("hex"), CRATE_32_SHA);
+  const m48 = crateBase(48);
+  assert.deepEqual([m48.sprite.w, m48.sprite.h, m48.sprite.foot], [27, 40, [14, 39]]);
+  assert.equal(createHash("sha256").update(colourise(m48.sprite)).digest("hex"), CRATE_48_SHA);
+});
+test("RE1a dep-check: blocks core->art, sim->art, art->node:fs, art->sharp, and art->editor", () => {
+  const cases = [
+    ["src/core/x.ts", 'import { PALETTE } from "../art/index.ts";\nexport const p = PALETTE;\n', /core-imports-only-types|only-runtime-editor-import-art/],
+    ["src/sim/x.ts", 'import { PALETTE } from "../art/index.ts";\nexport const p = PALETTE;\n', /only-runtime-editor-import-art/],
+    ["src/art/x.ts", 'import { readFileSync } from "node:fs";\nexport const f = readFileSync;\n', /art-no-node-or-io/],
+    ["src/art/z.ts", 'import sharp from "sharp";\nexport const f = sharp;\n', /art-no-node-or-io/],
+    ["src/art/y.ts", 'import { e } from "../editor/e.ts";\nexport const f = e;\n', /art-imports-only-types/],
+  ] as const;
+  for (const [rel, code, want] of cases) {
+    const root = mkdtempSync(join(tmpdir(), "re1a-deps-"));
+    try {
+      for (const d of ["src/art", "src/core", "src/sim", "src/editor"]) mkdirSync(join(root, d), { recursive: true });
+      writeFileSync(join(root, "src/art/index.ts"), "export const PALETTE = 1;\n");
+      writeFileSync(join(root, "src/editor/e.ts"), "export const e = 1;\n");
+      writeFileSync(join(root, rel), code);
+      writeFileSync(join(root, "tsconfig.json"), "{}\n");
+      const r = spawnSync(join(process.cwd(), "node_modules/.bin/depcruise"), ["src", "--config", join(process.cwd(), ".dependency-cruiser.cjs")], { cwd: root, encoding: "utf8" });
+      assert.ok((r.status ?? 0) > 0, rel);
+      assert.match(r.stdout, want, rel);
+    } finally {
+      rmSync(root, { recursive: true, force: true });
+    }
+  }
+});
```
