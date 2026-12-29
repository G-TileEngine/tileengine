# Step A2-1j r1 — QA Kit Review

- **Step:** Phase 1c.2 Wave 2 Step `A2-1j r1` (cleanEdge rotation + fx-look, 10th of 10 Wave 2 slices)
- **Kit:** v2 only, `a2-1j-v2/`
- **Date:** 2026-12-29 (Europe/London)
- **Reviewer:** QA & Build Guard (independent review; no EA verify scripts run; kit and checklist not edited)
- **Verdict:** **OK TO SEND**

## 1. Kit Integrity

| Artifact | Mode | Lines | SHA-256 | Result |
| --- | --- | ---: | --- | --- |
| `a2-1j-v2/` | `755` | — | — | OK |
| `a2-1j-v2/step-a2-1j.md` | `444` | 592 | `23decc6a7b1d1a0af6e48def3861f75fbee41c3dbde451dc570f7b3f3302281a` | OK |
| `step-a2-1j-v2.md` (mirror) | `444` | 592 | `23decc6a7b1d1a0af6e48def3861f75fbee41c3dbde451dc570f7b3f3302281a` | byte-identical |
| `a2-1j-v2/paste-chatA.txt` | `444` | 10 | `bb6514f25c40229939423ced4e1a0133faabd5de0ce48ceca2760bd1a138fbcc` | OK |
| `a2-1j-v2/SHA256SUMS` | `444` | 2 | `2afc815cffc240178b9de87902764e30272834cff922e276b28574cfdc28e2b0` | `sha256sum -c` 2/2 OK |
| `wave2-closeout-checklist-v2.md` | `444` | 155 | `e388bbd0bca5bc6305e32d60623b1e85fa92eec036ee29711745db6d5e534a00` | OK |

- Raw path grep on the kit hits only the standard temp-dir environment lines.
- Paste names branch `step/a2-1j-r1-chatA`, base `34ef47dbbe755dde94ea0370ec8e87aeee3f52e4`, guide 592 lines and the matching sha256, `FLOOR 1723`, the exact scope and test allowlists, and excludes dialogue UI and other runtime files. Paste matches the guide.
- `origin/main` `34ef47dbbe755dde94ea0370ec8e87aeee3f52e4`, `docs(qa): add step A2-1i r1 post-merge check`, `FLOOR 1714`. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- No copy of `art-recipe-v2-bake-sketchbook-arch.md` exists inside the repo; only CN-037 and CN-038 are in `handoff/change-notices/`.

## 2. Applied Trial Tree and Gates

- Fresh anonymous clone. Applied tree: `37958e326a7918dd348deba36af9e4c1287bfb11`. Matches the claimed trial tree.
- `step-size` against `34ef47db`: `346` changed lines (`+331 -15`).
- `npm ci`: exit 0. Root and tools `tsc`: exit 0.
- `npm run green`: `1723 pass / 0 fail`, `check:floor OK (pass 1723, floor 1723)`, `eslint 0`, `depcruise` 221 modules / 645 dependencies / 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- Targeted 6 test files: `37/37`. Full `tests/art/*.test.ts`: `120/120`.
- Sequential b2s smokes: 3 clean runs on ports `9042`, `9043`, `9044` each passed `37 ok / 0 fail`, `SMOKE PASS`. One earlier run on port `9041` while heavy probes ran concurrently on the same box hit `FAIL 11` at 360 (`2D canvas resizes 4`, `36 ok`).
- 7/7 permanent pins unchanged. b2s `SHA256SUMS` 4/4 OK.
- v1 `moss-crate@1`: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.

| File | Action | Lines | Trailing NL | Blob SHA |
| --- | --- | ---: | --- | --- |
| `src/art/clean-edge.ts` | M | 242 | YES | `453aa366f817505a388ca7ab917f2a46261f9976` |
| `src/art/index.ts` | M | 22 | YES | `6ade1d141190407dd3f6d12aff81e5f5cd29eb94` |
| `src/runtime/render/fx-look.ts` | M | 89 | YES | `ab8fcf1bc3fe5e6a3295306126f665bda2e1e5fa` |
| `tests/art/a2-1j-clean-edge-rotate.test.ts` | A | 212 | YES | `d2cc1eb72f7d74039596362ff56156548bfc25df` |
| `tests/runtime/render/render-core.test.ts` | M | 136 | YES | `944f0b057016f57ef8efe25409b71572133c64a4` |
| `tests/tools/pause3-release-export.test.ts` | M | 80 | YES | `b65df01c5db0d72c8cf05ba357878ca7060cbe87` |
| `tests/FLOOR` | M | 1 | YES | `9b5f360cc21234a16cd22d2897ac17bb6696420f` |

## 3. Rulings

None of these is a CEO ruling.

### 3.1 EA ruling A2-1j-R1 (import-free `clean-edge.ts` and test allowlists). Accept.

- **Narrowness:** `render-core.test.ts` allows `../../art/clean-edge.ts` only when the file is `fx-look.ts`; all other `src/runtime/render/` files keep the original regex. A new test asserts `src/art/clean-edge.ts` has zero imports and passes the same banned-identifier check. `pause3-release-export.test.ts` exempts only `src/art/clean-edge.js` from `interpreter()`; all other `src/art/*.js`, `recipe-objects.js`, and `placed-frozen.js` stay forbidden.
- **Original reasons:** `render-core.test.ts` keeps the render core pure (no DOM, timers, frame loop, or outside dependencies); an import-free `clean-edge.ts` checked by the same banned list keeps that purity. `pause3-release-export.test.ts` keeps the recipe interpreter out of exported games; `clean-edge.ts` is a pure RGBA pixel kernel with no recipe, palette, or I/O.
- **Constants and A2-1i parity:** local `CLEAN_EDGE_MAX_DIM = 256` duplicates `RECIPE_MAX_DIM`, guarded by an explicit equality assertion in `a2-1j-clean-edge-rotate.test.ts`. Live comparison against base `34ef47db`: 0 mismatches across 15 hashes (`cleanEdgeUpscale`, `portraitPixels` nearest and cleanEdge at 2x/3x/4x, and 6 `r`/`n` look tags).
- **Exported game check:** `playBuild` with release mode emitted `["src/art/clean-edge.js"]` as the only `src/art/` file. Dynamically importing the built `src/runtime/render/fx-look.js` from that tree produced `c2` pixels byte-identical to source `fx-look.ts` and `cleanEdgeRotate`.
- **Layer rules:** `.dependency-cruiser.cjs` rule `only-runtime-editor-import-art` allows runtime to import `src/art`; `check-law.sh` has no rule against it; architecture lines 87, 91 and 305 explicitly permit `fx-look.ts` to call `cleanEdge`.

### 3.2 `keepUpscaled` cap `CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE = 1024`. Accept.

- Spec line 400 caps `cleanEdge` output at `<= 4x` input side. With `keepUpscaled: true`, `side = ceil(hypot(w, h))` makes `side * scale` exceed `4x` the input side (about `5.7x` for large squares at 4x, up to `8x` for 1x1 at 4x = 256 bytes). That exception is recorded in Decisions.
- Without the cap, 256x256 at 4x would allocate `1452 x 1452 x 4 = 8,433,216` bytes (~8.04 MiB). With the cap, max `keepUpscaled` output is `1024 x 1024 x 4 = 4,194,304` bytes (4 MiB). `181x181` at 4x succeeds (`1024x1024`); `182x182` at 4x and `256x256` at 3x throw `RangeError` before allocating.
- Peak memory per call: default `256x256` at 4x peaks at 5 MiB inside `cleanEdgeUpscale` (1 MiB `Float32Array` premul + 4 MiB upscaled RGBA) and holds ~4.50 MiB live during rotation (4 MiB upscaled + 527,076 B output). Max `keepUpscaled` `181x181` at 4x holds ~6.00 MiB live during rotation (~2.00 MiB upscaled + 4 MiB output). `fx-look.ts` never uses `keepUpscaled`. Memory is bounded.

### 3.3 `c<n>` opt-in and fallback to `scale3x`. Accept.

- Existing `r`/`n` tags and pixels are byte-identical to base `34ef47db` (0 of 6 look hashes differed).
- `lite` and `clean` together: `turnTag(45, true, true)` returns `"n2"`, so `lite` takes precedence over `clean`.
- `lookBox(8, 4, "c4")` equals `r4` (`{ w: 9, h: 9, ox: 0.5, oy: 2.5 }`); `c4|ol#fff` equals `r4|ol#fff`.
- Refused inputs in `fx-look.ts` (`cleanEdgeCanRotate` false) fall back to `scale3x` rather than throwing in the render path, while direct `cleanEdgeRotate` still throws `RangeError`. Spec line 305 does not require throwing in `fx-look.ts`.

## 4. Runtime and Build Law

- **Caching:** `canvas2d.ts` caches `opts.pixels(id)` (which calls `lookPixels`) in the existing `gen` LRU cache on miss, bounded by `LOOK.cacheBytes` (16 MiB) with 120-frame idle eviction. `cleanEdgeRotate` does not run per frame on hits, and no new cache is added (Law 13).
- **Timings (Node):** 16x16 3x `0.23 ms`; 32x32 3x `0.76 ms`; 64x64 3x `2.41 ms`; 256x256 3x `38.93 ms`; 256x256 4x `55.54 ms`; 181x181 4x `keepUpscaled` `40.85 ms`.
- **Phone rows:** the kit declares no phone rows (parks section 8.2 Android WebView timing). Because no existing caller emits `c<n>` yet (`pieceLook` still calls `turnTag(angle, lite)`), the default render path cost is unchanged and phone rows are not needed for this slice. Switching a live caller to `c<n>` later will need S21 Ultra Chrome and Red Magic 9 Pro Game Space WebView rows.
- **Build law:** no rAF, timers, `Math.random`, clock, or new caches in the added source lines. UNIT/TILE pipes are untouched. Constants are named.

## 5. Wave 2 Closeout Checklist Audit

- Checked `wave2-closeout-checklist-v2.md` against `src/art/`, `src/art/index.ts`, and `tests/art/a2-1a` through `a2-1j`.
- Every item marked `Shipped` matches landed code and exports from DSK-v2 and A2-1a through A2-1i. Every item marked `This slice` matches A2-1j. No unshipped spec item is claimed done.
- Open/parked items (`firstMat` `$slot`, copying A2-1h-R2 into spec line 395, dialogue box UI, `c<n>` runtime caller, Sketchbook UI, Wave 3 lighting, Android WebView timing, north/west base templates) are accurately marked `Parked`.
- The compact closeout table in `step-a2-1j.md` matches `wave2-closeout-checklist-v2.md` with no substantive drift.

## 6. Adversarial Probes

- Angles: `0 == 360 == 720 == -360`, `90 == -270`, `270 == -90`, `45 == -315`. Centred output side is `ceil(hypot(w, h))`. Input buffer unchanged.
- Bounds: full 8x6 rotated 45 degrees stays inside 10x10 with 50 opaque pixels (4 on border, no crash or clip error).
- Alpha crispness: opaque red diagonal on transparent rotated across 7 angles, both default and `keepUpscaled`, gave `0` pixels outside the upscaled palette and `0` darkened red pixels (no dark fringe).
- Determinism: repeated calls matched.
- Refusals: `NaN`, `Infinity`, `-Infinity` degrees, scales 1, 5, 2.5, width 257, `keepUpscaled` 182x182 at 4x and 256x256 at 3x all throw `RangeError`.

## 7. Must-Fix

None.

## 8. Non-Blocking Notes

- Fallback from `c<n>` to `scale3x` in `fx-look.ts` is silent (no notice or warning).
- When a future slice opts a live runtime caller into `c<n>`, phone rows on S21 Ultra Chrome and Red Magic 9 Pro Game Space WebView will be required.
- One b2s smoke (`9041`) hit `FAIL 11` under concurrent CPU load on this box; three clean sequential runs (`9042`, `9043`, `9044`) all passed `37 ok / 0 fail`, `SMOKE PASS`.

## 9. Done Means

Size `346`, both `tsc` exit 0, `npm run green` `1723/1723` with `FLOOR 1723`, targeted tests `37/37`, clean b2s `37 ok` `SMOKE PASS` three times, v1 goldens unchanged, 7/7 pins unchanged.
