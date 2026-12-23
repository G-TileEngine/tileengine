# Step C1 r1 — Independent QA Branch Review

- **Verdict:** `OK TO OPEN PR & MERGE`
- **Date:** 2026-12-23 (UTC)
- **Branch:** `step/c1-r1-chatA` (Phase 1a `C1 r1`, Combat Presentation Bridge)
- **Tip:** `5fe4b7a169b3be7409ddc62114a072c57d869978` (tree `b18b0e5e28605db01b9c3aa7662ea298ca948fa3`)
- **Code head (`HEAD^`):** `e30508e49a1e235a5127b9d84278d95c4305a7ad` (tree `6eb13144bdcd249b1deb03dcada296264db133d6`)
- **Base (`origin/main`):** `e08f342db0d4d2eef814727881822132a4fa4ba9` (C1 kit commit; parent `494e7b5b`, docs only: adds `docs/maker/steps/step-c1.md` and `docs/qa/step-c1-r1-kit-review.md`)
- **`origin/gh-pages`:** `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched)

## 1. Remote & commit verification

- `git ls-remote`: `origin/main` = `e08f342d`, `origin/step/c1-r1-chatA` = `5fe4b7a1`, `origin/gh-pages` = `081c9b94`. Main has not moved past the base, so no merge-tree check was needed. Base is an ancestor of the tip.
- Exactly 2 commits between `e08f342d` and `5fe4b7a1`: code commit `e30508e4` (parent `e08f342d`, tree `6eb13144`) and handback commit `5fe4b7a1` (parent `e30508e4`, tree `b18b0e5e`).
- `docs/maker/steps/step-c1.md` on main: 523 lines, sha256 `be1f71415140cb21111c4fcbebc8bb59e2d1d77a8114787549b27c06e79a82e8`, identical to the locked kit.
- `git diff e08f342d..e30508e4 --name-only`: exactly the 8 Files-table paths: `src/runtime/render/index.ts`, `src/runtime/render/pixel-ui.ts`, `src/runtime/scene/combat-cues.ts`, `tests/FLOOR`, `tests/runtime/c1-combat-cues.test.ts`, `tests/runtime/scene/scene-fence.test.ts`, `tools/play-stage/art.ts`, `tools/play-stage/page.ts`.
- Kit embedded ref diff applied to `e08f342d` gives tree `6eb13144bdcd249b1deb03dcada296264db133d6`, equal to the code head tree. Code blobs **8/8 byte-identical**: `2c3f5ed4`, `ecd2cad9`, `4faa5962`, `6b6c6e53`, `f8eb6803`, `824ebd69`, `392c37c3`, `88ca5ddf`.
- `git diff e30508e4..5fe4b7a1 --name-only`: exactly `handback/step-c1/r1/HANDBACK.md`, `changed-files.txt`, `stat.txt`.
- Handback paths: `box-paths.ts` PASS, `handback-paths.py` 0 hits, raw grep 0 hits.
- `HANDBACK.md` claims verified: base/head/tree/branch, guide sha and lines, green 1553/0 FLOOR 1553, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), step-size 349 (+336 -13), b2s 37 ok SMOKE PASS, Checks r1 7/7, `body.ts` blob `4977e22c`, b2s sums sha256 `cb9e37b4`, core-types sha256 `897d51db`, depcruise blob `6fa4688e`, shipped sha256s `0ae029a0` / `666600eb` / `62b7c504`. `changed-files.txt` and `stat.txt` match the code diff.
- `bash scripts/step-size.sh e08f342d`: **349 changed lines (`+336 -13`)**, under the 400 cap.
- Permanent pins (`tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` 4/4 OK, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`): 0 diff lines.
- Untouched trees (`tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `tools/play-stage/board.ts`, `tools/export`, `src/editor`, the guide): 0 diff lines.
- Build law: no `requestAnimationFrame`, `setInterval` or `setTimeout` in `combat-cues.ts` or `pixel-ui.ts`; code is byte-identical to the kit trial already audited in the kit review.

## 2. Independent gates on `5fe4b7a1`

- `npm ci`: exit 0.
- `npm run green`: **1553/1553 PASS**, 0 fail, `FLOOR 1553`, `typecheck` 0, `typecheck:tools` 0, `eslint` 0, `depcruise` 0 violations (204 modules, 577 dependencies), `check:state` OK, `check:law` OK, `check:diff` 0 findings (base `e08f342d`), 0 TMPDIR leaks.
- Targeted: `tests/tools/checks-box-paths.test.ts` 7/7; `tests/runtime/c1-combat-cues.test.ts` 4/4; `tests/runtime/scene/scene-fence.test.ts` 1/1.
- 3x b2s smoke, ports 4331, 4332, 4333: **3/3 SMOKE PASS**, 37 ok and 0 FAIL each.

## 3. Live headless Chrome touch pass (`390x844` & `360x800`, DPR 3, touch)

- Maker built from `5fe4b7a1` and served locally: **20/20 checks PASS**.
- Demo Test open (both viewports): 0 console/page errors, `driver.stats.failed === 0`, 7 draws, 0 horizontal overflow, 0 JS `gl.readPixels`, 7 units, contact ellipses (`cc:el:21x8`) and ally/elite HP bars (`cc:bar:ally:*`, `cc:bar:elite:*`) present.
- Demo combat hit (both viewports): hero warped beside wolf, `SelectUnit` -> `choose("basic")` -> `TargetCell` confirm; wolf HP `4 -> 3`, crisp `5x7` `-1` pop (`cc:pop:-1:1`), 0 console/page errors, 0 JS `gl.readPixels`. Post-hit `driver.stats.failed === 1`, the pre-existing hit-white sheet lookup noted in the kit review; no new failure.
- Blank / Empty Test (both viewports): shows `"Place a unit on this stage to test it."`, 0 console/page errors, 0 overflow.
