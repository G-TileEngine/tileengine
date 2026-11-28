# Hand-back step-f2b-my-games r1
Step file: docs/maker/steps/step-f2b-my-games.md (r1, sha256 7e96fa38cf995ed217e8f59182bf378483d80509b6819db94adc0e21f2fa4517)
Base commit: 9b9c8ce47c5f755ddae74e0252e7f88626ab7375     Head commit: 98648eb4ef698a27263ee056391dded66b14d96f     Tree: 3d476bbbbc6857ed1ec4220c5ff3ea9ffb75761e     Branch: step/step-f2b-my-games-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	handoff/steps/tests/s3-test/touch-smoke.mjs
M	handoff/steps/tests/s4c-stages-maps/smoke.mjs
M	handoff/steps/tests/s6a-win-rules/smoke.mjs
M	src/editor/project/home.ts
M	tests/editor/add-ability.test.ts
M	tests/tools/f2a2-menu-kit.test.ts
A	tests/tools/f2b-my-games.test.ts
M	tools/maker/add-ability.ts
M	tools/maker/app.css
A	tools/maker/hero.ts
M	tools/maker/home.ts

## Green
npm test: 1216/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 98648eb4ef698a27263ee056391dded66b14d96f
Code tree: 3d476bbbbc6857ed1ec4220c5ff3ea9ffb75761e
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1216 pass, 0 fail; floor 1212 + 4 = 1216).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, before the code commit and again on these same bytes just before the code commit. The tree was clean afterwards (only the 11 product files). Each plant restored its one-line mutation.

## Smoke
All 25 smokes, one process at a time, each script at 390 and 360. Chrome was the headless shell at `/opt/pw-browsers/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell`. PLAYWRIGHT_CORE was `/workspace/node_modules/playwright-core/`.

| Smoke | Port | ok | Result |
|---|---|---|---|
| s0 | 8797 | 14 | TOUCH SMOKE PASS |
| s3 | 8798 | 18 | TOUCH SMOKE PASS |
| s4a | 8799 | 16 | SMOKE PASS |
| s4b | 8800 | 16 | SMOKE PASS |
| s4c | 8801 | 18 | SMOKE PASS |
| s5a | 8802 | 16 | SMOKE PASS |
| s5b | 8803 | 16 | SMOKE PASS |
| s5c | 8804 | 16 | SMOKE PASS |
| s6a | 8805 | 18 | SMOKE PASS |
| s6b | 8806 | 16 | SMOKE PASS |
| s6c | 8807 | 18 | SMOKE PASS |
| s6d | 8808 | 14 | SMOKE PASS |
| s7 | 8809 | 20 | SMOKE PASS |
| s8 | 8810 r1 | 16 | SMOKE PASS |
| s8c | 8812 r1 | 8 | SMOKE PASS |
| s9 | 8811 r1 | 12 | SMOKE PASS |
| s9b | 8813 r1 | 14 | SMOKE PASS |
| s9c | 8814 r1 | 6 | SMOKE PASS |
| s10b | 8815 r1 | 8 | SMOKE PASS |
| s10c | 8816 r1 | 8 | SMOKE PASS |
| s10d | 8817 r1 | 8 | SMOKE PASS |
| s11a | 8818 r1 | 6 | SMOKE PASS |
| s11a2 | 8822 r1 | 6 | SMOKE PASS |
| s11b | 8820 r1 | 6 | SMOKE PASS |
| s11c1 | 8823 r1 | 6 | SMOKE PASS |

s6c rewrites `handback/step-06c-checkpoint/r1/checkpoint.tileproj`, which s6d imports. The first s6d run failed with ENOENT on the committed setup file. The fixture was restored, s6d was re-run solo, and it passed 14. The suite's shots under earlier handback folders were restored and are not in this commit.

## Look
Shots in `look/`, against `docs/maker/shots/f07-my-games.png`.

- `look/my-games-one-390.png` and `look/my-games-one-360.png`: one game. Blue hero, LAST EDITED, the name, "Demo stage · edited just now", white Continue, ALL GAMES, the card ending in a chevron, New project under the list.
- `look/my-games-two-390.png` and `look/my-games-two-360.png`: two games. Same hero over both cards.
- `look/add-ability-390.png` and `look/add-ability-360.png`: the unit page. "+ Add ability" is a plus ghost row.

F2b carries, present on purpose: no top-bar back chevron (launch stays on My games); the button says "New project", not "New game"; the row meta says "Edited just now · 1 stage", not "2 stages · 6 units". At 360 the subline wraps onto a second line inside the card. The chevron still shows. The live games are both named "My game" (the create default). f07's mock says "Demo game" and "edited today".

## Rule 8 scan
New blocks are one statement per line, with braced bodies. The only new braceless forms are `if (…) return …;` and `if (…) continue;`: `hero.ts` lines 6, 8 and 12; `home.ts` `if (live === null) return;`, `if (Object.keys(text).length === 0) continue;`, and `if (live === null || state.current === null) return;`. `refresh`'s `for` is braced. `agoOf` is one `const` and one `return`; the `? :` chain is one expression. Edits inside existing dense lines are only the quoted ones: the row chevron, `landOn`'s find, the paint order, the two smoke taps, and the two test re-pins. `keepStage(` appears 3 times (the definition and the two call sites). The write `gate = gate.then(() => live.write(path, stage)).catch(fail);` appears once. No chained headers. Nothing was joined onto a header to fit a cap.

## Size
`git diff --numstat 9b9c8ce47c5f755ddae74e0252e7f88626ab7375 -- . ':!handback/**' ':!package-lock.json'` is 139 additions, 14 deletions, 11 files, counted 153. The limit is 161. Each file is on or under its trial cap. 400 is the hard gate, not this step's limit.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| handoff/steps/tests/s3-test/touch-smoke.mjs | 1 | 1 | 2 | 2 |
| handoff/steps/tests/s4c-stages-maps/smoke.mjs | 5 | 0 | 5 | 5 |
| handoff/steps/tests/s6a-win-rules/smoke.mjs | 1 | 1 | 2 | 2 |
| src/editor/project/home.ts | 5 | 3 | 8 | 9 |
| tests/editor/add-ability.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/f2a2-menu-kit.test.ts | 2 | 2 | 4 | 4 |
| tests/tools/f2b-my-games.test.ts | 60 | 0 | 60 | 60 |
| tools/maker/add-ability.ts | 2 | 1 | 3 | 3 |
| tools/maker/app.css | 5 | 1 | 6 | 7 |
| tools/maker/hero.ts | 15 | 0 | 15 | 17 |
| tools/maker/home.ts | 42 | 4 | 46 | 50 |
| Total | 139 | 14 | 153 | 161 |

## Shipped tests (sha256, unchanged)
baa4710230fb515a147dbc310b1f70456c20e57ff1310c97fab27482ad72ddcf  tests/tools/f2b-my-games.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-f2b-my-games passed (SHA256SUMS sha256 6a2aa82d38f92becc962ac70c9979ce5acd819b147829f4b3876dfbe13f6edfc). The kit was not edited.

## Helpers & self-review (required)
- Helper df78c840-ee0b-4d1a-9b56-3c51c4c72b0f: asked to review the uncommitted 11-file diff against the guide and plants-f2b.py, with no edits. Verdict PASS: counted 153, Rule 8 clean, every plant anchor once, `keepStage(` is 3, the gate write once, no "New game", last stage under `tileengine/last/`, the three f07 carries held. It did not edit the tree.
- Helper d0545b44-9ae3-4992-abe6-989ce6cf6190: a leftover subagent already running when this round started. It was cancelled and returned no verdict. It did not edit the tree.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, twice (earlier on these bytes, and again just before the code commit). The tree was restored both times. Logs: /tmp/f2b-plants.txt and /tmp/f2b-plants-2.txt.
- One-off command file /tmp/f2b-look.mjs: builds the maker, serves it, and writes the six look shots. Not committed. The green run and the smoke runs were inline shell, not saved scripts. Logs: /tmp/f2b-green.txt, /tmp/f2b-tools-tsc.txt, and /tmp/f2b-smoke-*.txt. The test, typecheck and checks slices in this folder are that green log with the GREEN_EXIT trailer removed.
- Self-review: Acceptance done. `npm ci && npm run green` 1216/0. Tools tsc only the 3 base errors, home.ts L192 twice. Shipped test sha unchanged. Plants 25/25. All 25 smokes PASS at the counts above (s4c 18). Look shots attached; carries noted. Rule 8 scan clean. Counted 153, each file on or under its cap, under 161. Diff names only the 11 Files-list paths plus this hand-back. QA checklist: G1 done (shipped sha, plants 25/25); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src change is only the quoted agoOf move in src/editor/project/home.ts); G4 done (hero.ts is the guide's 15 lines; quoted home, css, add-ability and smoke lines); G5 done (do-not-touch paths absent from the diff); G6 done (only the 11 Files-list paths plus this hand-back); G7 done (153, under 161, each cap held); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted lines, hero.ts, or the plant anchors. The shipped test is the kit file, byte for byte. The working-tree blobs match the trial index hashes named in the guide (maker home.ts 380cca3, src home.ts 2125d9c, add-ability.ts c134e4e, app.css 8c90198).
- Base is 9b9c8ce47c5f755ddae74e0252e7f88626ab7375, not 8355095f. CoS said main had moved by docs and the kit only, and to branch from 9b9c8ce. tests/, tools/ and src/ at that sha match 8355095f.
- The last stage is one text file per live game, `tileengine/last/<projectId>.txt`, never under `tileengine/projects/`. `kept` is rebuilt on each refresh: one string per live game, not per frame or per edit. A deleted game's file is left. A kept id the game no longer has lands on the first stage.
- s6a was invoked as `node smoke.mjs . 8805 r1`. Its header only reads the port, so the extra `r1` is ignored. The pass count is 18.
- Look uses the create default name "My game" and agoOf's "just now". f07 is a mock ("Demo game", "edited today", "New game", a back chevron, "2 stages · 6 units"). Those three wording and chrome differences are the listed carries, not a restyle.
- No new dependency, no new icon, no project format or rev change, no auto-open at launch.

## Next step (optional proposal)
- The three F2b carries stay for a later step: a top-bar back chevron once launch opens the last stage, the "New game" label, and row meta of the form "N stages · N units".
