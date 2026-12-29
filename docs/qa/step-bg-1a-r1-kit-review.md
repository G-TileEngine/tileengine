# Step BG-1a r1 Kit Review (v3)

**Verdict: OK TO SEND** (0 must-fix items)

Independent QA review of the `bg-1a-v3` kit for Phase 1c.3 Step `BG-1a r1` (AI Blindfold Gauntlet lint).

## 1. Kit Integrity & Gate Verification

| Artifact / Gate | Claimed | Verified | Status |
|---|---|---|---|
| `step-bg-1a.md` | 694 lines, sha256 `b58bc160…44d` | 694 lines, mode 444, sha256 `b58bc160b7229acf3bbb0c60b7bddd590ea1fb9e8df768644647036fabc4844d` | PASS |
| Mirror `step-bg-1a-v3.md` | — | 694 lines, mode 444, byte-identical to `step-bg-1a.md` | PASS |
| `paste-chatA.txt` | 10 lines, sha256 `f26ca180…8e` | 10 lines, mode 444, sha256 `f26ca18082e1a16a28dfe5a0a2837bc506d117672d6fe06b9d7a20b342d8c18e` | PASS |
| `SHA256SUMS` | — | 2 lines, mode 444, sha256 `7b08eadbd2acd624eb6ac8fded42a35f3a00d65cc233b1fd0679de4875abe1d5`, `sha256sum -c` 2/2 OK | PASS |
| Base `origin/main` | `097533ef9e826dafec30e16aed300875fea4dc58` | `097533ef9e826dafec30e16aed300875fea4dc58` (`FLOOR 1723`) | PASS |
| Applied trial tree | `a98b5af215f6fe936f800e444e2ad1649ee3f922` | `a98b5af215f6fe936f800e444e2ad1649ee3f922` (29 changed files) | PASS |
| `step-size.sh` | 350 (+345 -5) | `350 changed lines (+345 -5)` against `097533ef` (at 350 target, under 400 cap) | PASS |
| `npm ci` + both `tsc` | exit 0 | `npm ci`, `tsconfig.json`, `tools/tsconfig.json` all exit 0 | PASS |
| `npm run green` | 1729/1729, FLOOR 1729 | `1729 pass / 0 fail`, `check:floor OK (1729)`, `eslint 0`, `depcruise` 222 modules / 651 deps / 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0` | PASS |
| Targeted + `tests/art` | pass | 5 targeted files `24/24`; full `tests/art/*.test.ts` `126/126` | PASS |
| 3 sequential b2s smokes | 3 × 37 ok | Ports `9051`, `9052`, `9053` (solo on box): each `37 ok / 0 fail`, `SMOKE PASS` | PASS |
| 7 permanent pins | unchanged | 0 diff on all 7 pins; b2s `SHA256SUMS` 4/4 OK | PASS |
| v1 `moss-crate@1` goldens | unchanged | tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9` | PASS |
| 24 BG-1a fixtures | match DSK originals | 24/24 byte-identical and JSON-identical to DSK's `ai-blindfold-gauntlet-bg1a`; DSK `SHA256SUMS` 0 failures | PASS |

### Spec Files for `docs/maker/` (unchanged)

All 4 spec files in `bg-1a-specs-v5` passed both `node tools/checks/box-paths.ts` (`box-paths PASS`) and a raw grep (0 box-path hits):

- `ai-blindfold-fix-rules.md` — 149 lines, sha256 `6be15958797d97c28cef41cfe22b70ea17c7da9e701981414160900ba63cf3e8`
- `ai-blindfold-gauntlet-bg1a-amendment-v2.md` — 198 lines, sha256 `e22535e4179a7d3f8c6f5251629e15bcd4cb64b54fd3048f0d86a85e75879894`
- `ai-blindfold-gauntlet-lint-macros.md` — 341 lines, sha256 `0d27cce1bd2a9923e0052b0851fc4e2a6de9bce9599c638e6bdc65f87e70995c`
- `recipe-lint-v1-envelope-rulings.md` — 37 lines, sha256 `833655bdeca2595e37b9617719639244f020aca74aa85a82034c6bb9d332ad39`

**Precedence confirmed from the docs:** `ai-blindfold-gauntlet-bg1a-amendment-v2.md` (line 11) states it wins over the locked spec where they disagree for BG-1a and replaces the `outlineDoubles` formula in `art-recipe-v2-data-contract.md` line 505. `recipe-lint-v1-envelope-rulings.md` (line 6) states it sits beside amendment v2 (sha256 `e22535e4…`) and wins on the `recipe-lint` v1 envelope where earlier texts disagree.

## 2. Rulings on the Merits

### Point 1 — BG-1a-R1 (shared `src/art/readability.ts` 8-neighbour `speckle` and face-only `eyeContrast`) — **Accept**
- **Authorised:** `ai-blindfold-gauntlet-bg1a-amendment-v2.md` §A3 explicitly specifies a single implementation inside `src/art/readability.ts` called by the lint layer via `gateReadability1x`, superseding the first amendment's note.
- **Impact on existing callers:** The only caller outside `recipe-lint.ts` is `src/art/debug-panels.ts:175` (`rollVariants`). Diffing base `097533ef` `readability.ts` against the trial `readability.ts` across all 24 fixtures confirmed exactly 2 Roll-4 changes: `hardened/knight` and `hardened/dual-blade-rogue` no longer report `speckle` (both still report `eyeTooSmall` under role-less Roll-4). All existing `tests/art/a1-*.test.ts` tests pass.
- **Defect sensitivity:** Intended, not defect-hiding. Under 4-neighbour rules, 42 of 46 flagged pixels on the hardened starters were diagonal shading steps, sel-out edges, or silhouette corners. Under 8-neighbour rules, all three naive fixtures with real isolated dots (`boss-monster`, `hooded-mage`, `slime`) still report 2 true speckles each and still fail `speckle`. `eyeContrast` falls back to original pairs when no non-eye face/head neighbour exists, so `slime-naive` still reports contrast `0` and fails `eyeContrast`.

### Point 2 — BG-1a-R2 (BG-1a / BG-1b split) — **Accept**
- **Coherent split:** BG-1a delivers the `recipe-lint` v1 envelope, shared `readability.ts` updates, and the 11 checks exercised by the 24 gauntlet fixtures. BG-1b holds the 4 unexercised checks (`bgContrast`, `frameJitter`, `tileSeam`, `paletteLock`), `fixHint`, and macros M1–M9.
- **No phantom checks or unimplemented claims:** `RecipeLintId` and `checks` emit only the 11 implemented checks, `fixHint` is omitted (explicitly permitted by `recipe-lint-v1-envelope-rulings.md` §4), and `interFrameCentroidJitterPx` / `interFrameFootJitterPx` are `null` until BG-1b. Nothing required for BG-1a is missing.

### Point 3 — `kind` caller context and v1 recipe fallback — **Accept**
- `kind` defaults to `"character"` when omitted, matching the guide and grounded-character default. `"vfx"` relaxes `floatIslands` to 6, sets `fillMin` to `0.25`, suppresses `footGap`, and enables `vfxGroundShadow`. `mirrorWeaponTrap` runs only on `"character"` and `"creature"` (including default).
- v1 recipes (tested on `moss-crate@1.json`) are accepted, pass `"none"` roles, and run `readability1x` with the spec's v1 fallback; the report carries `formatVersion: 1` and `recipeRef: "moss-crate@1"`.
- On v2, `readability1x` runs only when at least one op has role `face`, `eyes`, `weapon`, or `held` (so props/buildings like `treasure-chest` are not judged by ramp-name fallback).
- Untyped/unknown `kind` values (probed with `"bogus"`) do not throw and are treated as grounded non-character (neither VFX nor character/creature).

## 3. Verification & Adversarial Probes

- **All 24 fixtures:** 12/12 hardened fixtures pass (`ok: true`, `score: 100`, with `boss-monster` carrying advisory `info:sdfBoundsHint` without lowering `score` or flipping `ok`). 12/12 naive fixtures fail (`ok: false`) with findings matching DSK's amendment v2 §A6 / §A6.1 table.
- **Envelope shape:** Exact keys `{ kind: "recipe-lint", formatVersion: 1, ok, recipeRef, score, metrics, checks }`, single `formatVersion: 1`, `contrastSpan` on 0..1 scale (`limit: 0.28`), `score = max(0, 100 - 25*fail - 12*warn)`, passing checks carry `pixels: []` and `opIndex: undefined`, no `fixHint`.
- **All 11 checks probed adversarially:** `edgeClip` (all 4 borders, bottom-row grounded exemption with `foot[1] >= h-1` vs `foot[1] < h-1` vs VFX, outline-on-border ignored), `floatIslands` (diagonal-only touch = 2 components, VFX 6-pass/7-warn boundary, empty sprite = 0 islands), `fillRatio` (0.92 upper bound, 0.35 grounded vs 0.25 VFX lower bound), `footGap` (`0`/`-1` pass, `+1`/`-2` warn, VFX suppressed), `vfxGroundShadow` (`"auto"` warns on VFX, `[]` passes, `"auto"` passes on character), `occludedOps` (overwritten op warns with `opIndex`, `carve` ignored), `mirrorWeaponTrap` (default/`character`/`creature` warn, `prop`/`building`/`vfx` pass), `contrastSpan` (0..1 threshold `0.28`, empty sprite `0`), `readability1x` (8-neighbour diagonal chain = 0 speckles, 2 isolated dots fail, v2 role-skip), `outlineDoubles` (second-ring outline detected, single-ring ignored), `sdfBoundsHint` (`48×48` without bounds emits `info`, `47×48` passes, `48×48` with `bounds` passes).
- **Determinism, immutability, invalid inputs, perf:** Repeated calls match deeply, input JSON is unmutated, invalid inputs (`null`, primitives, `[]`, partial objects) return `{ ok: false }` cleanly, and a `256×256` 40-op recipe with tinted outline linted in `150.66 ms` in Node.
- **Offline & build law:** 0 network/AI calls, 0 rAF/timers/`Math.random`/wall-clock, 0 new caches, named constants in `RECIPE_LINT_DEFAULTS`, Law 10 preserved (warn/info/Roll-4 gate only, no hard save errors), UNIT/TILE pipes untouched, no scope creep.
- **Docs-vs-code & paste:** `paste-chatA.txt` matches `step-bg-1a.md` on SHA, line count, branch, base, scope, specs, and gates.

## 4. Non-Blocking Notes

- `footGap` always reports `limit: 0` (`footGapMax`) even when tripped on the sunk side (`footGap < -1`, where the lower limit is `-1`). Fine as-is; could mirror `fillRatio`'s dynamic bound if desired in BG-1b.
- Unknown `kind` values passed from untyped JS callers are silently treated as grounded non-character rather than rejected. TypeScript callers are constrained by `RecipeLintKind`.
