# Step H4c r1 v2 Kit Review: Combat Test Realm Chaos Test

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/h4c-r1-chatA`
- **Base:** `origin/main` `eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd` (`FLOOR 1602`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.
- **Rework of:** QA M1 from the v1 kit review (the solid-crate landing check was tautological).

## 1. Locked Kit Integrity

- v2 kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-h4c.md: OK`.
- `step-h4c.md`: `366` lines, sha256 `add985fa09fa34d9b6a847c0d186a3eced2df95409e7f72f27cbd90729ec32b5`. The top-level copy `step-h4c-v2.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `785863de176faac01567251873899b04abed98f388d53adfaf687c1f71b231a4`.
- `SHA256SUMS`: sha256 `9854459be852c391d369ab2d399d4996af1db9748d1b6005c06bfaa67356d7cc`.
- The paste names branch `step/h4c-r1-chatA`, base `eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd`, guide `366` lines and sha256 `add985fa...`, hand-back `handback/step-h4c/r1/HANDBACK.md`, trial `278` (`+277 -1`), and `FLOOR 1605`. These match the v2 guide. No stale base, FLOOR or commit references.
- Box paths: `node tools/checks/box-paths.ts` on the v2 kit folder and on the guide and paste gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10).
- CEO attributions: the only CEO mention is the standing rule "nothing public without CEO SEND via CoS". No design detail is attributed to the CEO.
- `node tools/checks/kit-presend.ts --kit <kit> --paste <paste> --guide <guide>`: exit `0`, `kit-presend PASS`.
- **v1 untouched:** v1 kit directory mode `755`, files mode `444`. v1 `step-h4c.md` `364` lines, sha256 `24587fc85e9c06a0456b5de278e316be9573a293d190f64e838a922a8fd72eda`, byte-identical to the top-level `step-h4c.md`. v1 paste sha256 `2bd1144601ca947dfc00e82b8933ee6eee21df595a4fe5fe3f83a13283fbe614`. v1 `SHA256SUMS` sha256 `f4a0a123d1d499161ddc153a6f871d6191cb35d6dcb31bffd63893265ad3eae6`, `sha256sum -c` OK. v1 review `step-h4c-r1-kit-review.md` mode `444`, `89` lines, sha256 `0d8887552d8a2342264428be77dde5704b2091e6a69b46f1c3d24bb2e7b47cbb`.
- Fresh anonymous clone: `origin/main` is `eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd` and `origin/gh-pages` is `f025993bfbbb79732a59f7640b80066b013115e5`. The trial was applied on `eb8fba9a`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `eb8fba9a`.
- **Trial tree:** `d78a92f4fb11313d70aa41ea2d8bb8ae0a17d5d0` (exact match).
- **Step size:** `step-size: 278 changed lines (+277 -1)`, inside the `300` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 2 files in the Files table.
- **Files table, 2/2 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob | Lines |
|---|---|---|---| ---: |
| `tests/FLOOR` | M | `3c8cfd3f0ea30df38bba8c89397f5c2688a44ed0` | `f1c7d2b9800105fbdbb9efd666d3331b84fec34d` | 1 |
| `tests/runtime/h4c-combat-chaos.test.ts` | A | (new) | `3550551fb4aee3862971393f84081e49cbcf84d1` | 276 |

- `tests/FLOOR` reads `1605`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Zero product-code diff:** `src/`, `tools/`, `scripts/`, `package.json` all `0` diff.

## 3. M1: Independent Solid-Crate Oracle

- v2 adds `onSolid(p)`. It is true when an item in `items` is solid, is in the current area, and sits on `p`; or when the area is `LOOT_CRATE.area` and `p` is `LOOT_CRATE.at`; or when the area is `combat` and `p` is the hardcoded obstacle `{ c: 4, r: 2 }`.
- The actor landing check is now `walkable(at, []) && !onSolid(at)`. Every tile of an accepted tap path uses the same independent check. `solidInteractableTiles` still drives movement through `blocked()`, as the page does, but it is no longer the oracle.
- The crate tile is also pinned by `LOOT_CRATE.at`, so the check does not depend on `solidInteractableTiles` even if an item's `solid` flag changed.
- Determinism is unchanged: `mulberry32`, no `Math.random()`, no `setTimeout`, `setInterval`, `requestAnimationFrame` or `Date.now()`. `performance.now()` only prints elapsed time. The three tests still import the real play-stage modules. Law 12: `||` remains boolean logic, not a default.

**M1 plant, then restore:**

1. In `tools/play-stage/roam-interact.ts`, `solidInteractableTiles` was changed to return `[]`.
2. `node --test --test-name-pattern="H4c roam-interact" tests/runtime/h4c-combat-chaos.test.ts` exited `1`: `1` fail, `AssertionError: seed 7919 op 98: tap path crosses solid or out-of-bounds tile 5,3`. This matches the v2 guide.
3. `tools/play-stage/roam-interact.ts` was restored. `git write-tree` returned to `d78a92f4fb11313d70aa41ea2d8bb8ae0a17d5d0`.

M1 is fixed.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1605` tests, `1605` pass, `0` fail, `check:floor OK (pass 1605, floor 1605)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- `node --test tests/runtime/h4c-combat-chaos.test.ts`, twice: both `3/3` pass. Run 1 `395.7 ms` (combat `181.9`, afterglow `33.6`, interact `39.1`). Run 2 `396.7 ms` (combat `181.3`, afterglow `33.0`, interact `36.0`). Both under `500 ms`.
- `3x` b2s smoke, sequential, ports `6221`, `6222`, `6223`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 5. Sign-off

**Verdict: `OK TO SEND`.** The v2 lock, trial tree, blobs, size and pins match. M1 is fixed: the planted empty `solidInteractableTiles` now fails the roam-interact test at `seed 7919 op 98` on crate tile `5,3`. Gates, the chaos file twice, and three sequential smokes pass. v1 and the v1 review are untouched. The kit may go to the builder on branch `step/h4c-r1-chatA`.
