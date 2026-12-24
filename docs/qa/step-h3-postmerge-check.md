# Step H3 r1 Post-Merge Check (PR #204)

**Verdict: `PASS`**

- **Checked:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge commit on `origin/main`:** `51d56e5c502e2dce5e5c428d78a0a676144004b3` (`Merge PR #204: Step H3 r1: Smart Target Picker + Queue -> READY`, 14:50 UTC+0)
- **Parents:** `628031d01193c997bc19a420861cf281f6fbaf7b` + `51a95e3ff4a578300d504790d4d8dceecf0accc3`
- **Tree:** `b2f3f965e0d2cb495861ca47d4823fa248840138`

## 1. Git State

- `origin/main` HEAD is `51d56e5c502e2dce5e5c428d78a0a676144004b3`, with the parents and tree above, all matching the report.
- `git diff 51a95e3f 51d56e5c` is empty (0 lines, 0 bytes), so merged `main` is identical to the reviewed branch tip.
- `origin/gh-pages` is untouched at `07eff41d73a2a161953abb200985a528392bbe6f`.
- `origin/main` against `628031d0` changes only the 7 Files-table paths plus the 3 handback files.
- **7/7 Files-table blobs match the locked v2 kit review:** `tests/FLOOR` `340b3519...`, `h3-smart-target-queue.test.ts` `9bc38931...`, `combat-demo.ts` `d7cb2ac1...`, `combat-hud-model.ts` `ce87481d...`, `combat-hud.ts` `890edcf6...`, `combat-queue.ts` `16cb6343...`, `page.ts` `e66c1a42...`.
- **Step size:** `step-size: 350 changed lines (+319 -31) against 628031d0`.
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts` sha256 `897d51db...2f552f`, b2s `SHA256SUMS` sha256 `cb9e37b4...f177f42f` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`.
- **Untouched trees, 0 diff vs `628031d0`:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`.
- **Handback:** `handback/step-h3/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, the raw grep finds 0 hits, and `handback-paths.py handback/step-h3` prints `handback paths: 0 hits`.
- **Locked QA docs** `step-h3-r1-kit-review.md` (`733738e5...`), `step-h3-r1-v2-kit-review.md` (`fc8c9e42...`) and `step-h3-r1-review.md` (`36e89b0e...`) are unchanged and mode `444`.

## 2. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1576 pass, 0 fail`, `FLOOR 1576`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- `3× b2s` smokes, run one after another on ports `5801`, `5802`, `5803`: `3/3` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS` each.

## 3. Live Headless Chrome (touch on, unmodified builds from merged `main` `51d56e5c`)

Checked at `360×800` DPR 3 and `390×844` DPR 3. Every visible `<button>` in `#combat-hud`, including every `.ch-qchip`, was measured.

- **Idle:** 7 buttons, smallest side `44.0`.
- **Picker open (`IAIDO`):** 10 buttons, smallest side `44.0`, with cards `A`/`B`, `< BACK`, path markers and target brackets.
- **2 queued** (`1: IAIDO [A] > 2: DASH [B]`, `-15` badge, `CLEAR`, `READY`): 10 buttons. Both chips are `76.0×44.0`.
- **4 queued:** 12 buttons. All 4 chips are `76.0×44.0` and sit inside the `48` px ribbon, with no clipped text.
- In every state: smallest visible button `44.0`, 0 pairwise overlap, 0 viewport overflow, 0 ribbon scroll.
- `CLEAR` emptied the queue and restored `END` and aura `60`.
- **`READY` playback:** over the 18 rAF frames right after tapping `READY`, the HUD and every visible HUD element moved **`0.000 px`** on both viewports. Aura ends at `45`.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on all `18` captured shots.
- **`?readonly=1`:** `END` and the 4 skills are disabled and dimmed (opacity `0.45`), and the picker does not open.
- **`?preset=roam-demo`:** `#combat-hud` is absent and `#roam-dpad` shows 4 buttons of `44×44`. An East tap moves Arbiter one tile east.
- **Errors:** `0` console or page errors and `0` `readPixels` calls in every run.
- **Inline visual inspection:** picker, 2-chip and 4-chip queued states, playback and roam. Units, HP bars, orbs, `CLEAR`, `READY`, the queue chips and the skill dock render cleanly and unclipped on both viewports.

## 4. Result

**`PASS`**: PR #204 is correctly merged on `origin/main` at `51d56e5c`, identical to the reviewed tip `51a95e3f`, with all gates, smokes and live checks green.
