# Step A2-1i r1 — QA Kit Review

- **Step:** Phase 1c.2 Wave 2 Step `A2-1i r1` (cleanEdge core + portraits, 9th of 10 Wave 2 slices)
- **Kit:** `a2-1i/`
- **Date:** 2026-12-29 (Europe/London)
- **Reviewer:** QA & Build Guard (independent review; no EA verify scripts run; kit not edited)
- **Verdict:** **OK TO SEND**

## 1. Kit Integrity

| Artifact | Mode | Lines | SHA-256 | Result |
| --- | --- | ---: | --- | --- |
| `a2-1i/` | `755` | — | — | OK |
| `a2-1i/step-a2-1i.md` | `444` | 459 | `66abf1d8bf67e25c3ee97708d6fe777efdf1aa92414fdcc7525fd2bc93f88bd7` | OK |
| `step-a2-1i.md` (mirror) | `444` | 459 | `66abf1d8bf67e25c3ee97708d6fe777efdf1aa92414fdcc7525fd2bc93f88bd7` | byte-identical |
| `a2-1i/paste-chatA.txt` | `444` | 10 | `076e916e12896a0ae540ab171f60887eb69ab23a426fcb257528e9248d1cb8c5` | OK |
| `a2-1i/SHA256SUMS` | `444` | 2 | `23718c27af8feafdfba637ff52ac9a8636b15f736d9081ac5ca55bd410febaf4` | `sha256sum -c` 2/2 OK |

- Raw path grep hits only the standard temp-dir environment lines.
- Paste names branch `step/a2-1i-r1-chatA`, base `27409da920f099e3472786ee24f76ec71408400c`, guide 459 lines and the matching sha256, `FLOOR 1714`, and excludes rotation, `fx-look.ts` wiring and dialogue UI (A2-1j). Paste matches the guide.
- `origin/main` `27409da920f099e3472786ee24f76ec71408400c`, `docs(qa): add step A2-1h r1 post-merge check`, `FLOOR 1708`. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.

## 2. Applied Trial Tree and Gates

- Fresh anonymous clone. Applied tree: `f7f0c7a2130e64bc85e1c9233b3d9b6e98e39a5c`. Matches the claimed trial tree.
- `step-size` against `27409da9`: `328` changed lines (`+327 -1`).
- `npm ci`: exit 0. Root and tools `tsc`: exit 0.
- `npm run green`: `1714 pass / 0 fail`, `check:floor OK (pass 1714, floor 1714)`, `eslint 0`, `depcruise` 221 modules / 646 dependencies / 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- Targeted `a2-1i-clean-edge.test.ts` + `recipe-parity.test.ts` + `fx-particles.test.ts`: `18/18`. Full `tests/art/*.test.ts`: `112/112`.
- 3 sequential b2s smokes, ports `9031`, `9032`, `9033`: each `37 ok / 0 not ok`, `SMOKE PASS`.
- 7/7 permanent pins unchanged. b2s `SHA256SUMS` 4/4 OK.
- v1 `moss-crate@1`: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.

| File | Action | Lines | Trailing NL | Blob SHA |
| --- | --- | ---: | --- | --- |
| `src/art/clean-edge.ts` | A | 159 | YES | `9e309ed1e8614c31884954c5c18d230c53e95060` |
| `src/art/index.ts` | M | 22 | YES | `c62f70e6294b1a89cf8c5f6ab3378a7da539b137` |
| `tests/art/a2-1i-clean-edge.test.ts` | A | 166 | YES | `0f51d5ecd403d10c7d0b4c297dcc70b1c04741b9` |
| `tests/FLOOR` | M | 1 | YES | `589edfdcb580828c7324c1811632b585731134e9` |

## 3. Step-size instruction

- Done means and the paste both say to measure against the kit docs commit: `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1i.md)"`.
- That guide is not on `origin/main` yet, so the lookup is empty. `scripts/step-size.sh` treats an empty base as omitted and falls back to the merge-base with `origin/main`. On this clone that fallback measured `328` against `27409da9`, the stated base.
- Once the docs-only commit that adds the guide is on `origin/main`, the lookup returns that commit. The instruction is clear and workable.

## 4. Rulings

### 4.1 Prototype port and contrast sort. Accept.

- Compared with the offline `cleanedge.py` reference prototype. Premultiplied RGBA, weights `0.30, 0.52, 0.18, 0.85`, distance scale `1.25`, similarity `0.10`, minimum contrast `0.10`, border clamp, slope classes, coverage and alpha epsilon `1e-4` match.
- Diagonal, shallow and transparent-diagonal fixtures at scales 2, 3 and 4: 0 differing bytes against the prototype.
- The prototype sorts cuts descending by contrast (`key=lambda t: -t[0]`), so a later lower-contrast cut can overwrite the higher one. The port sorts ascending, so the highest-contrast cut is blended last. Architecture section 5.5 says the highest-contrast edge wins.
- Test fixture rows `BBBBB / BBBBB / HHELB / EEEEE`, scale 4, overlap pixel: port `R 158`, prototype `R 120`. The port keeps the high-contrast grey. Scale 3 overlap: both `25`, but 9 other bytes differ, max delta 36. Scale 2: 6 bytes differ, max delta 2.
- Ties: `Array.prototype.sort` is stable, and equal contrasts keep corner enumeration order (`sx` then `sy`, each `-1` then `1`). Deterministic. Repeated calls matched.

### 4.2 Portrait default nearest, and 96. Accept.

- Recorded CEO source: `docs/maker/master-plan-2026-12-23.md` line 65: "Dedicated 32×32 dialogue busts default to Nearest-Neighbor (CEO `t3222u`); cleanEdge stays for rotation and as an optional toggle." Line 109 repeats it. Architecture section 5.5 cites the same CEO `t3222u` ruling and sets `PORTRAIT_DEFAULT_MODE = "nearest"`.
- Code default is `mode ?? PORTRAIT_DEFAULT_MODE`, and `"nearest"`. Opt-in `"cleanEdge"` calls `cleanEdgeUpscale`. On a 32x32 bust, default and explicit nearest match plain nearest-neighbour at 2x, 3x and 4x.
- `PORTRAIT_MAX_SIDE = 96` limits the source, not the output. Spec: "Source portraits are capped at `PORTRAIT_MAX_SIDE = 96` px so 4× output ≤ 384×384 (≤ 576 KiB)." A 96x96 source at 4x returned 384x384, 589824 bytes, 576 KiB. Source side 97 throws `RangeError`.

### 4.3 Scales 2 to 4. Accept.

- Architecture API: `scale` integer `2`, `3` or `4`. Both calls reject `0`, `1`, `5`, `2.5`, `NaN`, `-2` and `Infinity` with `RangeError`. Non-integer scales are refused, not rounded.

### 4.4 Memory. Accept.

- `cleanEdgeUpscale` allocates one output `Uint8ClampedArray(w * scale * h * scale * 4)` and one `Float32Array(w * h * 4)` scratch. The scratch is local to the call and is not retained.
- Scratch bytes = `w * h * 16`. At 256x256: `256 * 256 * 16 = 1,048,576` bytes = 1 MiB.
- Output at 256 input, scale 4: `1024 x 1024 x 4 = 4,194,304` bytes = 4 MiB. Bounded by `RECIPE_MAX_DIM` and `CLEAN_EDGE_MAX_SCALE`. Spec line 400 says cleanEdge output is at most 4x the input side, and portraits are at most 96 px source. Both hold.
- Nearest portrait allocates only the output.
- Per source pixel, `findCuts` allocates a small cuts array, at most 4 entries. That is per-call churn, not a cache. 256x256 at scale 4 took about `55.6 ms` in this Node run. Not a retained cache.

### 4.5 RangeError. Accept.

- Bad input throws `RangeError`, including null, array source, zero dimension, wrong length, non-typed-array rgba, bad scale, oversize, and unknown portrait mode. `bakeNormalMap` also throws `RangeError` on a bad size.

### 4.6 fx-look and look tags. Accept.

- `src/runtime/render/fx-look.ts` is not in the diff.
- The new test pins `turnTag(22.5, false) = "r1"`, `turnTag(30, true) = "n2"`, and `lookBox(8, 4, "r4")`.
- Acceptance line 396 asks that existing `r`/`n` look tags stay byte-identical. The `c<n>` tag and `fx-look.ts` wiring are A2-1j. The targeted run including `fx-particles.test.ts` passed `18/18`. This slice does not need more look-tag work.

### 4.7 Out of scope. Accept.

- No `cleanEdgeRotate`, no `fx-look.ts` edit, no dialogue UI. Changed files are the new module, one export line, the new test and `FLOOR`.

## 5. Live Probes

- Fully transparent input stays all zero. Transparent red hidden RGB gives the same output as transparent black.
- Opaque red against transparent, scale 4: partial-alpha pixels stay `255,0,0` with alpha `128`, `242` or `13`. Darkened red count `0`. No dark fringe.
- Semi-transparent vertical split and opaque vertical split match nearest-neighbour, including the image borders.
- 1x1 source at 4x stays the source pixel.
- Deterministic. Input buffer unchanged.
- `Uint8Array` input is accepted and the output is `Uint8ClampedArray`.

## 6. Build Law

- Added source lines have no animation-frame loop, timer, `Math.random`, clock, `Map` or cache.
- No canvas draw, so UNIT/TILE pipes are not involved.
- Constants are named. Dimensions are bounded by `RECIPE_MAX_DIM` 256 and `PORTRAIT_MAX_SIDE` 96.

## 7. Must-Fix

None.

## 8. Non-Blocking Notes

- The docs-commit lookup is empty until that guide lands on `origin/main`. The empty argument falls back to `origin/main`, which is the stated base today.
- Per-pixel cuts arrays are short-lived allocations. They are not retained.

## 9. Done Means

Size `328`, both `tsc` exit 0, `npm run green` `1714/1714` with `FLOOR 1714`, targeted tests pass, b2s `37 ok` `SMOKE PASS` three times, v1 goldens unchanged, 7/7 pins unchanged.
