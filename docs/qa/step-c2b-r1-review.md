# Step C2b r1 — Independent QA Branch Review

- **Verdict:** `OK TO OPEN PR & MERGE`
- **Date:** 2026-12-24 (London, UTC+0)
- **Branch:** `origin/step/c2b-r1-chatA`
- **Tip:** `80df3818cedd6c25e6da4391ab57a484edc1d99f` (tree `36b4ad94cff535c6853a6c7b03aea8e6a148f2fa`)
- **Code head (`HEAD^`):** `889cbedc4b482c19ad4e357fd6da2edf3b6c89aa` (tree `70c26800dc57e7de767d143818d754e9060cc622`)
- **Base:** `634f447b68796393d53bc6aeaef1d74f06bce200` (the C2b r1 kit commit; merge-base with the branch is `634f447b`)
- **`origin/main`:** `46f3cadab481a1d4d5f4b93a3c9779429ae8a806` (docs-only Master Plan r3.6 commit on `634f447b`)
- **gh-pages:** `30ebca5412d505a36f2523ecadde26a26a877378` (untouched)

## 1. Remote Refs, Ancestry & Blobs

- `git ls-remote`: `step/c2b-r1-chatA` = `80df3818…`, `main` = `46f3cada…`, `gh-pages` = `30ebca54…`. All match the request.
- Ancestry: `80df3818` → `889cbedc` → `634f447b` → `0aae876e`. Tip tree and code-head tree match the request.
- `634f447b` adds only `docs/maker/steps/step-c2b.md` and `docs/maker/qa/step-c2b-r1-kit-review.md` on top of `0aae876e`. The guide on the kit commit is byte-identical to the locked kit (sha256 `e0f88035…f546`, 619 lines).
- `634f447b..46f3cada` on `main` changes only `docs/maker/master-plan-2026-12-23.md` (+21 -9). `git merge-tree --write-tree origin/main origin/step/c2b-r1-chatA` exits 0 with tree `7a3151e4…`: no conflict.
- `634f447b..889cbedc`: exactly the 10 Files-table files. All 10 blobs match the locked C2b r1 trial blobs recorded in the QA kit review, 10/10:
  - `src/runtime/render/chunk-plan.ts` `c57994983b184d631573846ba6a726454ecd534f`
  - `src/runtime/render/feel.ts` `e9fe529a5a39bb95708795a6066426715d13f90e`
  - `src/runtime/render/index.ts` `bae1cf9c6c4526f71aec7a73de4031a51bd042dd`
  - `src/runtime/render/pixel-ui.ts` `20ec7d11aa6d45cf1b3b7688934defb5c01f72a6`
  - `src/runtime/scene/combat-cues.ts` `28e5b524927fc225f68bcdc472c553c933d9245a`
  - `tests/FLOOR` `24458d215db408d062f2c9e14466d370cdbd2363`
  - `tests/runtime/c2-tactical-choreography.test.ts` `fd63f58f756245a3333416ff80f6ecd5a93de5a3`
  - `tests/runtime/c2b-combat-demo-visibility.test.ts` `5544f630267fe23a158b2e4435ff8080d15afa8a` (added)
  - `tests/runtime/scene/perf-34a.test.ts` `f127290975d0752028a46a596e9fe4d7c8f8e9f3`
  - `tools/play-stage/combat-demo.ts` `fad337a7608054794d24ddd52bdc7587da87da90`
- `889cbedc..80df3818`: exactly the 3 handback files, `handback/step-c2b/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`. No code changes after the code head.
- `HANDBACK.md` quotes the code head `889cbedc`, tree `70c26800`, base `634f447b`, guide sha `e0f88035…`, green `1563/1563` with `FLOOR 1563`, step size `343 (+310 -33)`, tools tsc `0`, b2s `SMOKE PASS` with 37 ok, and the pin hashes (`body.ts` `4977e22c…`, b2s sums `cb9e37b4…`, `core-types.ts` `897d51db…`, depcruise `6fa4688e…`). All match what I measured. `changed-files.txt` and `stat.txt` match the code diff (10 files, +310 -33).
- `box-paths.ts`: PASS on all 3 handback files and on the full `634f447b..80df3818` diff. Raw grep finds 0 box paths. `handback-paths.py` prints `handback paths: 0 hits`. The only CEO mention is the standing rule that gh-pages waits for the CEO's typed OK, so there are **0 false CEO attributions**.
- `scripts/step-size.sh 634f447b 889cbedc`: **343 changed lines (`+310 -33`)**, under the 350 target and the 400 cap.
- All 6 permanent pins (b2s `SHA256SUMS` 4/4 OK) and the untouched trees (`tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/types`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `tools/export`, `src/editor`): **0 diff lines** from `634f447b` to the tip.

## 2. Automated Gates & Smokes (tip `80df3818`)

- `npm ci`: OK.
- `npm run green`: **PASS**. 1563 tests, **1563 pass, 0 fail**; `check:floor OK (pass 1563, floor 1563)`; typecheck, typecheck:tools and eslint clean; depcruise `no dependency violations found (204 modules, 577 dependencies cruised)`; `check:state OK`; `check:law OK`; `check:diff findings: 0 (base 634f447b)`; 0 TMPDIR leftovers; clean worktree afterwards.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- Targeted: `checks-box-paths.test.ts` 7/7, `c2b-combat-demo-visibility.test.ts` 5/5, `c2-tactical-choreography.test.ts` 5/5, `c1-combat-cues.test.ts` 4/4, `scene-fence.test.ts` 1/1, `perf-34a.test.ts` 5/5: **27/27 PASS**.
- b2s smoke, ports `4501`, `4502`, `4503`: **3/3 exit 0, `SMOKE PASS`**, 37 ok, 0 FAIL each; GL equals the JS reference with 0 px off by more than 2.

## 3. Live Headless Chrome Touch + PNG Pixel & Visual Inspection (`390x844` & `360x800`, DPR 3)

Play-stage and Maker sites built from tip `80df3818` and served over local HTTP.

| Check | 390x844 | 360x800 |
|---|---|---|
| Default play-stage Test: console/page errors, overflow, JS `gl.readPixels` | 0 / 0 / 0 | 0 / 0 / 0 |
| Maker Demo Test: console/page errors, overflow, JS `gl.readPixels` | 0 / 0 / 0 | 0 / 0 / 0 |
| Maker Empty Test | "Place a unit on this stage to test it.", 0 errors | same |
| `?preset=combat-demo`: 6 `#demo-bar` buttons | all 44 CSS px, all on screen | all 44 CSS px, all on screen |
| 5 beats tapped in order: errors / overflow | 0 / 0 | 0 / 0 |
| Combat Demo JS `gl.readPixels`, bar overflow | 0 / 0 | 0 / 0 |

- The release builds do not expose `driver.stats.failed`; the default and Demo Test checks rely on 0 console/page errors, the clean rendered boards and the b2s smoke.

**Decoded idle PNG pixel proof** (each 16x16 art-px tile region; stage at the top-left of the board):

| Region | 390x844 (9 dev px/art px) | 360x800 (6 dev px/art px) |
|---|---|---|
| `arbiter` (c1,r3) | 2,916 cyan px, 7 colours | 1,296 cyan px, 7 colours |
| `kestrel` (c2,r4) | 2,916 ally-teal px, 7 colours | 1,296 ally-teal px, 7 colours |
| `ronin-1` (c4,r3) | 2,916 gold px, 7 colours | 1,296 gold px, 8 colours |
| `ronin-2` (c6,r2) | 2,916 crimson px, 7 colours | 1,296 crimson px, 7 colours |
| empty floor (c0,r5), (c7,r5) | 0 accent px (only faint rain specks) | 0 accent px (only faint rain specks) |

All 4 units are rendered above the midnight-indigo floor at both sizes.

**Visual inspection** (idle + `tripwire` → `iaido` → `dash-through` → `crit-ko` → `execution`):
- Idle: all 4 sprites, their HP bars, contact shadows, lantern halos and rain are clearly visible above the stage.
- `tripwire`: plated `STUNNED!` badge and the tripwire line are legible; no slash arc (amount 0).
- `iaido`: gold/cyan/white crescent slash arc on `ronin-1`; `STUNNED!` still shown above.
- `dash-through`: cyan dash afterimages, slash arc, compact `-95` pop and plated `BONUS!` badge in separate lanes.
- `crit-ko`: crimson crit slash arc, `ronin-1` fading out, plated `CRIT!` badge; `BONUS!` from the previous beat still separate.
- `execution`: vertical cyan afterimages, crimson crit slash arc, `ronin-2` gone with the hit shown, `-210` and plated `EXECUTION!` fully legible and unclipped (right gold border intact) at both sizes. At 360x800 the earlier `CRIT!` badge sits lower-left, clear of `-210`.
- Damage pops, badges and HP bars are compact, crisp, non-overlapping and unclipped in every captured frame.

## Verdict

`OK TO OPEN PR & MERGE` for `80df3818cedd6c25e6da4391ab57a484edc1d99f`. The merge still needs the CEO's typed OK in QA's chat.
