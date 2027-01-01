# Step P-1 — Unarmed character readability gate

- **Step:** Phase 1c.5, Step P-1 (r1, ChatA only) — Non-UI. Approved by CoS (ask-ltq6sf). Dependency: A2-1n (merged).
- **Branch:** `step/p-1-r1-chatA` (never push to `main`).
- **Base:** `origin/main` `8d89ed077072625b9465a6b1d01bf1a68590c337` (or the docs-only commit that added `docs/maker/steps/step-p-1.md`; find it with `git log -1 --format=%H origin/main -- docs/maker/steps/step-p-1.md`). This base adds only documentation since `24354d43b17dc05b8d4a49811a8ae9d8aaf1d7f4` (CN-039a, project-format r51 and a QA review). SB-1c is merged via PR #251 (`a9a0ab9a`), `tests/FLOOR` 1806.
- **Expected trial tree:** `2b240f8c38a74b794ea7ef910d5ec9dd1f96c86e` (`tests/FLOOR` `1806` -> `1813`).
- **Environment:** `export TMPDIR=/tmp`
- **Step size:** 260 counted changed lines (+258 −2), within the <= 350 target and <= 400 hard cap. The pinned test fixture adds 340 lines, which QA G7 excludes.

## Specification

`docs/maker/phase-1c4-slice-plan.md` line 58, the P-1 row, word for word:

> | P-1 | P-1 | Non-UI. Unarmed character gate in `src/art/readability.ts` (EA ruling PPL-R2): `weaponMerged`'s dark-pixel fallback is skipped only when a recipe declares roles and none is `"weapon"`. Today an unarmed painted body can fail the 1× readability gate because dark body pixels are treated as a weapon. Fixture: the People study's unarmed painted B1 body `body-base-b1@1`, used only as a test fixture; the kit pins its sha. Tests also use a copy with one op marked `role: "weapon"` and a copy with no roles. Done means: the unarmed B1 body, which declares roles, none of them `"weapon"`, no longer gets `weaponMerged` from the dark-pixel fallback, lints 100 as a character and passes the 1× readability gate (`gateReadability1x`), up from 75/100 in the study; the copy with a `"weapon"` role still gets the weapon checks; the role-less legacy copy keeps the dark-pixel fallback and gives the same report as before; the A2-1n parity tests in `tests/art/a2-1n-roll4-gate.test.ts` continue to pin the existing reports. Done means, Law 10: a test reads, bakes and saves an old recipe and a recipe using declared roles; the reader never rewrites stored data, and unknown or invalid stored values are preserved as stored. Done means, with the new keys or ops absent: all v1 goldens, the existing FO-1 golden set, all 24 BG-1a bakes and the demo-map bakes stay byte-identical. Every existing recipe's baked bytes, lint and Roll 4 output stay byte-identical (a comparison test runs a bake, lint and Roll 4 over `data/recipes/`, `data/templates/demo.tileproj/recipes/` and the BG-1a fixtures before and after). Gate: the full A2-1k gate (demo-map bakes byte-identical, b2s smoke gives 37 ok with check 11 at 0 resizes, and the frame path is unchanged); if any of those proofs fails, or the slice changes drawn play-stage pixels or the play-stage frame path, LOCKED gated phone rows (`docs/maker/master-plan-2026-12-23.md` lines 33–38; portrait only; S21 Ultra Chrome and Red Magic 9 Pro Game Space stock-Browser WebView, p95 ≤ 8.3 ms, dropped ≤ 1%, probe p50 ≤ 2.0 ms, setup frames excluding context init and the first graded frame ≤ 8.0 ms, at most 1 rerun; Red Magic 9 Pro Chrome report-only) are required. Visual check of the unarmed B1 body and its armed copy at 390×844 and 360×800 against the corresponding character or base in the People study's 4× and 1× phone sheets. Evidence for every visual check in this entry: decoded-pixel comparison of the unarmed B1 body before and after, showing unchanged pixels, beside the armed copy and the role-less legacy copy; DOM bounding boxes for the unarmed B1 body in the Sketchbook preview, its baked thumbnail and its Art Health result; and screenshots at 390×844 and 360×800. Size S, about 60–150 counted lines, including tests; target ≤350, hard cap 400. If over 350 counted lines, split into Part 1 and Part 2 of P-1: Part 1 covers the lint change, and Part 2 covers Roll 4 parity with the lint change; Part 1 keeps the tests that prove every Done means it covers. | A2-1n |

## Implementation and rulings

- **PPL-R2** (EA ruling, accepted by CoS; plan note 38, line 320): a narrow exemption: `weaponMerged`'s dark-pixel fallback is skipped only when a recipe declares roles and none is `"weapon"`. Role-less legacy recipes keep the fallback.
- Change only `findRegions()` in `src/art/readability.ts`. A role is declared when it is neither the empty string `""` nor `"none"`. `recipeReadGate()` in `src/art/recipe-lint.ts` passes `"none"` for every op without a role and for every v1 op, so these placeholders keep the old fallback. An absent or empty roles list also keeps it.
- If at least one role is declared and none is exactly `"weapon"`, leave the fallback weapon mask empty. The existing check then reports the weapon as unchecked. If any role is `"weapon"` or `"held"`, the existing role-based weapon mask is used as before. Face, eye and other checks are unchanged.
- Lint, Roll 4 and the debug panels already share `recipeReadGate()`, so Roll 4 and Art Health get the same result without editing those callers. `recipeReadGate()` still decides when the gate runs: v1 always runs; v2 runs only when an op has role `face`, `eyes`, `weapon` or `held`.
- No cache, timer, clock, schema field or stored value is added.
- The CTR annex `docs/maker/phase-1c4-ctr-annex.md` has no P-1 ruling. `docs/maker/phase-1c4-checklist.md` line 35 repeats the P-1 row; its People rulings entry points to PPL-R2.

## Fixture

- Source: the People study's unarmed painted B1 body `share/people-study/recipes/body-base-b1@1.json`, 9289 bytes, SHA-256 `506a3181a45e3cbd355e7c5c2abc1c28241aa2043caae63facd379d55cddcbb9`.
- Commit it byte-for-byte as `tests/fixtures/p-1/body-base-b1@1.json`, preserving its original ending without a final newline. It is test-only; do not add it to `data/` or a project template.
- The weapon-role copy is derived in memory: only `ops[6]` (`b1_boots_legs`) changes to `role: "weapon"`. An additional negative check marks only `ops[7]` (`b1_eyes`) as `"weapon"` and expects `weaponTooSmall`, showing that a failing weapon check still fails in lint and Roll 4.
- The role-less legacy copy is derived in memory by deleting `role` from every op.

| B1 version | Before (`24354d43`) | After |
| --- | --- | --- |
| Unarmed, declared roles | Character lint 75; `gateReadability1x` fails `weaponMerged` (16 fallback pixels); 0 of 4 Roll 4 keepers | Character lint 100; `gateReadability1x` passes; weapon unchecked; 4 of 4 Roll 4 keepers |
| `ops[6]` marked `"weapon"` | Character lint 100; weapon checked, 36 pixels, passes | Same full report |
| No roles | Direct gate fails `eyeTooSmall`, `weaponMerged` (16 fallback pixels). Lint does not run the 1× gate for a role-less v2 recipe, so lint is 100 | Same full gate and lint reports |

All three versions bake the same 24×28 pixels, SHA-256 `8b6e78ca67fd6b1c37c40b6a9ffc204590e351387872a9f0a514d906aaaecace`, identical to the study's `share/people-study/raw/body-base-b1-base.png`.

## Done means

1. The unarmed B1 body declares roles, none of them `"weapon"`. It no longer gets `weaponMerged` from the dark-pixel fallback, lints 100 as a character and passes `gateReadability1x`, up from 75/100.
2. The copy with a `"weapon"` role still gets the weapon checks, with the same report as before.
3. The role-less legacy copy keeps the dark-pixel fallback and gives the same report as before.
4. The A2-1n parity tests in `tests/art/a2-1n-roll4-gate.test.ts` are unchanged and continue to pin the existing reports.
5. Law 10: a test reads, bakes and saves the old v1 recipe `data/recipes/moss-crate@1.json` and the role-declaring B1 recipe. The reader never rewrites stored data. Copies with an unknown field or an invalid role are rejected without rewriting them, and their stored values remain as stored.
6. All v1 goldens, the existing FO-1 golden set (v1 `moss-crate`, CRATE_32, CRATE_48, A2-1c lifted v2, `stone-lantern@1`, `tests/art/a2-1g-seamless-tiles.test.ts`, `tests/fixtures/recipe-parity/cases.json`), all 24 BG-1a bakes and the demo-map bakes stay byte-identical.
7. Every existing recipe's baked bytes, lint and Roll 4 output stay byte-identical. The comparison test covers all 31 recipes in `data/recipes/`, `data/templates/demo.tileproj/recipes/` and `tests/fixtures/bg-1a/`, pinning default lint and character lint as well. Every other check and golden is unchanged.
8. The A2-1k gate passes: demo-map bakes byte-identical, b2s smoke 37 ok with check 11 at 0 resizes, and the frame path unchanged. If any of those proofs fails, or the slice changes drawn play-stage pixels or the play-stage frame path, the LOCKED gated phone rows in `docs/maker/master-plan-2026-12-23.md` lines 33–38 are required: portrait only; S21 Ultra Chrome and Red Magic 9 Pro Game Space stock-Browser WebView; p95 ≤ 8.3 ms, dropped ≤ 1%, probe p50 ≤ 2.0 ms, setup frames excluding context init and the first graded frame ≤ 8.0 ms, at most 1 rerun; Red Magic 9 Pro Chrome report-only.
9. Visual evidence at 390×844 and 360×800: compare the unarmed B1 body and its armed copy with the corresponding base in the People study's 4× and 1× phone sheets; show a decoded-pixel comparison of the unarmed B1 before and after beside the armed copy and the role-less legacy copy; record DOM bounding boxes for the unarmed B1 in the Sketchbook preview, its baked thumbnail and its Art Health result; include screenshots at both sizes.
10. All gates below pass with `tests/FLOOR` 1813.

## Out of scope

- Shipping the B1 body or any other starter recipe, adding painted bases (P-4), or changing recipes, data, goldens or existing fixtures.
- Changing bake, outline or sel-out behaviour (later A2-1m1), changing which recipes run the gate in `recipeReadGate()`, or changing any other readability or lint check.
- Schema fields, a schema bump, edits to `src/core/`, `src/sim/`, `src/runtime/`, `tools/` or `docs/`, and edits to the 7 permanent pins.

## Files

| File | Action | Base blob SHA (8d89ed07) | Trial blob SHA | Cap |
| --- | --- | --- | --- | --- |
| `src/art/readability.ts` | edit (+4 −1) | `3e352fd27fdfc53dfc30c563406d1588dcde782c` | `1998b36ba67d84c33ca585f2e1bf7e8bba503712` | 221 |
| `tests/FLOOR` | edit (1806 -> 1813) | `8522d8c37137a8d33d4a51ed3bd5e8bc3436dc46` | `b4a9699cfcab1ee4145ff528b45b79a9cb626b76` | 5 |
| `tests/art/p-1-unarmed-readability.test.ts` | new (+253 −0) | — | `6964cf0f7cbe2863d0ef044be6133da71c30ada9` | 257 |
| `tests/fixtures/p-1/body-base-b1@1.json` | new (+340 −0) | — | `a44949f750402e8a71f0baee7f87dc77b1a64048` | 344 |

Each file's cap is its trial line count plus 4, listed in the last column.

## Later rebase with A2-1m1

- P-1 touches one `src/art` file: `src/art/readability.ts` (+4 −1). In the trial file, lines 19–20 add `WEAPON_ROLE` and `UNDECLARED_ROLES`; line 82 computes `unarmed` in `findRegions()`; line 97 uses `!unarmed` only in the fallback branch of `r.weapon[i]`.
- CN-039a on this base specifies recipe-level `finish.outline "none"` for A2-1m, or A2-1m1 if split. It names bake and finish files including `src/art/recipe-finish.ts`; P-1 changes none of them.
- A2-1m1 (bake outline/sel-out opt-outs and `finish.outline` `"none"`) comes later. Before rebasing either step, compare its changed `src/art` files with `src/art/readability.ts`. If they overlap, keep both changes. Even without a textual overlap, rerun `tests/art/p-1-unarmed-readability.test.ts` and `tests/art/a2-1n-roll4-gate.test.ts`, because readability uses outline attribution to find regions.
- P-1 does not change bake, finish, outline or sel-out files.

## Architectural and style rules

- Rule 8: one statement per line; no comma-expression statements, chained ternaries, ternaries or `&&` used as statements, or multiple declarations on a new or edited line.
- Name every default (Law 12, tests included). Preserve stored data (Law 10). Bounded memory (Law 13). The single clock is untouched.
- Nothing game-specific in `src/core` or `src/sim`. Keep `src/art` mode-blind: no DOM, I/O or timers there.
- No schema fields. No trailing blank line at EOF.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe`, `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`, `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`, `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`, `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`, `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`.

## Decisions

- **Size:** Raw diff is 600 changed lines (+598 −2), because `scripts/step-size.sh` counts the 340-line verbatim fixture (the last line has no final newline). `docs/qa/handback-checklist.md` G7 excludes test fixtures. Excluding only `tests/fixtures/p-1/body-base-b1@1.json` leaves 260 counted lines: 5 in `src/art/readability.ts`, 253 in the new tests and 2 in `tests/FLOOR`. Preserve the fixture byte-for-byte. The presend checker counts every diff line, so its check for this kit uses `--cap 600`; the counted limit remains 400.
- The implementation is one step because it is within the 350-line target; the shared `gateReadability1x` change also gives Roll 4 parity.

## Trial gate results

The gates ran on `24354d43b17dc05b8d4a49811a8ae9d8aaf1d7f4`. Current base `8d89ed077072625b9465a6b1d01bf1a68590c337` differs from it only in three documentation files: `docs/maker/data/project-format.md`, `docs/qa/step-cn-039a-review.md` and `handoff/change-notices/CN-039a-art-recipe-outline-none.md`. The product diff regenerated on `8d89ed07` is byte-identical, so these results carry over.

- `npm run green`: exit 0; 1813 pass / 0 fail; floor 1813; type checks, lint, dependency, state and law checks pass; check:diff findings 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0; 433 modules, 0 violations.
- b2s: exit 0; 37 ok, SMOKE PASS; check 11 at 0 resizes at both 390 and 360.
- f4b1: exit 0; 14 ok, SMOKE PASS.
- Focused tests: 48 pass / 0 fail. On the old base code, two of the seven new P-1 tests fail as expected because they assert the new exemption.
- A2-1k gate: pass. `objectsWithRecipes` on `data/templates/demo.tileproj` gives 4 objects and 1 recipe asset, moss-crate@1 19×27, with the same full map output before and after (SHA-256 `c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`). The only product change is `src/art/readability.ts`; no play-stage frame or render module changes, and baked pixels are unchanged. No phone rows are required.
- 7/7 permanent pins unchanged.

## Visual evidence (trial build)

The People study's 4× and 1× phone sheets show four starter characters, including Arbiter V2-B as a B1 character; they do not show the unarmed B1 itself. The unarmed B1 was compared pixel-for-pixel with the study's raw B1 image, and visually with Arbiter V2-B on both sheets. The unarmed body and both copies have the same head, torso, limbs and boots as the study image; the weapon-role copy changes only a role label, so no weapon is drawn.

Pixel comparison: `pixel-comparison.png` and `pixel-comparison.json`. Decoded unarmed B1 before and after: 0 of 672 pixels differ. The armed copy, the role-less copy and the study's raw B1 also differ by 0 pixels. Study sheet SHA-256: `share/people-study/people-4x.png` c9a28f34bf5374477ece8d39edf0c9da2075f06ff006f22cc8bcec291308c2d9; `share/people-study/people-1x-phone.png` 0578c8e4e379f0f6535739b8b7292511f269b23433b19feeae6f7ecf1c87baa0.

Maker check: headless Chrome at DPR 2. Only the local browser session supplied the test fixture and its two copies through the starter template; no template file changed. The two browser copies were given distinct ids and names so all three appear together in the picker. Each element was scrolled into view before measuring. Bounding boxes are CSS pixels; all measured elements are inside the viewport, and there were no page errors.

| Viewport | B1 version | Element | x | y | width | height | Art Health |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| 390x844 | Unarmed | Sketchbook preview `canvas[data-sb-canvas='1']` | 147 | 366.5 | 96 | 112 |  |
| 390x844 | Unarmed | Baked thumbnail `canvas[data-sb-thumb]` | 27 | 486 | 48 | 48 |  |
| 390x844 | Unarmed | Art Health `.sb-health-card` | 12 | 475 | 366 | 106 | 100, 1× OK, 15 checks pass |
| 390x844 | Weapon role | Sketchbook preview `canvas[data-sb-canvas='1']` | 147 | 366.5 | 96 | 112 |  |
| 390x844 | Weapon role | Baked thumbnail `canvas[data-sb-thumb]` | 27 | 565 | 48 | 48 |  |
| 390x844 | Weapon role | Art Health `.sb-health-card` | 12 | 475 | 366 | 106 | 100, 1× OK, 15 checks pass |
| 390x844 | No roles | Sketchbook preview `canvas[data-sb-canvas='1']` | 147 | 366.5 | 96 | 112 |  |
| 390x844 | No roles | Baked thumbnail `canvas[data-sb-thumb]` | 27 | 399 | 48 | 48 |  |
| 390x844 | No roles | Art Health `.sb-health-card` | 12 | 475 | 366 | 106 | 100, 1× OK, 15 checks pass |
| 360x800 | Unarmed | Sketchbook preview `canvas[data-sb-canvas='1']` | 132 | 344.5 | 96 | 112 |  |
| 360x800 | Unarmed | Baked thumbnail `canvas[data-sb-thumb]` | 27 | 476 | 48 | 48 |  |
| 360x800 | Unarmed | Art Health `.sb-health-card` | 12 | 475 | 336 | 106 | 100, 1× OK, 15 checks pass |
| 360x800 | Weapon role | Sketchbook preview `canvas[data-sb-canvas='1']` | 132 | 344.5 | 96 | 112 |  |
| 360x800 | Weapon role | Baked thumbnail `canvas[data-sb-thumb]` | 27 | 555 | 48 | 48 |  |
| 360x800 | Weapon role | Art Health `.sb-health-card` | 12 | 475 | 336 | 106 | 100, 1× OK, 15 checks pass |
| 360x800 | No roles | Sketchbook preview `canvas[data-sb-canvas='1']` | 132 | 344.5 | 96 | 112 |  |
| 360x800 | No roles | Baked thumbnail `canvas[data-sb-thumb]` | 27 | 389 | 48 | 48 |  |
| 360x800 | No roles | Art Health `.sb-health-card` | 12 | 475 | 336 | 106 | 100, 1× OK, 15 checks pass |

The role-less v2 copy shows 100 in Art Health because the existing rule skips the 1× gate for role-less v2 recipes; the direct gate still applies the dark-pixel fallback, as pinned by the tests.

Screenshots: `<viewport>-<unarmed, armed or legacy>-<preview, thumbnail or art-health>.png` (18 images, viewports 390x844 and 360x800). All bounding boxes: `ui-bounding-boxes.json`.

## Gates and hand-back

Run sequentially with `export TMPDIR=/tmp`:

1. `npx depcruise --config .dependency-cruiser.cjs src tools` (exits 0).
2. `npx tsc --noEmit -p tsconfig.json && npx tsc -p tools/tsconfig.json --noEmit` (exit 0).
3. `npm run green` (1813 pass / 0 fail, `FLOOR 1813`, check:diff 0, eslint 0, depcruise 0, check:state OK, check:law OK).
4. `node --test tests/art/p-1-unarmed-readability.test.ts tests/art/a2-1n-roll4-gate.test.ts tests/art/a1-1d-readability.test.ts tests/art/bg-1a-recipe-lint.test.ts tests/art/re1a-bake-core.test.ts tests/art/a2-1c-finish.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts tests/tools/play-stage-parity.test.ts` (all pass).
5. Sequential smokes: `node handoff/steps/tests/step-f3c-b2s/smoke.mjs <repo> <port>` (37 ok, `SMOKE PASS`, check 11 at 0 resizes) and `node handoff/steps/tests/step-f4b1/smoke.mjs <repo> <port>` (14 ok, `SMOKE PASS`).
6. Count changed lines with `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-p-1.md)"`, subtracting only the 340 lines of the pinned fixture per QA G7; report both numbers. Counted lines <= 400 hard cap, target <= 350.
7. Commit `handback/step-p-1/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt` on `step/p-1-r1-chatA`, quoting the tip SHA and test counts. Never push to `main`.

## Reference diff

```diff
diff --git a/src/art/readability.ts b/src/art/readability.ts
index 3e352fd..1998b36 100644
--- a/src/art/readability.ts
+++ b/src/art/readability.ts
@@ -16,6 +16,8 @@ const D = READABILITY_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3;
 const N4: readonly (readonly [number, number])[] = [[0, -1], [-1, 0], [1, 0], [0, 1]];
 const N8: readonly (readonly [number, number])[] = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
 const FACE_ROLES: readonly string[] = ["face", "head", "eyes"], WEAPON_ROLES: readonly string[] = ["weapon", "held"];
+const WEAPON_ROLE = "weapon";
+const UNDECLARED_ROLES: readonly string[] = ["", "none"];
 type Box = { x0: number; y0: number; x1: number; y1: number };
 type Regions = { face: Uint8Array; eyes: Uint8Array; weapon: Uint8Array; faceByRole: boolean; weaponByRole: boolean; eyesByRole: boolean };
 type Part = { reasons: ReadReason[]; marks: ArtHealthPixel[]; checked: boolean };
@@ -78,6 +80,7 @@ function findRegions(px: ArtHealthPixels, attr: OpAttribution | undefined, roles
   const n = px.w * px.h, r: Regions = { face: new Uint8Array(n), eyes: new Uint8Array(n), weapon: new Uint8Array(n), faceByRole: false, weaponByRole: false, eyesByRole: false };
   r.faceByRole = roles !== undefined && roles.some((v) => FACE_ROLES.includes(v));
   r.weaponByRole = roles !== undefined && roles.some((v) => WEAPON_ROLES.includes(v));
+  const unarmed = roles !== undefined && !roles.includes(WEAPON_ROLE) && roles.some((v) => !UNDECLARED_ROLES.includes(v));
   r.eyesByRole = roles !== undefined && roles.includes("eyes");
   const sil = maskBox(px, Uint8Array.from({ length: n }, (_, i) => (opaqueAt(px, i % px.w, Math.floor(i / px.w)) ? ONE : ZERO)));
   if (sil === null) return r;
@@ -94,7 +97,7 @@ function findRegions(px: ArtHealthPixels, attr: OpAttribution | undefined, roles
       const inHead = boxes.some((b) => inBox(b, x, y)), side = x < sil.x0 + inset || x > sil.x1 - inset;
       r.face[i] = (r.faceByRole ? FACE_ROLES.includes(role) : inHead && FACE_KEYS.has(colour)) ? ONE : ZERO;
       r.eyes[i] = r.eyesByRole && role === "eyes" ? ONE : ZERO;
-      r.weapon[i] = (r.weaponByRole ? WEAPON_ROLES.includes(role) : !inHead && side && WEAPON_KEYS.has(colour)) ? ONE : ZERO;
+      r.weapon[i] = (r.weaponByRole ? WEAPON_ROLES.includes(role) : !unarmed && !inHead && side && WEAPON_KEYS.has(colour)) ? ONE : ZERO;
     }
   }
   const hit = r.faceByRole ? undefined : boxes.find((b) => listOf(px, r.face).some((p) => inBox(b, p.x, p.y)));
diff --git a/tests/FLOOR b/tests/FLOOR
index 8522d8c..b4a9699 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1806
+1813
diff --git a/tests/art/p-1-unarmed-readability.test.ts b/tests/art/p-1-unarmed-readability.test.ts
new file mode 100644
index 0000000..6964cf0
--- /dev/null
+++ b/tests/art/p-1-unarmed-readability.test.ts
@@ -0,0 +1,253 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { bakeRecipe, bakeRecipeInspect, gateReadability1x, lintRecipe, rollVariants, type InspectResult, type ReadabilityOptions, type ReadabilityReport } from "../../src/art/index.ts";
+import { recipeReadGate } from "../../src/art/recipe-lint.ts";
+import { readRecipeDoc } from "../../src/project/read/recipe.ts";
+import { objectsWithRecipes } from "../../tools/play-stage/recipe-objects.ts";
+
+type Op = Record<string, unknown> & { role?: string };
+type Recipe = Record<string, unknown> & { ops: Op[] };
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const FIXTURE = "tests/fixtures/p-1/body-base-b1@1.json";
+const OLD = "data/recipes/moss-crate@1.json";
+const DEMO = "data/templates/demo.tileproj/";
+const TILE = 32;
+const ZERO = 0;
+const FULL_SCORE = 100;
+const WEAPON_OP = 6;
+const SMALL_WEAPON_OP = 7;
+const WEAPON_PIXELS = 36;
+const SMALL_WEAPON_PIXELS = 4;
+const FALLBACK_PIXELS = 16;
+const VARIANTS = 4;
+const EXISTING_COUNT = 31;
+const BG_COUNT = 24;
+const DEMO_OBJECTS = 4;
+const CHARACTER = { kind: "character" } as const;
+const PINS = {
+  fixture: "506a3181a45e3cbd355e7c5c2abc1c28241aa2043caae63facd379d55cddcbb9",
+  pixels: "8b6e78ca67fd6b1c37c40b6a9ffc204590e351387872a9f0a514d906aaaecace",
+  legacyGate: "83ce01af17458403a669bf1f571d9ef531d289db255bdfac1e7bce35f3fd6d73",
+  legacyLint: "d2ff57daec1b5e7c6f304870f2157e4ea1ce60944a2c1be88e91743acbea2a5b",
+  weaponGate: "73bd02460f48cda021911c825eb67d2f1cc3d97eebd95ec4a2e97777c847a106",
+  bake: "f8ffc4fb408483480c21aa69c272de72cb91abc2f70de6806f36879c1f4e49b2",
+  lint: "6184a931cad5bd24c3f29fb2f549cdc25c8a831c470b805f0708e2bf3537b0bd",
+  characterLint: "6184a931cad5bd24c3f29fb2f549cdc25c8a831c470b805f0708e2bf3537b0bd",
+  roll: "fb790c4f20c0876eee09512c9abbdc7c3fc3d2888a01a1191dd5e4cb8e83561b",
+  demo: "c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da",
+};
+const bytes = (rel: string): Buffer => readFileSync(join(root, rel));
+const load = (rel: string): Recipe => JSON.parse(bytes(rel).toString("utf8")) as Recipe;
+
+function replacer(_key: string, value: unknown): unknown {
+  if (value instanceof Map) return [...value];
+  if (!ArrayBuffer.isView(value)) return value;
+  return Buffer.from(value.buffer, value.byteOffset, value.byteLength).toString("base64");
+}
+function digest(value: unknown): string {
+  return createHash("sha256").update(JSON.stringify(value, replacer)).digest("hex");
+}
+function pixelHash(value: Uint8Array): string {
+  return createHash("sha256").update(value).digest("hex");
+}
+function armed(index: number): Recipe {
+  const doc = load(FIXTURE);
+  const op = doc.ops[index];
+  assert.ok(op);
+  op.role = "weapon";
+  return doc;
+}
+function legacy(): Recipe {
+  const doc = load(FIXTURE);
+  for (const op of doc.ops) {
+    delete op.role;
+  }
+  return doc;
+}
+function inspect(doc: unknown): Extract<InspectResult, { ok: true }> {
+  const seen = bakeRecipeInspect(doc, undefined, undefined, TILE);
+  assert.ok(seen.ok);
+  return seen;
+}
+function gate(doc: unknown, options?: ReadabilityOptions): ReadabilityReport {
+  const seen = inspect(doc);
+  return gateReadability1x(seen.baked, seen.attribution, options);
+}
+function character(doc: unknown): Extract<ReturnType<typeof lintRecipe>, { kind: "recipe-lint" }> {
+  const report = lintRecipe(doc, CHARACTER);
+  assert.ok("score" in report);
+  return report;
+}
+function recipeGate(doc: unknown): ReadabilityReport {
+  return gate(doc, { roles: recipeReadGate(doc).roles });
+}
+
+test("P-1 pinned unarmed B1 lints 100 as a character and passes the 1x gate", () => {
+  assert.equal(createHash("sha256").update(bytes(FIXTURE)).digest("hex"), PINS.fixture);
+  const doc = load(FIXTURE);
+  const before = gate(doc);
+  assert.equal(before.weapon.checked, true);
+  assert.equal(before.reasons.includes("weaponMerged"), true);
+  const report = recipeGate(doc);
+  assert.equal(report.pass, true);
+  assert.deepEqual(report.reasons, []);
+  assert.deepEqual(report.weapon, { checked: false, pass: true, reasons: [] });
+  assert.equal(report.metrics.weaponPixels, ZERO);
+  assert.deepEqual(report.face, { checked: true, pass: true, reasons: [] });
+  assert.deepEqual(report.notes, []);
+  const lint = character(doc);
+  assert.equal(lint.score, FULL_SCORE);
+  assert.equal(lint.checks.every((c) => c.level === "pass"), true);
+  const roll = rollVariants(doc, undefined, undefined, TILE);
+  assert.ok(roll.ok);
+  assert.equal(roll.variants.length, VARIANTS);
+  for (const variant of roll.variants) {
+    assert.equal(variant.keeper, true);
+    assert.deepEqual(variant.reasons, []);
+  }
+});
+
+test("P-1 a copy with one weapon role still gets the weapon checks", () => {
+  const doc = armed(WEAPON_OP);
+  const report = recipeGate(doc);
+  assert.equal(report.weapon.checked, true);
+  assert.equal(report.metrics.weaponPixels, WEAPON_PIXELS);
+  assert.equal(digest(report), PINS.weaponGate);
+  assert.deepEqual(character(doc).metrics.weaponReadability1x, report.weapon);
+  const small = armed(SMALL_WEAPON_OP);
+  const failed = recipeGate(small);
+  assert.deepEqual(failed.weapon, { checked: true, pass: false, reasons: ["weaponTooSmall"] });
+  assert.equal(failed.metrics.weaponPixels, SMALL_WEAPON_PIXELS);
+  assert.equal(character(small).checks.some((c) => c.id === "readability1x" && c.level === "fail"), true);
+  const roll = rollVariants(small, undefined, undefined, TILE);
+  assert.ok(roll.ok);
+  for (const variant of roll.variants) {
+    assert.equal(variant.keeper, false);
+    assert.equal(variant.reasons.includes("weaponTooSmall"), true);
+  }
+  const held = armed(WEAPON_OP);
+  const op = held.ops[WEAPON_OP];
+  assert.ok(op);
+  op.role = "held";
+  assert.equal(recipeGate(held).weapon.checked, true);
+  assert.equal(recipeGate(held).metrics.weaponPixels, WEAPON_PIXELS);
+});
+
+test("P-1 the role-less legacy copy keeps the dark-pixel fallback and its previous report", () => {
+  const doc = legacy();
+  const decision = recipeReadGate(doc);
+  assert.equal(decision.run, false);
+  const report = recipeGate(doc);
+  assert.deepEqual(report.weapon, { checked: true, pass: false, reasons: ["weaponMerged"] });
+  assert.equal(report.metrics.weaponPixels, FALLBACK_PIXELS);
+  assert.deepEqual(report.notes, ["roleMissing"]);
+  assert.equal(digest(report), PINS.legacyGate);
+  assert.equal(digest(character(doc)), PINS.legacyLint);
+  assert.deepEqual(gate(doc), report);
+  assert.deepEqual(gate(doc, { roles: [] }), report);
+  const firstOnly = legacy();
+  const first = firstOnly.ops[ZERO];
+  assert.ok(first);
+  first.role = "hair";
+  assert.equal(recipeGate(firstOnly).weapon.checked, false);
+});
+
+test("P-1 decoded pixels of all three B1 versions stay unchanged", () => {
+  const reference = inspect(load(FIXTURE)).baked.rgba;
+  for (const doc of [load(FIXTURE), armed(WEAPON_OP), legacy()]) {
+    const pixels = inspect(doc).baked.rgba;
+    assert.deepEqual(pixels, reference);
+    assert.equal(pixelHash(pixels), PINS.pixels);
+  }
+});
+
+function listJson(dir: string): string[] {
+  const out: string[] = [];
+  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
+    const rel = dir + "/" + entry.name;
+    if (entry.isDirectory()) {
+      out.push(...listJson(rel));
+    } else if (entry.name.endsWith(".json")) {
+      out.push(rel);
+    }
+  }
+  return out.sort();
+}
+
+test("P-1 existing recipes keep their bake, lint and Roll 4 output", () => {
+  const bg = listJson("tests/fixtures/bg-1a");
+  assert.equal(bg.length, BG_COUNT);
+  const files = [...listJson("data/recipes"), ...listJson("data/templates/demo.tileproj/recipes"), ...bg].sort();
+  assert.equal(files.length, EXISTING_COUNT);
+  const hashes: Record<"bake" | "lint" | "characterLint" | "roll", string[]> = { bake: [], lint: [], characterLint: [], roll: [] };
+  for (const file of files) {
+    const doc = load(file);
+    const seen = inspect(doc);
+    const baked = bakeRecipe(doc, undefined, undefined, TILE);
+    assert.ok(baked.ok, file);
+    assert.deepEqual(baked.baked.rgba, seen.baked.rgba, file);
+    hashes.bake.push(file + ":" + digest(seen));
+    hashes.lint.push(file + ":" + digest(lintRecipe(doc)));
+    hashes.characterLint.push(file + ":" + digest(lintRecipe(doc, CHARACTER)));
+    hashes.roll.push(file + ":" + digest(rollVariants(doc, undefined, undefined, TILE)));
+  }
+  assert.equal(digest(hashes.bake), PINS.bake);
+  assert.equal(digest(hashes.lint), PINS.lint);
+  assert.equal(digest(hashes.characterLint), PINS.characterLint);
+  assert.equal(digest(hashes.roll), PINS.roll);
+});
+
+test("P-1 demo-map bakes stay byte-identical", () => {
+  const recipes: Record<string, Recipe> = {};
+  for (const file of readdirSync(join(root, DEMO, "recipes"))) {
+    recipes[file.replace(".json", "")] = load(DEMO + "recipes/" + file);
+  }
+  const map = objectsWithRecipes(load(DEMO + "project.json"), load(DEMO + "maps/map_01JDAM00000000000000000001.json"), undefined, recipes);
+  assert.equal(map.objects.length, DEMO_OBJECTS);
+  assert.equal(digest(map), PINS.demo);
+});
+
+test("P-1 Law 10: reading, baking and saving preserve old, declared-role and rejected stored recipes", () => {
+  const dir = mkdtempSync(join(tmpdir(), "tileengine-p1-"));
+  try {
+    for (const file of [OLD, FIXTURE]) {
+      const unknown = load(file);
+      unknown["unknownField"] = "keep";
+      const invalid = load(file);
+      const op = invalid.ops[ZERO];
+      assert.ok(op);
+      op.role = "invalid-role";
+      const storedFiles = [bytes(file).toString("utf8"), JSON.stringify(unknown), JSON.stringify(invalid)];
+      for (const [index, stored] of storedFiles.entries()) {
+        const path = join(dir, "recipe.json");
+        writeFileSync(path, stored);
+        const parsed = JSON.parse(readFileSync(path, "utf8")) as Recipe;
+        const original = structuredClone(parsed);
+        const read = readRecipeDoc(parsed);
+        assert.equal(readFileSync(path, "utf8"), stored);
+        if (index === ZERO) {
+          assert.ok(read.ok);
+          assert.equal(read.doc, parsed);
+          const baked = bakeRecipe(read.doc, undefined, undefined, TILE);
+          assert.ok(baked.ok);
+          lintRecipe(read.doc, CHARACTER);
+          rollVariants(read.doc, undefined, undefined, TILE);
+          writeFileSync(path, JSON.stringify(read.doc));
+        } else {
+          assert.equal(read.ok, false);
+          assert.equal(bakeRecipe(parsed, undefined, undefined, TILE).ok, false);
+          writeFileSync(path, JSON.stringify(parsed));
+        }
+        assert.deepEqual(parsed, original);
+        assert.deepEqual(JSON.parse(readFileSync(path, "utf8")), original);
+      }
+    }
+  } finally {
+    rmSync(dir, { recursive: true, force: true });
+  }
+});
diff --git a/tests/fixtures/p-1/body-base-b1@1.json b/tests/fixtures/p-1/body-base-b1@1.json
new file mode 100644
index 0000000..a44949f
--- /dev/null
+++ b/tests/fixtures/p-1/body-base-b1@1.json
@@ -0,0 +1,340 @@
+{
+  "kind": "art-recipe",
+  "formatVersion": 2,
+  "id": "body-base-b1",
+  "version": 1,
+  "name": "Painted Body Base B1 (Standard)",
+  "size": {
+    "w": 24,
+    "h": 28
+  },
+  "foot": [
+    12,
+    26
+  ],
+  "bodyBase": "arbiter-v2b@1",
+  "shadow": "auto",
+  "materials": {
+    "hair": "hair",
+    "skin": "skin",
+    "eyes": "iron",
+    "suit": "team_blue",
+    "belt": "gold",
+    "legs": "pants",
+    "boots": "leather"
+  },
+  "layers": [
+    {
+      "id": "body"
+    },
+    {
+      "id": "detail"
+    }
+  ],
+  "finish": {
+    "selout": false,
+    "outline": "tinted"
+  },
+  "ops": [
+    {
+      "op": "stamp",
+      "id": "b1_hair_hair",
+      "layer": "body",
+      "role": "hair",
+      "mat": "$hair",
+      "x": 0,
+      "y": 0,
+      "rows": [
+        "........................",
+        "........................",
+        ".........111111.........",
+        "........11111111........",
+        ".......1111111111.......",
+        "........1......1........",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................"
+      ]
+    },
+    {
+      "op": "stamp",
+      "id": "b1_skin_face",
+      "layer": "body",
+      "role": "face",
+      "mat": "$skin",
+      "x": 0,
+      "y": 0,
+      "rows": [
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        ".........333333.........",
+        "........33333333........",
+        "........33333333........",
+        "........33333333........",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................"
+      ]
+    },
+    {
+      "op": "stamp",
+      "id": "b1_suit_body",
+      "layer": "body",
+      "role": "body",
+      "mat": "$suit",
+      "x": 0,
+      "y": 0,
+      "rows": [
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        ".......2233333322.......",
+        "......222333333222......",
+        "......22.333333.22......",
+        ".......1.333333.1.......",
+        ".......1.333333.1.......",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................"
+      ]
+    },
+    {
+      "op": "stamp",
+      "id": "b1_skin_body",
+      "layer": "body",
+      "role": "body",
+      "mat": "$skin",
+      "x": 0,
+      "y": 0,
+      "rows": [
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        ".....33..........33.....",
+        ".....33..........33.....",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................"
+      ]
+    },
+    {
+      "op": "stamp",
+      "id": "b1_belt_trim",
+      "layer": "detail",
+      "role": "trim",
+      "mat": "$belt",
+      "x": 0,
+      "y": 0,
+      "rows": [
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        ".........222222.........",
+        "........22222222........",
+        "........22222222........",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................"
+      ]
+    },
+    {
+      "op": "stamp",
+      "id": "b1_legs_legs",
+      "layer": "body",
+      "role": "legs",
+      "mat": "$legs",
+      "x": 0,
+      "y": 0,
+      "rows": [
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........22222222........",
+        ".......2222..2222.......",
+        ".......222....222.......",
+        ".......222....222.......",
+        ".......222....222.......",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................"
+      ]
+    },
+    {
+      "op": "stamp",
+      "id": "b1_boots_legs",
+      "layer": "body",
+      "role": "legs",
+      "mat": "$boots",
+      "x": 0,
+      "y": 0,
+      "rows": [
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        "........................",
+        ".......111....111.......",
+        ".......111....111.......",
+        "......1111....1111......",
+        "......1111....1111......",
+        "......1111....1111......",
+        "........................"
+      ]
+    },
+    {
+      "op": "put",
+      "id": "b1_eyes",
+      "layer": "detail",
+      "role": "eyes",
+      "at": "eyes",
+      "points": [
+        [
+          -3,
+          0
+        ],
+        [
+          -2,
+          0
+        ],
+        [
+          1,
+          0
+        ],
+        [
+          2,
+          0
+        ]
+      ],
+      "mat": "$eyes",
+      "tone": "dark"
+    }
+  ]
+}
\ No newline at end of file
```
