# step-art1b1: the shade core of the art bake

The rebuild record for ART1b1 (step-art1b1-shade-core). Part 1 of 2 of the maker overhaul plan's ART1b (`docs/maker/ux/maker-overhaul-plan.md` L76, order L87, recipe port L152–L156, as on `d8527913`, sha256 `45ec3bbec5c97553b4e271acfd426c741e4f5e210e277eee1cc11b71df2430ef`, unchanged since `8420f4f8`). Under `docs/maker/art-style.md` r3 and the ART1a guide's rulings.

This step adds the law-12 palette contract (strict Rec.709 luma, 38 ramps), the shared blocks (`hash2`, `vnoise`, `fbm`, `sphere`, `band`, half-to-even rounding), the shade / bias / rim / outline pass, and the rock and lantern recipes, pixel-exact with the B r6b Python at 32 and 48 px. No app, maker, play, format or `map.tile` change. The r6 barrel and contact-shadow shapes stay with ART1b2.

Guide: `docs/maker/steps/step-art1b1-shade-core.md` r1 (sha256 `7de4499115cfbd644003deae371eb173a492f9eccb038e15a6dec7bb9dc7a0c2`, 224 lines, blob `c3906ba821a8dd82cd10617676a4bc9f31f73893`). The guide was trialled on `8420f4f8`; the go-line base is the kit push `5a371ec7`.

Kit: `handoff/steps/tests/step-art1b1-shade-core/` (`SHA256SUMS` sha256 `69147c9b2f2367005146245c38111ae1bd9bf7cba355d26d2e3bc3bf86a8a52f`, 11 lines, blob `18352c4c79d5b195d67f5f50453a76e7ef5f201b`). The kit was not edited and stays frozen.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `5a371ec7a458d3b695a5bd032f83aa073054865e` (28 Nov 05:51:58, tree `89be4c1f317b22c61090137cc36b0166bd4ad5d2`). The ART1b1 go-line and kit-push base: both ART1b guides, both kit folders, QA's kit reviews (QA OK TO SEND) and the DSK palette addendum, docs and handoff only on `8420f4f8071d207a7d3ff280d147ed2d76b57fc7` |
| Guide | `docs/maker/steps/step-art1b1-shade-core.md` r1, sha256 `7de44991…`, 224 lines, already on the base |
| Kit | `handoff/steps/tests/step-art1b1-shade-core/`, `SHA256SUMS` sha256 `69147c9b…`, already on the base. `plants-art1b1.py` sha256 `f5401d154df7c6481ed6cf4de77493937088eeb028b720b16e2568c38144cdd3`, 57 lines, 38 plants |
| Branch r1 | `step/step-art1b1-shade-core-r1-chatA` from `5a371ec7`. Code head `e35dbabb405ce82541617fc93dc804093c7587ce` (10:52:37, tree `81beb09a2f126fae543d6713385f16e20988df8c`), tip `eed4a89bc715f850382773ae28240284968ad32a` (10:53:35, tree `f2156ad73f3e6da0b1ce3b5bc911c3780104d240`, hand-back only). Counted **357** lines (over the trial's 352, under the 368 limit). PR **#119**. ChatA rewrote six product files vs the EA trial tree `50f10b5662b19a9e3ce835751a33856e31e9d4dd`. QA accepted the rewrite under guide L192 ("any equivalent loop is fine if the pins and plants hold") and MUST-FIXed three law-12 `??` fallbacks. Review: `docs/qa/step-art1b1-build.md`, sha256 `bb1f93fd8f2dfbdba735a7205eb0144628d1a6f82fff6fbcd5a76b1a9a1cb6fb`, 22 lines, blob `31bb11daba53ffd14ff20d5280b7b7470f0c19ab`, pushed as `ddc6549e` |
| Branch r2 | `step/step-art1b1-shade-core-r2-chatA` from `ddc6549e` (product-identical to `5a371ec7`). Code head `6f40227207aa4e52aafa25c6d196687a22c5cf0f` (14:41:37, tree `8e052e54e363456957eeaf784722fb0b140c07de`), tip `f070f3d00f6b9c010fd231fc037860ce8c430a07` (14:43:30, tree `32b9a9ae20c7f01978045004f6461baf2982f829`, hand-back only). Counted **356** lines (palette.ts dropped the `?? []` line). The three must-fixes landed; nothing else in product files changed vs r1 except `palette.ts` and `sprite.ts`. PR **#120**. Review: `docs/qa/step-art1b1-build-r2.md`, sha256 `e9703912fbdbc120a9d21f56c2c0f2d3f6325837f8a57df6e99b5f6c33aba7d5`, 9 lines, blob `086109392e7753cfc154f702154b7aa5829ee0ff` |
| Merge first parent | `ddc6549ec883fb6787d7080331ccebe7c10c7067` (11:38:16, tree `6f4bb9db96056e3a00f339f1761d2e13c0fe8c9a`). QA's r1 review, docs only on `5a371ec7`. Product (`tests/`, `tools/`, `src/`) is identical to the go-line base |
| Merge | PR #120, merge commit `241db8758c0a3476b28a2911b334d6873c474a3a`, 28 Nov 15:07:23. Tree `8d3bc3a4db73b2114aa8391d6b9f627a21bb45da` (the tree CoS and QA expected). First parent `ddc6549e`, second parent `f070f3d0`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #120: Step ART1b1 r2: shade core (three law-12 must-fixes)`. `merge-pr.sh --expect-tree 8d3bc3a4`: npm test on the merge **1209 pass / 0 fail** |
| PR #119 | Auto-marked MERGED by GitHub at 15:07:40 when #120 landed, because r1 tip `eed4a89b` is an ancestor of the merge. There is no separate #119 merge commit. CoS posted a supersession comment (https://github.com/G-TileEngine/tileengine/pull/119#issuecomment-7241225879). Both step branches remain on origin (r1 at `eed4a89b`, r2 at `f070f3d0`); neither was deleted |
| After the merge | `d8527913adbf789ebc154f14d5b59a4a22d2efe1` (15:08:36, tree `789b8977d101541ddbe0a2497eaf90cdab630c12`) adds only `docs/qa/step-art1b1-build-r2.md`. Product trees of `tests/`, `tools/` and `src/` are identical to `241db875` |
| Postmerge | QA postmerge PASS on `241db875` at floor 1209; tree matched `8d3bc3a4`, parent 2 is `f070f3d0`, noreply author and committer, pins 5/5 unchanged, green 1209/0, smoke 0 failed; the one warning was main moving by `d8527913` (docs only) |
| Tests | 1204 + N=5 (the shipped test `tests/tools/art1b1-shade-core.test.ts`, 5 tests, sha256 `0458c848bbf4177567819663f22107ea3b92788ebb5ff83673fbc2d667ad0a5f`, 93 lines, verbatim from the kit) = **1209 pass / 0 fail**. The floor after this merge is **1209**. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L156 twice, TS7053). `plants-art1b1.py`: 38/38 |

## (b) Files

From `git diff --name-status 5a371ec7..241db875 -- . ':!handback/**' ':!docs/**'`, which is the same product set as against the merge's first parent `ddc6549e`. Line counts are `git diff --numstat` against first parent `ddc6549e` (and against the go-line base `5a371ec7`; both give 337 / 19). Caps are the guide's Files table (L69–L93). The trial was 352 (+333/−19); the landed rewrite is 356 (r1 was 357; r2 dropped one line). The limit is 368.

| File | Status | ins / del | cap | Counted? |
|---|---|---|---|---|
| `tools/art-bake/palette.json` | M | 2 / 0 | 2 | yes. **2**, on cap (sha256 `da5ff0aeace540b1a6df9c3211ca9f2a15cd2047ebd922e692aceaba067b4f6b`, verbatim) |
| `tools/art-bake/palette.ts` | M | 68 / 1 | 72 | yes. **69**, under cap |
| `tools/art-bake/blocks.ts` | A | 57 / 0 | 58 | yes. **57**, under cap |
| `tools/art-bake/sprite.ts` | M | 77 / 11 | 88 | yes. **88**, on cap |
| `tools/art-bake/recipes/rock.ts` | A | 17 / 0 | 20 | yes. **17**, under cap |
| `tools/art-bake/recipes/lantern.ts` | A | 14 / 0 | 16 | yes. **14**, under cap |
| `tools/art-bake/bake.ts` | M | 5 / 3 | 8 | yes. **8**, on cap |
| `tests/tools/art1a-bake.test.ts` | M | 4 / 4 | 8 | yes. **8**, on cap |
| `tests/tools/art1b1-shade-core.test.ts` | A | 93 / 0 | 96 | yes. **93**, under cap (sha256 `0458c848bbf4177567819663f22107ea3b92788ebb5ff83673fbc2d667ad0a5f`, verbatim) |
| **Total** | 9 files | 337 / 19 | 368 | **356** |

## (c) Key code and git commands

Product at `241db875` versus first parent `ddc6549e` (same versus `5a371ec7`):

```
git diff --stat ddc6549e 241db875 -- . ':!handback/**' ':!docs/**'
git diff ddc6549e 241db875 -- <path>
```

The six rewritten files are ChatA's layout, not the EA trial text. Guide L192 allows that if the pins and plants hold; they did (bake hashes match the shipped pins and the frozen Python; 38/38 plants).

- `tools/art-bake/palette.json` (47 lines, sha256 `da5ff0aeace540b1a6df9c3211ca9f2a15cd2047ebd922e692aceaba067b4f6b`): the kit file, verbatim. 38 ramps (DSK addendum A2).
- `tools/art-bake/palette.ts` (88 lines). `checkPalette` (L40–L70): `for (const [name, hexes] of Object.entries(p.ramps))` with no `?? []` (r2 must-fix). Each ramp's Rec.709 luma, `Math.round(0.2126 * R + 0.7152 * G + 0.0722 * B)` on the sRGB bytes, must be strictly greater than the previous step (UX's message to the EA, 28 Nov 04:52 Europe/London, plus DSK addendum A1). `named` is called for `bias` then `outlineBy` (L68–L69; QA recorded the order and did not must-fix it). `rgb` takes only `#rrggbb` (ART1a's carry, closed here). `PALETTE` is parsed and checked once at load (L73).
- `tools/art-bake/blocks.ts` (new, 57 lines): `hash2`, `vnoise`, `fbm` (`oct = 4`), `sphere`, `band`, `roundEven` (half to even), matching `common.py` to the last bit.
- `tools/art-bake/sprite.ts` (145 lines, **88 / 88**, on cap). Shade plus bias is added in float32; a glow pixel takes no outline and no rim; other pixels get the rim on a top or left edge. r2 must-fixes at L86 `const step = at(s.step, i);` (was `s.step[i] ?? 0`) and L73 `mix[i]` in the outline mix (was `mix[i] ?? 0`). Ruling 7 stands: `PALETTE.bias[m] ?? 0` at L90. The ART1a shims `??` at L30, L35, L46, L51, L98 and L99 stay.
- `tools/art-bake/recipes/rock.ts` (new, 17 lines) and `recipes/lantern.ts` (new, 14 lines): both return a `Sprite` (ART1b2 turns them into `Made`). The rock local is named `shade`.
- `tools/art-bake/bake.ts` (50 lines, **8 / 8**, on cap). Its hunks are at L6–7, L9, L11 and L19. `RECIPES` at L11 is `{ crate: (tile) => gridSprite(crate(tile)), rock, lantern }`. L43 `process.argv[2] ?? fileURLToPath(...)` is unchanged and out of scope.
- `tests/tools/art1a-bake.test.ts` (125 lines, **8 / 8**, on cap): the four ART1a-test edits at L27, L110, L113 and L118 match the guide; only those four lines change. The four remaining `??` at L63, L65, L67 and L68 are out of scope.
- `tests/tools/art1b1-shade-core.test.ts` (new, 93 lines): kit file, verbatim, sha256 `0458c848…`.

`node tools/art-bake/bake.ts /tmp/b 32 48` prints the six pinned lines in the guide's Example (the two crate lines of ART1a, then rock-32 `dbeb8b41…`, rock-48 `fa49fcaa…`, lantern-32 `bb33ae60…`, lantern-48 `643c5c02…`). The ART1b1 manifest hash is the sha256 over every sprite's RGBA bytes, in `RECIPES` order and then tile order, nothing else (ART1a's carry, closed here).

Hand-backs at the merge: `handback/step-art1b1-shade-core/r1/HANDBACK.md` (86 lines, sha256 `b3b515e15393170931aa89736e7964556e4e814d6f5d7452336ce2a09e1c3f5f`, blob `82f4a7ad4a374c828572b5609ce5f4b57222719d`) and `…/r2/HANDBACK.md` (85 lines, sha256 `8b69944fe096022b27695f23054d481ca015b2b05e95b719d868bce9969c7f92`, blob `89a7543a2c6a14acc31764bab1b4f0752fdd1571`).

## (d) What went wrong, in order, and the fix

1. **r1 rewrite, accepted.** ChatA did not follow the trial text. QA accepted the rewrite under guide L192, because the pins and the 38 plants held. No product change was required for layout.
2. **r1 MUST-FIX, three law-12 `??` fallbacks.** QA's r1 review (`docs/qa/step-art1b1-build.md`, sha256 `bb1f93fd…`, 22 lines) required: drop `s.step[i] ?? 0` and `mix[i] ?? 0` in `sprite.ts`, and in `palette.ts` walk `Object.entries(p.ramps)` so no `?? []` is needed (r1 had `Object.keys` plus `p.ramps[name] ?? []`). Guide L51 (law 12) already said a missing step has no black fallback; `at()` is the allowed helper. r2 landed all three. Counted lines went from 357 to 356.
3. **PR #119 auto-marked merged.** When PR #120 merged, GitHub marked #119 MERGED because `eed4a89b` is an ancestor of main. CoS had planned to close it as superseded. A supersession comment was posted. There is no second merge commit. Both branches stay on origin.

Bloom is **CLOSED** per DSK addendum `handoff/dsk-rulings/2026-11-28-art1-palette-addendum.md` (sha256 `e976ce9124810f8550567bea58a2348a0cf161a62c5a760308944186fcdf3259`, 15 lines, blob `aa873069fe04bfcf74352cd445457c1f4d0bdc22`, already on the go-line base). A3: `petal_pink` → `bloom` (3 steps, luma 91, 136, 193). `fl_*` ramps stay bake-only; the grass/dirt/stone/rock/water mapping is unchanged. The guides still say OPEN at art1b1 L50 and L224 and art1b2 L151 and L159. Those lines are stale. The kits and guides stay frozen (this record does not edit them).

## (e) Do it right first time

- Law 12 in this step's new shade path: no `??` fallback that invents a missing step, mix channel or ramp list. Use `at()` (or an equivalent throw). The allowed remainders are listed in (c).
- Guide L192: an equivalent layout is fine if the pins and plants hold. Record that it is a rewrite, not a silent drift from the trial tree.
- A later DSK addendum can close a guide OPEN item. Leave the frozen guide and kit as they were, and record the close in the rebuild file.
- When an r2 PR lands on a branch that contains the r1 tip, GitHub may auto-mark the r1 PR MERGED. Say so in the record; do not invent a merge sha for it.

## (f) Rebuild check

From a worktree at `241db875` (or at `d8527913`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1209 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L156 ×2
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
cd handoff/steps/tests/step-art1b1-shade-core && sha256sum -c SHA256SUMS
node tools/art-bake/bake.ts /tmp/b 32 48
# six pinned lines; hashes match the shipped test and the frozen Python
git diff --numstat ddc6549e 241db875 -- . ':!handback/**' ':!docs/**'
# 337 / 19 = 356, 9 files, each within its cap
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). `palette.json` and the shipped test must also match their sha256.

## QA non-blockers carried forward

- **4 smoke trailing spaces**, still present at the merge: `handoff/steps/tests/s4b-stage-place/smoke.mjs` L27, `s5b-abilities/smoke.mjs` L27, `s5c-add-ability/smoke.mjs` L28, `s6a-win-rules/smoke.mjs` L28. ACCEPTED earlier; strip on the next touch of each file. The guide generator should trim.
- **`tools/maker/game-menu.ts` L30** still has `String(host.effects)` as the Effects meta (UX open point 9). Unchanged; this step touched no maker file.
- **`state.problems` has no reader.**
- Show **'–'**, not 0, if the menu opens on an unparsed project.
- The **`sectionSheet` type** nit.
- **Out of scope `??`:** `tools/art-bake/bake.ts` L43, and `tests/tools/art1a-bake.test.ts` L63, L65, L67 and L68. Not this step's to change.
- **Bloom CLOSED** as in (d), with the guides still saying OPEN. Kit stays frozen.
- **Plan L76** still describes ART1b as one unsplit row; the work ran as ART1b1 then ART1b2. L87 already has ART1b in the order.

**Closed here:** law 12 fallbacks in the new shade path (the three r2 must-fixes); the palette contract and 38-ramp check; the shared blocks; the rock and lantern, pixel-exact at 32 and 48; ART1a's To ART1b carries (the manifest hash definition, `rgb()` `#rrggbb` only, and the two `?? [0, 0, 0]` black fallbacks in `sprite.ts`).

**To ART1b2:** the r6 barrel and the contact-shadow shapes (`step-art1b2-barrel-shadows`), on this step's merge (product at `241db875`; current main `d8527913` is that merge plus the r2 QA doc only).

## Blob check

Each file must have exactly this git blob id at `241db875`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/palette.json` | `e2f2fb73559048deda5657733e33d314b1ad4bcf` | 47 |
| `tools/art-bake/palette.ts` | `fa130dbd37c9de07352fd25926a697c6478b9354` | 88 |
| `tools/art-bake/blocks.ts` | `dae43f4bccc2e88355c6a1590d4fd20f63fcd78c` | 57 |
| `tools/art-bake/sprite.ts` | `a51c4cb01c0a9f9f54997ab4dd4850a538d2e764` | 145 |
| `tools/art-bake/recipes/rock.ts` | `4db86f7e946f232f8cef9751ac9f9e3773853913` | 17 |
| `tools/art-bake/recipes/lantern.ts` | `7ca8d20d48b3368dc9edc4905d1ba54c53131c1b` | 14 |
| `tools/art-bake/bake.ts` | `a8f149ca5436d2f97dee6f54b4a849c20e1cf7ac` | 50 |
| `tests/tools/art1a-bake.test.ts` | `db66563b12d49cc7b7b4839ef298dd58e2b1331f` | 125 |
| `tests/tools/art1b1-shade-core.test.ts` | `7b8bc25d16a7780512b47beed56a5dcc7e53fc5e` | 93 |

## Appendix: full code as merged (step ART1b1, PR #120)

New files are `git show 241db8758c0a3476b28a2911b334d6873c474a3a:<path>` in full. Edited files are `git diff ddc6549ec883fb6787d7080331ccebe7c10c7067 241db8758c0a3476b28a2911b334d6873c474a3a -- <path>`, which is the same product diff as against the go-line base `5a371ec7`.

### `tools/art-bake/palette.json` (edited)

```diff
diff --git a/tools/art-bake/palette.json b/tools/art-bake/palette.json
index 03f3318..e2f2fb7 100644
--- a/tools/art-bake/palette.json
+++ b/tools/art-bake/palette.json
@@ -2,6 +2,8 @@
   "style": "B r6b (CEO 2026-11-27 20:14 and 20:16 London; docs/maker/art-style.md)",
   "outline": { "colour": "#2a1630", "rampWeight": 0.45, "colourWeight": 0.55 },
   "outlineBy": { "leaf": "#1a1628" },
+  "rim": 0.16,
+  "bias": { "steel": -0.16, "stone": -0.1 },
   "ramps": {
     "grass": ["#1f2c2c", "#283e2a", "#365226", "#486624", "#5e7a26", "#7a8a2c", "#9c9a34", "#c4aa4a"],
     "leaf": ["#0e1824", "#12282c", "#173a2e", "#204e26", "#30621f", "#477822", "#64902a", "#8ea832", "#c8c04a"],
```

### `tools/art-bake/palette.ts` (edited)

```diff
diff --git a/tools/art-bake/palette.ts b/tools/art-bake/palette.ts
index fd6a216..fa130db 100644
--- a/tools/art-bake/palette.ts
+++ b/tools/art-bake/palette.ts
@@ -5,17 +5,84 @@ export type Palette = {
   readonly style: string;
   readonly outline: { readonly colour: string; readonly rampWeight: number; readonly colourWeight: number };
   readonly outlineBy: Readonly<Record<string, string>>;
+  readonly rim: number;
+  readonly bias: Readonly<Record<string, number>>;
   readonly ramps: Readonly<Record<string, readonly string[]>>;
 };
-export const PALETTE: Palette = JSON.parse(readFileSync(new URL("./palette.json", import.meta.url), "utf8")) as Palette;
 
 export function rgb(hex: string): Rgb {
+  if (!/^#[0-9a-f]{6}$/i.test(hex)) {
+    throw new Error(`art-bake: colour "${hex}" is not #rrggbb`);
+  }
   const n = Number.parseInt(hex.slice(1), 16);
   return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
 }
 
+export function luma(c: Rgb): number {
+  return Math.round(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);
+}
+
+function ban(hex: string): void {
+  const n = hex.toLowerCase();
+  if (n === "#000000" || n === "#ffffff") {
+    throw new Error(`art-bake: colour "${hex}" is pure black or white`);
+  }
+}
+
+function named(p: Palette, keys: readonly string[], what: string): void {
+  for (const name of keys) {
+    if (p.ramps[name] === undefined) {
+      throw new Error(`art-bake: ${what} names "${name}", which has no ramp in palette.json`);
+    }
+  }
+}
+
+export function checkPalette(p: Palette): Palette {
+  for (const [name, hexes] of Object.entries(p.ramps)) {
+    if (hexes.length < 1 || hexes.length > 9) {
+      throw new Error(`art-bake: ramp "${name}" has ${hexes.length} steps, must be 1 to 9`);
+    }
+    const seen: string[] = [];
+    let prev: number | undefined;
+    for (const hex of hexes) {
+      const c = rgb(hex);
+      ban(hex);
+      const key = hex.toLowerCase();
+      if (seen.includes(key)) {
+        throw new Error(`art-bake: ramp "${name}" repeats colour "${hex}"`);
+      }
+      seen.push(key);
+      const y = luma(c);
+      if (prev !== undefined && y <= prev) {
+        throw new Error(`art-bake: ramp "${name}" is not strictly lighter at "${hex}"`);
+      }
+      prev = y;
+    }
+  }
+  rgb(p.outline.colour);
+  ban(p.outline.colour);
+  for (const hex of Object.values(p.outlineBy)) {
+    rgb(hex);
+    ban(hex);
+  }
+  named(p, Object.keys(p.bias), "bias");
+  named(p, Object.keys(p.outlineBy), "outlineBy");
+  return p;
+}
+
+export const PALETTE: Palette = checkPalette(JSON.parse(readFileSync(new URL("./palette.json", import.meta.url), "utf8")) as Palette);
+
 export function ramp(name: string): readonly Rgb[] {
   const hexes = PALETTE.ramps[name];
   if (hexes === undefined) throw new Error(`art-bake: no ramp "${name}" in palette.json`);
   return hexes.map((hex) => rgb(hex));
 }
+
+export function stepOf(name: string, step: number): Rgb {
+  const colours = ramp(name);
+  const got = colours[step];
+  if (got === undefined) {
+    throw new Error(`art-bake: ramp "${name}" has no step ${step}`);
+  }
+  return got;
+}
```

### `tools/art-bake/blocks.ts` (new)

```ts
export const clamp = (v: number, lo: number, hi: number): number => Math.min(Math.max(v, lo), hi);

export function roundEven(v: number): number {
  const f = Math.floor(v);
  const frac = v - f;
  if (frac < 0.5) {
    return f;
  }
  if (frac > 0.5) {
    return f + 1;
  }
  return f % 2 === 0 ? f : f + 1;
}

export function hash2(i: number, j: number, s: number): number {
  const h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041)) >>> 0;
  const m = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return ((m ^ (m >>> 16)) >>> 0) / 4294967296;
}

export function vnoise(x: number, y: number, sc: number, s: number): number {
  const u = x / sc;
  const v = y / sc;
  const i = Math.floor(u);
  const j = Math.floor(v);
  const fx = u - i;
  const fy = v - j;
  const a = hash2(i, j, s);
  const b = hash2(i + 1, j, s);
  const c = hash2(i, j + 1, s);
  const d = hash2(i + 1, j + 1, s);
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

export function fbm(x: number, y: number, sc: number, s: number, oct = 4): number {
  let t = 0;
  let amp = 1;
  let tot = 0;
  for (let o = 0; o < oct; o++) {
    t = t + amp * vnoise(x, y, sc / 2 ** o, s + o * 31);
    tot += amp;
    amp *= 0.5;
  }
  return t / tot;
}

const NORM = Math.sqrt(0.55 * 0.55 + 0.62 * 0.62 + 0.56 * 0.56);
export const LIGHT = [-0.55 / NORM, -0.62 / NORM, 0.56 / NORM] as const;

export function sphere(nx: number, ny: number): number {
  const z = Math.sqrt(clamp(1 - nx * nx - ny * ny, 0, 1));
  return 0.5 + 0.5 * (nx * LIGHT[0] + ny * LIGHT[1] + z * LIGHT[2]);
}

export const band = (t: number, n: number): number => roundEven(clamp(t, 0, 1) * (n - 1));
```

### `tools/art-bake/sprite.ts` (edited)

```diff
diff --git a/tools/art-bake/sprite.ts b/tools/art-bake/sprite.ts
index b67ee79..a51c4cb 100644
--- a/tools/art-bake/sprite.ts
+++ b/tools/art-bake/sprite.ts
@@ -1,8 +1,11 @@
-import { PALETTE, ramp, rgb, type Rgb } from "./palette.ts";
+import { band, roundEven } from "./blocks.ts";
+import { PALETTE, ramp, rgb, stepOf, type Rgb } from "./palette.ts";
 
 export type Tile = 32 | 48;
 export type Grid = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[] };
-export type Sprite = { readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly mat: readonly (string | null)[]; readonly step: readonly number[] };
+export type Sprite = { readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly sh: readonly number[]; readonly nolin: readonly boolean[] };
+export type Canvas = { readonly w: number; readonly h: number; readonly k: number; readonly ax: number; readonly ay: number; readonly mat: (string | null)[]; readonly sh: number[]; readonly nolin: boolean[] };
+export type Shade = number | ((x: number, y: number, nx: number, ny: number) => number);
 
 export function newGrid(w: number, h: number, mat: string | null): Grid {
   const n = w * h;
@@ -20,6 +23,8 @@ export function gridSprite(grid: Grid): Sprite {
   const h = grid.h + 2;
   const mat: (string | null)[] = Array.from({ length: w * h }, () => null);
   const step: number[] = Array.from({ length: w * h }, () => 0);
+  const sh: number[] = Array.from({ length: w * h }, () => 0);
+  const nolin: boolean[] = Array.from({ length: w * h }, () => false);
   for (let y = 0; y < grid.h; y++) {
     for (let x = 0; x < grid.w; x++) {
       const m = grid.mat[y * grid.w + x] ?? null;
@@ -30,7 +35,7 @@ export function gridSprite(grid: Grid): Sprite {
       step[i] = Math.min(Math.max(grid.step[y * grid.w + x] ?? 0, 0), top);
     }
   }
-  return { w, h, foot: [Math.floor(w / 2 + 0.5), h - 1], mat, step };
+  return { w, h, foot: [Math.floor(w / 2 + 0.5), h - 1], mat, step, sh, nolin };
 }
 
 export function outlineOf(s: Sprite): (string | null)[] {
@@ -44,7 +49,7 @@ export function outlineOf(s: Sprite): (string | null)[] {
         const ny = y + dy;
         if (nx < 0 || ny < 0 || nx >= s.w || ny >= s.h) continue;
         const nb = s.mat[ny * s.w + nx] ?? null;
-        if (nb === null) continue;
+        if (nb === null || s.nolin[ny * s.w + nx] === true) continue;
         out[i] = nb;
         break;
       }
@@ -53,18 +58,39 @@ export function outlineOf(s: Sprite): (string | null)[] {
   return out;
 }
 
+function at<T>(list: readonly T[], i: number): T {
+  const v = list[i];
+  if (v === undefined) {
+    throw new Error(`art-bake: pixel ${i} is outside the sprite`);
+  }
+  return v;
+}
 function outlineRgb(name: string): Rgb {
   const listed = PALETTE.outlineBy[name];
   if (listed !== undefined) return rgb(listed);
-  const dark = ramp(name)[0] ?? [0, 0, 0];
+  const dark = stepOf(name, 0);
   const mix = rgb(PALETTE.outline.colour);
-  const ch = (i: number): number => {
-    const c = dark[i] ?? 0;
-    return Math.trunc(c * PALETTE.outline.rampWeight + (mix[i] ?? 0) * PALETTE.outline.colourWeight);
-  };
+  const ch = (i: 0 | 1 | 2): number => Math.trunc(dark[i] * PALETTE.outline.rampWeight + mix[i] * PALETTE.outline.colourWeight);
   return [ch(0), ch(1), ch(2)];
 }
 
+function rimAt(s: Sprite, i: number): boolean {
+  const up = i >= s.w && at(s.mat, i - s.w) !== null;
+  const left = i % s.w > 0 && s.mat[i - 1] !== null;
+  return s.nolin[i] !== true && (!up || !left);
+}
+function pixelRgb(s: Sprite, i: number, m: string | null, name: string): Rgb {
+  if (m === null) {
+    return outlineRgb(name);
+  }
+  const step = at(s.step, i);
+  if (step >= 0) {
+    return stepOf(m, step);
+  }
+  const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? 0)) + (rimAt(s, i) ? PALETTE.rim : 0);
+  return stepOf(m, band(t, ramp(m).length));
+}
+
 export function colourise(s: Sprite): Uint8Array {
   const rgba = new Uint8Array(s.w * s.h * 4);
   const edge = outlineOf(s);
@@ -72,8 +98,48 @@ export function colourise(s: Sprite): Uint8Array {
     const m = s.mat[i] ?? null;
     const name = m ?? edge[i] ?? null;
     if (name === null) continue;
-    const c = m !== null ? ramp(m)[s.step[i] ?? 0] ?? [0, 0, 0] : outlineRgb(name);
-    rgba.set([c[0] ?? 0, c[1] ?? 0, c[2] ?? 0, 255], i * 4);
+    const c = pixelRgb(s, i, m, name);
+    rgba.set([c[0], c[1], c[2], 255], i * 4);
   }
   return rgba;
 }
+
+export function newCanvas(w: number, h: number, ax: number, ay: number, k: number): Canvas {
+  const cw = roundEven(w * k);
+  const ch = roundEven(h * k);
+  const n = cw * ch;
+  return { w: cw, h: ch, k, ax, ay, mat: Array.from({ length: n }, () => null), sh: Array.from({ length: n }, () => 0), nolin: Array.from({ length: n }, () => false) };
+}
+
+function fill(c: Canvas, i: number, mat: string, f: Shade, nol: boolean, x: number, y: number, nx: number, ny: number): void {
+  const raw = typeof f === "function" ? f(x, y, nx, ny) : f;
+  c.mat[i] = mat;
+  c.sh[i] = Math.min(Math.max(Math.fround(raw), 0), 1);
+  c.nolin[i] = nol;
+}
+
+export function ellipse(c: Canvas, cx: number, cy: number, rx: number, ry: number, mat: string, f: Shade, nol = false): void {
+  for (let i = 0; i < c.mat.length; i++) {
+    const x = (i % c.w + 0.5) / c.k;
+    const y = (Math.floor(i / c.w) + 0.5) / c.k;
+    const nx = (x - cx) / rx;
+    const ny = (y - cy) / ry;
+    if (nx * nx + ny * ny > 1.0) continue;
+    fill(c, i, mat, f, nol, x, y, nx, ny);
+  }
+}
+
+export function rect(c: Canvas, x0: number, y0: number, x1: number, y1: number, mat: string, f: Shade, nol = false): void {
+  for (let i = 0; i < c.mat.length; i++) {
+    const x = (i % c.w + 0.5) / c.k;
+    const y = (Math.floor(i / c.w) + 0.5) / c.k;
+    if (x < x0 || x >= x1 || y < y0 || y >= y1) continue;
+    const nx = (x - x0) / Math.max(x1 - x0, 1e-6);
+    const ny = (y - y0) / Math.max(y1 - y0, 1e-6);
+    fill(c, i, mat, f, nol, x, y, nx, ny);
+  }
+}
+
+export function canvasSprite(c: Canvas): Sprite {
+  return { w: c.w, h: c.h, foot: [Math.floor(c.ax * c.k + 0.5), Math.floor(c.ay * c.k + 0.5)], mat: c.mat, step: Array.from({ length: c.mat.length }, () => -1), sh: c.sh, nolin: c.nolin };
+}
```

### `tools/art-bake/recipes/rock.ts` (new)

```ts
import { hash2, sphere } from "../blocks.ts";
import { canvasSprite, ellipse, newCanvas, type Sprite, type Tile } from "../sprite.ts";

const SCALE = 1.3;

export function rock(tile: Tile, seed = 1, big = false): Sprite {
  const k = (tile / 32) * SCALE;
  const c = newCanvas(22, 16, 10, 13, k);
  const g = big ? 1.35 : 1.0;
  const shade = (x: number, y: number, nx: number, ny: number): number => {
    const facet = hash2(Math.floor(x / 2.5), Math.floor(y / 2.5), seed) - 0.5;
    return 0.15 + 0.75 * sphere(nx * 0.9, ny * 1.1) + 0.12 * facet;
  };
  ellipse(c, 10, 13 - 3.5 * g, 5.2 * g, 3.8 * g, "stone", shade);
  ellipse(c, 10 + 4.6 * g, 13 - 1.8 * g, 3.0 * g, 2.2 * g, "stone", shade);
  return canvasSprite(c);
}
```

### `tools/art-bake/recipes/lantern.ts` (new)

```ts
import { canvasSprite, newCanvas, rect, type Sprite, type Tile } from "../sprite.ts";

const SCALE = 1.25;

export function lantern(tile: Tile): Sprite {
  const k = (tile / 32) * SCALE;
  const c = newCanvas(10, 26, 5, 24, k);
  rect(c, 4, 7, 6, 24, "iron", (_x, _y, nx) => 0.7 - 0.5 * nx);
  rect(c, 3, 22.5, 7, 24, "iron", 0.4);
  rect(c, 2.2, 2.5, 7.8, 8.5, "iron", 0.35);
  rect(c, 3, 3.5, 7, 8, "glow", (_x, _y, _nx, ny) => 1 - 0.5 * ny, true);
  rect(c, 1.8, 1.2, 8.2, 2.8, "iron", 0.6);
  return canvasSprite(c);
}
```

### `tools/art-bake/bake.ts` (edited)

```diff
diff --git a/tools/art-bake/bake.ts b/tools/art-bake/bake.ts
index 0780e82..a8f149c 100644
--- a/tools/art-bake/bake.ts
+++ b/tools/art-bake/bake.ts
@@ -3,10 +3,12 @@ import { mkdirSync, writeFileSync } from "node:fs";
 import { join } from "node:path";
 import { fileURLToPath } from "node:url";
 import { encodePng } from "./png.ts";
+import { lantern } from "./recipes/lantern.ts";
+import { rock } from "./recipes/rock.ts";
 import { crate } from "./recipes/crate.ts";
-import { colourise, gridSprite, type Grid, type Sprite, type Tile } from "./sprite.ts";
+import { colourise, gridSprite, type Sprite, type Tile } from "./sprite.ts";
 
-export const RECIPES: Readonly<Record<string, (tile: Tile) => Grid>> = { crate };
+export const RECIPES: Readonly<Record<string, (tile: Tile) => Sprite>> = { crate: (tile) => gridSprite(crate(tile)), rock, lantern };
 export const DEFAULT_TILES: readonly Tile[] = [32];
 export type Baked = { readonly sprite: Sprite; readonly rgba: Uint8Array; readonly sha256: string };
 export type ManifestRow = { readonly name: string; readonly tile: Tile; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly sha256: string };
@@ -14,7 +16,7 @@ export type ManifestRow = { readonly name: string; readonly tile: Tile; readonly
 export function bakeOne(name: string, tile: Tile): Baked {
   const make = RECIPES[name];
   if (make === undefined) throw new Error(`art-bake: no recipe "${name}"`);
-  const sprite = gridSprite(make(tile));
+  const sprite = make(tile);
   const rgba = colourise(sprite);
   const sha256 = createHash("sha256").update(rgba).digest("hex");
   return { sprite, rgba, sha256 };
```

### `tests/tools/art1a-bake.test.ts` (edited)

```diff
diff --git a/tests/tools/art1a-bake.test.ts b/tests/tools/art1a-bake.test.ts
index 67e1b00..db66563 100644
--- a/tests/tools/art1a-bake.test.ts
+++ b/tests/tools/art1a-bake.test.ts
@@ -24,7 +24,7 @@ const PINS = [
 const walk = (dir: string): string[] => readdirSync(dir, { recursive: true, encoding: "utf8" }).map((name) => join(dir, name)).filter((path) => statSync(path).isFile());
 
 test("ART1a port check: the crate recipe bakes pixel for pixel the same as the B r6b Python recipe at 32 and 48 px (pixel sha256, size, whole-pixel foot)", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate"]);
+  assert.equal(Object.keys(RECIPES)[0], "crate");
   for (const pin of PINS) {
     const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
     assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
@@ -107,15 +107,15 @@ test("ART1a runner: bakeAll writes one PNG per recipe at the 32 px default (the
   try {
     assert.deepEqual(DEFAULT_TILES, [32]);
     const rows = bakeAll(dir);
-    assert.deepEqual(rows.map((r) => r.file), ["crate-32.png"]);
+    assert.deepEqual(rows.map((r) => r.file), Object.keys(RECIPES).map((name) => `${name}-32.png`));
     const man = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { sprites: { file: string; sha256: string; foot: number[] }[] };
     assert.deepEqual(man.sprites, JSON.parse(JSON.stringify(rows)));
-    for (const row of rows) {
+    for (const row of rows.filter((r) => r.name === "crate")) {
       assert.ok(existsSync(join(dir, row.file)));
       assert.equal(row.sha256, PINS.find((p) => p.name === row.name && p.tile === row.tile)?.sha);
       assert.ok(row.foot.every((v) => Number.isInteger(v)));
     }
-    assert.equal(bakeAll(dir, [32, 48]).length, 2);
+    assert.equal(bakeAll(dir, [32, 48]).length, 2 * Object.keys(RECIPES).length);
     const bad = spawnSync(process.execPath, [join(RIG, "bake.ts"), dir, "64"], { encoding: "utf8" });
     assert.notEqual(bad.status, 0);
     assert.match(bad.stderr, /art-bake: tile must be 32 or 48 \("64"\)/);
```

### `tests/tools/art1b1-shade-core.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { bakeAll, bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { band, fbm, hash2, LIGHT, roundEven, sphere, vnoise } from "../../tools/art-bake/blocks.ts";
import { checkPalette, luma, PALETTE, rgb, stepOf } from "../../tools/art-bake/palette.ts";
import { rock } from "../../tools/art-bake/recipes/rock.ts";
import { canvasSprite, colourise, newCanvas, rect } from "../../tools/art-bake/sprite.ts";

// From the kit's ref/ref-art1b1.py: the frozen B r6b Python (recipes.py rock and lantern), r6b colourise, no haze.
const PINS = [
  { name: "rock", tile: 32, w: 29, h: 21, foot: [13, 17], sha: "dbeb8b41fae682badc801abcb03f6e7552b2b66aa93926689f7657b2a9feb215" },
  { name: "rock", tile: 48, w: 43, h: 31, foot: [20, 25], sha: "fa49fcaa67eb7fa7319f1fab4c3a9cbbc58f43cf0cdc5c5f69b5ccdd5f21f216" },
  { name: "lantern", tile: 32, w: 12, h: 32, foot: [6, 30], sha: "bb33ae6028e31e9f0b18b4f6713ec8daf3d24881db37f624a61f740ff0ffa5a9" },
  { name: "lantern", tile: 48, w: 19, h: 49, foot: [9, 45], sha: "643c5c02c77909f90338784457d730b462c414946075f8c367e7de10f27ae7f2" },
] as const;
const sha = (bytes: Uint8Array): string => createHash("sha256").update(bytes).digest("hex");

test("ART1b1 port check: the rock and lantern bake pixel for pixel the same as the B r6b Python at 32 and 48 px (shade, bias, rim, outline, glow)", () => {
  for (const pin of PINS) {
    const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
  }
  assert.equal(sha(colourise(rock(32, 3, true))), "04306148e0152c8cb10955adea9d9188e677eb5d95d6e350bec928b761ba4ec4");
  assert.equal(sha(colourise(rock(48, 3, true))), "2a91ed0aa64c61cb7dbcda855ed823039686584689f9d6b86eaef94ba86e3f4e");
});

test("ART1b1 shared blocks: hash2, vnoise, fbm and sphere equal common.py to the last bit, and rounding is half to even", () => {
  const pts = [[0.5, 0.5], [3.25, -1.75], [17.0, 9.5], [-6.4, 12.9]] as const;
  assert.deepEqual([hash2(0, 0, 0), hash2(3, -2, 1), hash2(-7, 11, 31), hash2(123, 456, 9)], [0, 0.49683130509220064, 0.5839142997283489, 0.18888358771800995]);
  assert.deepEqual(pts.map(([x, y]) => vnoise(x, y, 2.5, 4)), [0.3289607841677815, 0.523513046376884, 0.25758525890916606, 0.494276797901658]);
  assert.deepEqual(pts.map(([x, y]) => fbm(x, y, 6.0, 9)), [0.5572101567450851, 0.5081219562188636, 0.4323309533432743, 0.49556307643089154]);
  assert.deepEqual([sphere(0, 0), sphere(-0.5, -0.4), sphere(0.7, 0.6), sphere(0.3, -0.9)], [0.7799300262390673, 0.9764529825801106, 0.230011022503135, 0.7849725402528176]);
  assert.deepEqual([...LIGHT], [-0.549862551541025, -0.6198450581007918, 0.5598600524781345]);
  assert.deepEqual([roundEven(2.5), roundEven(3.5), roundEven(0.5), band(0.25, 3), band(0.75, 3), band(-1, 6), band(2, 6)], [2, 4, 0, 0, 2, 0, 5]);
});

test("ART1b1 shade pass: a glow pixel takes no outline and no rim; other pixels get the rim on a top or left edge; shade plus bias adds in float32", () => {
  const c = newCanvas(5, 3, 0, 0, 1);
  rect(c, 1, 1, 2, 2, "glow", 0.7, true);
  rect(c, 3, 1, 4, 2, "glow", 0.7);
  const px = colourise(canvasSprite(c));
  const at = (x: number, y: number): number[] => [...px.subarray((y * 5 + x) * 4, (y * 5 + x) * 4 + 4)];
  assert.deepEqual([at(1, 1), at(3, 1)], [[...stepOf("glow", 1), 255], [...stepOf("glow", 2), 255]]);
  assert.deepEqual([at(0, 1), at(1, 0), at(1, 2), at(3, 0)[3]], [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], 255]);
  const block = newCanvas(2, 2, 0, 0, 1);
  rect(block, 0, 0, 2, 2, "stone", 0.6);
  assert.deepEqual([...colourise(canvasSprite(block)).subarray(12, 16)], [...stepOf("stone", 2), 255]);
});

test("ART1b1 manifest hash: sha256 over every sprite's RGBA bytes, in RECIPES order and then tile order, nothing else", () => {
  const dir = mkdtempSync(join(tmpdir(), "art1b1-"));
  try {
    for (const tiles of [[32], [32, 48], [48, 32]] as const) {
      bakeAll(dir, tiles);
      const all = createHash("sha256");
      for (const name of Object.keys(RECIPES)) {
        for (const tile of tiles) all.update(bakeOne(name, tile).rgba);
      }
      assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, all.digest("hex"), tiles.join(","));
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("ART1b1 law 12: rgb takes only #rrggbb, the palette contract throws, and a missing step has no black fallback", () => {
  for (const bad of ["#12345", "red", "#12345g", "#1234567", " #123456"]) assert.throws(() => rgb(bad), /is not #rrggbb/);
  const withRamp = (name: string, hexes: readonly string[]): Parameters<typeof checkPalette>[0] => ({ ...PALETTE, ramps: { ...PALETTE.ramps, [name]: hexes } });
  assert.throws(() => checkPalette(withRamp("none", [])), /ramp "none" has 0 steps, must be 1 to 9/);
  assert.throws(() => checkPalette(withRamp("wide", ["#111111", "#222222", "#333333", "#444444", "#555555", "#666666", "#777777", "#888888", "#999999", "#aaaaaa"])), /ramp "wide" has 10 steps, must be 1 to 9/);
  assert.throws(() => checkPalette(withRamp("odd", ["#12345"])), /"#12345" is not #rrggbb/);
  assert.throws(() => checkPalette(withRamp("dup", ["#14301a", "#14301A"])), /ramp "dup" repeats colour "#14301A"/);
  assert.throws(() => checkPalette(withRamp("dim", ["#5aa052", "#14301a"])), /ramp "dim" is not strictly lighter at "#14301a"/);
  assert.throws(() => checkPalette(withRamp("flat", ["#ff0000", "#004c00"])), /ramp "flat" is not strictly lighter at "#004c00"/);
  assert.throws(() => checkPalette(withRamp("ink", ["#000000"])), /colour "#000000" is pure black or white/);
  assert.throws(() => checkPalette(withRamp("paper", ["#FFFFFF"])), /colour "#FFFFFF" is pure black or white/);
  assert.throws(() => checkPalette({ ...PALETTE, outline: { ...PALETTE.outline, colour: "#000000" } }), /colour "#000000" is pure black or white/);
  assert.throws(() => checkPalette({ ...PALETTE, outlineBy: { leaf: "#ffffff" } }), /colour "#ffffff" is pure black or white/);
  assert.throws(() => checkPalette({ ...PALETTE, outline: { ...PALETTE.outline, colour: "plum" } }), /"plum" is not #rrggbb/);
  assert.throws(() => checkPalette({ ...PALETTE, bias: { nope: 0.1 } }), /bias names "nope"/);
  assert.throws(() => checkPalette({ ...PALETTE, outlineBy: { nope: "#123456" } }), /outlineBy names "nope"/);
  assert.throws(() => stepOf("iron", 4), /ramp "iron" has no step 4/);
  assert.doesNotThrow(() => checkPalette(withRamp("near", ["#010000"])));
  assert.deepEqual([luma(rgb("#000000")), luma(rgb("#ffffff")), luma(rgb("#e86a9a")), luma(rgb("#9a6ad8")), luma(rgb("#f2eef0")), luma(rgb("#ff0000")), luma(rgb("#004c00"))], [0, 255, 136, 124, 239, 54, 54]);
  assert.deepEqual([PALETTE.ramps["fl_pink"]?.length, PALETTE.ramps["leaf"]?.length, PALETTE.rim, PALETTE.bias], [1, 9, 0.16, { steel: -0.16, stone: -0.1 }]);
  assert.equal(Object.keys(PALETTE.ramps).length, 38);
  assert.doesNotMatch(readFileSync(new URL("../../tools/art-bake/sprite.ts", import.meta.url), "utf8"), /\?\? \[0, 0, 0\]/);
});
```
