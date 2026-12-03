# step-art2b1-terrains: the pack's ground to six terrains: stone (walkable cobbles), rock (a blocking outcrop) and a bloom bed, procedural from the paint ramps, appended to the ground sheet and pack-manifest.json, plus ART2a's carries (maker overhaul plan ART2, part b1)

Step id: step-art2b1-terrains          Revision: r1 (EA kit, 2026-12-02)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main at **`7f10d5d1557d346c2dea172720b02e44d1104a5a`** (tree `23abee22c4b0626db95fe37c50eaba76eef83cd7`): ART2a's merge `7691a9a2652b23019241f62d2a9ab8ee4b5d820b` (PR #129, tree `cfdfb947`) plus the docs-only ART2a record, README row 49, QA r1 review and QA record review.
Branch: step/step-art2b1-terrains-r1-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art2b1-terrains-r1-chatA` (that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions). The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art2b1-terrains/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` (plan r9a, sha256 `a688e5ef…f29b`): **L80** (the ART2 row: six ground tiles with edges … art scripts 200–300), **L157** (ART2's committed PNGs are the master copy), **L158–L162** (§ (g): blob47, DSK's three F3b points, the CEO's 390 px gate), **L176** (`tools/art-bake/pack-manifest.json` is generated and doesn't count).
- `docs/maker/data/project-format.md` (sha256 `7d89c4f4…b06e`) §6.2 and §6.2.2 (sheet layout v1: row-major, terrain → variant → mask → frame; `blob47` = the 47 masks ascending; no autotile is one mask); L59: **`wall-block` is the canonical blocking wall**, `path` and `dirt` the walkable built-ins (setup-format r15 §2.9.3, §12.5 L45 — "L45" is the setup-format request label, not a catalogue line).
- The catalogue's built-in tile types (`data/templates/demo.tileproj/catalogue/slice.json`): `floor` (L2901: open), `wall-block` (L3021: not open, push can't enter), `path` (L3031: open, not buildable). (ART2a's guide called path "the built-in L45 type"; L45 is the setup-format §12.5 label above, the catalogue entry is L3031.)
- `handoff/dsk-rulings/2026-11-28-art1-palette-addendum.md` (sha256 `e976ce91…3259`) **A3**: the paint key `bloom` maps to the palette ramp `petal_pink` (3 steps). `handoff/dsk-rulings/2026-11-27-art-f3.md` (sha256 `e4d35f66…5845`) A2: masks are computed by F3b's brush, never stored.
- ART2a's guide (`docs/maker/steps/step-art2-pack.md`, sha256 `eea97d4d…3f3f`) and every ART1 guide: all their rulings stand except where Ruling 9 retires two ART2a plant anchors. QA's ART2a r1 review (`docs/qa/step-art2a-r1-review.md`, sha256 `8e2f1567…9158`) L35 and L42–L44 and the ART2a record (`docs/rebuild/step-art2a.md`, sha256 `881082f1…77fe`) L77 and L111 give this step's carries (Ruling 8).
- Format: read only. Nothing in `src/**`; nothing game-specific outside `tools/art-bake/`. No app, maker, play, export, data or fixture change: F3b brings the pack in.
- This step's kit: `handoff/steps/tests/step-art2b1-terrains/` (6 files plus `SHA256SUMS`, sha256 `e84cf2f5a8dc70891a73bd149c34ef53c29987a47053dea3aa8d12a6f255e2d9`).
Read first: `tools/art-bake/ground.ts` (ART1e + ART2a), `tools/art-bake/pack.ts` (ART2a); then the kit's `ref/ref-art2b1.py`, which is the exact spec of the three terrains and the sheet, and the two test files.

Kit: r1, 2026-12-02. Trial commit `d98a1c795ec800ec183f03e5dc4ca89917845b68` on `7f10d5d1` (tree `40842a50a0783a801da454d88d3a47a2a31a8f8b`). Checked on a fresh GitHub clone at `7f10d5d1`: the trial patch applies with `git am` and gives that tree. Green **1249 pass, 0 fail** (base 1244), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053). Plants **38/38** caught; ART2a's 34/34 (its 36 less the 2 anchors Ruling 9 retires), ART1e's 40/40, ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25 still caught. The bake is unchanged (manifest hash `7ae71cfa…`). ground.ts and pack.ts are call-for-call equal to the base's for every ART1e and ART2a call, and the sheet's first 416 cells keep their pixels (2212 cases). Counted **194** lines (limit 202), `pack-manifest.json` generated and not counted.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After ART2b1, `node tools/art-bake/pack.ts` writes a ground sheet with six terrains: ART2a's grass, path and pond, then **stone** (a walkable plaza of staggered cobbles with a curb, the 47 blob edge masks onto grass), **rock** (a blocking outcrop: a lit, cracked top, a darker south face and a cast shadow on the grass, 47 masks) and **bloom** (a flower bed of `petal_pink` blossoms on a leafy ground, one mask like grass). All three are drawn in code from the paint ramps with ART1e's noise and edge shapes; no new art source, no `fl_*` ramp. The cells append after pond, so every ART2a cell index stays. ART2a's carries are done. Nothing changes in the app.

## Where step-art2b1-terrains sits (placement card)
1. No screen: a bake script and its output. Lives at: nothing in the app · tap path: none.
2. Changes or replaces: `tools/art-bake/ground.ts` (three terrain cells), `tools/art-bake/pack.ts` (three sheet rows, carries), the committed sheet and manifest, ART2a's test (by ruling) and one new test.
3. Seen at once: nothing.
4. Data path: writes `tools/art-bake/pack/ground-32.png` and `tools/art-bake/pack-manifest.json` (committed) · read by Test/play: nothing yet (F3b) · demo data: unchanged · pictures: ground-32 (now 33 rows).
5. Usable on landing: no screen.
6. Proof: the shipped test's pins against `ref/ref-art2b1.py`; ART2a's master-copy test (unchanged) on the new sheet.

## Rulings
1. **ART2b splits (EA ruling; UX agreed 2026-12-02 22:19–22:20 London).** ART2b runs as four parts and a gate: **ART2b1** (this step) the three terrains; **ART2b2** a body + garment layer recipe, bake-side only (`tools/art-bake/`; nothing in `src/core` or `src/sim`), with the idles (front, back, side) of the 5 humanoids (Knight, Archer, Cleric, Villager, Merchant) and a 32 px black-fill silhouette sheet, knight5 re-made through the recipe as the eye reference; **ART2b3** a quadruped rig and the Wolf's idle (front and side as a fallback if it runs large); **gate**: the 6 idles and the silhouette sheet go to the CEO's eye pass via CoS before any walk; **ART2b4** the walks (4 directions × 4 frames × 150 ms, contact/pass/contact/pass, idle = frame 0; may split by unit). Each part keeps the plan's 200–300 art-script size; the EA may re-split a later part in its kit if its trial runs over.
2. **The six terrains (EA ruling; plan L80 "six ground tiles").** grass, path, pond (ART2a) + stone, rock, bloom: the three paint keys ART1e left unused besides `dirt` (`PAINT_SOURCE`; `rock` reads the `stone` ramp, `bloom` reads `petal_pink`, DSK A3). The `fl_*` ramps stay bake-only (the ART1e flower stamps).
3. **Sheet order and indexes.** Terrains in order: `grass`, `path`, `pond` (offsets 0, 2, 49, unchanged), then `stone` (1 variant `stone`; the 47 `BLOB47` masks ascending; 1 frame; offset **425**), `rock` (1 variant `rock`; 47 masks; 1 frame; offset **472**), `bloom` (1 variant `bloom`; 1 mask, 255; 1 frame; offset **519**). 520 cells, **33 rows**, 512 × 1056 px, 16 columns; the **8** unused cells (520–527) are transparent. ART2a's cells 0–424 keep their pixels; rows 0–25 (cells 0–415) are byte-equal to ART2a's sheet.
4. **The brush's index (DSK F3b point 2, for the brush that comes in F3b).** A paintable cell is `offset + (variant × masks + mask ordinal) × frames`, i.e. frame 0; `tileProps` keys only those cells (2 + 47 + 47 + 47 + 47 + 1 = **191** entries). Frames > 0 are reached only through `clips` (pond). Unchanged from ART2a's Ruling 4/6; the shipped test checks it for all six terrains.
5. **Logic types (EA ruling; catalogue built-ins).** `stone` → `floor` (walkable plaza), `rock` → `wall-block` (blocking: the canonical wall, project-format L59), `bloom` → `floor` (a bed you walk over, like grass's flowers; Open question 1). No `anim`, no new clips (still the 47 pond clips).
6. **How each is drawn (the exact spec is `ref/ref-art2b1.py`; pins hold to the byte).** All three use ART1e's `h`, `pfbm`, `pv`, `holes` and `band`, the tile context and its `k` scale, so 48 px is the same picture at 1.5×.
   - **stone:** edge shape as path's (`holes(mask, u, v)` plus a small per-pixel jitter): inside by more than 0.06 → **cobbles**: rows of 8 base px, every other row offset by 4, each stone an 8-px cell with a jittered half-size `3 + 0.6·h` and cut corners (`ex + ey > 1.6·sz` is mortar); mortar is dark (`0.2 ± 0.08`), stones `0.56 ± 0.11` with top-left light (`lit`), a 16-px fbm wash and fine grain, and a darker rim on their unlit lower-right; the 0.06 band at the edge is a lighter **curb** (`0.34 ± 0.06`); outside is ART1e's grass. All on the `stone` ramp, 6 bands.
   - **rock:** an outcrop shaped by the same holes with an 8-px fbm jitter (± 0.06). Outside: grass, two steps darker where the rock shape shifted by (−0.08, −0.1) still covers it (its **cast shadow**, falling south-east, top-left light). Inside, where the shape shifted 0.16 down is outside: the **south face**, darker (`0.3`), with 3-px vertical strata and dark streaks. Else the **top**: `0.56` plus fbm relief embossed (×3 of the difference to the fbm one px down-right), fine grain, Voronoi **cracks** (−0.28) and a dark lip within 0.06 of the edge. All on the `stone` ramp, 6 bands.
   - **bloom:** a 4-px grid of possible blossoms (pattern 8 × 8 cells, i.e. 32 px, so it tiles); each cell has one 2 × 2 blossom placed by a hash, present where a hash beats a 16-px fbm density (patches); blossom pixels are `petal_pink` steps 2, 1, 1, 0 (lit top-left); the leafy ground is the grass ramp at `0.36` (darker than lawn) with fbm and grain, one step darker in the row under each blossom.
7. **ground.ts additions.** `Plain` gains `"bloom"`, `EdgeKind` gains `"stone" | "rock"`; `edgeTile("stone" | "rock", mask, T, 0, seed)` and `plainTile("bloom", T, 0, seed)` draw them (frames and `f` are only for pond; stone and rock always draw 1 frame). Every ART1e and ART2a call is unchanged (the kit's equivalence check), and **every ART1e and ART2a ground.ts plant anchor stays verbatim and occurs once**.
8. **ART2a's carries, done here.** (c1, QA ART2a r1 L35) the frame throw regains its range: `art-bake: water frame ${f} of ${frames} (need 2-8 frames, frame 0 to frames - 1)`. (c2, QA ART2a r1 L42–L44) `writePack(dir, pack = buildPack())` writes and returns the manifest and **prints nothing**; the CLI builds the pack once, writes it and prints the 4 asset lines (Example) itself; the house is a plain `spriteOf("house-red", "house-red", bakeOne("house-red", PACK_TILE))` (no tuple); the ground file is `` `pack/ground-${PACK_TILE}.png` ``. ART2a r1's older nits: the catalogue label is fixed in this guide (Depends on), and the throw wording is (c1).
9. **ART2a's test and plants change by ruling.** The sheet grows, so `tests/tools/art2-pack.test.ts` changes on exactly 7 lines (Existing tests changed by ruling). Carry c2 removes ART2a's plant anchor A10 (``"house-red", () => bakeOne("house-red"``) and the taller sheet removes A25 (``"rows": 27``), so **`plants-art2.py` stops at A10 by design** (`AssertionError: ('A10 the slate house', 0)`; precedent: ART1b1's guide on ART1a's P11/P12). Their checks move to this step's B34 (``bakeOne("house-red", PACK_TILE)``) and B35 (``"rows": 33``). Run ART2a's other 34 plants as in "How a planted bug is caught".
10. **The bake is unchanged.** No change to `bake.ts`, RECIPES or its manifest; `node tools/art-bake/bake.ts /tmp/b 32 48` still prints the same 26 lines and hash `7ae71cfa…`.

## Files
| File | Change |
|---|---|
| `tools/art-bake/ground.ts` | Rulings 6–8: `cobble`, `stoneCell`, `rockCell`, `bloomCell`, their dispatch, the two types, the throw text |
| `tools/art-bake/pack.ts` | Rulings 3, 5, 8: three `fill` rows, two `paint` lines, the carries |
| `tests/tools/art2-pack.test.ts` | exactly the 7 lines in Existing tests changed by ruling |
| `tests/tools/art2b1-terrains.test.ts` | new, the shipped test verbatim |
| `tools/art-bake/pack/ground-32.png` | rewritten by `pack.ts` (binary, count 0) |
| `tools/art-bake/pack-manifest.json` | rewritten by `pack.ts` (**generated, not counted**) |

## Size
Counted = `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'`, added + deleted.

| File | Trial counted | Cap |
|---|---|---|
| `tools/art-bake/ground.ts` | 55 (+52 −3; 254 lines) | 60, file ≤ 260 lines |
| `tools/art-bake/pack.ts` | 19 (+12 −7; 124 lines) | 22, file ≤ 126 lines |
| `tests/tools/art2-pack.test.ts` | 14 (+7 −7) | 14 (exact) |
| `tests/tools/art2b1-terrains.test.ts` | 106 | 106 (exact) |
| `tools/art-bake/pack/ground-32.png` | 0 | 0 |
| **Total** | **194** | **202** (the caps' sum; plan ART2 200–300 per part) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/ground.ts (only these change)
export type Plain = "grass" | "flowers" | "path" | "pond" | "bank" | "bloom";
export type EdgeKind = "path" | "pond" | "stone" | "rock";
// tools/art-bake/pack.ts (only this signature changes; ART2a's other exports stay as they are)
export function writePack(dir: string, pack: Pack = buildPack()): string;   // writes <dir>/pack/*.png and <dir>/pack-manifest.json, returns the manifest; prints nothing
```
Run as a script, `pack.ts` writes the pack (into `process.argv[2]`, else its own folder) and then prints one line per asset: `<file> <w>x<h> <rgbaSha256>`. The new cell functions are module-private. Bodies are yours inside the caps if the pins and plants hold.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
`tests/tools/art2-pack.test.ts` (Ruling 9), 7 lines, result sha256 `f7888238495d8bd15744f38ef585800b49084d57eb8e413035fa83a2506fac42` (also in the kit as `tests/tools/art2-pack.test.ts`; copy it verbatim):
```diff
-// From the kit's ref/ref-art2.py (the ART1e ground terms, water frame j of n at phase 2j/n pi, sparkle seed 36 + j).
+// From the kit's ref/ref-art2.py (the ART1e ground terms, water frame j of n at phase 2j/n pi, sparkle seed 36 + j); the sheet from ART2b1's ref-art2b1.py.
-  sheet: "6af0dd94156dd903c90388bc0616fb8ce2a8324d89b6e882ab7ebb64af776016",
+  sheet: "3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89",
-  assert.deepEqual([image.w, image.h, row.grid, row.tile], [512, 864, { columns: 16, rows: 27 }, { w: 32, h: 32 }]);
+  assert.deepEqual([image.w, image.h, row.grid, row.tile], [512, 1056, { columns: 16, rows: 33 }, { w: 32, h: 32 }]);
-  assert.deepEqual(row.terrains.map((t) => [t.name, t.logic, t.offset, t.variants, t.masks.length, t.frames]), [["grass", "floor", 0, ["grass", "flowers"], 1, 1], ["path", "path", 2, ["path"], 47, 1], ["pond", "water", 49, ["pond"], 47, 8]]);
+  assert.deepEqual(row.terrains.slice(0, 3).map((t) => [t.name, t.logic, t.offset, t.variants, t.masks.length, t.frames]), [["grass", "floor", 0, ["grass", "flowers"], 1, 1], ["path", "path", 2, ["path"], 47, 1], ["pond", "water", 49, ["pond"], 47, 8]]);
-  for (let y = 26 * 32; y < 864; y++) unused.push(...image.rgba.subarray((y * 512 + 9 * 32) * 4, (y + 1) * 512 * 4));
-  assert.deepEqual([unused.length, unused.some((v) => v !== 0)], [7 * 32 * 32 * 4, false], "the 7 unused cells are transparent");
+  for (let y = 32 * 32; y < 1056; y++) unused.push(...image.rgba.subarray((y * 512 + 8 * 32) * 4, (y + 1) * 512 * 4));
+  assert.deepEqual([unused.length, unused.some((v) => v !== 0)], [8 * 32 * 32 * 4, false], "the 8 unused cells are transparent");
-  assert.equal(keys.length, 2 + 47 + 47);
+  assert.equal(keys.length, 2 + 47 + 47 + 47 + 47 + 1);
```

## Tests that prove it is done
Copy `handoff/steps/tests/step-art2b1-terrains/tests/tools/art2b1-terrains.test.ts` to `tests/tools/art2b1-terrains.test.ts` **verbatim** (sha256 `a8c56853b3a1e00ebe5e7684984b3cd288f63d5269b50b025e8aa4a9b8499d00`, 106 lines), and the kit's `tests/tools/art2-pack.test.ts` over ART2a's. 5 new tests:
- "stone and rock (47 masks each) and the bloom bed match the ref at 32 and 48 px, and a seed changes them"
- "only paint ramps: stone and rock draw stone on grass, bloom draws petal_pink on grass, no fl_* ramp"
- "rock reads as height: a darker south face under the top, and a cast shadow on the grass to the south-east"
- "the pack sheet appends stone, rock and bloom after ART2a's 425 cells: offsets, logic and the brush's frame-0 index"
- "ART2a carries: writePack prints nothing, the ground file follows PACK_TILE, and the frame throw names the range"
Floor: **1244 + 5 = 1249**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py` (sha256 `e5fd932d52c8b917b76a0d2ed762fac4bc207ad13227e61d4222019fd765c300`, 68 lines), run from the repo root on a clean ART2b1 tree: **38/38 caught**. They are: B1 the cobbles 7 base px; B2 the cobble rows not staggered; B3 the cobble sizes vary less; B4 the cobble corners cut less; B5 the mortar lighter; B6 the cobbles lit from the bottom-left; B7 the cobble rim shade on the lit side; B8 the stone curb narrower; B9 the stone curb lighter; B10 the rock edge jitter larger; B11 the rock shadow cast north-west; B12 the rock shadow fainter; B13 the rock face shorter; B14 fewer face streaks; B15 the rock cracks wider; B16 the rock emboss weaker; B17 the rock lip lighter; B18 the bloom pattern repeats every 4 cells; B19 fewer blossoms; B20 the blossoms flat; B21 the bed leaves lighter; B22 the blossom shadow a row low; B23 the frame throw without its range (carry c1); B24 rock drawn by the stone cell; B25 bloom drawn as plain grass; B26 rock walkable; B27 stone typed as path; B28 bloom with two masks; B29 the pack's rock cells drawn as stone; B30 the pack's bloom drawn as flowers; B31 the ground file not named by PACK_TILE (carry c2); B32 writePack prints again (carry c2); B33 bloom before stone in the sheet; B34 the slate house (was ART2a A10); B35 the manifest's sheet rows (was ART2a A25); B36 the manifest's rock renamed; B37 a cobble id read with a ?? default; B38 a pack terrain read with a ?? default. Any `pack.ts` edit changes its sha in the manifest, so the script runs `pack.ts` plants with the master-copy test skipped (`--test-skip-pattern "master copy"`). The two law-12 `??` plants are caught by ART1c1's `??` fence test. The script asserts that no anchor is a substring of another. ART2a's script stops at A10 by design (Ruling 9); run its other 34 with `python3 -c "p='handoff/steps/tests/step-art2-pack/plants-art2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"A10 ') and not l.startswith(' (\"A25 ')); exec(compile(s, p, 'exec'))"` (34/34). ART1e's plant script must still catch 40/40, ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.

## Plant anchors (quoted exactly; each appears exactly once in its file, and none is a substring of another)
- `tools/art-bake/ground.ts`: ``const row = Math.floor(Y / 8);`` · ``mod(row, 2) * 4`` · ``3 + 0.6 * h(c, mod(col, 4), mod(row, 4), 51)`` · ``ex + ey > sz * 1.6)`` · ``band(0.2 + 0.16 *`` · ``const lit = (8 - (sx - col * 8) - (Y - row * 8)) / 8;`` · ``sz * 1.6 - 1.2 && lit < 0`` · ``if (sd < -0.06) return cobble`` · ``band(0.34 + 0.12`` · ``(pfbm(X, Y, 8, 62, 2) - 0.5) * 0.12`` · ``u - 0.08, v - 0.1`` · ``Math.max(g[1] - 2, 0)`` · ``v + 0.16) + jit`` · ``h(c, x, 0, 66) > 0.6`` · ``- 0.5) < 0.03`` · ``3 * (n0 - pfbm(X + 1, Y + 1`` · ``(rd > -0.06 ? 0.2 : 0)`` · ``const bi = mod(Math.floor(X / 4), 8);`` · ``> 0.1 + 0.7 * pfbm(`` · ``["petal_pink", 2 - dx - dy]`` · ``const leaf = 0.36 + 0.2 *`` · ``(on && dy === 2 ? 0.12 : 0)`` · `` (need 2-8 frames, frame 0 to frames - 1)`` · ``(c, x, y, u, v) => rockCell(`` · ``(c, x, y) => bloomCell(c, x, y)`` · ``mod(col, 4), mod(row, 4), 50)``
- `tools/art-bake/pack.ts`: ``logic: "wall-block"`` · ``name: "stone", logic: "floor"`` · ``variants: ["bloom"], masks: [255]`` · ``edgeTile(t.name, mask, PACK_TILE)`` · ``plainTile("bloom", PACK_TILE)`` · `` `pack/ground-${PACK_TILE}.png` `` · ``    writeFileSync(join(dir, image.file), png);\n`` · ``    fill(cells, tileProps, clips, { name: "stone"`` · ``bakeOne("house-red", PACK_TILE)`` · ``if (t.name === "bloom")``
- `tools/art-bake/pack-manifest.json`: ``"rows": 33`` · ``"name": "rock",``
- And ART2a's anchors other than A10 and A25, and ART1e's 40, stay verbatim.

## Example
`node tools/art-bake/pack.ts` prints:
```
pack/ground-32.png 512x1056 3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89
pack/oak-400-32.png 50x69 43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0
pack/oak-417-32.png 46x64 55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
```
and leaves `git status` clean on a committed tree. Cell 425 is stone mask 0 (a lone cobbled square on grass), cell 471 stone mask 255 (all cobbles), 472 a lone rock, 518 rock 255 (all rock top), 519 the bloom bed; 520 onwards is transparent. `node tools/art-bake/bake.ts /tmp/b 32 48` prints the same twenty-six lines as on the base and keeps `"hash": "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0"`. The kit's `ref/expected/ground-32.png` is the sheet; its pixels equal the committed `tools/art-bake/pack/ground-32.png`'s.

## Decisions note: what to name
- Any helper you add (inside the caps); the constants of Ruling 6 are this guide's (law 12: they are the ref's).

## What QA checks
- The Files list and nothing else (`git diff --name-only <base>`, plus `handback/**`); `pack-manifest.json` excluded from the count.
- `node tools/art-bake/pack.ts` rewrites the 4 PNGs and the manifest byte for byte (`git status` stays clean); `writePack` prints nothing (the shipped test stubs `console.log`).
- The ART2a test diff is exactly the 7 lines below its heading; ART1e's test unchanged and passing.
- Rule 8 and law 12 in the `ground.ts` and `pack.ts` diffs; `at()` for index reads.
- That nothing reads `ref/` at test time.

## Do not touch
- All earlier ART1 code except `ground.ts` (Rulings 6–8): `bake.ts`, `blocks.ts`, `palette.ts`, `palette.json`, `png.ts`, `rng.ts`, `sprite.ts`, `stamps*.ts`, `recipes/**`, `package.json`, `.gitignore`; the oak, house and sprite rows of `pack.ts`; and every earlier test except `art2-pack.test.ts`'s 7 lines.
- `src/**`, tools/maker, tools/play-stage, tools/export, tools/apk, tools/pixel-suite, the root package.json or package-lock.json, docs/maker/**, data/, fixtures/, any smoke, any kit folder, painter-proto and ui-shell. No dependency. No file under `handoff/`. No committed PNG outside `tools/art-bake/pack/`. No Math.random, Date, performance or getRandomValues in tools/art-bake.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1249** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- [ ] Both test files byte-identical to their listed sha256; every plant script in "How a planted bug is caught" catches every plant (ART2a's 34 of 36 as ruled).
- [ ] `node tools/art-bake/pack.ts` prints the four lines in Example and leaves the tree clean; `node tools/art-bake/bake.ts /tmp/b 32 48` prints the base's lines and hash; `cd handoff/steps/tests/step-art2b1-terrains/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the 6 files in Files (plus `handback/**`).
- [ ] Each file within its cap; at most **202** counted lines, `pack-manifest.json` excluded (trial 194).
- [ ] `grep -rnI '??' tools/art-bake` shows only the 8 allowed lines (law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script; ART2a's as ruled), § Port check (the pack lines, and the bake lines and hash, unchanged), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- **ART2b2–ART2b4 and the idle gate** (Ruling 1). The CEO's 390 px map sheet for the whole pack after ART2b4 (plan L162).
- DSK's three F3b points (plan L161): the pack's origin and credit, how ground is worked out from painted terrain, `map.tile`.
- F3: copying the pack into `data/templates/demo.tileproj/assets/` and the fixtures; the editor brush (DSK art-f3 A2): F3b.
- ART2a's carries c1 and c2 and r1's two older nits: **done here** (Ruling 8).
- `linspace(a, b, 1)` returns `[b]`: fix only when a second caller needs it.
- The four smokes' trailing spaces and the maker UI carries: **still open**, as in ART1b2.

## Out of scope
- Any screen, project, format, play or maker change. Units (ART2b2–b4), dirt, and any art without a ruled recipe.

## Open questions
1. (UX/DSK, EA default `floor`) bloom's logic: a bed you walk over (`floor`, as now) or a non-walkable flower bed (`wall-block`, or a new type: a format change, DSK)?
2. (UX, EA default) rock as `wall-block` reads as a cliff/outcrop you can't enter; its 47 edges let it run as a ridge. If UX wants a cliff with a taller south face (two cells), that is a later recipe.
3. (DSK) The 8 transparent padding cells (was 7): fine for F3b's loader?
4. (DSK, still open from ART1e OQ1) The blob47 bit order: the sheet's mask order depends on it.
5. (CEO eye pass) The look of the three terrains: the review sheet goes with ART2's gate; the EA's box sheet is a preview only.
