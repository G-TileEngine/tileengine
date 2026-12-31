# Step AR-1b r1: stone-lantern-kasuga@1 (Kasuga) starter

- **Step id:** `step-ar-1b` (Phase 1c.4 slice `AR-1b`, Non-UI, ChatA only)
- **Branch:** `step/ar-1b-r1-chatA`
- **Hand-back:** `handback/step-ar-1b/r1/HANDBACK.md` (plus `changed-files.txt` and `stat.txt`)
- **Base:** `origin/main` `562662143b10e9a4cf949408de9d07d300a30485` (`FLOOR 1782`), or the docs-only commit that added `docs/maker/steps/step-ar-1b.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-ar-1b.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add `stone-lantern-kasuga@1` (Stone Lantern (Kasuga)) as a separate starter in two byte-identical copies, with the same starter registration as AR-1a. Data, `tools/project/pack-template.ts` and tests only; no `src/` edit. No other starter changes and no golden changes.

Plan row 9 (`docs/maker/phase-1c4-slice-plan.md` line 36), word for word:

> | 9 | AR-1b | Non-UI. Data only, with the same starter registration as AR-1a: add `stone-lantern-kasuga@1` (Kasuga) as a separate starter. Source: `share/lantern-crate-roll4-v2/stone-lantern-kasuga@1.json`, one-op-per-line copy in `ea102-lantern-refresh/`; the kit pins its sha. Ship two copies, in `data/recipes/` and `data/templates/demo.tileproj/recipes/`, in the one-op-per-line shipped format with no JSON compaction (ART-R5). No other starter changes and no golden changes. Lint 100 and Roll 4 4/4 keepers. Size about 290 lines. Visual check of `stone-lantern-kasuga@1` (Kasuga): Sketchbook view plus a baked thumbnail at 390×844 and 360×800. | AR-1a |

Plan note 13 (ART-R5, line 75): each starter recipe ships in two copies (`data/recipes/` plus the demo template, in the one-op-per-line shipped format), and no JSON compaction.

Specs on main: `docs/maker/phase-1c4-slice-plan.md` (row 9, note 13), `docs/maker/phase-1c4-checklist.md` (AR-1b row and AR-1b gates).

Bump `tests/FLOOR` from `1782` to `1783` (1 new test).

## Source and format

- `share/lantern-crate-roll4-v2/stone-lantern-kasuga@1.json`: sha256 `15d8485d69e532be0b49afb64dc54b66355eeef1cd8a27db0fa7f019e083f37d`, 1429 lines, fully expanded JSON.
- `ea102-lantern-refresh/stone-lantern-kasuga@1.json`: sha256 `803c559b0e8d91835d96b5e22683eec9ec96b79f0d87652ff47a63e63ef6f01d`, 136 lines, one op per line. A copy of these bytes is in this kit as `source-ea102-stone-lantern-kasuga-1.json`.
- **The two sources do not match byte for byte** (they first differ at byte 1064, line 75). They parse to the same JSON (deep-equal), so the difference is formatting only.
- **Ship the one-op-per-line copy unchanged**, pinned to sha256 `803c559b0e8d91835d96b5e22683eec9ec96b79f0d87652ff47a63e63ef6f01d`. Both shipped copies must equal those bytes. This is the same choice as AR-1a-R2.
- Format note: in the ea102 copy the header fields are expanded over several lines, and ops are written `{"op": ...` without inner spaces. It is one op per line (60 ops, 60 op lines) and is not compacted.

## Line numbers checked on `56266214`

- `tests/tools/m1-1e-starter.test.ts` line 37: starter list `["recipes/moss-crate@1.json", "recipes/stone-lantern@2.json"]`.
- `tests/tools/f3b-pack.test.ts` line 48: `assert.equal(made.size, 20);`. Adding one packed recipe makes this 21.
- `tools/project/pack-template.ts` lines 91–94: the `stone-lantern@2` copy block. The Kasuga block is added after it, as lines 95–97.

## Changes

- Add `data/recipes/stone-lantern-kasuga@1.json` and `data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json`, both the ea102 bytes.
- `tools/project/pack-template.ts`: after the `stone-lantern@2` block, copy `data/recipes/stone-lantern-kasuga@1.json` to `recipes/stone-lantern-kasuga@1.json`.
- `tests/tools/m1-1e-starter.test.ts` line 37: starter list becomes `["recipes/moss-crate@1.json", "recipes/stone-lantern-kasuga@1.json", "recipes/stone-lantern@2.json"]`.
- `tests/tools/f3b-pack.test.ts` line 48: pack count becomes `made.size, 21`. The checklist AR-1b gates say the starter list and pack count include the new starter.
- `tests/tools/ar-1b-kasuga.test.ts` (new, 1 test): both copies pinned to the source sha, one op per line, lint score 100, Roll 4 4/4 keepers with no reasons, pack has the demo Kasuga copy, and both `stone-lantern@2` copies keep sha256 `98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1`.

## Demo map placement

No demo map placement references `stone-lantern-kasuga@1`. The packed demo map places two oaks, the house and `moss-crate@1` only. Kasuga is a starter recipe file, not placed. Demo-map bakes stay identical: 4 objects and 1 recipe asset `recipe:["moss-crate@1",null,null,32]` 19x27 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`.

## Measured results (EA trial on `56266214`)

- `stone-lantern-kasuga@1`: lint score 100, `ok: true`, no warn or fail. Roll 4 (`rollVariants(doc, undefined, undefined, 32)` and tile 48, the A2-1n gate): K[] K[] K[] K[], 4 distinct candidates. Bake 23x30, sha256 `8fb75b069a951f5cef9f4e9282478beb170acc2bdc094340cb7dbdff3780bf50`.
- `stone-lantern@2`: lint 100, Roll 4 4/4 keepers, bake 23x30 `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242`, bytes unchanged.
- `stone-lantern@1` from `data/recipes/`: lint 100, bytes `a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8`, unchanged.
- `moss-crate@1`: bake `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, bytes `fb955a679b3781a9920b6844253fbed04453bfbbcac94bb7a8974db7d14db6e3`, unchanged.
- Goldens: the 24 BG-1a fixture bakes, `moss-crate@1` and `stone-lantern@1` at tiles 32 and 48, default seed and seeds 0, 1, 7, plus file bytes, are identical before and after. Demo-map bakes identical.
- Visual check, headless Chrome DPR 3, new Demo project, More, Bake Sketchbook, pick "Stone Lantern (Kasuga)", 4x, Roll 4: the picker lists `moss-crate@1`, `stone-lantern-kasuga@1` and `stone-lantern@2`; the Kasuga lantern draws cleanly; all 4 Roll 4 candidates show keeper; no page scroll; 0 console errors.
- Recipe button truncation, not fixed in this slice (UI, for UX). The name span is `.sb-rec-btn .sb-name`. Full name "Stone Lantern (Kasuga)" measures 182.37 CSS px.
  - 390×844: name box 178.66 CSS px, so 3.72 CSS px of the name does not fit. The ellipsis is 13.4 CSS px wide, so the button shows "Stone Lantern (Kasu…".
  - 360×800: name box 148.66 CSS px, so 33.72 CSS px of the name does not fit. The button shows "Stone Lantern (K…".
  - For comparison, "Stone Lantern (Pagoda)" measures 183.35 CSS px: 4.69 CSS px does not fit at 390, and 34.69 CSS px does not fit at 360.
- Baked thumbnail: captured at device scale 1. The 1× bake is 23×30 and is drawn at 1 device pixel per art pixel. The 8× nearest image is 184×240 and is drawn at 8 device pixels per art pixel; those pixels match the 8× PNG exactly. The 44 px thumb is 44×57 and is not an integer scale (44/23 ≈ 1.91); it is labelled that way.

## Files

| File | Delta | Blob SHA (trial) |
| --- | --- | --- |
| `data/recipes/stone-lantern-kasuga@1.json` (new) | +136 −0 | `6242bc4d2c4e03b3008b2e5499282dd8752a5628` |
| `data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json` (new) | +136 −0 | `6242bc4d2c4e03b3008b2e5499282dd8752a5628` |
| `tests/FLOOR` | +1 −1 | `7e8e81804fe3a3208ff827658ca5c1707c66d5ef` |
| `tests/tools/ar-1b-kasuga.test.ts` (new) | +24 −0 | `c825d3c750dd21b5271400c9750776e2bf9ed064` |
| `tests/tools/f3b-pack.test.ts` | +1 −1 | `54123052a907709dd63a3f8a54c8dd7157fcc5e1` |
| `tests/tools/m1-1e-starter.test.ts` | +1 −1 | `eb97631461f76ab08447944ed6add63966b7173d` |
| `tools/project/pack-template.ts` | +4 −0 | `de67cdf94dd3ad3c46a1c4195e00534786cb3f66` |

## Out of scope / do not touch

- `moss-crate@2` (AR-1c), and any change to `stone-lantern@2`, `stone-lantern@1` or `moss-crate@1`.
- Do not edit `src/`, including `src/art`. This slice does not edit `src/art`, so no A2-1k gate or phone rows are required.
- Do not fix the recipe-button truncation. That is UI and belongs to UX.
- Do not edit goldens, fixtures, play-stage modules, or docs. Docs changes go in a separate CoS docs push.
- Do not reformat or compact the recipe JSON.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe`, `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`, `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`, `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`, `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`, `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`.

**Done means:**

- `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-ar-1b.md)"` <= 400 hard cap (target <= 350; EA trial: 306 changed lines, `+303 -3`).
- `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0 (430 modules, 0 violations).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1783 pass / 0 fail`, `FLOOR 1783`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/tools/ar-1b-kasuga.test.ts tests/tools/ar-1a-pagoda.test.ts tests/tools/m1-1e-starter.test.ts tests/tools/f3b-pack.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1r-ref-row.test.ts tests/art/a2-1k-roll4-vary.test.ts tests/art/a2-1n-roll4-gate.test.ts` passes (`35 pass / 0 fail`).
- Both `stone-lantern-kasuga@1` copies have sha256 `803c559b0e8d91835d96b5e22683eec9ec96b79f0d87652ff47a63e63ef6f01d`; lint 100; Roll 4 4/4 keepers.
- Both `stone-lantern@2` copies keep sha256 `98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1`. Starter list has three recipes. Pack count is 21.
- All existing bake goldens, the 24 BG-1a fixture bakes, the Pagoda, the v1 crate and `stone-lantern@1` bytes, and the demo-map bakes byte-identical.
- b2s smoke: `37 ok`, `SMOKE PASS`, check 11 at 0 resizes. f4b1 smoke: `14 ok`, `SMOKE PASS`.
- Visual check of `stone-lantern-kasuga@1`: Sketchbook view plus baked thumbnail at 390×844 and 360×800.
- 7/7 permanent pins unchanged.
- Branch `step/ar-1b-r1-chatA`. Never push to main.

## Reference diff (EA trial tree (git write-tree) `ac2603bc984e95e7f1f7000ddcfa22575c46602e`, on base `56266214`)

```diff
diff --git a/data/recipes/stone-lantern-kasuga@1.json b/data/recipes/stone-lantern-kasuga@1.json
new file mode 100644
index 0000000..6242bc4
--- /dev/null
+++ b/data/recipes/stone-lantern-kasuga@1.json
@@ -0,0 +1,136 @@
+{
+  "kind": "art-recipe",
+  "formatVersion": 2,
+  "id": "stone-lantern-kasuga",
+  "version": 1,
+  "name": "Stone Lantern (Kasuga)",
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
+      "default": 0,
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
+    {"op": "rect", "id": "glow_w", "role": "trim", "mat": "$warm", "x": 10, "y": 9, "w": 3, "h": 8, "shade": {"kind": "flat", "step": 2}, "when": {"param": "tint", "eq": 0}},
+    {"op": "rect", "id": "glow_c", "role": "trim", "mat": "$cool", "x": 10, "y": 9, "w": 3, "h": 8, "shade": {"kind": "flat", "step": 4}, "when": {"param": "tint", "eq": 1}},
+    {"op": "rect", "id": "glow_r", "role": "trim", "mat": "$rose", "x": 10, "y": 9, "w": 3, "h": 8, "shade": {"kind": "flat", "step": 2}, "when": {"param": "tint", "eq": 2}},
+    {"op": "rect", "id": "kiso", "role": "body", "mat": "$stone", "x": 5, "y": 26, "w": 13, "h": 3, "shade": {"kind": "flat", "step": 3}},
+    {"op": "rect", "id": "kiso_r", "role": "body", "mat": "$stone", "x": 13, "y": 26, "w": 5, "h": 3, "shade": {"kind": "flat", "step": 2}},
+    {"op": "rect", "id": "kiso_top", "role": "body", "mat": "$stone", "x": 6, "y": 25, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}},
+    {"op": "rect", "id": "kiso_dome", "role": "body", "mat": "$stone", "x": 7, "y": 24, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 4}},
+    {"op": "rect", "id": "kiso_dome_r", "role": "body", "mat": "$stone", "x": 13, "y": 24, "w": 3, "h": 1, "shade": {"kind": "flat", "step": 2}},
+    {"op": "rect", "id": "h0_col", "role": "body", "mat": "$stone", "x": 9, "y": 19, "w": 5, "h": 5, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_col_l", "role": "body", "mat": "$stone", "x": 9, "y": 19, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_col_r", "role": "body", "mat": "$stone", "x": 13, "y": 19, "w": 1, "h": 5, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_ring", "role": "body", "mat": "$stone", "at": {"of": "h0_col", "anchor": "center", "dx": -3, "dy": 0}, "w": 7, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_chudai_t", "role": "body", "mat": "$stone", "at": {"of": "h0_col", "anchor": "topCenter", "dx": -5, "dy": -2}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_chudai_b", "role": "body", "mat": "$stone", "at": {"of": "h0_col", "anchor": "topCenter", "dx": -4, "dy": -1}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h0_col", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h0_col", "anchor": "topCenter", "dx": 2, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_vents", "role": "body", "mat": "$stone", "step": 1, "points": [[8, 14], [8, 15]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_roof_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 9], [12, 12], [4, 12], [8, 9]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_roof_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 9], [15, 9], [19, 12], [12, 12]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_curl", "role": "roof", "mat": "$stone", "step": 5, "points": [[4, 10], [4, 11], [5, 11]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_roof_sh", "role": "roof", "mat": "$stone", "x": 5, "y": 12, "w": 13, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fin_b", "role": "roof", "mat": "$stone", "x": 10, "y": 6, "w": 3, "h": 3, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_fin_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 5], [10, 6], [10, 7]], "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_fin_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 7], [12, 8]], "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h1_col", "role": "body", "mat": "$stone", "x": 9, "y": 17, "w": 5, "h": 7, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_col_l", "role": "body", "mat": "$stone", "x": 9, "y": 17, "w": 2, "h": 7, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_col_r", "role": "body", "mat": "$stone", "x": 13, "y": 17, "w": 1, "h": 7, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_ring", "role": "body", "mat": "$stone", "at": {"of": "h1_col", "anchor": "center", "dx": -3, "dy": 0}, "w": 7, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_chudai_t", "role": "body", "mat": "$stone", "at": {"of": "h1_col", "anchor": "topCenter", "dx": -5, "dy": -2}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_chudai_b", "role": "body", "mat": "$stone", "at": {"of": "h1_col", "anchor": "topCenter", "dx": -4, "dy": -1}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h1_col", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h1_col", "anchor": "topCenter", "dx": 2, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_vents", "role": "body", "mat": "$stone", "step": 1, "points": [[8, 12], [8, 13]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_roof_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 7], [12, 10], [3, 10], [8, 7]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_roof_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 7], [15, 7], [20, 10], [12, 10]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_curl", "role": "roof", "mat": "$stone", "step": 5, "points": [[3, 8], [3, 9], [4, 9]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_roof_sh", "role": "roof", "mat": "$stone", "x": 5, "y": 10, "w": 13, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fin_b", "role": "roof", "mat": "$stone", "x": 10, "y": 4, "w": 3, "h": 3, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_fin_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 3], [10, 4], [10, 5]], "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_fin_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 5], [12, 6]], "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h2_col", "role": "body", "mat": "$stone", "x": 9, "y": 15, "w": 5, "h": 9, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_col_l", "role": "body", "mat": "$stone", "x": 9, "y": 15, "w": 2, "h": 9, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_col_r", "role": "body", "mat": "$stone", "x": 13, "y": 15, "w": 1, "h": 9, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_ring", "role": "body", "mat": "$stone", "at": {"of": "h2_col", "anchor": "center", "dx": -3, "dy": 0}, "w": 7, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_chudai_t", "role": "body", "mat": "$stone", "at": {"of": "h2_col", "anchor": "topCenter", "dx": -5, "dy": -2}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_chudai_b", "role": "body", "mat": "$stone", "at": {"of": "h2_col", "anchor": "topCenter", "dx": -4, "dy": -1}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h2_col", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h2_col", "anchor": "topCenter", "dx": 2, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_vents", "role": "body", "mat": "$stone", "step": 1, "points": [[8, 10], [8, 11]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_roof_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 5], [12, 8], [3, 8], [8, 5]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_roof_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 5], [15, 5], [20, 8], [12, 8]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_curl", "role": "roof", "mat": "$stone", "step": 5, "points": [[3, 6], [3, 7], [4, 7]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_roof_sh", "role": "roof", "mat": "$stone", "x": 5, "y": 8, "w": 13, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fin_b", "role": "roof", "mat": "$stone", "x": 10, "y": 2, "w": 3, "h": 3, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_fin_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 1], [10, 2], [10, 3]], "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_fin_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 3], [12, 4]], "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "kiso_wide", "role": "body", "mat": "$stone", "step": 4, "points": [[4, 27], [4, 28]], "mirrorX": {"axis": "canvas"}, "when": {"param": "eave", "eq": 1}},
+    {"op": "put", "id": "kiso_moss_a", "role": "trim", "mat": "$moss", "step": 5, "points": [[5, 27], [6, 27], [6, 28], [16, 27], [17, 28]], "when": {"param": "moss", "gte": 1}},
+    {"op": "put", "id": "kiso_moss_b", "role": "trim", "mat": "$moss", "step": 7, "points": [[5, 26], [6, 26], [16, 26]], "when": {"param": "moss", "gte": 1}},
+    {"op": "put", "id": "kiso_moss_c", "role": "trim", "mat": "$moss", "step": 6, "points": [[7, 25], [8, 26], [15, 25], [14, 27]], "when": {"param": "moss", "gte": 2}}
+  ]
+}
diff --git a/data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json b/data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json
new file mode 100644
index 0000000..6242bc4
--- /dev/null
+++ b/data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json
@@ -0,0 +1,136 @@
+{
+  "kind": "art-recipe",
+  "formatVersion": 2,
+  "id": "stone-lantern-kasuga",
+  "version": 1,
+  "name": "Stone Lantern (Kasuga)",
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
+      "default": 0,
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
+    {"op": "rect", "id": "glow_w", "role": "trim", "mat": "$warm", "x": 10, "y": 9, "w": 3, "h": 8, "shade": {"kind": "flat", "step": 2}, "when": {"param": "tint", "eq": 0}},
+    {"op": "rect", "id": "glow_c", "role": "trim", "mat": "$cool", "x": 10, "y": 9, "w": 3, "h": 8, "shade": {"kind": "flat", "step": 4}, "when": {"param": "tint", "eq": 1}},
+    {"op": "rect", "id": "glow_r", "role": "trim", "mat": "$rose", "x": 10, "y": 9, "w": 3, "h": 8, "shade": {"kind": "flat", "step": 2}, "when": {"param": "tint", "eq": 2}},
+    {"op": "rect", "id": "kiso", "role": "body", "mat": "$stone", "x": 5, "y": 26, "w": 13, "h": 3, "shade": {"kind": "flat", "step": 3}},
+    {"op": "rect", "id": "kiso_r", "role": "body", "mat": "$stone", "x": 13, "y": 26, "w": 5, "h": 3, "shade": {"kind": "flat", "step": 2}},
+    {"op": "rect", "id": "kiso_top", "role": "body", "mat": "$stone", "x": 6, "y": 25, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}},
+    {"op": "rect", "id": "kiso_dome", "role": "body", "mat": "$stone", "x": 7, "y": 24, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 4}},
+    {"op": "rect", "id": "kiso_dome_r", "role": "body", "mat": "$stone", "x": 13, "y": 24, "w": 3, "h": 1, "shade": {"kind": "flat", "step": 2}},
+    {"op": "rect", "id": "h0_col", "role": "body", "mat": "$stone", "x": 9, "y": 19, "w": 5, "h": 5, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_col_l", "role": "body", "mat": "$stone", "x": 9, "y": 19, "w": 2, "h": 5, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_col_r", "role": "body", "mat": "$stone", "x": 13, "y": 19, "w": 1, "h": 5, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_ring", "role": "body", "mat": "$stone", "at": {"of": "h0_col", "anchor": "center", "dx": -3, "dy": 0}, "w": 7, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_chudai_t", "role": "body", "mat": "$stone", "at": {"of": "h0_col", "anchor": "topCenter", "dx": -5, "dy": -2}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_chudai_b", "role": "body", "mat": "$stone", "at": {"of": "h0_col", "anchor": "topCenter", "dx": -4, "dy": -1}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h0_col", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h0_col", "anchor": "topCenter", "dx": 2, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_vents", "role": "body", "mat": "$stone", "step": 1, "points": [[8, 14], [8, 15]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_roof_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 9], [12, 12], [4, 12], [8, 9]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "shape", "id": "h0_roof_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 9], [15, 9], [19, 12], [12, 12]]}, "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_curl", "role": "roof", "mat": "$stone", "step": 5, "points": [[4, 10], [4, 11], [5, 11]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_roof_sh", "role": "roof", "mat": "$stone", "x": 5, "y": 12, "w": 13, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h0_fin_b", "role": "roof", "mat": "$stone", "x": 10, "y": 6, "w": 3, "h": 3, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_fin_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 5], [10, 6], [10, 7]], "when": {"param": "height", "eq": 0}},
+    {"op": "put", "id": "h0_fin_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 7], [12, 8]], "when": {"param": "height", "eq": 0}},
+    {"op": "rect", "id": "h1_col", "role": "body", "mat": "$stone", "x": 9, "y": 17, "w": 5, "h": 7, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_col_l", "role": "body", "mat": "$stone", "x": 9, "y": 17, "w": 2, "h": 7, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_col_r", "role": "body", "mat": "$stone", "x": 13, "y": 17, "w": 1, "h": 7, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_ring", "role": "body", "mat": "$stone", "at": {"of": "h1_col", "anchor": "center", "dx": -3, "dy": 0}, "w": 7, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_chudai_t", "role": "body", "mat": "$stone", "at": {"of": "h1_col", "anchor": "topCenter", "dx": -5, "dy": -2}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_chudai_b", "role": "body", "mat": "$stone", "at": {"of": "h1_col", "anchor": "topCenter", "dx": -4, "dy": -1}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h1_col", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h1_col", "anchor": "topCenter", "dx": 2, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_vents", "role": "body", "mat": "$stone", "step": 1, "points": [[8, 12], [8, 13]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_roof_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 7], [12, 10], [3, 10], [8, 7]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "shape", "id": "h1_roof_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 7], [15, 7], [20, 10], [12, 10]]}, "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_curl", "role": "roof", "mat": "$stone", "step": 5, "points": [[3, 8], [3, 9], [4, 9]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_roof_sh", "role": "roof", "mat": "$stone", "x": 5, "y": 10, "w": 13, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h1_fin_b", "role": "roof", "mat": "$stone", "x": 10, "y": 4, "w": 3, "h": 3, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_fin_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 3], [10, 4], [10, 5]], "when": {"param": "height", "eq": 1}},
+    {"op": "put", "id": "h1_fin_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 5], [12, 6]], "when": {"param": "height", "eq": 1}},
+    {"op": "rect", "id": "h2_col", "role": "body", "mat": "$stone", "x": 9, "y": 15, "w": 5, "h": 9, "shade": {"kind": "flat", "step": 3}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_col_l", "role": "body", "mat": "$stone", "x": 9, "y": 15, "w": 2, "h": 9, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_col_r", "role": "body", "mat": "$stone", "x": 13, "y": 15, "w": 1, "h": 9, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_ring", "role": "body", "mat": "$stone", "at": {"of": "h2_col", "anchor": "center", "dx": -3, "dy": 0}, "w": 7, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_chudai_t", "role": "body", "mat": "$stone", "at": {"of": "h2_col", "anchor": "topCenter", "dx": -5, "dy": -2}, "w": 11, "h": 1, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_chudai_b", "role": "body", "mat": "$stone", "at": {"of": "h2_col", "anchor": "topCenter", "dx": -4, "dy": -1}, "w": 9, "h": 1, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fb_l", "role": "body", "mat": "$stone", "at": {"of": "h2_col", "anchor": "topCenter", "dx": -4, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fb_r", "role": "body", "mat": "$stone", "at": {"of": "h2_col", "anchor": "topCenter", "dx": 2, "dy": -6}, "w": 3, "h": 4, "shade": {"kind": "flat", "step": 2}, "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_vents", "role": "body", "mat": "$stone", "step": 1, "points": [[8, 10], [8, 11]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_roof_l", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 4}, "mirrorX": {"axis": "canvas"}, "tree": {"kind": "poly", "points": [[12, 5], [12, 8], [3, 8], [8, 5]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "shape", "id": "h2_roof_r", "role": "roof", "mat": "$stone", "light": "none", "shade": {"kind": "flat", "step": 3}, "tree": {"kind": "poly", "points": [[12, 5], [15, 5], [20, 8], [12, 8]]}, "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_curl", "role": "roof", "mat": "$stone", "step": 5, "points": [[3, 6], [3, 7], [4, 7]], "mirrorX": {"axis": "canvas"}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_roof_sh", "role": "roof", "mat": "$stone", "x": 5, "y": 8, "w": 13, "h": 1, "shade": {"kind": "flat", "step": 1}, "when": {"param": "height", "eq": 2}},
+    {"op": "rect", "id": "h2_fin_b", "role": "roof", "mat": "$stone", "x": 10, "y": 2, "w": 3, "h": 3, "shade": {"kind": "flat", "step": 4}, "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_fin_t", "role": "roof", "mat": "$stone", "step": 5, "points": [[11, 1], [10, 2], [10, 3]], "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "h2_fin_r", "role": "roof", "mat": "$stone", "step": 2, "points": [[12, 3], [12, 4]], "when": {"param": "height", "eq": 2}},
+    {"op": "put", "id": "kiso_wide", "role": "body", "mat": "$stone", "step": 4, "points": [[4, 27], [4, 28]], "mirrorX": {"axis": "canvas"}, "when": {"param": "eave", "eq": 1}},
+    {"op": "put", "id": "kiso_moss_a", "role": "trim", "mat": "$moss", "step": 5, "points": [[5, 27], [6, 27], [6, 28], [16, 27], [17, 28]], "when": {"param": "moss", "gte": 1}},
+    {"op": "put", "id": "kiso_moss_b", "role": "trim", "mat": "$moss", "step": 7, "points": [[5, 26], [6, 26], [16, 26]], "when": {"param": "moss", "gte": 1}},
+    {"op": "put", "id": "kiso_moss_c", "role": "trim", "mat": "$moss", "step": 6, "points": [[7, 25], [8, 26], [15, 25], [14, 27]], "when": {"param": "moss", "gte": 2}}
+  ]
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 30161eb..7e8e818 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1782
+1783
diff --git a/tests/tools/ar-1b-kasuga.test.ts b/tests/tools/ar-1b-kasuga.test.ts
new file mode 100644
index 0000000..c825d3c
--- /dev/null
+++ b/tests/tools/ar-1b-kasuga.test.ts
@@ -0,0 +1,24 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { lintRecipe, rollVariants } from "../../src/art/index.ts";
+import { packTemplate } from "../../tools/project/pack-template.ts";
+const ROOT = process.cwd(), TILE = 32, ZERO = 0, SLOTS = 4, LINT_100 = 100;
+const DATA = "data/recipes/stone-lantern-kasuga@1.json", DEMO = "data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json";
+const KASUGA_SHA = "803c559b0e8d91835d96b5e22683eec9ec96b79f0d87652ff47a63e63ef6f01d", PAGODA_SHA = "98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1";
+const bytes = (rel: string): Buffer => readFileSync(join(ROOT, rel));
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+test("AR-1b stone-lantern-kasuga@1 ships as two pinned copies, lints 100 with Roll 4 4/4 keepers, and joins the starter pack beside stone-lantern@2", () => {
+  assert.deepEqual([sha(bytes(DATA)), sha(bytes(DEMO))], [KASUGA_SHA, KASUGA_SHA]);
+  const d = JSON.parse(bytes(DATA).toString("utf8")) as { ops: unknown[] }, lines = bytes(DATA).toString("utf8").split("\n");
+  assert.equal(lines.filter((l) => l.startsWith('    {"op": ')).length, d.ops.length);
+  const lint = lintRecipe(d, { seed: ZERO, tile: TILE }) as { score?: number };
+  assert.equal(lint.score, LINT_100);
+  const roll = rollVariants(d, undefined, undefined, TILE);
+  assert.equal(roll.ok, true);
+  assert.deepEqual(roll.ok ? roll.variants.map((v) => [v.keeper, v.reasons.length]) : [], Array.from({ length: SLOTS }, () => [true, ZERO]));
+  const made = packTemplate();
+  assert.deepEqual([made.has(DEMO), sha(bytes("data/recipes/stone-lantern@2.json")), sha(bytes("data/templates/demo.tileproj/recipes/stone-lantern@2.json"))], [true, PAGODA_SHA, PAGODA_SHA]);
+});
diff --git a/tests/tools/f3b-pack.test.ts b/tests/tools/f3b-pack.test.ts
index 443e407..5412305 100644
--- a/tests/tools/f3b-pack.test.ts
+++ b/tests/tools/f3b-pack.test.ts
@@ -45,7 +45,7 @@ test("F3b template: every generated file is byte-equal to the generator's output
   const made = packTemplate(), want = new Set([...made.keys(), ...filesIn(SRC).map((p) => `${OUT}${p.slice(SRC.length)}`)]);
   assert.deepEqual(filesIn(OUT), [...want].sort());
   for (const rel of filesIn(OUT)) assert.ok(readFileSync(join(ROOT, rel)).equals(made.get(rel) ?? readFileSync(join(ROOT, `${SRC}${rel.slice(OUT.length)}`))), rel);
-  assert.equal(made.size, 20);
+  assert.equal(made.size, 21);
 });
 test("F3b generator refuses: an unknown or missing manifest row, a PNG sha256 mismatch, and a non-edge terrain with 47·v cells (QA D2 carry)", () => {
   refuses((rows) => rows.push({ ...rows[0], file: "pack/extra-32.png" }), /unknown manifest row pack\/extra-32\.png/);
diff --git a/tests/tools/m1-1e-starter.test.ts b/tests/tools/m1-1e-starter.test.ts
index ab06ba8..eb97631 100644
--- a/tests/tools/m1-1e-starter.test.ts
+++ b/tests/tools/m1-1e-starter.test.ts
@@ -34,7 +34,7 @@ test("M1-1e starter pack: Empty is detected, Demo is not; starter baked objects
   const objs = starterObjects(empty.text).map((o) => o.id).sort();
   assert.deepEqual(objs, ["asset_07aac8f778572536", "asset_4e35d3f410735c07", "asset_fdf4ea322976111f"]);
   assert.deepEqual(starterObjects(demo.text), []);
-  assert.deepEqual(Object.keys(starterRecipes(empty.text)).sort(), ["recipes/moss-crate@1.json", "recipes/stone-lantern@2.json"]);
+  assert.deepEqual(Object.keys(starterRecipes(empty.text)).sort(), ["recipes/moss-crate@1.json", "recipes/stone-lantern-kasuga@1.json", "recipes/stone-lantern@2.json"]);
   assert.deepEqual(Object.keys(starterFiles(demo.text)).sort(), Object.keys(demo.text).sort());
   assert.equal(starterRecipeDoc(demo.text, "recipes/none@1.json"), undefined);
 });
diff --git a/tools/project/pack-template.ts b/tools/project/pack-template.ts
index fdeb4cb..de67cdf 100644
--- a/tools/project/pack-template.ts
+++ b/tools/project/pack-template.ts
@@ -92,6 +92,10 @@ export function packTemplate(root: string = ROOT): Map<string, Buffer> {
   if (existsSync(v2Src)) {
     out.set(`${OUT}/recipes/stone-lantern@2.json`, readFileSync(v2Src));
   }
+  const kasugaSrc = join(root, "data/recipes/stone-lantern-kasuga@1.json");
+  if (existsSync(kasugaSrc)) {
+    out.set(`${OUT}/recipes/stone-lantern-kasuga@1.json`, readFileSync(kasugaSrc));
+  }
   out.set(`${OUT}/${MAP}`, text(retile({ ...map, layers: [ground, ...layers.slice(1)], objects: nextObjs }, manifestOut)));
   for (const [rel, name] of Object.entries(UNITS)) out.set(`${OUT}/${rel}`, text({ ...read(root, `${SRC}/${rel}`), sprite: ids.get(name) }));
   return new Map([...out].sort((a, b) => (a[0] < b[0] ? -1 : 1)));
```
