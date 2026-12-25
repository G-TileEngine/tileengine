# Step Checks r2 v2 Kit Review: Check B Core (`kit-presend`, Parts 1–5)

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/checks-r2-chatA`
- **Base:** `61c1e8228aaeb3b7b0544762c8b164083ed0a55e` (`FLOOR 1589`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.
- **Rework of:** v1 kit review `NOT OK` (M1 absent board/selector crash, M2 missing page / bad JSON crash, M3 unknown regression check passed).

## 1. Locked Kit Integrity

- v2 kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-checks-r2.md: OK`.
- `step-checks-r2.md`: `482` lines, sha256 `960b81c7904fdfddfe79ee9ebf49eb3b15d57987aebe13bbacf6b8169ea148ea`. The top-level copy `step-checks-r2-v2.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `6dab5f292285bea38ea4b99170b721e2cdbe541b0fb40b01bf5c1d357c35524e`.
- `SHA256SUMS`: sha256 `9f923c60928d6de48126cc477448b3dff512287cb23304e0861e5d6c03476b65`.
- The paste names branch `step/checks-r2-chatA`, base `61c1e8228aaeb3b7b0544762c8b164083ed0a55e` (`FLOOR 1589`), guide `482` lines with the v2 sha, the same 3 files as the Files table, and the 3-file handback set under `handback/step-checks-r2/r1/`. Gates in the paste are `1596` pass / `FLOOR 1596` and targeted `14/14`. No stale base, FLOOR or commit references.
- `Done means` now states the v1 fixes: a missing `#board`, a missing `selector-visible` target, a missing page file, malformed JSON, or non-array JSON is a tagged `pages:` or `regressions:` FAIL (exit `1`), never an uncaught exception, and earlier `lock:` reasons stay in the output. An unknown regression `check` fails as `regressions: <name>: unknown check <check>`.
- Box paths: `node tools/checks/box-paths.ts` on the v2 kit gives `box-paths PASS`. A raw grep finds only the standard builder `TMPDIR` line (guide line 49, paste line 10).
- CEO attributions: the guide mentions a CEO-decision line only as the lint rule that requires a `via` credit. No design detail is attributed to the CEO.
- v1 untouched: the v1 kit folder `checks-r2/` still mode `755` with files `444`; guide sha256 `168d8c87171c7045b112bb288552620b072305edc73f6cb8bd5d8baf8180c9a2`; paste sha256 `fed837be0bbc992070fadbf14ec926f73aa31276c9a50934d422950d8d67b194`; `SHA256SUMS` sha256 `e767e4d8808c5ff6b631376f2a8556f92eeca18d5977983e33bc9f07bdcba384`; top-level `step-checks-r2.md` still that guide sha. v1 review `step-checks-r2-kit-review.md` still mode `444`, sha256 `94e7166103dd2b0c59e2bb9e4f5188d29a8022887286617ec014c4b938eaf606`.
- `origin/main` is now `b48fccfe1f9b83f8cd3c4f8ce9f4cecdad13b848`, one docs-only commit after `61c1e822` (`docs/maker/combat-test-realm.md`, +124). The paste allows a docs-only move. The trial was applied on `61c1e822`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `61c1e822`.
- **Trial tree:** `4e12340cab5106b6610ff44f65d765f052daab7e` (exact match).
- **Step size:** `step-size: 400 changed lines (+399 -1)`, exactly the `400` hard cap. The guide states the `350` target is missed because the v2 fixes and their test do not fit under `350` without joining lines. `check:diff findings: 0`, so Rule 8 did not flag joined statements.
- **Changed paths:** exactly the 3 files in the Files table.
- **Files table, 3/3 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `8ba317efe6514989ffa10aed441e6c2f0b684879` | `00e37d62ba72347d62bc56900577efad0119a804` |
| `tests/tools/checks-kit-presend.test.ts` | A | — | `dbf4a8a8bc68fad36f44980225f9a768ea277810` |
| `tools/checks/kit-presend.ts` | A | — | `28aea23fa5f0447f7197a77d65ba029b88fc7402` |

- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/check-diff.ts`, `scripts/`.
- **Build law on added lines:** no `setTimeout`, `setInterval` or `requestAnimationFrame` calls. Absent selectors use `count()` and a `boundingBox` timeout of the named `waitMs` (`350`). Probe errors are caught and reported as a flat/absent board. The local server and browser close in `finally`, including when launch fails. Scope stays parts 1–5.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1596` tests, `1596` pass, `0` fail, `check:floor OK (pass 1596, floor 1596)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `0` violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted `tests/tools/checks-box-paths.test.ts` + `tests/tools/checks-kit-presend.test.ts`: `14` pass, `0` fail, including the new v2 test `bad page inputs fail with tagged reasons and keep earlier lock reasons`.
- `3×` b2s smoke, sequential, ports `6084`, `6085`, `6086`: each `37 ok`, `SMOKE PASS`. An earlier attempt on port `6081` failed with `EADDRINUSE` because that port is held by the box websockify listener, not by the smoke. Ports `6082` and `6083` had already passed (`37 ok`, `SMOKE PASS`) before the rerun.

## 4. M1–M3 Rework Repros

All runs used `PLAYWRIGHT_CORE` and `CHROME`. Elapsed times are wall time of the whole command.

| Case | Exit | Result | Time | Stack trace |
|---|---|---|---|---|
| M1 page with no `#board` (`<p>no board here</p>`) | `1` | `kit-presend FAIL (1 reasons)`; `pages: standalone: #board is empty or flat colour` | `1227 ms` | none |
| M1 absent `selector-visible` target `#nope` | `1` | `kit-presend FAIL (1 reasons)`; `regressions: absent-selector: selector #nope not visible` | `1217 ms` | none |
| M1 file mode `644` + absent `#nope` | `1` | `kit-presend FAIL (2 reasons)`; both `lock: file mode ... is 644 want 444` and `regressions: absent-selector: selector #nope not visible` | `1206 ms` | none |
| M1 file mode `644` + absent `#board` | `1` | both the `lock:` mode reason and the `pages:` flat/empty reason | `1199 ms` | none |
| M2 missing page file | `1` | `pages: standalone: missing page ...` | `319 ms` | none |
| M2 file mode `644` + missing page file | `1` | both the `lock:` mode reason and the `pages:` missing-page reason | `323 ms` | none |
| M2 malformed `--pages` JSON | `1` | `pages: ... is not a JSON array` | `324 ms` | none |
| M2 non-array `--pages` JSON `{}` | `1` | `pages: ... is not a JSON array` | `313 ms` | none |
| M2 non-array `--regressions` JSON `{}` | `1` | `regressions: ... is not a JSON array` | `318 ms` | none |
| M2 file mode `644` + malformed `--pages` JSON | `1` | both the `lock:` mode reason and the `pages:` JSON reason | `319 ms` | none |
| M3 unknown check `hidden-sprites` | `1` | `regressions: unknown-check-entry: unknown check hidden-sprites` | `312 ms` | none |
| Missing regression page + file mode `644` | `1` | both the `lock:` mode reason and `regressions: gone: missing page ...` | — | none |

M1 no longer waits the old 30 s Playwright timeout. Flat `#board` still fails (`pages: standalone: #board is empty or flat colour`). Maker-only config still fails. A changed kit sum still fails `lock: sha256 mismatch item.txt`. No args still exits `2` with the usage line.

## 5. Positive Runs

- `handoff/steps/tests/step-f3c-b2s` (`--file-mode 644`) with its smoke, built standalone play and built trial page (`?preset=combat-demo`), plus regression entries: exit `0`, `kit-presend PASS`, followed by `SHA256SUMS`-format lines.
- Dogfood on the locked v2 kit with the same pages and regressions: exit `0`, `kit-presend PASS`.

## 6. Non-blocking Notes

- Counted size is exactly `400`, the hard cap, above the `350` target. The guide names that. It is allowed.
- `--out <dir>` is still parsed and unused. The sums block is printed to stdout. Carried from v1, not a send blocker.
- Pages still render at `360×800` DPR `1` only. The three viewport configs are named for part 6 in `r2b`.
- On PASS, the sums block repeats the guide and paste and echoes the path as given on the command line.

## 7. Sign-off

**Verdict: `OK TO SEND`.** M1, M2 and M3 from the v1 review are fixed and independently reproduced. The v2 kit may go to the builder on branch `step/checks-r2-chatA`.
