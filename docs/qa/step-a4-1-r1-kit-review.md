# Step A4-1 r1 Kit Review

**Verdict: OK TO SEND** (0 must-fix items)

Independent QA review of the `a4-1` kit (Phase 1c.4 Slice 1: offline colourblind simulation and CIEDE2000) and the Phase 1c.4 plan and checklist in `phase-1c4-docs`.

## 1. Kit Integrity, Docs & Gate Verification

| Artifact / Gate | Claimed | Verified | Status |
|---|---|---|---|
| `step-a4-1.md` | 505 lines, sha256 `d087702e…23d4` | 505 lines, mode 444, sha256 `d087702ef4d6110f4578b8fb3b742b76c346cd469684230305484f87801123d4` | PASS |
| Mirror `step-a4-1.md` | — | 505 lines, mode 444, byte-identical | PASS |
| `paste-chatA.txt` | 10 lines, sha256 `2294d63b…1709` | 10 lines, mode 444, sha256 `2294d63b84044e0239e20ae816a22bdf714f838354b21b52c3cc4f2ec47b1709` | PASS |
| `SHA256SUMS` | — | 2 lines, mode 444, sha256 `fcbd735fd198b4e8784429f4e0097571e86c16a4bdc71eabf84e40628a11ee81`, `sha256sum -c` 2/2 OK | PASS |
| Base `origin/main` | `70c93e2e95228e321ff222bcb9ded41c8e8eedef` | `70c93e2e` = `e73f9ae6` + `docs/qa/step-bg-1b-r1-post-merge.md` (sha256 `ecd0e280a0a67233dbe50e0383306c45a7f15f9ee4ecfad02f2514bebbcf4117`) + `docs/maker/phase-1c3-closeout-checklist.md` (sha256 `37276a29d14086398d80e0eaddea1b8963c2b251bb1c5d0cafaf31c056b982bb`) | PASS |
| Applied trial tree | `9a674a81278ad4885db90b5ebd2dc22f0cafce24` | `9a674a81278ad4885db90b5ebd2dc22f0cafce24` (4 changed files) | PASS |
| `step-size.sh` | 331 (+330 -1) | `331 changed lines (+330 -1)` against `70c93e2e` (within 350 target, 400 cap) | PASS |
| `npm ci` + both `tsc` | exit 0 | `npm ci`, `tsconfig.json`, `tools/tsconfig.json` all exit 0 | PASS |
| `npm run green` | 1742/1742, FLOOR 1742 | `1742 pass / 0 fail`, `check:floor OK (1742)`, `eslint 0`, `depcruise` 224 modules / 658 deps / 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0` | PASS |
| Focused + `tests/art` | pass | 2 focused files `10/10`; full `tests/art/*.test.ts` `139/139` | PASS |
| 3 sequential b2s smokes | 3 × 37 ok | Ports `9071`, `9072`, `9073` (solo on box): each `37 ok / 0 fail`, `SMOKE PASS` | PASS |
| 7 permanent pins | unchanged | 0 diff on all 7 pins; b2s `SHA256SUMS` 4/4 OK | PASS |
| v1 `moss-crate@1` goldens | unchanged | tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9` | PASS |

### `phase-1c4-docs` Verification (7 files for `docs/maker/`)

`SHA256SUMS` (sha256 `7b9f92b4db38de0e45b78f504e284141a967f8d452ca9bd1465f15a79e4b0245`) verified 7/7 OK. All 7 files passed `node tools/checks/box-paths.ts` (`box-paths PASS`) and raw grep (0 hits):

- `phase-1c4-slice-plan.md` — 95 lines, sha256 `55e642d157590d146fd702857539ff26f91aae72db291157b0593e86cfbba57d`
- `phase-1c4-checklist.md` — 64 lines, sha256 `2e6f6179bde8b27f35d169aa603949499f3fe93b564be9638d3050c3c950649e`
- `accessibility-novelist-suite-ux.md` — 211 lines, sha256 `3df9055c5f89b3869f0988b8204504e4efdcbf4df69bee98503861320f827d43` (byte-identical to original)
- `bake-sketchbook-1c4-ux-v2.md` — 297 lines, sha256 `d8de2a044712f18712de536b93338d584e205df3aeecd4faf408ede9fcd3c9a7` (byte-identical to original)
- `bake-sketchbook-colour-format-rulings.md` — 121 lines, sha256 `2b7346806835bf8773762bc032beabf9842d4d8e4958ac7d86c412e4dafb012f` (byte-identical to original)
- `grok-build-sketchbook.md` — 58 lines, sha256 `6bd0cf5662f887175b10b143fc2f060fabd8740e2bbeca4c5cfad3500feea37f` (byte-identical to original)
- `offline-art-vfx-3wave-ux.md` — 43 lines, sha256 `7ff13c2eafd13d2a7d1224e8b53b425c793017c885460f08f06cde51434fa70b` (byte-identical to original)

## 2. Rulings on the Four Points

### Point 1 — EA rulings A4-1-R1 & A4-1-R2 (wording precedence; linear Viénot 1999 & CIEDE2000) — **Accept**
- **A4-1-R1 (EA ruling):** On-screen wording follows `docs/maker/master-plan-2026-12-23.md` line 71; this slice has no screen. Accepted.
- **A4-1-R2 (EA ruling):** `src/art/cvd.ts:39-44` and `src/art/cvd.ts:62-70` implement the exact published Viénot, Brettel & Mollon (1999) linear RGB→LMS, dichromat projection, and LMS→RGB matrices. Independent check of `INV * LMS` against identity gave max error `4.056e-9`, and all 256 neutral greys `[0,0,0]`–`[255,255,255]` across all 3 modes had max channel drift `0`.
- `deltaE00` (`src/art/cvd.ts:98-132`) passes all 34 Sharma, Wu, Dalal (2005) supplementary pairs to 4 decimals (including hue-wrap pair 17 `27.1492` and zero-chroma pairs), is symmetric, and gives `0` on identical inputs.

### Point 2 — EA ruling A4-1-R3 (DSK §5 `colour-lint` v1 pair verdict, 1-decimal rounding, `shapeCue`) — **Accept**
- `cvdPairVerdict` (`src/art/cvd.ts:148-171`) matches DSK's `bake-sketchbook-colour-format-rulings.md` §5 pair shape: `{ deltaE00: { normal, protanopia, deuteranopia, tritanopia }, lowest: { mode, value }, limit: 20, level: "pass" | "warn", shapeCue }`.
- Values are rounded to 1 decimal (`round1` at `src/art/cvd.ts:145`) before `lowest` and `level` (`src/art/cvd.ts:169`) are decided, so displayed value and verdict always agree. Verified at the boundary: `[6,6,6]` vs `[74,74,74]` gave `raw = 19.9111`, `rounded = 19.9`, `level = "warn"`; `[10,10,10]` vs `[76,76,76]` gave `raw = 19.9508`, `rounded = 20`, `level = "pass"`.
- `shapeCue` is recorded and never changes `level`, matching DSK §5 ("the JSON `level` stays `warn` so the warning is never silent").

### Point 3 — Nine-slice plan vs `~4–5` estimate — **Accept**
- **Origin of `~4–5`:** `docs/maker/master-plan-2026-12-23.md` line 218, compiled by Chief Of Staff from studio-bot estimates (Engine Architect slice-size pass). It is a studio estimate, not a CEO-locked slice cap.
- **Scope check:** All four added slices are agreed scope rather than scope creep: `SB-1b2` (Palette tab from UX v2, split from `SB-1b` to stay within the 350-line budget), `SB-1c` (first UI caller for Phase 1c.3 `lintRecipe` and `RECIPE_MACROS`), `A4-2` (DSK §2/§5 semantic-colour resolution and `colour-lint` v1 report kept out of pure `src/art/`), and `A5-3` (wiring play-stage unit tokens to `team_colours` so an `A5-2` Auto-Fix actually shows in Test).

### Point 4 — Cited specs on `main` or in `phase-1c4-docs` — **Accept (6/6 verified)**
- Already on `main` (`70c93e2e`): `docs/maker/master-plan-2026-12-23.md`, `docs/maker/art-recipe-v2-bake-sketchbook-arch.md`.
- In `phase-1c4-docs/` (landing in the docs commit): `bake-sketchbook-colour-format-rulings.md`, `phase-1c4-slice-plan.md`, `bake-sketchbook-1c4-ux-v2.md`, `accessibility-novelist-suite-ux.md`.

## 3. Probes, Runtime / Phone Rows & Build Law

- **Measured values (with exact inputs):**
  - Ally Green `#3EAA4E` (`[62,170,78]`) vs Enemy Red `#CC343A` (`[204,52,58]`): `normal: 70.6`, `protanopia: 30.6`, `deuteranopia: 9.4`, `tritanopia: 68.3`, `lowest: { mode: "deuteranopia", value: 9.4 }`, `level: "warn"`.
  - Safe swatches: Cyan-Blue `#1f6fd6` vs Amber `#f09618` (`lowest: normal 57.8, pass`); Violet `#6a3fd1` vs Gold `#f2c230` (`lowest: tritanopia 74.5, pass`); Ink Navy `#1d2b53` vs Ivory `#f4efe2` (`lowest: normal 74.7, pass`). All entries and arrays are frozen.
  - Tie-break `[80,80,80]` vs `[120,120,120]`: all four views `14.9`, `lowest.mode: "normal"`.
  - `simulateCvdPixels` on a `256×256` deterministic gradient buffer (`deuteranopia`, average of 20 calls in Node): `7.40 ms`. Alpha preserved, input unmutated, invalid dims/lengths/modes throw `RangeError`.
- **Runtime, UI & phone rows:** `A4-1` is pure non-UI maths in `src/art/cvd.ts`, touches no UI and no runtime rendering, and no live caller is opted into `c<n>` (`src/runtime/render/fx-look.ts:79` still calls `turnTag(angle, lite)`). Neither UI visual checks nor phone rows are required for `A4-1`. Later plan slices that will need UI visual checks: `SB-1a`, `SB-1b`, `SB-1b2`, `SB-1c`, `A5-1`, `A5-2`. `A5-3` touches Test/play-stage rendering (pixel checks, and S21 Ultra Chrome / Red Magic 9 Pro Game Space WebView phone rows if frame cost changes).
- **Offline & build law:** 0 network/AI calls, 0 rAF/timers/`Math.random`/wall-clock, 0 new caches, named defaults (`COLOUR_LINT_DELTA_E_MIN = 20`, `CVD_DEFAULTS`), Laws 10/12/13 satisfied, UNIT/TILE pipes untouched. Plan and checklist match the specs and `A4-1` code with 0 drift.

## 4. Non-Blocking Notes

- `paste-chatA.txt` lists 5 of the 6 cited specs and omits `docs/maker/bake-sketchbook-1c4-ux-v2.md` (cited on `step-a4-1.md` line 17). Non-blocking since the guide cites it and the file lands in `phase-1c4-docs`.
- `src/art/cvd.ts` has a trailing blank line at EOF (line 204), causing a harmless `git apply` whitespace warning; `eslint --max-warnings 0` passed cleanly.
