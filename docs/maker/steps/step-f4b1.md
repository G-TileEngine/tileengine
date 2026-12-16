# step-f4b1: placed objects in Test, live footprints, and the per-chunk cast layer (maker overhaul plan F4b, part 1 of 2)

Step id: step-f4b1          Revision: **r2** (EA rework kit, 2026-12-16; r1 was the same day), **r2b** docs-only fix of QA's r2 kit review M1 (the canopy and braziers the r2 page drops; no code change). Why r2: QA's served check of the r1 trial page (sha256 `6d3b99057bf4dac76e830e682ded51298aba143c0261ba8144afc66d9b34479d`) **FAILED**: the built `f4b/` page draws neither oak, nor the house, nor the cast layer (0 of 3 object assets known, 0 cast chunk draws), because it opens the bundled fixture `fixtures/demo.tileproj`, which has no pictures. QA's code review of PR #160 passed with no must-fix; everything in r1 stands.
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **the r1 builder tip `361023456c138c306810a47cd025f00e7d5438b9`** (PR #160, branch `step/step-f4b1-r1-chatA`, unmerged; its parent is the r1 code head `16905015`, tree `8688a3a0c999984da47a9edc89c35dcf9648883d`). That branch was cut from the **kit commit `b9e1b4b0b53d807d7ac4e265fbc48bf1a0a3ce69`** (main's F4b kit), whose parent is main `54a263c3` (it contains roadmap r16c `b3d71e4e`). Main is now `eeeeafc5` (QA's PR #160 review and QA's F4b1 served check, both docs only). Green on the base: **1366 pass, 0 fail**, `tests/FLOOR` 1366.
Step size: measure from the kit commit, **never from `54a263c3`** (that would count the kit commit's docs and kit lines): `sh scripts/step-size.sh b9e1b4b0b53d807d7ac4e265fbc48bf1a0a3ce69`. It is also the merge-base with main, so plain `sh scripts/step-size.sh` prints the same. Run it with no untracked files in the tree (the script counts every line of an untracked file).
Branch: **step/step-f4b1-r2-chatA**, from that base (the repo's rework naming, as `step/step-11a-export-mvp-r2-chatA`). The same ChatA builder chat as r1. Never commit to main. Chief Of Staff opens the PR (it supersedes PR #160).
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round if QA finds must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f4b1-r2-chatA` only.
Hand-back location: handback/step-f4b1/r2/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths).
Order (plan L88 after r9c): F4b (this step, then step-f4b2) → F5 → F6 → RE. RE is not part of F4b.

Depends on (read only): `docs/maker/ux/maker-overhaul-plan.md` L21, L84, L88; `docs/maker/roadmap.md` L123 (the F4 row: the footprint cells, house 2 × 1); `handoff/dsk-rulings/2026-11-29-f4b-footprint-nudge.md` (N1 footprint live, N2 nudge, N3 no bump); `docs/maker/steps/step-f3c-a.md` L26, L35, L362; `docs/maker/steps/step-f3c-b2.md` L479; `docs/qa/step-f3c-b2-r7c-kit-review.md`; `docs/qa/step-f3c-b2t-r7c-phone-rows.md`.
Kit: r1's `handoff/steps/tests/step-f4b1/` (`plants-f4b1.py`, `smoke.mjs`, `SHA256SUMS`; tracked at the base) and **r2's `handoff/steps/tests/step-f4b1-r2/`** (`served.mjs`, `plants-f4b1-r2.py`, `SHA256SUMS`). The r2 kit and this guide are on main, not at the base: read the guide with `git show origin/main:docs/maker/steps/step-f4b1.md`, and copy the r2 kit **outside the working tree** (`git archive origin/main handoff/steps/tests/step-f4b1-r2 | tar -x -C <a temp folder>`), check it with its `SHA256SUMS`, and run it from there. Never commit either. The kit push also carries two kit fixes (s6c and the B kit smoke's check 5; § Carry table rows 23, 24) and the b2t guide's doc fixes (rows 19, 20, 26).

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal (plain words)
The demo map gets its two oak trees and the red house as real placed things. Test draws them standing in the world, and each one throws its baked shadow on the ground. The shadows merge where they overlap instead of stacking, and they are drawn in map-sized pieces (one per 16 × 16-tile chunk), so a big map pays only for the chunks a shadow reaches. A placed thing now takes up its whole footprint: a 2 × 1 house fills two cells, not one. The maker only writes data (`objects[]` on the map); the engine reads it and runs the rules. Placing things from the maker's Objects tool is the next step, **step-f4b2**.

## r2: what changes and why (plain words)
The phone trial page is a separate build of the play page (`node tools/f3c-b-trial/build.ts`). In r1 it opened the demo bundled into the play page, `fixtures/demo.tileproj`. That copy has the three placed objects on its map but no pictures, so the page lists the oaks and the house and then skips them, with no shadows. Test opens the maker's demo project, `data/templates/demo.tileproj`, which has the pictures. Green, the kit smoke and the hand-back shots all ran Test, so all of them passed. r2 makes the trial page open the same demo project Test opens, with its pictures. It adds one test and a smoke check that runs on the built page itself, so this can't slip through again.

## r2 rulings (EA, 16 Dec 2026)
- **R1 Base and size.** Base, branch and the size command are in the header. r2 adds **37** counted lines (+33 −4). The whole step is **395 of 400** against the kit commit. FLOOR's r1 and r2 edits fold into one changed line, so the sum is 395, not 397. If 400 can't hold, stop and report; don't wrap, split or join lines to fit.
- **R2 The fix: one source of truth, through the export's own route.** Only `tools/f3c-b-trial/build.ts` (the trial builder) changes. After the dev play build it writes the demo project Test opens. Every `.json` of `data/templates/demo.tileproj` goes through the exported game's `filesModule` (`tools/export/game.ts`) into `project/files.js`. Its pictures are copied to `project/assets/`. The page is marked with the export's `markPage` (`data-game="project/files.js"`). The page then boots through the play page's existing exported-game route (`runGame` in `tools/play-stage/page.ts`: `openProject(files)`, pictures fetched from `project/`). That is the same `openProject` Test calls on a fresh demo project (`tools/maker/test-launch.ts`). There is no new runtime code. Nothing is copied into `fixtures/**`, and the template is read, never written. `trial.json` gains `"project": "data/templates/demo.tileproj"`, so a published page names its data.
- **R3 Why not the other fixes.** (a) Pointing `tools/play-stage/project.ts`'s bundled imports at the template would break things. Every test that opens the bundled demo (`bundledDocs`, `openBundled`: play-levels, touch-play, f3a-pictures, play-stage carries and more) would change: pinned histories, and the cell from 16 to 32 px. The pictures would ship in the standalone play page and its release build. The bundled path would need its own picture loader. That is far past the 40 lines left, and another step's scope. (b) Adding asset rows and pictures to `fixtures/demo.tileproj` copies the asset tree, which is ruled out. It would also turn the F3b generator's direction around (fixture → template, checked byte for byte). (c) The trial-build fix touches nothing else. The standalone play page (`/play-stage/`), the maker, game exports, the APK and every test keep the bundled fixture as they are, and the template's bytes don't change.
- **R4 What the page now shows.** The trial page shows what Test shows: 32 px cells (the template's ART2 pack), the tileset ground, unit sprites, the oaks, the house and their cast shadows. The r1 page showed the fixture's 16 px coloured blocks. So `f4b/` phone rows are not comparable one-for-one with `f3c-b/` rows. The r2 page also drops the bundled demo's canopy and braziers: the old route, `openBundled` (`tools/play-stage/project.ts` L104–108), adds `DEMO_LOOKS` (three swaying canopy cells, plus two braziers with flame frames and point lights), while the route r2 uses, `openProject` (L99), sets looks to `{ canopy: [], braziers: [] }`. Test has none of these either, so the page matches Test, but the phone rows now measure a much more idle look: QA's headless numbers at 390 (a proxy), graded/reused frames from r1 to r2: still 407/193 → 134/466, zoom 315/286 → 88/513, Test open 2 91/91 → 25/157. With `?hold=1`, r2 draws 97 frames in 8 s; r1 drew 313. **EA ruling (16 Dec):** the `f4b/` rows gate only what F4b adds (placed objects and the cast layer); they do not cover the lit look on their own. `f3c-b/` stays the baseline for the lit look (canopy and braziers), and those earlier gated results stand. On the bundled route F4b adds no cast draws, because the served check showed 0, so it adds no cost there. The lit look and cast shadows together are not measured yet: that is a carry, owner EA, gated when Test or the trial page gains canopy and braziers, before RE. The gates themselves are unchanged (Ruling 10 and the 14 Dec 02:33 phone ruling).
- **R5 The served check (kit, not counted).** `served.mjs` checks the built trial page itself, at 390 × 844 and 360 × 800, dpr 3, `?hold=1`. With no folder given, it builds one with `tools/f3c-b-trial/build.ts`, the builder CoS publishes with. Given a folder, such as a copy of gh-pages `f4b/` or a staged build, it serves that folder as it is. Its checks: 1 the page opens and draws; 2 the three demo objects are in the scene at their cells; **3 object assets known to the scene, 3 of 3**; **4 cast chunk draws, more than 0**; 5 quiet (no page error, HTTP error or outside call). `plants-f4b1-r2.py` has three plants, and each must fail both the new test and the served smoke. **R1** is the r1 bug itself (the r1 code head's `build.ts`: the bundled fixture, no pictures). **R2** copies the pictures where the page doesn't look. **R3** leaves the page unmarked, so it opens the bundled fixture.
- **R6 One new test.** `tests/tools/f4b1-trial-page.test.ts` builds the trial page into a temp folder. It checks that the page is marked, that `DEMO` is the template, and that the three object assets are in `project/files.js` with their pictures in `project/assets/`. FLOOR goes from 1366 to 1367.
- **R7 Named values and bounds (Laws 12, 13).** `DEMO` names the demo project path. `PROJECT` and `FILES` are reused from `tools/play-stage/game.ts`, so there is no new default. The build writes a fixed set per run (one module and the template's 10 pictures). Nothing changes at run time.
- **R8 Unchanged.** Every r1 ruling, file and test stands. `tools/art-bake/body.ts` stays blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`. The B kit's `SHA256SUMS` stays `cb9e37b4`. Nothing changes in `src/**`, and nothing game-specific goes in `src/core/**` or `src/sim/**`.
- **R9 Guide fixes (this kit push, not the builder).** The phone checklist line no longer calls the trial page "Test's page" (r1 L726 drift). § Open questions and carry row 9 now carry the EA's answers (QA N2). QA's N1 also goes in as two listed docs lines: b2t L3 and b2s L623 read "Ruling 16" for `?hold=1`, not 13.

## Rulings
1. **Scope.** Engine and Test only, plus the trial builder `tools/f3c-b-trial/build.ts` in r2. The counted files are the Files table below, with its r2 rows. Nothing in `tools/maker/**`, `tools/art-bake/**`, `src/project/**`, `src/rules/**`, `src/sim/**`, `docs/**` or any kit folder.
2. **Demo objects (EA rulings 1–3).** The source fixture `fixtures/demo.tileproj` map gets three `objects[]` rows, one per line, and the template is regenerated with `npx tsx tools/project/pack-template.ts`, so the F3b generator byte-equality test still holds. The rows: `oak-1` (oak-400) at (4, 2), `oak-2` (oak-417) at (5, 5), and `house-1` (house-red) at (3, 6) with footprint **2 × 1** (roadmap L123). All three are **non-blocking** (no `blocks`), so the demo's pinned play histories do not change. The house's right cell (4, 6) is the demo's existing wall block. Its art covers that cell, and nothing changes in play.
3. **Footprints live (DSK N1; EA rulings 4, 5).** In `src/core/grid/grid.ts`, `at` is the footprint's bottom-left cell and `{w, h}` grows right and up: columns `c … c+w−1`, rows `r−h+1 … r`. If any footprint cell is off the map, the grid notes **`footprintOffMap`** and skips the object. A blocking object whose footprint meets an earlier blocking footprint gets **`footprintOverlap`** and is skipped. Otherwise a blocking object shuts every footprint cell, and a non-blocking one shuts none. `footprintIgnored` is retired. The notices go through the grid's existing path, which `createWorld` already passes on (as `shoreInvalid` and the other named codes do). This is generic occupancy, not a game rule.
4. **The per-chunk cast layer (method C; DSK D4).** `src/runtime/render/cast.ts` is new. A caster is a placed object's stored sprite `shadow` at its foot. `castRaster` paints every pixel whose centre is inside a shape with the shade ink (`SHADE.ink`) at **8/32** (`CAST32`). Overlaps keep the one alpha (max-merge, never stacked), so it is byte-equal to the F3c trial's `shade()` at `A32.cast` (test 1). `castChunks` makes one `fxGround` **multiply** overlay per `CHUNK` (16) × 16-tile chunk that a padded caster box meets, sized to the chunk and cut at the map edge. Its id is `cast:<rev>~cx,cy`. Stored shadows are already k-scaled at import (CN-030), so no k is applied here.
5. **The scene (`world-scene.ts`).** `SceneObject` gains an optional `footprint`. A placed object is drawn and cast from the bottom-centre of its footprint's bottom row: the foot moves right by `(w − 1) × tileW / 2` as a draw offset (`ox`), and the row sort stays by `at`. The cast layer is rebuilt only when the objects list or the assets change (identity), and its pixels are served by the scene's `pixels()`. The overlays are ordered **cast, then contact, then foam, then the world's, then FX**, so a unit's contact shadow sits over a cast shadow. An asset with no stored `shadow` casts nothing.
6. **Test reads placed objects (`tools/play-stage`).** `objects.ts` is new. `objectsOf(map)` reads the raw map doc's `objects[]` (the reader's `objectOf` drops `assetId`; no core-types change, DSK N3), and the footprint defaults to 1 × 1. It skips rows with no asset, off the map, or with a footprint off the map, the same rows the grid skips. `art.ts` loads the objects' sprite pictures with the map's, and `board.ts` adds them to the scene after the demo dressing **through a memo (`objectsWith`, one array per dressing array)**. A new array on every `scene()` call would rebuild the cast layer and miss the scene cache every frame. Test would then redraw every frame and the GPU look would never set up: the EA trial hit exactly this, and the B kit smoke's `open` timed out. Test 2 and smoke check 7 pin it.
7. **Re-pins (EA ruling 4).** A live footprint changes play wherever a blocking object has a non-1 × 1 footprint. The only one in the tests is `tests/fixtures/project/map-12x12.json`'s blocking `rock-1` at (3, 3), footprint 2 × 1, now two shut cells. Every stage-weighted pin on that map moves. Every win/lose count is unchanged; one levels tally moves. Each re-pin is listed in § Re-pins.
8. **Restore QA r7c N1.** `tests/runtime/render/sun-driver.test.ts` gets the R3 snap test's `r.driver.dispose()` back.
9. **Named values (Law 12).** `CAST32` (8), `CAST_ID` (`cast:`), `PAD` (1 px), `NO_ALPHA` (0), `NO_POINT`; `ONE_TILE` (1 × 1) in world-scene.ts; `ONE` (1) in objects.ts; `NO_TILESET` (`""`) in art.ts (it names the old literal on the line this step edits). The footprint default in grid.ts is `ONE` (1 × 1).
10. **Bounded memory (Law 13).** The cast layer holds one raster per chunk that a shadow reaches (at most `ceil(cols/16) × ceil(rows/16)`, each at most 16 × 16 tiles), and it is replaced whole on a rebuild. Nothing grows per frame.
11. **Size.** r1: **360** counted lines. r2 adds 37, for **395** in all (`sh scripts/step-size.sh b9e1b4b0b53d807d7ac4e265fbc48bf1a0a3ce69`: numstat + and − against the kit commit, `handback/**` and `package-lock.json` excluded). The cap is 400. Over it, stop and report; don't wrap, split or join lines to fit.

## Re-pins (tests whose pinned values change, and why)
Cause, for all of them: `map-12x12.json`'s blocking 2 × 1 rock now shuts (3, 3) and (4, 3), so seeded paths on that map change (Ruling 7).
- `tests/sim/bot.test.ts`: `b8007292` → `6a38aa3b`. Win/lose counts unchanged.
- `tests/sim/script.test.ts`: `b8007292` → `6a38aa3b`. Win/lose counts unchanged.
- `tests/sim/player.test.ts`: `b8007292` → `6a38aa3b`. Win/lose counts unchanged.
- `tests/sim/exploit-levels.test.ts`: `78bc5fb6` → `2fdde973`, `7e7ee7a6` → `8e3df48f`. Win/lose counts unchanged.
- `tests/sim/levels.test.ts`: `3a58d03a` → `8a639ef1`, `885c1a7b` → `ad8527d3`, `ac883a98` → `5f77a3cf`; the btf-unit stage-weighted levels line also moves `unlocked 3` → `unlocked 6`: the same 20 seeds now accept all 6 offers instead of 3 (reached 8 and offers 6 unchanged), from the same changed paths. Win/lose counts unchanged.
Two tests drop the retired notice: `tests/project/map.test.ts` and `tests/sim/world.test.ts` no longer expect `footprintIgnored`. `tests/core/grid.test.ts`'s "non-1x1 footprint plays 1x1" becomes "closes every cell of the footprint".

## Files (every file's blob must equal this table)
| File | + | − | blob |
|---|---|---|---|
| `data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json` | 38 | 0 | `1165234f334529e0ce04130fe105e29028c2392e` |
| `fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json` | 5 | 0 | `d07018a5396f5694c7c1a62980f895a3e5f44de0` |
| `src/core/grid/grid.ts` | 27 | 3 | `3332effd46715d0f4be5fa5ae366c834bd8084b9` |
| `src/runtime/render/cast.ts` | 73 | 0 | `686b290f394cb21a0e3735bfb55b8576b071d5ca` |
| `src/runtime/render/index.ts` | 1 | 0 | `05e73dd35484afba436d0e5633ec0264107fe0ee` |
| `src/runtime/scene/world-scene.ts` | 53 | 5 | `dc2a3e3599d1d45cd416c7fe468739d9dd95ed78` |
| `tests/FLOOR` | 1 | 1 | `0123fb2f3ca4c6d2d137d6ed880905ff785087a5` |
| `tests/core/grid.test.ts` | 10 | 3 | `5cd07be60faa5d34d42218b7404c0ed8956dae9a` |
| `tests/project/map.test.ts` | 1 | 1 | `49dad26d5bd75576420129caf67ff7d1246c3e6e` |
| `tests/runtime/render/f4b-cast.test.ts` | 33 | 0 | `f9b3de83d7adc08f63027c9b8ed943391d04c3b4` |
| `tests/runtime/render/sun-driver.test.ts` | 1 | 0 | `1cda418a1d26730e93465aa0e13b491d617dc4f9` |
| `tests/sim/bot.test.ts` | 1 | 1 | `98f1913214b05b63b1ba340ef68731a33f4d9821` |
| `tests/sim/exploit-levels.test.ts` | 2 | 2 | `49711814024ef0063c20390b539cdcebe215bebe` |
| `tests/sim/levels.test.ts` | 3 | 3 | `13c15c17a414b2aea669ba91206ac74553ca00ef` |
| `tests/sim/player.test.ts` | 1 | 1 | `210811f7a8ff21ae47d27457fe60ae4f30f77a3f` |
| `tests/sim/script.test.ts` | 1 | 1 | `99ba36335fe3d5d3572616aee9542f39f57229c5` |
| `tests/sim/world.test.ts` | 1 | 1 | `55a099cb29540e2ac910a06980a135f679b54491` |
| `tests/tools/f4b1-objects.test.ts` | 47 | 0 | `e019b83225f3e1e9133f51d3b557a56448c51b35` |
| `tools/play-stage/art.ts` | 3 | 1 | `ded72e60bae7f229ce1d8426b04dc002c1b7bf80` |
| `tools/play-stage/board.ts` | 6 | 2 | `8cd693bb68131e955d8313e7c713dbb617be9fe7` |
| `tools/play-stage/objects.ts` | 27 | 0 | `5927ce7975e5acb4072846653eceb462a6599c3a` |
Counted: **360** of 400 (r1).

**r2 rows** (on top of the r1 tree; blobs at the r2 code commit; `tests/FLOOR`'s blob replaces the r1 row's):

| File | + | − | blob |
|---|---|---|---|
| `tests/FLOOR` | 1 | 1 | `ce0a11d0eb149935469242f1e5bebd57aa2cd493` |
| `tests/tools/f4b1-trial-page.test.ts` | 13 | 0 | `e4263e63accf3eb487b83d1737c7d0685cd6922f` |
| `tools/f3c-b-trial/build.ts` | 19 | 3 | `a86bce33c944100e4d9c5b40f4b94a6c7be67da1` |
r2 adds 37 lines against the r1 tip (+33 −4, FLOOR counted). The whole step is **395 of 400** against the kit commit.

## The code (make exactly this)
New files are given in full; edited files as a unified diff against the base.
### `data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json` (edit)
```diff
@@ -139,6 +139,44 @@
     },
     "edges": []
   },
+  "objects": [
+    {
+      "id": "oak-1",
+      "assetId": "asset_07aac8f778572536",
+      "at": {
+        "c": 4,
+        "r": 2
+      },
+      "footprint": {
+        "w": 1,
+        "h": 1
+      }
+    },
+    {
+      "id": "oak-2",
+      "assetId": "asset_fdf4ea322976111f",
+      "at": {
+        "c": 5,
+        "r": 5
+      },
+      "footprint": {
+        "w": 1,
+        "h": 1
+      }
+    },
+    {
+      "id": "house-1",
+      "assetId": "asset_4e35d3f410735c07",
+      "at": {
+        "c": 3,
+        "r": 6
+      },
+      "footprint": {
+        "w": 2,
+        "h": 1
+      }
+    }
+  ],
   "createdAt": "2026-11-18T00:00:00Z",
   "updatedAt": "2026-11-18T00:00:00Z"
 }
```

### `fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json` (edit)
```diff
@@ -138,6 +138,11 @@
     },
     "edges": []
   },
+  "objects": [
+    {"id": "oak-1", "assetId": "asset_07aac8f778572536", "at": {"c": 4, "r": 2}, "footprint": {"w": 1, "h": 1}},
+    {"id": "oak-2", "assetId": "asset_fdf4ea322976111f", "at": {"c": 5, "r": 5}, "footprint": {"w": 1, "h": 1}},
+    {"id": "house-1", "assetId": "asset_4e35d3f410735c07", "at": {"c": 3, "r": 6}, "footprint": {"w": 2, "h": 1}}
+  ],
   "createdAt": "2026-11-18T00:00:00Z",
   "updatedAt": "2026-11-18T00:00:00Z"
 }
```

### `src/core/grid/grid.ts` (edit)
```diff
@@ -65,14 +65,38 @@ export function createGrid(map: CoreMap, tileTypes: readonly CoreTileType[], opt
       walls[j] = (walls[j] ?? 0) | (BIT[OPP[side]] ?? 0);
     }
   }
+  const ONE = { w: 1, h: 1 } as const;
+  const held = new Set<number>();
   for (const obj of map.objects ?? []) {
     if (!inBounds(obj.at)) {
       note(notices, "objectOffMap", "object off the map", obj.at);
       continue;
     }
-    const fp = obj.footprint;
-    if (fp !== undefined && (fp.w !== 1 || fp.h !== 1)) note(notices, "footprintIgnored", "footprint plays 1x1", obj.at);
-    if (obj.blocks === true) shut[index(obj.at)] = 1;
+    const fp = obj.footprint ?? ONE, cells: number[] = [];
+    let off = false;
+    for (let dc = 0; dc < fp.w; dc += 1) {
+      for (let dr = 0; dr < fp.h; dr += 1) {
+        const at = { c: obj.at.c + dc, r: obj.at.r - dr };
+        if (inBounds(at)) {
+          cells.push(index(at));
+        } else {
+          off = true;
+        }
+      }
+    }
+    if (off) {
+      note(notices, "footprintOffMap", "footprint off the map", obj.at);
+      continue;
+    }
+    if (obj.blocks !== true) continue;
+    if (cells.some((i) => held.has(i))) {
+      note(notices, "footprintOverlap", "footprint overlaps another blocking object", obj.at);
+      continue;
+    }
+    for (const i of cells) {
+      held.add(i);
+      shut[i] = 1;
+    }
   }
   const openAt = (i: number): boolean => types[i]?.open === true && shut[i] !== 1;
   const hasWall = (at: Sq, dir: Dir): boolean => inBounds(at) && ((walls[index(at)] ?? 0) & BIT[dir]) !== 0;
```

### `src/runtime/render/cast.ts` (new)
```ts
import type { Pixels } from "./bakes.ts";
import { CHUNK } from "./chunk-plan.ts";
import { SHADE, type Shadow } from "./shadow.ts";
import type { Overlay } from "./types.ts";
/** A placed object's stored shadow shapes at its foot, in world art px (F4b: the per-chunk cast layer, method C). */
export type Caster = { readonly x: number; readonly y: number; readonly shapes: readonly Shadow[] };
type Rect = readonly [number, number, number, number];
type Rgba = { readonly w: number; readonly h: number; readonly data: Uint8ClampedArray<ArrayBuffer> };
/** Strengths are engine constants, whole 32nds (DSK D4): the cast multiply is 8/32 in the shade ink. Not stored, not a setting. */
export const CAST32 = 8;
export const CAST_ID = "cast:";
/** A caster's box is padded by this many px, so a dirty rect covers every shaded px. */
const PAD = 1;
const NO_ALPHA = 0;
const NO_POINT: readonly [number, number] = [0, 0];
function inside(s: Shadow, x: number, y: number): boolean {
  if (s[0] === "e") {
    return ((x - s[1]) / s[3]) ** 2 + ((y - s[2]) / s[4]) ** 2 <= 1;
  }
  let odd = false;
  for (let i = 0, j = s[1].length - 1; i < s[1].length; j = i, i += 1) {
    const [xi, yi] = s[1][i] ?? NO_POINT;
    const [xj, yj] = s[1][j] ?? NO_POINT;
    odd = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi ? !odd : odd;
  }
  return odd;
}
const corners = (s: Shadow): readonly (readonly [number, number])[] => (s[0] === "e" ? [[s[1] - s[3], s[2] - s[4]], [s[1] + s[3], s[2] + s[4]]] : s[1]);
/** A shape's world-px box [x0, y0, x1, y1]. */
function box(c: Caster, s: Shadow): Rect {
  const pts = corners(s), xs = pts.map((p) => c.x + p[0]), ys = pts.map((p) => c.y + p[1]);
  return [Math.floor(Math.min(...xs)), Math.floor(Math.min(...ys)), Math.ceil(Math.max(...xs)), Math.ceil(Math.max(...ys))];
}
const overlap = (a: Rect, b: Rect): boolean => a[2] > b[0] && a[0] < b[2] && a[3] > b[1] && a[1] < b[3];
const meets = (c: Caster, r: Rect): boolean => c.shapes.some((s) => overlap(box(c, s), r));
/** The multiply raster of the world rect (x0, y0, w, h): every pixel whose centre is inside a shape gets the shade ink at the cast alpha; overlaps keep the one alpha, so shadows merge and never stack. */
export function castRaster(casters: readonly Caster[], x0: number, y0: number, w: number, h: number): Rgba {
  const out: Rgba = { w, h, data: new Uint8ClampedArray(w * h * 4) };
  const alpha = Math.min(SHADE.alphaMax, CAST32 * SHADE.alphaPer32);
  for (const c of casters) {
    for (const s of c.shapes) {
      const [bx0, by0, bx1, by1] = box(c, s);
      const xa = Math.max(bx0, x0), ya = Math.max(by0, y0), bw = Math.max(0, Math.min(bx1, x0 + w) - xa), bh = Math.max(0, Math.min(by1, y0 + h) - ya);
      for (let n = 0; n < bw * bh; n += 1) {
        const x = xa + (n % bw), y = ya + Math.floor(n / bw), i = ((y - y0) * w + (x - x0)) * 4;
        if (!inside(s, x + 0.5 - c.x, y + 0.5 - c.y) || (out.data[i + 3] ?? NO_ALPHA) >= alpha) {
          continue;
        }
        out.data.set([...SHADE.ink, alpha], i);
      }
    }
  }
  return out;
}
/** One chunk of the cast layer: its pixels and where it sits. */
export type CastChunk = { readonly id: string; readonly pixels: Pixels; readonly x: number; readonly y: number; readonly overlay: Overlay };
/** The cast layer of a map: one multiply raster per 16 x 16-tile chunk that a caster's shadow reaches; rebuilt whole when the caster list changes (placements are static in play). */
export function castChunks(casters: readonly Caster[], cols: number, rows: number, tileW: number, tileH: number, rev: number): CastChunk[] {
  const out: CastChunk[] = [];
  for (let cy = 0; cy * CHUNK < rows; cy += 1) {
    for (let cx = 0; cx * CHUNK < cols; cx += 1) {
      const x = cx * CHUNK * tileW, y = cy * CHUNK * tileH, w = (Math.min(cols, (cx + 1) * CHUNK) - cx * CHUNK) * tileW, h = (Math.min(rows, (cy + 1) * CHUNK) - cy * CHUNK) * tileH;
      const rect: Rect = [x - PAD, y - PAD, x + w + PAD, y + h + PAD];
      const near = casters.filter((c) => meets(c, rect));
      if (near.length === 0) {
        continue;
      }
      const pixels = castRaster(near, x, y, w, h), id = `${CAST_ID}${rev}~${cx},${cy}`;
      out.push({ id, pixels, x, y, overlay: { band: "fxGround", sheet: { id, columns: 1, fw: w, fh: h }, x, y, op: "multiply" } });
    }
  }
  return out;
}
```

### `src/runtime/render/index.ts` (edit)
```diff
@@ -12,6 +12,7 @@ export { FOAM_PX, SHALLOW_PX, SHORE_DEFAULTS, SHORE_MAX, WAVE_GAP, shoreDistance
 export { SEE_THROUGH_DEFAULT, createSeeThrough } from "./canopy.ts";
 export { ANIM_HINT, MOTION_CAP, SHORE_MS, bakeMotion, motionAt, motionCell, pickMotion, shoreSettings, type Motion, type MotionBake, type MotionCtx, type MotionPart, type Ramp, type ShoreNotice, type ShorePlan, type ShoreStyle } from "./motion.ts";
 export { SHADE, SHADOW_ID, contactOverlay, stampOf, type Shadow, type Stamp } from "./shadow.ts";
+export { CAST32, CAST_ID, castChunks, castRaster, type CastChunk, type Caster } from "./cast.ts";
 export { BAKE_BUDGET, PLANS_MAX, createWorldMotion, type FrameSource, type ShoreMap, type WorldMotion, type WorldNote } from "./world-motion.ts";
 export { FX_PLAYER, clipEvents, clipPoints, crossed, frameStart, hitAt, nextChangeMs, ownLight, placeStep, pointAt, poseMs, startMs, stripNote, toTick, viewHitMs, type Box, type ClipEvent, type FxActor, type FxEvent, type FxNote, type FxPiece, type PointName, type PointTable, type Pt } from "./fx-player.ts";
 export { FEEL, mergeHolds, playerPx, shakeAt, shakeCam, shakeLen, shakePx, shiver, squashed, steadyUi, stopMs, warp, type Hold, type Kick, type Shake, type ShakeSetting } from "./feel.ts";
```

### `src/runtime/scene/world-scene.ts` (edit)
```diff
@@ -1,10 +1,10 @@
 import type { Notice } from "../../core/notice.ts";
-import { SHADOW_ID, badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, FEEL, FX_PLAYER, frameAt, frameStart, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, contactOverlay, footAt, stampOf, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type Shadow, type Stamp, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";
+import { SHADOW_ID, badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, FEEL, FX_PLAYER, frameAt, frameStart, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, contactOverlay, footAt, stampOf, castChunks, type Caster, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type Shadow, type Stamp, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";
 
 export type SceneAsset = { readonly sheet: Sheet; readonly clips?: readonly Clip[]; readonly tileProps?: Readonly<Record<string, { readonly anim?: string; readonly motion?: Motion | null }>>; readonly noMirror?: boolean; readonly box?: Box; readonly motion?: Motion | null; readonly styled?: boolean; readonly shadow?: readonly Shadow[] };
 export type SceneLayer = { readonly tileset: string | null; readonly aboveUnits: boolean; readonly visible: boolean; readonly tiles: readonly (number | null)[] };
 export type SceneUnit = { readonly id: string; readonly sprite: string; readonly at: { readonly c: number; readonly r: number }; readonly offset: { readonly dx: number; readonly dy: number } | null; readonly facing: "N" | "E" | "S" | "W" | null; readonly alive: boolean; readonly action?: string };
-export type SceneObject = { readonly assetId: string; readonly at: { readonly c: number; readonly r: number }; readonly z?: number; readonly motion?: Motion | null };
+export type SceneObject = { readonly assetId: string; readonly at: { readonly c: number; readonly r: number }; readonly z?: number; readonly motion?: Motion | null; readonly footprint?: { readonly w: number; readonly h: number } };
 export type SceneWorld = {
   readonly cols: number; readonly rows: number; readonly tileW: number; readonly tileH: number; readonly mapSeed: number;
   readonly assets: Readonly<Record<string, SceneAsset>>; readonly layers: readonly SceneLayer[];
@@ -45,6 +45,26 @@ function layersOf(world: SceneWorld, wm: WorldMotion, reduce: boolean): { ground
   return { ground, above };
 }
 
+/** A placed object's foot moves from its `at` cell's centre to the bottom-centre of its footprint's bottom row (art px; `at` is the bottom-left cell, the footprint grows right and up). */
+const objectShift = (o: SceneObject, world: SceneWorld): number => (((o.footprint ?? ONE_TILE).w - 1) * world.tileW) / 2;
+const ONE_TILE = { w: 1, h: 1 } as const;
+/** Placed objects move to the bottom-centre of their footprint as a draw offset (ox), so the row sort stays by `at` (standings pushes one object entry per object whose asset is known, in list order). */
+function placeObjects(list: Standing[], world: SceneWorld): Standing[] {
+  const objs = world.objects.filter((o) => world.assets[o.assetId] !== undefined);
+  let n = 0;
+  return list.map((st) => {
+    if (st.kind !== "object") {
+      return st;
+    }
+    const o = objs[n];
+    n += 1;
+    if (o === undefined) {
+      return st;
+    }
+    const ox = objectShift(o, world);
+    return ox === 0 ? st : { ...st, ox };
+  });
+}
 function standings(world: SceneWorld, wm: WorldMotion, reduce: boolean): Standing[] {
   const out: Standing[] = [];
   for (const o of world.objects) { const asset = world.assets[o.assetId]; if (asset === undefined) continue; const chosen = reduce ? null : pickMotion(asset.motion, undefined, o.motion); const planned = chosen === null ? null : wm.plan(chosen, asset.styled === true ? world.style?.ramps : undefined, false /* EA 33i A/B ruling 2: objects never play a clip yet, so clips never block sway */, asset.sheet.fw, asset.sheet.fh, who(o.assetId, asset.sheet.id)); out.push({ kind: "object", sheet: asset.sheet, c: o.at.c, r: o.at.r, ...(o.z === undefined ? {} : { z: o.z }), ...(planned === null ? {} : { motion: planned }) }); }
@@ -78,6 +98,8 @@ export function createSceneLink(source?: FrameSource): SceneLink {
   const notices: Notice[] = [], seen = new WeakSet<SceneAsset>(), bad = new WeakSet<Clip>(), prior = new Set<string>();
   const push = (row: Notice): void => { const k = `${row.code}\0${row.message}`; if (prior.has(k) || notices.length >= NOTICES_MAX) return; notices.push(row); };
   const stamps = new Map<string, Stamp>();
+  const casts = new Map<string, Pixels>();
+  let castKey: readonly SceneObject[] | null = null, castAssets: SceneWorld["assets"] | null = null, castRev = 0, castList: Overlay[] = [];
   const slots = new Map<string, { readonly id: string; readonly stamp: Stamp; readonly key: string }>();
   let stampN = 0;
   /** One contact shadow under each shown unit whose asset stores a sprite `shadow` (F3c-a): a cached stamp, multiplied in fxGround at the rounded foot. */
@@ -108,6 +130,31 @@ export function createSceneLink(source?: FrameSource): SceneLink {
     }
     return out;
   };
+  /** The per-chunk cast layer (F4b): one multiply overlay per chunk a placed object's stored shadow reaches, rebuilt when the objects list or the assets change. */
+  const castLayer = (world: SceneWorld): Overlay[] => {
+    if (castKey === world.objects && castAssets === world.assets) {
+      return castList;
+    }
+    castKey = world.objects;
+    castAssets = world.assets;
+    castRev += 1;
+    casts.clear();
+    const casters: Caster[] = [];
+    for (const o of world.objects) {
+      const shapes = world.assets[o.assetId]?.shadow;
+      if (shapes === undefined) {
+        continue;
+      }
+      const foot = footAt(o.at.c, o.at.r, world.tileW, world.tileH);
+      casters.push({ x: foot.x + objectShift(o, world), y: foot.y, shapes });
+    }
+    const chunks = castChunks(casters, world.cols, world.rows, world.tileW, world.tileH, castRev);
+    for (const ch of chunks) {
+      casts.set(ch.id, ch.pixels);
+    }
+    castList = chunks.map((ch) => ch.overlay);
+    return castList;
+  };
   const live = createFxLive(), see = createSeeThrough(), frames = source ?? ((): undefined => undefined), wm = createWorldMotion(frames), lags = new Map<string, Lag>();
   let fired: LiveEvent[] = [], views: Record<string, number> = {}, last = Number.NEGATIVE_INFINITY, copied = 0, shakeNow = { x: 0, y: 0 }, litNow = NO_LIT, rampNow: ShoreStyle["ramps"], due = Infinity;
   let prev: { assets: SceneWorld["assets"]; layers: SceneWorld["layers"]; objects: readonly SceneObject[]; overlays: readonly Overlay[]; key: string; scene: RenderScene; reduce: boolean; style: SceneWorld["style"]; water: SceneWorld["waterTiles"] } | undefined;
@@ -131,10 +178,10 @@ export function createSceneLink(source?: FrameSource): SceneLink {
     if (evBad) push({ code: "clipEventInvalid", message: who(id, asset.sheet.id) }); if (ptBad) push({ code: "clipPointsInvalid", message: who(id, asset.sheet.id) }); if (capBad) push({ code: "clipEventsOverCap", message: who(id, asset.sheet.id) });
   };
   const link: SceneLink = {
-    notices, pixels: (id) => squashed(id, frames) ?? lookPixels(id, (a, f, w, h) => squashed(a, frames) ?? frames(a, f, w, h), rampNow) ?? wm.pixels(id) ?? stamps.get(id)?.pixels, get fired() { return fired; }, get views() { return views; }, get shake() { return shakeNow; }, get lit() { return litNow; }, lagged: () => lags.size,
+    notices, pixels: (id) => squashed(id, frames) ?? lookPixels(id, (a, f, w, h) => squashed(a, frames) ?? frames(a, f, w, h), rampNow) ?? wm.pixels(id) ?? stamps.get(id)?.pixels ?? casts.get(id), get fired() { return fired; }, get views() { return views; }, get shake() { return shakeNow; }, get lit() { return litNow; }, lagged: () => lags.size,
     scene(world, clock) {
       rampNow = world.style?.ramps;
-      const reduce = clock?.reduce === true, finite = clock !== undefined && Number.isFinite(clock.tMs), raw = standings(world, wm, reduce), base = finite && clock !== undefined ? applyFeel(lags, raw, world, clock) : raw;
+      const reduce = clock?.reduce === true, finite = clock !== undefined && Number.isFinite(clock.tMs), raw = placeObjects(standings(world, wm, reduce), world), base = finite && clock !== undefined ? applyFeel(lags, raw, world, clock) : raw;
       let fxStanding: Standing[] = [], fxOverlays: Overlay[] = [], fxDots: SceneDot[] = [];
       if (finite && clock !== undefined) {
         const grid = { tileW: world.tileW, tileH: world.tileH, stepMs: clock.stepMs, mapSeed: world.mapSeed, ...(clock.lite === undefined ? {} : { lite: clock.lite }), ...(reduce ? { reduce: true } : {}), ...(clock.reduceFlashes === true ? { flashes: true } : {}), ...(clock.shake === undefined ? {} : { shake: clock.shake }), ...(world.style?.ramps === undefined ? {} : { ramps: world.style.ramps }) };
@@ -157,7 +204,8 @@ export function createSceneLink(source?: FrameSource): SceneLink {
       const ids = name === null || world.waterTiles === undefined ? undefined : world.waterTiles[name], kept = shore !== undefined && shore.tiles === tiles && shore.ids === ids && shore.style === world.style && shore.cols === world.cols && shore.rows === world.rows && shore.tileW === world.tileW && shore.tileH === world.tileH && shore.seed === world.mapSeed && shore.reduce === reduce ? shore.foam : undefined;
       const foam = kept ?? ((): Overlay[] => { const water = tiles !== undefined && ids !== undefined ? new Uint8Array(world.cols * world.rows) : null; if (water !== null && tiles !== undefined && ids !== undefined) { const wet = new Set(ids); for (let i = 0; i < water.length; i += 1) water[i] = wet.has(tiles[i] ?? -1) ? 1 : 0; } const next = world.style === undefined ? [] : wm.shore(water === null ? null : { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, water }, world.style, reduce); shore = { tiles, ids, style: world.style, cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, seed: world.mapSeed, reduce, foam: next }; return next; })();
       const contact = contacts(world);
-      const scene: RenderScene = { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, ground: built.ground, above: built.above, standing: fxStanding.length > 0 ? [...base, ...fxStanding] : base, overlays: foam.length === 0 && fxOverlays.length === 0 && contact.length === 0 ? world.overlays : [...contact, ...foam, ...world.overlays, ...fxOverlays], ...(fxDots.length > 0 ? { dots: fxDots } : {}), ...(wake !== undefined ? { dueMs: wake } : {}) };
+      const cast = castLayer(world);
+      const scene: RenderScene = { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, ground: built.ground, above: built.above, standing: fxStanding.length > 0 ? [...base, ...fxStanding] : base, overlays: foam.length === 0 && fxOverlays.length === 0 && contact.length === 0 && cast.length === 0 ? world.overlays : [...cast, ...contact, ...foam, ...world.overlays, ...fxOverlays], ...(fxDots.length > 0 ? { dots: fxDots } : {}), ...(wake !== undefined ? { dueMs: wake } : {}) };
       prev = { assets: world.assets, layers: world.layers, objects, overlays, key, scene, reduce, style: world.style, water: world.waterTiles }; take(); return see(scene, world.seeThroughCanopy);
     },
   };
```

### `tests/FLOOR` (edit)
```diff
@@ -1 +1 @@
-1360
+1366
```

### `tests/core/grid.test.ts` (edit)
```diff
@@ -96,15 +96,15 @@ test("wrapEdges is ignored with a notice", () => {
   assert.equal(grid.step({ c: 0, r: 0 }, "w"), null);
 });
 
-test("non-1x1 footprint plays 1x1", () => {
+test("non-1x1 footprint closes every cell of the footprint (F4b: footprint live)", () => {
   const map = blank(2, 1);
   const grid = createGrid({
     ...map,
     objects: [{ id: "wide", at: { c: 0, r: 0 }, blocks: true, footprint: { w: 2, h: 1 } }],
   }, TILES);
-  assert.deepEqual(grid.notices.map((n) => n.code), ["footprintIgnored"]);
+  assert.deepEqual(grid.notices.map((n) => n.code), []);
   assert.equal(grid.isOpen({ c: 0, r: 0 }), false);
-  assert.equal(grid.isOpen({ c: 1, r: 0 }), true);
+  assert.equal(grid.isOpen({ c: 1, r: 0 }), false);
 });
 
 test("reachable respects walls, closed cells, maxSteps and isBlocked", () => {
@@ -119,3 +119,10 @@ test("reachable respects walls, closed cells, maxSteps and isBlocked", () => {
   assert.deepEqual(grid.neighbours({ c: 0, r: 2 }).map((at) => `${at.c},${at.r}`), ["0,1", "1,2"]);
   assert.equal(grid.reachable({ c: 20, r: 0 }, 9).size, 0);
 });
+
+test("F4b footprint: at is the bottom-left cell and {w,h} grows right and up; off-map and blocking overlaps warn by name and the object is skipped; a non-blocking footprint closes nothing", () => {
+  const objects = [{ id: "house", at: { c: 1, r: 2 }, blocks: true, footprint: { w: 2, h: 2 } }, { id: "over", at: { c: 2, r: 1 }, blocks: true }, { id: "off", at: { c: 3, r: 0 }, blocks: true, footprint: { w: 1, h: 2 } }, { id: "oak", at: { c: 0, r: 0 }, footprint: { w: 1, h: 1 } }];
+  const grid = createGrid({ ...blank(4, 3), objects }, TILES), shut = [[1, 2], [2, 2], [1, 1], [2, 1]];
+  assert.deepEqual(grid.notices.map((n) => [n.code, n.at]), [["footprintOverlap", { c: 2, r: 1 }], ["footprintOffMap", { c: 3, r: 0 }]]);
+  assert.deepEqual([shut.every(([c, r]) => !grid.isOpen({ c: c ?? 0, r: r ?? 0 })), grid.isOpen({ c: 3, r: 0 }), grid.isOpen({ c: 0, r: 0 }), grid.isOpen({ c: 1, r: 0 })], [true, true, true, true]);
+});
```

### `tests/project/map.test.ts` (edit)
```diff
@@ -15,7 +15,7 @@ test("the 6x9 and 12x12 fixtures load and build a grid (M8); unknown keys are dr
   assert.equal(small.doc.logic.terrain.length === 54 && big.doc.logic.terrain.length === 144 && !("layers" in small.doc) && "layers" in raw && createGrid(small.doc, tiles).isOpen({ c: 0, r: 0 }), true);
   const grid = createGrid(big.doc, tiles);
   assert.equal(grid.isOpen({ c: 5, r: 5 }) === false && grid.isOpen({ c: 3, r: 3 }) === false, true);
-  assert.deepEqual(grid.notices.map((n) => n.code), ["footprintIgnored"]);
+  assert.deepEqual(grid.notices.map((n) => n.code), []);
   const logic = raw.logic as { terrain: unknown };
   const dropped = readMap({ ...raw, paths: [], logic: { ...logic, lanes: [0] } });
   assert.equal(dropped.ok && !("paths" in dropped.doc) && !("lanes" in dropped.doc.logic), true);
```

### `tests/runtime/render/f4b-cast.test.ts` (new)
```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { CAST32, CAST_ID, castChunks, castRaster, type Caster } from "../../../src/runtime/render/index.ts";
import { createSceneLink, type SceneAsset, type SceneWorld } from "../../../src/runtime/scene/world-scene.ts";
import { A32, shade } from "../../../tools/f3c-trial/sun.ts";
const OAK: Caster["shapes"] = [["e", 11, -3.5, 16.5, 8]], HOUSE: Caster["shapes"] = [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]];
const sprite = (id: string, shadow: Caster["shapes"]): SceneAsset => ({ sheet: { id, columns: 1, fw: 32, fh: 32 }, shadow });
const world = (over: Partial<SceneWorld> = {}): SceneWorld => ({ cols: 20, rows: 18, tileW: 32, tileH: 32, mapSeed: 1, assets: { oak: sprite("oak", OAK), house: sprite("house", HOUSE) }, layers: [], units: [], objects: [], overlays: [], ...over });
test("F4b cast raster: the engine port is byte-equal to the F3c trial's shade() at the cast strength (8/32, k already in the stored shapes), and two shadows merge to one alpha", () => {
  const casters: Caster[] = [{ x: 48, y: 64, shapes: OAK }, { x: 60, y: 62, shapes: HOUSE }];
  const ref = shade(casters.map((c) => ({ ...c, k: 1, a32: A32.cast })), 0, 0, 128, 96), got = castRaster(casters, 0, 0, 128, 96);
  assert.equal(CAST32, A32.cast);
  assert.ok(Buffer.from(got.data).equals(Buffer.from(ref.data)), "byte-equal to shade()");
  assert.equal(new Set(Array.from({ length: got.w * got.h }, (_, i) => got.data[i * 4 + 3]).filter((a) => a !== 0)).size, 1);
});
test("F4b per-chunk cast layer: one multiply fxGround overlay per 16 x 16-tile chunk a shadow reaches, sized to the chunk (edge chunks cut to the map), nothing for an empty list", () => {
  const near: Caster = { x: 16 * 32 - 4, y: 16 * 32 - 4, shapes: OAK }, chunks = castChunks([near], 20, 18, 32, 32, 3);
  assert.deepEqual(chunks.map((ch) => [ch.id, ch.x, ch.y, ch.pixels.w, ch.pixels.h, ch.overlay.band, ch.overlay.op]), [[`${CAST_ID}3~0,0`, 0, 0, 512, 512, "fxGround", "multiply"], [`${CAST_ID}3~1,0`, 512, 0, 128, 512, "fxGround", "multiply"], [`${CAST_ID}3~0,1`, 0, 512, 512, 64, "fxGround", "multiply"], [`${CAST_ID}3~1,1`, 512, 512, 128, 64, "fxGround", "multiply"]]);
  assert.deepEqual(castChunks([], 20, 18, 32, 32, 1), []);
  assert.deepEqual(castChunks([{ x: 40, y: 40, shapes: OAK }], 20, 18, 32, 32, 1).map((ch) => ch.id), [`${CAST_ID}1~0,0`]);
});
test("F4b scene: placed objects cast from the footprint's bottom-centre, sit under contact shadows, are served through pixels(), and the layer is rebuilt only when the objects list changes", () => {
  const link = createSceneLink(), objects = [{ assetId: "house", at: { c: 3, r: 6 }, footprint: { w: 2, h: 1 } }, { assetId: "oak", at: { c: 4, r: 2 } }], hero = (c: number): SceneWorld["units"] => [{ id: "u", sprite: "oak", at: { c, r: 1 }, offset: null, facing: null, alive: true }], w = world({ objects, units: hero(1) });
  const a = link.scene(w), cast = a.overlays.filter((o) => o.sheet.id.startsWith(CAST_ID));
  assert.deepEqual([cast.length, a.overlays[0]?.sheet.id.startsWith(CAST_ID), a.overlays.length > 1], [1, true, true], "the cast layer comes first, under the unit's contact shadow");
  const px = link.pixels(cast[0]?.sheet.id ?? ""), ref = castRaster([{ x: 4 * 32, y: 7 * 32, shapes: HOUSE }, { x: 4.5 * 32, y: 3 * 32, shapes: OAK }], 0, 0, 512, 512);
  assert.ok(px !== undefined && Buffer.from(px.data).equals(Buffer.from(ref.data)), "house foot at x = (3 + 2/2) * 32, oak at its cell centre");
  const house = a.standing.find((s) => s.kind === "object" && s.sheet.id === "house");
  assert.deepEqual([house?.c, house?.r, house?.ox], [3, 6, 16]);
  assert.equal(link.scene({ ...w, units: hero(2) }).overlays.find((o) => o.sheet.id.startsWith(CAST_ID))?.sheet.id, cast[0]?.sheet.id, "same list, same layer");
  assert.notEqual(link.scene(world({ objects: [...objects] })).overlays.find((o) => o.sheet.id.startsWith(CAST_ID))?.sheet.id, cast[0]?.sheet.id, "a new list rebuilds");
  assert.equal(link.scene(world({ objects: [{ assetId: "none", at: { c: 1, r: 1 } }] })).overlays.some((o) => o.sheet.id.startsWith(CAST_ID)), false);
});
```

### `tests/runtime/render/sun-driver.test.ts` (edit)
```diff
@@ -243,5 +243,6 @@ test("F3c-b2s r7b (QA R3): the pane's translate is rounded in device px (then di
       r.run(1, false);
       assert.deepEqual((r.pane.style.transform.match(/-?[\d.]+/g) ?? []).slice(0, 2).map((v) => Math.abs(Number(v) * dpr - Math.round(Number(v) * dpr)) < 1e-6), [true, true], `dpr ${dpr}, pan +${x}: translate ${r.pane.style.transform} is whole device px`);
     }
+    r.driver.dispose();
   }
 });
```

### `tests/sim/bot.test.ts` (edit)
```diff
@@ -7,7 +7,7 @@ import { bot, forward, reachFarRow, seedless } from "./ai.ts";
 import { input } from "./input.ts";
 import { counter, seatAll } from "./seats.ts";
 const base = { victory: reachFarRow, fuse: 60000, maxRounds: 40, maxSimMs: 600000 };
-const boards = [["stage-fixed", ["player", "wolves"], 48, 2, "afc89d56f89737ea6b86d1a8c66bed31a2f3005aaa4d0ce37484830b880bee75"], ["stage-weighted", ["player", "rival"], 22, 28, "b8007292ad5af0b6555009c05c1945a5a9a89ef510f8044a87d5da2b3c02ef6c"]] as const;
+const boards = [["stage-fixed", ["player", "wolves"], 48, 2, "afc89d56f89737ea6b86d1a8c66bed31a2f3005aaa4d0ce37484830b880bee75"], ["stage-weighted", ["player", "rival"], 22, 28, "6a38aa3b1d4dfd0abbbd08bf038e2a481d04b90f36c77e22f1d87b533e3ba65f"]] as const;
 const sha = (value: unknown): string => createHash("sha256").update(JSON.stringify(value)).digest("hex");
 const botMatch = (stage: "stage-fixed" | "stage-weighted", sides: readonly ("player" | "wolves" | "rival")[], seed: number, intents: IntentHook = bot(seed)) => {
   const world = createWorld(seedless(input(stage, seed))), seats = seatAll(world, sides, intents, 200);
```

### `tests/sim/exploit-levels.test.ts` (edit)
```diff
@@ -72,9 +72,9 @@ test("exploit levels smoke (step 19) pins the four hunter lines", (t) => {
   }
   assert.deepEqual(lines, [
     "exploit levels smoke btf-side stage-fixed seeds 1-20: runs 20 failed 0 steps 1746 rejects 485 unlocked 0 buckets [] hashes b4200d6ec2acfe7d95498be21f27f3cb881476717867ad97627d2d07cdb874eb",
-    "exploit levels smoke btf-side stage-weighted seeds 1-20: runs 20 failed 0 steps 2337 rejects 689 unlocked 5 buckets [] hashes 78bc5fb6de8e44e404f1ed9a0c4a57cf47bff84acd556e9d47c61af1da7dde6c",
+    "exploit levels smoke btf-side stage-weighted seeds 1-20: runs 20 failed 0 steps 2337 rejects 689 unlocked 5 buckets [] hashes 2fdde973f9e7b191dea6bc419f470db1a5f5b0895edfd0327dba8309e5fd571d",
     "exploit levels smoke quick-unit stage-fixed seeds 1-20: runs 20 failed 0 steps 1746 rejects 484 unlocked 1 buckets [] hashes 1bdb13470d2e0e45776099e3d7a58d1330b3b91bf7b154348d7d4fde2ceb70ba",
-    "exploit levels smoke quick-unit stage-weighted seeds 1-20: runs 20 failed 0 steps 2337 rejects 689 unlocked 5 buckets [] hashes 7e7ee7a6ac6f7f1ebffd4fe301f944f592974483e50f4c3ebed30b53fa2b0866",
+    "exploit levels smoke quick-unit stage-weighted seeds 1-20: runs 20 failed 0 steps 2337 rejects 689 unlocked 5 buckets [] hashes 8e3df48fe010b4a47da514f6a478febad08045b1c3863016a390ff993f5ab137",
   ]);
 });
 test("the hunter's settings are its own (step 19) and the kind and check lists are frozen", () => {
```

### `tests/sim/levels.test.ts` (edit)
```diff
@@ -53,11 +53,11 @@ test("levels smoke (step 18): both bars, the quick per-unit rules, replay and re
   }
   assert.deepEqual(lines, [
     "levels smoke btf-side stage-fixed seeds 1-20: win 18 lose 2 draw 0 timeout 0 reached 18 offers 17 unlocked 13 history 6b91cebadee3a4bfc960daecb92a6b51b673139250cbde83f5767b8cfda5fc53",
-    "levels smoke btf-side stage-weighted seeds 1-20: win 5 lose 15 draw 0 timeout 0 reached 64 offers 40 unlocked 40 history 3a58d03a4ee6980e394fe76d6343ca8bd5617151df6d099119c688a2f2592a64",
+    "levels smoke btf-side stage-weighted seeds 1-20: win 5 lose 15 draw 0 timeout 0 reached 64 offers 40 unlocked 40 history 8a639ef164ca230e436c783500f75f91a8679f2883c5ec41f3db36c4d7088261",
     "levels smoke btf-unit stage-fixed seeds 1-20: win 18 lose 2 draw 0 timeout 0 reached 0 offers 0 unlocked 0 history f09905f4472d21fa7c0b7726eef350b9d9ba07704f44fcc0e5cf127b1d78d9af",
-    "levels smoke btf-unit stage-weighted seeds 1-20: win 5 lose 15 draw 0 timeout 0 reached 8 offers 6 unlocked 3 history 885c1a7b242dc260ea640021230ea04e0cd85322178ff3862eccdb49b851bd44",
+    "levels smoke btf-unit stage-weighted seeds 1-20: win 5 lose 15 draw 0 timeout 0 reached 8 offers 6 unlocked 6 history ad8527d3f37c8aca30daeda3014d81ae18083fe166d71aaf98b8938ac4a69079",
     "levels smoke quick-unit stage-fixed seeds 1-20: win 18 lose 2 draw 0 timeout 0 reached 283 offers 167 unlocked 151 history 5a8d757fd935d9b95e1b589b8b4a5c672bfcaaf2cba0f914314715eff53f448d",
-    "levels smoke quick-unit stage-weighted seeds 1-20: win 5 lose 15 draw 0 timeout 0 reached 320 offers 160 unlocked 160 history ac883a9882f1a8c8315c666be603a697603aa466134a5e2f88be9503e03bcd30",
+    "levels smoke quick-unit stage-weighted seeds 1-20: win 5 lose 15 draw 0 timeout 0 reached 320 offers 160 unlocked 160 history 5f77a3cf20ae765be52cb647113464155950b6d022b17768f914eb09cec71c81",
   ]);
 });
 test("the chaos checks hold with levelling on and the run replays from its JSON", () => {
```

### `tests/sim/player.test.ts` (edit)
```diff
@@ -14,7 +14,7 @@ const idle = (): SimWorld => { const world = createWorld(input("stage-fixed"));
 const cell = (c: number, r: number): Intent => ({ type: "TargetCell", at: { c, r } });
 const sel = (unitId: string): Intent => ({ type: "SelectUnit", unitId });
 test("the test AI as intents through the player driver gives the same 50-seed histories, byte for byte", () => {
-  const pins = [["stage-fixed", ["player", "wolves"], 48, 2, "afc89d56f89737ea6b86d1a8c66bed31a2f3005aaa4d0ce37484830b880bee75"], ["stage-weighted", ["player", "rival"], 22, 28, "b8007292ad5af0b6555009c05c1945a5a9a89ef510f8044a87d5da2b3c02ef6c"]] as const;
+  const pins = [["stage-fixed", ["player", "wolves"], 48, 2, "afc89d56f89737ea6b86d1a8c66bed31a2f3005aaa4d0ce37484830b880bee75"], ["stage-weighted", ["player", "rival"], 22, 28, "6a38aa3b1d4dfd0abbbd08bf038e2a481d04b90f36c77e22f1d87b533e3ba65f"]] as const;
   for (const [stage, sides, win, lose, hash] of pins) {
     const count = { win: 0, lose: 0, draw: 0, timeout: 0 }; const histories = [];
     for (let seed = 1; seed <= 50; seed += 1) {
```

### `tests/sim/script.test.ts` (edit)
```diff
@@ -5,7 +5,7 @@ import { report } from "../../scripts/sim.ts";
 test("the sim script's report is the 50-seed batch, byte for byte", () => {
   assert.deepEqual(report(50, 60000), [
     "stage-fixed seeds 1-50: win 48 lose 2 draw 0 timeout 0 history afc89d56f89737ea6b86d1a8c66bed31a2f3005aaa4d0ce37484830b880bee75",
-    "stage-weighted seeds 1-50: win 22 lose 28 draw 0 timeout 0 history b8007292ad5af0b6555009c05c1945a5a9a89ef510f8044a87d5da2b3c02ef6c",
+    "stage-weighted seeds 1-50: win 22 lose 28 draw 0 timeout 0 history 6a38aa3b1d4dfd0abbbd08bf038e2a481d04b90f36c77e22f1d87b533e3ba65f",
   ]);
   assert.throws(() => report(0, 60000), RangeError);
 });
```

### `tests/sim/world.test.ts` (edit)
```diff
@@ -24,7 +24,7 @@ test("the host seed is used when the stage has none; picks use the pool stream",
   const placed = resolvePlacements(stage.doc, map.doc, src.chosen, (weights) => pool.weighted(weights));
   assert.equal(w.seed, 7);
   assert.deepEqual(w.units.all().map((u) => u.unitId), placed.placements.map((p) => p.unitId));
-  assert.deepEqual(w.notices.map((n) => n.code), ["footprintIgnored", ...placed.notices.map((n) => n.code)]);
+  assert.deepEqual(w.notices.map((n) => n.code), [...placed.notices.map((n) => n.code)]);
 });
 test("a bad document is a hard error", () => {
   const src = input("stage-fixed");
```

### `tests/tools/f4b1-objects.test.ts` (new)
```ts
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { CAST_ID } from "../../src/runtime/render/index.ts";
import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
import { picturesFor } from "../../tools/play-stage/art.ts";
import { createPlay } from "../../tools/play-stage/board.ts";
import { ROOT } from "../../tools/play-stage/build.ts";
import { sourceOf } from "../../tools/play-stage/looks.ts";
import { objectAssets, objectsOf } from "../../tools/play-stage/objects.ts";
import { openProject } from "../../tools/play-stage/project.ts";
const DEMO = "data/templates/demo.tileproj", OAK1 = "asset_07aac8f778572536", OAK2 = "asset_fdf4ea322976111f", HOUSE = "asset_4e35d3f410735c07";
function files(dir: string, base = ""): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const name of readdirSync(join(ROOT, dir, base))) {
    const rel = base === "" ? name : `${base}/${name}`;
    if (statSync(join(ROOT, dir, rel)).isDirectory()) {
      Object.assign(out, files(dir, rel));
    } else if (rel.endsWith(".json")) {
      out[rel] = JSON.parse(readFileSync(join(ROOT, dir, rel), "utf8")) as unknown;
    }
  }
  return out;
}
function png(id: string): { assetId: string; w: number; h: number } {
  const b = readFileSync(join(ROOT, DEMO, `assets/${id}.png`));
  return { assetId: id, w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
test("F4b objectsOf: placed objects keep assetId and footprint (default 1 x 1); no asset, off the map, or a footprint off the map is skipped; ids are listed once", () => {
  const map = { cols: 4, rows: 3, objects: [{ assetId: "a", at: { c: 0, r: 2 }, footprint: { w: 2, h: 3 } }, { assetId: "b", at: { c: 3, r: 2 } }, { at: { c: 1, r: 1 } }, { assetId: "a", at: { c: 4, r: 0 } }, { assetId: "c", at: { c: 3, r: 1 }, footprint: { w: 2, h: 1 } }, { assetId: "d", at: { c: 1, r: 0 }, footprint: { w: 1, h: 2 } }, { assetId: "a", at: { c: 1, r: 1 }, footprint: { w: 0, h: 1 } }] };
  assert.deepEqual(objectsOf(map), [{ assetId: "a", at: { c: 0, r: 2 }, footprint: { w: 2, h: 3 } }, { assetId: "b", at: { c: 3, r: 2 } }, { assetId: "a", at: { c: 1, r: 1 } }]);
  assert.deepEqual([objectAssets(map), objectsOf(null), objectsOf({ cols: 2, rows: 2, objects: "x" })], [["a", "b"], [], []]);
});
test("F4b Test: the demo's two oaks and the red house (2 x 1, non-blocking) are loaded, drawn standing at their footprints, and cast into the per-chunk layer under the units", () => {
  const opened = openProject(files(DEMO)), docs = opened.docs ?? assert.fail(opened.error ?? "no docs"), play = createPlay(docs);
  const want = picturesFor(docs.manifest, docs.map, docs.sprites ?? {}).map((p) => p.assetId);
  assert.ok([OAK1, OAK2, HOUSE].every((id) => want.includes(id)), "object pictures are loaded with the map's");
  assert.deepEqual(play.pictures(want.map(png)), []);
  const scene = play.scene(), placed = scene.objects.filter((o) => [OAK1, OAK2, HOUSE].includes(o.assetId));
  assert.equal(play.scene().objects, scene.objects, "one objects array between frames, so the scene cache and the cast layer hold");
  assert.deepEqual(placed.map((o) => [o.assetId, o.at.c, o.at.r, "footprint" in o ? o.footprint?.w : 1, "footprint" in o ? o.footprint?.h : 1]), [[OAK1, 4, 2, 1, 1], [OAK2, 5, 5, 1, 1], [HOUSE, 3, 6, 2, 1]]);
  assert.deepEqual([play.world.grid.isOpen({ c: 4, r: 2 }), play.world.grid.isOpen({ c: 3, r: 6 }), play.world.grid.isOpen({ c: 5, r: 5 }), play.world.grid.notices.filter((n) => n.code.startsWith("footprint")).length], [true, true, true, 0], "non-blocking (EA ruling 2); (4, 6) under the house is the demo's wall block");
  const sc = createSceneLink(sourceOf(() => undefined)).scene(scene, { tMs: 0, stepMs: 16 }), objs = sc.standing.filter((s) => s.kind === "object" && [OAK1, OAK2, HOUSE].includes(s.sheet.id));
  assert.deepEqual(objs.map((s) => [s.sheet.id, s.c, s.r, s.ox ?? 0]), [[OAK1, 4, 2, 0], [OAK2, 5, 5, 0], [HOUSE, 3, 6, 16]]);
  assert.deepEqual(sc.overlays.filter((o) => o.sheet.id.startsWith(CAST_ID)).map((o) => [o.band, o.op, o.x, o.y]), [["fxGround", "multiply", 0, 0]]);
});
```

### `tools/play-stage/art.ts` (edit)
```diff
@@ -1,3 +1,5 @@
+const NO_TILESET = "";
+import { objectAssets } from "./objects.ts";
 import type { Pixels } from "../../src/runtime/render/bakes.ts";
 import type { Anchor, Clip } from "../../src/runtime/render/types.ts";
 import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
@@ -24,7 +26,7 @@ export function layersOf(map: unknown): SceneLayer[] {
 }
 /** Tileset pictures the map's layers name and sprite pictures the units name, each once, sorted. */
 export function picturesFor(manifest: unknown, map: unknown, sprites: Readonly<Record<string, string>>): Picture[] {
-  const bag = assetsOf(manifest), ids = new Set([...layersOf(map).map((l) => l.tileset ?? ""), ...Object.values(sprites)]);
+  const bag = assetsOf(manifest), ids = new Set([...layersOf(map).map((l) => l.tileset ?? NO_TILESET), ...Object.values(sprites), ...objectAssets(map)]);
   return [...ids].sort().map((id) => [id, Object.hasOwn(bag, id) ? bag[id] : undefined] as const).flatMap(([id, meta]) => (isObj(meta) && (meta["kind"] === "tileset" || meta["kind"] === "sprite") && typeof meta["ext"] === "string" && /^[a-z0-9]{1,8}$/.test(meta["ext"]) ? [{ assetId: id, file: `assets/${id}.${meta["ext"]}`, tiles: meta["kind"] === "tileset" }] : []));
 }
 function clipsOf(meta: Obj, frames: number): Clip[] {
```

### `tools/play-stage/board.ts` (edit)
```diff
@@ -1,3 +1,4 @@
+import { objectsOf } from "./objects.ts";
 import { installOne } from "../../src/rules/behaviours/registry.ts";
 import { reachCells, walkTo } from "../../src/rules/move/path.ts";
 import { STEP_PATTERN } from "../../src/rules/move/step-pattern.ts";
@@ -7,7 +8,7 @@ import { createGestureMapper } from "../../src/runtime/input/gestures.ts";
 import type { PointerSample } from "../../src/runtime/input/types.ts";
 import type { Pixels } from "../../src/runtime/render/bakes.ts";
 import type { Sheet } from "../../src/runtime/render/types.ts";
-import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
+import type { SceneAsset, SceneLayer, SceneObject } from "../../src/runtime/scene/world-scene.ts";
 import { createPlayer } from "../../src/sim/player.ts";
 import type { DoorIntent } from "../../src/sim/types.ts";
 import { createWorld } from "../../src/sim/world.ts";
@@ -93,11 +94,14 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
   const player = createPlayer(world, { side: sides.me, moveMs, nextId: () => `p${n += 1}`, step, spellOf: (id) => { const u = world.units.get(id); return u === undefined ? undefined : spellRef(body.rules, u.unitId); } });
   const bot = botAbilityPriority({ setup: body.rules, stepReach: step.reach, actionsPerTurn: budget.actionsPerTurn });
   const cell = cellOf(body.manifest, body.map), REACH = sheet("play:reach-player", cell), PATH = sheet("play:path-player", cell), AIM_A = sheet("play:aim-attack", cell), AIM_S = sheet("play:aim-spell", cell);
+  const placed = objectsOf(body.map);
   const gestures = createGestureMapper({ cellPx: cell.w, tapMaxPx: 12, holdMs: 500 }, { cols: world.grid.cols, rows: world.grid.rows, unitAt: (at) => world.units.occupantAt(at) });
   const fx = createPlayFx(body.effects, (caster, ref) => { const id = world.units.get(caster)?.unitId; return id === undefined || body.fxOf === undefined ? undefined : body.fxOf[`${id}|${ref}`]; }, body.fxBuiltins, cell), paint = new Map<string, { readonly sprite: string; readonly asset: SceneAsset }>(), seen = new Map<string, string>();
   let looks = dress(world.grid, body.looks, false, cell), artBox: Record<string, SceneAsset> | null = null, artKey = "", shots: Readonly<Record<string, SceneAsset>> = {}, drawn: SceneLayer[] = [], memo = new WeakMap<readonly SceneLayer[], readonly SceneLayer[]>();
   /** With map picture layers loaded, they replace the synthetic ground (layer 0); one array per base, so the scene cache holds. */
   const layered = (base: readonly SceneLayer[]): readonly SceneLayer[] => (drawn.length === 0 ? base : (memo.get(base) ?? memo.set(base, [...drawn, ...base.slice(1)]).get(base) ?? base));
+  /** The dressing's objects plus the map's placed ones (F4b): one array per dressing array, so the scene cache and the cast layer hold between frames. */
+  const withPlaced = new WeakMap<readonly SceneObject[], readonly SceneObject[]>(), objectsWith = (base: readonly SceneObject[]): readonly SceneObject[] => (placed.length === 0 ? base : (withPlaced.get(base) ?? withPlaced.set(base, [...base, ...placed]).get(base) ?? base));
   const marks = (body.links ?? []).map((link) => ({ band: "fxGround" as const, sheet: sheet(`play:link-${Object.hasOwn(SHAPE, link.type) ? link.type : "link"}`, cell), x: link.at.c * cell.w, y: link.at.r * cell.h }));
   for (const u of world.units.all()) { const recipeId = recipeIn(body.recipes, u.unitId).id, tone = paintOf(u.side, sides.me), prior = seen.get(recipeId); if (prior === undefined) seen.set(recipeId, tone); paint.set(u.id, { sprite: prior === undefined || prior === tone ? recipeId : `${recipeId}@${tone}`, asset: unitAsset(`${recipeId}@${tone}`, cell) }); }
   let selected: string | null = null, pending: Sq | null = null, reach: Sq[] = [], preview: Sq[] = [], walk: Walk | null = null, aims: Sq[] = [], aimKind: "basic" | "spell" = "basic", followId: string | null = null, onLand: (() => void) | null = null;
@@ -167,7 +171,7 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
       const key = world.units.all().map((u) => paint.get(u.id)?.sprite ?? "").join("\0"); if (artBox === null || artKey !== key) { artKey = key; artBox = { ...looks.assets, ...shots, "play:fx": { sheet: { id: "play:fx", columns: 4, fw: cell.w, fh: cell.h } } }; }
       const assets = artBox;
       const units = world.units.all().map((u) => { const row = paint.get(u.id), pic = body.sprites?.[u.unitId]; if (row === undefined) throw new Error("play: paint"); assets[row.sprite] = row.asset; return { id: u.id, sprite: pic !== undefined && Object.hasOwn(shots, pic) ? pic : row.sprite, at: { c: u.at.c, r: u.at.r }, offset: u.offset, facing: u.facing, alive: u.alive }; });
-      return { cols: world.grid.cols, rows: world.grid.rows, tileW: cell.w, tileH: cell.h, mapSeed: world.seed, assets, layers: layered(looks.layers), units, objects: looks.objects, overlays, effects: fx.ingest(world.log, world.clock.stepMs, world.clock.now()), style: looks.style, waterTiles: looks.waterTiles, seeThroughCanopy: true as const };
+      return { cols: world.grid.cols, rows: world.grid.rows, tileW: cell.w, tileH: cell.h, mapSeed: world.seed, assets, layers: layered(looks.layers), units, objects: objectsWith(looks.objects), overlays, effects: fx.ingest(world.log, world.clock.stepMs, world.clock.now()), style: looks.style, waterTiles: looks.waterTiles, seeThroughCanopy: true as const };
     },
   };
 }
```

### `tools/play-stage/objects.ts` (new)
```ts
import type { SceneObject } from "../../src/runtime/scene/world-scene.ts";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const ONE = 1;
const whole = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
/** A map's placed objects (`objects[]`, read from the raw map doc, which keeps `assetId`) as scene objects. Default footprint 1 x 1. Objects with no asset, off the map, or whose footprint runs off the map are skipped, as the grid skips them (footprintOffMap). F4b2 adds the nudge. */
export function objectsOf(map: unknown): SceneObject[] {
  const doc = isObj(map) ? map : {}, list = Array.isArray(doc["objects"]) ? doc["objects"] : [], cols = whole(doc["cols"]) ? doc["cols"] : 0, rows = whole(doc["rows"]) ? doc["rows"] : 0;
  const out: SceneObject[] = [];
  for (const item of list) {
    if (!isObj(item) || typeof item["assetId"] !== "string" || !isObj(item["at"])) {
      continue;
    }
    const c = item["at"]["c"], r = item["at"]["r"];
    if (!whole(c) || !whole(r) || c < 0 || r < 0 || c >= cols || r >= rows) {
      continue;
    }
    const fp = item["footprint"], footprint = isObj(fp) && whole(fp["w"]) && whole(fp["h"]) && fp["w"] >= 1 && fp["h"] >= 1 ? { w: fp["w"], h: fp["h"] } : undefined;
    if (c + (footprint?.w ?? ONE) > cols || r + ONE < (footprint?.h ?? ONE)) {
      continue;
    }
    out.push({ assetId: item["assetId"], at: { c, r }, ...(footprint === undefined ? {} : { footprint }) });
  }
  return out;
}
/** The asset ids the map's objects name, each once. */
export const objectAssets = (map: unknown): string[] => [...new Set(objectsOf(map).map((o) => o.assetId))].sort();
```

### r2: `tools/f3c-b-trial/build.ts` (edit, against the r1 tip)
```diff
diff --git a/tools/f3c-b-trial/build.ts b/tools/f3c-b-trial/build.ts
index 97ed007..a86bce3 100644
--- a/tools/f3c-b-trial/build.ts
+++ b/tools/f3c-b-trial/build.ts
@@ -1,9 +1,24 @@
 import { execFileSync } from "node:child_process";
-import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
+import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
 import { dirname, join } from "node:path";
 import { fileURLToPath } from "node:url";
 import { build as play, refuse, ROOT, sha, toJs } from "../play-stage/build.ts";
+import { filesModule, markPage } from "../export/game.ts";
+import { FILES, PROJECT } from "../play-stage/game.ts";
 /** F3c-b2 phone trial build (gh-pages subpath f3c-b/, published by CoS only with the CEO's typed OK; the merge waits on its tables): Test's page as a dev build (the driver and camera reachable), plus trial.js and the F3c-T table it reads, loaded before the page. trial.json names their sums beside play's build.json. */
+/** F4b1 r2 (QA served check, 16 Dec): the page opens the demo project Test opens, with its pictures, through the exported game's route (data-game, project/files.js, project/assets/). The bundled fixture has no assets, so its objects and their shadows are not drawn. */
+export const DEMO = "data/templates/demo.tileproj";
+function demo(out: string, root: string, sums: Record<string, string>): void {
+  const dir = join(root, DEMO), pics = join(out, PROJECT, "assets");
+  const files = filesModule(Object.fromEntries(readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".json")).map((rel) => [rel.replaceAll("\\", "/"), readFileSync(join(dir, rel), "utf8")])));
+  mkdirSync(pics, { recursive: true });
+  writeFileSync(join(out, FILES), files);
+  sums[FILES] = sha(files);
+  for (const name of readdirSync(join(dir, "assets")).sort()) {
+    copyFileSync(join(dir, "assets", name), join(pics, name));
+    sums[`${PROJECT}assets/${name}`] = sha(readFileSync(join(pics, name)));
+  }
+}
 export const TRIAL = ["tools/f3c-b-trial/trial.ts", "tools/f3c-b-trial/gate.ts", "tools/f3c-trial/table.ts"] as const, TAG = '<script type="module" src="./tools/f3c-b-trial/trial.js"></script>';
 export function build(out: string, commit: string, root: string = ROOT): string {
   play(out, commit, root, true);
@@ -14,9 +29,10 @@ export function build(out: string, commit: string, root: string = ROOT): string
     writeFileSync(join(out, name), js);
     sums[name] = sha(js);
   }
-  const html = readFileSync(join(out, "index.html"), "utf8").replace('<script type="module"', `${TAG}\n<script type="module"`);
+  demo(out, root, sums);
+  const html = markPage(readFileSync(join(out, "index.html"), "utf8")).replace('<script type="module"', `${TAG}\n<script type="module"`);
   writeFileSync(join(out, "index.html"), html);
-  const body = `${JSON.stringify({ commit, page: "tools/play-stage (dev build)", files: { ...sums, "index.html": sha(html) } }, null, 2)}\n`;
+  const body = `${JSON.stringify({ commit, page: "tools/play-stage (dev build)", project: DEMO, files: { ...sums, "index.html": sha(html) } }, null, 2)}\n`;
   writeFileSync(join(out, "trial.json"), body);
   return body;
 }
```

### r2: `tests/tools/f4b1-trial-page.test.ts` (new)
```ts
import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { build, DEMO } from "../../tools/f3c-b-trial/build.ts";
test("F4b1 r2 (QA served check): the trial page opens the demo project Test opens, with the three object pictures", () => {
  const out = mkdtempSync(join(tmpdir(), "f4b1-trial-"));
  build(out, "0".repeat(40));
  const html = readFileSync(join(out, "index.html"), "utf8"), files = readFileSync(join(out, "project/files.js"), "utf8"), pics = readdirSync(join(out, "project/assets"));
  rmSync(out, { recursive: true, force: true });
  assert.deepEqual([html.includes('data-game="project/files.js"'), DEMO, ["asset_07aac8f778572536", "asset_fdf4ea322976111f", "asset_4e35d3f410735c07"].every((id) => files.includes(`"${id}"`) && pics.includes(`${id}.png`))], [true, "data/templates/demo.tileproj", true]);
});
```

### r2: `tests/FLOOR` (edit)
```
1367
```

## Tests (6 new in r1, FLOOR 1360 → 1366; 1 new in r2, FLOOR 1366 → 1367)
- `tests/core/grid.test.ts`: the footprint cells, `footprintOverlap` and `footprintOffMap` with the object skipped, and a non-blocking footprint closing nothing (+1).
- `tests/runtime/render/f4b-cast.test.ts`: (1) the raster is byte-equal to the trial's `shade()` and merges to one alpha; (2) the chunks (ids, sizes, edge cut, none for an empty list); (3) the scene: the cast layer first and under a unit's contact shadow, the house's foot at its footprint centre (`ox` 16), the served pixels equal to the raster, the same list keeping the same layer, a new list rebuilding it, and no layer for an asset with no shadow (+3).
- `tests/tools/f4b1-objects.test.ts`: `objectsOf` (defaults and skips) and the demo's Test (pictures, one objects array between frames, placement, non-blocking, the drawn offsets, and one cast chunk) (+2).
- r2, `tests/tools/f4b1-trial-page.test.ts`: the built trial page is marked `data-game="project/files.js"`, `DEMO` is the template, and the three object assets are in `project/files.js` with their pictures in `project/assets/` (+1).

## Acceptance
1. `npm ci && npm run green` exits 0: **1367 pass, 0 fail (ℹ tests 1367)**; `tests/FLOOR` 1367; `check:diff` findings 0; `eslint --max-warnings 0` clean; `tsc -p tools/tsconfig.json` shows only the three known lines (tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053).
2. `python3 handoff/steps/tests/step-f4b1/plants-f4b1.py` prints **24/24 caught** and exits 0.
3. `PLAYWRIGHT_CORE=<dir> CHROME=<chrome> node handoff/steps/tests/step-f4b1/smoke.mjs . 8874 <shot dir>` prints `SMOKE PASS` (7 checks at 390 and 360).
4. The B kit smoke (`handoff/steps/tests/step-f3c-b2s/smoke.mjs`, with this kit's check-5 fix) passes at 390 and 360 (37 ok). With the oaks and the house in Test, the GPU look must still set up, grade and reuse frames. The 25 smokes pass at 390 and 360. s6c now writes to a temp dir, so it is order-free.
5. Nothing game-specific in `src/core/**` or `src/sim/**` (the grid change is occupancy only); `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; no new dependency.
6. Hand-back items (card line 6, C3 and C4; r1's, made again at the r2 head): the Test shot of the demo at 390 × 844 and 360 × 800 (the smoke's shot dir), and one 4× crop of cols 2–5, rows 4–7 showing an oak's shadow meeting the house and a unit beside a static cast shadow. Pictures go in the hand-back folder; no local paths.
7. **r2, the served check.** From the repo root with the r2 kit in a temp folder: `PLAYWRIGHT_CORE=<dir> CHROME=<chrome> node <kit>/served.mjs . 8875 "" <shot dir>` prints **SERVED SMOKE PASS**: 5 checks at 390 and at 360, with 3 of 3 object assets known and more than 0 cast chunk draws at each width. Put both lines (3 and 4, at each width) and the two shots (`390-served.png`, `360-served.png`) in the hand-back.
8. **r2 plants.** `python3 <kit>/plants-f4b1-r2.py 8876` prints **3/3 caught**, `tracked files changed after the plants: 0`, and exits 0.
9. **r2 size.** `sh scripts/step-size.sh b9e1b4b0b53d807d7ac4e265fbc48bf1a0a3ce69` prints **395 changed lines (+367 −28)** at the r2 code commit, with the tree clean.

## Must NOT
No edits outside the Files table. In r2, nothing outside its three rows: in particular nothing in `tools/play-stage/**`, `tools/export/**`, `fixtures/**` or `data/templates/**`. Nothing in `src/project/**`, `src/rules/**`, `src/sim/**`, `src/types/**`, `tools/maker/**`, `tools/art-bake/**`, `tools/f3c-trial/**`, `tools/f3c-b-trial/**` other than r2's `build.ts`, `docs/**`, any kit folder, `package.json` or `package-lock.json`. No game rule (HP, mana, cost). No stored field, no format change, no version bump (map stays v5), no nudge (step-f4b2). No clock, timer or randomness in `src/**`.

## Phone-run checklist (F4b rows; the CEO's ruling of 14 Dec 2026 02:33 London, he typed "Yes")
The page is the trial page, built from this step's builder head: `node tools/f3c-b-trial/build.ts <out> <head>`. It is **not** Test's page. It is the play page as a dev build, with the trial loaded first. From r2 it opens the demo project Test opens (`data/templates/demo.tileproj`, with its pictures), so it shows the oaks, the house and the cast layer as Test does. **It has no demo canopy or braziers, as Test has none, so these rows are lighter than the r1 and `f3c-b/` rows (QA's M1; the numbers are in r2 ruling R4).** **EA ruling (16 Dec):** the `f4b/` rows gate only what F4b adds (placed objects and the cast layer); they do not cover the lit look on their own. `f3c-b/` stays the baseline for the lit look (canopy and braziers), and those earlier gated results stand. On the bundled route F4b adds no cast draws, because the served check showed 0, so it adds no cost there. The lit look and cast shadows together are not measured yet: that is a carry, owner EA, gated when Test or the trial page gains canopy and braziers, before RE. The gates themselves are unchanged (Ruling 10 and the 14 Dec 02:33 phone ruling). The r1 page opened the bundled fixture, which has no pictures, and drew none of them (QA's served check). **Before publishing, run `served.mjs` on the exact folder to be published; it must print SERVED SMOKE PASS.** **Publishing needs the CEO's typed OK** (CoS, gh-pages subpath `f4b/`). Portrait only. Rulings 5, 7 and 8 of the F3c-b2s guide's checklist stand, and so do the `?hold=1` screenshots.
- **(a) Red Magic, Chrome outside Game Space:** frame cost (p95 and over-8 ms) is **report-only**. Every other gate stays, and the probe p50 is printed on every row. The Red Magic **Game Space WebView** set (the stock Browser through Game Space) stays **fully gated: 4 ms target, 8 ms backstop**.
- **(b) S21, Chrome, is the Chrome frame gate, at 4/8 ms.** A fair run needs the probe p50 ≤ 2.0 ms on still, pan and floor. If the probe is over that and a frame row FAILs, it gets **one rerun** (ruling 8). Still over after that is an **open finding to EA, never a pass**.
- **(c) Red Magic Chrome rows are still recorded.** Any dropped frame, any hitch, or more than 2% of frames over 8 ms **while the probe is at WebView level (~1.2 ms)** is a **FAIL**.
- **Ruling 10:** target 4 ms per frame, 8 ms backstop. "Fix later" covers only the `?cell=48` floor pan.
- Per row, also record: Test open 2's worst frame (carry row 28) and, on the Red Magic stock Browser with its toolbar showing, whether End turn needs a scroll (carry row 29).
- Discard any table from a `?hold=1` URL (QA r7c N3). Hold loads are for screenshots only.

## Carry table (every carry handed to F4b; how F4b1 closes it, or where it goes)
Paths and lines are on main `54a263c3`.

| # | Carry | Source (file:line) | Status in F4b1 |
|---|---|---|---|
| 1 | Oak and house placement in Test, with their cast shadows | `docs/maker/steps/step-f3c-a.md` L362; `docs/maker/steps/step-f3c-b1.md` L324; `docs/maker/steps/step-f3c-b2.md` L479 | **Closed.** Rulings 2 to 5: the demo's two oaks and the red house are placed objects, Test reads and draws them, and each one casts its stored shadow. |
| 2 | The per-chunk cast layer (method C) | `docs/maker/steps/step-f3c-a.md` L362; `docs/maker/steps/step-f3c-b2.md` L479 | **Closed.** Ruling 4: `src/runtime/render/cast.ts`, one multiply overlay per 16 × 16-tile chunk that a shadow reaches. |
| 3 | Placed props skipped by the shafts | `docs/maker/steps/step-f3c-b2.md` L479; `docs/maker/steps/step-f3c-b1.md` L324 ("placed objects get it for free") | **Closed, no code.** Placed objects are standing draws, `draw-list.ts` L76–78 puts every standing object into `stand`, and the on-top mask (`sun.ts` L60) is 1 under them, so the shafts skip them. Smoke check 1 confirms the props are in Test's scene as objects. |
| 4 | Footprints live (`footprintIgnored` retired); off-map and overlap warnings | `handoff/dsk-rulings/2026-11-29-f4b-footprint-nudge.md` N1 (L8); `docs/maker/steps/step-f4a-tools.md` L424; roadmap L123 | **Closed.** Ruling 3. The warnings go through the existing notices path, like `shoreInvalid`, with the names `footprintOffMap` and `footprintOverlap` (EA ruling 5). |
| 5 | Nudge (`objects[].nudge`, `nudgeInvalid`) | DSK ruling N2 (L12–L15); roadmap L123 | **Deferred to F4b2** (EA ruling 6). It waits on DSK's change notice. |
| 6 | Objects placement UI (ghost footprint, "Can't stand here", 4-arrow nudge pad) | roadmap L123; plan L21 | **Deferred to F4b2** (EA ruling 8). See `step-f4b2.md`. |
| 7 | Manifest `footprint: [w, h]` column (picker default) | DSK ruling N1 (L9) | **Deferred to F4b2.** Only the picker reads it. It is bake-tool output with no change notice. The `tools/art-bake/body.ts` blob must stay `4977e22c…`, so the column is written by the pack-manifest writer, not by body.ts. |
| 8 | Keying shadow stamps by list identity | `docs/maker/steps/step-f3c-b1.md` L324 | **Closed for the cast layer** (keyed by the objects list and the assets, `castLayer`). **Contact stamps deferred** (owner EA, Milestone 1 render pass). Their `JSON.stringify` key (`world-scene.ts` `contacts()`) is correct. An identity key is only an optimisation, and it needs proof that every host keeps its shadow arrays stable between frames. |
| 9 | Card line 6: the Test 4× crop with an oak shadow over a house and a unit beside a static cast shadow (C3, C4) | `docs/maker/steps/step-f3c-a.md` L49, L362 | **Closed as a hand-back item** (Acceptance 6): the builder's hand-back carries the Test shot at 390 and 360 and the 4× crop of cols 2–5, rows 4–7. **EA answer (16 Dec):** ground-band cast is accepted, and the card is not reworded. An oak shadow meets the house's base and never darkens its walls. |
| 10 | DSK's image-asset shadow question (`obj:`, `bld:`) | `docs/maker/steps/step-f3c-a.md` L26, L362 | **Deferred** (owner DSK, at F4b2's change notice). F4b1 casts only from sprite assets with a stored `shadow` (r43), and an asset without one casts nothing (test 3, last line). |
| 11 | Size meta Law 12 and `moreRow` (QA F4a item 18) | `docs/qa/step-f4a-tools-r1-review.md` L12; `tools/maker/stage.ts` L115, L208 | **Deferred to F4b2.** It is maker code and F4b2 edits `tools/maker/stage.ts`; F4b1 does not touch `tools/maker/**`. |
| 12 | UX toast note | `docs/maker/steps/step-f4a-tools.md` L45 (Ruling 10), L216–L217 | **Deferred to F4b2.** The Objects sheet's placement toasts follow Ruling 10 (above the bar, top while a sheet is open). |
| 13 | D2: the runtime `tileFor` for 47·v cells | `docs/maker/steps/step-f3b-pack.md` L123, L184 (QA D2 carry); `src/editor/stage/retile.ts` L13–L16 | **Deferred** (owner EA). It stays open until users can assign logic to uploaded cells, which no Milestone 1 step does yet. |
| 14 | The eight stale plant sets (art1a, art1c2, art2-cleric-neck, art2-pack, art2b2-folk, art2b1-terrains, F1 look kit, art2-robe-family) | `docs/maker/steps/step-f3c-b1.md` L325 | **Deferred** (owner EA, own docs-only kit refresh). They fail the same way on the base and on this trial. Refreshing them touches eight kit folders and no product code, so it does not belong in a 400-line builder step. |
| 15 | CN-030 r44 rewording | `docs/maker/steps/step-f3c-b1.md` L326 | **Deferred** (owner DSK). Nothing in F4b1 depends on it. Stored shapes are already k-scaled (CN-030), and F4b1 uses them with no k. |
| 16 | `fixtures/demo.tileproj/catalogue/slice.json.js` holds path-like provenance strings | `docs/qa/step-f3c-b2t-r7c-served-check.md` L40 | **Deferred** (owner DSK: it is data). F4b1 does not touch it. It is the one served file with path-like strings and no new one is added; verify step 7 prints the count. |
| 17 | FX lights redraw every frame (and N2: FX lights live plus a seat above the floor means the look never sets up, plain picture) | `docs/maker/steps/step-f3c-b2s.md` L617, L43 | **Deferred** (owner EA, the FX and lighting slice). The b2s carry line already holds QA's N2 wording (L43, L617), so no doc fix is needed. |
| 18 | QA r7c N1: the R3 snap test lost its `dispose()` | `docs/qa/step-f3c-b2-r7c-kit-review.md` L52, L63 | **Closed.** `tests/runtime/render/sun-driver.test.ts` gets `r.driver.dispose()` back (+1). |
| 19 | QA r7c N2: two rules numbered 13 in the b2t guide | `docs/qa/step-f3c-b2-r7c-kit-review.md` L64; `docs/maker/steps/step-f3c-b2t.md` L38, L41 | **Closed (docs).** The kit pushes a corrected `step-f3c-b2t.md`: the `?hold=1` rule becomes 16. |
| 20 | QA r7c N3: a hold load's table is unlabelled | `docs/qa/step-f3c-b2-r7c-kit-review.md` L65 | **Closed (docs).** b2t Rule 16 and this guide's phone checklist item 6 say any table from a `?hold=1` URL is discarded. A code label is deferred (owner EA, the next touch of `tools/f3c-b-trial/trial.ts`). |
| 21 | QA r7c N4: exports have no automated look-on check | `docs/qa/step-f3c-b2-r7c-kit-review.md` L66 | **Deferred** (owner EA). Running check 17 on an exported build means building and serving an export inside the smoke, which is not cheap; QA's manual export check passed. It goes to F6 (the tap-path smoke). |
| 22 | The older N1: a resize check that only looks at the first drawn frame | QA r6 b2t kit review N1; `docs/maker/steps/step-f3c-b2t.md` L36 (Ruling 11b) | **Stays a carry** (EA ruling 7; owner EA). r7c's Ruling 11b ignores the page's re-seat. A per-frame scale guard over the whole run is not in F4b. |
| 23 | Kit smoke memory hook: check 5 compares the in-page counts with the returned counts | `docs/qa/step-f3c-b2-r7c-pr158-review.md` L27–L32 | **Closed (kit).** `handoff/steps/tests/step-f3c-b2s/smoke.mjs` check 5 brings the three arrays back as one base64 string each (no per-sample objects) with the page's own counts. Node decodes them and throws unless its counts equal the page's. |
| 24 | s6c checkpoint smoke rewrites the tracked fixture | `handoff/steps/tests/s6c-checkpoint/smoke.mjs` L12, L23, L111; `tools/baseline/checkpoint.ts` L3–L7 | **Closed (kit).** The smoke writes its screenshots and `checkpoint.tileproj` to a fresh temp dir and prints it. It never writes under `handback/`, so s6d, s8c and s9c read the tracked fixture whatever order they run in. |
| 25 | Doc drifts (QA N2 FX wording; N5 texStorage2D to alloc; 5a "must be 0"; Ruling 9 `REGROW_ALLOCS`; VERIFY texStorage2D 1 to 2) | `docs/maker/steps/step-f3c-b2t.md` L26, L28, L31; `docs/maker/steps/step-f3c-b2s.md` L43, L617, L697 | **Already closed on main** (r7c folded them in): Ruling 4 says "art then mask (N5)", Ruling 6 "(N5: r6's 5a said 'must be 0')", Ruling 9 lists `REGROW_ALLOCS`, and the b2s VERIFY line reads `texStorage2D calls in sun-gl.ts: 2`. No change is needed. |
| 26 | "Test's seat" should read "the trial's seat"; Ruling 11 / L391 | `docs/maker/steps/step-f3c-b2t.md` L29 (Rule 7) | **Closed (docs)** in Rule 7's text. The other two hits (L132, L372) are inside the code blocks, which must equal the merged blobs, so they stay. Line 391 of the b2t guide is code (`calm = …`) and needs no change. |
| 27 | Phone rows for F4b: the CEO's ruling of 14 Dec 02:33 | `docs/qa/step-f3c-b2t-r7c-phone-rows.md` | **Recorded** in § Phone-run checklist (a) to (c), Rulings 5, 7, 8 and 10. |
| 28 | S21 Chrome, look on: Test open 2 shows one 60–71 ms frame every time (look off max 7.2 ms) | `docs/qa/step-f3c-b2t-r7c-phone-rows.md` | **Deferred** (owner EA, a sun-gl slice after the F4b phone rows). F4b1 does not change the GPU look. The F4b rows print Test open 2 again, so the number stays visible. |
| 29 | Red Magic stock Browser with its toolbar showing: End turn needs a scroll | `docs/qa/step-f3c-b2t-r7c-phone-rows.md` | **Deferred** (owner UX, Milestone 1 HUD pass). It is in-game HUD layout, not engine. The F4b checklist records it per row. |
| 30 | Red Magic Chrome frame cost 9–10 ms | `docs/qa/step-f3c-b2t-r7c-phone-rows.md` | **Closed as ruled.** Report-only under the CEO's 14 Dec 02:33 ruling (checklist (a)). The FAIL lines in (c) still apply. |
| 31 | The lit look (canopy and braziers) and the cast shadows together are not measured (QA r2 kit review M1; r2 ruling R4) | `docs/qa/step-f4b1-r2-kit-review.md`, M1 | **Deferred** (owner EA). Gated when Test or the trial page gains canopy and braziers, before RE. |

## Open questions for EA (answered 16 Dec)
- **Q1 (card line 6). EA answer (16 Dec):** ground-band cast is accepted, and the card is not reworded. The cast layer stays in the ground band, under standing things, as method C has it. An oak's shadow reaches the house's base and never darkens its walls. Casting onto standing art would be a new rule and is not planned.
- **Q2 (DSK's format row).** `docs/maker/data/project-format.md` L1030 still says the runtime occupies only `at`, with `footprintIgnored`. The DSK ruling retires that "once the EA's footprint slice lands" and folds it into the one F4b change notice (N3). F4b1 does not wait (EA ruling 6), but the format doc is wrong once F4b1 merges until DSK's CN lands. **EA answer (16 Dec):** F4b1 does not wait. DSK corrects project-format L1030 and the core-types comments with **CN-031** at or right after F4b1's merge.
- **Q3 (step-f4b2 split; on the F4b2 card). EA answer (16 Dec):** no split now. **r2b:** the F4b2 card's Q3 is corrected to this answer in the same kit push.

## Not in this step (carries)
Everything marked Deferred in the carry table, with its owner. **step-f4b2** (the maker's Objects placement, ghost footprint, "Can't stand here", the nudge and its pad, the manifest `footprint` column, and the F4a maker carries) **waits on DSK's change notice for `nudge` and `nudgeInvalid`**.

## EA trial record
EA trialled F4b1 locally (not on GitHub): trial commit `bc5cfcf7a23e65a15cf7514122ab4b572745a4cd`, tree `6ff794d27803aee4e5bae91069122dd58012fb70`, on main `54a263c3`, 360 counted lines. Green 1366 pass, 0 fail (ℹ tests 1366). Plants 24/24 caught. Kit smoke: SMOKE PASS (7 checks at 390 and 360, three runs; the smoke's own plants S1, C6, O1 and O5 each make it FAIL); the B kit smoke with the check-5 fix: 37 ok, SMOKE PASS.

**r2 (EA, 16 Dec, local, not on GitHub):** trial commit `2ffb75a489eeaeb8a156e4201fa615514c1b910b`, tree `f197ec90de06b11db2be4b6ae24e0b2b2195830b`, on the r1 tip `36102345`. Step size **395** (+367 −28) against `b9e1b4b0`. Green **1367 pass, 0 fail**, floor 1367, `check:diff` 0 (base `b9e1b4b0`), tools tsc the three known lines. Served smoke on the r2 build: **SERVED SMOKE PASS**. At 390: 3 of 3 object assets known, 10 cast chunk draws. At 360: 3 of 3, 17. Served smoke on a copy of the live gh-pages `f4b/` (the r1 page, `36102345`): **SERVED SMOKE FAIL**. Check 3 reads 0 of 3 and check 4 reads 0 at both widths, exactly as QA found. Plants r2: **3/3 caught** (each fails the test and the smoke). Plants r1: 24/24. Kit smoke (Test): SMOKE PASS, 7 checks at both widths. B kit smoke: 37 ok, SMOKE PASS. With `SMOKE_PLAY` on the r2 trial build and `?hold=1`, check 17 still passes: 37 ok, SMOKE PASS. The full trial headless on the r2 page (a proxy, not a phone result): every row PASS, GL against the JS reference 0 px off by more than 2, and Test open 2 PASS.
