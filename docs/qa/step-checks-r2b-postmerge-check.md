# Step Checks r2b Post-merge Check (PR #209)

**Verdict: `PASS`**

- **Checked:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge:** `c6e93045b09016261bce9ba231c1f721bd95c415` on `origin/main` (PR #209)
- **Parents:** `206c2059f518902c70fd0adcd4174884dee04d59` + `9d183389e1cd163e17c67afff127f48eb183afdd`
- **Tree:** `fa9fc2a3e2a3af7724f0a0aaf2720508453d9d8f`
- **CEO OK:** `OK to merge 9d183389`

## 1. Git State

- `origin/main` is `c6e93045b09016261bce9ba231c1f721bd95c415`. Parents and tree match the reported values.
- `git diff 9d183389 c6e93045` is empty (`0` lines). The merge tree is the reviewed branch tip tree.
- `origin/gh-pages` is still `f025993bfbbb79732a59f7640b80066b013115e5`.
- From `206c2059` to the merge, the changes are the 4 Files-table files plus the 3 hand-back files.
- **4/4 Files-table blobs match the locked v2 kit review:**

| File | Merge blob |
|---|---|
| `tests/FLOOR` | `bf907913c676376a128ebd476555acbc5eef7fd7` |
| `tests/tools/checks-pixel-proof.test.ts` | `b3d4476f1b67820ee34cfaecb128c442004c9cd4` |
| `tools/checks/kit-presend.ts` | `47cefc9408a41bb23d9adafd2e61cb4fdba3858a` |
| `tools/checks/pixel-proof.ts` | `877ae80f72f696a89a21dfac3bc0c15fe5d3ce98` |

- **Step size:** `step-size: 398 changed lines (+393 -5)` against `206c2059`. `tests/FLOOR` is `1599`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff vs `206c2059`:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/`.
- `handback/step-checks-r2b/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `box-paths PASS`, raw grep `0` hits, `handback paths: 0 hits`.
- Locked QA docs untouched, all mode `444`: v1 kit review sha256 `52b011ca315c1baa69b53b8bae8c3cf883691c0213b307cfb625af3e4601e99f`; v2 kit review sha256 `7f78111b79cbe5fcc41a4d83b4635fa048ab9f564cb8ba46642828f26d57984f`; branch review sha256 `a51825d341bf45bcdc80bc17d2edb53b6d2729f80a454e24275ae3a6748276c8`.

## 2. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1599` tests, `1599` pass, `0` fail, `check:floor OK (pass 1599, floor 1599)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `0` violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- On the merge commit, `check:diff` reports that `HEAD c6e93045` is the base itself, so it checks only uncommitted lines. The product diff against `206c2059` is the `398`-line step above, and the four blobs match the reviewed branch.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted Checks tests: `17` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6141`, `6142`, `6143`: each `37 ok`, `SMOKE PASS`.

## 3. Live Spot-checks on `c6e93045`

| Case | Exit | Result |
|---|---|---|
| `pixel-proof.ts --page <built play-stage> --verbose` | `0` | `pixel-proof PASS`. Combat, roam and vertical boards measured `L=0 R=0 bot=0` at all 3 viewports. |
| `kit-presend --pixels <built play-stage> --ui <built Maker>`, run 1 | `0` | `kit-presend PASS` |
| Same combined run, run 2 | `0` | `kit-presend PASS` |
| Same combined run, run 3 | `0` | `kit-presend PASS` |
| `--pixels {}` | `1` | `pixels: config names no page and no shots`, no stack trace |
| Uneven overlapping `nav.toolbar.dock6`, no `dockSelector` | `1` | `ui: ... dock: uneven slot widths` and `ui: ... dock: overlapping slots`, no stack trace |

The branch review's one-off `roam-demo` edge-cut at `360x800@3` did not recur in these three combined runs, and the verbose roam line at that viewport measured `L=0 R=0 bot=0`.

## 4. Sign-off

**Verdict: `PASS`.** PR #209 is on `origin/main` as `c6e93045`, identical to the reviewed tip `9d183389`. Gates, smokes, and the live pixel and Maker checks pass. `gh-pages` was not changed.
