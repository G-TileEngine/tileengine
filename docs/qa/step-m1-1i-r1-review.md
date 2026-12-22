# QA branch review: Step M1-1i r1 (Part 1, shell chrome slice i: collapsible side rail, Lighting lens, Project Settings and Theme), branch step/m1-1i-r1-chatA

QA & Build Guard, 22 Dec 2026, 02:25 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no locked kit or earlier review doc was edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch holds exactly the approved M1-1i r1 kit. All 9 code, test and FLOOR blobs at the code head 16875420 and at the tip 21459c8e equal the approved reference diff, and the code diff is byte-for-byte identical to that reference diff. The tip adds only the 3-file handback, whose changed-files and stat match git and whose claims check out. Every gate passes on the tip. In real headless Chrome at 390x844 and 360x800 (touch), the rail, the four lenses, the painting tuck, the Lighting lens, Camera, Stage Rules, Project Settings and Theme behave as in the kit review. No blockers.

## 1. Refs and history

| Ref | Value |
|---|---|
| origin/main | ed4c581afad007a425c1c9a5155561312109bb7b, parent a3d9cd73; "docs(maker): step M1-1i r1 guide and QA kit review"; adds only docs/maker/steps/step-m1-1i.md (sha256 41acd0e64c1fe383870b1f2c52e99a1c074efd30bfcf5ec3e3d582531104aac6, byte-equal to the approved kit guide) and docs/qa/step-m1-1i-r1-kit-review.md (sha256 458b8b384f3779c7cd866f7bb05588df57083ece69552a94691fbbd0a9b10e2d, byte-equal to the kit review, "OK TO SEND") |
| origin/gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b (untouched) |
| origin/step/m1-1i-r1-chatA tip | 21459c8ee4800ce059f2f3400b752b6276e0991e, tree feba4ac1f2e2360277d0ec9ebd2b38f243528e50, "docs(handback): step M1-1i r1" |
| code head | 16875420432e46ef8538bf4709a9928b39177727, tree 748b12a42b445c46e408bbbc50834f7a30ad9ec8, parent ed4c581a, "feat(maker): step M1-1i r1 side rail and lighting" |
| merge-base with main | ed4c581a |

- All refs match the Chief Of Staff claims (rechecked with git ls-remote at the end). Both branch commits use the noreply author and committer.
- origin/main..tip is exactly two commits: 16875420 then 21459c8e.
- git diff --name-status origin/main..tip: exactly 12 files, the 9 Files-table files plus handback/step-m1-1i/r1/HANDBACK.md, changed-files.txt and stat.txt. The tip differs from the code head only by those 3 handback files.
- Reference diff from the guide on main (lines 58 to 551), applied on a3d9cd73, gives the EA trial tree 92e16eff, as the kit says. The code diff from ed4c581a to 16875420 is identical to that reference diff (index lines aside).
- Blobs at 16875420 and 21459c8e, all equal to the reference and the Files table: FLOOR 4eb2302, f2a2-menu-kit c73d835, m1-1i-rail test 85ee36a, app.css 75b8c33, game-menu 46e8031, home 2181048, index.html 09a2f85, rail 0d911f9, stage 25bfd93.
- tests and tools are unchanged between a3d9cd73 and ed4c581a, so the kit base change is docs only.
- bash scripts/step-size.sh ed4c581afad007a425c1c9a5155561312109bb7b: 349 changed lines (+337 -12), 150-400 normal, under the 400 cap.
- tests/FLOOR is 1505.

## 2. Handback handback/step-m1-1i/r1/

- Exactly 3 files, read in full.
- changed-files.txt equals git diff --name-status ed4c581a 16875420 (9 rows); stat.txt equals git diff --stat ed4c581a 16875420.
- HANDBACK.md: step file sha256 41acd0e6... and 568 lines correct; base ed4c581a with parent a3d9cd73 correct; code head 16875420 and tree 748b12a4 correct; green 1505/0, floor 1505, FLOOR 1505, tools tsc 0, check:diff 0, Checks r1 7/7, step size 349 (+337 -12), b2s on port 18946 with 37 ok, SMOKE PASS, GL equals JS (worst 1) and HUD 0 px differ, and the pin lines all match this review. Test sha256 f54bf0c0...5b64 and blob 85ee36ac match.
- The handback explains that the code tree 748b12a4 differs from the EA trial tree 92e16eff only because the branch is cut from the kit commit, which adds docs; the nine blobs match. Confirmed.
- The 18 line cites in Helpers & self-review and Decisions were checked: each lands on the named code (rail tab, Camera lens, Inherit delete, settingsPage, theme key, boot apply, commitStage, r:open, tint layer, 44 px rule, Project Settings row, action gate, saveStage, zoom, horizon and effect-tier slots, inline theme script).
- CEO mentions: only the standing rule that Chief Of Staff publishes, and only after the CEO's typed OK. No CEO ruling is fabricated.
- Box paths: box-paths PASS on the handback folder; handback-paths.py prints 0 hits. Raw grep for the box prefixes finds only repo-relative source file names, and the branch diff adds no box path.
- Note: the builder ran its smoke on Chromium revision 1259 rather than Google Chrome, as it states, and says npm ci was not re-run because modules were already installed. This review ran npm ci fresh and b2s on Google Chrome 157, with the same results.

## 3. Gates on tip 21459c8e (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1505 tests, 1505 pass, 0 fail, 0 cancelled, skipped or todo; check:floor OK (pass 1505, floor 1505); exit 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint / depcruise | exit 0 / 0 violations (202 modules, 571 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | 0 findings (default, base ed4c581a) and 0 against ed4c581a |
| npm test with TMPDIR at a fresh empty scratch folder | 1505 pass, 0 fail, 0 leftover entries |
| m1-1i-rail + f2a2-menu-kit | 9 tests, 9 pass |
| checks-box-paths | 7/7 |
| b2s smoke, Google Chrome 157, ports 19451, 19452, 19453, sequential | each 37 ok, 0 FAIL, SMOKE PASS; GL equals JS, 0 px off by more than 2, worst 1, at 390 and 360; HUD outside the board 0 px differ at 390 and 360; b2s SHA256SUMS all OK |

Pins, all unchanged: body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6; core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; .dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780; package.json 577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25; scripts/check-law.sh 2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f. Do-not-touch trees equal on base and tip: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 4. Live headless Chrome on tip 21459c8e (touch, Maker built from the tip)

| Check | 390x844 | 360x800 |
|---|---|---|
| Rail tab, shut | 346,120 44x44, hit self | 316,120 44x44, hit self |
| Tab overlap with 4 pills, Recentre, 6 dock slots | 0 | 0 |
| Open: 4 lens buttons (Colours / Materials, Lighting / Night, Camera, Stage Rules) | 44x44 at x 340, y 170 / 220 / 270 / 320, all hit self | 44x44 at x 310, same y, all hit self |
| Lens overlap | 0 | 0 |
| Panels Colours, Lighting, Camera | 240 wide from x 94, 0 overlap | 240 wide from x 64, 0 overlap |
| Page overflow | 390 / 390 | 360 / 360 |
| Painting chip up | no rail; Done 299.5,706 64.5x48, hit s:done | no rail; Done 269.5,662, hit s:done |
| After Done | rail returns open with its lens panel | same |
| Paint tool open / closed | no rail / rail returns | same |
| Project Settings | 1 .sheet.studio, 0 nested, 0,0 390x876 | 1, 0 nested, 0,0 360x832 |
| Back to Stage | 32,32 160.8x44, hit self; returns to stage | same |
| Settings overflow | 390 / 390 | 360 / 360 |

- Lighting (saved files read from the browser store): start stage and project absent, tint lit-day. Stage Night stores "night" (lit-night); Evening stores "evening" (lit-evening); project Morning saves at once while the stage stays evening; Inherit removes stage.lighting (absent) and the tint falls to the project (lit-morning); Undo restores Evening, a second Undo Night, Redo Evening; stage Night over project Evening shows night; Inherit then follows project Evening; Undo of Inherit puts stage Night back. Stage Night and project Evening survive a reload and Continue.
- Persistent stage DOM: grid and body nodes stay the same across stage Night, Evening, project Morning and Inherit.
- Camera: zoom 1 to 1.25, Zoom out back to 1, zoom in then Fit and recentre back to 1.
- Stage Rules opens "Rules · Demo stage" and r:close closes it; dock More then Rules still opens it.
- Theme: at start with nothing stored, data-theme light, Light pressed. Dark: data-theme dark, rgb(15, 18, 24), stored and kept after reload. Light: rgb(244, 245, 247), kept after reload. Device: data-theme device, data-appearance system, follows the scheme (light or dark), kept after reload with a dark scheme.
- Test / Play opens the board with the Maker hidden; Back to maker returns to the stage with the night tint kept.
- 0 console or page errors in every run.

## Notes (not blocking)

1. Carried from the kit review: test 3's name says "the stage class shows the resolved lighting" but asserts the lit-layer class; at 360 the Project Settings title is ellipsized by 3 px; Studio Sheet sections measure 876 / 832 px tall without page scroll.

## Repro

1. Fresh anonymous clone; fetch all heads; read origin/main, gh-pages and the branch tip and trees; merge-base; git log of main..tip; git diff --name-status main..tip.
2. Extract guide lines 58 to 551; apply on a3d9cd73; compare the 9 blobs at 16875420 and 21459c8e with the reference and the Files table; diff the code diff against the reference diff; bash scripts/step-size.sh ed4c581a.
3. Read the 3 handback files; compare changed-files and stat with git; check cites; box-paths, handback-paths and raw grep.
4. Check out 21459c8e; npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted suites; checks-box-paths; npm test with TMPDIR at a fresh empty scratch folder.
5. b2s smoke three times on distinct ports; pins and do-not-touch trees.
6. Build the Maker from the tip, serve it, and in headless Chrome with touch at 390x844 and 360x800: Demo, Continue, Create; measure rail, lenses and panels; painting chip and Done; Lighting, Camera and Stage Rules lenses; Game menu, Project Settings; Theme and reload; Test and return.
