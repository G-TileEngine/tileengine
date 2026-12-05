# Hand-back step-f3b-pack r1
Step file: docs/maker/steps/step-f3b-pack.md (r1, sha256 e20582f656514cc687209b2e1f44106d6a7ca48e208bdffd4ff4aa4177e3cc96, 862 lines)
Base commit: a6889195bc0a1b9451757a9430fdc1bac1419277 (kit push; code-equal to 34e39997d1bbda67564b33600c9c0620f39e8c18)     Head commit: 0917c440de0564f2f0cfd36942798612873b18e6     Tree: b0d26748929651f1d5207cea37ca78dd2c9ea369     Branch: step/step-f3b-pack-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9

## Changed files
See changed-files.txt (55 paths: the Files list plus the 18 generated files). No other path changed.

## Green
Code head: 0917c440de0564f2f0cfd36942798612873b18e6
Code tree: b0d26748929651f1d5207cea37ca78dd2c9ea369
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1304
ℹ suites 0
ℹ pass 1304
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
The run's stdout was a file, so the reporter printed the same seven lines with a `#` prefix (`# tests 1304`, `# suites 0`, `# pass 1304`, `# fail 0`, `# cancelled 0`, `# skipped 0`, `# todo 0`).
typecheck: exit 0    lint: exit 0    deps: exit 0 (181 modules)    check:state: exit 0    check:law: exit 0
No failing tests. Floor 1298 + 6 = 1304. The shipped test is byte-identical to the kit (sha256 033f9447bf6816a534386a4ae02f7c02b009bc304915cde17c13347d08ea1e3a). Green ran on this source before the code commit.

## Generator
`node tools/project/pack-template.ts` printed these 18 lines. Each sha matches the guide's Generated files table. A second run printed the same lines and left the tree unchanged. The files were not hand-edited.
07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140  data/templates/demo.tileproj/assets/asset_07aac8f778572536.png
176b2fee9de999832732bc4c26a7156cee266d87359981a259aacf3a4e71cbf4  data/templates/demo.tileproj/assets/asset_176b2fee9de99983.png
1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94  data/templates/demo.tileproj/assets/asset_1acb525986a436a3.png
341db3a88e2322279a86cabf29eb69970e087d2e1470d8d2c23e3561eca14dc1  data/templates/demo.tileproj/assets/asset_341db3a88e232227.png
455dbbb90711c7fe86a709338caccc3cf37f436c00a35a8faf9ce6b00dff8ff2  data/templates/demo.tileproj/assets/asset_455dbbb90711c7fe.png
4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c  data/templates/demo.tileproj/assets/asset_4e35d3f410735c07.png
71a22df8baed503f528c5c12810807774ca39c986f400adda9ce025608c9e80b  data/templates/demo.tileproj/assets/asset_71a22df8baed503f.png
943a88e4667c9547de34ab877197d565ee0bb407a972ee3dd86e6ccc85abf7af  data/templates/demo.tileproj/assets/asset_943a88e4667c9547.png
a5c0832297ce0b31f50f0daf1de2febd5246ead0c3ba4ebca1940d23c7b7894a  data/templates/demo.tileproj/assets/asset_a5c0832297ce0b31.png
fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d  data/templates/demo.tileproj/assets/asset_fdf4ea322976111f.png
f60f6dbaeb9b36c0da08d1fc38bf765f995c592de3024c58ab960946972ac7b8  data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
7aa03299b4ac46b63a721795776426e9404eeb8a3f9336dd0e71e527772b7c19  data/templates/demo.tileproj/project.json
0d8ae588d333cc64a16eb55afc860c4131a253b55573cb4d9105f2b5700e462f  data/templates/demo.tileproj/units/unit_01JDAN00000000000000000001.json
e2d1e32e97b7885bd5e7551a491c2860b234a4c32eb7a1c8ca70ba5e93853e37  data/templates/demo.tileproj/units/unit_01JDAN00000000000000000002.json
fc215c61aa28d45ef8e75b59811c3a328b9bdf693ef90158fef327b72b3c0546  data/templates/demo.tileproj/units/unit_01JDAN00000000000000000003.json
1b6708ba224fbdc17e78f447595defb39a1c3e66b7adb7687e47e770d8c87a40  data/templates/demo.tileproj/units/unit_01JDAN00000000000000000004.json
6310946bba8c45e47bb271acc6dfd7fd88e9b66b04af500837256365240540c2  data/templates/demo.tileproj/units/unit_01JDAN00000000000000000005.json
ef24a7d430fae7ead24494d2caeb68967ef169bf516d96bf6ab9a9a9c9df7458  data/templates/demo.tileproj/units/unit_01JDAN00000000000000000007.json

## Plants
handoff/steps/tests/step-f3b-pack/plants-f3b.py: 32/32 caught. Every file it touched was restored.
handoff/steps/tests/step-f4a-tools/plants-f4a.py: 26/26 caught. Every file it touched was restored.
handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught. Every file it touched was restored.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught. Every file it touched was restored.
handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught. Every file it touched was restored.
The kit files were not edited. F1's plants were not run (stale on the base, as the earlier guides say).

## Smoke
All 25 ran solo, one script at a time, at 390 and at 360. Each script prints both widths and then `SMOKE PASS` or `TOUCH SMOKE PASS`. The ok count below is per width; the two widths add up to the guide's number. `handoff/steps/tests/s0-play-input/touch-smoke.mjs` is unedited, sha256 `d528795e50897328c1f300d0bbd5807e3f74cc80ca0f27eed0af6e77f4903941`.
s0-play-input: 7 ok @390, 7 ok @360 (14), TOUCH SMOKE PASS.
s10b-effect-data: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s10c-effect-editor: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s10d-builtin-effects: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s11a-export-mvp: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11a2-ready-sheet: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11b-debug-apk: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11c1-budgets: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s3-test: 9 ok @390, 9 ok @360 (18), TOUCH SMOKE PASS.
s4a-stage-paint: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s4b-stage-place: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s4c-stages-maps: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s5a-units: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s5b-abilities: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s5c-add-ability: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s6a-win-rules: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s6b-levels: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s6c-checkpoint: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s6d-baseline: 7 ok @390, 7 ok @360 (14), SMOKE PASS. Rerun after the checkpoint fixture was restored (s6c's smoke rewrites `handback/step-06c-checkpoint/r1/checkpoint.tileproj` and does not put it back).
s7-stage-links: 10 ok @390, 10 ok @360 (20), SMOKE PASS.
s8-autosave-links: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s8c-baseline-walk: 4 ok @390, 4 ok @360 (8), SMOKE PASS. Rerun after the same restore.
s9-art-backgrounds: 6 ok @390, 6 ok @360 (12), SMOKE PASS.
s9b-art-upload: 7 ok @390, 7 ok @360 (14), SMOKE PASS.
s9c-link-markers: 3 ok @390, 3 ok @360 (6), SMOKE PASS. Rerun after the same restore.
Only the four smokes in the Files list changed, and only the lines in the guide's diff. Screenshots the smokes wrote under other `handback/` folders were restored or removed.

This kit's tap-path (`handoff/steps/tests/step-f3b-pack/tap-path.mjs`), 12 ok lines and SMOKE PASS:
ok   1 map on landing @390: 54 ground pictures, 6 pack units, no words on picture cells · taps 0/0
ok   2 paint pond, one tile @390: 3 picture chips, s:cell:0,0 redrawn as pond · taps 3/3
ok   3 close paint @390: Undo chip shown · taps 1/1
ok   4 More, View, Simple blocks on @390: More read "Grid lines on · Simple blocks off" before the tap; today's blocks · taps 3/3
ok   5 Simple blocks off again @390: More read "Grid lines on · Simple blocks on" before the tap; pictures back · taps 3/3
ok   6 Test @390: Test at 32 px, ground asset_1acb525986a436a3, 6 pack units · taps 1/1
ok   1 map on landing @360: 54 ground pictures, 6 pack units, no words on picture cells · taps 0/0
ok   2 paint pond, one tile @360: 3 picture chips, s:cell:0,0 redrawn as pond · taps 3/3
ok   3 close paint @360: Undo chip shown · taps 1/1
ok   4 More, View, Simple blocks on @360: More read "Grid lines on · Simple blocks off" before the tap; today's blocks · taps 3/3
ok   5 Simple blocks off again @360: More read "Grid lines on · Simple blocks on" before the tap; pictures back · taps 3/3
ok   6 Test @360: Test at 32 px, ground asset_1acb525986a436a3, 6 pack units · taps 1/1
SMOKE PASS

F4a's tap-path (`handoff/steps/tests/step-f4a-tools/tap-path.mjs`), 22 ok lines and SMOKE PASS:
ok   1 bar @390: Paint|Objects|Rules|More, each 91 px, top m:menu m:switch s:test · taps 0
ok   2 paint @390: s:cell:0,0 painted, "Painting Water · Tap more tiles" · taps 3/3
ok   3 close paint, Undo chip @390: Undo chip shown · taps 1/1
ok   4 rules @390: rules sheet up, Rules marked · taps 1/1
ok   5 more art @390: More → art → "Background" · taps 2/2
ok   5 more view @390: More → view → "View" · taps 2/2
ok   5 more fresh @390: More → fresh → "Start new" · taps 2/2
ok   5 more resize @390: More → resize → "Resize" · taps 2/2
ok   5 more rename @390: More → rename → "Rename" · taps 2/2
ok   6 objects, one stage @390: Add a second stage to link to. · taps 2/2
ok   7 objects, door, goes to @390: s:cell:0,0 linked, Objects still open, pick cleared · taps 3/3
ok   1 bar @360: Paint|Objects|Rules|More, each 83 px, top m:menu m:switch s:test · taps 0
ok   2 paint @360: s:cell:0,0 painted, "Painting Water · Tap more tiles" · taps 3/3
ok   3 close paint, Undo chip @360: Undo chip shown · taps 1/1
ok   4 rules @360: rules sheet up, Rules marked · taps 1/1
ok   5 more art @360: More → art → "Background" · taps 2/2
ok   5 more view @360: More → view → "View" · taps 2/2
ok   5 more fresh @360: More → fresh → "Start new" · taps 2/2
ok   5 more resize @360: More → resize → "Resize" · taps 2/2
ok   5 more rename @360: More → rename → "Rename" · taps 2/2
ok   6 objects, one stage @360: Add a second stage to link to. · taps 2/2
ok   7 objects, door, goes to @360: s:cell:0,0 linked, Objects still open, pick cleared · taps 3/3
SMOKE PASS

## Shots
Committed under `handback/step-f3b-pack/r1/shots/`, both 390×844 and 360×800, from this kit's tap-path: `01-map` (pack on landing, no tool open), `02-paint-pond` (Paint, pond chip picked), `03-paint-tapped` (one floor tile redrawn as pond, edges with it), `04-view-simple-on` (More → View, Simple blocks on), `05-map-simple-on` (today's blocks, no pictures), `06-map-simple-off` (pictures back), `07-test` (Test at 32 px). `coherence-map-390.png` is the 390 Test frame, saved in that same folder and copied to `handback/step-f3b-pack/r1/coherence-map-390.png`.

## Coherence
The house is the reference look. Drift is a finding, never a fail. Measured columns are what `handoff/steps/tests/step-f3b-pack/coherence.py` printed (same numbers as the guide's trial render). The by-eye notes are from that crop and from the landing and Test shots.
`handback/step-f3b-pack/r1/coherence-crop-4x.png` (labelled "composite: oaks/house not placeable until F4b").
`handback/step-f3b-pack/r1/coherence-map-390.png`.
house off-palette blends (target look): #24141e #281b2d #281d2d #2b1820 #331621

| piece | off-palette colours | shares house rim blends | dark outline share of edge px | light (top-left minus bottom-right) | height px | distance from house | by eye |
|---|---|---|---|---|---|---|---|
| grass | 0 | 0/5 | n/a (tile) | -0.3 | 32 | mid (1) | flat tile, no outline; sits under the house fine |
| path | 0 | 0/5 | n/a (tile) | -1.6 | 32 | mid (1) | not painted yet; flat |
| pond | 0 | 0/5 | n/a (tile) | -0.4 | 32 | mid (1) | flat water, banks read clearly; no outline (a tile) |
| stone | 0 | 0/5 | n/a (tile) | -1.8 | 32 | mid (1) | not painted yet; flat |
| rock | 0 | 0/5 | n/a (tile) | +6.5 | 32 | near (0) | outlined and lit top-left like the house: the closest tile |
| bloom | 0 | 0/5 | n/a (tile) | +0.5 | 32 | near (0) | not painted yet |
| oak-400 | 1 | 0/5 | 1.00 | +9.4 | 51 | near (0.12) | full dark outline, top-left light: nearest to the house |
| oak-417 | 1 | 0/5 | 1.00 | +14.8 | 49 | near (0.12) | same as oak-400 |
| house-red | 5 | 5/5 | 0.97 | +3.2 | 64 | reference (target look) | the reference: 2 tiles tall, warm, full dark outline, top-left light; next to the people it reads as a miniature |
| knight | 0 | 0/5 | 1.00 | +6.0 | 44 | mid (1.12) | close: full outline, top-left light |
| archer | 0 | 0/5 | 0.96 | +8.9 | 46 | mid (1.02) | close: near-full outline |
| cleric | 0 | 0/5 | 0.20 | -34.5 | 44 | far (5.06) | far: weak outline and light from below |
| villager | 0 | 0/5 | 0.72 | +8.9 | 47 | far (2.01) | far: flat robe, partial outline |
| merchant | 0 | 0/5 | 0.58 | +20.4 | 46 | far (2.56) | far: flat robe, partial outline |
| wolf | 0 | 0/5 | 0.84 | -32.1 | 26 | far (2.52) | far: small (26 px), light from below |

## tsc
`tsc -p tools/tsconfig.json` (exit 2 from tsc, only these three lines):
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
`tsc -p tsconfig.json`: none, exit 0. The base's two TS7053 errors stay at home.ts L194 (Ruling 9).

## Rule 8 scan
`python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py a6889195bc0a1b9451757a9430fdc1bac1419277`: rule-8 findings: 0.
`tools/art-bake/**` is untouched. `body.ts` blob is `4977e22cad7ab3a146442c6eca93aadbef3cdef6`.

## Size
`git diff --numstat` from the kit-push, excluding `handback/**`, `package-lock.json`, and the 18 generated paths by exact path: 325 additions and 61 deletions. Counted 386. The limit is 398. The hard gate is 400. Every file is at or under its cap. The trial was 386. stat.txt is that numstat.
`git diff --stat <kit-push> -- data/templates/demo.tileproj`: 18 files changed, 2360 insertions, 68 deletions. The ten PNGs are binary. Those 18 paths are excluded from the 386 count and pinned by the generator shas above.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| handoff/steps/tests/s3-test/touch-smoke.mjs | 2 | 0 | 2 | 2 |
| handoff/steps/tests/s6b-levels/smoke.mjs | 2 | 1 | 3 | 3 |
| handoff/steps/tests/s9-art-backgrounds/smoke.mjs | 2 | 0 | 2 | 2 |
| handoff/steps/tests/s9b-art-upload/smoke.mjs | 2 | 0 | 2 | 2 |
| src/editor/stage/retile.ts | 39 | 0 | 39 | 41 |
| src/project/load/read-project.ts | 1 | 0 | 1 | 1 |
| tests/editor/add-ability.test.ts | 3 | 3 | 6 | 6 |
| tests/editor/art-backgrounds.test.ts | 5 | 5 | 10 | 10 |
| tests/editor/art-upload.test.ts | 1 | 1 | 2 | 2 |
| tests/editor/checkpoint.test.ts | 1 | 1 | 2 | 2 |
| tests/editor/levels.test.ts | 1 | 1 | 2 | 2 |
| tests/editor/project-home.test.ts | 4 | 4 | 8 | 8 |
| tests/editor/rules.test.ts | 2 | 2 | 4 | 4 |
| tests/editor/stage-editor.test.ts | 1 | 1 | 2 | 2 |
| tests/editor/stage-place.test.ts | 1 | 1 | 2 | 2 |
| tests/editor/stage-rooms.test.ts | 1 | 1 | 2 | 2 |
| tests/editor/units.test.ts | 1 | 1 | 2 | 2 |
| tests/project/load/map-entry-dropped.test.ts | 1 | 1 | 2 | 2 |
| tests/project/load/picker-options.test.ts | 3 | 3 | 6 | 6 |
| tests/project/load/placement-dropped.test.ts | 1 | 1 | 2 | 2 |
| tests/project/read-project.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/autosave-links.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/baseline-page.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/f2a1-carries.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/f3a-pictures.test.ts | 3 | 3 | 6 | 6 |
| tests/tools/f3b-pack.test.ts | 98 | 0 | 98 | 99 |
| tests/tools/f4a-tools.test.ts | 2 | 2 | 4 | 4 |
| tests/tools/link-markers.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/play-stage-source.test.ts | 10 | 2 | 12 | 12 |
| tools/maker/app.css | 2 | 0 | 2 | 3 |
| tools/maker/asset-check.ts | 5 | 1 | 6 | 7 |
| tools/maker/home.ts | 6 | 6 | 12 | 12 |
| tools/maker/map-pictures.ts | 9 | 0 | 9 | 10 |
| tools/maker/rooms.ts | 2 | 1 | 3 | 3 |
| tools/maker/stage.ts | 16 | 10 | 26 | 29 |
| tools/maker/tool-bar.ts | 4 | 4 | 8 | 8 |
| tools/project/pack-template.ts | 89 | 0 | 89 | 92 |
| Total | 325 | 61 | 386 | 398 |

## Decisions & deviations (Law 12)
No deviation. `retile.ts` and `pack-template.ts` are the guide fences. The diff hunks are the guide's. The shipped test and the 18 generated files are the kit bytes and the generator's output. Nothing else was chosen.
- `settings.tileSize: 32` in the template. tools/project/pack-template.ts:69. Guide Ruling 2, DSK A3.
- 16 when `settings.tileSize` is absent, reported as info `tileSizeDefault`, path `project.json#/project/settings/tileSize`, detail `{"used":16}`. src/project/load/read-project.ts:58. Guide Ruling 5, r42 D1. The fixture demo and the Empty template still have no `tileSize`.
- Asset id `asset_` plus the first 16 hex of the PNG sha256. tools/project/pack-template.ts:60. Guide Ruling 2.
- `name` is the file stem; `ext` is `png`; `origin` is `{ kind: "upload", fileName: "<stem>.png" }`. tools/project/pack-template.ts:55. Guide Ruling 2, DSK A1.
- Credit `author: "RaiKynn"`, `license: "LicenseRef-TileEngine-Own"`, `source: "own, procedural"`, `aiGenerated: false`. tools/project/pack-template.ts:13, applied at L55. DSK A1.
- Manifest-only keys (`k`, `shadow`, `pngSha256`, `x`/`y`) are not stored. The tileset keeps `tile`, `grid`, `tileProps`, `clips`; the sprite keeps `frame`, optional `grid`, `anchor`, optional `clips`, optional `noMirror`. tools/project/pack-template.ts:57-59. r42 D3.
- `assets` sorted by id. tools/project/pack-template.ts:70. JSON is two-space indent plus a final newline. tools/project/pack-template.ts:19. Guide Ruling 2.
- Ten known stems `ground-32`, `oak-400-32`, `oak-417-32`, `house-red-32`, `knight-32`, `archer-32`, `cleric-32`, `villager-32`, `merchant-32`, `wolf-32`. tools/project/pack-template.ts:14. Guide Ruling 2.
- Paintable map grass→floor, pond→water, rock→wall-block. tools/project/pack-template.ts:15. Guide Ruling 3, U3. Path, stone and bloom are not in `PAINT`, so they carry no `logic`.
- Six unit files and sprites: knight, archer, cleric, wolf, villager, merchant (unit ids …001 through …005 and …007). tools/project/pack-template.ts:16. The Crate (unit …006) is not in `UNITS`, and maker-made units get no sprite. U5.
- Ground layer must have `id: "ground"`; it gets `tileset` of `ground-32` and `autotile: 8`. tools/project/pack-template.ts:74-75. Guide Ruling 2.
- An off-map neighbour counts as the same terrain. src/editor/stage/retile.ts:30. Guide Ruling 3.
- Variant 0: 47·v cells use blob47 ascending; any other count uses the first cell. src/editor/stage/retile.ts:16. Guide Ruling 3.
- `cells[at] ?? null` when the type has no cell. src/editor/stage/retile.ts:17. Guide Ruling 3.
- A map with no fitting `autotile: 8` tileset layer is returned as the same object. src/editor/stage/retile.ts:37. Guide Ruling 3.
- On a reader-validated map these fallbacks still stand: `project` and `assets` to `{}` (src/editor/stage/retile.ts:21); `cols` and `rows` to 0 (L22); `logic` and `palette` to `{}` and `terrain` to `[]` via `list` (L23); `layers` to `[]` via `list` (L37). The generator's `project["project"]` and `body["settings"]` fall back to `{}` (tools/project/pack-template.ts:68-69) before `tileSize: 32` is written.
- Pond `anim` is the manifest clip whose frames start at that cell. tools/project/pack-template.ts:45-49. The 8 frames × 150 ms timing is that clip, not a number chosen here. Guide Ruling 10.
- `writeMap` is not wrapped. Tiles are written at the two paint-draft sites (tools/maker/stage.ts:288 and L312), Start new (L263), and the rooms resize (tools/maker/rooms.ts:136). Guide Ruling 4.
- Simple blocks Off on landing: `simple: false` in `blank`. tools/maker/stage.ts:33. Session-only, same as Grid lines. Guide Ruling 7, U2.
- Label "Simple blocks"; the seg's own aria is "Simple blocks: Off" and "Simple blocks: On" (tools/maker/widgets.ts:10, unchanged). View sheet: tools/maker/stage.ts:179. Meta "Grid lines on/off · Simple blocks on/off": tools/maker/tool-bar.ts:56.
- A picture cell gets `pic-on` only when it has no link glyph, so glyph cells keep their words and fill. tools/maker/stage.ts:126. Guide Ruling 7.
- Chip swatch 28 px (`SWATCH`), mask 255, frame 0, class `sw` (pixelated). tools/maker/map-pictures.ts:15 and L51-52. tools/maker/app.css:104. A missing tileset id is `?? ""`, and `""` keeps the tone swatch. tools/maker/map-pictures.ts:50-52. Guide Ruling 8, U4.
- Maker cell stays 48 CSS px (`CELL_CSS`), the 32 px pack at 1.5×. tools/maker/map-pictures.ts:13. U9 FINDING; Test is the look of record. Not a fail.
- `shown` starts as `Promise.resolve()`. tools/maker/home.ts:36. `landOn` stores `mapPictures` in it (L88) and stays synchronous. `openId` paints with `await shown.then(paint)` (L155). `mapPictures` returns `Promise<void>` (L352-354). Guide Ruling 9. The TS7053 pair stays at L194.

## Helpers & self-review
- Helper bc4d8166-cd09-4193-8c62-bdfe5582b0b7: read-only check that `retile.ts` and `pack-template.ts` match the guide fences, that the test matches the kit, that the applied diff matches the guide hunk-for-hunk including index lines, that the tree names only the Files list plus the 18 generated paths, that every plant anchor occurs once, that the counted size is 325/61/386, that `home.ts` is only Ruling 9 with the TS7053 pair still at L194, that `writeMap` is not wrapped, and that the 18 generated shas match the table. Verdict PASS. It did not edit the tree.
- Kit script handoff/steps/tests/step-f3b-pack/plants-f3b.py: 32/32 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f4a-tools/plants-f4a.py: 26/26 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f3a-pictures/rule8-scan.py: 0 findings.
- Kit script handoff/steps/tests/step-f3b-pack/coherence.py: wrote the 4× crop and printed the drift table. Drift was not treated as a failure.
- Kit check `sha256sum -c SHA256SUMS` in the kit folder: all 5 files OK. SHA256SUMS itself is `351a5483b17f4d156407f4a8a37f4f6721fdc43608dcbe86f0b971fd6cc3941e`.
- One-off inline Python, not saved: extracted `retile.ts`, `pack-template.ts` and the quoted diff from the guide, then `git apply`. A second inline Python ran the eight plant scripts in order and checked the tree matched afterwards.
- One-off inline check, not saved: `node --test tests/tools/f3b-pack.test.ts` before green. 6 pass, 0 fail.
- A local Playwright runner, not saved: ran this kit's tap-path, then F4a's tap-path, then the 25 smokes one at a time. It did not edit product files. s6d, s8c and s9c were rerun after the checkpoint fixture was restored from the commit.
- Self-review: Acceptance done. `npm ci` exit 0 and `npm run green` 1304/0. Tools tsc is the three lines above; root tsc none. Plants 32/32, 26/26, 24/24, 25/25, 27/27, 16/16, 12/12, 13/13, each leaving the tree as it was. Both tap-paths SMOKE PASS. All 25 smokes pass at 390 and 360 with the counts above. Size 386, each file at or under its cap, under 398 and under 400. Rule 8 scan 0. The generator's 18 shas match the table. Coherence table matches the trial's measured columns; the house is the reference and drift is a finding. I looked at the landing shot, the Test shot and the 4× crop: grass, pond and rock, six pack units on the map (two wolves; the cleric is in the template and the crop, not placed on the stage), Simple blocks and Test at 32 px as the tap-path lines say. Diff names only the Files list, the 18 generated paths, and this hand-back. `fixtures/demo.tileproj/**`, `data/templates/empty.tileproj/**`, `tools/art-bake/**`, `tools/play-stage/**`, `tools/export/**`, `docs/**`, kit folders, `package.json` and `package-lock.json` are unchanged. Open questions stay open (no re-tile inside `writeMap`; pictures load before the first paint; the cleric is not placed on the demo stage). No test-output log is committed.
