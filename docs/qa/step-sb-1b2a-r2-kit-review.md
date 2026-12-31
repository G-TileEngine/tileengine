# Step SB-1b2a r2 Kit Re-review — v2, symlink fix

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Previous review:** step-sb-1b2a-kit-review.md, sha256 744f3e03c3a8db514a14f708fa4ad95cf5715d97e11c7555d6f72da90417478d
- **Kit:** sb-1b2a-v2
- **Docs:** sb-1b2a-docs-v2
- **Base:** origin/main d7d8e21592de95f56a9b68f642b24e4bdb19a6cc

## Verdict

**OK TO SEND.** No must-fix. M1 is fixed.

## 1. M1 and kit changes

- v1 is untouched. sb-1b2a/SHA256SUMS is still 26ff4c530a71f38aff1f79564283ead92184bb8d4b7c67b1f82fae8877baf8a8, and all 8 entries verify. The original docs folder also still verifies.
- v2 SHA256SUMS is 2dba5ca42f34037f5d1537db63502811df3ea2cdbeef8061bf6f85c6e23e1f53. All 8 entries verify.
- step-sb-1b2a.md: 681 lines, a15c46d4051cd0819ec234c14a7045efc371b99320938555510849da55144aa9.
- paste-chatA.txt: 8a80068c9e8d1528e8d1795e0bfe83b01c78e8783eab7295aedbfda96e9591f3. It quotes the correct guide line count and hash.
- sb-1b2a-reference.diff: 0147495378ba6675844f92b9428541ad4be1e909f25b9472036ca3269af34228. It is v1's diff with only the node_modules symlink hunk removed. The diff embedded in the guide is byte-identical to it.
- Other changes only update the expected tree, the size, the r2 branch and handback names, and the heap figures, which now quote QA's measurement. The 5 PNGs are unchanged.
- origin/main is still d7d8e21592de95f56a9b68f642b24e4bdb19a6cc.
- In a fresh anonymous clone, git apply, git add -A and git write-tree give **c61e59ccef8d20ebc90e1f4152dc6acffa680c40**.
- The change is **10 product files**, all mode 100644, and all 10 blobs match the guide's Files table. No symlink was added. The only symlink in the tree is the pre-existing tools/maker/catalogue.json, unchanged from the base and pointing to a relative repo file.
- Step size: **349 changed lines (+319 −30)**. FLOOR 1790.
- box-paths passes over both v2 folders. Because box-paths only reads certain text extensions, QA also copied all 12 files, including the diff, the patches and the PNGs, to .txt and reran it: PASS. A raw grep over both folders, including diff hunks and decoded PNG pixels, finds only the repo filename tools/maker/home.ts and the standard system temporary-directory setting for TMPDIR (guide line 92, paste lines 7 and 11). Neither v2 folder contains a symlink.

## 2. Gates

Fresh anonymous clone.

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0; 1790 pass / 0 fail; check:floor OK (pass 1790, floor 1790); check:diff findings 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 432 modules, 1452 dependencies, 0 violations |
| bash scripts/check-law.sh | exit 0; check:law OK (src) |
| 7 pins | 7/7 unchanged: 4977e22c, 04c152c4, 879c838a, 6fa4688e, 6c78dd73, 31fad1cf, 85b42f99 |
| b2s, solo | exit 0; 37 ok; SMOKE PASS; check 11 at 0 resizes at 390 and 360 |

UI spot-check at 390×844 DPR 3 in Google Chrome 157.0.8103.78: the empty Palette tab loads and is pixel-identical to the kit's 390×844 empty shot. After uploading a two-colour picture, Palette shows the Reference card with 2 ramps and Guide Off. 0 console errors and 0 page errors.

## 3. Docs v2

- sb-1b2a-docs-v2/SHA256SUMS is a2f29717083981348a321940baaa04c0c8674445c94cc87411ff975e3f0b31d8. Both entries verify.
- plan-split-sb-1b2a-sb-1b2b.patch 47212d79… applies on d7d8e215. checklist-tick-sb-1b2a-after-merge.patch 23fd2b5f… is byte-identical to v1 and applies after the split. It ticks only SB-1b2a, with FLOOR 1790 and the PR and SHA placeholders.
- The only change to the split is the SB-1c dependency cell, now "SB-1b2b, shipped lintRecipe & macros". This is accurate. SB-1c puts the paletteLock pill on Palette. Row 11b, SB-1b2b, depends on SB-1b2a, so depending on SB-1b2b covers both halves. lintRecipe is already exported from src/art/recipe-lint.ts, and the M1–M8 macros already exist in src/art/recipe-macros.ts; both are exported by src/art/index.ts on the base.
- Remaining uses of the umbrella name SB-1b2 are descriptive or historical.

## Must-fix

None.

## Notes

- The TMPDIR setting in the guide and paste names the generic system temporary directory. It exposes no machine-specific or personal location. The same setting is already committed on main in 56 earlier step guides, including SB-1b1, and QA accepted it in the previous review. Non-blocking.
- The guide and paste now use step/sb-1b2a-r2-chatA and handback/step-sb-1b2a/r2/. Both are consistent with each other. This is still the builder's first submission of this slice.
- Apply the checklist tick only after SB-1b2a has merged.
