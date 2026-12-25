# Step H4c r1 Post-merge Check (PR #212)

**Verdict: `PASS`**

- **Checked:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge:** `1b78130dbaafab6c65f0d949106a23346c55c2d3` on `origin/main` (PR #212)
- **Parents:** `f1d5677ac341b9e4589724230b22b5526e3f9ae1` + `bc42ade55a67539968ef8d1a1f8252957f1e6255`
- **Tree:** `fe362dd7f84ccb8500781c89ad3597dc3abcceff`
- **CEO OK:** `OK to merge bc42ade5`

## 1. Git State

- `origin/main` is `1b78130dbaafab6c65f0d949106a23346c55c2d3`. Parents and tree match the reported values.
- `git diff bc42ade5 1b78130d` is empty (`0` lines). The merge tree is the reviewed branch tip tree. `origin/step/h4c-r1-chatA` is still `bc42ade5`.
- `origin/gh-pages` is still `f025993bfbbb79732a59f7640b80066b013115e5`.
- From `f1d5677a` to the merge, the changes are the 2 Files-table files plus the 3 hand-back files.
- **2/2 Files-table blobs match the locked H4c r1 v2 kit review:**

| File | Merge blob |
|---|---|
| `tests/FLOOR` | `f1c7d2b9800105fbdbb9efd666d3331b84fec34d` |
| `tests/runtime/h4c-combat-chaos.test.ts` | `3550551fb4aee3862971393f84081e49cbcf84d1` |

- **Step size:** `step-size: 278 changed lines (+277 -1)` against `f1d5677a`. `tests/FLOOR` is `1605`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Zero product-code diff vs `f1d5677a`:** `src/`, `tools/`, `scripts/`, `package.json`.
- `handback/step-h4c/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `box-paths PASS`, raw grep `0` hits, `handback paths: 0 hits`.
- Locked QA docs untouched, all mode `444`: v1 kit review `step-h4c-r1-kit-review.md` sha256 `0d8887552d8a2342264428be77dde5704b2091e6a69b46f1c3d24bb2e7b47cbb`; v2 kit review `step-h4c-r1-v2-kit-review.md` sha256 `05aea452b897aee21730d2d35d1453886df969adfbaa9dc4230abc6effb0dcf8`; branch review `step-h4c-r1-review.md` sha256 `f2bec0881b00518489793ed465729dff437b40c579f4687285f5e19d004fa61b`.

## 2. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1605` tests, `1605` pass, `0` fail, `check:floor OK (pass 1605, floor 1605)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- On the merge commit, `check:diff` reports that `HEAD 1b78130d` is the base itself, so it checks only uncommitted lines. Rerun with base `f1d5677a` and head `1b78130d`: `check:diff findings: 0 (base f1d5677a)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- `node --test tests/runtime/h4c-combat-chaos.test.ts`, twice: both `3/3` pass. Run 1 `398.7 ms` (combat `186.5`, afterglow `32.0`, interact `36.5`). Run 2 `397.8 ms` (combat `186.4`, afterglow `32.0`, interact `36.6`). Both under `500 ms`.
- `3x` b2s smoke, sequential, ports `6241`, `6242`, `6243`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 3. Sign-off

**Verdict: `PASS`.** PR #212 is on `origin/main` as `1b78130d`, identical to the reviewed tip `bc42ade5`. Gates, the chaos file twice, and three sequential smokes pass. `gh-pages` was not changed.
