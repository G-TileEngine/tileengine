# Step AR-1a r1: stone-lantern@2 (Pagoda) starter, and retire stone-lantern@1 from the starters

- **Step id:** `step-ar-1a` (Phase 1c.4 slice `AR-1a`, Non-UI, ChatA only)
- **Branch:** `step/ar-1a-r1-chatA`
- **Hand-back:** `handback/step-ar-1a/r1/HANDBACK.md` (plus `changed-files.txt` and `stat.txt`)
- **Base:** `origin/main` `3884ef61283cf568e067102fca5249b0fe5f130f` (`FLOOR 1781`), or the docs-only commit that added `docs/maker/steps/step-ar-1a.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-ar-1a.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add `stone-lantern@2` (Stone Lantern (Pagoda)) as a starter in two byte-identical copies, and retire `stone-lantern@1` from the starter list while keeping `data/recipes/stone-lantern@1.json` as a test fixture. Data, `tools/project/pack-template.ts` and tests only; no `src/` edit.

Plan row 8 (`docs/maker/phase-1c4-slice-plan.md` line 35), word for word:

> | 8 | AR-1a | Non-UI. Add `stone-lantern@2` (Pagoda) as a starter: data plus starter wiring, per the A2-1k precedent `4ed219e`. Source: `share/lantern-crate-roll4-v2/stone-lantern@2.json`, one-op-per-line copy in `ea102-lantern-refresh/`; the kit pins its sha. Ship two copies, `data/recipes/stone-lantern@2.json` and `data/templates/demo.tileproj/recipes/stone-lantern@2.json`, in the one-op-per-line shipped format with no JSON compaction (ART-R5). Retire `stone-lantern@1` from the starters per ART-R2: remove its demo copy and its lines in `tools/project/pack-template.ts`, update the starter list (`tests/tools/m1-1e-starter.test.ts` line 37) and the pack count (`tests/tools/f3b-pack.test.ts` line 48), keep `data/recipes/stone-lantern@1.json` as a test fixture, and change the A2-1k equality check (`tests/art/a2-1k-roll4-vary.test.ts` lines 136–137) to pin the `data/recipes` file bytes. No golden changes. Lint 100 and Roll 4 4/4 keepers. Size about 300–340 lines. Visual check of `stone-lantern@2` (Pagoda): Sketchbook view plus a baked thumbnail at 390×844 and 360×800. | A2-1n merged |

Plan note 10 (`docs/maker/phase-1c4-slice-plan.md` line 72), word for word:

> 10. **stone-lantern@1 (EA ruling ART-R2):** retire it from the starter list in AR-1a: remove the demo copy and its `tools/project/pack-template.ts` lines, and update the starter list (`tests/tools/m1-1e-starter.test.ts` line 37) and the pack count (`tests/tools/f3b-pack.test.ts` line 48). Keep `data/recipes/stone-lantern@1.json` as a test fixture, so its goldens and file-based tests keep working. Change the A2-1k equality check (`tests/art/a2-1k-roll4-vary.test.ts` lines 136–137) to pin the `data/recipes` file bytes instead of demo equality. No golden changes.

Plan note 13 (ART-R5, line 75): each starter recipe ships in two copies (`data/recipes/` plus the demo template, in the one-op-per-line shipped format), and no JSON compaction.

Specs on main: `docs/maker/phase-1c4-slice-plan.md` (row 8, notes 10 and 13), `docs/maker/phase-1c4-checklist.md` (AR-1a row and AR-1a gates).

Bump `tests/FLOOR` from `1781` to `1782` (1 new test).

## Source and format

- `share/lantern-crate-roll4-v2/stone-lantern@2.json`: sha256 `d4aeacdcf8688f5b375b613bcb8d4ceeab1861c698a3fda60e343517eb843128`, 1761 lines, fully expanded JSON.
- `share/ea102-lantern-refresh/stone-lantern@2.json`: sha256 `98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1`, 140 lines, one op per line.
- **The two sources do not match byte for byte** (they first differ at byte 1058, line 75). They parse to the same JSON (deep-equal), so the difference is formatting only.
- **Ship the one-op-per-line copy unchanged**, pinned to sha256 `98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1`. Both shipped copies must equal those bytes.
- Format note: in the ea102 copy the header fields (`size`, `foot`, `materials`, `params`, `vary`, `finish`) are expanded over several lines, and ops are written `{"op": ...` without inner spaces. The shipped `stone-lantern@1` writes header fields on one line and ops as `{ "op": ...`. Both are one op per line and neither is compacted. See proposed ruling AR-1a-R2.

## Line numbers checked on `3884ef61`

- `tests/tools/m1-1e-starter.test.ts` line 37: starter list. Still line 37.
- `tests/tools/f3b-pack.test.ts` line 48: `assert.equal(made.size, 20);`. Still line 48. **No change needed:** the pack swaps `stone-lantern@1` for `stone-lantern@2`, so the count stays 20.
- `tests/art/a2-1k-roll4-vary.test.ts` lines 136–137 on base: test title line 136, demo-equality assertion line 137. Still correct on base.
- `tools/project/pack-template.ts` lines 91–94: the `stone-lantern@1` copy block.

## Changes

- Add `data/recipes/stone-lantern@2.json` and `data/templates/demo.tileproj/recipes/stone-lantern@2.json`, both the ea102 bytes.
- Delete `data/templates/demo.tileproj/recipes/stone-lantern@1.json`.
- `tools/project/pack-template.ts` lines 91–94: copy `data/recipes/stone-lantern@2.json` to `recipes/stone-lantern@2.json` instead of `stone-lantern@1`.
- `tests/tools/m1-1e-starter.test.ts` line 37: starter list becomes `["recipes/moss-crate@1.json", "recipes/stone-lantern@2.json"]`.
- `tests/art/a2-1k-roll4-vary.test.ts`: replace `DEMO_LANTERN` with `LANTERN_SHA` (`a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8`, the sha256 of `data/recipes/stone-lantern@1.json`), add `import { createHash } from "node:crypto";`, and pin the `data/recipes` file bytes. After the import, the check is on line 138.
- `tests/tools/sb-1b-roll-ref.test.ts` line 16 and `tests/tools/sb-1r-ref-row.test.ts` line 11: their `demoFiles()` read the demo copy of `stone-lantern@1`, which this slice removes. Read the kept fixture `data/recipes/stone-lantern@1.json` instead (same bytes, sha256 `a589f9b4…c6f8`). See proposed ruling AR-1a-R1.
- `tests/tools/ar-1a-pagoda.test.ts` (new, 1 test): both copies pinned to the source sha, one op per line, lint score 100, Roll 4 4/4 keepers with no reasons, pack has `stone-lantern@2` and not `stone-lantern@1`, and `data/recipes/stone-lantern@1.json` bytes unchanged.

## Demo map placement

No demo map placement references `stone-lantern@1`. The packed demo map places two oaks, the house and `moss-crate@1` only. `stone-lantern@1` was shipped in the demo template as a starter recipe file, not placed. Removing it does not change demo-map bakes: `objectsWithRecipes` gives 4 objects and 1 recipe asset `recipe:["moss-crate@1",null,null,32]` 19x27 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, identical before and after.

## Proposed rulings (for EA; already applied in the trial tree)

- **AR-1a-R1 (proposed):** `tests/tools/sb-1b-roll-ref.test.ts` and `tests/tools/sb-1r-ref-row.test.ts` load `stone-lantern@1` from `data/recipes/stone-lantern@1.json` instead of the removed demo copy. The bytes are identical, so the tests keep checking the same recipe.
- **AR-1a-R2 (proposed):** accept the ea102 one-op-per-line copy byte for byte as the shipped format, even though its header layout and inner spacing differ from `stone-lantern@1`. Reformatting it would change the pinned sha.

## Measured results (EA trial on `3884ef61`)

- `stone-lantern@2`: lint score 100, `ok: true`, no warn or fail (default kind and `prop`). Roll 4 (`rollVariants(doc, undefined, undefined, 32)`, the A2-1n gate): K[] K[] K[] K[], 4 distinct candidates. Bake 23x30, sha256 `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242`.
- `stone-lantern@1` from `data/recipes/`: lint 100, Roll 4 K[] K[] K[] K[`paletteCount`], unchanged.
- Goldens: the 24 BG-1a fixture bakes, `moss-crate@1` and `stone-lantern@1` at tiles 32 and 48, default seed and seeds 0, 1, 7, plus file bytes, are identical before and after. `tests/tools/golden/` unchanged. Demo-map bakes identical.
- Visual check, headless Chrome DPR 3, new Demo project, More, Bake Sketchbook, pick "Stone Lantern (Pagoda)", 4x, Roll 4: the picker lists only `moss-crate@1` and `stone-lantern@2`; the Pagoda draws cleanly; all 4 Roll 4 candidates show keeper; no page scroll; 0 console errors. The recipe button truncates the long name to "Stone Lantern (Pago…" at both widths (cosmetic, existing button behaviour).

## Files

| File | Delta | Blob SHA (trial) |
| --- | --- | --- |
| `data/recipes/stone-lantern@2.json` (new) | +140 −0 | `72d3f5e67c69bacb2e98850b9ea584050d811dd1` |
| `data/templates/demo.tileproj/recipes/stone-lantern@1.json` (deleted) | +0 −28 | — |
| `data/templates/demo.tileproj/recipes/stone-lantern@2.json` (new) | +140 −0 | `72d3f5e67c69bacb2e98850b9ea584050d811dd1` |
| `tests/FLOOR` | +1 −1 | `30161eb2aec89848323372c57f421a31a9004a08` |
| `tests/art/a2-1k-roll4-vary.test.ts` | +3 −2 | `37f28ee7439cf14608fe63a2deaf6f07410db6e7` |
| `tests/tools/ar-1a-pagoda.test.ts` (new) | +24 −0 | `69bde4008c724eea251835879f1e40cf42755926` |
| `tests/tools/m1-1e-starter.test.ts` | +1 −1 | `ab06ba833888dea6dd069a64b7fce625d5eaa62a` |
| `tests/tools/sb-1b-roll-ref.test.ts` | +1 −1 | `6d805f41459bd3bc5fa52efdea75573c6afe9580` |
| `tests/tools/sb-1r-ref-row.test.ts` | +1 −1 | `330b316f596a83bce79787f9ab0f0a6915702388` |
| `tools/project/pack-template.ts` | +2 −2 | `fdeb4cbb1cf2e75b33d2e45924202c18bdad9afa` |

## Out of scope / do not touch

- `stone-lantern-kasuga@1` (AR-1b) and `moss-crate@2` (AR-1c).
- Do not edit `src/`, including `src/art`. This slice does not edit `src/art`, so no A2-1k gate or phone rows are required; the demo-map and golden checks above are recorded anyway.
- Do not edit `data/recipes/stone-lantern@1.json`, `data/recipes/moss-crate@1.json`, goldens, fixtures, play-stage modules, or docs. Docs changes go in a separate CoS docs push.
- Do not reformat or compact the recipe JSON.
- `tests/tools/f3b-pack.test.ts` line 48 stays `made.size, 20`.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe`, `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`, `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`, `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`, `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`, `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`.

**Done means:**

- `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-ar-1a.md)"` <= 400 hard cap (target <= 350; EA trial: 349 changed lines, `+313 -36`).
- `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0 (430 modules, 0 violations).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1782 pass / 0 fail`, `FLOOR 1782`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/tools/ar-1a-pagoda.test.ts tests/tools/m1-1e-starter.test.ts tests/tools/f3b-pack.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1r-ref-row.test.ts tests/art/a2-1k-roll4-vary.test.ts tests/art/a2-1n-roll4-gate.test.ts` passes (`34 pass / 0 fail`).
- Both `stone-lantern@2` copies have sha256 `98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1`; lint 100; Roll 4 4/4 keepers.
- `data/recipes/stone-lantern@1.json` kept with sha256 `a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8`; demo copy removed; starter list and pack count (20) match ART-R2.
- All existing bake goldens, the 24 BG-1a fixture bakes, the v1 crate and `stone-lantern@1` bytes, and the demo-map bakes byte-identical.
- b2s smoke: `37 ok`, `SMOKE PASS`, check 11 at 0 resizes. f4b1 smoke: `14 ok`, `SMOKE PASS`.
- Visual check of `stone-lantern@2`: Sketchbook view plus baked thumbnail at 390×844 and 360×800.
- 7/7 permanent pins unchanged.
- Branch `step/ar-1a-r1-chatA`. Never push to main.

## Reference diff (EA trial tree (git write-tree) `404371122ef8ac7579072c3510e953daa987ddab`, on base `3884ef61`)

```diff
diff --git a/data/recipes/stone-lantern@2.json b/data/recipes/stone-lantern@2.json
new file mode 100644
index 0000000..72d3f5e
--- /dev/null
+++ b/data/recipes/stone-lantern@2.json
@@ -0,0 +1,140 @@
+{
+  "kind": "art-recipe",
+  "formatVersion": 2,
+  "id": "stone-lantern",
+  "version": 2,
+  "name": "Stone Lantern (Pagoda)",
+  "size": {
+    "w": 23,
+    "h": 30
+  },
+  "foot": [
+    11,
+    28
+  ],
+  "shadow": "auto",
+  "materials": {
+    "stone": "stone",
+    "warm": "glow",
+    "cool": "glass",
+    "rose": "petal_pink",
+    "moss": "leaf"
+  },
+  "params": {
+    "height": {
+      "type": "int",
+      "default": 1,
+      "min": 0,
+      "max": 2
+    },
+    "eave": {
+      "type": "int",
+      "default": 1,
+      "min": 0,
+      "max": 1
+    },
+    "tint": {
+      "type": "int",
+      "default": 0,
+      "min": 0,
+      "max": 2
+    },
+    "moss": {
+      "type": "int",
+      "default": 1,
+      "min": 0,
+      "max": 2
+    }
+  },
+  "vary": {
+    "params": {
+      "height": [
+        0,
+        2
+      ],
+      "eave": [
+        0,
+        1
+      ],
+      "tint": [
+        0,
+        2
+      ],
+      "moss": [
+        0,
+        2
+      ]
+    },
+    "shift": 1
+  },
+  "finish": {
+    "selout": true,
+    "outline": "ink"
+  },
+  "ops": [
+    {"op": "rect", "id": "glow_w", "role": "trim", "mat": "$warm", "x": 9, "y": 17, "w": 5, "h": 6, "shade": {"kind": "flat", "step": 2}, "when": {"param": "tint", "eq": 0}},
+    {"op": "rect", "id": "glow_c", "role": "trim", "mat": "$cool", "x": 9, "y": 17, "w": 5, "h": 6, "shade": {"kind": "flat", "step": 4}, "when": {"param": "tint", "eq": 1}},
+    {"op": "rect", "id": "glow_r", "role": "trim", "mat": "$rose", "x": 9, "y": 17, "w": 5, "h": 6, "shade": {"kind": "flat", "step": 2}, "when": {"param": "tint", "eq": 2}},
+    {"op": "rect", "id": "h0_plinth", "role": "body", "mat": "$stone", "x": 5, "y": 25, "w": 13, "h": 4, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_plinth_r", "role": "body", "mat": "$stone", "x": 13, "y": 25, "w": 5, "h": 4, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_plinth_lip", "role": "body", "mat": "$stone", "at": {"of": "h0_plinth", "anchor": "topCenter", "dx": -5, "dy": -1}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_arch", "role": "body", "mat": "$stone", "x": 10, "y": 27, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h0_plinth", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h0_plinth", "anchor": "topCenter", "dx": 3, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fb_bot", "role": "body", "mat": "$stone", "at": {"of": "h0_plinth", "anchor": "topCenter", "dx": -4, "dy": -2}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_mullion", "role": "body", "mat": "$stone", "step": 2, "points": [[11, 19], [11, 20], [11, 21], [11, 22], [9, 21], [10, 21], [12, 21], [13, 21]], "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_eave2_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 14], [12, 18], [2, 18], [5, 14]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_eave2_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 14], [18, 14], [21, 18], [12, 18]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_eave2_sh", "role": "roof", "mat": "$stone", "x": 4, "y": 18, "w": 15, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_eave1_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 9], [12, 13], [5, 13], [8, 9]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_eave1_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 9], [15, 9], [18, 13], [12, 13]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_eave1_sh", "role": "roof", "mat": "$stone", "x": 6, "y": 13, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_spire_b", "role": "roof", "mat": "$stone", "x": 10, "y": 7, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_spire_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 5], [11, 6], [10, 7]], "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_spire_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 7], [12, 8]], "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h1_plinth", "role": "body", "mat": "$stone", "x": 5, "y": 24, "w": 13, "h": 5, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_plinth_r", "role": "body", "mat": "$stone", "x": 13, "y": 24, "w": 5, "h": 5, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_plinth_lip", "role": "body", "mat": "$stone", "at": {"of": "h1_plinth", "anchor": "topCenter", "dx": -5, "dy": -1}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_arch", "role": "body", "mat": "$stone", "x": 10, "y": 27, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h1_plinth", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h1_plinth", "anchor": "topCenter", "dx": 3, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fb_bot", "role": "body", "mat": "$stone", "at": {"of": "h1_plinth", "anchor": "topCenter", "dx": -4, "dy": -2}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_mullion", "role": "body", "mat": "$stone", "step": 2, "points": [[11, 18], [11, 19], [11, 20], [11, 21], [9, 20], [10, 20], [12, 20], [13, 20]], "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave3_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 14], [12, 17], [2, 17], [5, 14]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave3_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 14], [18, 14], [21, 17], [12, 17]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_eave3_sh", "role": "roof", "mat": "$stone", "x": 4, "y": 17, "w": 15, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave2_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 10], [12, 13], [4, 13], [7, 10]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave2_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 10], [16, 10], [19, 13], [12, 13]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_eave2_sh", "role": "roof", "mat": "$stone", "x": 5, "y": 13, "w": 13, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave1_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 6], [12, 9], [6, 9], [9, 6]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave1_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 6], [14, 6], [17, 9], [12, 9]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_eave1_sh", "role": "roof", "mat": "$stone", "x": 7, "y": 9, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_spire_b", "role": "roof", "mat": "$stone", "x": 10, "y": 4, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_spire_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 2], [11, 3], [10, 4], [10, 5]], "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_spire_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 4], [12, 5]], "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h2_plinth", "role": "body", "mat": "$stone", "x": 5, "y": 23, "w": 13, "h": 6, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_plinth_r", "role": "body", "mat": "$stone", "x": 13, "y": 23, "w": 5, "h": 6, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_plinth_lip", "role": "body", "mat": "$stone", "at": {"of": "h2_plinth", "anchor": "topCenter", "dx": -5, "dy": -1}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_arch", "role": "body", "mat": "$stone", "x": 10, "y": 27, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h2_plinth", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h2_plinth", "anchor": "topCenter", "dx": 3, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fb_bot", "role": "body", "mat": "$stone", "at": {"of": "h2_plinth", "anchor": "topCenter", "dx": -4, "dy": -2}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_mullion", "role": "body", "mat": "$stone", "step": 2, "points": [[11, 17], [11, 18], [11, 19], [11, 20], [9, 19], [10, 19], [12, 19], [13, 19]], "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave3_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 13], [12, 16], [2, 16], [5, 13]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave3_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 13], [18, 13], [21, 16], [12, 16]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_eave3_sh", "role": "roof", "mat": "$stone", "x": 4, "y": 16, "w": 15, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave2_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 9], [12, 12], [4, 12], [7, 9]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave2_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 9], [16, 9], [19, 12], [12, 12]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_eave2_sh", "role": "roof", "mat": "$stone", "x": 5, "y": 12, "w": 13, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave1_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 5], [12, 8], [6, 8], [9, 5]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave1_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 5], [14, 5], [17, 8], [12, 8]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_eave1_sh", "role": "roof", "mat": "$stone", "x": 7, "y": 8, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_spire_b", "role": "roof", "mat": "$stone", "x": 10, "y": 3, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_spire_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 1], [11, 2], [10, 3], [10, 4]], "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_spire_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 3], [12, 4]], "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "eave_wide", "role": "body", "mat": "$stone", "step": 4, "points": [[4, 27], [4, 28]], "mirrorX": {"axis": "canvas"}, "when": {"param": "eave", "eq": 1}},
+    {"op": "put", "id": "moss_1", "role": "trim", "mat": "$moss", "step": 5, "points": [[5, 27], [6, 27], [6, 28], [7, 28], [16, 27], [17, 27], [17, 28]], "when": {"param": "moss", "gte": 1}},
+    {"op": "put", "id": "moss_1_hi", "role": "trim", "mat": "$moss", "step": 7, "points": [[5, 26], [6, 26], [16, 26]], "when": {"param": "moss", "gte": 1}},
+    {"op": "put", "id": "moss_2", "role": "trim", "mat": "$moss", "step": 6, "points": [[5, 25], [7, 26], [8, 27], [15, 26], [15, 27], [14, 28]], "when": {"param": "moss", "gte": 2}}
+  ]
+}
diff --git a/data/templates/demo.tileproj/recipes/stone-lantern@1.json b/data/templates/demo.tileproj/recipes/stone-lantern@1.json
deleted file mode 100644
index 5a53685..0000000
--- a/data/templates/demo.tileproj/recipes/stone-lantern@1.json
+++ /dev/null
@@ -1,28 +0,0 @@
-{
-  "kind": "art-recipe",
-  "formatVersion": 2,
-  "id": "stone-lantern",
-  "version": 1,
-  "name": "Stone Lantern",
-  "size": { "w": 20, "h": 28 },
-  "foot": [10, 26],
-  "materials": { "stone": "stone", "cap": "roof_slate", "warm": "glow", "cool": "team_blue", "rose": "petal_pink", "moss": "leaf" },
-  "params": { "height": { "type": "int", "default": 1, "min": 0, "max": 2 }, "tint": { "type": "int", "default": 0, "min": 0, "max": 2 }, "moss": { "type": "int", "default": 1, "min": 0, "max": 2 } },
-  "vary": { "params": { "height": [0, 2], "tint": [0, 2], "moss": [0, 2] }, "shift": 2 },
-  "finish": { "selout": true, "dither": "bayer4", "outline": "tinted" },
-  "shadow": "auto",
-  "ops": [
-    { "op": "shape", "id": "base", "role": "body", "mat": "$stone", "light": "none", "shade": { "kind": "flat", "step": 2, "texture": "brick" }, "tree": { "kind": "roundBox", "c": [10, 23], "half": [5.5, 2.5], "r": 1 } },
-    { "op": "rect", "id": "post_s", "role": "body", "mat": "$stone", "x": 7, "y": 15, "w": 6, "h": 7, "shade": { "kind": "flat", "step": 3, "noise": { "kind": "vnoise", "scale": 3, "amp": 0.16 } }, "when": { "param": "height", "eq": 0 } },
-    { "op": "rect", "id": "post_m", "role": "body", "mat": "$stone", "x": 7, "y": 13, "w": 6, "h": 9, "shade": { "kind": "flat", "step": 3, "noise": { "kind": "vnoise", "scale": 3, "amp": 0.16 } }, "when": { "param": "height", "eq": 1 } },
-    { "op": "rect", "id": "post_t", "role": "body", "mat": "$stone", "x": 7, "y": 11, "w": 6, "h": 11, "shade": { "kind": "flat", "step": 3, "noise": { "kind": "vnoise", "scale": 3, "amp": 0.16 } }, "when": { "param": "height", "eq": 2 } },
-    { "op": "rect", "id": "lamp_w0", "role": "trim", "mat": "$warm", "x": 7, "y": 10, "w": 6, "h": 5, "shade": { "kind": "sphere" }, "when": { "param": "tint", "eq": 0 } },
-    { "op": "rect", "id": "lamp_c0", "role": "trim", "mat": "$cool", "x": 7, "y": 10, "w": 6, "h": 5, "shade": { "kind": "sphere" }, "when": { "param": "tint", "eq": 1 } },
-    { "op": "rect", "id": "lamp_r0", "role": "trim", "mat": "$rose", "x": 7, "y": 10, "w": 6, "h": 5, "shade": { "kind": "sphere" }, "when": { "param": "tint", "eq": 2 } },
-    { "op": "shape", "id": "cap_s", "role": "roof", "mat": "$cap", "light": "none", "shade": { "kind": "flat", "step": 3, "texture": "shingle" }, "tree": { "kind": "roofGable", "x": 4, "y": 5, "w": 12, "h": 6, "overhang": 1, "peak": 0 }, "when": { "param": "height", "eq": 0 } },
-    { "op": "shape", "id": "cap_m", "role": "roof", "mat": "$cap", "light": "none", "shade": { "kind": "flat", "step": 3, "texture": "shingle" }, "tree": { "kind": "roofGable", "x": 3, "y": 4, "w": 14, "h": 6, "overhang": 1, "peak": 0 }, "when": { "param": "height", "eq": 1 } },
-    { "op": "shape", "id": "cap_t", "role": "roof", "mat": "$cap", "light": "none", "shade": { "kind": "flat", "step": 3, "texture": "shingle" }, "tree": { "kind": "roofGable", "x": 3, "y": 3, "w": 14, "h": 7, "overhang": 1, "peak": 0 }, "when": { "param": "height", "eq": 2 } },
-    { "op": "put", "id": "moss_a", "role": "trim", "mat": "$moss", "step": 4, "points": [[5, 22], [6, 22], [6, 23], [13, 23], [14, 23]], "when": { "param": "moss", "gte": 1 } },
-    { "op": "put", "id": "moss_b", "role": "trim", "mat": "$moss", "step": 6, "points": [[5, 21], [14, 22], [8, 17], [11, 18]], "when": { "param": "moss", "gte": 2 } }
-  ]
-}
diff --git a/data/templates/demo.tileproj/recipes/stone-lantern@2.json b/data/templates/demo.tileproj/recipes/stone-lantern@2.json
new file mode 100644
index 0000000..72d3f5e
--- /dev/null
+++ b/data/templates/demo.tileproj/recipes/stone-lantern@2.json
@@ -0,0 +1,140 @@
+{
+  "kind": "art-recipe",
+  "formatVersion": 2,
+  "id": "stone-lantern",
+  "version": 2,
+  "name": "Stone Lantern (Pagoda)",
+  "size": {
+    "w": 23,
+    "h": 30
+  },
+  "foot": [
+    11,
+    28
+  ],
+  "shadow": "auto",
+  "materials": {
+    "stone": "stone",
+    "warm": "glow",
+    "cool": "glass",
+    "rose": "petal_pink",
+    "moss": "leaf"
+  },
+  "params": {
+    "height": {
+      "type": "int",
+      "default": 1,
+      "min": 0,
+      "max": 2
+    },
+    "eave": {
+      "type": "int",
+      "default": 1,
+      "min": 0,
+      "max": 1
+    },
+    "tint": {
+      "type": "int",
+      "default": 0,
+      "min": 0,
+      "max": 2
+    },
+    "moss": {
+      "type": "int",
+      "default": 1,
+      "min": 0,
+      "max": 2
+    }
+  },
+  "vary": {
+    "params": {
+      "height": [
+        0,
+        2
+      ],
+      "eave": [
+        0,
+        1
+      ],
+      "tint": [
+        0,
+        2
+      ],
+      "moss": [
+        0,
+        2
+      ]
+    },
+    "shift": 1
+  },
+  "finish": {
+    "selout": true,
+    "outline": "ink"
+  },
+  "ops": [
+    {"op": "rect", "id": "glow_w", "role": "trim", "mat": "$warm", "x": 9, "y": 17, "w": 5, "h": 6, "shade": {"kind": "flat", "step": 2}, "when": {"param": "tint", "eq": 0}},
+    {"op": "rect", "id": "glow_c", "role": "trim", "mat": "$cool", "x": 9, "y": 17, "w": 5, "h": 6, "shade": {"kind": "flat", "step": 4}, "when": {"param": "tint", "eq": 1}},
+    {"op": "rect", "id": "glow_r", "role": "trim", "mat": "$rose", "x": 9, "y": 17, "w": 5, "h": 6, "shade": {"kind": "flat", "step": 2}, "when": {"param": "tint", "eq": 2}},
+    {"op": "rect", "id": "h0_plinth", "role": "body", "mat": "$stone", "x": 5, "y": 25, "w": 13, "h": 4, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_plinth_r", "role": "body", "mat": "$stone", "x": 13, "y": 25, "w": 5, "h": 4, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_plinth_lip", "role": "body", "mat": "$stone", "at": {"of": "h0_plinth", "anchor": "topCenter", "dx": -5, "dy": -1}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_arch", "role": "body", "mat": "$stone", "x": 10, "y": 27, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h0_plinth", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h0_plinth", "anchor": "topCenter", "dx": 3, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fb_bot", "role": "body", "mat": "$stone", "at": {"of": "h0_plinth", "anchor": "topCenter", "dx": -4, "dy": -2}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_mullion", "role": "body", "mat": "$stone", "step": 2, "points": [[11, 19], [11, 20], [11, 21], [11, 22], [9, 21], [10, 21], [12, 21], [13, 21]], "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_eave2_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 14], [12, 18], [2, 18], [5, 14]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_eave2_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 14], [18, 14], [21, 18], [12, 18]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_eave2_sh", "role": "roof", "mat": "$stone", "x": 4, "y": 18, "w": 15, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_eave1_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 9], [12, 13], [5, 13], [8, 9]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_eave1_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 9], [15, 9], [18, 13], [12, 13]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_eave1_sh", "role": "roof", "mat": "$stone", "x": 6, "y": 13, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_spire_b", "role": "roof", "mat": "$stone", "x": 10, "y": 7, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_spire_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 5], [11, 6], [10, 7]], "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_spire_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 7], [12, 8]], "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h1_plinth", "role": "body", "mat": "$stone", "x": 5, "y": 24, "w": 13, "h": 5, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_plinth_r", "role": "body", "mat": "$stone", "x": 13, "y": 24, "w": 5, "h": 5, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_plinth_lip", "role": "body", "mat": "$stone", "at": {"of": "h1_plinth", "anchor": "topCenter", "dx": -5, "dy": -1}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_arch", "role": "body", "mat": "$stone", "x": 10, "y": 27, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h1_plinth", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h1_plinth", "anchor": "topCenter", "dx": 3, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fb_bot", "role": "body", "mat": "$stone", "at": {"of": "h1_plinth", "anchor": "topCenter", "dx": -4, "dy": -2}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_mullion", "role": "body", "mat": "$stone", "step": 2, "points": [[11, 18], [11, 19], [11, 20], [11, 21], [9, 20], [10, 20], [12, 20], [13, 20]], "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave3_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 14], [12, 17], [2, 17], [5, 14]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave3_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 14], [18, 14], [21, 17], [12, 17]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_eave3_sh", "role": "roof", "mat": "$stone", "x": 4, "y": 17, "w": 15, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave2_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 10], [12, 13], [4, 13], [7, 10]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave2_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 10], [16, 10], [19, 13], [12, 13]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_eave2_sh", "role": "roof", "mat": "$stone", "x": 5, "y": 13, "w": 13, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave1_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 6], [12, 9], [6, 9], [9, 6]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_eave1_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 6], [14, 6], [17, 9], [12, 9]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_eave1_sh", "role": "roof", "mat": "$stone", "x": 7, "y": 9, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_spire_b", "role": "roof", "mat": "$stone", "x": 10, "y": 4, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_spire_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 2], [11, 3], [10, 4], [10, 5]], "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_spire_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 4], [12, 5]], "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h2_plinth", "role": "body", "mat": "$stone", "x": 5, "y": 23, "w": 13, "h": 6, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_plinth_r", "role": "body", "mat": "$stone", "x": 13, "y": 23, "w": 5, "h": 6, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_plinth_lip", "role": "body", "mat": "$stone", "at": {"of": "h2_plinth", "anchor": "topCenter", "dx": -5, "dy": -1}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_arch", "role": "body", "mat": "$stone", "x": 10, "y": 27, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h2_plinth", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h2_plinth", "anchor": "topCenter", "dx": 3, "dy": -6}, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fb_bot", "role": "body", "mat": "$stone", "at": {"of": "h2_plinth", "anchor": "topCenter", "dx": -4, "dy": -2}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_mullion", "role": "body", "mat": "$stone", "step": 2, "points": [[11, 17], [11, 18], [11, 19], [11, 20], [9, 19], [10, 19], [12, 19], [13, 19]], "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave3_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 13], [12, 16], [2, 16], [5, 13]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave3_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 13], [18, 13], [21, 16], [12, 16]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_eave3_sh", "role": "roof", "mat": "$stone", "x": 4, "y": 16, "w": 15, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave2_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 9], [12, 12], [4, 12], [7, 9]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave2_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 9], [16, 9], [19, 12], [12, 12]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_eave2_sh", "role": "roof", "mat": "$stone", "x": 5, "y": 12, "w": 13, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave1_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 5], [12, 8], [6, 8], [9, 5]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_eave1_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 5], [14, 5], [17, 8], [12, 8]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_eave1_sh", "role": "roof", "mat": "$stone", "x": 7, "y": 8, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_spire_b", "role": "roof", "mat": "$stone", "x": 10, "y": 3, "w": 3, "h": 2, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_spire_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 1], [11, 2], [10, 3], [10, 4]], "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_spire_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 3], [12, 4]], "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "eave_wide", "role": "body", "mat": "$stone", "step": 4, "points": [[4, 27], [4, 28]], "mirrorX": {"axis": "canvas"}, "when": {"param": "eave", "eq": 1}},
+    {"op": "put", "id": "moss_1", "role": "trim", "mat": "$moss", "step": 5, "points": [[5, 27], [6, 27], [6, 28], [7, 28], [16, 27], [17, 27], [17, 28]], "when": {"param": "moss", "gte": 1}},
+    {"op": "put", "id": "moss_1_hi", "role": "trim", "mat": "$moss", "step": 7, "points": [[5, 26], [6, 26], [16, 26]], "when": {"param": "moss", "gte": 1}},
+    {"op": "put", "id": "moss_2", "role": "trim", "mat": "$moss", "step": 6, "points": [[5, 25], [7, 26], [8, 27], [15, 26], [15, 27], [14, 28]], "when": {"param": "moss", "gte": 2}}
+  ]
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 68194d9..30161eb 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1781
+1782
diff --git a/tests/art/a2-1k-roll4-vary.test.ts b/tests/art/a2-1k-roll4-vary.test.ts
index dbbc7e1..37f28ee 100644
--- a/tests/art/a2-1k-roll4-vary.test.ts
+++ b/tests/art/a2-1k-roll4-vary.test.ts
@@ -1,4 +1,5 @@
 import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
 import { readFileSync } from "node:fs";
 import { join } from "node:path";
 import { test } from "node:test";
@@ -15,7 +16,7 @@ const NO_VEC: readonly [number, readonly [number, number, number]] = [0, [0, 0,
 const TILE = 32, ZERO = 0, STRIDE = 4, ALPHA = 3, SEED_PROBE = 7, SEAMLESS_SEED = 5;
 const MOSS = JSON.parse(readFileSync(join(ROOT, "data/recipes/moss-crate@1.json"), "utf8")) as Record<string, unknown>;
 const LANTERN = JSON.parse(readFileSync(join(ROOT, "data/recipes/stone-lantern@1.json"), "utf8")) as Record<string, unknown>;
-const DEMO_LANTERN = readFileSync(join(ROOT, "data/templates/demo.tileproj/recipes/stone-lantern@1.json"), "utf8");
+const LANTERN_SHA = "a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8";
 const CN038_VECTORS: readonly (readonly [number, readonly [number, number, number]])[] = [
   [579304887, [2229262207, 2041592542, 3898099608]], [2103023141, [1581644207, 1688439312, 456122127]],
   [4000331814, [4056875948, 1937851906, 699854619]], [154446453, [3961266686, 1536702202, 3759094224]],
@@ -134,7 +135,7 @@ test("A2-1k validator enforces CN-038 vary rules (recipeInvalid and recipeOverBu
 });
 
 test("A2-1k shipped v2 starter stone-lantern@1 passes validate, lint, palette lock, and Roll 4 diversity", () => {
-  assert.equal(readFileSync(join(ROOT, "data/recipes/stone-lantern@1.json"), "utf8"), DEMO_LANTERN);
+  assert.equal(createHash("sha256").update(readFileSync(join(ROOT, "data/recipes/stone-lantern@1.json"))).digest("hex"), LANTERN_SHA);
   assert.equal(validateArtRecipe(LANTERN).ok && readRecipeDoc(LANTERN, "stone-lantern", 1).ok, true);
   const seen = bakeRecipeInspect(LANTERN, undefined, ZERO, TILE);
   assert.equal(seen.ok, true);
diff --git a/tests/tools/ar-1a-pagoda.test.ts b/tests/tools/ar-1a-pagoda.test.ts
new file mode 100644
index 0000000..69bde40
--- /dev/null
+++ b/tests/tools/ar-1a-pagoda.test.ts
@@ -0,0 +1,24 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { lintRecipe, rollVariants } from "../../src/art/index.ts";
+import { packTemplate } from "../../tools/project/pack-template.ts";
+const ROOT = process.cwd(), TILE = 32, ZERO = 0, SLOTS = 4, LINT_100 = 100;
+const DATA = "data/recipes/stone-lantern@2.json", DEMO = "data/templates/demo.tileproj/recipes/stone-lantern@2.json", OLD_DEMO = "data/templates/demo.tileproj/recipes/stone-lantern@1.json";
+const PAGODA_SHA = "98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1", LANTERN1_SHA = "a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8";
+const bytes = (rel: string): Buffer => readFileSync(join(ROOT, rel));
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+test("AR-1a stone-lantern@2 ships as two pinned copies, lints 100 with Roll 4 4/4 keepers, and replaces stone-lantern@1 in the starter pack", () => {
+  assert.deepEqual([sha(bytes(DATA)), sha(bytes(DEMO))], [PAGODA_SHA, PAGODA_SHA]);
+  const d = JSON.parse(bytes(DATA).toString("utf8")) as { ops: unknown[] }, lines = bytes(DATA).toString("utf8").split("\n");
+  assert.equal(lines.filter((l) => l.startsWith("    {\"op\": ")).length, d.ops.length);
+  const lint = lintRecipe(d, { seed: ZERO, tile: TILE }) as { score?: number };
+  assert.equal(lint.score, LINT_100);
+  const roll = rollVariants(d, undefined, undefined, TILE);
+  assert.equal(roll.ok, true);
+  assert.deepEqual(roll.ok ? roll.variants.map((v) => [v.keeper, v.reasons.length]) : [], Array.from({ length: SLOTS }, () => [true, ZERO]));
+  const made = packTemplate();
+  assert.deepEqual([made.has(DEMO), made.has(OLD_DEMO), sha(bytes("data/recipes/stone-lantern@1.json"))], [true, false, LANTERN1_SHA]);
+});
diff --git a/tests/tools/m1-1e-starter.test.ts b/tests/tools/m1-1e-starter.test.ts
index 9fb3be5..ab06ba8 100644
--- a/tests/tools/m1-1e-starter.test.ts
+++ b/tests/tools/m1-1e-starter.test.ts
@@ -34,7 +34,7 @@ test("M1-1e starter pack: Empty is detected, Demo is not; starter baked objects
   const objs = starterObjects(empty.text).map((o) => o.id).sort();
   assert.deepEqual(objs, ["asset_07aac8f778572536", "asset_4e35d3f410735c07", "asset_fdf4ea322976111f"]);
   assert.deepEqual(starterObjects(demo.text), []);
-  assert.deepEqual(Object.keys(starterRecipes(empty.text)).sort(), ["recipes/moss-crate@1.json", "recipes/stone-lantern@1.json"]);
+  assert.deepEqual(Object.keys(starterRecipes(empty.text)).sort(), ["recipes/moss-crate@1.json", "recipes/stone-lantern@2.json"]);
   assert.deepEqual(Object.keys(starterFiles(demo.text)).sort(), Object.keys(demo.text).sort());
   assert.equal(starterRecipeDoc(demo.text, "recipes/none@1.json"), undefined);
 });
diff --git a/tests/tools/sb-1b-roll-ref.test.ts b/tests/tools/sb-1b-roll-ref.test.ts
index 3b6f549..6d805f4 100644
--- a/tests/tools/sb-1b-roll-ref.test.ts
+++ b/tests/tools/sb-1b-roll-ref.test.ts
@@ -13,7 +13,7 @@ const demoFiles = (): Record<string, string> => ({
   ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"),
   [D_MP]: readText(D_MP),
   "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json"),
-  "recipes/stone-lantern@1.json": readText("recipes/stone-lantern@1.json"),
+  "recipes/stone-lantern@1.json": readFileSync(join(process.cwd(), "data/recipes/stone-lantern@1.json"), "utf8"),
 });
 const fakeCtx = (): { ctx: Canvas2DLike; painted: () => number } => {
   let count = ZERO;
diff --git a/tests/tools/sb-1r-ref-row.test.ts b/tests/tools/sb-1r-ref-row.test.ts
index 6365e33..330b316 100644
--- a/tests/tools/sb-1r-ref-row.test.ts
+++ b/tests/tools/sb-1r-ref-row.test.ts
@@ -8,7 +8,7 @@ import { cancelRefDecode, decodeImageFile, decodeRefInWorker, decodeRefPixels, h
 const ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 255, DEMO = join(process.cwd(), "data/templates/demo.tileproj");
 const D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json";
 const readText = (rel: string): string => readFileSync(join(DEMO, rel), "utf8");
-const demoFiles = (): Record<string, string> => ({ "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: readText(D_MP), "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json"), "recipes/stone-lantern@1.json": readText("recipes/stone-lantern@1.json") });
+const demoFiles = (): Record<string, string> => ({ "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: readText(D_MP), "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json"), "recipes/stone-lantern@1.json": readFileSync(join(process.cwd(), "data/recipes/stone-lantern@1.json"), "utf8") });
 const quadrantPixels = (w: number, h: number): RefPixels => {
   const rgba = new Uint8Array(w * h * STRIDE);
   for (let y = ZERO; y < h; y++) {
diff --git a/tools/project/pack-template.ts b/tools/project/pack-template.ts
index fa26419..fdeb4cb 100644
--- a/tools/project/pack-template.ts
+++ b/tools/project/pack-template.ts
@@ -88,9 +88,9 @@ export function packTemplate(root: string = ROOT): Map<string, Buffer> {
   if (hasRec) {
     out.set(`${OUT}/recipes/moss-crate@1.json`, readFileSync(recSrc));
   }
-  const v2Src = join(root, "data/recipes/stone-lantern@1.json");
+  const v2Src = join(root, "data/recipes/stone-lantern@2.json");
   if (existsSync(v2Src)) {
-    out.set(`${OUT}/recipes/stone-lantern@1.json`, readFileSync(v2Src));
+    out.set(`${OUT}/recipes/stone-lantern@2.json`, readFileSync(v2Src));
   }
   out.set(`${OUT}/${MAP}`, text(retile({ ...map, layers: [ground, ...layers.slice(1)], objects: nextObjs }, manifestOut)));
   for (const [rel, name] of Object.entries(UNITS)) out.set(`${OUT}/${rel}`, text({ ...read(root, `${SRC}/${rel}`), sprite: ids.get(name) }));
```
