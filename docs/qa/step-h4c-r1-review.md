# Step H4c r1 Branch Review: Combat Test Realm Chaos Test

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `step/h4c-r1-chatA`
- **Tip:** `bc42ade55a67539968ef8d1a1f8252957f1e6255`, tree `fe362dd7f84ccb8500781c89ad3597dc3abcceff`
- **Code head:** `ce4723724ebc090cc761b4441e8dd20e134a0dc3`, tree `e818b0329e511892269b2e077a4cd158226a3b9e`
- **Base:** `origin/main` `f1d5677ac341b9e4589724230b22b5526e3f9ae1` (H4c r1 v2 kit commit). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.

## 1. Git, Mergeability, Blobs, Size, Pins

- Tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) match the reported values. The code head's parent is `f1d5677a`. Merge-base of `origin/main` and the tip is `f1d5677a`.
- Both branch commits are authored and committed by `G-TileEngine@users.noreply.github.com`. The range has `0` merge commits.
- `git merge-tree --write-tree origin/main HEAD` exits `0` with no conflicts. The merge tree is `fe362dd7f84ccb8500781c89ad3597dc3abcceff`, the same as the tip tree.
- The tip adds only the 3 hand-back files on top of the code head. From `origin/main` to the code head, the only changes are the 2 Files-table files.
- `docs/maker/steps/step-h4c.md` on `origin/main` is `366` lines, sha256 `add985fa09fa34d9b6a847c0d186a3eced2df95409e7f72f27cbd90729ec32b5`. The same file on the tip has that sha256.
- **2/2 Files-table blobs match the locked H4c r1 v2 kit review:**

| File | Base blob | Branch blob |
|---|---|---|
| `tests/FLOOR` | `3c8cfd3f0ea30df38bba8c89397f5c2688a44ed0` | `f1c7d2b9800105fbdbb9efd666d3331b84fec34d` |
| `tests/runtime/h4c-combat-chaos.test.ts` | (new) | `3550551fb4aee3862971393f84081e49cbcf84d1` |

- **Step size:** `step-size: 278 changed lines (+277 -1)` against `f1d5677a`, inside the `300` target and the `400` cap. `tests/FLOOR` is `1605`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Zero product-code diff:** `src/`, `tools/`, `scripts/`, `package.json` and `docs/` all `0` diff from `f1d5677a` to the tip.
- Locked reviews untouched, both mode `444`: v1 `step-h4c-r1-kit-review.md` sha256 `0d8887552d8a2342264428be77dde5704b2091e6a69b46f1c3d24bb2e7b47cbb`; v2 `step-h4c-r1-v2-kit-review.md` sha256 `05aea452b897aee21730d2d35d1453886df969adfbaa9dc4230abc6effb0dcf8`. The copies committed on `origin/main` have the same sha256 values.

## 2. Hand-back Audit

- `handback/step-h4c/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts` on that folder: `box-paths PASS`. Raw grep: `0` hits. `handback-paths.py handback/step-h4c`: `handback paths: 0 hits`. The branch diff against `f1d5677a` is also `box-paths PASS`.
- `node tools/checks/qa-verify.ts pr --branch origin/step/h4c-r1-chatA --base f1d5677ac341b9e4589724230b22b5526e3f9ae1 --guide docs/maker/steps/step-h4c.md --skip-green`: exit `0`, `qa-verify PASS`.
- Claims checked against the branch:
  - Guide sha256 `add985fa...` and `366` lines: match.
  - Base `f1d5677a`, its parent `eb8fba9a`, code head `ce472372`, code tree `e818b032`: match.
  - `changed-files.txt` and `stat.txt` match `git diff` from the kit commit to the code head (`2` files, `+277 -1`).
  - Shipped sha256 of the chaos test `2aa0c0e6bd5378268bd4043665225894f74a3b43431eec999f1365528f627f79`: match.
  - The two blobs quoted in the hand-back match the Files table. The kit base blob of `tests/FLOOR` is `3c8cfd3`.
  - Step size against the kit commit is `278 (+277 -1)`. Against `eb8fba9a` it is `799 (+798 -1)`, exit `1`, and the extra `521` lines are the three kit docs (`366 + 89 + 66`). That explanation is correct.
  - Green `1605/1605`, `FLOOR 1605`, and the new file has `3` tests: match this review.
  - Line references match: seed mix at `tests/runtime/h4c-combat-chaos.test.ts:7`; `mulberry32` at `:17`; v2 crate oracle `onSolid` at `:220`. The Maker references at `home.ts:54`, `grid-patch.ts:105`, `home.ts:301` and `chrome.ts:44` point at the named code. `chrome.ts:44` sets the Play label to `Test`.
  - Pins and `gh-pages` `f025993b` match.
- CEO mention: only the standing rule that Chief Of Staff publishes after the CEO's typed OK. No false design attribution.
- The v2 solid-crate fix is present. Planting `solidInteractableTiles` to return `[]` makes roam-interact exit `1`: `seed 7919 op 98: tap path crosses solid or out-of-bounds tile 5,3`. The product file was restored and the tip tree stayed `fe362dd7`.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1605` tests, `1605` pass, `0` fail, `check:floor OK (pass 1605, floor 1605)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base f1d5677a)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- `node --test tests/runtime/h4c-combat-chaos.test.ts`, twice: both `3/3` pass. Run 1 `391.5 ms` (combat `180.1`, afterglow `31.4`, interact `35.7`). Run 2 `388.3 ms` (combat `178.8`, afterglow `31.7`, interact `36.0`). Both under `500 ms`.
- `3x` b2s smoke, sequential, ports `6231`, `6232`, `6233`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 4. Non-blocking Notes

- The hand-back says the chaos file's own three timings sum to `454.7 ms`, while the node test runner wall clock on the builder was `687 ms`, which it attributes to loading the play-stage modules. On this review the whole process finished in about `390 ms`, under `500 ms`, so the Done-means timing holds here.
- The hand-back records Node `v22.24.0` on the builder machine. This review ran Node `v24.24.0` and npm `11.21.2`. The gates passed here either way.
- The hand-back says `npm ci` was not re-run on the builder because `node_modules` was already installed. This review ran `npm ci` fresh.

## 5. Sign-off

**Verdict: `OK TO OPEN PR & MERGE`.** The branch matches the locked H4c r1 v2 kit, the hand-back claims check out, M1 still fails the planted empty `solidInteractableTiles`, and the gates and three sequential smokes pass. Merge still needs the CEO's typed OK naming `bc42ade5`.
