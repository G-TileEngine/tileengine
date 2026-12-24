# Step C2b r1 — QA Post-Merge Check

- **Verdict:** `PASS`
- **Date:** 2026-12-24 (London, UTC+0)
- **PR:** #201 (`step/c2b-r1-chatA` → `main`)
- **Merge commit (`origin/main`):** `ed35f4047f0139985ce9412762b0f2e9227c8807`
- **Parents:** `46f3cadab481a1d4d5f4b93a3c9779429ae8a806` + `80df3818cedd6c25e6da4391ab57a484edc1d99f`
- **Tree:** `7a3151e45ca81ff17ea44fd6cb43a8ca2f35135d`
- **gh-pages:** `30ebca5412d505a36f2523ecadde26a26a877378` (untouched; publishing needs the CEO's typed OK)

## 1. Remote Refs, Merge Commit & Pins

- `git ls-remote`: `main` = `ed35f404…`, `gh-pages` = `30ebca54…`, `step/c2b-r1-chatA` and `refs/pull/201/head` = `80df3818…`. All match the request.
- `ed35f404` is the merge of PR #201 ("Merge PR #201: Step C2b r1: Combat Demo visibility, world-tile UI, shakeCam, slash arc & hit-feedback"). Its parents are `46f3cada` and `80df3818`, and its tree is `7a3151e4…`.
- `git merge-tree --write-tree 46f3cada 80df3818` gives `7a3151e4…`, the same tree.
- `git diff 80df3818 ed35f404` changes only `docs/maker/master-plan-2026-12-23.md` (+21 -9, the Master Plan r3.6 commit `46f3cada`). The code and handback diff against the reviewed tip is **0 lines**.
- `46f3cada..ed35f404`: exactly the 10 Files-table code files plus the 3 handback files (`handback/step-c2b/r1/HANDBACK.md`, `changed-files.txt`, `stat.txt`). The 10 code blobs match the locked C2b r1 trial and the branch review, 10/10:
  - `src/runtime/render/chunk-plan.ts` `c57994983b184d631573846ba6a726454ecd534f`
  - `src/runtime/render/feel.ts` `e9fe529a5a39bb95708795a6066426715d13f90e`
  - `src/runtime/render/index.ts` `bae1cf9c6c4526f71aec7a73de4031a51bd042dd`
  - `src/runtime/render/pixel-ui.ts` `20ec7d11aa6d45cf1b3b7688934defb5c01f72a6`
  - `src/runtime/scene/combat-cues.ts` `28e5b524927fc225f68bcdc472c553c933d9245a`
  - `tests/FLOOR` `24458d215db408d062f2c9e14466d370cdbd2363`
  - `tests/runtime/c2-tactical-choreography.test.ts` `fd63f58f756245a3333416ff80f6ecd5a93de5a3`
  - `tests/runtime/c2b-combat-demo-visibility.test.ts` `5544f630267fe23a158b2e4435ff8080d15afa8a`
  - `tests/runtime/scene/perf-34a.test.ts` `f127290975d0752028a46a596e9fe4d7c8f8e9f3`
  - `tools/play-stage/combat-demo.ts` `fad337a7608054794d24ddd52bdc7587da87da90`
- Step size of the code commit `889cbedc` against `634f447b`: **343 changed lines (`+310 -33`)**, as in the branch review.
- All 6 permanent pins (b2s `SHA256SUMS` 4/4 OK) and the untouched trees (`tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/types`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `tools/export`, `src/editor`): **0 diff lines** against `46f3cada`.

## 2. Gates & Smokes (`ed35f404`)

- `npm ci`: OK.
- `npm run green`: **PASS**. 1563 tests, **1563 pass, 0 fail**; `check:floor OK (pass 1563, floor 1563)`; typecheck, typecheck:tools and eslint clean; depcruise `no dependency violations found (204 modules, 577 dependencies cruised)`; `check:state OK`; `check:law OK`; `check:diff findings: 0`; 0 TMPDIR leftovers; clean worktree. `tests/FLOOR` is `1563`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- Targeted: `checks-box-paths.test.ts`, `c2b-combat-demo-visibility.test.ts`, `c2-tactical-choreography.test.ts`, `c1-combat-cues.test.ts`, `scene-fence.test.ts`, `perf-34a.test.ts`: **27/27 PASS**.
- b2s smoke, ports `4601`, `4602`, `4603`: **3/3 exit 0, `SMOKE PASS`**, 37 ok, 0 FAIL each.

## 3. Live Headless Chrome Touch + PNG Pixel & Visual Inspection (`390x844` & `360x800`, DPR 3)

Play-stage and Maker sites built from `ed35f404` and served over local HTTP.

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
| `ronin-1` (c4,r3) | 2,916 gold px, 8 colours | 1,296 gold px, 8 colours |
| `ronin-2` (c6,r2) | 2,916 crimson px, 7 colours | 1,296 crimson px, 7 colours |
| empty floor (c0,r5), (c7,r5) | 0 accent px (only faint rain specks) | 0 accent px (only faint rain specks) |

All 4 units are rendered above the midnight-indigo floor at both sizes, matching the branch review.

**Visual inspection:** idle shows all 4 sprites, HP bars, contact shadows, lantern halos and rain above the stage. `dash-through` shows cyan afterimages, the slash arc, a compact `-95` and plated `BONUS!` in separate lanes. `crit-ko` shows the crimson crit slash arc with `CRIT!` and `BONUS!` separate. `execution` shows vertical cyan afterimages, the crimson crit slash arc, and `EXECUTION!` and `-210` fully legible and unclipped at both sizes. Damage pops, badges and HP bars are crisp and non-overlapping.

## Verdict

`PASS`. `origin/main` `ed35f404` has code and handback byte-identical to the reviewed C2b r1 tip `80df3818`; the only difference is the docs-only Master Plan r3.6 commit. Pins, gates, smokes and live touch and pixel checks all pass.
