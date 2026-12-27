# Phase 1c.1 Wave 1 Step A1-1e r1 Post-Merge Check (PR #221): Bayer Dithering and Procedural Textures

**Verdict: PASS**

- **Checked:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `116b4aa24e396195fa57f32934810fe94ab2d890` (`docs(qa): add step A1-1e r1 build review`, tree `417a2fb8781953daf31b80baaab060aa6ca4dfbb`)
- **Merge commit on `origin/main` (`HEAD^`):** `32debef4534d0736512a90a05a28057527c4a7e4` (`Merge PR #221: feat(art): Phase 1c.1 Wave 1 Step A1-1e r1 — Bayer dithering and procedural textures`)
- **Parents:** `0017a0f589251da03f76256a663d2e8e883f6689` (A1-1e r1 kit commit) + `274807a7ff28950c3206760ee2edc3997a6e756d` (reviewed branch tip)
- **Tree:** `8b6e208e5698ac5d7d938ffbf02e21ffde1918f9`
- **CEO merge OK:** `OK to merge 274807a7` (2026-12-27 05:20 London time, UTC+0)

## 1. Git State

- `origin/main` is `116b4aa24e396195fa57f32934810fe94ab2d890`, with parent `32debef4534d0736512a90a05a28057527c4a7e4` and tree `417a2fb8781953daf31b80baaab060aa6ca4dfbb`. `git diff --name-status 32debef4 116b4aa2` adds only `docs/qa/step-a1-1e-r1-build-review.md` (blob `f19ee58016804046cb35834d6f82350bfd2a2600`), sha256 `f019247c0721b579fba98f21786928d443f179f3f1a127c0882a2e561ddf31e6`, byte-identical to the locked build review (mode `444`).
- The merge `32debef4534d0736512a90a05a28057527c4a7e4` has parents `0017a0f589251da03f76256a663d2e8e883f6689` and `274807a7ff28950c3206760ee2edc3997a6e756d`, and tree `8b6e208e5698ac5d7d938ffbf02e21ffde1918f9`. All match the report, and the tree equals the reviewed tip tree and the branch review merge-tree.
- `origin/step/a1-1e-r1-chatA` and `refs/pull/221/head` are still `274807a7ff28950c3206760ee2edc3997a6e756d`.
- `git diff 274807a7 32debef4` is empty (`0` lines), so the merge is exactly the reviewed branch tip. `git merge-tree --write-tree` of the two parents writes the same tree, exit 0.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `0017a0f5`, the merge changes the 4 product files plus the 3 hand-back files (`7 files changed, 415 insertions(+), 1 deletion(-)`). `origin/main` adds only the build review on top of that.
- `docs/maker/steps/step-a1-1e.md` on `origin/main`: sha256 `c86388e614912e5ea7b6397db06fcdc38adbaf6268bc1c3d83f6d3b97368b7bd`. `docs/qa/step-a1-1e-r1-kit-review.md`: sha256 `a014e9b51ff700ae4db650e6bb0e99e5f5538859a3efbfbea7c84d99d0ac0629`.
- **Files table, 4/4 blobs match the branch review (same at `32debef4` and `116b4aa2`):**

| File | Blob |
|---|---|
| `src/art/shade-modes.ts` | `0a91fb980fd9293b5035ffd389d0e47c55436e32` |
| `src/art/index.ts` | `7519baf499fcac154fac121af77f8b39f7e213e0` |
| `tests/FLOOR` | `49e657f9703eedf4735d25ca7983a5464809fb23` |
| `tests/art/a1-1e-shade-modes.test.ts` | `fe10b2bd2f2b9bc811fb6f9b77113c2043964ca4` |

- `tests/FLOOR` reads `1651`.
- **Step size:** `step-size: 336 changed lines (+335 -1)` against `0017a0f5`, measured on the merge `32debef4`, exit 0. On `origin/main` `116b4aa2` the same command prints `406 changed lines (+405 -1)`, because it counts the `70`-line QA build review doc added after the merge; the product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `0017a0f5`:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` and `data/` all `0` diff.
- **Hand-back:** `handback/step-a1-1e/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `0017a0f5..274807a7^`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, the raw grep finds `0` hits, and `handback-paths.py` gives `handback paths: 0 hits`.

## 2. Automated Gates (freshly run on `origin/main` `116b4aa2`)

- `npm ci`: exit 0.
- `npm run green`: exit 0; `1651` tests, `1651` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1651, floor 1651)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`209` modules, `593` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main`. Run separately against `0017a0f5`: `check:diff findings: 0 (base 0017a0f5)`, exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `node --test tests/art/*.test.ts`: `51/51` pass. `node --test tests/art/a1-1e-shade-modes.test.ts`: `6/6` pass. The five-file list (A1-1e through A1-1a): `31/31` pass.
- `3x` b2s smoke, sequential, ports `8991`, `8992`, `8993`: each `37 ok`, `0` FAIL, `SMOKE PASS`.
- The working tree stayed clean after the gates, and `HEAD` stayed `116b4aa2`.

## 3. Verdict

**PASS.** The merge matches the reviewed branch tip `274807a7` exactly, the doc push adds only the locked build review, all gates and smokes pass, and `gh-pages` is untouched.
