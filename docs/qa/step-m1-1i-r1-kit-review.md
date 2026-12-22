# QA kit review: Step M1-1i r1 kit (Part 1, shell chrome slice i: collapsible right-edge side rail, Lighting lens, Project Settings and Theme)

QA & Build Guard, 22 Dec 2026, 01:05 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and the kit was not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The kit, paste, reference diff, tree, all 9 blobs, step size and every gate reproduce EA's claims. The side rail, the four lenses, the painting tuck, the Lighting lens with omission-only Inherit, the Camera and Stage Rules lenses, Project Settings as one un-nested Studio Sheet, and the Device / Light / Dark theme all behave as the guide's Done means says, at 390x844 and 360x800. No must-fix. Notes below are not blocking.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | folder 755; step-m1-1i.md, paste-chatA.txt and SHA256SUMS all 444 (rechecked at the end, unchanged) |
| sha256sum -c SHA256SUMS | step-m1-1i.md OK, paste-chatA.txt OK |
| step-m1-1i.md | sha256 41acd0e64c1fe383870b1f2c52e99a1c074efd30bfcf5ec3e3d582531104aac6 (as claimed), 568 lines; reference diff on lines 58 to 551 |
| paste-chatA.txt | sha256 5f361b80ad423477c7f248f4389c2514bfdb936c16d522d8f8e818741791e3a0 (as claimed), 10 lines |
| SHA256SUMS | sha256 25992bbb92f106ea76b7bccf12b6ff4f17c37fad4a29f90ed734203a9fc05f3f (as claimed) |
| box-paths | node tools/checks/box-paths.ts PASS on the three kit files |
| raw grep | hits only on the standard paste environment line (TMPDIR set to the system temp folder), lines naming the Maker home module, and the b2s smoke line naming the Chrome binary. No box path. |

## 2. Kit, spec and doc drift

- Base a3d9cd73 (FLOOR 1501), FLOOR 1501 to 1505, the 9-file Files table, branch step/m1-1i-r1-chatA and handback handback/step-m1-1i/r1/ agree across the guide, the paste and EA's message.
- Paste lines 1, 2 and 4 and the structure of lines 5 to 10 match the M1-1h v2 paste, with only the step-specific values changed (guide sha, lines, trial commit, tree, base, FLOOR, file list, branch, handback path).
- No CEO ruling is quoted or invented.
- Plan alignment: the Milestone 1 plan's side rail (Colours / Materials, Lighting / Night, Camera, Stage Rules, hide / show with the edge tab) and its rail registry rows match; Project Settings is a Studio Sheet with Back to Stage; the theme keeps light / dark / follow device.
- Lighting: M1-2b and project-format r47 (CN-033) omission-only inherit; the code deletes stage.lighting on Inherit and never writes null. Law 10: an invalid stored stage lighting "dusk" and a project lighting null stayed as stored while another level was edited, and Undo of an explicit stage pick restored "dusk".
- Out of scope respected: no Horizon picker (empty horizon slot only), no effectTier (empty effect-tier slot only), no drawer, Map Overview, radial wheel or pause sheet.
- Build law: no new rAF, timer or cache (rail open state and lens are two module values); UNIT / TILE pipes untouched; no chess trees; Maker only, engine, reader and schema unchanged; targets 44 px or taller; 349 counted lines, under the 400 cap.
- F1 (no ⋯ or ▶) and P2 (no "kind === ") clean in the added lines.

## 3. Reference diff

- origin/main a3d9cd7334be0ad81b793bb1fbc4a5a810869889 (FLOOR 1501), a docs-only child of the M1-1h merge 885aec2b. gh-pages 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b.
- git apply --check passes and the diff applies cleanly on a3d9cd73.
- Applied tree 92e16eff510c351befd6fa3e92a6b9471f06fe25, as claimed; exactly the 9 Files-table files.
- Blobs: FLOOR 4eb2302, f2a2-menu-kit c73d835, m1-1i-rail 85ee36a, app.css 75b8c33, game-menu 46e8031, home 2181048, index.html 09a2f85, rail 0d911f9, stage 25bfd93. All match.
- bash scripts/step-size.sh a3d9cd73: 349 changed lines (+337 -12), as claimed.

Code read:
- settingsPage() returns one scrim studio-scrim holding one studioShell("settings", "m:close", ...), and the Maker home module returns it as is from menuSheet, so Project Settings is one sheet studio. Opening it takes the Studio snapshot (settings added to the studioOpen list); Back restores it.
- The tint layer is a sibling right after the Recentre pill, outside .body.stage. The persistent stage patch swaps changed top-level siblings in place, and the grid and body nodes stay the same across lighting changes while the top-level structure is unchanged.
- withStageLit deletes lighting on Inherit; withProjectLit writes project.settings.lighting and keeps other settings keys. Stage picks go through commitStage (saved, undoable); project picks go through saveDocs (saved at once, not on the stage Undo stack, as the guide states).
- Stage Rules hands on to r:open, the existing Rules sheet.
- Theme: index.html has no data-theme attribute; its inline script applies the stored choice before first paint, Light when nothing is stored, in try/catch; the home module applies it again at boot; Device sets data-theme device and data-appearance system, which tokens.css follows.

## 4. Gates

| Gate | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1505 tests, 1505 pass, 0 fail; check:floor OK (pass 1505, floor 1505); all steps pass; exit 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint / depcruise | exit 0 / 0 violations (202 modules) |
| check:state / check:law / check:diff | OK / OK / 0 findings (default and against a3d9cd73) |
| npm test with TMPDIR at a fresh empty scratch folder | 1505 pass, 0 fail, 0 leftover entries |
| m1-1i-rail + f2a2-menu-kit | 9 tests, 9 pass |
| checks-box-paths | 7/7 |
| b2s smoke, Google Chrome, ports 19421, 19422, 19423 | each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS, 0 px off by more than 2, worst 1, at 390 and 360; HUD outside the board 0 px differ at 390 and 360; b2s SHA256SUMS all OK |

Pins, all unchanged: body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6; core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; .dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780; package.json 577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25; scripts/check-law.sh 2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f. Do-not-touch trees equal on base and patched tree: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 5. Live headless Chrome (touch, Maker built from the patched tree)

| Check | 390x844 | 360x800 |
|---|---|---|
| Rail tab, shut | 346,120 44x44, hit self | 316,120 44x44, hit self |
| Tab overlap with 4 pills, Recentre 12,120 98.7x44, dock | 0 | 0 |
| Open: 4 lens buttons | 44x44 at x 340, y 170 / 220 / 270 / 320, all hit self | 44x44 at x 310, same y, all hit self |
| Lens overlap with pills, Recentre, dock | 0 | 0 |
| Panels (Colours, Lighting, Camera) | 240 wide from x 94, 0 overlap, lens buttons stay hit self | 240 wide from x 64, same |
| Page overflow | scrollWidth = clientWidth 390 | 360 |
| Paint tool open | no rail tab, buttons or panel | same |
| Painting chip up | no rail; Done 299.5,706 64.5x48, hit s:done, clear of Recentre | no rail; Done 269.5,662, hit s:done |
| After Done | rail returns open with its lens panel | same |
| Colours pick | opens Paint with that ground pressed (Wall block) | same |
| Project Settings | 1 .sheet.studio (settings), 0 nested, 0,0 390x876 | 1, 0 nested, 0,0 360x832 |
| Back to Stage | 32,32 160.8x44, hit self; returns to stage | same |
| Settings overflow | 390 / 390 | 360 / 360 |

- Lighting (saved files read from the browser store): stage Night stores "night", tint lit-night; Evening stores "evening", lit-evening; project Morning saves at once; Inherit removes stage.lighting (absent) and the tint falls to the project (lit-morning); Undo restores stage Evening, a second Undo stage Night, Redo stage Evening; stage Night over project Evening shows night; Inherit then follows project Evening; Undo of Inherit puts stage Night back. Stage Night survives a reload and Continue. All 9 lighting picks are 44 px tall.
- Persistent stage DOM: grid, body and cell nodes stay the same across stage Evening, project Morning, Inherit, Undo and zoom, and across opening and closing the rail. They are rebuilt only when a lens panel is added or removed, or the Undo chip first appears (top-level structure changes), which is the existing patch rule.
- Camera: zoom 1 to 1.25 to 1.5625, Zoom out back to 1.25, Fit and recentre back to 1.
- Stage Rules: opens "Rules · Demo stage" and r:close closes it; dock More then Rules still opens it.
- Back to Stage from Project Settings keeps the camera transform (1.25 zoom) and the Undo chips.
- Units list still one un-nested sheet studio.
- Theme: at start with nothing stored, data-theme light, app background rgb(244, 245, 247), Light pressed. Dark: data-theme dark, rgb(15, 18, 24), stored "dark", still dark after reload. Light: stored "light", stays light after reload even with a dark device scheme. Device: data-theme device, data-appearance system, follows the scheme (light rgb(244, 245, 247), dark rgb(15, 18, 24)), stored "device" and kept after reload.
- Test / Play opens the board with night lighting, the Maker (and rail) hidden behind it; Back to maker returns to the stage with the rail as it was. Leaving the game and re-entering shows the rail shut.
- 0 console or page errors in every run.

## Notes (not blocking)

1. Test 3's name says "the stage class shows the resolved lighting", but it asserts the lit-layer class. Wording only.
2. At 360 the Project Settings title is ellipsized by 3 px (scrollWidth 130, clientWidth 127), as EA notes.
3. Studio Sheet sections measure 876 / 832 px tall because sheet padding is added outside the 100dvh height; the page does not scroll. Carried older behaviour.
4. The Maker lighting preview is a flat token tint over the stage; it does not reproduce the play-stage sun pass. The tint updates live and Test shows the real regime.

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; box-paths and raw grep.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 58 to 551; git apply --check and apply on a3d9cd73; write the tree; compare blobs with the Files table; bash scripts/step-size.sh a3d9cd73.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted suites; checks-box-paths; npm test with TMPDIR at a fresh empty scratch folder.
5. b2s smoke three times on distinct ports; pins and do-not-touch trees.
6. Build the Maker from the patched tree, serve it, and in headless Chrome with touch at 390x844 and 360x800: Demo, Continue, Create; measure the rail tab, lens buttons, panels, hit tests and overlaps; open Paint and the painting chip and press Done; use the Lighting, Camera and Stage Rules lenses and read the saved files; open Game menu, Project Settings; switch Theme and reload; open Test and return.
