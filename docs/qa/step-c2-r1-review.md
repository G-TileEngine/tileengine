# Step C2 r1 — Independent QA Branch Review

- **Verdict:** `OK TO OPEN PR & MERGE`
- **Date:** 2026-12-24 (London, UTC+0)
- **Branch:** `origin/step/c2-r1-chatA`
- **Tip:** `51e99131e09abcc630d159eba72bd776010b89ce` (tree `7ca5e47772cb1ed93fb003fdd8e57394325cb084`)
- **Code head (`HEAD^`):** `94150bf2b394bc088a4a05b356a4dbed6b56bb5e` (tree `490089ca87dd1be411ea7eb83a5aa75a53cdb145`)
- **Base (`origin/main`):** `f6206197a9cc0c00823f754a32c9ef823abd4b62` (the C2 r1 v3 kit commit; merge-base with the branch is `f6206197`)
- **gh-pages:** `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched)

## 1. Remote Refs, Ancestry & Blobs

- `git ls-remote`: `step/c2-r1-chatA` = `51e99131…`, `main` = `f6206197…`, `gh-pages` = `081c9b94…`. All match the request.
- Ancestry: `51e99131` → `94150bf2` → `f6206197` → `6419438a`. Tip and code head trees match.
- `f6206197` adds only `docs/maker/steps/step-c2.md` and `docs/qa/step-c2-r1-v3-kit-review.md` on top of `6419438a`. The guide on main is byte-identical to the locked v3 kit (sha256 `91e70238…7e51`).
- `f6206197..94150bf2`: exactly the 8 Files-table files. All 8 blobs match the locked C2 r1 v3 trial blobs 1:1:
  - `src/runtime/render/feel.ts` `619231c7c41510cfc24be10b44ff3ffe8145c533`
  - `src/runtime/render/index.ts` `899441c21f66c305fe6684dc6055de20f7b2bc8d`
  - `src/runtime/render/pixel-ui.ts` `22ce6f32a578cd7c08c36f8492e5081a8e6a8392`
  - `src/runtime/scene/combat-cues.ts` `487e50766c7dc2522073d3f96b2ab5707131106e`
  - `tests/FLOOR` `9cb032d493761d82100d63f628f85d62aa88956d`
  - `tests/runtime/c2-tactical-choreography.test.ts` `5bf18641e023226fdbf8c8a7ee8162e1644a3ed5`
  - `tools/play-stage/combat-demo.ts` `39232ddd0384a10a92adab7180381978098c4079`
  - `tools/play-stage/page.ts` `de955842e7614be9a4dda956bb77fadc82239bc5`
- `94150bf2..51e99131`: exactly the 3 handback files, `handback/step-c2/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- `HANDBACK.md` quotes the code head `94150bf2`, tree `490089ca`, base `f6206197`, guide sha `91e70238…`, green `1558/1558` with `FLOOR 1558`, step size `346 (+326 -20)`, tools tsc `0`, b2s `SMOKE PASS` with 37 ok, and the pin hashes (`body.ts` `4977e22c…`, b2s sums `cb9e37b4…`, `core-types.ts` `897d51db…`, depcruise `6fa4688e…`). All of these match what I measured. `changed-files.txt` and `stat.txt` match the code diff.
- `box-paths.ts`: PASS on all 3 handback files and on the full `f6206197..51e99131` diff. Raw grep finds 0 box paths. The only CEO mention is the standing rule that gh-pages waits for the CEO's typed OK, so there are **0 false CEO attributions**.
- `scripts/step-size.sh f6206197…` on `94150bf2`: **`346` changed lines (`+326 -20`)**, under the 400 cap.
- All 6 permanent pins (b2s `SHA256SUMS` 4/4 OK) and the untouched trees (`tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/types`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `tools/play-stage/board.ts`, `tools/export`, `src/editor`): **0 diff lines** from `f6206197` to the tip.

## 2. Automated Gates & Smokes (tip `51e99131`)

- `npm ci`: OK.
- `npm run green`: **PASS**. `1558` tests, `1558` pass, `0` fail; `check:floor OK (pass 1558, floor 1558)`; typecheck, typecheck:tools and eslint clean; depcruise `no dependency violations found (204 modules, 577 dependencies cruised)`; `check:state OK`; `check:law OK`; `check:diff findings: 0 (base f6206197)`; 0 TMPDIR leftovers; clean worktree afterwards. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- Targeted: `checks-box-paths.test.ts` **7/7**, `c2-tactical-choreography.test.ts` **5/5**, `c1-combat-cues.test.ts` **4/4**, `scene-fence.test.ts` **1/1**.
- b2s smoke, ports `4381`, `4382`, `4383`: **3/3 `SMOKE PASS`**, 37 ok each.

## 3. Carried v3 Fixes Rechecked on the Branch

Because the blobs are identical to the v3 trial, the v3 behaviour carries over. I re-ran the node checks:
- 14-column map, `c13` hit, with `stage {cols:14, rows:18, rain:false}`: the `-1` pop is at `x=168`, `right=224`. With `stage` omitted it is at `x=188`, the centred C1 position. M2 stays fixed.
- `rain: false` gives 0 rain overlays.
- Execution beat: `-210` pop at `x=24`, `right=128`, `y=0`; `EXECUTION!` badge `cc:bdg:EXECUTION!:1:s1` at `x=53`, `right=128`.

## 4. Live Headless Chrome Touch Verification (`390×844` & `360×800`, DPR 3)

Maker release and dev builds of tip `51e99131`, served over local HTTP. The dev build exposes the driver stats.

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

`OK TO OPEN PR & MERGE` for `51e99131e09abcc630d159eba72bd776010b89ce`. The merge still needs the CEO's typed OK in QA's chat.
