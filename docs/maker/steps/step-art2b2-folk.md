# step-art2b2-folk: a body + garment recipe in the bake, and the idles (front, back, side) of the 5 humanoids, Knight, Archer, Cleric, Villager and Merchant, added to the pack with a 32 px silhouette check (maker overhaul plan ART2, part b2)

Step id: step-art2b2-folk          Revision: r2 (EA kit, 2026-12-03)
Repo: https://github.com/G-TileEngine/tileengine (you push only your own step branch; see Delivery)
Base commit: main at **`3fa29b5063c323a7c61f397b160df50d0ce937e9`** (tree `5c0bef7535375d6ecb1b0e322e06c7cc3d3be98c`). This is ART2b1's merge `2ae725c9194151ae7ba9bc55ed71115547e7f0b3` (PR #130, tree `49456f2b`) plus the docs-only ART2b1 record, README row 50, the QA r1 review and the QA record review.
Branch: step/step-art2b2-folk-r2-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art2b2-folk-r2-chatA`. Push that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions. The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art2b2-folk/r2/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` as of `d1c275c7` (sha256 `a9267d26…c7d206`):
  - **L80**: the ART2 row. ART2b2 is the body + garment recipe and the idles (front, back, side) for the 5 humanoids plus a 32 px silhouette sheet; art scripts 200–300 per part.
  - **L88**: the order ART2b1 → ART2b2 → ART2b3 → idle gate → ART2b4.
  - **L157**: the committed PNGs are the master copy.
  - **L159**: ART2b2 is bake-side only.
  - **L162**: the 6 idles and the silhouette sheet go to the CEO's eye pass before any walk.
  - **L176**: `pack-manifest.json` is generated and isn't counted.
- b-r5b's skeleton, `handoff/steps/tests/step-art1a-bake-core/ref/styles-code/b-r5b/skeleton5.py` (sha256 `71abde16…e657`) **L10–L13**: THIGH and SHIN 6.9, UPPER 6.8, FORE 6.6, HIP_W 4.4, SH_W 10.2, ANKLE_Y 3.2. A standing hip height of 13.3 gives soft knees. `knight5.py` in the same folder is the knight this step re-makes through the recipe (Ruling 7).
- ART2b1's guide (`docs/maker/steps/step-art2b1-terrains.md`, sha256 `ba170c0a…9fce`), ART2a's guide and every ART1 guide. All their rulings stand.
- QA's ART2b1 r1 review (`docs/qa/step-art2b1-r1-review.md`, sha256 `a6ce7756…16bf`) gives this step's carries (Ruling 10):
  - **L65**: the edgeTile throw for f ≠ 0 on kinds other than pond (done here);
  - **L64**: the stoneCell/rockCell bake cost (carried on).
- DSK's answer to OQ4 (2026-12-03): format facings and the pack's `from` / `shadow` fields (Ruling 8). UX 2026-12-03 02:15: the Knight's tabard (Ruling 6). QA's r1 must-fix (Law 12: a bad garment ramp must throw) is Ruling 14.
- The palette, `tools/art-bake/palette.json`: its ramps only. No new ramp, no colour literal in `recipes/` (ART1a's palette test).
- `docs/maker/data/project-format.md` §6.3 L885–887 (clip names `<action>-<facing>` with facings `down`, `left`, `right`, `up`) and §7.3 (clip fallbacks; `noMirror` skips the left↔right mirror). AssetMeta fields are in §6.2: there is no `from` and no `shadow` on AssetMeta.
- Format: read only. Nothing in `src/**` (no `src/core`, no `src/sim`); nothing game-specific outside `tools/art-bake/`. No app, maker, play, export, data or fixture change. F3b brings the pack in.
- This step's kit: `handoff/steps/tests/step-art2b2-folk/` (11 files plus `SHA256SUMS`, sha256 `3f88e4b5ef072d1a1d0113b9fdf05234edc77a5ad2adfa0a1858e3954077c502`).
Read first: `tools/art-bake/sprite.ts` (`Sprite`, `colourise`) and `tools/art-bake/pack.ts` (ART2a + ART2b1). Then read the kit's `ref/ref-art2b2.py`, which is the exact spec of the recipe, the 5 units and the silhouette sheet, and the two test files.

Kit: r2, 2026-12-03. Trial commit `d59d3b726e479976216f84140f2e3164395f6209` on `3fa29b50` (tree `c55a42f20dbacce158f8786ec489b19b78b77a40`). It was checked on a fresh GitHub clone at `3fa29b50`, where the trial patch applies with `git am` and gives that tree.
- Green: **1256 pass, 0 fail** (base 1249), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- Plants: **70/70** caught. Every earlier set is still caught: ART2b1's 38/38, ART2a's 34/34 (as ruled in ART2b1), ART1e's 40/40, ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.
- The bake is unchanged (manifest hash `7ae71cfa…`).
- `ground.ts` and the pack's first 4 rows and images are call-for-call equal to the base's (3377 cases). The only exception is the new one-frame throw (18 of 18 as specified).
- Counted: **400** lines (limit 400). `pack-manifest.json` is generated and isn't counted. No split by unit was needed. Caps were re-split from r1: 1 unused line of the folk.ts cap moved to the shipped test for the law-12 ramp throw; the tabard fitted in folk.ts's existing line; body.ts used comment trim so the notch and the ramp throw still fit.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After ART2b2, `tools/art-bake/body.ts` is a small, data-driven recipe.
- It holds a skin mannequin on skeleton5's bones, made of tapered capsules and a shaped torso, never boxes.
- Garments are data rows hung on the mannequin's joints. Each row has a draw layer, a shape, a ramp, an optional front- or back-only flag, an optional contact shadow and its own outline.
- Each view (front, back and side) is painted in draw order with 3-step shading lit from the top left and a 1 px dark-hue line.

`tools/art-bake/recipes/folk.ts` uses the recipe for 5 humanoids: Knight (knight5 re-made), Archer, Cleric, Villager (from ART1d3's boy) and Merchant (from ART1d3's farmer). `node tools/art-bake/pack.ts` appends each unit's idle sheet (3 cells: front, back, side) to the pack after the house, with a manifest row: cells, foot anchor, 1-frame idle clips named with format facings (`idle-down`, `idle-up`, `idle-right`), `noMirror` and a ground shadow. A 32 px black-fill silhouette sheet of the 5 (the ref writes it; the shipped test pins it) shows they read apart. Nothing changes in the app, the bake CLI or `RECIPES`.

## Where step-art2b2-folk sits (placement card)
1. No screen: a bake script and its output. Lives at: nothing in the app · tap path: none.
2. Changes or replaces:
   - new `tools/art-bake/body.ts` and `tools/art-bake/recipes/folk.ts`;
   - `tools/art-bake/pack.ts` (5 unit rows);
   - `tools/art-bake/ground.ts` (the carry's one throw);
   - 5 new committed PNGs and the manifest;
   - ART2a's test (by ruling) and one new test.
3. Seen at once: nothing.
4. Data path:
   - writes `tools/art-bake/pack/{knight,archer,cleric,villager,merchant}-32.png` and `tools/art-bake/pack-manifest.json` (committed);
   - read by Test/play: nothing yet (F3b);
   - demo data: unchanged;
   - pictures: the 5 idle sheets (108 × 48).
5. Usable on landing: no screen.
6. Proof: the shipped test's pins against `ref/ref-art2b2.py`; ART2a's master-copy test on the 9 PNGs.

## Rulings
1. **Scope (ART2b's split, ruled in ART2b1's Ruling 1; UX agreed 2026-12-02).** ART2b2 covers the body + garment recipe and the 5 humanoids' idles (front, back, side) plus the silhouette sheet. Out of scope: walks (ART2b4), the Wolf (ART2b3) and left-facing cells (Ruling 6 / 8). It is bake-side only: `tools/art-bake/` and its test. If a later trial runs over 400, the EA splits by unit (Knight + Villager first); this trial fits at 400, so there is no split.
2. **The mannequin (skeleton5's bones).** Model px at 48-px tiles, with y up and z toward the viewer.
   - **Idle joints:**
     - head (0, 45.6, 0.6);
     - hips (±HIP_W·w, 16.5, 0);
     - knees and ankles by `bone(a, dx, dz, len)` = `[a.x + dx, a.y − √(len² − dx² − dz²), a.z + dz]`: knee `bone(hip, ±0.1, √(THIGH² − 0.01 − 6.65²), THIGH)`, ankle `bone(knee, ±0.1, −knee.z, SHIN)`;
     - toe (ankle.x, 1.2, 2.6);
     - shoulders (±SH_W·w, 33, −0.4);
     - elbow `bone(sh, ±0.6, 0.1, UPPER)`;
     - hand `bone(elbow, ±0.3, 1.1, FORE)`.
   - Every bone keeps its skeleton5 length exactly. The ankle sits 13.3 under the hip (soft knees). `w` is the unit's build (Knight 1, Archer 0.9, Cleric 0.88, Villager 0.82, Merchant 0.95).
   - Use `Math.sqrt`, not `Math.hypot`: the pins hold to the byte.
   - Skin parts, all on the unit's `skin:4` ramp:
     - thighs, shins and feet are tapered tubes;
     - the torso is a 6-level slab;
     - neck, head and hands.
   - The numbers are in `ref/ref-art2b2.py` and the Interfaces.
3. **Garments are data rows** (`Garment`): `name`, `layer`, `ramp` (`"name:n"` only; Ruling 14), `shape`, optional `face`, `cast` and `hole`.
   - **Shapes:**
     - `tube`: from joint a to joint b, radii ra→rb, between fractions t0..t1. `*` in a joint name means both sides.
     - `slab`: levels [y, half-width, half-depth], an optional front `gap`, an optional side offset `oz`, and an optional front `notch` (a centre slit only within 1.3 model px of the last level, i.e. a 1 px-tall hem nick).
     - `ell`: an ellipse at a joint plus (dx, dy), rx/ry, a side-view rz and dz. The L side mirrors dx.
     - `line`: a capsule between two model points, radius r.
   - **`face: "front"`** rows are left out of the back view (the apron). **`face: "back"`** rows draw behind everything except in the back view, where they draw on top (the quiver, the back of the hair).
   - **`hole`** cuts an ellipse out of an `ell` in the front and side views (the hood's face opening).
4. **Draw order.** back cloth 0, body 1, under-layer 2, outer 3, hair/hat 4, held item 5. Arm parts (anchored on `sh`, `elbow` or `hand`) take +2.5, so arms draw over the torso cloth. `face: "back"` rows take −1, or +3.5 in the back view. A stable sort keeps row order within a key. In the side view (facing right) the L and R sides project to the same x, and R draws over L. The ref also keys L at −10 in the side view; that is equivalent, because L is wholly covered.
5. **Pixels (palette rules).** The view is sampled at `SCALE` 0.8 into a 36 × 48 cell with the foot at (18, 46), sampling pixel centres.
   - **Shading.** Each part shades from its own mask: light (step hi) where its own mask ends to the left or above; dark (hi−2) where it ends 1 or 2 px to the right or 1 px below; otherwise mid (hi−1). That gives 3 steps lit from the top left.
   - **Line.** A pixel takes step 0, the ramp's darkest (a dark hue, never black), where a 4-neighbour belongs to an earlier-drawn part.
   - **Contact shadow.** Under a `cast` part (hood, helm, hair, brim, collar, gorget, pauldrons) the next part's pixel just below is one step darker.
   - **Outline.** An empty pixel next to a part takes that part's material at step 0. `nolin` is all true, so `colourise` adds no other outline.
   - **Marks.** Eyes at (±2.2, −3) from the head, or a visor T for the Knight. Side view: (3.2, −3), or a 3-px slit. Marks are step 0 of whatever is drawn there.
   - **Colours.** At most 16 colours per unit, all from palette.json's ramps (the shipped test checks this). Skin shows only where nothing covers it; the Knight shows none.
6. **The units (UX rulings, 2026-12-02, and UX 2026-12-03 02:15 for the Knight's tabard).** Exact rows are in `ref/ref-art2b2.py`.
   - **Knight**, from knight5:
     - steel legs, boots, sleeves, breastplate, gauntlets and gorget;
     - a gold belt, kept;
     - a `team_blue` tabard as its own garment data row, hanging from the waist (just under the belt, y 21.8) to mid-thigh (y 11.8), drawn over the plate: two front flaps with a 1 px notch at the hem (`notch: 2.1` on the slab, only in the front view, only at the hem), one back panel, and a thin side flap past the leg line (`oz: 4.8`);
     - big pauldrons and a helm with a visor T (no skin).
     - `noMirror`.
   - **Archer**:
     - pants, leather boots and green sleeves;
     - a leather jerkin and bracers;
     - a pointed green hood with a face opening, and a quiver on the back;
     - an asymmetric front (the quiver strap).
     - `noMirror`.
   - **Cleric**:
     - a wall-ramp robe that widens to the hem (a triangle);
     - bell sleeves and a collar;
     - hair.
     - `noMirror` (the staff comes with the walks; UX 2026-12-03).
   - **Villager**, from the boy: the slimmest build; short pants with cuffs, a green shirt with short sleeves, hair. Mirrorable.
   - **Merchant**, from the farmer: a red coat open over a straw apron, and a straw hat whose brim is wider than the shoulders. Mirrorable.
   - UX 2026-12-03 also accepts the visor T with no skin, and the other units' shapes and colour picks as drawn. Left-facing cells and held items (bow, staff, knight5's plume and shield) come in ART2b4. Faces, the missing plume and the missing shield go to the CEO's eye-pass gate.
7. **knight5 as the eye reference.** The recipe Knight stands where ART1d3's `knight` bake stands (same skeleton). The EA's box sheet shows the two side by side, with the boy/villager and farmer/merchant pairs, for the CEO's eye pass. ART1d3's bakes (`bake.ts`, `RECIPES`) are unchanged.
8. **The pack (DSK's answer to OQ4, 2026-12-03; Interfaces).** `buildPack()` appends 5 rows and images after `house-red`, in `FOLK` order. Each row:
   - file `` `pack/${name}-${PACK_TILE}.png` ``, 108 × 48;
   - `kind: "sprite"`, `recipe: "body"`, `name`;
   - `tile` 36 × 48, `grid` 3 × 1, `anchor` (18, 46) px;
   - clips **`idle-down`**, **`idle-up`**, **`idle-right`** (front, back and side cells), frames [0], [1] and [2] at `IDLE_MS` 150 — format facings per project-format §6.3 L885–887, not `idle-front` / `idle-back` / `idle-side`;
   - `noMirror` as on the unit (true for Knight, Archer, Cleric). §7.3 then resolves a missing left without flipping until ART2b4 adds left cells;
   - `from` (provenance for origin; DSK owns) and `shadow` `[["e", 0, -0.3, 7, 2.4]]` (bake-side data until a DSK format rev via CN request). **Both stay in `pack-manifest.json` only. F3b must not write `from` or `shadow` into AssetMeta** (neither is an AssetMeta field, §6.2).

   The rest of the unit row stands. The CLI prints 9 lines (Example). ART2a's 4 rows and images are unchanged.

   **F3b note:** `UnitRow` and `SpriteRow` both use `kind: "sprite"`, so a `Row` cannot be narrowed on `kind` alone. The loader must check for `recipe: "body"` / `clips` (a unit) versus `k` (an object sprite).
9. **The silhouette sheet.** The 5 idle sheets stacked (108 × 240) with every opaque pixel black. The ref writes `silhouettes-32.png`; the shipped test rebuilds it in memory and pins its RGBA sha256. Every pair of fronts differs by at least 70 px (the trial's minimum is 74). It isn't committed.
10. **Carries.**
    - **Done here:** QA ART2b1 r1 L65. `edgeTile` throws `art-bake: <kind> edges have one frame, not frame <f>` when `kind !== "pond"` and `f !== 0`, after the water-frame throw.
    - **Carried on:** L64 (the stoneCell/rockCell bake cost, Node only).
11. **ART2a's test changes by ruling.** The pack has 9 images, so `tests/tools/art2-pack.test.ts` changes on exactly 2 lines (Existing tests changed by ruling).
12. **The bake is unchanged.** There is no change to `bake.ts`, `RECIPES` or their manifest. `node tools/art-bake/bake.ts /tmp/b 32 48` prints the same 26 lines and hash `7ae71cfa…`.
13. **`or()` and law 12 (QA r1 note).** `or(v, d)` in `body.ts` (`v === undefined ? d : v`) is a `??` equivalent. It is allowed only for the type-optional Shape fields with guide-ruled defaults: `gap`, `oz`, `t0`, `t1`, `dz`, `rz`. Never for required data, never as a new `??` in `tools/art-bake`.
14. **Garment ramps (QA r1 must-fix, law 12).** `parts()` throws `art-bake: garment "<name>" has ramp "<ramp>"` unless the ramp name exists in palette.json and `n` in `"name:n"` is an integer in **2..len−1** (so the 3-step window hi−2..hi stays in range). Bare names, `steel:abc`, `steel:99`, `steel:1` and `nope:5` all throw. The shipped test has one line that names those four strings.

## Files
| File | Change |
|---|---|
| `tools/art-bake/body.ts` | new: Rulings 2–5, 13, 14 |
| `tools/art-bake/recipes/folk.ts` | new: Ruling 6 (no colour literal, no `palette.json` in its text) |
| `tools/art-bake/pack.ts` | Ruling 8: imports, `IDLE_MS`, `UnitRow`, `unitOf`, the append loop |
| `tools/art-bake/ground.ts` | Ruling 10: the one throw (3 lines) |
| `tests/tools/art2-pack.test.ts` | exactly the 2 lines in Existing tests changed by ruling |
| `tests/tools/art2b2-folk.test.ts` | new, the shipped test verbatim |
| `tools/art-bake/pack/{knight,archer,cleric,villager,merchant}-32.png` | new, written by `pack.ts` (binary, count 0) |
| `tools/art-bake/pack-manifest.json` | rewritten by `pack.ts` (**generated, not counted**) |

## Size
Counted = `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'`, added + deleted.

| File | Trial counted | Cap |
|---|---|---|
| `tools/art-bake/body.ts` | 198 | 198 (exact) |
| `tools/art-bake/recipes/folk.ts` | 63 | 63 (exact) |
| `tools/art-bake/pack.ts` | 20 | 20 (exact) |
| `tools/art-bake/ground.ts` | 3 | 3 (exact) |
| `tests/tools/art2-pack.test.ts` | 4 | 4 (exact) |
| `tests/tools/art2b2-folk.test.ts` | 112 | 112 (exact) |
| 5 PNGs | 0 | 0 |
| **Total** | **400** | **400** (the caps' sum) |

Caps were re-split from r1 (body 198, folk 64, pack 20, ground 3, art2-pack 4, test 111): 1 unused line of the folk.ts cap moved to the shipped test for Ruling 14. The tabard fitted in folk.ts's existing line (no extra counted line). body.ts dropped three comments so the hem notch and the ramp throw still fit under 198. Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/body.ts
export type View = "front" | "back" | "side";
export type Layer = "back" | "body" | "under" | "outer" | "hat" | "held";
export type V3 = readonly [number, number, number];
export type Level = readonly [number, number, number];
export type Shape =
  | { readonly k: "tube"; readonly a: string; readonly b: string; readonly ra: number; readonly rb: number; readonly t0?: number; readonly t1?: number }
  | { readonly k: "slab"; readonly lv: readonly Level[]; readonly gap?: number; readonly oz?: number; readonly notch?: number }
  | { readonly k: "ell"; readonly at: string; readonly dx: number; readonly dy: number; readonly rx: number; readonly ry: number; readonly rz?: number; readonly dz?: number }
  | { readonly k: "line"; readonly a: V3; readonly b: V3; readonly r: number };
export type Garment = { readonly name: string; readonly layer: Layer; readonly ramp: string; readonly shape: Shape; readonly face?: "front" | "back"; readonly cast?: boolean; readonly hole?: readonly [number, number, number, number] };
export type Unit = { readonly name: string; readonly from: string; readonly w: number; readonly skin: string; readonly visor: boolean; readonly noMirror: boolean; readonly rows: readonly Garment[] };
export const SK = { THIGH: 6.9, SHIN: 6.9, UPPER: 6.8, FORE: 6.6, HIP_W: 4.4, SH_W: 10.2, ANKLE_Y: 3.2 } as const;
export const SCALE = 0.8;
export const CELL = { w: 36, h: 48, foot: [18, 46] } as const;
export const VIEWS: readonly View[] = ["front", "back", "side"];
export function joints(w: number): Readonly<Record<string, V3>>;   // head, hipL/R, kneeL/R, ankleL/R, toeL/R, shL/R, elbowL/R, handL/R
export function mannequin(u: Unit): Garment[];
export function unitView(u: Unit, view: View): Sprite;              // 36 x 48, foot (18, 46), nolin all true; throws art-bake: garment "<name>" has ramp "<ramp>" (Ruling 14)
export function unitSheet(u: Unit): { readonly w: number; readonly h: number; readonly rgba: Uint8Array };   // 108 x 48: front, back, side
// tools/art-bake/recipes/folk.ts
export const KNIGHT: Unit; export const ARCHER: Unit; export const CLERIC: Unit; export const VILLAGER: Unit; export const MERCHANT: Unit;
export const FOLK: readonly Unit[];   // [KNIGHT, ARCHER, CLERIC, VILLAGER, MERCHANT]
// tools/art-bake/pack.ts (added; ART2a's and ART2b1's exports stay as they are)
export const IDLE_MS = 150;
export type UnitRow = { readonly file: string; readonly kind: "sprite"; readonly name: string; readonly recipe: "body"; readonly from: string; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly tile: { readonly w: number; readonly h: number }; readonly grid: { readonly columns: number; readonly rows: number }; readonly anchor: { readonly x: number; readonly y: number; readonly units: "px" }; readonly clips: readonly Clip[]; readonly noMirror: boolean; readonly shadow: readonly Shadow[] };
export type Row = TilesetRow | SpriteRow | UnitRow;
```
The `from` strings: `"knight5 (ART1d3)"`, `"new (UX)"`, `"new (UX)"`, `"boy (ART1d3)"`, `"farmer (ART1d3)"`. A missing joint throws `art-bake: no joint "<name>"`. The bodies are yours inside the caps, as long as the pins and plants hold. Write the Plant anchors verbatim.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
`tests/tools/art2-pack.test.ts` (Ruling 11) changes on 2 lines. The result has sha256 `f483ce8262dc6c5947fd43cdcf5a1c076a5d771825bbceb0d12ef9dff731c5a0` and is also in the kit as `tests/tools/art2-pack.test.ts`; copy it verbatim:
```diff
-  const rows = buildPack().rows.slice(1) as SpriteRow[];
+  const rows = buildPack().rows.slice(1, 4) as SpriteRow[];
-  assert.deepEqual(parsed.assets.map((a) => a.file), ["pack/ground-32.png", ...OBJECTS.map((o) => o.file)]);
+  assert.deepEqual(parsed.assets.slice(0, 4).map((a) => a.file), ["pack/ground-32.png", ...OBJECTS.map((o) => o.file)]);
```

## Tests that prove it is done
Copy `handoff/steps/tests/step-art2b2-folk/tests/tools/art2b2-folk.test.ts` to `tests/tools/art2b2-folk.test.ts` **verbatim** (sha256 `0f77539ccc2b2f1f1c4237147d200984322d5947f9b6a87d689f06d50615ab6f`, 112 lines). Also copy the kit's `tests/tools/art2-pack.test.ts` over ART2a's. 7 tests (the palette test also holds Ruling 14's one line for `steel:abc`, `steel:99`, `steel:1`, `nope:5`):
- "the 5 humanoids' idle sheets match the ref: front, back and side cells of 36 x 48 with the foot at (18, 46)"
- "the mannequin stands on skeleton5's bones: every bone keeps its length, hips and shoulders their widths, the ankle 13.3 under the hip"
- "palette rules: at most 16 colours per unit, all from palette.json's ramps, every edge pixel a ramp's darkest step, and the knight shows no skin"
- "UX's unit rulings read in the fronts: pauldrons wider than the head, a pointed hood, a triangle robe, the slimmest villager, a brim wider than the shoulders, one quiver"
- "the 5 silhouettes read apart: the black-fill sheet matches the ref and every two units differ by at least 70 front pixels"
- "the pack appends the 5 idle sheets after the house: one file each, 3 cells, the foot anchor, 1-frame idle clips per view, noMirror"
- "non-pond edge tiles have one frame (ART2b1 kit review carry)"
Floor: **1249 + 7 = 1256**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art2b2-folk/plants-art2b2.py` (sha256 `cca83c34d44ace9ea78a48037791131b9712165b0b9ec6650a6024c34d2c8c2d`, 99 lines), run from the repo root on a clean ART2b2 tree: **70/70 caught**.
- C1–C33 hit body.ts (skeleton, scale, cell, views, draw order, shapes, views' projections, the hem notch, shading, line, cast, outline, marks, sheet, the law-12 ramp throw). There is no C19 far-side plant: that mutant is equivalent (Ruling 4). C19 is the notch; C33 is the ramp throw.
- F1 and F21 hit the Knight's tabard (the hem notch; the side flap's `oz`). F2–F20 hit the other rows of the 5 units.
- P1–P9 hit the pack rows (P2 is the format facing in `idle-${facing}`).
- M1–M2 hit the manifest.
- G1–G2 hit the carry.
- Q1–Q3 are law-12 `??` plants, caught by ART1c1's `??` fence test.

Code plants run with ART2a's master-copy test skipped (`--test-skip-pattern "master copy"`), so the shipped test has to catch each one itself. The script asserts that no anchor is a substring of another.

Every earlier set still has to catch all its plants:
- ART2b1's script: 38/38.
- ART2a's: 34/34, run without its retired A10 and A25 as ART2b1's guide shows: `python3 -c "p='handoff/steps/tests/step-art2-pack/plants-art2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"A10 ') and not l.startswith(' (\"A25 ')); exec(compile(s, p, 'exec'))"`.
- ART1e 40/40, ART1d3 32/32, ART1d2 30/30, ART1d1 31/31, ART1c2 24/24, ART1c1 34/34, ART1b1 38/38, ART1b2 18/18 and F2b 25/25.

ART2a's anchor A23 (`kind: "sprite", name`) must stay once in `pack.ts`, so the unit row puts `recipe` before `name`.

## Plant anchors (quoted exactly; each appears exactly once in its file, and none is a substring of another)
- `tools/art-bake/body.ts`: ``THIGH: 6.9,`` · ``HIP_W: 4.4,`` · ``export const SCALE = 0.8;`` · ``foot: [18, 46] }`` · ``= ["front", "back", "side"];`` · ``under: 2, outer: 3,`` · ``hat: 4, held: 5`` · ``- 0.01 - 6.65 * 6.65)`` · ``[d * SK.SH_W * w, 33, -0.4]`` · ``bone(elbow, d * 0.3, 1.1, SK.FORE)`` · ``rx: 5.2, ry: 5.6, rz: 5 }`` · ``rx: 1.7, ry: 1.9 }`` · ``<= ra + (rb - ra) * t;`` · ``const gap = view === "front" ? or(s.gap, 0) : 0;`` · ``const oz = view === "side" ? or(s.oz, 0) : 0;`` · ``const half = view === "side" ? a[2]`` · ``y < b[0] + 1.3 ? s.notch`` · ``+ 3.5 : -1;`` · ``? 2.5 : 0)`` · ``(side === "L" ? -s.dx : s.dx)`` · ``const hole = view === "back" ? undefined : g.hole;`` · ``(view === "side" ? hole[3] : 0)`` · ``|| !inMask(n, x, y - 1);`` · `` || !inMask(n, x + 2, y)`` · ``- (cast ? 1 : 0);`` · ``const cast = above > n`` · ``q >= 0 && q < n)`` · ``p.hi - 2 + Math.max(shade, 0)`` · ``: at(ps, hit).mat;`` · ``[[-2.2, -3], [2.2, -3]]`` · ``, [-0.6, -3.2], [0.6, -3.2]]`` · ``(y * w + v * CELL.w) * 4`` · ``if (hi < 0) {`` · ``(v === undefined ? d : v);``
- `tools/art-bake/recipes/folk.ts`: ``oz: 4.8, notch: 2.1 }`` · ``lv: [[21.8, 6.2, 1.2], [11.8, 6.8, 1.2]], oz: 4.8`` · ``name: "helm", layer: "hat", ramp: "steel:5", cast: true,`` · ``rx: 4.2, ry: 3.2,`` · ``w: 1, skin: "skin:4", visor: true,`` · ``w: 0.9, skin: "skin:4", visor: false, noMirror: true`` · ``[0, 53.8, -4.2]`` · ``ramp: "leather:3", face: "back", shape: { k: "line"`` · ``hole: [-1.4, 3.8, 3.6, 2.6], `` · ``[1.6, 14.5, 8.4]`` · ``name: "collar", layer: "outer", ramp: "wall:5", cast: true,`` · ``w: 0.82, skin: "skin:4"`` · ``rx: 14, ry: 1.6,`` · ``name: "brim", layer: "hat", ramp: "straw:4", cast: true,`` · ``[9.4, 8.2, 5.6]], gap: 2.6 }`` · ``dy: 3.2, rx: 5.6, ry: 3.6,`` · ``name: "hairback", layer: "hat", ramp, face: "back",`` · ``from: "knight5 (ART1d3)"`` · ``= [KNIGHT, ARCHER, CLERIC, VILLAGER, MERCHANT];`` · ``3.2 + pad, 2.6 + pad`` · ``SK.SH_W * w - 3.8, 3.6]`` · ``name: "crown", layer: "hat", ramp: "straw:4",``
- `tools/art-bake/pack.ts`: ``IDLE_MS = 150;`` · `` name: `idle-${facing}` `` · ``grid: { columns: VIEWS.length, rows: 1 }`` · ``anchor: { x: CELL.foot[0], y: CELL.foot[1],`` · ``shadow: [["e", 0, -0.3, 7, 2.4]]`` · ``noMirror: u.noMirror`` · ``recipe: "body", name`` · `` `pack/${u.name}-${PACK_TILE}.png` `` · ``for (const unit of FOLK.map(`` · ``name: u.name, from``
- `tools/art-bake/pack-manifest.json`: ``"from": "farmer (ART1d3)"`` · ``"from": "knight5 (ART1d3)"``
- `tools/art-bake/ground.ts`: ``if (kind !== "pond" && f !== 0) {`` · `` `art-bake: ${kind} edges have one frame, not frame ${f}` ``
- ART2b1's 38, ART2a's anchors other than A10 and A25, and ART1e's 40 stay verbatim (ART2b1's B23 `` (need 2-8 frames, frame 0 to frames - 1)`` included).

## Example
`node tools/art-bake/pack.ts` prints:
```
pack/ground-32.png 512x1056 3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89
pack/oak-400-32.png 50x69 43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0
pack/oak-417-32.png 46x64 55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
pack/knight-32.png 108x48 93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff
pack/archer-32.png 108x48 503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7
pack/cleric-32.png 108x48 3dafab77e6a4d4af2e9590d65535326c4f079802475b725c65caad52c35d4e89
pack/villager-32.png 108x48 ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f
pack/merchant-32.png 108x48 a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5
```
It leaves `git status` clean on a committed tree. `node tools/art-bake/bake.ts /tmp/b 32 48` prints the same twenty-six lines as on the base and keeps `"hash": "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0"`. The kit's `ref/expected/<unit>-32.png` pixels equal the committed `tools/art-bake/pack/<unit>-32.png`'s, and `ref/expected/silhouettes-32.png` is the silhouette sheet.

## Decisions note: what to name
- Any module-private helper you add (inside the caps). The recipe's numbers are this guide's (law 12: they are the ref's).

## What QA checks
- The Files list and nothing else (`git diff --name-only <base>`, plus `handback/**`). `pack-manifest.json` is excluded from the count.
- `node tools/art-bake/pack.ts` rewrites the 9 PNGs and the manifest byte for byte (`git status` stays clean).
- The ART2a test diff is exactly the 2 lines above. ART2b1's and ART1e's tests are unchanged and passing.
- Nothing in `src/**` names `tools/art-bake`, `body.ts` or `folk.ts` (bake-side only).
- Rule 8 and law 12 in every new line, with `at()` for array index reads. `recipes/folk.ts` has no colour literal and no `palette.json` (ART1a's test). Ruling 14's four bad ramps throw, naming the garment and the ramp.
- Clip names are `idle-down`, `idle-up`, `idle-right`. `from` and `shadow` are in the manifest only.
- That nothing reads `ref/` at test time.

## Do not touch
- All earlier ART code except `pack.ts` (Ruling 8) and `ground.ts`'s one throw (Ruling 10): `bake.ts`, `blocks.ts`, `palette.ts`, `palette.json`, `png.ts`, `rng.ts`, `sprite.ts`, `stamps*.ts`, every existing file under `recipes/`, `package.json` and `.gitignore`. Also ART2a's and ART2b1's rows in `pack.ts`, and every earlier test except `art2-pack.test.ts`'s 2 lines.
- `src/**`, tools/maker, tools/play-stage, tools/export, tools/apk, tools/pixel-suite, the root package.json or package-lock.json, docs/maker/**, data/, fixtures/, any smoke, any kit folder, painter-proto and ui-shell.
- No dependency. No file under `handoff/`. No committed PNG outside `tools/art-bake/pack/`. No Math.random, Date, performance or getRandomValues in tools/art-bake.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1256** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors.
- [ ] Both test files are byte-identical to their listed sha256, and every plant script above catches every plant.
- [ ] `node tools/art-bake/pack.ts` prints the 9 lines in Example and leaves the tree clean. `node tools/art-bake/bake.ts /tmp/b 32 48` prints the base's lines and hash. `cd handoff/steps/tests/step-art2b2-folk/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the files in Files (plus `handback/**`).
- [ ] Each file is within its cap, and the total is at most **400** counted lines, `pack-manifest.json` excluded (trial 400).
- [ ] `grep -rnI '??' tools/art-bake` shows only the 8 allowed lines (law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script; ART2a's as ruled), § Port check (the 9 pack lines, and the bake lines and hash, unchanged), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- **ART2b3** (the Wolf's idle), **the idle gate** (the 6 idles and the silhouette sheet to the CEO via CoS) and **ART2b4** (the walks: 4 directions × 4 frames × 150 ms, with left cells for the `noMirror` units, and held items).
- QA ART2b1 r1 L64: `stoneCell` works out the cobble for every pixel and `rockCell` calls `grassCell` for every pixel (bake time in Node only). Fix when a step next touches those cells.
- DSK's three F3b points (plan L161); F3b copies the pack into the demo project. F3b must not write `from` or `shadow` into AssetMeta (Ruling 8).
- `linspace(a, b, 1)`, the four smokes' trailing spaces and the maker UI carries: **still open**, as in ART2b1.

## Out of scope
- Any screen, project, format, play or maker change. Walks, the Wolf, held items, team-colour swaps and any art without a ruled recipe.

## Open questions
1. (closed, DSK 2026-12-03) OQ4: clip names are `idle-down`, `idle-up`, `idle-right`; `from` and `shadow` stay in the manifest only; F3b must not write them into AssetMeta. See Ruling 8.
2. (closed, UX 2026-12-03) The Cleric keeps `noMirror` (the staff comes with the walks). Left cells and held items are ART2b4. The visor T with no skin, and the other units' shapes and colours, are accepted. Faces, the plume and the shield go to the eye-pass gate. The Knight's tabard is Ruling 6 (UX 2026-12-03 02:15).
3. (CEO eye pass, at the gate) The look: faces are small at 32 px, side heads show mostly hair, and the recipe knight has no plume or shield next to ART1d3's. The EA's box sheets (idle, silhouettes, knight5 next to the recipe knight) are a preview only.
