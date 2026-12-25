# Step Checks r2b Kit Review: Shared Pixel Proof and Check B Parts 6–7 (`--pixels`, `--ui`)

**Verdict: `NOT OK`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/checks-r2b-chatA`
- **Base:** `516a1269040c2c9c748a80cc513ab92f889e4a22` (`FLOOR 1596`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.
- **Kit:** locked folder `checks-r2b/`

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-checks-r2b.md: OK`.
- `step-checks-r2b.md`: `526` lines, sha256 `eff8d07d1b25956d5612b3acd03ac86d3900262018badd350806763194bb3a20`. The top-level copy `step-checks-r2b.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `2620133af5eab5ce5f199ea6bfab0191a50c80fd62726a9c499aa4fb0238e561`.
- `SHA256SUMS`: sha256 `3a7be9d4e5f66f42e0624b087c518a436cd7330d4abc035cbf700d42f4f09a2e`.
- The paste names branch `step/checks-r2b-chatA`, base `516a1269040c2c9c748a80cc513ab92f889e4a22`, guide `526` lines and the guide sha above, hand-back `handback/step-checks-r2b/r1/HANDBACK.md`, `FLOOR 1599`, and the same 4 files as the Files table. No stale base, FLOOR or commit references.
- `Done means` matches the paste: step size <= `400` (`398`, `+393 -5`), tools tsc exit 0, `npm run green` `1599/1599` (`FLOOR 1599`), targeted `17/17`, b2s smoke `37 ok`, live `pixel-proof` and `kit-presend --pixels/--ui` PASS, planted and bad fixtures fail by name with exit `1`.
- Box paths: `node tools/checks/box-paths.ts` on the kit gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment on the guide Done means line and paste line 10.
- CEO attributions: the only CEO mention is the standing rule "nothing public without CEO SEND via CoS". No design detail is attributed to the CEO.
- Split: Check C (`tools/checks/qa-verify.ts`, `r3` / `r3b`) is deferred in the guide and the paste. The trial adds no `qa-verify.ts`.
- `origin/main` is still `516a1269040c2c9c748a80cc513ab92f889e4a22`. The trial was applied there.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `516a1269`.
- **Trial tree:** `5407b654cc43d170a6c2c16406565564510ca0b6` (exact match).
- **Step size:** `step-size: 398 changed lines (+393 -5)`, inside the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 4 files in the Files table.
- **Files table, 4/4 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `00e37d62ba72347d62bc56900577efad0119a804` | `bf907913c676376a128ebd476555acbc5eef7fd7` |
| `tests/tools/checks-pixel-proof.test.ts` | A | — | `a5c1995108f0fd59cb5bad801aa110cb438abb1d` |
| `tools/checks/kit-presend.ts` | M | `28aea23fa5f0447f7197a77d65ba029b88fc7402` | `47cefc9408a41bb23d9adafd2e61cb4fdba3858a` |
| `tools/checks/pixel-proof.ts` | A | — | `36dc4e42c742e523b62eb511b20ae1802bfd3bb8` |

- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/`, `package.json`.
- **Build law on added lines:** no `setTimeout`, `setInterval` or `requestAnimationFrame` in the check code. The only `setTimeout` strings are inside planted HTML fixtures in the test, which simulate a wheel that closes on finger lift. Browser and local server close in `finally`. No Chrome process from this review was left running.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green` with `PLAYWRIGHT_CORE` and `CHROME` set: `1599` tests, `1599` pass, `0` fail, `check:floor OK (pass 1599, floor 1599)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `0` violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted `tests/tools/checks-box-paths.test.ts` + `tests/tools/checks-kit-presend.test.ts` + `tests/tools/checks-pixel-proof.test.ts`: `17` pass, `0` fail. The Part 7 Chrome test ran (it does not return early when `PLAYWRIGHT_CORE` is set).
- `3×` b2s smoke, sequential, ports `6111`, `6112`, `6113`: each `37 ok`, `SMOKE PASS`.

## 4. Live Runs

Positive, built play-stage and built Maker, `PLAYWRIGHT_CORE` and `CHROME` set:

| Case | Exit | Result |
|---|---|---|
| `pixel-proof.ts --page <built play-stage> --verbose` | `0` | `pixel-proof PASS`, `13512 ms`. All 3 viewports and all 4 queries ran. Combat and `frame=vertical` boards: backing equals CSS size, `L=0 R=0 bot=0`. |
| `kit-presend` on the locked kit, `--pixels` built play-stage and `--ui` built Maker entry | `0` | `kit-presend PASS` |
| Dogfood `kit-presend` on the locked kit, lock and lint only | `0` | `kit-presend PASS` |
| `pixel-proof.ts --shots` folder with a saved combat screenshot | `0` | `pixel-proof PASS`. The screenshot is 8-bit RGB, filters 1, 2 and 4, and decoded. |
| `kit-presend --pixels` pointing at that shots folder | `0` | `kit-presend PASS` |
| Motion probe: `minDiffPx` set to `99999999` | `1` | `motion: board changed <n> px` on `preset=combat-demo` and `preset=combat-demo&frame=vertical` at all 3 viewports (for example `13921` px at `360x800@3`). Motion does run and the board does change. |

Negative, each combined with a kit file left at mode `644` unless noted. No stack traces. Earlier `lock:` reasons stayed in the output.

| Case | Exit | Result | Time |
|---|---|---|---|
| `--pixels` malformed JSON + mode `644` | `1` | `lock:` mode reason and `pixels: malformed JSON` | `433 ms` |
| `--pixels` JSON array + mode `644` | `1` | `lock:` mode reason and `pixels: ... is not a JSON object` | `401 ms` |
| `--pixels` missing config + mode `644` | `1` | `lock:` mode reason and `pixels: cannot read ...` | `407 ms` |
| `--pixels` missing page path + mode `644` | `1` | `lock:` mode reason and `pixels: page: missing ...` | `389 ms` |
| `--ui` malformed JSON, array, missing config, missing page, or object with no `page` + mode `644` | `1` | `lock:` mode reason plus a tagged `ui:` reason | about `400 ms` |
| `--pixels` and `--ui` both malformed + mode `644` | `1` | `kit-presend FAIL (3 reasons)`: lock, `pixels:`, `ui:` | `397 ms` |
| `--pixels` page with no `#board` + mode `644` | `1` | lock reason plus 12 `pixels: ... #board missing or hidden` lines (3 viewports × 4 queries) | `6423 ms` |
| `--ui` absent radial hold selector + mode `644` | `1` | lock reason plus `ui: ... radial: missing hold target #nope` at 3 viewports | `3952 ms` |
| `--pixels` missing shots folder + mode `644` | `1` | `pixels: shots: cannot read folder ...` | `393 ms` |
| `--pixels` corrupt and truncated PNG in shots folder + mode `644` | `1` | `pixels: shots/corrupt.png: invalid PNG` and `pixels: shots/trunc.png: invalid PNG` | `390 ms` |
| standalone `pixel-proof --shots` missing folder, empty folder, corrupt PNG | `1` | tagged `shots:` reasons, no stack | about `100 ms` |
| standalone `pixel-proof` bad or missing `--config`, or no args | `2` | usage line | about `100 ms` |
| standalone `pixel-proof --page` missing path | `1` | `page: missing ...` | `106 ms` |

## 5. Must-fix

### M1. A `--pixels` config that names no page and no shots is skipped, and the run can PASS

`runPixelProof` only reads shots when `cfg.shots` is set, and returns before any viewport when `cfg.page` is undefined. A JSON object with neither field adds no reason.

Repro, from the trial tree, with `PLAYWRIGHT_CORE` and `CHROME` set:

1. Write a pixels config that is an empty object: `{}`.
2. Run `node tools/checks/kit-presend.ts --kit <locked checks-r2b kit> --paste <paste> --guide <guide> --pixels <that config>`.
3. Actual: exit `0`, `kit-presend PASS`, followed by the sums block. Part 6 did not run.
4. Expected: exit `1` and a tagged reason such as `pixels: config names no page and no shots`.

The same empty object is a tagged failure for `--ui` (`ui: invalid UI config`), so the two flags disagree. Supplying `--pixels` means part 6 was requested. A config that checks nothing must not pass.

### M2. The default dock selector does not match the Maker bottom dock

The default is `dockSel: ".dock, [data-dock]"`. On the built Maker stage the bottom dock is `<nav class="toolbar dock6">` with four slots (Paint, Erase, Events, More). `document.querySelectorAll(".dock")` on that stage returns none. `div.dock` is a separate chip container, and it is absent on the idle stage.

Repro:

1. Write a page whose dock is `<nav class="toolbar dock6">` with uneven slot widths and an overlapping slot.
2. Run the Maker UI check with no `dockSelector`.
3. Actual: tap-target reasons only. No `dock:` reason.
4. Same page with `"dockSelector": ".toolbar.dock6"`: `dock: uneven slot widths` and `dock: overlapping slots`.
5. A page that uses `class="dock"` does report `dock: uneven slot widths` with the default selector.

Part 7c is "the dock grid's computed styles size the slots evenly". The default selector misses the dock the Maker actually draws, so an uneven or overlapping Maker dock passes unless the caller knows to override `dockSelector`. The guide does not say that override is required.

Also noted, not a separate must-fix: loading the built Maker entry opens "My games", which has no studio sheet, no dock and no radial. A `--ui` PASS on that entry does not exercise sheets, dock or the radial wheel. The planted Part 7 fixtures do exercise those rules.

## 6. Non-blocking Notes

- Default play-stage is not full-bleed: verbose reports side gutters and bottom background rows (for example `L=108 R=90 bot=282` at `360x800@3`), and the board is `360x620` inside the `800` viewport. Full-bleed is skipped when the board is shorter than the viewport minus 10. The guide says the gutter checks apply "on full-bleed stages". Combat, roam and `frame=vertical` are full-bleed and measured `L=0 R=0 bot=0`.
- Motion runs only when the query contains `combat-demo`, so `preset=roam-demo` and the default play-stage skip the motion invariant. Those presets have no default shake clicks.
- If `queries` in a pixels config is a string instead of an array, the string is spread into characters and each character is used as a query. A clean kit with `"queries": "preset=combat-demo"` still printed `kit-presend PASS` after `37441 ms`, and verbose showed queries such as `[p]`, `[r]`, `[e]`. It does not crash. Rejecting a non-array `queries` would be clearer.
- `viewports` given as a string fails cleanly: `pixels: browser: browser.newContext: viewport.width: expected integer, got undefined`, exit `1`, no stack.
- Counted size `398` is under the `400` cap and above the brief's `350` aim. Allowed.

## 7. Sign-off

**Verdict: `NOT OK`.** Fix M1 and M2 in the reference diff, keep the four-file scope and the `400` cap, and return the kit for one rework review.
