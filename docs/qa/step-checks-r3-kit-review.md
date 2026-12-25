# Step Checks r3 Kit Review: Check C Core (`qa-verify`: `publish`, `pr`, `phone`)

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/checks-r3-chatA`
- **Base:** `origin/main` `2373f3401d46f4f9d10e1a1885bc062bb8ea054c` (`FLOOR 1599`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-checks-r3.md: OK`.
- `step-checks-r3.md`: `477` lines, sha256 `e6c3cb12de7485526fe46f271dabe2b3b1cdfc191c3f8ca51a0c452458d96191`. The top-level copy `step-checks-r3.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `5c5ff2221d0b85f612a07f96173376d48b2cf3490f8638e4dce668fc34010128`.
- `SHA256SUMS`: sha256 `9bc030f15608b40b774ed127644a66ffae9e445b179da2005dac00443e8befb4`.
- The paste names branch `step/checks-r3-chatA`, base `2373f3401d46f4f9d10e1a1885bc062bb8ea054c`, guide `477` lines and sha256 `e6c3cb12...`, hand-back `handback/step-checks-r3/r1/HANDBACK.md`, trial `394` (`+393 -1`), and `FLOOR 1601`. These match the guide. No stale base, FLOOR or commit references.
- Box paths: `node tools/checks/box-paths.ts` on the kit folder and on the guide gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment and the named `tmp` default (guide Decisions, guide Done means, paste line 10, and the same two literals inside the embedded diff).
- CEO attributions: the only CEO mention is the standing rule "nothing public without CEO SEND via CoS". No design detail is attributed to the CEO.
- Brief compliance (`GROK-BUILD-BRIEF.md`, part `r3`): Check C core with `publish`, `pr` and `phone`, reusing `box-paths.ts` and `report.ts` unedited; exit codes 0/1/2; read-only inputs; temp folders under `TMPDIR`. Check C `pixels` is deferred to `r3b`, and `pixels` as a subcommand exits `2` with the usage line.
- `node tools/checks/kit-presend.ts --kit <kit> --paste <paste> --guide <guide>`: exit `0`, `kit-presend PASS`, sums block matches the locked shas.
- `origin/main` is `2373f3401d46f4f9d10e1a1885bc062bb8ea054c` and `origin/gh-pages` is `f025993bfbbb79732a59f7640b80066b013115e5`. The trial was applied on `2373f340`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `2373f340`.
- **Trial tree:** `415ad289b5645dce437e12ba96b534218d7ea7f2` (exact match).
- **Step size:** `step-size: 394 changed lines (+393 -1)`, inside the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 3 files in the Files table.
- **Files table, 3/3 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `bf907913c676376a128ebd476555acbc5eef7fd7` | `f70509d547b9a0303026c640bd344df0ee400c65` |
| `tests/tools/checks-qa-verify.test.ts` | A | — | `38618055e8043e45f7436f6ab6fbe81d77783ba0` |
| `tools/checks/qa-verify.ts` | A | — | `cc3f2bec9ac0d72276a141048720dc5b9443e3da` |

- `tests/FLOOR` reads `1601`. New files: `qa-verify.ts` `290` lines, test `102` lines.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`, `package.json`.
- **Code:** no `setTimeout`, `setInterval` or `requestAnimationFrame`. Every `??` default is a named `CFG` value or `process.cwd()`. `eslint --max-warnings 0` on the two new files: exit 0. The top-level rejection handler turns any unexpected error into exit `1` without a stack trace.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1601` tests, `1601` pass, `0` fail, `check:floor OK (pass 1601, floor 1601)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- Targeted `tests/tools/checks-box-paths.test.ts` + `tests/tools/checks-kit-presend.test.ts` + `tests/tools/checks-pixel-proof.test.ts` + `tests/tools/checks-qa-verify.test.ts`: `19` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6151`, `6152`, `6153`: each `37 ok`, `0` not ok, `SMOKE PASS`.

## 4. Live `publish` Runs

Served copy: `f3c-b/` extracted from gh-pages `6330eb6b` (`146` files). HTTP runs used a local HTTP server; every request carried a `?cb=` cache-buster (`146` of `146`, all distinct).

| Case | Exit | Result | Stack trace |
|---|---|---|---|
| Local served folder, `--count 146`, `--commit e4f92472`, `--pages-ref 6330eb6b` | `0` | `qa-verify PASS` | none |
| Local HTTP URL of the same folder | `0` | `qa-verify PASS` | none |
| 1-byte append to `index.html`, local | `1` | `sha256 mismatch for index.html`, `manifest sha256 mismatch for index.html` | none |
| Same tamper, HTTP | `1` | same two reasons | none |
| Missing served folder | `1` | `publish: served folder not found` | none |
| Served path is a file | `1` | `publish: served folder not found` | none |
| Bad `--pages-ref` | `1` | `publish: cannot list f3c-b at no-such-ref` | none |
| `--count 145` | `1` | `file count 146 != expected 145` | none |
| Wrong `--commit` | `1` | `build.json` and `trial.json` commit mismatch | none |
| Extra file in served folder | `1` | `extra served file not in 6330eb6b: extra.txt` | none |
| `index.html` removed from served folder | `1` | `served file missing: index.html` | none |
| `build.json` replaced with invalid JSON | `1` | `sha256 mismatch for build.json`, `invalid JSON in build.json` | none |
| `trial.json` `index.html` sum changed | `1` | `sha256 mismatch for trial.json`, `manifest sha256 mismatch for index.html` | none |
| `--pages-ref origin/gh-pages` (`f025993b`, touched `preview/`) | `1` | `commit touched outside f3c-b/: ...` (`631` paths) | none |
| HTTP `404` folder | `1` | `publish: HTTP 404 for <file>` per file | none |
| HTTP connection refused | `1` | `publish: fetch failed: <file>` per file | none |
| Missing `--folder`, non-numeric `--count` | `2` | usage line | none |

## 5. Live `pr` Runs

| Case | Exit | Result | Stack trace |
|---|---|---|---|
| `origin/step/step-f3c-b2t-r7-chatA` (`e4f92472`), `--base 5ce08b15`, `--guide docs/maker/steps/step-f3c-b2t.md`, `--skip-green`, `--out` | `0` | `qa-verify PASS`; `--out` holds title, `Verdict: PASS` and the 6-row gate table only | none |
| `origin/step/checks-r2b-chatA` (`9d183389`), `--base 206c2059`, `--skip-green`, `--out` | `0` | `qa-verify PASS`, same 6-row table | none |
| Same r2b branch with green enabled (`npm ci && npm run green` in a temp worktree) | `0` | `qa-verify PASS`, `184 s`, 7-row table including `green PASS`; temp worktree removed afterwards | none |
| Guide with one Files-table blob changed | `1` | `pr: blob mismatch for tools/f3c-b-trial/trial.ts`; `--out` shows `files-blobs FAIL` and a Reasons list | none |
| Extra commit adding `src/types/core-types.ts` | `1` | `changed file outside Files table: src/types/core-types.ts` | none |
| Box path added to `HANDBACK.md` | `1` | `pr: box-paths: ...` for the handback file and the branch diff | none |
| Extra commit by a non-noreply author | `1` | `pr: non-noreply author: x@example.com` | none |
| Merge commit on the branch | `1` | `pr: non-linear history (merge commits present)` | none |
| Bad branch / bad base | `1` | `pr: cannot resolve refs ...` | none |
| Missing guide | `1` | `pr: guide not found` | none |
| Guide with no Files table | `1` | `pr: no Files table found` plus out-of-scope reasons | none |
| Non-numeric `--floor`, missing args | `2` | usage line | none |

The planted extra commits also report the `HANDBACK` claimed head/tree mismatch, which is correct because those commits moved the tip.

## 6. Live `phone` Runs

Tables follow the `tools/f3c-b-trial/trial.ts` header and row format. Expect file: two sets, `rm-chrome-120` (Chrome, 120 Hz) and `rm-gs-60` (Android WebView, 60 Hz).

| Case | Exit | Result |
|---|---|---|
| Valid Chrome 120 Hz table; valid Game Space WebView 60 Hz table | `0` | `qa-verify PASS` |
| Two blocks separated by `---` | `0` | `qa-verify PASS` |
| Unlabelled blocks matched by position | `1` | second block `browser "Chrome" != expected "Android WebView"` |
| Game Space set labelled Chrome | `1` | `phone: setup: rm-gs-60: browser "Chrome" != expected "Android WebView"` |
| Panel 60 Hz on the 120 Hz set | `1` | `panel 60 Hz != expected 120 Hz` |
| Missing phone name | `1` | `missing phone/device name` |
| `?cap=60` URL, header `cap off` | `1` | `URL has ?cap=60 but header says cap off` |
| Header `cap 60`, URL without `?cap=60` | `1` | `header says cap 60 without ?cap=60 in URL` |
| `?cap=60` with header `cap 60` | `0` | `qa-verify PASS` |
| `?hold=1` URL | `1` | `table from ?hold=1 load must be discarded` |
| Setup mistake together with p95 9.9 and dropped 30/600 | `1` | only the setup reason; gate lines are skipped |
| p95 9.4 on all rows | `1` | 4 `gate` reasons `frame p95 9.4 > 8.3` |
| p95 8.3 (boundary) | `0` | `qa-verify PASS` |
| Dropped 7/600 | `1` | 4 `gate` reasons `dropped 7/600 > 1%` |
| Dropped 6/600 (boundary) | `0` | `qa-verify PASS` |
| `reportOnlyP95: true` with p95 9.4 | `0` | `qa-verify PASS` |
| Unknown set name | `1` | `phone: setup: unknown set "nope-set"` |
| Table with no performance rows | `1` | `no performance rows found` |
| Missing `--in` file; `--in` is a folder | `1` | `phone: input file not found` |
| Empty `--in` | `1` | `phone: no table blocks found in input` |
| Garbage text or binary `--in` | `1` | setup reasons (missing phone, browser, panel Hz) |
| Missing expect file | `1` | `phone: expect file not found` |
| Malformed expect JSON | `1` | `phone: invalid JSON` |
| Expect `{}` or `sets` not an array | `1` | `phone: expect config has no sets` |
| Missing `--expect` | `2` | usage line |

No phone case printed a stack trace.

## 7. Usage

Unknown subcommand (`pixels`), no arguments, unknown flag, and a flag with no value each exit `2` and print `usage: node tools/checks/qa-verify.ts <publish|pr|phone> [flags]`.

## 8. Non-blocking Notes

- `phone` does not check that every expected set is present. One block against an expect file with two sets prints `qa-verify PASS`. QA should still count the pasted sets by hand, or `r3b` can add a missing-set reason.
- When the local served folder is missing, `publish` returns at once, so a count mismatch or an outside-folder touch found earlier is not printed. The exit is still `1` with a tagged reason.
- If `--out` cannot be written (missing parent folder, a folder, or a read-only file), `pr` exits `1` with no output at all. No stack trace, but no reason line either.
- A `HANDBACK.md` that names no head or tree passes the handback gate, because an absent claim is not compared.
- For an HTTP `--served`, extra files on the server cannot be listed, so only the files at `--pages-ref` are fetched and compared. Local folders do flag extra files.

## 9. Sign-off

**Verdict: `OK TO SEND`.** The kit matches its reported lock, trial tree, blobs and size. Gates, targeted tests and three sequential smokes pass. The brief's r3 acceptance cases pass and fail as specified, and every negative case exits `1` or `2` with a tagged reason or the usage line and no stack trace, except the unwritable `--out` case noted above. The kit may go to the builder on branch `step/checks-r3-chatA`.
