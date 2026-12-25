# Step Checks r2 Post-Merge Check (PR #208)

**Verdict: `PASS`**

- **Checked:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge commit on `origin/main`:** `5bb7893843df4e5f5b52ac80b431d7a903c02d8c` (`Merge PR #208: Step Checks r2: Check B Core (kit-presend, Parts 1-5)`)
- **Parents:** `a7ea6c41c554e3354f94b4f11d7c89f8524dec99` + `6036de249e03d40b3214065e9ea770921ee43934`
- **Tree:** `b8334510742694009ef7436265b20fd0be517e40`
- **CEO OK:** `OK to merge 6036de24`

## 1. Git State

- `origin/main` is `5bb7893843df4e5f5b52ac80b431d7a903c02d8c`. Parents and tree match the reported values.
- `git diff 6036de24 5bb78938` is empty.
- `origin/gh-pages` is untouched at `f025993bfbbb79732a59f7640b80066b013115e5`.
- **3/3 Files-table blobs match the locked Checks r2 v2 kit review:**

| File | Blob |
|---|---|
| `tests/FLOOR` | `00e37d62ba72347d62bc56900577efad0119a804` |
| `tests/tools/checks-kit-presend.test.ts` | `dbf4a8a8bc68fad36f44980225f9a768ea277810` |
| `tools/checks/kit-presend.ts` | `28aea23fa5f0447f7197a77d65ba029b88fc7402` |

- `step-size: 400 changed lines (+399 -1) against a7ea6c41: 150-400: normal`. The merge adds the 3 code files plus the 3 handback files, nothing else.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched, 0 diff vs `a7ea6c41`:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/check-diff.ts`.
- `handback/step-checks-r2/r1/` has exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, raw grep `0` hits, and `handback-paths.py` prints `handback paths: 0 hits`.
- Locked QA docs remain mode `444` and unchanged: `step-checks-r2-kit-review.md` `94e7166103dd2b0c59e2bb9e4f5188d29a8022887286617ec014c4b938eaf606`; `step-checks-r2-v2-kit-review.md` `e5220411529192b8f19d296ef0103179e1cb45df91a3f49d26c0b33c8a2aafa2`; `step-checks-r2-review.md` `f928d15531dab269b74ccc978b2d85b90ef466dcbff2bfa67a0c31b824c23bd7`.

## 2. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: exit 0, `1596` tests, `1596` pass, `0` fail, `check:floor OK (pass 1596, floor 1596)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, `0` violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted `tests/tools/checks-box-paths.test.ts` + `tests/tools/checks-kit-presend.test.ts`: `14` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6101`, `6102`, `6103`: each exit 0, `37 ok`, `SMOKE PASS`.

## 3. Live `kit-presend` on Merged Main

- Dogfood on the locked v2 kit, with built standalone play and trial pages (`?preset=combat-demo`) and a combat-demo regression entry: exit `0`, `kit-presend PASS`, followed by `SHA256SUMS`-format lines. stderr empty.
- Missing page file: exit `1`, `kit-presend FAIL (1 reasons)`, `pages: standalone: missing page ...`. stderr empty.
- Page with no `#board`: exit `1`, `kit-presend FAIL (1 reasons)`, `pages: standalone: #board is empty or flat colour`. stderr empty.
- Unknown regression check `hidden-sprites`: exit `1`, `kit-presend FAIL (1 reasons)`, `regressions: unknown-check-entry: unknown check hidden-sprites`. stderr empty.

## 4. Sign-off

**Verdict: `PASS`.** Merged `main` `5bb78938` matches the reviewed branch tip `6036de24`, and the gates, smokes and live `kit-presend` checks pass.
