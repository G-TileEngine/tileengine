# step-art2-cleric-neck: the Cleric's neck under UX's neck rule: the collar deleted, the robe raised to the chin and sloped to the shoulders (ART2 gate look rework after the CEO's idle eye pass; not ART2b4)

Step id: step-art2-cleric-neck          Revision: r1 (EA kit, 2026-12-03)
Repo: https://github.com/G-TileEngine/tileengine (you push only your own step branch; see Delivery)
Base commit: main at **`0d62cef9316b4e3e32be55cb2d7d11aa0e68061b`** (tree `e16c7cdaa932a71bb5930f69812d9420e8726596`). This is ART2b3's merge `c008199510063c9d86112f4c1f86cd7733b9ff60` (PR #132, tree `54ceb69fa7f76c5f6c9d68ab805d85b8f7b66526`) plus the docs-only QA r1 review, the ART2b3 record, README row 52 and the QA record review. Once Chief Of Staff has pushed this guide and the kit folder to main (docs and handoff only), branch from that kit-push commit; it is code-equal to `0d62cef9`.
Branch: step/step-art2-cleric-neck-r1-chatA, from the kit-push base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art2-cleric-neck-r1-chatA`. Push that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions. The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art2-cleric-neck/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- The CEO's idle eye pass, 3 Dec 13:15 London (via Chief Of Staff): **not a pass**. UX's look response (r2, 13:23 London; sha256 `6fb8825b958ee2f29136d99ea7e278480241d9b5a2d89074d0b5045e8fc199ef`), § 1 "Cleric neck (must-fix, the only unit change he named)". This step is that fix and nothing else from the look.
- ART2b3's guide (`docs/maker/steps/step-art2b3-wolf.md`, sha256 `cb16001c…f5ac`), ART2b2's (`docs/maker/steps/step-art2b2-folk.md`), ART2b1's, ART2a's and every ART1 guide. All their rulings stand, in particular ART2b2's Rulings 3–5 (garments, draw order, pixels), 8 (the unit row; DSK's OQ4 answer), 13 (`or()`) and 14 (ramp throws), and ART2b3's Rulings 2 (the rig) and 9 (A3a).
- The palette, `tools/art-bake/palette.json`: the Cleric's existing ramps only (`wall`, `skin`, `hair`, `leather`). No new ramp, no colour literal in `recipes/`.
- Format: read only. Nothing in `src/**`; nothing game-specific outside `tools/art-bake/`.
- This step's kit: `handoff/steps/tests/step-art2-cleric-neck/` (9 files plus `SHA256SUMS`, sha256 `1b36c7e937d756ece5d1797720da2fb35019b24f5155d8e04eb56022c69ade6c`).
Read first: `tools/art-bake/recipes/folk.ts` (the `CLERIC` rows) and `tools/art-bake/body.ts` (`slabHit`, `unitView`'s line rule; read only). Then the kit's `ref/ref-art2-cleric-neck.py` (which runs ART2b2's and ART2b3's ref painters unchanged with the Cleric's new rows) and the three test files.

Kit: r1, 2026-12-03. Trial commit `5bc308edc26850c9692655a1e374b20c14cf584e` on `0d62cef9` (tree `e113faa2df6f2f9ece5088dd60272843cac159bd`). It was checked on a fresh GitHub clone at `0d62cef9`, where the trial patch applies with `git am` and gives that tree.
- Green: **1268 pass, 0 fail** (base 1264), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- Plants: **8/8** caught. Every earlier set is still caught: ART2b3's 35/35, ART2b2's 69/69 (F10 retired, Ruling 8), ART2b1's 38/38, ART2a's 34/34 (A10, A25 retired), ART1e's 40/40, ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.
- One committed PNG moves (`cleric-32.png`); the other 9 are byte-identical (A3a table, Ruling 6). The bake is unchanged (manifest hash `7ae71cfa…`).
- The Knight, Archer, Villager, Merchant and Wolf are call-for-call equal to the base's (`gen/equiv-art2-cleric-neck.ts`, 67 cases, 0 diffs: joints, mannequins, every view, sheet and black fill, rows dropped, the pack's other 9 rows and images).
- Counted: **98** lines (limit 400). `pack-manifest.json` is generated and isn't counted.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After this step, the Cleric's head sits on its robe in all three idle cells (front, back, side) at 1x in the 36 × 48 cell, as UX's neck rule asks: the independent cream yoke (`collar`) and the dark square under the chin are gone; the robe's neckline rises to touch the chin outline, no wider than the jaw, with no neck skin showing; the robe's shoulders slope up beside the jaw with no flat shelf and no second outline between the head and the garment; on the back the hair overlaps the nape over the robe with no square collar; on the side the jaw meets the robe with no gap pixel. The Cleric keeps its A-line robe, its sleeves (arms covered), its boots (only the feet show) and its hair. `node tools/art-bake/pack.ts` rewrites `pack/cleric-32.png` and the Cleric's manifest row; nothing else in the pack, the bake or the other units moves.

## Where step-art2-cleric-neck sits (placement card)
1. No screen: a bake recipe and its output. Lives at: nothing in the app · tap path: none.
2. Changes or replaces:
   - `tools/art-bake/recipes/folk.ts`: the `CLERIC` rows only (the collar row deleted, the robe row's `lv`);
   - 1 committed PNG (`pack/cleric-32.png`) and the manifest, both written by `pack.ts`;
   - ART2b2's and ART2b3's tests (their Cleric and silhouette pins only, by ruling) and one new test.
3. Seen at once: nothing.
4. Data path:
   - writes `tools/art-bake/pack/cleric-32.png` and `tools/art-bake/pack-manifest.json` (committed);
   - read by Test/play: nothing yet (F3b);
   - demo data: unchanged;
   - pictures: the Cleric's idle sheet (108 × 48).
5. Usable on landing: no screen.
6. Proof: the shipped test's neck-rule pixel checks on all three cells and its pin against `ref/ref-art2-cleric-neck.py`; ART2a's master-copy test on the 10 PNGs.

## Rulings
1. **Scope (CEO idle eye pass 13:15 London; UX look § 1 and Order 1).** This is the ART2 gate look rework, a round of the eye, **not ART2b4** and **not a plan row: no plan update**. It changes the Cleric's rows only. Kept as they are: the Wolf, the other four humanoids (Knight, Archer, Villager, Merchant), the house, pond, grass, path and cobble. Not here: the walks (ART2b4), the robe-family stills of the other four with their magic tells (UX look § 2; a later stills kit), the Cleric's floating orb (that stills kit), and the rock, bloom and tree look fixes (UX look §§ 3–5; **they wait for their own terrain kit**). The Wolf's shadow, the Knight's tabard and the silhouettes are not reopened as questions; **ART2b3's open question 1 (the Wolf's shared shadow) stays open**, and keep-shared stays UX's 06:16 fallback, not a ruling.
2. **UX's neck rule (all three facings; must hold at 1x in the 36 × 48 cell).** Quoted from the UX look:
   - Delete the independent yoke rectangle and the dark square under the chin.
   - The robe's neckline rises to touch the chin outline. The opening is a shallow round or V, no wider than the jaw, with at most 1 px of neck skin inside it.
   - The robe's shoulders slope up beside the jaw. There is no flat shelf and no second outline between the head and the garment.
   - On the back, the hair may overlap the nape. There is still no square collar under the head.
   - On the side, the jaw meets the robe with no gap pixel.
   UX: "This becomes the neck rule for every humanoid." **It is recorded here for the later robe-family stills kit and is not applied to the other four in this step** (their rows, pins and sheets don't move).
3. **What was wrong (base `0d62cef9`, measured on ART2b3's `art2b3-lineup-1x.png`, 216 × 144 = 6 columns × 3 rows of 36 × 48 cells; the Cleric is column 2; front row 0, back row 1, side row 2).** On the front, ignoring the backdrop `118,134,104`: y13 x17–18 are skin `184,120,78` with the outline `90,50,32` at x15–16 and x19–20 (the chin); y14 x17–18 are `74,58,40` (the `wall` ramp's darkest step; the square below the neck) with neck skin beside them; y15–16 are the cream yoke `228,211,174` / `242,230,198`, its own outlined rectangle. The back has the same y14–16 yoke under the hair. Cause, in `CLERIC.rows`: the robe slab's top level was world y 35.8 (`[35.8, 5.8, 3.8]`), which leaves the neck bare under the chin (the head joint is `[0, 45.6, 0.6]` with `ry` 5.6, so the chin is world y 40, pixel y13 at `SCALE` 0.8 with the foot at (18, 46)); and the `collar` row (an `ell` at the head, `dy` −8.4, 4.6 × 2.2, `rz` 4, `cast: true`) drew the independent outlined yoke over it.
4. **The Cleric's rows (the fix; `recipes/folk.ts`).** Exactly these five rows, in this order (Interfaces): `boots` (unchanged), `robe` (new `lv`), `sleeves` (unchanged), `hair` and `hairback` (unchanged). The `collar` row is **deleted** (no dummy collar).
   - The robe's slab `lv` is `[[40, 2.6, 3.6], [37, 6, 4.4], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]]` (each level is [world y, front half-width, side half-depth]). Its last three levels are the base's; the base's top level `[35.8, 5.8, 3.8]` is replaced by two.
   - **Top `[40, 2.6, 3.6]`:** world y 40 is the head's bottom (45.6 − 5.6), so the robe's first pixel row is y14 (world 39.375), directly under the chin row y13 (world 40.625), and it covers none of the head. At y14 its half-width is about 3.3, so it spans x15–20 in the front and back (the jaw, x16–19, plus 1 px each side) and its half-depth about 3.8 spans the jaw in the side.
   - **`[37, 6, 4.4]`:** the shoulders slope out from the jaw by 1 px per row each side (front widths with the outline: 8, 10, 12 px at y14, 15, 16) down to the base's shoulder level `[33.6, 7.6, 4.6]`, where the sleeves start (y17). No `gap`, `notch` or `oz` is used.
   - The robe stays `wall:5`, layer `outer`, not `cast`. The A-line holds (ART2b2's "robe widest at the hem"); the arms stay covered and only the feet and hands show, as before.
5. **The line rule is unchanged, and why one line under the chin is the rule's single outline.** `unitView` (ART2b2 Ruling 5) gives a part's pixel its darkest step where it borders an **earlier** part of another row. The robe (layer outer) is drawn after the head (the mannequin, layer body), so the robe's top pixels under the chin (y14 x16–19 in the front) take `wall`'s darkest step `74,58,40`: that is the robe's neckline, the one outline between the head and the garment. The head's own chin pixels above it keep their fill (y13 x16–19 `220,160,112` / `184,120,78`; no chin line, because the robe is later), the jaw's outline `90,50,32` stays at x15 and x20, and the robe's outer outline runs from there down the sloped shoulders. On the back, the hair (layer hat, later than the robe) takes its own darkest step on its bottom row and the robe's top row under it keeps its fill: no line of the robe's own under the head. No shared code moves: not `body.ts`, `BIPED`, `mannequin`, the joints, `SK`/`SCALE`/`CELL`, the Shape/Garment/Unit types or the line rule. (Open question 1 asks UX to confirm the neckline line at the eye.)
6. **A3a (committed PNGs and manifest lines).** One committed PNG moves, `cleric-32.png`; the other 9 are byte-identical to the base. The manifest changes on exactly the Cleric asset's 3 lines that describe its PNG: `rgbaSha256`, `pngSha256` and `bytes`. `script.sha256` is unchanged (`pack.ts` is not edited). The bake hash stays `7ae71cfa…`.

   | File | sha256 (file) | RGBA sha256 | Change |
   |---|---|---|---|
   | `tools/art-bake/pack/ground-32.png` | `ce5672570095de2200552576acb8a8816f14f7c3984bd4ad043f92d21da947ba` | `3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89` | unchanged (byte-identical) |
   | `tools/art-bake/pack/oak-400-32.png` | `232b222a3db18fc4e36860a93e21aa9b69d28bc30d40237035473f293eafbc19` | `43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0` | unchanged (byte-identical) |
   | `tools/art-bake/pack/oak-417-32.png` | `864da076217222007d4634fd6b319c8acb31df309cd1e0d230be3238c40bfb11` | `55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93` | unchanged (byte-identical) |
   | `tools/art-bake/pack/house-red-32.png` | `4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c` | `08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270` | unchanged (byte-identical) |
   | `tools/art-bake/pack/knight-32.png` | `1bf1c2e496c69de7a7de39da031b8201dd13cded20b45a6db522a16cad21eb21` | `93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff` | unchanged (byte-identical) |
   | `tools/art-bake/pack/archer-32.png` | `d4fdf294e7d92830b3617a4d1bd9f01fd46fb5bac9743adb026d8f362af44356` | `503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7` | unchanged (byte-identical) |
   | `tools/art-bake/pack/cleric-32.png` | `3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5` | `e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0` | **rewritten** (704 bytes; base `b4538797…`, 726 bytes, RGBA `3dafab77…`) |
   | `tools/art-bake/pack/villager-32.png` | `8653b9b592ed9202ce64124264257c4da9aedf34f6ca63e83adc3f500c4ebc9b` | `ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f` | unchanged (byte-identical) |
   | `tools/art-bake/pack/merchant-32.png` | `f312807f0567d90ba9098280b80e2eece35a84e12f9f86ca47714fd6e43fd6e1` | `a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5` | unchanged (byte-identical) |
   | `tools/art-bake/pack/wolf-32.png` | `d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f` | `a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946` | unchanged (byte-identical) |

   Manifest diff (the Cleric asset only):
   ```diff
   -   "rgbaSha256": "3dafab77e6a4d4af2e9590d65535326c4f079802475b725c65caad52c35d4e89",
   +   "rgbaSha256": "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0",
   -   "pngSha256": "b4538797826a9b5e95eeb1ac4960b0a580445d5f522541a043de9a108a5bbe5e",
   -   "bytes": 726
   +   "pngSha256": "3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5",
   +   "bytes": 704
   ```
7. **Tests changed by ruling (pins only).** The Cleric's sheet changed, so `tests/tools/art2b2-folk.test.ts` changes on 2 lines (`PINS.cleric` and `SILHOUETTES`, the 5-unit black-fill sheet) and `tests/tools/art2b3-wolf.test.ts` on 1 line (`SILHOUETTES6`, the 6-unit sheet). Every other assert in both files stays, and the Knight's, Archer's, Villager's and Merchant's `PINS` and the Wolf's `PIN` stay. The silhouette hashes move only because the Cleric's mask moved: the other four units' and the Wolf's black-fill cells are byte-identical (equivalence check). The kit carries both files; copy them verbatim. The historical kits' expected files (`step-art2b2-folk/ref/expected/`, `step-art2b3-wolf/ref/expected/`) are records of their steps and are **not** edited.
8. **ART2b2's plant F10 is retired.** F10 ("no shadow under the collar", anchor ``name: "collar", layer: "outer", ramp: "wall:5", cast: true,``) planted on the collar row, which this step deletes. It is retired in the same class as ART1a's P11, P12, P23 and ART2a's A10, A25: `handoff/steps/tests/step-art2b2-folk/plants-art2b2.py` is not edited (it is a kit file); the anchor check lists F10 as an expected bad (`bad 6`), and the ART2b2 sweep runs without it (69/69):
   `python3 -c "p='handoff/steps/tests/step-art2b2-folk/plants-art2b2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"F10 ')); exec(compile(s, p, 'exec'))"`
   Do not keep a dummy collar to satisfy it.
9. **The bake is unchanged.** No change to `bake.ts`, `RECIPES` or their manifest. `node tools/art-bake/bake.ts /tmp/b 32 48` prints the same 26 lines and hash `7ae71cfa…`.
10. **Law 12.** `grep -rnI '??' tools/art-bake` shows the base's 8 lines. ART2b2 Ruling 13 stands (`or()` only for the type-optional Shape fields `gap`, `oz`, `t0`, `t1`, `dz`, `rz`). The Cleric's numbers are this guide's (they are the ref's).

## Files
| File | Change |
|---|---|
| `tools/art-bake/recipes/folk.ts` | Ruling 4: the `CLERIC` robe row's `lv` and the `collar` row deleted (nothing else) |
| `tests/tools/art2b2-folk.test.ts` | exactly the 2 lines in Existing tests changed by ruling |
| `tests/tools/art2b3-wolf.test.ts` | exactly the 1 line in Existing tests changed by ruling |
| `tests/tools/art2-cleric-neck.test.ts` | new, the shipped test verbatim |
| `tools/art-bake/pack/cleric-32.png` | rewritten by `pack.ts` (binary, count 0) |
| `tools/art-bake/pack-manifest.json` | rewritten by `pack.ts` (**generated, not counted**) |

## Size
Counted = `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'`, added + deleted.

| File | Trial counted | Cap |
|---|---|---|
| `tools/art-bake/recipes/folk.ts` | 3 | 3 (exact) |
| `tests/tools/art2b2-folk.test.ts` | 4 | 4 (exact) |
| `tests/tools/art2b3-wolf.test.ts` | 2 | 2 (exact) |
| `tests/tools/art2-cleric-neck.test.ts` | 89 | 89 (exact) |
| 1 PNG | 0 | 0 |
| **Total** | **98** | **98** (the caps' sum; limit 400) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/recipes/folk.ts: CLERIC (no export changes; every other unit, helper and line unchanged)
export const CLERIC: Unit = { name: "cleric", from: "new (UX)", w: 0.88, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
  boots("leather:3"),
  { name: "robe", layer: "outer", ramp: "wall:5", shape: { k: "slab", lv: [[40, 2.6, 3.6], [37, 6, 4.4], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]] } },
  tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),
  ...hair("hair:3"),
]};
```
No other export changes anywhere. Write the Plant anchors verbatim.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
`tests/tools/art2b2-folk.test.ts` (Ruling 7) changes on 2 lines; the result has sha256 `0dc07f43ffa3a64b3fa57de9fa04af7694bf8b14a555cf286a44c8310da964a0` and is in the kit as `tests/tools/art2b2-folk.test.ts`; copy it verbatim:
```diff
-  cleric: "3dafab77e6a4d4af2e9590d65535326c4f079802475b725c65caad52c35d4e89",
+  cleric: "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0",
-const SILHOUETTES = "dcb628f708773a57c1b20d9a5d7b082414914182b8f751edddfdd387f56dd1c1";
+const SILHOUETTES = "e837fcc0db6f00a68addc9c6b816f0ef03f925c33139c734a869f9640d5d9b4c";
```
`tests/tools/art2b3-wolf.test.ts` (Ruling 7) changes on 1 line; the result has sha256 `c2ebc39eda7913e60cbbc7d1f32905a8040c9624ebbb4099d6c2e9f47cc82c19` and is in the kit as `tests/tools/art2b3-wolf.test.ts`; copy it verbatim:
```diff
-const SILHOUETTES6 = "22a49dce1251ad6111f2199474cbcc18b450bcd2825a7be96c5824ce1ccbabc5";
+const SILHOUETTES6 = "452761ca5d09922779c959c7e67652b2ada987f8b249356c2e05e17b042ee8b5";
```

## Tests that prove it is done
Copy `handoff/steps/tests/step-art2-cleric-neck/tests/tools/art2-cleric-neck.test.ts` to `tests/tools/art2-cleric-neck.test.ts` **verbatim** (sha256 `f4e3510a66714f81d4b623a05bd65a8ecd7836e2c27f0b3c6e49a748a4eda654`, 89 lines). It reads the three 1x cells from `colourise(unitView(CLERIC, view))` and classifies each pixel by ramp (`skin`, `wall`, `hair`; darkest step = a line or outline). The chin row is the row above the robe's top at the cell's middle columns (x17, x18); the jaw is that row's head pixels. 4 tests:
- "the Cleric's idle sheet matches the ref under the neck rule: front, back and side cells of 36 x 48, and the other four humanoids keep their rows" (the sheet's RGBA sha256 `e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0`; the rows are boots, robe, sleeves, hair, hairback: no collar)
- "UX's neck rule, front, back and side at 1x: the robe's neckline touches the chin outline, no dark 2 px block and no gap pixel under the chin" (the chin is row 13 in every view; every pixel under the jaw is robe; no pair of darkest-step pixels under the chin with skin on both sides)
- "UX's neck rule, front, back and side at 1x: at most 1 px of neck skin in the opening, and no yoke (no second outline inside the robe under the head)" (skin in the 4 rows under the chin, jaw ± 2 px: at most 1; no robe line pixel with robe on its left and right and robe fill above)
- "UX's neck rule, front and back at 1x: the robe's opening is no wider than the jaw and its shoulders slope up beside the jaw (no flat shelf)" (the neckline row at most the jaw + 2 px; each of the next 2 rows wider than the one above; the front jaw with its outline is x15–20)
On the base, the pin test and the first two neck-rule tests fail (front: neck skin, not robe, under the jaw at y14 x15; 4 px of neck skin under the chin); plant N1 shows the yoke check alone catches the collar; the slope test passes there too (the base's yoke widened row by row), so the slope check guards the fix, not the old defect. Floor: **1264 + 4 = 1268**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py` (sha256 `a5ce79e77ad49682d4ca4f70579d15ca39448ab5bbd2c6c98b6c3f979a9be03d`, 39 lines), run from the repo root on a clean step-art2-cleric-neck tree: **8/8 caught**.
- N1 puts the collar (the yoke) back; N2 drops the neckline a row under the chin; N3 makes it a flat neckline wider than the jaw; N4 thins it in the side view (a gap pixel); N5 takes away the shoulders' slope up to the jaw. Each of N1–N5 is caught by the shipped test's neck-rule pixel checks alone (with the pins skipped), not only by the pins.
- M1 and M2 hit the manifest's Cleric asset (its pixel hash and its file hash), caught by ART2a's master-copy test.
- Q1 is a law-12 `??` plant, caught by ART1c1's `??` fence test.

Code plants run with ART2a's master-copy test skipped (`--test-skip-pattern "master copy"`), so the shipped tests have to catch each one themselves; TESTS are `art2-cleric-neck`, `art2b3-wolf`, `art2b2-folk` and `art2-pack`. The script asserts that no anchor is a substring of another.

Every earlier set has to catch all its plants: ART2b3's 35/35, ART2b2's 69/69 without its retired F10 (Ruling 8, the command there), ART2b1's 38/38, ART2a's 34/34 without its retired A10 and A25 (`python3 -c "p='handoff/steps/tests/step-art2-pack/plants-art2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"A10 ') and not l.startswith(' (\"A25 ')); exec(compile(s, p, 'exec'))"`), ART1e 40/40, ART1d3 32/32, ART1d2 30/30, ART1d1 31/31, ART1c2 24/24, ART1c1 34/34, ART1b1 38/38, ART1b2 18/18 and F2b 25/25. ART2b2's F9 (``[1.6, 14.5, 8.4]``, the robe's hem) and Q2 stay verbatim in `folk.ts`.

## Plant anchors (quoted exactly; each appears exactly once in its file, and none is a substring of another)
- `tools/art-bake/recipes/folk.ts`: ``tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),`` · ``lv: [[40,`` · ``[[40, 2.6,`` · ``2.6, 3.6]`` · ``[37, 6, 4.4]`` · ``name: "robe", layer: "outer", ramp: "wall:5",``
- `tools/art-bake/pack-manifest.json`: ``"rgbaSha256": "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0"`` · ``"pngSha256": "3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5"``
- ART2b3's 35, ART2b2's 69 (all but F10), ART2b1's 38, ART2a's anchors other than A10 and A25, and ART1e's 40 stay verbatim.

## Example
`node tools/art-bake/pack.ts` prints:
```
pack/ground-32.png 512x1056 3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89
pack/oak-400-32.png 50x69 43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0
pack/oak-417-32.png 46x64 55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
pack/knight-32.png 108x48 93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff
pack/archer-32.png 108x48 503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7
pack/cleric-32.png 108x48 e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0
pack/villager-32.png 108x48 ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f
pack/merchant-32.png 108x48 a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5
pack/wolf-32.png 108x48 a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946
```
It leaves `git status` clean on a committed tree. Only the Cleric's line differs from the base's (`3dafab77…` before). `node tools/art-bake/bake.ts /tmp/b 32 48` prints the same twenty-six lines as on the base and keeps `"hash": "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0"`. The kit's `ref/expected/cleric-32.png` pixels equal the committed `tools/art-bake/pack/cleric-32.png`'s; `ref/expected/silhouettes-32.png` and `silhouettes6-32.png` are the 5- and 6-unit black-fill sheets.

The Cleric's 1x cells after the fix, rows y12–17, columns x12–23 (`.` empty; `S` skin fill, `s` skin outline `90,50,32`; `W` robe fill, `w` robe line or outline `74,58,40`; `H` hair fill, `h` hair outline):
```
     front         back          side
y12  ..sSSSSSSs..  ..hHHHHHHh..  ..sSsSSSSs..
y13  ...sSSSSs...  ...hhhhhh...  ...hHsSSs...
y14  ..wWwwwwWw..  ..wWWWWWWw..  ..wWwwwwWw..
y15  .wWWWWWWWWw.  .wWWWWWWWWw.  ..wWWWWWWw..
y16  wWWWWWWWWWWw  wWWWWWWWWWWw  .wWWWWWWWWw.
y17  wWWWWWWWWWWw  wWWWWWWWWWWw  .wWWWWWWWWw.
```

## Decisions note: what to name
- Nothing new to name. The Cleric's numbers are this guide's.

## What QA checks
- The Files list and nothing else (`git diff --name-only <base>`, plus `handback/**`). `pack-manifest.json` is excluded from the count.
- `node tools/art-bake/pack.ts` rewrites the 10 PNGs and the manifest byte for byte (`git status` stays clean); the 9 other PNGs are byte-identical to the base and the manifest diff is the 3 Cleric lines (A3a, Ruling 6).
- The ART2b2 and ART2b3 test diffs are exactly the lines above. ART2a's, ART2b1's and ART1e's tests are unchanged and passing.
- `folk.ts`'s diff touches only `CLERIC.rows` (the robe's `lv`, the collar row). Nothing in `body.ts`, `pack.ts`, `quad.ts`, `recipes/wolf.ts` or `src/**` moves; nothing in `src/**` names the bake.
- The shipped test's neck rule reads the same as Ruling 2 (QA may plant a yoke, a 2 px dark block, a side gap or a square back collar and see it fail).
- That nothing reads `ref/` at test time.

## Do not touch
- `tools/art-bake/body.ts` (including `BIPED`, `mannequin`, the joints, `SK`, `SCALE`, `CELL`, `VIEWS`, the Shape/Garment/Unit types and the line rule), `pack.ts` (its source; running it is required), `quad.ts`, `recipes/wolf.ts`, `bake.ts`, `blocks.ts`, `ground.ts`, `palette.ts`, `palette.json`, `png.ts`, `rng.ts`, `sprite.ts`, `stamps*.ts`, every other file under `recipes/`, `package.json` and `.gitignore`. In `folk.ts`: the helpers, the other four units, `FOLK`, and the Cleric's unit fields, boots, sleeves and hair. No DSK format rev; no per-facing field.
- Every earlier test except the 3 pin lines above. `src/**`, tools/maker, tools/play-stage, tools/export, tools/apk, tools/pixel-suite, the root package.json or package-lock.json, docs/maker/**, data/, fixtures/, any smoke, any kit folder, painter-proto and ui-shell.
- No dependency. No file under `handoff/`. No committed PNG outside `tools/art-bake/pack/`. No Math.random, Date, performance or getRandomValues in tools/art-bake.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1268** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors.
- [ ] The three test files are byte-identical to their listed sha256, and every plant script above catches every plant (ART2a's and ART2b2's as ruled).
- [ ] `node tools/art-bake/pack.ts` prints the 10 lines in Example and leaves the tree clean. `node tools/art-bake/bake.ts /tmp/b 32 48` prints the base's lines and hash. `cd handoff/steps/tests/step-art2-cleric-neck/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the files in Files (plus `handback/**`).
- [ ] Each file is within its cap, and the total is at most **400** counted lines, `pack-manifest.json` excluded (trial 98).
- [ ] `grep -rnI '??' tools/art-bake` shows only the 8 allowed lines (law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script; ART2a's and ART2b2's as ruled), § Port check (the 10 pack lines, the 9 other PNGs byte-identical, and the bake lines and hash, unchanged), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- **ART2b4** (the walks, left cells, held items): not started; UX's walk notes (feet, hem and cloth tricks; no full leg or arm cycle under a garment) wait for its scoping.
- **The robe-family stills** (UX look § 2): the other four humanoids in the robe family with their tells (Knight none, Archer the hood, Villager a pointed magic hat, Merchant a floating book), the Cleric's floating orb, and the neck rule (Ruling 2) applied to every humanoid; then the CEO's eye again. Its own kit.
- **The terrain look fixes** (UX look §§ 3–5): the rock flattened to the house's language, the flower bed (bloom) on the lawn's grass, the oak's own crown. Their own kit, so the units aren't blocked.
- ART2b3's open questions 1–3 stay open (not reopened here). ART2b1 r1 L64 (the stoneCell/rockCell bake cost); ART1a's P11 and F1's plant script fail on the base, as before. DSK's three F3b points (plan L161). `linspace(a, b, 1)`, the four smokes' trailing spaces and the maker UI carries: still open.

## Out of scope
- Any screen, project, format, play or maker change. Any other unit's look, walks, held items, magic props, team-colour swaps and any art without a ruled recipe.

## Open questions
1. (UX, at the eye) Under the chin the robe's top row takes the `wall` ramp's darkest step `74,58,40` where it touches the head (front and side x16–19 at y14; Ruling 5): it is the single line between the head and the garment, as wide as the jaw, joined to the robe's sloped outline, with the chin's fill above it. The line rule draws it for any garment that touches skin, so no rows-only change removes it. Does it read as the neckline (as the trial intends), or does UX want the chin itself to carry the line (that would be a shared line-rule change, a later kit, not this one)?
