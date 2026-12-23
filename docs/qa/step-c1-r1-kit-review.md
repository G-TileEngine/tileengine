# Step C1 r1 — Independent QA Kit Review

- **Verdict:** `OK TO SEND`
- **Date:** 2026-12-23 (UTC)
- **Step / Branch:** Phase 1a `C1 r1` (Combat Presentation Bridge) — `step/c1-r1-chatA`
- **Base:** `origin/main` `494e7b5b90af936d7e5408fdb70d8b0c30db0b06` (`FLOOR 1549`)
- **gh-pages:** `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched)
- **Trial tree SHA:** `36a0627bb2514f6011de47ccdc9b8ce21241d75f`

## 1. Kit Integrity & Prose Check

- Kit directory mode `755`; all files (`step-c1.md`, `paste-chatA.txt`, `SHA256SUMS`) and root copy `step-c1.md` mode `444`.
- `sha256sum -c SHA256SUMS`: `step-c1.md: OK`, `paste-chatA.txt: OK`.
- Exact hashes and line counts verified:
  - `step-c1.md` (and byte-identical copy): `523` lines, sha256 `be1f71415140cb21111c4fcbebc8bb59e2d1d77a8114787549b27c06e79a82e8`
  - `paste-chatA.txt`: `10` lines, sha256 `cd31ecf64da05997c8a6993c7beb3f5b3a5ea534223b9705a5555819508dd338`
  - `SHA256SUMS`: `2` lines, sha256 `8fb5dab1deaf89455317ad025f72eaa78e8b53208ca6993f14d79fe31c5951f7`
- `tools/checks/box-paths.ts`: `box-paths PASS` on both `step-c1.md` and `paste-chatA.txt` (raw grep hits only the standard `export TMPDIR` env instruction).
- Prose audit: `Done means`, Files table (8 files), base SHA, branch `step/c1-r1-chatA`, build-law constraints, and environment lines are consistent and contain 0 false CEO attributions.

## 2. Fresh Clone, Ref Diff Apply & Pin Audit

- Fresh anonymous clone of `tileengine` at `494e7b5b90af936d7e5408fdb70d8b0c30db0b06`.
- Embedded reference diff extracted from `step-c1.md` passed `git apply --check` and `git apply` cleanly.
- Resulting tree SHA: `36a0627bb2514f6011de47ccdc9b8ce21241d75f` (exact match).
- `scripts/step-size.sh 494e7b5b90af936d7e5408fdb70d8b0c30db0b06`: **349 changed lines (`+336 -13`)**, under the 400-line cap.
- Exact 8 changed files match the Files table (base blobs for modified files and trial blobs for added files all match):
  - `src/runtime/render/index.ts` (M) — base `4a2703d`, trial `2c3f5ed40b5b37c6d4e7c762496e58c62c2c2a2b`
  - `src/runtime/render/pixel-ui.ts` (A) — trial `ecd2cad981acbacfc3606673dc31d949ae2d4288`
  - `src/runtime/scene/combat-cues.ts` (A) — trial `4faa59623bc73ec7c6aa89bd629bf42c07adf376`
  - `tests/FLOOR` (M) — base `7860a54`, trial `6b6c6e5363b90925dc5feead6485c55c07c1994f`
  - `tests/runtime/c1-combat-cues.test.ts` (A) — trial `f8eb6803eaa8ded631107a90a0e09e9ea5c669c5`
  - `tests/runtime/scene/scene-fence.test.ts` (M) — base `93a7af7`, trial `824ebd69bad9ae1f1bb43adf84dde9cb0e0ec6c0`
  - `tools/play-stage/art.ts` (M) — base `132da3c`, trial `392c37c3b1966cffe5b21125e46e59460de9a5fc`
  - `tools/play-stage/page.ts` (M) — base `98fccac`, trial `88ca5ddfff6b80e0433207208e5a52d858a0970f`
- All 6 permanent pins (`tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` + 4/4 OK, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`): 0 diff lines.
- Untouched trees (`tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `tools/play-stage/board.ts`, `tools/export`, `src/editor`): 0 diff lines.

## 3. Code & Build-Law Audit

- **Single clock / rAF:** No new `requestAnimationFrame` loops or `setInterval`/`setTimeout` animation timers; cues tick on `raf-driver.ts` using `match.world.clock.now()`.
- **Pipes & scene fence:** `combat-cues.ts` imports only `LogEntry` (type), `../render/index.ts`, and `./world-scene.ts`. `scene-fence.test.ts` adds `combat-cues.ts` to the scene folder allow-list and enforces the banned-word and import fences without weakening them.
- **`combat-cues.ts`:** Atomic `flushImpact(actionId)` latch (fires once per action id, sets `chain: "post-impact"`), bounded caps (`deathGhosts: 8`, `impacts: 8`, `pops: 8`, `cache: 64`) with expiry pruning in `tick`, clip points/events read via `readClipMeta`, reduced-motion and shake gating respected.
- **`pixel-ui.ts`:** `5x7` bitmap font (`A-Z`, `0-9`, `!-+.,:?`, space) with integer nearest-neighbour scaling (`x2`/`x3`/`x4`), 1 px 8-way outline, Style Bible damage pops (`#FFFFFF` x4 impact, `#FFD65A` x3 rising, `#781E14` shadow), plated callout badges (`#0A1622` a225 plate, 2 px `#F8CC48` outer edge, `#48F4FF` a200 inner edge), elite/ally HP bars with `#FFF0C8` chip-drain tail, and grounded `(6,8,14)` a165 contact ellipses. Zero canvas text smoothing.
- **`tools/play-stage/art.ts` & `page.ts`:** Preserves clip `points` and `events` on `SceneAsset`; wires `reduceMotion`/`shakeSetting`, idle `cueMemo`, `cues.pixels(id) ?? match.pixels(id)`, `flushByEvent`, and picture-ready `driver.start()` after `match.pictures` applies.

## 4. Automated Gates & Smokes

- `npm run green`: **PASS** (`1553/1553` tests pass, `0` fail, `FLOOR 1553`, `typecheck` 0, `typecheck:tools` 0, `eslint` 0 warnings/errors, `depcruise` 0 violations across 204 modules / 577 dependencies, `check:state` OK, `check:law` OK, `check:diff` 0 findings, 0 temp leaks).
- Targeted tests: `tests/tools/checks-box-paths.test.ts` **7/7 PASS**; `tests/runtime/c1-combat-cues.test.ts` **4/4 PASS**; `tests/runtime/scene/scene-fence.test.ts` **1/1 PASS**.
- 3x `b2s` smoke (`handoff/steps/tests/step-f3c-b2s/smoke.mjs`, ports `4321`, `4322`, `4323`): **3/3 `SMOKE PASS`** (all checks ok on each run).

## 5. Live Headless Chrome Touch Verification (`390x844` & `360x800`, DPR 3)

- Built Maker static site from the C1 trial tree and tested over local HTTP with touch enabled at both `390x844` and `360x800` (DPR 3): **20/20 checks PASS**.
- **Demo Test open (both viewports):** 0 console errors, 0 page errors, `driver.stats.failed === 0`, 0 horizontal overflow, 0 JS `gl.readPixels` calls; board and all 7 units render with grounded contact ellipses (`cc:el:21x8`) and ally/elite HP bars (`cc:bar:ally:*`, `cc:bar:elite:*`).
- **Demo combat hit (both viewports):** Attacking wolf via `SelectUnit` -> `choose("basic")` -> `TargetCell` confirm drops wolf HP `4 -> 3`, renders crisp `5x7` `-1` damage pop (`cc:pop:-1:1`), 0 console/page errors, 0 JS `gl.readPixels` calls. Post-hit `driver.stats.failed` becomes `1` (pre-existing hit-white sheet lookup on base `494e7b5b`, no new failure).
- **Blank / Empty Test (both viewports):** Shows `"Place a unit on this stage to test it."` cleanly with 0 console/page errors and 0 horizontal overflow.
