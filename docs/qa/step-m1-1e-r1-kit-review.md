# QA kit review: Step M1-1e r1 kit (Part 1, Step M1-1e, Empty project starter-pack and recipe access, lazy copy), ChatA step kit

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and the staged kit was not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The kit, paste, reference diff, tree, blobs, size and every gate reproduce. In real headless Chrome at 390x844 and 360x800, a new Empty project is saved with no assets/ and no recipes/. The first Floor paint copies only the starter tileset (project.json meta plus assets/asset_1acb525986a436a3.png, 66398 bytes), and the cell and the Paint chips then draw the starter ground picture. The Objects picker lists oak-400-32, house-red-32, oak-417-32 and Moss Crate, each with its picture. Placing oak-400-32 copies only its PNG (585 bytes) and draws it 150x207. Placing Moss Crate copies only recipes/moss-crate@1.json (929 bytes) and draws it 57x81. The copied PNG and recipe bytes are byte-identical to the demo template. Undo and Redo revert and re-apply the placement with 0 #app innerHTML writes and the same #app and .grid nodes, and a copied file stays after Undo as a valid unused asset or recipe, as the guide says. Reload, then Continue, draws the same ground and Moss Crate with the saved files unchanged. The reader opens the saved Empty project with ok true and only the info row tileSizeDefault. house-red-32 on the 1x1 map shows "Can't stand here", offers no Place here and copies nothing. After resizing the Empty map to 4x4 through Stages & maps, Resize, house-red-32 places, copies only its PNG (1173 bytes) and draws 240x198. The Demo project matches base 8545e15d: Objects chips, M1-1b camera margins and Recentre, the M1-1d oak crown tap and the Play HUD Recentre. No blockers.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | folder 755; step-m1-1e.md, paste-chatA.txt and SHA256SUMS all 444 |
| sha256sum -c SHA256SUMS | step-m1-1e.md OK, paste-chatA.txt OK |
| step-m1-1e.md | sha256 `c87864e71923ce943dd1311167f0e68f16200cdd2912db6d3f0759e7855da77d`, 517 lines; opening fence ```diff on line 52, closing fence on line 496, reference diff on lines 53 to 495 |
| paste-chatA.txt | sha256 `6bc89cd5e4f12df3c4db93b9e993967e16a72d97d17a2ffdafbcdcf902adc207`, 10 lines |
| SHA256SUMS | sha256 `815ad6638b828b62556aab5eb95e75108a2d1204a9948d2d08b3cb181da61b02` |

## 2. Paste

- L1 and L2 are byte-equal to the M1-1d r1 kit paste.
- L3 go-line names lean Empty creation, the starter art offered with pictures in the Paint tool, tile sheet and Objects picker, the lazy copy of only the used item's meta or recipe doc plus its picture bytes in the same save commit, self-contained reload, Undo/Redo, unchanged Demo and non-Empty projects, the new starter.ts wired into stage.ts, home.ts, map-pictures.ts and recipe-pictures.ts, 4 tests and FLOOR 1473 to 1477. Growing Empty past 1x1, starter units, M1-1f and M1-1g are out of scope.
- L4 is byte-equal to the standard TMPDIR environment line used by the M1-1d paste.
- L5: guide sha256 c87864e7... matches, "517 lines" matches; EA trial commit e0684f9d, tree 57dc5dc7 on 8545e15d.
- L6 Base: 8545e15d, a docs-only child of 1bdc1087. L8 lists the 7 files of the Files table. L9 branch `step/m1-1e-r1-chatA` and the 3-file handback under handback/step-m1-1e/r1/. L10 Checks: 1477/0, FLOOR 1477, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- No stale or contradictory instruction.
- Box paths: box-paths PASS on both kit files. Raw grep finds only the TMPDIR instruction line on L4 of the paste.

## 3. origin/main and reference diff

- origin/main is `8545e15dbf9f485ded2547fd7652a30429f822b5` (FLOOR 1473; adds only the three M1-1d QA docs over 1bdc1087). gh-pages is `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. No step/m1-1e branch on origin.
- Reference diff sha256 5aa5fd48d9716dff...; `git apply --check` passes on 8545e15d.
- Applied tree `57dc5dc730ce1db9254db6eacf016ff5393e353f`, as claimed. git status shows exactly the 7 files.
- All blobs match the Files table: FLOOR 3ffc420, m1-1e test c42ecff, home ade2298, map-pictures ce88e25, recipe-pictures 7433a51, stage 2dd4935, starter 6852e3b.
- `bash scripts/step-size.sh 8545e15d`: 274 changed lines (+256 -18), under the 400 cap.

## 4. Gates on the trial applied to 8545e15d (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1477 tests, 1477 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1477, floor 1477) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 |
| Empty-TMPDIR npm test | first two runs 1476/1 (see note 1); then 4 runs each 1477/1477 pass, 0 fail, and 0 entries left in the folder |
| Checks r1 / M1-1a / M1-1a2 / M1-1b / M1-1c / M1-1d / M1-1e tests | 7/7, 11/11, 4/4, 6/6, 6/6, 3/3, 4/4 |
| box-paths | PASS; added lines contain no box path |
| b2s smoke | Google Chrome, ports 19391, 19392, 19393: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0; HUD and page outside the board 0 px differ at 390 and 360. b2s SHA256SUMS 4/4 OK |

## 5. Code audit

- **starter.ts (new):** module state holds the demo template's text files and picture bytes, set once by `setStarter(demo, pics.demo)` in Home after the templates load. `starterEmpty` is true only when the files hold the Empty template's stage file. `starterGround` copies only the starter tileset meta and appends the demo's ground layer (tiles all null, sized cols x rows) when the map has no tileset layer. `starterPlace` copies only the placed sprite's meta, or only the placed recipe's text. `starterBytes` returns starter picture bytes for assets listed in project.assets that the store lacks. Every entry point returns its input unchanged for non-Empty projects.
- **stage.ts:** `painted` runs `starterGround` before retile on both paint paths (paint stroke and tile-sheet painting) and returns the files with the draft. `s:put` passes `starterPlace` files into `commitMap`, which saves through `writeParts`. `starterSave` wraps both Stage saves: it adds missing starter picture bytes first, and for an Empty project it plans the JSON writes against the stored tree, so meta and recipe docs already in memory are still written. project.json stays the last write. Refused placements (objectFits false) return before `starterPlace`, so nothing is copied.
- **map-pictures.ts:** for an Empty project, starter pictures missing from the store are added as kept blob URLs; asset meta falls back to the starter meta only for Empty projects. Starter blob URLs are not revoked on reload. **recipe-pictures.ts:** the recipe doc falls back to the starter doc only for Empty projects. **home.ts:** one added line.
- Build law: no rAF, timer or clock added; UNIT and TILE pipes unchanged; no chess trees; own Maker entry; src/core, src/sim, src/editor and data/templates unchanged; no scope creep. Law 12: named defaults NO_URL, NO_TEXT, NO_TILESET. Law 13: the starter URL map is bounded by the demo template's picture count (10) and lives for the page session; recipe URL cache unchanged and capped at 64. No `kind === ` in tools/maker.
- Doc/code: Done means matches the code and the live results, including "an Undo keeps a copied file that is no longer used". The 4 tests are unit and wiring tests; the save-commit, Undo/Redo and reload behaviour is covered by this live check, so the branch review should repeat it.

## 6. Live Chrome (built Maker, headless Google Chrome, touch, Empty and Demo projects; base 8545e15d built and compared for Demo)

| Check | 390x844 | 360x800 |
|---|---|---|
| New Empty project saved files | catalogue/slice.json, map, project.json, setup, stage; no assets/, no recipes/ | same |
| Objects picker before any paint | oak-400-32, house-red-32, oak-417-32, Moss Crate, each with a picture | same |
| Paint Floor, leave Paint tool | cell draws ground picture; adds tileset meta and assets/asset_1acb525986a436a3.png (66398 B) only | same |
| Tile sheet (cell sheet, Ground Floor, Done) on a fresh Empty | cell draws ground picture; adds only the tileset PNG | not repeated |
| Place oak-400-32 on a fresh unpainted Empty | draws 150x207; adds only assets/asset_07aac8f778572536.png (585 B) | not repeated |
| Place oak-400-32 after paint | 150x207; adds only the oak PNG; house, oak-417 and Moss Crate not copied | same |
| Undo oak / Redo oak / Undo oak | oak gone, ground stays / oak back / oak gone; #app innerHTML writes 0, replaceChildren 0, same #app and .grid; oak PNG kept | same |
| Place Moss Crate | 57x81; adds recipes/moss-crate@1.json (929 B) | same |
| Undo / Redo Moss Crate | crate gone / crate back, same board; #app innerHTML writes 0, same nodes; recipe kept | same |
| Undo / Redo a Water paint | picture removed, cell back to plain Floor / water picture back; tileset PNG kept | not repeated |
| Reload, My games, Continue | same ground and Moss Crate; saved files unchanged | same |
| Reader on saved Empty (ground, oak copied then undone, Moss Crate) | ok true; one info row tileSizeDefault; no hard or warning rows | not repeated |
| Copied bytes vs demo template | tileset PNG, oak PNG, Moss Crate recipe byte-identical (cmp) | same hashes |
| house-red-32 on 1x1 | "Can't stand here", no Place here, nothing copied, files unchanged | not repeated |
| Resize Empty 1x1 to 4x4 (Stages & maps, map menu, Resize) | 16 cells; resize copies nothing | same |
| Paint then place house-red-32 on 4x4 at 1,1 | footprint 2x1, draws 240x198; adds only assets/asset_4e35d3f410735c07.png (1173 B) | same |
| Test on Empty project | "Place a unit on this stage to test it." (no units, out of scope) | same |
| Demo: Objects chips | oak-400-32, house-red-32, oak-417-32, Moss Crate, same as base | same |
| Demo: .body.stage padding; margins L/R, T/B; Recentre | 0px; 51/51, 134/134; 98.66x44 (same as base) | 0px; 36/36, 112/112; 98.66x44 (same as base) |
| Demo: tap centre of 4,1 under Oak 4,2 crown (M1-1d) | selects 4,2 (same as base) | selects 4,2 (same as base) |
| Demo: Play HUD #recentre | 88.92x48, visible, in view | 88.92x48, visible, in view |
| Demo files after the checks; page overflow; page and console errors | unchanged; none; none | unchanged; none; none |

## 7. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim, src/editor, data/templates unchanged against 8545e15d
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. The first two empty-TMPDIR `npm test` runs failed one existing test, `QA 35g5a` in tests/tools/qa-35g5a.test.ts (1476/1). That test runs the device-page check CLI with git faked, and its stdout came back empty. The same file passed alone under an empty TMPDIR 3 of 4 times, and the next 4 full empty-TMPDIR runs passed 1477/0 with 0 leaked entries. The test and the device-page tools are not touched by this step, so this looks like an intermittent failure of that test, not an M1-1e defect.
2. After a paint Redo in an Empty project, the stage file is rewritten in compact JSON (307 to 291 bytes; rev 2 and updatedAt added). The content is otherwise the same, and later saves leave it unchanged. Harmless.
3. Placing oak-400-32 before any paint draws the oak on a plain Floor cell with no ground picture, and only the oak PNG is copied. This matches "only items actually used are stored".
4. Before the first paint, the Paint chips keep their tone fill, because the Empty map has no ground layer yet. After the first stroke they show the starter tile pictures.
5. In map-pictures.ts chipPicture, the new meta fallback repeats `Object.hasOwn(bag, id)` inside its own else branch, so the inner check is always false. It is redundant but behaves as `starterMetaIn`.
6. Undo and Redo add Undo/Redo float chips to #app as direct children (1 or 2 childList mutations), but they do not rewrite #app innerHTML and keep the same #app and .grid nodes.

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; compare paste L1, L2 and L4 with the M1-1d paste; check L5, base, branch and handback; box-paths and raw grep.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 53 to 495; git apply --check and apply on 8545e15d; write the tree; compare blobs with the Files table; bash scripts/step-size.sh 8545e15d.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted test files; npm test with TMPDIR at a fresh empty scratch folder, then count entries.
5. b2s smoke three times on distinct ports with the full Chrome path; pins and do-not-touch trees.
6. Build the Maker site from the patched tree and from base 8545e15d, serve both locally, and in headless Chrome with touch at 390x844 and 360x800 run the Empty and Demo checks above, listing OPFS files with sizes and SHA-256 prefixes, counting #app innerHTML writes across Undo and Redo, and reading the saved Empty project with the project reader.
