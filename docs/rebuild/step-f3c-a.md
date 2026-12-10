# step-f3c-a: shadows (stored sprite shadow, the `shadowInvalid` reader row, unit contact shadows in Test; maker overhaul plan F3c, § (i))

The rebuild record for the F3c-a step (`step-f3c-a`). This is plan row F3c, the first part of method C that reaches Test: each of the six pack units (knight, archer, cleric, villager, merchant, wolf) gets a soft contact shadow under its feet. The shadow comes from the sprite's stored `shadow` (project-format r43), which the demo template now carries; the reader warns with `shadowInvalid` when a stored value is bad. Oak and house cast shadows, and the per-chunk cast layer, wait for **F4b**. The step ships three things only (guide Ruling 1, option b): (a) the stored sprite `shadow` in the demo template, (b) the `shadowInvalid` reader row, (c) unit contact shadows in Test. New `src/project/read/shadow.ts` and `src/runtime/render/shadow.ts`; ruled edits in `src/project/load/read-project.ts`, `src/runtime/render/index.ts`, `src/runtime/scene/world-scene.ts`, `tools/play-stage/art.ts` and `tools/project/pack-template.ts`; the regenerated `data/templates/demo.tileproj/project.json`; the new `tests/tools/f3c-a.test.ts` (7 tests, verbatim from the kit); the retargeted F3b plant G9 and its `SHA256SUMS` line; and `tests/FLOOR`. Nothing in `src/core` or `src/sim`, no game rule, no maker change, no editor UI. Nothing in `tools/art-bake/**` is touched (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`). `tools/f3c-trial/**` is unchanged. Counted **389** (+377 −12) of 397 (the Files table is 387 of 397; `tests/FLOOR` +1 −1 is the floor edit on top; 400 is the hard gate). This step is **not F3c-b** and **not F4b**.

**Outcome.** Merged as PR #143 on 10 Dec 2026, after the CEO accepted F3c-T3 under the amended Ruling 10 and typed "merge F3c-a". It had been held since 9 Dec by the phone gate (see "The phone-gate history" below). Green on the merge: 1339 pass / 0 fail, `tests/FLOOR` **1339**.

Guide: `docs/maker/steps/step-f3c-a.md` r2 (EA kit, 2026-12-09; r1 kept beside it as `step-f3c-a-r1.md`; sha256 `ba412c9143dc738dc41266ba1009a1b583049085b074a53e1a98f00276095080`, 375 lines, blob `97ddbe84a3d1`), on the kit-push `4298d59b` and unchanged on the branch, at the merge and on main.

Kit: `handoff/steps/tests/step-f3c-a/` (4 files plus `SHA256SUMS`; `SHA256SUMS` sha256 `732ad8eaf01a6653c1089bf7a3aad6231edf2b5abf6bfb5ebcc037cdaebefccc`, 4 lines, blob `69dada99623a`, 4/4: `handback-paths.py`, `plants-f3c-a.py`, `smoke.mjs`, and the shipped test). The kit directory on the merge is byte-identical to the locked kit, and was not edited. `plants-f3c-a.py` sha256 `c458bdad7d2b5ee24187cffb595f9bd7d6cf84e8ca8e017af3ab3ddb98599835`, 61 lines, blob `0e56bc21eef4`, 38 plants. The shipped test `tests/tools/f3c-a.test.ts` is byte-identical to the kit's (sha256 `e6dbe6195a8af036ad47daf1e8dbd15a2f47e5eb88a1b1c8dd64208c6da4d828`).

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Kit-push and branch base | `4298d59b81f49a699531f689c369a7182451389b` (9 Dec 15:01:23, tree `feec70f30a37c2dc222c0d7c7c074e3c3d153b23`), `docs(handoff): step F3c-a kit r2 + doc edits + QA r2 recheck`. The guide's own base is `d71290de66c56fd6a1111bb8a6b520df73f21237` (the F3c-T2 record, 9 Dec 13:04:10); G1 had merged before the kit-push, so the base is not code-equal to `d71290de`, and the floor rule (Ruling 11) applied |
| Trial | EA trialled the step locally with `git am` on `d71290de` (not on GitHub). Trial commit `3610a89f`, tree `30c47b091445ef7d80f48058fae53b620dfd74c9`; 387 counted lines of 397. QA's hand-back review: the kit r2 trial patch applied on `4298d59b` gives a tree equal to the code head on every path except `tests/FLOOR` (trial 1326, code 1333) |
| Kit reviews | `docs/qa/step-f3c-a-kit-r1-review.md` (sha256 `0b5c30cd48484239acc7587ac491d79c4008c985c95081928947dff7307214a8`) and `docs/qa/step-f3c-a-kit-r2-recheck.md` (sha256 `032718c28670dd4af60ae3c74308de055d8ad38648ac12293d1349ec6823014d`, 21 lines): **OK TO SEND**. M1 (a bound on the stamp cache) is fixed in r2; that closed the one rework round |
| Branch r1 | `step/step-f3c-a-r1-chatA` from `4298d59b`. Code head `c55d539f0ada68be3ea239df76e85eba0a25859f` (9 Dec 15:18:58, tree `ae8e2543010eeee2329418372f056881fc326de1`, subject `feat(maker): step F3c-a shadows`), tip `dec0ad391dc7b46e6af9bd8d3b098f5c6f92fdaf` (9 Dec 15:29:45, tree `0ed81f6a0298494dd78e953d58c07907b106d1f4`, subject `docs(handback): step F3c-a shadows r1`, hand-back only: `HANDBACK.md` sha256 `4c633d958bb61693eb36ca86f0aff07c7ee3adf1df42061b4dede99983c1385e`, 185 lines, plus `changed-files.txt`, `stat.txt` and 3 shots). G-TileEngine noreply. Built in ChatA, one builder round. Branch `tests/FLOOR` 1333 (1326 + 7) |
| QA hand-back review | `docs/qa/step-f3c-a-handback-r1-review.md` (sha256 `ecc4b00fc77b2b25575df1368b9cfb20d53f082de28f412f8e8f56a77d33b800`, 30 lines), pushed as `56037a9` (9 Dec 17:24:14). Verdict **OK TO MERGE PR #143, held by the CEO merge gate**. QA's runs on the tip: green 1333 pass / 0 fail, check:floor OK, check:diff 0; plants f3c-a 38/38 and f3b 32/32 (with the G9 retarget); kit smoke 10 ok, SMOKE PASS at 390 and 360; 25/25 smokes |
| Refreshed branch tip | `5712037346a465d78c4eeb7e7b6f2d7fc7f346d7` (10 Dec 03:35:04, tree `514caea60580118b3cc83513d8c18ff2a7b4f2f0`), one noreply merge commit on the branch with parents `dec0ad39` and main `f1515c86`, message `Merge main into step/step-f3c-a-r1-chatA; tests/FLOOR 1339 (main 1332 + F3c-a 7)`. Pushed to the branch only (fast-forward from `dec0ad39`, no force). The only conflict was `tests/FLOOR`, resolved to 1339. Main is an ancestor of the tip, so merging the tip onto `f1515c86` gives the tip's own tree `514caea6` |
| QA refresh review | `docs/qa/step-f3c-a-handback-r1-refresh-review.md` (sha256 `255802ec55fc079b99232c99a0a2e7df9f4d104ff9c3795e115d61cc368233b0`), pushed with this record. Verdict **OK TO MERGE PR #143 onto main `f1515c86`**. QA's reruns on `5712037`: green exit 0, pass 1339 / fail 0, check:floor OK (pass 1339, floor 1339), check:diff 0 (base `f1515c86`); plants f3c-a 38/38, f3c-t3 21/21; T3 kit smoke SMOKE PASS at 390 and 360; 25/25 smokes. F3c-a changes `src/runtime/scene/world-scene.ts`, which the T3 trial page imports, so the T3 checks were rerun on the merged tree |
| Merge first parent | `f1515c862880ef09b7c77983e485b8fc6660912b` (10 Dec 03:34:33, the F3c-T3 record and README row 64) |
| Merge | PR #143 (https://github.com/G-TileEngine/tileengine/pull/143, title `Step F3c-a shadows (r1, chatA)`), merge commit `eab94f4084a210ba8bf18f3c364c9221307a9c90`, 10 Dec 04:19:14. Tree `514caea60580118b3cc83513d8c18ff2a7b4f2f0` (the tree QA expected). First parent `f1515c86`, second parent `57120373` (two parents: `--no-ff`). The CEO typed "merge F3c-a" in QA's chat on 10 Dec at 03:30:21 London, with his acceptance of T3 |
| Post-merge docs | `420ce116698c855d231acd4049f2b6faacac1078` (10 Dec 04:25:30, tree `23d566c33b13f9ec9bb4b7b2f1dd06b69d099256`, parent `eab94f40`): `docs(rebuild): step F3c-a record + README row 65; QA F3c-a refresh review (OK TO MERGE)`, adding this record, README row 65 and `docs/qa/step-f3c-a-handback-r1-refresh-review.md` (sha256 `255802ec55fc079b99232c99a0a2e7df9f4d104ff9c3795e115d61cc368233b0`). Product is unchanged by that docs commit. QA postmerge **PASS** on both `eab94f40` and `420ce116`, doc `docs/qa/step-f3c-a-postmerge.md` (sha256 `17f17c4cae75fdd26787cb689086ced5eb4764780b3a29d5345dcf86b90e42bd`, 15 lines), pushed together with this edit. QA postmerge on merge `eab94f40`: tree `514caea6` (the expected tree), parents `f1515c86` and `57120373`, green 1339/0, pins 5/5 unchanged, smoke 0 failed. The one warning ("main moved: 1 commits") was expected: main had moved by the docs-only commit `420ce116`. QA accepted the drift. Not blocking, no edit required |
| Tests | Main before the merge: 1332 (G2 +3 and T3 +3 on 1326). F3c-a adds 7 (`tests/tools/f3c-a.test.ts`): 1332 + 7 = **1339 pass / 0 fail**. `tests/FLOOR` is **1339**. The earlier notes in README row 63 and the G2 record that PR #143 must re-sum to 1336 were written before T3's +3 landed and are superseded; the T3 record and row 64 say 1339 |

## The phone-gate history (why the merge waited)

- **F3c-T (5 Dec):** the phone tables failed the chunk-rebuild limit (16 ms) on every run (Red Magic 19.9 / 53.0 / 26.7 ms, S21 19.6 / 20.1 / 21.6 ms).
- **F3c-T2 (9 Dec):** the phone tables failed the 4 ms gate on the Red Magic (14.1, then 11.5, then 6.1 ms on runs 1–3); the S21 passed (2.8 and 3.0 ms). Every other gate passed. `docs/qa/step-f3c-t2-phone-tables.md`. The guide's merge gate: F3c-a is built and reviewed, but merged only after the phone tables pass Ruling 10.
- **F3c-T3 (10 Dec):** the phone tables failed on 2 of 10 runs (Red Magic plain run 2, 5.2 ms cold; S21 `?cap=60` run 1, 6.1 ms warm); the other eight runs were at or under 2.8 ms; every other gate passed; each phone's repeat run was clean. `docs/qa/step-f3c-t3-phone-tables.md`.
- **Acceptance:** the CEO typed in QA's chat on 10 Dec 2026 at 03:30 London (03:30:21): "Accept T3 under the new Ruling 10 wording and merge F3c-a".

## Ruling 10, as amended (CEO, 10 Dec 2026)

The original Ruling 10 is in the F3c-T2 guide (`docs/maker/steps/step-f3c-t2.md`) and restated as Ruling 8 in the F3c-T3 guide; the locked guides are not edited. From the F3c-T3 record (`docs/rebuild/step-f3c-t3.md`, "Ruling 10, as amended") on, the F3c phone rebuild gate reads:

> Worst chunk rebuild ≤ 4 ms on each phone, judged over repeated runs. A single over-limit run passes only if that phone's repeat run is clean. No rebuild may ever exceed 8 ms (half a frame).

Under it, T3 passes (Red Magic: one over-limit run, plain run 2 at 5.2 ms, repeats clean; S21: one over-limit run, capped run 1 at 6.1 ms, repeat clean at 0.8 ms; no rebuild over 8 ms), and F3c-a was released from hold. QA's refresh review corrects the date in the phone-tables addendum: 03:23 London was a question-card click; the typed confirmation that counts came at 03:30 London.

## FLOOR re-sum

| Step | Tests added | FLOOR after |
|---|---|---|
| G1 (gates) | | 1326 |
| G2 (docs), merged first (PR #144) | 3 | 1329 |
| F3c-T3, merged second (PR #145) | 3 | 1332 |
| **F3c-a, merged third (PR #143)** | **7** | **1339** |

The branch was built with `tests/FLOOR` 1333 (its own base 1326 + 7, Ruling 11). The refreshed tip and the merge hold 1339: main's 1332 plus 7. `check:floor` printed `check:floor OK (pass 1339, floor 1339)`.

## (b) Files

Counted: `git add -N . && git diff --numstat 4298d59b -- . ':!handback/**' ':!package-lock.json'`. Caps are from the guide's Files table.

| File | A/M | + / − | trial / cap | Landed |
|---|---|---|---|---|
| `data/templates/demo.tileproj/project.json` | M | 106 / 3 | 109 / 109 | yes. **109**, on cap (regenerated; nine sprite metas gain a `shadow` list) |
| `handoff/steps/tests/step-f3b-pack/SHA256SUMS` | M | 1 / 1 | 2 / 2 | yes. **2**, on cap (plants-f3b hash) |
| `handoff/steps/tests/step-f3b-pack/plants-f3b.py` | M | 1 / 1 | 2 / 2 | yes. **2**, on cap (G9 retargeted, Ruling 10) |
| `src/project/load/read-project.ts` | M | 6 / 0 | 6 / 8 | yes. **6**, under cap (`shadowInvalid` warning row) |
| `src/project/read/shadow.ts` | A | 34 / 0 | 34 / 36 | yes. **34**, under cap (`readShadow`, `ShadowShape`) |
| `src/runtime/render/index.ts` | M | 1 / 0 | 1 / 1 | yes. **1**, on cap (export) |
| `src/runtime/render/shadow.ts` | A | 50 / 0 | 50 / 52 | yes. **50**, under cap (`SHADE`, `SHADOW_ID`, `stampOf`, `contactOverlay`) |
| `src/runtime/scene/world-scene.ts` | M | 37 / 4 | 41 / 43 | yes. **41**, under cap (contact overlays in `createSceneLink`) |
| `tests/tools/f3c-a.test.ts` | A | 127 / 0 | 127 / 127 | yes. **127**, on cap (verbatim from the kit) |
| `tools/play-stage/art.ts` | M | 3 / 1 | 4 / 4 | yes. **4**, on cap (`assetOf` puts `shadow` on the scene asset) |
| `tools/project/pack-template.ts` | M | 10 / 1 | 11 / 13 | yes. **11**, under cap (writes sprite `shadow` times `k`) |
| `tests/FLOOR` | M | 1 / 1 | 2 / not in the table | yes. **2** (Ruling 11; the branch had 1333, the merge has 1339) |
| **Total counted** | 12 paths (plus the hand-back files, not counted) | 377 / 12 | 389 / 397 | **389** |

## (c) Key code and git commands

- **Stored shadow (a).** `tools/project/pack-template.ts` writes each sprite row's manifest `shadow` into the asset's meta (after `anchor`), every number times the row's `k`, unrounded; `k` is not stored; a row with no `k` (the six unit rows) uses `ROW_K_MISSING` = 1. A sprite row whose shadow does not read clean makes the generator throw `<file>: bad shadow`.
- **Reader.** New `src/project/read/shadow.ts`: `readShadow(meta)` returns `{ shapes, bad }`; bad entries are skipped and the rest kept; absent, `null` and `[]` are no shadow and not bad. `readProject` adds one `shadowInvalid` row, severity `warning`, per asset whose `bad` is true; it never blocks.
- **Contact shadows (c).** New `src/runtime/render/shadow.ts`: `stampOf(shapes)` rasterises the union of the shapes into one small RGBA stamp (pixel centre inside any shape; shade ink `[30, 20, 36]` at alpha 96, contact 12/32); `contactOverlay` places it. `createSceneLink` (`world-scene.ts`) adds, for every shown unit whose asset carries `shadow`, one overlay: band `fxGround`, op `multiply`, listed first among overlays. A stamp is built once per distinct shape list. `tools/play-stage/art.ts` `assetOf` puts `readShadow(meta).shapes` on the scene asset.
- **Merge, not stack (D4).** Overlapping shadows keep the larger alpha; the max-merge belongs to the cast layer (F4b).
- **Law 12.** Named defaults: `SHADE`, `SHADOW_ID`, `AT_REST`, `NO_POINT`, `NO_SHADOW`, `ELLIPSE_ARITY`, `POLYGON_ARITY`, `POLYGON_MIN_POINTS`, `SPRITE_KIND`, `ROW_K_MISSING`.
- **Plant G9.** F3b's plant G9 ("the shadow key is stored") is retargeted to "the shadow key is not stored"; F3b still prints 32/32.

From a worktree at the merge:

```
git diff --stat 4298d59b81f49a699531f689c369a7182451389b eab94f4084a210ba8bf18f3c364c9221307a9c90 -- . ':!handback/**'
git add -N . && git diff --numstat 4298d59b81f49a699531f689c369a7182451389b -- . ':!handback/**' ':!package-lock.json'
# 377 + 12 = 389 counted
```

The appendix below is the exact `git diff` from the branch base `4298d59b` to the merge `eab94f40` for the twelve counted paths (no box path in it).

## (d) What went wrong, in order, and the fix

1. The merge waited a day: F3c-a was built and QA-reviewed on 9 Dec, but its merge gate was the phone rebuild gate, which F3c-T2 failed (Red Magic) and F3c-T3 then missed on 2 of 10 runs. The CEO accepted T3 under the amended Ruling 10 and released F3c-a on 10 Dec at 03:30.
2. While it waited, G2 and T3 merged, so the branch's `tests/FLOOR` 1333 was stale. Chief Of Staff brought the branch up to date with one merge commit on the branch (`5712037`) that resolved only `tests/FLOOR` to 1339, reran green (1339/0) and plants-f3c-a (38/38), and pushed it to the branch only. QA re-reviewed that tip: OK TO MERGE.
3. Earlier docs said PR #143 must re-sum to 1336 (G2 record, README row 63), written before T3 landed. Correct is 1339.

## (e) Do it right first time

- When a held PR waits behind other merges, refresh it once just before its merge: merge main into the branch, re-sum `tests/FLOOR` from main, rerun green, and get a fresh QA review of the refreshed tip.
- Say in the record which floor figure an older note meant; a note that says "re-sum to N" goes stale as soon as another step merges.
- A phone gate should say up front how a one-off over-limit run is judged (repeated runs), so a held step does not wait on wording decided afterwards.

## QA non-blockers carried forward

1. **F4b: a split timer and a hitch counter** (from the T3 record): rebuild time apart from the rest of the frame, and a record of over-limit rebuilds.
2. **The box-path citations in `fixtures/demo.tileproj/catalogue/slice.json`** (from the T3 record): nine citation strings naming box workspace paths; a catalogue data change by the librarian's route; no tokens.
3. **F4b:** oak and house placement in Test, their cast shadows and the per-chunk cast layer; the card-line-6 carry (the Test 4× crop with an oak shadow over a house and a unit beside a static cast shadow, for C3 and C4); DSK's question on image-asset shadows (`obj:`, `bld:`); the maker's own use of the stored `shadow`; a one-source `Shadow` type if the layer rules ever allow it.
4. **F3c-b** (grade, vignette, shafts, sky band): unchanged, not cut here.
5. **Trial code:** `tools/f3c-trial/sun.ts` keeps its own `shade()`; folding it into the engine's `stampOf`/cast raster is a later cleanup.
6. **Template migration:** projects made before this step keep no `shadow`; no migration.
7. **Stale older plant sets** (ART1a, ART1c2, ART2 cleric neck, ART2 pack, and the others named in the T3 record) go to a later plant refresh; they stop the same way on the base and are not caused by this step.
8. Earlier carries still open: Law 12 `crop4` naming miss; Law 12 size-meta / `moreRow` `String()` fallbacks; D2 runtime `tileFor`; `s6c` should restore the checkpoint fixture after it runs; the `s8c-baseline-walk` flake; UX's toast double-Undo (later polish); Rule 8 hits in p19; later art.
9. HANDBACK nits, accepted as drift by QA (no edit required): L12 tip-sha wording, extra `changed-files.txt` and `stat.txt`, shots differing from the EA previews only in the status and bottom bars, kit-smoke draw counts differing by camera position (wrong 0 and bleed 0 in both).
10. Attribution: the EA's trial and kit stay the EA's; QA's kit reviews, hand-back review and refresh review are QA's; Chief Of Staff's branch refresh, merge and records are Chief Of Staff's; the phone runs are the CEO's.

## (f) Rebuild check

From a worktree at `eab94f40`:

```
npm ci && npm run green
# 1339 pass / 0 fail
# check:floor OK (pass 1339, floor 1339)
# check:diff findings: 0
python3 handoff/steps/tests/step-f3c-a/plants-f3c-a.py
# 38/38 caught
python3 handoff/steps/tests/step-f3b-pack/plants-f3b.py
# 32/32 caught (G9 retargeted)
node handoff/steps/tests/step-f3c-a/smoke.mjs . <port> <shot dir>
# SMOKE PASS at 390 and 360
git add -N . && git diff --numstat 4298d59b81f49a699531f689c369a7182451389b -- . ':!handback/**' ':!package-lock.json'
# 377 + 12 = 389 counted
```

## Blob check

Each file must have exactly this git blob id at `eab94f40`.

| File | git blob id | lines |
|---|---|---|
| `data/templates/demo.tileproj/project.json` | `b6a28d6c60603b9c11254f2a6f9be844a99a4fa3` | 2448 |
| `handoff/steps/tests/step-f3b-pack/SHA256SUMS` | `e7a6df50349c8f18d248f56d07a41457089f725f` | 5 |
| `handoff/steps/tests/step-f3b-pack/plants-f3b.py` | `51680a624b34aeb637f57a6dd7ec1671ca53e56a` | 70 |
| `src/project/load/read-project.ts` | `ef628d7c37d9fc57552730ded34917fb18d9f099` | 135 |
| `src/project/read/shadow.ts` | `ebd2d67c3e77461ec0e32d4d8f8be2794b523a53` | 34 |
| `src/runtime/render/index.ts` | `92a98fddeb62f75a414c2470fba151ca8f19e297` | 21 |
| `src/runtime/render/shadow.ts` | `515ce3e8964768e2ccf9639369227bb5358a274c` | 50 |
| `src/runtime/scene/world-scene.ts` | `a7596af117a147b4707658de53f81d93c2237386` | 165 |
| `tests/tools/f3c-a.test.ts` | `67e3901adecaca2fad5f443c0b6c722cfbfd6700` | 127 |
| `tools/play-stage/art.ts` | `f540543c6b805df991b1d15ef018db8bf991bd6b` | 60 |
| `tools/project/pack-template.ts` | `1c4de2b22adf409e78f4d61ce3971942a62018f9` | 98 |
| `tests/FLOOR` | `97dc468497a9cff5f21a69fbbe9df21ecc49182d` | 1 |

## Appendix: the exact diff of the counted paths (branch base `4298d59b` → merge `eab94f40`)

```diff
diff --git a/data/templates/demo.tileproj/project.json b/data/templates/demo.tileproj/project.json
index fc02411..b6a28d6 100644
--- a/data/templates/demo.tileproj/project.json
+++ b/data/templates/demo.tileproj/project.json
@@ -85,7 +85,16 @@
           "x": 25,
           "y": 66,
           "units": "px"
-        }
+        },
+        "shadow": [
+          [
+            "e",
+            11.88,
+            -3.7800000000000002,
+            17.82,
+            8.64
+          ]
+        ]
       },
       "asset_176b2fee9de99983": {
         "name": "archer-32",
@@ -114,6 +123,15 @@
           "y": 46,
           "units": "px"
         },
+        "shadow": [
+          [
+            "e",
+            0,
+            -0.3,
+            7,
+            2.4
+          ]
+        ],
         "clips": [
           {
             "name": "idle-down",
@@ -1684,6 +1702,15 @@
           "y": 46,
           "units": "px"
         },
+        "shadow": [
+          [
+            "e",
+            0,
+            -0.3,
+            7,
+            2.4
+          ]
+        ],
         "clips": [
           {
             "name": "idle-down",
@@ -1811,6 +1838,15 @@
           "y": 46,
           "units": "px"
         },
+        "shadow": [
+          [
+            "e",
+            0,
+            -0.3,
+            7,
+            2.4
+          ]
+        ],
         "clips": [
           {
             "name": "idle-down",
@@ -1933,7 +1969,38 @@
           "x": 40,
           "y": 58,
           "units": "px"
-        }
+        },
+        "shadow": [
+          [
+            "p",
+            [
+              [
+                35,
+                -46
+              ],
+              [
+                41,
+                -42
+              ],
+              [
+                41,
+                4
+              ],
+              [
+                -26,
+                4
+              ],
+              [
+                -30,
+                2
+              ],
+              [
+                35,
+                2
+              ]
+            ]
+          ]
+        ]
       },
       "asset_71a22df8baed503f": {
         "name": "wolf-32",
@@ -1962,6 +2029,15 @@
           "y": 46,
           "units": "px"
         },
+        "shadow": [
+          [
+            "e",
+            0,
+            -0.3,
+            7,
+            2.4
+          ]
+        ],
         "clips": [
           {
             "name": "idle-down",
@@ -2089,6 +2165,15 @@
           "y": 46,
           "units": "px"
         },
+        "shadow": [
+          [
+            "e",
+            0,
+            -0.3,
+            7,
+            2.4
+          ]
+        ],
         "clips": [
           {
             "name": "idle-down",
@@ -2216,6 +2301,15 @@
           "y": 46,
           "units": "px"
         },
+        "shadow": [
+          [
+            "e",
+            0,
+            -0.3,
+            7,
+            2.4
+          ]
+        ],
         "clips": [
           {
             "name": "idle-down",
@@ -2338,7 +2432,16 @@
           "x": 23,
           "y": 61,
           "units": "px"
-        }
+        },
+        "shadow": [
+          [
+            "e",
+            10.929600000000002,
+            -3.4776000000000002,
+            16.3944,
+            7.948800000000001
+          ]
+        ]
       }
     }
   }
diff --git a/handoff/steps/tests/step-f3b-pack/SHA256SUMS b/handoff/steps/tests/step-f3b-pack/SHA256SUMS
index 04cfd72..e7a6df5 100644
--- a/handoff/steps/tests/step-f3b-pack/SHA256SUMS
+++ b/handoff/steps/tests/step-f3b-pack/SHA256SUMS
@@ -1,5 +1,5 @@
 b4bcace623627f86de088f7c2aaa7aebd3ab03abc919f612ef04c04a001d9960  coherence.py
 7d11c6da7d415291e35e68d341afa7a48959d2dfc226bb2b13955139dd96278e  handback-paths.py
-aafb4d38be2c3362e7361e2855c0cf040b65c92bfa4632f1d22f4cc51d12869d  plants-f3b.py
+42aa01fdc7286ef9c4e9c229fb9df5735a6e91c22ab165046a8cbd0af3e42063  plants-f3b.py
 9043ae97078625af645d89191d1303db4eab1fa5b76f6152bd993289bf5b3942  tap-path.mjs
 033f9447bf6816a534386a4ae02f7c02b009bc304915cde17c13347d08ea1e3a  tests/tools/f3b-pack.test.ts
diff --git a/handoff/steps/tests/step-f3b-pack/plants-f3b.py b/handoff/steps/tests/step-f3b-pack/plants-f3b.py
index d3b8f91..51680a6 100644
--- a/handoff/steps/tests/step-f3b-pack/plants-f3b.py
+++ b/handoff/steps/tests/step-f3b-pack/plants-f3b.py
@@ -15,7 +15,7 @@ P = [
  ("G6 the pond loses its anim clip", "tools/project/pack-template.ts", 'return { logic, anim: clip["name"] };', "return { logic };"),
  ("G7 path, stone and bloom get logic", "tools/project/pack-template.ts", 'const PAINT: Readonly<Record<string, string>> = { grass: "floor", pond: "water", rock: "wall-block" };', 'const PAINT: Readonly<Record<string, string>> = { grass: "floor", path: "floor", pond: "water", rock: "wall-block" };'),
  ("G8 the Crate gets a sprite", "tools/project/pack-template.ts", '"units/unit_01JDAN00000000000000000007.json": "merchant-32" };', '"units/unit_01JDAN00000000000000000007.json": "merchant-32", "units/unit_01JDAN00000000000000000006.json": "merchant-32" };'),
- ("G9 the shadow key is stored", "tools/project/pack-template.ts", 'anchor: row["anchor"],', 'anchor: row["anchor"], shadow: row["shadow"],'),
+ ("G9 the shadow key is not stored", "tools/project/pack-template.ts", '...(row["shadow"] === undefined ? {} : { shadow: shadowOf(row) }), ', ""),
  ("D1a tileSizeDefault raised with tileSize stored", "src/project/load/read-project.ts", 'Object.hasOwn(settings, "tileSize") ? [] :', "false ? [] :"),
  ("D1b tileSizeDefault detail changed", "src/project/load/read-project.ts", "'{\"used\":16}'", "'{\"used\":32}'"),
  ("H1 the ground tileset is not a used id", "tools/maker/asset-check.ts", '  for (const layer of layers) used.add(isObj(layer) && typeof layer["tileset"] === "string" ? layer["tileset"] : "");\n', ""),
diff --git a/src/project/load/read-project.ts b/src/project/load/read-project.ts
index 44988d8..ef628d7 100644
--- a/src/project/load/read-project.ts
+++ b/src/project/load/read-project.ts
@@ -1,3 +1,4 @@
+import { readShadow } from "../read/shadow.ts";
 import { readManifest, readMap, readSetup, readStage, readUnit, type ReadResult } from "../read/index.ts";
 import { mapEntryDrops, placementDrops } from "./drops.ts";
 import { budgetRows } from "./budgets.ts";
@@ -56,6 +57,11 @@ function warns(slice: Obj, project: Obj, maps: Readonly<Record<string, Doc>>, se
   const projectRev = project["catalogueRev"], settings = isObj(project["settings"]) ? project["settings"] : {}, advanced = settings["advancedRender"] === true, camera = isObj(settings["camera"]) ? settings["camera"] : {};
   if (!advanced && camera["pixelPerfect"] === false) rows.push(row("advancedRenderInactive", "info", "project.json#/project/settings/camera/pixelPerfect", "pixelPerfect"));
   rows.push(...(Object.hasOwn(settings, "tileSize") ? [] : [row("tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}')]));
+  for (const [id, meta] of Object.entries(isObj(project["assets"]) ? project["assets"] : {})) {
+    if (readShadow(meta).bad) {
+      rows.push(row("shadowInvalid", "warning", `project.json#/project/assets/${id}/shadow`));
+    }
+  }
   const known = new Set(list(slice["behaviours"]).filter(isObj).map((b) => b["id"]));
   const builtins = new Set<string>(); for (const b of list(slice["behaviours"])) if (isObj(b) && b["id"] === "effect") for (const preset of list(b["presets"])) if (isObj(preset) && typeof preset["id"] === "string") builtins.add(preset["id"]);
   const tiles = new Set<string>();
diff --git a/src/project/read/shadow.ts b/src/project/read/shadow.ts
new file mode 100644
index 0000000..ebd2d67
--- /dev/null
+++ b/src/project/read/shadow.ts
@@ -0,0 +1,34 @@
+/** A stored sprite shadow shape (project-format r43, CN-030): asset px from the resolved anchor (the foot), x right, y down. */
+export type ShadowShape = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
+export type ShadowRead = { readonly shapes: readonly ShadowShape[]; readonly bad: boolean };
+export const SPRITE_KIND = "sprite";
+const NO_SHADOW: ShadowRead = { shapes: [], bad: false };
+const ELLIPSE_ARITY = 5;
+const POLYGON_ARITY = 2;
+const POLYGON_MIN_POINTS = 3;
+const finite = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
+const point = (p: unknown): boolean => Array.isArray(p) && p.length === 2 && finite(p[0]) && finite(p[1]);
+function valid(entry: unknown): entry is ShadowShape {
+  if (!Array.isArray(entry)) {
+    return false;
+  }
+  if (entry[0] === "e") {
+    return entry.length === ELLIPSE_ARITY && entry.slice(1).every(finite) && (entry[3] as number) > 0 && (entry[4] as number) > 0;
+  }
+  return entry[0] === "p" && entry.length === POLYGON_ARITY && Array.isArray(entry[1]) && entry[1].length >= POLYGON_MIN_POINTS && entry[1].every(point);
+}
+/** The drawable shapes of an asset meta's `shadow`. `bad` is the `shadowInvalid` case: a skipped entry, a non-array value, or a non-empty list on a non-sprite. Absent, null and [] are no shadow and not bad. The value is never rewritten. */
+export function readShadow(meta: unknown): ShadowRead {
+  const raw = typeof meta === "object" && meta !== null ? (meta as Record<string, unknown>)["shadow"] : undefined;
+  if (raw === undefined || raw === null) {
+    return NO_SHADOW;
+  }
+  if (!Array.isArray(raw)) {
+    return { shapes: [], bad: true };
+  }
+  if ((meta as Record<string, unknown>)["kind"] !== SPRITE_KIND) {
+    return { shapes: [], bad: raw.length > 0 };
+  }
+  const shapes = raw.filter(valid);
+  return { shapes, bad: shapes.length !== raw.length };
+}
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index cd8cf29..92a98fd 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -11,6 +11,7 @@ export { SWAY_EDGE_PX, SWAY_LOOP, WIND_PX_PER_S, cycleFrames, scrollFrames, sway
 export { FOAM_PX, SHALLOW_PX, SHORE_DEFAULTS, SHORE_MAX, WAVE_GAP, shoreDistance, shoreFrames, type ShoreColours, type ShoreOpts } from "./water.ts";
 export { SEE_THROUGH_DEFAULT, createSeeThrough } from "./canopy.ts";
 export { ANIM_HINT, MOTION_CAP, SHORE_MS, bakeMotion, motionAt, motionCell, pickMotion, shoreSettings, type Motion, type MotionBake, type MotionCtx, type MotionPart, type Ramp, type ShoreNotice, type ShorePlan, type ShoreStyle } from "./motion.ts";
+export { SHADE, SHADOW_ID, contactOverlay, stampOf, type Shadow, type Stamp } from "./shadow.ts";
 export { BAKE_BUDGET, PLANS_MAX, createWorldMotion, type FrameSource, type ShoreMap, type WorldMotion, type WorldNote } from "./world-motion.ts";
 export { FX_PLAYER, clipEvents, clipPoints, crossed, frameStart, hitAt, nextChangeMs, ownLight, placeStep, pointAt, poseMs, startMs, stripNote, toTick, viewHitMs, type Box, type ClipEvent, type FxActor, type FxEvent, type FxNote, type FxPiece, type PointName, type PointTable, type Pt } from "./fx-player.ts";
 export { FEEL, mergeHolds, playerPx, shakeAt, shakeCam, shakeLen, shakePx, shiver, squashed, steadyUi, stopMs, warp, type Hold, type Kick, type Shake, type ShakeSetting } from "./feel.ts";
diff --git a/src/runtime/render/shadow.ts b/src/runtime/render/shadow.ts
new file mode 100644
index 0000000..515ce3e
--- /dev/null
+++ b/src/runtime/render/shadow.ts
@@ -0,0 +1,50 @@
+import type { Pixels } from "./bakes.ts";
+import type { Overlay } from "./types.ts";
+/** A sprite's shadow shape in asset px from the foot (project-format r43). The reader checks it; Render trusts it. */
+export type Shadow = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
+/** A shadow stamp: its pixels and the offset of its top-left from the foot, in whole px. */
+export type Stamp = { readonly pixels: Pixels; readonly ox: number; readonly oy: number };
+/** Strengths are engine constants, whole 32nds (DSK D4): the unit contact multiply is 12/32 in the shade ink. Not stored, not a setting. */
+export const SHADE = { contact32: 12, ink: [30, 20, 36], alphaPer32: 8, alphaMax: 255 } as const;
+export const SHADOW_ID = "shadow:";
+const NO_POINT: readonly [number, number] = [0, 0];
+function inside(s: Shadow, x: number, y: number): boolean {
+  if (s[0] === "e") {
+    return ((x - s[1]) / s[3]) ** 2 + ((y - s[2]) / s[4]) ** 2 <= 1;
+  }
+  let odd = false;
+  for (let i = 0, j = s[1].length - 1; i < s[1].length; j = i, i += 1) {
+    const [xi, yi] = s[1][i] ?? NO_POINT;
+    const [xj, yj] = s[1][j] ?? NO_POINT;
+    odd = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi ? !odd : odd;
+  }
+  return odd;
+}
+const corners = (s: Shadow): readonly (readonly [number, number])[] => (s[0] === "e" ? [[s[1] - s[3], s[2] - s[4]], [s[1] + s[3], s[2] + s[4]]] : s[1]);
+/** The union of the shapes as one multiply stamp: every pixel whose centre is inside a shape gets the shade ink at the contact alpha. No shapes gives null. */
+export function stampOf(shapes: readonly Shadow[]): Stamp | null {
+  const pts = shapes.flatMap(corners);
+  if (pts.length === 0) {
+    return null;
+  }
+  const xs = pts.map((p) => p[0]);
+  const ys = pts.map((p) => p[1]);
+  const ox = Math.floor(Math.min(...xs));
+  const oy = Math.floor(Math.min(...ys));
+  const w = Math.ceil(Math.max(...xs)) - ox;
+  const h = Math.ceil(Math.max(...ys)) - oy;
+  const data = new Uint8ClampedArray(w * h * 4);
+  const alpha = Math.min(SHADE.alphaMax, SHADE.contact32 * SHADE.alphaPer32);
+  for (let i = 0; i < w * h; i += 1) {
+    const x = ox + (i % w) + 0.5;
+    const y = oy + Math.floor(i / w) + 0.5;
+    if (shapes.some((s) => inside(s, x, y))) {
+      data.set([...SHADE.ink, alpha], i * 4);
+    }
+  }
+  return { pixels: { w, h, data }, ox, oy };
+}
+/** The contact overlay for one stamp: multiply, in fxGround (under the standing things), at the foot rounded to whole px. */
+export function contactOverlay(id: string, stamp: Stamp, foot: { readonly x: number; readonly y: number }): Overlay {
+  return { band: "fxGround", sheet: { id, columns: 1, fw: stamp.pixels.w, fh: stamp.pixels.h }, x: Math.round(foot.x) + stamp.ox, y: Math.round(foot.y) + stamp.oy, op: "multiply" };
+}
diff --git a/src/runtime/scene/world-scene.ts b/src/runtime/scene/world-scene.ts
index 4858511..a7596af 100644
--- a/src/runtime/scene/world-scene.ts
+++ b/src/runtime/scene/world-scene.ts
@@ -1,7 +1,7 @@
 import type { Notice } from "../../core/notice.ts";
-import { badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, FEEL, FX_PLAYER, frameAt, frameStart, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";
+import { SHADOW_ID, badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, FEEL, FX_PLAYER, frameAt, frameStart, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, contactOverlay, footAt, stampOf, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type Shadow, type Stamp, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";
 
-export type SceneAsset = { readonly sheet: Sheet; readonly clips?: readonly Clip[]; readonly tileProps?: Readonly<Record<string, { readonly anim?: string; readonly motion?: Motion | null }>>; readonly noMirror?: boolean; readonly box?: Box; readonly motion?: Motion | null; readonly styled?: boolean };
+export type SceneAsset = { readonly sheet: Sheet; readonly clips?: readonly Clip[]; readonly tileProps?: Readonly<Record<string, { readonly anim?: string; readonly motion?: Motion | null }>>; readonly noMirror?: boolean; readonly box?: Box; readonly motion?: Motion | null; readonly styled?: boolean; readonly shadow?: readonly Shadow[] };
 export type SceneLayer = { readonly tileset: string | null; readonly aboveUnits: boolean; readonly visible: boolean; readonly tiles: readonly (number | null)[] };
 export type SceneUnit = { readonly id: string; readonly sprite: string; readonly at: { readonly c: number; readonly r: number }; readonly offset: { readonly dx: number; readonly dy: number } | null; readonly facing: "N" | "E" | "S" | "W" | null; readonly alive: boolean; readonly action?: string };
 export type SceneObject = { readonly assetId: string; readonly at: { readonly c: number; readonly r: number }; readonly z?: number; readonly motion?: Motion | null };
@@ -14,6 +14,7 @@ export type SceneWorld = {
 export type SceneClock = { readonly tMs: number; readonly stepMs: number; readonly lite?: boolean; readonly reduce?: boolean; readonly shake?: ShakeSetting; readonly reduceFlashes?: boolean };
 export const NOTICES_MAX = 1024;
 export type SceneLink = { scene(world: SceneWorld, at?: SceneClock): RenderScene; readonly notices: readonly Notice[]; readonly fired: readonly LiveEvent[]; readonly views: Readonly<Record<string, number>>; pixels(id: string): Pixels | undefined; readonly shake: { readonly x: number; readonly y: number }; readonly lit: FxLit; readonly lagged: () => number };
+const AT_REST = { dx: 0, dy: 0 };
 const NO_OBJECTS: readonly SceneObject[] = [], NO_OVERLAYS: readonly Overlay[] = [], NO_LIT: FxLit = { lights: [] }; // one shared empty set, so a clockless frame keeps the plan cache (Ruling 6)
 
 export function pickClip(asset: SceneAsset, action: string, facing: SceneUnit["facing"]): { readonly clip?: Clip; readonly frame?: number; readonly flipX: boolean } {
@@ -76,6 +77,37 @@ function applyFeel(lags: Map<string, Lag>, base: readonly Standing[], world: Sce
 export function createSceneLink(source?: FrameSource): SceneLink {
   const notices: Notice[] = [], seen = new WeakSet<SceneAsset>(), bad = new WeakSet<Clip>(), prior = new Set<string>();
   const push = (row: Notice): void => { const k = `${row.code}\0${row.message}`; if (prior.has(k) || notices.length >= NOTICES_MAX) return; notices.push(row); };
+  const stamps = new Map<string, Stamp>();
+  const slots = new Map<string, { readonly id: string; readonly stamp: Stamp; readonly key: string }>();
+  let stampN = 0;
+  /** One contact shadow under each shown unit whose asset stores a sprite `shadow` (F3c-a): a cached stamp, multiplied in fxGround at the rounded foot. */
+  const contacts = (world: SceneWorld): Overlay[] => {
+    const out: Overlay[] = [];
+    for (const u of shown(world)) {
+      const shapes = world.assets[u.sprite]?.shadow;
+      if (shapes === undefined) {
+        continue;
+      }
+      let slot = slots.get(u.sprite);
+      const key = JSON.stringify(shapes);
+      if (slot === undefined || slot.key !== key) {
+        const stamp = stampOf(shapes);
+        if (stamp === null) {
+          continue;
+        }
+        if (slot !== undefined) {
+          stamps.delete(slot.id);
+        }
+        stampN += 1;
+        slot = { id: `${SHADOW_ID}${u.sprite}#${stampN}`, stamp, key };
+        slots.set(u.sprite, slot);
+        stamps.set(slot.id, stamp);
+      }
+      const shift = u.offset ?? AT_REST;
+      out.push(contactOverlay(slot.id, slot.stamp, footAt(u.at.c, u.at.r, world.tileW, world.tileH, shift.dx * world.tileW, shift.dy * world.tileH)));
+    }
+    return out;
+  };
   const live = createFxLive(), see = createSeeThrough(), frames = source ?? ((): undefined => undefined), wm = createWorldMotion(frames), lags = new Map<string, Lag>();
   let fired: LiveEvent[] = [], views: Record<string, number> = {}, last = Number.NEGATIVE_INFINITY, copied = 0, shakeNow = { x: 0, y: 0 }, litNow = NO_LIT, rampNow: ShoreStyle["ramps"], due = Infinity;
   let prev: { assets: SceneWorld["assets"]; layers: SceneWorld["layers"]; objects: readonly SceneObject[]; overlays: readonly Overlay[]; key: string; scene: RenderScene; reduce: boolean; style: SceneWorld["style"]; water: SceneWorld["waterTiles"] } | undefined;
@@ -99,7 +131,7 @@ export function createSceneLink(source?: FrameSource): SceneLink {
     if (evBad) push({ code: "clipEventInvalid", message: who(id, asset.sheet.id) }); if (ptBad) push({ code: "clipPointsInvalid", message: who(id, asset.sheet.id) }); if (capBad) push({ code: "clipEventsOverCap", message: who(id, asset.sheet.id) });
   };
   const link: SceneLink = {
-    notices, pixels: (id) => squashed(id, frames) ?? lookPixels(id, (a, f, w, h) => squashed(a, frames) ?? frames(a, f, w, h), rampNow) ?? wm.pixels(id), get fired() { return fired; }, get views() { return views; }, get shake() { return shakeNow; }, get lit() { return litNow; }, lagged: () => lags.size,
+    notices, pixels: (id) => squashed(id, frames) ?? lookPixels(id, (a, f, w, h) => squashed(a, frames) ?? frames(a, f, w, h), rampNow) ?? wm.pixels(id) ?? stamps.get(id)?.pixels, get fired() { return fired; }, get views() { return views; }, get shake() { return shakeNow; }, get lit() { return litNow; }, lagged: () => lags.size,
     scene(world, clock) {
       rampNow = world.style?.ramps;
       const reduce = clock?.reduce === true, finite = clock !== undefined && Number.isFinite(clock.tMs), raw = standings(world, wm, reduce), base = finite && clock !== undefined ? applyFeel(lags, raw, world, clock) : raw;
@@ -124,7 +156,8 @@ export function createSceneLink(source?: FrameSource): SceneLink {
       let tiles: readonly (number | null)[] | undefined, name: string | null = null; for (const layer of world.layers) if (layer.visible && !layer.aboveUnits && layer.tileset !== null) { tiles = layer.tiles; name = layer.tileset; }
       const ids = name === null || world.waterTiles === undefined ? undefined : world.waterTiles[name], kept = shore !== undefined && shore.tiles === tiles && shore.ids === ids && shore.style === world.style && shore.cols === world.cols && shore.rows === world.rows && shore.tileW === world.tileW && shore.tileH === world.tileH && shore.seed === world.mapSeed && shore.reduce === reduce ? shore.foam : undefined;
       const foam = kept ?? ((): Overlay[] => { const water = tiles !== undefined && ids !== undefined ? new Uint8Array(world.cols * world.rows) : null; if (water !== null && tiles !== undefined && ids !== undefined) { const wet = new Set(ids); for (let i = 0; i < water.length; i += 1) water[i] = wet.has(tiles[i] ?? -1) ? 1 : 0; } const next = world.style === undefined ? [] : wm.shore(water === null ? null : { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, water }, world.style, reduce); shore = { tiles, ids, style: world.style, cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, seed: world.mapSeed, reduce, foam: next }; return next; })();
-      const scene: RenderScene = { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, ground: built.ground, above: built.above, standing: fxStanding.length > 0 ? [...base, ...fxStanding] : base, overlays: foam.length === 0 && fxOverlays.length === 0 ? world.overlays : [...foam, ...world.overlays, ...fxOverlays], ...(fxDots.length > 0 ? { dots: fxDots } : {}), ...(wake !== undefined ? { dueMs: wake } : {}) };
+      const contact = contacts(world);
+      const scene: RenderScene = { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, ground: built.ground, above: built.above, standing: fxStanding.length > 0 ? [...base, ...fxStanding] : base, overlays: foam.length === 0 && fxOverlays.length === 0 && contact.length === 0 ? world.overlays : [...contact, ...foam, ...world.overlays, ...fxOverlays], ...(fxDots.length > 0 ? { dots: fxDots } : {}), ...(wake !== undefined ? { dueMs: wake } : {}) };
       prev = { assets: world.assets, layers: world.layers, objects, overlays, key, scene, reduce, style: world.style, water: world.waterTiles }; take(); return see(scene, world.seeThroughCanopy);
     },
   };
diff --git a/tests/FLOOR b/tests/FLOOR
index 2d14433..97dc468 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1326
+1339
diff --git a/tests/tools/f3c-a.test.ts b/tests/tools/f3c-a.test.ts
new file mode 100644
index 0000000..67e3901
--- /dev/null
+++ b/tests/tools/f3c-a.test.ts
@@ -0,0 +1,127 @@
+import assert from "node:assert/strict";
+import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
+import { test } from "node:test";
+import { readProject } from "../../src/project/load/index.ts";
+import { readShadow } from "../../src/project/read/shadow.ts";
+import { SHADE, SHADOW_ID, buildDrawList, fitView, snapCamera, stampOf, type Overlay, type Shadow } from "../../src/runtime/render/index.ts";
+import { createSceneLink, type SceneAsset, type SceneUnit, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
+import { assetOf } from "../../tools/play-stage/art.ts";
+import { A32, INK, shade } from "../../tools/f3c-trial/sun.ts";
+import { filesIn, OUT, packTemplate, ROOT } from "../../tools/project/pack-template.ts";
+type Obj = Record<string, unknown>;
+const load = (rel: string): unknown => JSON.parse(readFileSync(join(ROOT, rel), "utf8"));
+const MANIFEST = load("tools/art-bake/pack-manifest.json") as { assets: Obj[] };
+const files = Object.fromEntries(filesIn(OUT).filter((p) => p.endsWith(".json")).map((p) => [p.slice(OUT.length + 1), load(p)]));
+const metas = (): Record<string, Obj> => ((files["project.json"] as Obj)["project"] as { assets: Record<string, Obj> }).assets;
+const CELL = { w: 32, h: 32, from: "settings" } as const;
+const must = <T>(v: T): NonNullable<T> => {
+  assert.ok(v !== undefined && v !== null);
+  return v;
+};
+const ELLIPSE: Shadow = ["e", 0, -0.3, 7, 2.4];
+const unit = (id: string, over: Partial<SceneUnit> = {}): SceneUnit => ({ id, sprite: "hero", at: { c: 3, r: 2 }, offset: null, facing: "S", alive: true, action: "idle", ...over });
+const hero = (shadow?: readonly Shadow[]): SceneAsset => ({ sheet: { id: "hero", columns: 1, fw: 36, fh: 48, anchor: { x: 18, y: 46, units: "px" } }, ...(shadow === undefined ? {} : { shadow }) });
+const world = (over: Partial<SceneWorld> = {}): SceneWorld => ({ cols: 8, rows: 6, tileW: 32, tileH: 32, mapSeed: 1, assets: { hero: hero([ELLIPSE]) }, layers: [], units: [unit("a")], objects: [], overlays: [], ...over });
+
+test("F3c-a reader: bad entries are skipped, a non-array or a non-empty tileset value is ignored, and each gives shadowInvalid once per asset; absent, null and [] are fine (CN-030)", () => {
+  const sprite = (shadow: unknown, kind = "sprite"): unknown => ({ kind, shadow });
+  const rows: [unknown, number, boolean][] = [[undefined, 0, false], [null, 0, false], [[], 0, false], [[ELLIPSE, ["p", [[0, 0], [4, 0], [4, 3]]]], 2, false], [[ELLIPSE, ["e", 0, 0, 0, 2], ["e", 0, 0, 3, -1], ["e", 0, 0, 3], ["e", 0, 0, 3, Infinity], ["e", 0, 0, 3, 0], ["e", 0, 0, 3, 2, 1], ["x", 1], ["p", [[0, 0], [4, 0]]], ["p", [[0, 0], [4, 0], [4]]], ["p", [[0, 0], [4, 0], [4, 3, 1]]], "e"], 1, true], ["round", 0, true]];
+  for (const [value, kept, bad] of rows) {
+    const read = readShadow(sprite(value));
+    assert.deepEqual([read.shapes.length, read.bad], [kept, bad], JSON.stringify(value));
+  }
+  assert.deepEqual([readShadow(sprite([ELLIPSE], "tileset")), readShadow(sprite([], "tileset")), readShadow(sprite([ELLIPSE], "image")).bad], [{ shapes: [], bad: true }, { shapes: [], bad: false }, true]);
+  const project = structuredClone(files) as Record<string, { project: { assets: Record<string, Obj> } }>;
+  const ids = Object.keys(metas()).sort();
+  for (const [i, shadow] of [[ELLIPSE], 5, [["e", 0, 0, -1, 2]]].entries()) {
+    Object.assign(must(must(project["project.json"]).project.assets[must(ids[i + 1])]), { shadow });
+  }
+  const bad = readProject(project as never).report.filter((r) => r.code === "shadowInvalid");
+  assert.deepEqual(bad.map((r) => [r.severity, r.path.split("/").slice(-2).join("/")]), [["warning", `${ids[2]}/shadow`], ["warning", `${ids[3]}/shadow`]]);
+});
+
+test("F3c-a import: every sprite row of the template stores its manifest shadow times k, unrounded (k missing = 1), the tileset stores none, and the stored list reads clean (r43)", () => {
+  const stored = metas();
+  const times = (k: number) => (s: unknown[]): unknown[] => (s[0] === "e" ? ["e", ...(s.slice(1) as number[]).map((v) => v * k)] : ["p", (s[1] as number[][]).map((pt) => pt.map((v) => v * k))]);
+  for (const row of MANIFEST.assets) {
+    const meta = Object.values(stored).find((m) => `pack/${String(m["name"])}.png` === row["file"]);
+    const k = typeof row["k"] === "number" ? row["k"] : 1;
+    assert.deepEqual(meta?.["shadow"], row["kind"] === "sprite" ? (row["shadow"] as unknown[][]).map(times(k)) : undefined, String(row["file"]));
+    assert.equal(readShadow(meta).bad, false);
+  }
+  assert.equal(Object.values(stored).filter((m) => Array.isArray(m["shadow"])).length, 9);
+});
+
+test("F3c-a stamp: the knight's ellipse is a 14 × 6 multiply stamp in the shade ink at 12/32, and equals the F3c-T shade() raster for the same caster (pixel-centre rule)", () => {
+  const stamp = must(stampOf([ELLIPSE]));
+  assert.deepEqual([stamp.ox, stamp.oy, stamp.pixels.w, stamp.pixels.h], [-7, -3, 14, 6]);
+  assert.equal(SHADE.contact32, A32.contact);
+  assert.deepEqual([...SHADE.ink], [...INK.shade]);
+  const house: Shadow = ["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]];
+  const tri: Shadow = ["p", [[0, 0], [4, 0], [4, 3]]];
+  for (const shapes of [[ELLIPSE], [tri], [house], [tri, ELLIPSE]]) {
+    const made = must(stampOf(shapes));
+    const ref = shade([{ x: 100, y: 100, k: 1, shapes, a32: A32.contact }], 100 + made.ox, 100 + made.oy, made.pixels.w, made.pixels.h);
+    assert.deepEqual([...made.pixels.data], [...ref.data], JSON.stringify(shapes));
+  }
+  assert.deepEqual([...stamp.pixels.data.slice(0, 4)], [0, 0, 0, 0]);
+  assert.equal(stampOf([]), null);
+});
+
+test("F3c-a scene: a shown unit with a stored shadow gets one fxGround multiply overlay at its rounded foot, served by link.pixels; no shadow, no overlay; dead units get none; the same shapes reuse one stamp", () => {
+  const link = createSceneLink(), over: Overlay = { band: "fxGround", sheet: { id: "mark", columns: 1, fw: 32, fh: 24 }, x: 0, y: 0 };
+  const w = world({ tileH: 24, overlays: [over], units: [unit("a"), unit("b", { at: { c: 5, r: 3 }, offset: { dx: 0.52, dy: 0.5 } }), unit("c", { alive: false })] });
+  const sc = link.scene(w), [a, b] = sc.overlays;
+  assert.deepEqual([sc.overlays.length, sc.overlays[2]], [3, over]);
+  assert.deepEqual([a?.band, a?.op, a?.x, a?.y, b?.x, b?.y], ["fxGround", "multiply", 3 * 32 + 16 - 7, 3 * 24 - 3, 193 - 7, 4 * 24 + 12 - 3]);
+  assert.ok(a !== undefined && a.sheet.id.startsWith(SHADOW_ID) && a.sheet.id === b?.sheet.id);
+  const made = link.pixels(must(a).sheet.id);
+  assert.deepEqual([made?.w, made?.h, link.pixels("shadow:none")], [14, 6, undefined]);
+  assert.equal(createSceneLink().scene(world({ assets: { hero: hero() } })).overlays.length, 0);
+  assert.equal(createSceneLink().scene(world({ assets: { hero: hero([]) } })).overlays.length, 0);
+  const list = buildDrawList(sc, fitView(256, 192, 1, 32, 24), snapCamera(0, 0, 1), 0, 10);
+  assert.deepEqual(list.cmds.filter((c) => c.op === "multiply").map((c) => [c.band, c.sw, c.sh]), [["fxGround", 14, 6], ["fxGround", 14, 6]]);
+  const seen = list.cmds.findIndex((c) => c.op === "multiply"), body = list.cmds.findIndex((c) => c.sheet === "hero");
+  assert.ok(seen >= 0 && seen < body);
+});
+
+test("F3c-a play stage: assetOf carries only the readable shapes of a sprite's stored shadow, and nothing for a tileset or a bad value", () => {
+  const meta = (extra: Obj): unknown => ({ name: "k", kind: "sprite", frame: { w: 36, h: 48 }, anchor: { x: 18, y: 46, units: "px" }, ...extra });
+  assert.deepEqual(assetOf(meta({ shadow: [ELLIPSE, ["e", 0, 0, 0, 1]] }), "s", 36, 48, CELL)?.shadow, [ELLIPSE]);
+  assert.equal(assetOf(meta({}), "s", 36, 48, CELL)?.shadow, undefined);
+  assert.equal(assetOf(meta({ shadow: 3 }), "s", 36, 48, CELL)?.shadow, undefined);
+  assert.equal(assetOf({ name: "t", kind: "tileset", tile: { w: 32, h: 32 }, shadow: [ELLIPSE] }, "t", 64, 64, CELL)?.shadow, undefined);
+});
+
+test("F3c-a import: a polygon is scaled by its row's k like an ellipse, and the generator refuses a sprite row whose shadow has a bad shape, naming the file (CN-030)", () => {
+  const root = mkdtempSync(join(tmpdir(), "f3ca-"));
+  cpSync(join(ROOT, "tools/art-bake"), join(root, "tools/art-bake"), { recursive: true });
+  cpSync(join(ROOT, "fixtures/demo.tileproj"), join(root, "fixtures/demo.tileproj"), { recursive: true });
+  const path = join(root, "tools/art-bake/pack-manifest.json");
+  const manifest = JSON.parse(readFileSync(path, "utf8")) as { assets: Obj[] };
+  must(manifest.assets.find((row) => row["file"] === "pack/house-red-32.png"))["k"] = 2;
+  writeFileSync(path, JSON.stringify(manifest));
+  const made = JSON.parse(must(packTemplate(root).get(`${OUT}/project.json`)).toString()) as { project: { assets: Record<string, Obj> } };
+  const house = must(Object.values(made.project.assets).find((m) => m["name"] === "house-red-32"));
+  assert.deepEqual(house["shadow"], [["p", [[70, -92], [82, -84], [82, 8], [-52, 8], [-60, 4], [70, 4]]]]);
+  must(manifest.assets.find((row) => row["file"] === "pack/knight-32.png"))["shadow"] = [["e", 0, 0, 0, 2]];
+  writeFileSync(path, JSON.stringify(manifest));
+  assert.throws(() => packTemplate(root), /pack\/knight-32\.png: bad shadow/);
+  rmSync(root, { recursive: true });
+});
+
+test("F3c-a cache bound (Law 13): 1000 reloads of one link, each with a fresh hero asset whose shadow is the same, leave at most 1 served shadow:hero#n id; a changed shadow replaces it and the old id serves nothing", () => {
+  const link = createSceneLink(), RELOADS = 1000, IDS = 1010;
+  const served = (): string[] => Array.from({ length: IDS }, (_, i) => `${SHADOW_ID}hero#${i + 1}`).filter((id) => link.pixels(id) !== undefined);
+  const reload = (shadow: readonly Shadow[]): string => must(link.scene(world({ assets: { hero: hero(shadow) } })).overlays[0]).sheet.id;
+  const first = reload([ELLIPSE]);
+  for (let i = 1; i < RELOADS; i += 1) {
+    assert.equal(reload([ELLIPSE]), first);
+  }
+  assert.deepEqual(served(), [first]);
+  const next = reload([["e", 0, -0.3, 9, 3]]);
+  assert.notEqual(next, first);
+  assert.deepEqual([served(), link.pixels(first)], [[next], undefined]);
+});
diff --git a/tools/play-stage/art.ts b/tools/play-stage/art.ts
index d97b05e..f540543 100644
--- a/tools/play-stage/art.ts
+++ b/tools/play-stage/art.ts
@@ -1,6 +1,7 @@
 import type { Pixels } from "../../src/runtime/render/bakes.ts";
 import type { Anchor, Clip } from "../../src/runtime/render/types.ts";
 import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
+import { readShadow } from "../../src/project/read/shadow.ts";
 import { TILE } from "./load.ts";
 type Obj = Record<string, unknown>;
 export type Cell = { readonly w: number; readonly h: number; readonly from: "map" | "settings" | "fallback" };
@@ -41,7 +42,8 @@ export function assetOf(meta: unknown, id: string, w: number, h: number, cell: C
   if ((grid["margin"] ?? 0) !== 0 || (grid["spacing"] ?? 0) !== 0 || meta["layout"] === "packed" || fw > w || fh > h || columns * fw > w) return null;
   const clips = clipsOf(meta, columns * rows), props = Object.fromEntries(Object.entries(tiled && isObj(meta["tileProps"]) ? meta["tileProps"] : {}).flatMap(([k, p]) => (/^\d+$/.test(k) && isObj(p) && typeof p["anim"] === "string" ? [[k, { anim: p["anim"] }]] : []))), anchor = isObj(meta["anchor"]) ? meta["anchor"] : {}, units = anchor["units"];
   const at: { readonly anchor: Anchor } | Record<string, never> = !tiled && typeof anchor["x"] === "number" && typeof anchor["y"] === "number" && (units === "px" || units === "norm") ? { anchor: { x: anchor["x"], y: anchor["y"], units } } : {};
-  return { sheet: { id, columns, fw, fh, ...at }, ...(clips.length > 0 ? { clips } : {}), ...(Object.keys(props).length > 0 ? { tileProps: props } : {}) };
+  const shadow = readShadow(meta).shapes;
+  return { sheet: { id, columns, fw, fh, ...at }, ...(shadow.length > 0 ? { shadow } : {}), ...(clips.length > 0 ? { clips } : {}), ...(Object.keys(props).length > 0 ? { tileProps: props } : {}) };
 }
 /** Today's TILE-px placeholder art, nearest-neighbour to the cell (frame by frame, as frames are TILE wide). Same pixels at TILE. */
 export function sized(get: (id: string) => Pixels | undefined, cell: Cell): (id: string) => Pixels | undefined {
diff --git a/tools/project/pack-template.ts b/tools/project/pack-template.ts
index 4be9946..1c4de2b 100644
--- a/tools/project/pack-template.ts
+++ b/tools/project/pack-template.ts
@@ -3,6 +3,7 @@ import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "n
 import { dirname, join } from "node:path";
 import { fileURLToPath } from "node:url";
 import { retile } from "../../src/editor/stage/retile.ts";
+import { readShadow } from "../../src/project/read/shadow.ts";
 type Obj = Record<string, unknown>;
 /** The F3b demo template: the fixture demo plus the ART2 pack (DSK A1–A3; project-format r42 D2, D3). Writes only the files listed by `packTemplate`. */
 export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
@@ -11,6 +12,7 @@ export const OUT = "data/templates/demo.tileproj";
 const PACK = "tools/art-bake";
 const MAP = "maps/map_01JDAM00000000000000000001.json";
 const CREDIT = { author: "RaiKynn", license: "LicenseRef-TileEngine-Own", source: "own, procedural", aiGenerated: false };
+const ROW_K_MISSING = 1;
 const KNOWN: readonly string[] = ["ground-32", "oak-400-32", "oak-417-32", "house-red-32", "knight-32", "archer-32", "cleric-32", "villager-32", "merchant-32", "wolf-32"];
 const PAINT: Readonly<Record<string, string>> = { grass: "floor", pond: "water", rock: "wall-block" };
 const UNITS: Readonly<Record<string, string>> = { "units/unit_01JDAN00000000000000000001.json": "knight-32", "units/unit_01JDAN00000000000000000002.json": "archer-32", "units/unit_01JDAN00000000000000000003.json": "cleric-32", "units/unit_01JDAN00000000000000000004.json": "wolf-32", "units/unit_01JDAN00000000000000000005.json": "villager-32", "units/unit_01JDAN00000000000000000007.json": "merchant-32" };
@@ -48,6 +50,13 @@ function anim(clips: readonly unknown[], at: number, frames: number, logic: stri
   need(isObj(clip) && typeof clip["name"] === "string", `no ${frames}-frame clip starts at ${at}`);
   return { logic, anim: clip["name"] };
 }
+/** r43 import (CN-030): a sprite row's shadow shapes with every number times the row's k, unrounded. A row with no k (unit rows) uses ROW_K_MISSING. A bad shape is refused. */
+function shadowOf(row: Obj): unknown[] {
+  const read = readShadow({ kind: row["kind"], shadow: row["shadow"] });
+  need(!read.bad, `${String(row["file"])}: bad shadow`);
+  const k = typeof row["k"] === "number" ? row["k"] : ROW_K_MISSING;
+  return read.shapes.map((s) => (s[0] === "e" ? ["e", s[1] * k, s[2] * k, s[3] * k, s[4] * k] : ["p", s[1].map(([x, y]) => [x * k, y * k])]));
+}
 function asset(root: string, row: unknown): readonly [string, Obj, Buffer] {
   need(isObj(row) && typeof row["file"] === "string" && KNOWN.includes(stem(row["file"])), `unknown manifest row ${String(isObj(row) ? row["file"] : row)}`);
   const name = stem(row["file"]), png = readFileSync(join(root, PACK, row["file"]));
@@ -56,7 +65,7 @@ function asset(root: string, row: unknown): readonly [string, Obj, Buffer] {
   need(row["kind"] === "tileset" || row["kind"] === "sprite", `${name}: kind ${String(row["kind"])}`);
   const tiles = (): Obj => ({ tile: row["tile"], grid: row["grid"], tileProps: props(row), clips: row["clips"] });
   const frame = isObj(row["tile"]) ? row["tile"] : { w: row["w"], h: row["h"] };
-  const sprite = { frame, ...(row["grid"] === undefined ? {} : { grid: row["grid"] }), anchor: row["anchor"], ...(row["clips"] === undefined ? {} : { clips: row["clips"] }), ...(row["noMirror"] === undefined ? {} : { noMirror: row["noMirror"] }) };
+  const sprite = { frame, ...(row["grid"] === undefined ? {} : { grid: row["grid"] }), anchor: row["anchor"], ...(row["shadow"] === undefined ? {} : { shadow: shadowOf(row) }), ...(row["clips"] === undefined ? {} : { clips: row["clips"] }), ...(row["noMirror"] === undefined ? {} : { noMirror: row["noMirror"] }) };
   return [`asset_${sha(png).slice(0, 16)}`, { ...head, ...(row["kind"] === "tileset" ? tiles() : sprite) }, png];
 }
 export function packTemplate(root: string = ROOT): Map<string, Buffer> {
```
