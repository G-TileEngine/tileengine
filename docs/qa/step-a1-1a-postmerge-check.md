# Phase 1c.1 Wave 1 Step A1-1a r1 Post-Merge Check (PR #217): Op-ID Attribution

**Verdict: PASS**

- **Checked:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge commit on `origin/main`:** `378485a135467dda08fc07ddd781ebb4c37c7eaf` (`Merge PR #217: Step A1-1a r1: Op-ID Attribution (src/art/)`)
- **Parents:** `80429361735abdebe1b10459c3fbe3dff49c52f4` (A1-1a r1 kit commit) + `5873d6eb21dc06a299a90219281c26017324a1cb` (reviewed branch tip)
- **Tree:** `2ac1a609f85c8129c1c824a0227618e278381764`
- **CEO merge OK:** `OK to merge 5873d6eb`

## 1. Git State

- `origin/main` is `378485a135467dda08fc07ddd781ebb4c37c7eaf`, with parents `80429361735abdebe1b10459c3fbe3dff49c52f4` and `5873d6eb21dc06a299a90219281c26017324a1cb`, and tree `2ac1a609f85c8129c1c824a0227618e278381764`. All match the report, and the tree equals the reviewed tip tree.
- `origin/step/a1-1a-r1-chatA` is still `5873d6eb21dc06a299a90219281c26017324a1cb`.
- `git diff 5873d6eb 378485a1` is empty (`0` lines), so the merge is exactly the reviewed branch tip.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `80429361`, the merge changes the 5 product files plus the 3 hand-back files.
- **Files table, 5/5 blobs match the locked kit review:**

| File | Blob |
|---|---|
| `src/art/index.ts` | `357785d92508dff7f6366552280a1cd5094e7ff9` |
| `src/art/recipe-bake.ts` | `7145690c6a0dc7d1d4b7fb123ab5fcded08aa85a` |
| `src/art/recipe-inspect.ts` | `1ee4de6f2b977514effe1661732f088529e43911` |
| `tests/FLOOR` | `6086cfb0df18551ec37f5d0ca3d966a670916257` |
| `tests/art/a1-1a-op-attribution.test.ts` | `b48b55de969d28d30159e7b2a4e2bcb6f758cd99` |

- `tests/FLOOR` reads `1624`.
- **Step size:** `step-size: 231 changed lines (+227 -4)` against `80429361`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched paths vs `80429361`:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `docs/` and `package.json` all `0` diff.
- **Hand-back:** `handback/step-a1-1a/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, the raw grep finds `0` hits, and `handback-paths.py` gives `handback paths: 0 hits`.
- **Locked QA docs untouched:** the kit review `step-a1-1a-r1-kit-review.md` (sha256 `e743ab85240d6ecc4124c9176cdb5950a804e63309f50ebc269e0d5b782702e3`) and the branch review `step-a1-1a-r1-review.md` (sha256 `b8f3ff746566255064053d7378564ab65eae5261a9089806296b4418ef606e90`), both mode `444`.

## 2. Automated Gates (freshly run on the merge)

- `npm ci`: exit 0.
- `npm run green`: `1624` tests, `1624` pass, `0` fail, `0` skipped, `check:floor OK (pass 1624, floor 1624)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`205` modules, `581` dependencies, no violations), `check:state OK`, `check:law OK`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main`. Run separately against `80429361`: `check:diff findings: 0 (base 80429361)`, exit 0.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0.
- `node --test tests/art/*.test.ts`: `24/24` pass, including `A1-1a` `4/4`. `tests/tools/re1e-runtime-recipes.test.ts`: `6/6` pass.
- `3x` b2s smoke, sequential, ports `6401`, `6402`, `6403`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- The working tree stayed clean after the gates.

## 3. Verdict

**PASS.** The merge matches the reviewed branch tip `5873d6eb` exactly, all gates and smokes pass, and `gh-pages` is untouched.
