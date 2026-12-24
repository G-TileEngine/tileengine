# Step C2 r1 — QA Post-Merge Check

- **Verdict:** `PASS`
- **Date:** 2026-12-24 (London, UTC+0)
- **PR:** #200 (`step/c2-r1-chatA` → `main`)
- **Merge commit (`origin/main`):** `5f56a09b60ab4a5ecd6486e0f8216411a2e39ca3`
- **Parents:** `f6206197a9cc0c00823f754a32c9ef823abd4b62` + `51e99131e09abcc630d159eba72bd776010b89ce`
- **Tree:** `7ca5e47772cb1ed93fb003fdd8e57394325cb084`
- **gh-pages:** `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched; publishing needs the CEO's typed OK)

## 1. Remote Refs, Merge Commit & Pins

- `git ls-remote`: `main` = `5f56a09b…`, `gh-pages` = `081c9b94…`, `step/c2-r1-chatA` and `refs/pull/200/head` = `51e99131…`.
- `5f56a09b` is the merge of PR #200. Its parents are `f6206197` and `51e99131`, and its tree is `7ca5e477…`.
- `git merge-tree --write-tree f6206197 51e99131` gives `7ca5e477…`, the same tree.
- `git diff 51e99131 5f56a09b`: **0 lines**, so main is byte-identical to the reviewed branch tip.
- `f6206197..5f56a09b`: the 8 code files plus the 3 handback files. The 8 code blobs match the locked C2 r1 v3 trial and the branch review: `feel.ts` `619231c7`, `index.ts` `899441c2`, `pixel-ui.ts` `22ce6f32`, `combat-cues.ts` `487e5076`, `tests/FLOOR` `9cb032d4`, `c2-tactical-choreography.test.ts` `5bf18641`, `combat-demo.ts` `39232ddd`, `page.ts` `de955842`.
- All 6 permanent pins (b2s `SHA256SUMS` 4/4 OK) and the untouched trees (`tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/types`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `tools/play-stage/board.ts`, `tools/export`, `src/editor`): **0 diff lines** against `f6206197`.

## 2. Gates & Smokes (`5f56a09b`)

- `npm ci`: OK.
- `npm run green`: **PASS**. `1558` tests, `1558` pass, `0` fail; `check:floor OK (pass 1558, floor 1558)`; typecheck, typecheck:tools and eslint clean; depcruise `no dependency violations found (204 modules, 577 dependencies cruised)`; `check:state OK`; `check:law OK`; `check:diff findings: 0`; 0 TMPDIR leftovers; clean worktree. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0. `tests/FLOOR` is `1558`.
- Targeted: `checks-box-paths.test.ts` **7/7**, `c2-tactical-choreography.test.ts` **5/5**, `c1-combat-cues.test.ts` **4/4**, `scene-fence.test.ts` **1/1**.
- b2s smoke, ports `4391`, `4392`, `4393`: **3/3 `SMOKE PASS`**, 37 ok each.

## 3. Carried Fixes Rechecked (node)

- 14-column map, `c13` hit, with `stage {cols:14, rows:18, rain:false}`: the `-1` pop is at `x=168`, `right=224`. With `stage` omitted it is at `x=188`, the centred C1 position. M2 stays fixed.
- `rain: false` gives 0 rain overlays.
- Execution beat: `-210` pop at `x=24`, `right=128`, `y=0`; `EXECUTION!` badge `cc:bdg:EXECUTION!:1:s1` at `x=53`, `right=128`.

## 4. Live Headless Chrome Touch Check (`390×844` & `360×800`, DPR 3)

Maker release and dev builds of `5f56a09b`, served over local HTTP.

| Check | 390×844 | 360×800 |
|---|---|---|
| Demo Test: console/page errors | 0 | 0 |
| Demo Test `driver.stats.failed` / `errors` | 0 / 0 | 0 / 0 |
| Demo Test overflow / JS `gl.readPixels` | 0 / 0 | 0 / 0 |
| Demo Test rain visible | none | none |
| Empty Test | "Place a unit on this stage to test it.", 0 errors | same |
| `?preset=combat-demo`: 6 buttons height | all `44` CSS px, 0 off screen | all `44` CSS px, 0 off screen |
| 5 beats tapped in order: new errors / overflow | 0 / 0 | 0 / 0 |
| Combat Demo JS `gl.readPixels` | 0 | 0 |
| `EXECUTION!` and `-210` fully visible | Yes | Yes |

## Verdict

`PASS`. `origin/main` `5f56a09b` is byte-identical to the reviewed C2 r1 tip `51e99131`, and the pins, gates, smoke and live touch checks all pass.
