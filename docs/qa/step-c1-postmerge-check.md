# Step C1 r1 — QA Post-Merge Check (PR #199)

- **Verdict:** `PASS`
- **Date:** 2026-12-23 (UTC)
- **Merge commit (`origin/main`):** `60dfb1dddb0da81a936f2cef97064b5562225214` — "Merge PR #199: feat(runtime): Step C1 r1 — Combat Presentation Bridge (combat-cues, 5x7 pixel UI & play-stage wiring)"
- **Parents:** `e08f342db0d4d2eef814727881822132a4fa4ba9` + `5fe4b7a169b3be7409ddc62114a072c57d869978`
- **Tree:** `b18b0e5e28605db01b9c3aa7662ea298ca948fa3`, equal to the QA-approved tip tree
- **`origin/gh-pages`:** `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched)

## 1. Remote & merge verification

- `git ls-remote`: `origin/main` = `60dfb1dd`, `origin/step/c1-r1-chatA` = `5fe4b7a1`, `origin/gh-pages` = `081c9b94`.
- Fresh anonymous clone at `origin/main` `60dfb1dd`: parents `e08f342d` + `5fe4b7a1`, tree `b18b0e5e`.
- `git diff 5fe4b7a1..60dfb1dd`: 0 lines.
- `git diff e08f342d..60dfb1dd --name-status`: the 8 C1 code files plus the 3-file handback set, nothing else. The handback set passes `box-paths.ts`.
- Permanent pins (`tools/art-bake/body.ts` `4977e22c`, `src/types/core-types.ts` sha256 `897d51db`, b2s `SHA256SUMS` sha256 `cb9e37b4` 4/4 OK, `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `scripts/check-law.sh` `31fad1cf`): 0 diff lines vs `e08f342d`.
- Untouched trees (`tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `tools/play-stage/board.ts`, `tools/export`, `src/editor`): 0 diff lines.

## 2. Independent gates on `60dfb1dd`

- `npm ci`: exit 0.
- `npm run green`: exit 0, **1553/1553 PASS**, 0 fail, `FLOOR 1553`, `typecheck` 0, `typecheck:tools` 0, `eslint` 0, `depcruise` 0 violations (204 modules, 577 dependencies), `check:state` OK, `check:law` OK, `check:diff` 0 findings. Working tree clean afterwards.
- TMPDIR: green itself left nothing; the entries seen during the run belonged to the b2s smoke that ran alongside it, and TMPDIR was empty once the smokes finished.
- Targeted: `tests/tools/checks-box-paths.test.ts` 7/7; `tests/runtime/c1-combat-cues.test.ts` 4/4; `tests/runtime/scene/scene-fence.test.ts` 1/1.
- 3x b2s smoke, ports 4341, 4342, 4343: **3/3 SMOKE PASS**, 37 ok and 0 FAIL each.

## 3. Live headless Chrome touch pass (`390x844` & `360x800`, DPR 3, touch)

- Maker built from `60dfb1dd` and served locally: **20/20 checks PASS**.
- Demo Test open (both viewports): 0 console/page errors, `driver.stats.failed === 0`, 7 draws, 0 horizontal overflow, 0 JS `gl.readPixels`, 7 units, contact ellipses (`cc:el:21x8`) and ally/elite HP bars (`cc:bar:ally:*`, `cc:bar:elite:*`) present.
- Demo combat hit (both viewports): wolf HP `4 -> 3`, crisp `5x7` `-1` pop (`cc:pop:-1:1`), 0 console/page errors, 0 JS `gl.readPixels`. Post-hit `driver.stats.failed === 1`, the pre-existing hit-white sheet lookup; no new failure.
- Blank / Empty Test (both viewports): shows `"Place a unit on this stage to test it."`, 0 console/page errors, 0 overflow.
