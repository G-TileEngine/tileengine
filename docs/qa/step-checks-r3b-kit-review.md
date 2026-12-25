# Step Checks r3b Kit Review: Check C pixels (`qa-verify pixels`) and phone missing expected set

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/checks-r3b-chatA`
- **Base:** `origin/main` `7a4180552c6f621549287da02f3af25bf3b2b822` (`FLOOR 1601`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-checks-r3b.md: OK`.
- `step-checks-r3b.md`: `246` lines, sha256 `b5a817bf3800e62a11c6836e66e1b04ccfb8563ea9e2ce55d1868308e7deb3f5`. The top-level copy `step-checks-r3b.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `c0d3dceda9bb1c5077889ad7add05ea8728a4afb35c2912fa81c718dc05e18a0`.
- `SHA256SUMS`: sha256 `82b74b69a4ed790988ea492e7d88f9d99cf0736fe73f6c4424f5e0f2fd6dc759`.
- The paste names branch `step/checks-r3b-chatA`, base `7a4180552c6f621549287da02f3af25bf3b2b822`, guide `246` lines and sha256 `b5a817bf...`, hand-back `handback/step-checks-r3b/r1/HANDBACK.md`, trial `111` (`+108 -3`), and `FLOOR 1602`. These match the guide. No stale base, FLOOR or commit references.
- Box paths: `node tools/checks/box-paths.ts` on the kit folder and on the guide and paste gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10) and the existing test and `CFG` temp-dir literals inside the embedded diff.
- CEO attributions: the only CEO mention is the standing rule "nothing public without CEO SEND via CoS". No design detail is attributed to the CEO.
- Brief compliance (`GROK-BUILD-BRIEF.md`, part `r3b`): Check C `pixels` calls the shared pixel proof; CLI `pixels --served <url-or-folder> [--shots <folder>] [--config <file>]`; acceptance is the same pass and planted-fault cases as B part 6, run through `qa-verify pixels`. The r3 review note that `phone` did not require every expected set is folded in.
- `node tools/checks/kit-presend.ts --kit <kit> --paste <paste> --guide <guide>`: exit `0`, `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `7a4180552c6f621549287da02f3af25bf3b2b822` and `origin/gh-pages` is `f025993bfbbb79732a59f7640b80066b013115e5`. The trial was applied on `7a418055`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `7a418055`.
- **Trial tree:** `caa3bf4584a63aa51298e11c10ba1e0e33af9e8b` (exact match).
- **Step size:** `step-size: 111 changed lines (+108 -3)`, inside the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 3 files in the Files table.
- **Files table, 3/3 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob | Lines |
|---|---|---|---| ---: |
| `tests/FLOOR` | M | `f70509d547b9a0303026c640bd344df0ee400c65` | `3c8cfd3f0ea30df38bba8c89397f5c2688a44ed0` | 1 |
| `tests/tools/checks-qa-verify.test.ts` | M | `38618055e8043e45f7436f6ab6fbe81d77783ba0` | `337aea3f2de4914a93994818aa179c8b1a077bb0` | 149 |
| `tools/checks/qa-verify.ts` | M | `cc3f2bec9ac0d72276a141048720dc5b9443e3da` | `78989983024022c6841b7310d3effdb2808483ab` | 348 |

- `tests/FLOOR` reads `1602`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`, `package.json`.
- **Code:** `pixels` imports `runPixelProof`, `readJsonObj` and `PixelConfig` from `./pixel-proof.ts` and prefixes each returned reason with `pixels: `. `qa-verify.ts` has no PNG decoder, no gutter or accent measurement, and no `setTimeout`, `setInterval` or `requestAnimationFrame`. Its own parser keeps repeated `--query` and treats `--verbose` as a boolean. `--served` is merged as `page`. After the merge, a config with neither `page` nor `shots` fails `pixels: config names no page and no shots`, and a non-array `queries` fails `pixels: queries is not an array`. A thrown error becomes one `pixels:` reason. `phone` records each matched expected set by lowercased name, including the positional fallback, then adds `phone: setup: missing expected set <name>` for every expected set no block matched. `USAGE` is `<publish|pr|phone|pixels> [flags]`.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green` with `PLAYWRIGHT_CORE` and `CHROME`: `1602` tests, `1602` pass, `0` fail, `check:floor OK (pass 1602, floor 1602)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npm run green` with `PLAYWRIGHT_CORE` and `CHROME` unset: `1602` pass, `0` fail, `FLOOR 1602`, exit 0.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- Targeted `checks-box-paths`, `checks-kit-presend`, `checks-pixel-proof`, `checks-qa-verify`: `20` pass, `0` fail, both with and without `PLAYWRIGHT_CORE`. `checks-qa-verify.test.ts` alone without `PLAYWRIGHT_CORE`: `3` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6181`, `6182`, `6183`: each `37 ok`, `0` not ok, `SMOKE PASS`.

## 4. Live `pixels` Runs

Built play-stage from the local trial commit (tree `caa3bf45`). Saved shots are three combat-demo screenshots captured at `360×800@3`, `360×800@1` and `390×844@3`.

| Case | Exit | Result | Stack trace |
|---|---|---|---|
| `--served <built play-stage folder> --verbose` | `0` | `qa-verify PASS`; all 3 viewports and `preset=combat-demo`, `preset=roam-demo`, `preset=combat-demo&frame=vertical` and default. Combat, roam and vertical boards measured `L=0 R=0 bot=0` | none |
| `--served http://127.0.0.1:<port>/` of that folder, `--verbose` | `0` | `qa-verify PASS`, same 12 viewport/query lines | none |
| `--shots <saved combat PNG folder> --verbose` | `0` | `qa-verify PASS`; three shots `L=0 R=0 bot=0` | none |
| `--served <built play-stage> --query preset=combat-demo --query preset=roam-demo --verbose` | `0` | `qa-verify PASS`; both queries on all 3 viewports | none |
| `--config` naming the saved shots folder | `0` | `qa-verify PASS` | none |
| `--config {}` | `1` | `pixels: config names no page and no shots` | none |
| malformed JSON `--config` | `1` | `pixels: malformed JSON in <file>` | none |
| `--config` with string `queries` | `1` | `pixels: queries is not an array` | none |
| `--config` whose JSON is an array | `1` | `pixels: <file> is not a JSON object` | none |
| missing `--config` file | `1` | `pixels: cannot read <file>` | none |
| missing `--served` folder | `1` | `pixels: page: missing <folder>` | none |
| missing `--shots` folder | `1` | `pixels: shots: cannot read folder <folder>` | none |
| corrupt PNG in `--shots` | `1` | `pixels: shots/bad.png: invalid PNG` | none |
| planted side-gutter PNG through `--shots` | `1` | `pixels: shots/gutter.png: full-bleed: side gutter L=10 R=0` | none |
| planted flat `#board` page through `--served` | `1` | `qa-verify FAIL (12 reasons)`, tagged `pixels:`: `units-above-floor: accentPx 0 < 200`, side gutters, `bottomBgRows`, and `motion trigger failed`, on all 3 viewports | none |
| `pixels` with no flags, `pixels --verbose` only, unknown flag, value flag with no value | `2` | usage line `<publish\|pr\|phone\|pixels> [flags]` | none |
| no subcommand, unknown subcommand | `2` | same usage line | none |

## 5. Live `phone` Runs

Expect file: two sets, `gs-120` (Android WebView, 120 Hz) and `chrome-120` (Chrome, 120 Hz).

| Case | Exit | Result | Stack trace |
|---|---|---|---|
| Two expected sets, one pasted block `Set: gs-120` | `1` | `phone: setup: missing expected set chrome-120` | none |
| Both labelled blocks | `0` | `qa-verify PASS` | none |
| One unlabelled block, positional match | `1` | `phone: setup: missing expected set chrome-120` | none |
| Two unlabelled blocks, positional match | `0` | `qa-verify PASS` | none |
| Both blocks with case-different `Set:` names | `0` | `qa-verify PASS` | none |

## 6. Regression: `publish` and `pr`

| Case | Exit | Result |
|---|---|---|
| `publish` on `f3c-b/` from gh-pages `6330eb6b` (`146` files), `--count 146`, `--commit e4f92472` | `0` | `qa-verify PASS` |
| Same folder with one byte appended to `index.html` | `1` | `publish: sha256 mismatch for index.html`, `publish: manifest sha256 mismatch for index.html` |
| `pr` on `origin/step/step-f3c-b2t-r7-chatA` (`e4f92472`), `--skip-green`, `--out` | `0` | `qa-verify PASS`; `--out` holds the 6-row gate table, all PASS |

## 7. Non-blocking Notes

- Default play-stage is still not full-bleed. Verbose still reports gutters on the default query, and the shared proof limits the gutter check to full-bleed stages. Same as the r2b reviews. The command still prints `qa-verify PASS`.
- `pixels` reason lines can include the path that was passed in. That is the caller's own argument, not a kit defect.

## 8. Sign-off

**Verdict: `OK TO SEND`.** The kit matches its reported lock, trial tree, blobs and size. Gates, targeted tests and three sequential smokes pass, with and without `PLAYWRIGHT_CORE` where claimed. Live `pixels` passes on the built folder, its local HTTP URL, saved combat shots and repeated `--query`. Every negative `pixels` case exits `1` with a tagged `pixels:` reason, or `2` with the usage line, and no stack trace. `phone` fails a missing expected set and passes when both sets are present. `publish` and `pr` still pass. The kit may go to the builder on branch `step/checks-r3b-chatA`.
