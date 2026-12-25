# Step Checks r2 Kit Review: Check B Core (`kit-presend`, Parts 1–5)

**Verdict: `NOT OK`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/checks-r2-chatA`
- **Base:** `origin/main` `61c1e8228aaeb3b7b0544762c8b164083ed0a55e` (`FLOOR 1589`; `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`)

The kit lock, trial tree, pins, gates and the listed acceptance cases pass. The reference `tools/checks/kit-presend.ts` still breaks its own output contract on ordinary bad inputs: a missing `#board`, a missing `selector-visible` target, a missing page file, or invalid JSON throws an uncaught exception. The process exits `1` with a stack trace, prints no `kit-presend FAIL` line, and drops reasons already collected. An unknown regression `check` is ignored and can still print `kit-presend PASS`. Do not send this kit until those are fixed in the reference diff and the guide says the same behaviour.

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-checks-r2.md: OK`.
- `step-checks-r2.md`: `428` lines, sha256 `168d8c87171c7045b112bb288552620b072305edc73f6cb8bd5d8baf8180c9a2`. The top-level copy is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `fed837be0bbc992070fadbf14ec926f73aa31276c9a50934d422950d8d67b194`.
- `SHA256SUMS`: sha256 `e767e4d8808c5ff6b631376f2a8556f92eeca18d5977983e33bc9f07bdcba384`.
- The paste names branch `step/checks-r2-chatA`, base `61c1e8228aaeb3b7b0544762c8b164083ed0a55e` (`FLOOR 1589`), guide `428` lines with the sha above, the same 3 files as the Files table, and the 3-file handback set under `handback/step-checks-r2/r1/`. Gates in the paste are `1595` pass / `FLOOR 1595`. No stale base, FLOOR or commit references.
- `Done means` matches the brief split: parts 1–5 (`lock`, `lint`, `smoke`, `pages`, `regressions`). Pixel proof, part 6 and part 7 stay in `r2b`; Check C stays in `r3` / `r3b`. No scope creep into those parts.
- Box paths: `node tools/checks/box-paths.ts` on the kit gives `box-paths PASS`. A raw grep finds only the standard builder `TMPDIR` line (guide line 47, paste line 10).
- CEO attributions: the guide mentions a CEO-decision line only as the lint rule that requires a `via` credit. No design detail is attributed to the CEO.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `61c1e822`.
- **Trial tree:** `8ee0a29c079b2485273a77047dc68a433c7c70cf` (exact match).
- **Step size:** `step-size: 348 changed lines (+347 -1)`, within the `350` target and the `400` cap.
- **Changed paths:** exactly the 3 files in the Files table.
- **Files table, 3/3 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `8ba317efe6514989ffa10aed441e6c2f0b684879` | `99814cec1f592dfea5b4d02bc5ce8beae7e029da` |
| `tests/tools/checks-kit-presend.test.ts` | A | — | `c5cc9f332e15cf5d815f43a65707859e9b4b8123` |
| `tools/checks/kit-presend.ts` | A | — | `b8effdad78a9a557b416629b02ed7fba9ee69e8d` |

- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/check-diff.ts`, `scripts/`.
- **Build law on added lines:** no `setTimeout`, `setInterval` or `requestAnimationFrame` calls (the Law 13 pattern only appears as a lint regex and in a test fixture). Reuses `collectHits`, `printResult` / `printUsage`, and `rule8` / `rule8Hunk` / `law12` / `hunks`. Law 12 defaults are named in `DEF`. Playwright is loaded only through `PLAYWRIGHT_CORE`, and Chrome through `CHROME` / `CHROME_PATH`. On the success path the local server and browser close in `finally`. No leaked Chrome process was left after the crash cases.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1595` tests, `1595` pass, `0` fail, `check:floor OK (pass 1595, floor 1595)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `0` violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted `tests/tools/checks-box-paths.test.ts` + `tests/tools/checks-kit-presend.test.ts`: `13` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6071`, `6072`, `6073`: each `37 ok`, `SMOKE PASS`.

## 4. Live `kit-presend` Runs

Positive runs, with `PLAYWRIGHT_CORE` and `CHROME` set:

- `handoff/steps/tests/step-f3c-b2s` with `--file-mode 644`, its `smoke.mjs`, built standalone play (`?preset=combat-demo`) and built trial page: `kit-presend PASS`, exit 0, followed by `SHA256SUMS`-format lines for the locked kit files, the guide and the paste.
- Dogfood on the locked Checks r2 kit, with the same play pages and regression entries: `kit-presend PASS`, exit 0.

Negative runs that the tool does catch (exit `1`, tagged reason):

- `lock`: changed sum, file mode `644` when `444` is expected, kit dir mode `775`, nested dir mode `700`, unresolved paste sha256, unresolved 40-hex commit, wrong quoted line count, quoted `step-size: 401` (passes again with `--cap 500`), embedded diff of `401` added lines, missing `SHA256SUMS`, missing listed file.
- `lint`: box path, CEO decision missing `via`, stale sha256 of a locked file, stale `item.txt:99` and `item.txt L7`, Rule 8 in a `ts` block and in a `diff` block, Law 12 bare literal, Law 13 `setInterval`. `--credit "via QA"` accepts `via QA` and the default credit list rejects it.
- `smoke`: two sequential runs on distinct non-zero ports (`41577` then `46459`); `SMOKE FAIL` printed with exit 0; non-zero exit on both runs; flake (first run pass, second fail) reported as `smoke: flake`.
- `pages`: maker-only config rejected; flat single-colour `#board` and a flat CSS background `#board` reported as `#board is empty or flat colour`; multi-colour board and the real standalone plus trial pages pass.
- `regressions`: failing `non-empty-board` reported as `regressions: r4-blank-board`; hidden `#board` reported as `selector-visible` not visible; planted console error reported by entry name.
- Usage: no args, unknown flag, missing value, missing `--paste`, missing guide, bad `--cap`, missing kit: each exit `2` with the usage line. Checked kit bytes and modes unchanged after a pass.

## 5. Must-fix

### M1. A missing board or selector crashes instead of a tagged FAIL, and earlier reasons are lost

`measureBoard` calls `locator(...).first().boundingBox()` with no catch. If the selector never appears, Playwright throws `TimeoutError` after 30 s. The exception leaves `runCheck`, so `printResult` never runs.

Repro, from the trial tree, with `PLAYWRIGHT_CORE` and `CHROME` set:

1. Make a page with no `#board`, for example `<p>no board here</p>`, and a pages config `[{ "name": "standalone", "path": "<that page>" }]`.
2. Run `node tools/checks/kit-presend.ts --kit <clean kit> --guide <guide> --paste <paste> --pages <that config>`.
3. Actual: exit `1`, stdout empty, stderr is an uncaught `locator.boundingBox: Timeout 30000ms exceeded`. Expected: `kit-presend FAIL (1 reasons)` and `pages: standalone: #board is empty or flat colour` (or an equivalent tagged `pages:` reason).
4. Same crash for a regression entry `{ "name": "absent-selector", "page": "<good page>", "check": "selector-visible", "selector": "#nope" }`. Expected: `regressions: absent-selector: selector #nope not visible`.
5. Combine a lock failure with that regression entry: set one kit file to mode `644`, then run with `--regressions` pointing at the absent selector. Actual: stdout empty, so `lock: file mode ... is 644 want 444` is never printed. The brief requires one pass that collects every reason.

A hidden element is handled (`selector-visible` reports not visible). Only an absent element times out.

### M2. Missing page file and invalid JSON crash the same way

- Pages config naming a file that does not exist: exit `1`, uncaught `ENOENT` from `lstatSync` in `measureBoard`, no `kit-presend FAIL` line.
- Pages config that is not JSON: exit `1`, uncaught `SyntaxError` from `JSON.parse`.
- Regressions file that is a JSON object rather than an array: exit `1`, uncaught `TypeError` (`is not iterable`).

These are input errors or check failures. They must print the usage line and exit `2`, or a tagged `pages:` / `regressions:` reason and exit `1`. They must not abort with a stack trace.

### M3. An unknown regression `check` is skipped and the run can PASS

`checkRegressions` only tests `non-empty-board`, `selector-visible` and `no-console-errors`. Any other `check` string adds no reason.

Repro: regressions file `[{ "name": "unknown-check-entry", "page": "<flat board page>", "check": "hidden-sprites" }]`. Actual: exit `0`, `kit-presend PASS`. Expected: a tagged failure naming `unknown-check-entry`, because the entry was not run. Pixel-only entries belong to part 6 (`r2b`) and must not be treated as passed here.

## 6. Non-blocking Notes

- `--out <dir>` is parsed and never used. The sums block is printed to stdout. Either write the block to `--out` or drop the flag from the usage line.
- Pages and regressions render only `360×800` at DPR `1`. The brief's common rule names three viewport configs for every rendered check. Part 6 is where the three configs are required by name, and a flat board is flat at any of them, so this is not a send blocker by itself.
- On PASS, the sums block repeats the guide and paste, and prints the path as given on the command line, including an absolute path when the caller passed one. The locked-file lines are relative to the current directory.
- If `PLAYWRIGHT_CORE` is unset, loading `playwright-core` throws instead of a tagged failure. The gates already require that variable for live page checks.

## 7. Sign-off

**Verdict: `NOT OK`.** Fix M1, M2 and M3 in the reference diff, keep the three-file scope and the `400` cap, and return the kit for one rework review.
