# Step H4c r1 Kit Review: Combat Test Realm Chaos Test

**Verdict: `NOT OK`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/h4c-r1-chatA`
- **Base:** `origin/main` `eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd` (`FLOOR 1602`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-h4c.md: OK`.
- `step-h4c.md`: `364` lines, sha256 `24587fc85e9c06a0456b5de278e316be9573a293d190f64e838a922a8fd72eda`. The top-level copy `step-h4c.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `2bd1144601ca947dfc00e82b8933ee6eee21df595a4fe5fe3f83a13283fbe614`.
- `SHA256SUMS`: sha256 `f4a0a123d1d499161ddc153a6f871d6191cb35d6dcb31bffd63893265ad3eae6`.
- The paste names branch `step/h4c-r1-chatA`, base `eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd`, guide `364` lines and sha256 `24587fc8...`, hand-back `handback/step-h4c/r1/HANDBACK.md`, trial `277` (`+276 -1`), and `FLOOR 1605`. These match the guide. No stale base, FLOOR or commit references.
- Box paths: `node tools/checks/box-paths.ts` on the kit folder and on the guide and paste gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10).
- CEO attributions: the only CEO mention is the standing rule "nothing public without CEO SEND via CoS". No design detail is attributed to the CEO.
- `node tools/checks/kit-presend.ts --kit <kit> --paste <paste> --guide <guide>`: exit `0`, `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd` and `origin/gh-pages` is `f025993bfbbb79732a59f7640b80066b013115e5`. The trial was applied on `eb8fba9a`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `eb8fba9a`.
- **Trial tree:** `8955c76d25457f4eba346f123c48f168b8a9ab43` (exact match).
- **Step size:** `step-size: 277 changed lines (+276 -1)`, inside the `300` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 2 files in the Files table.
- **Files table, 2/2 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob | Lines |
|---|---|---|---| ---: |
| `tests/FLOOR` | M | `3c8cfd3f0ea30df38bba8c89397f5c2688a44ed0` | `f1c7d2b9800105fbdbb9efd666d3331b84fec34d` | 1 |
| `tests/runtime/h4c-combat-chaos.test.ts` | A | (new) | `12f21fac39f668da93316c3088c7af5ef218586e` | 275 |

- `tests/FLOOR` reads `1605`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Zero product-code diff:** `src/`, `tools/`, `scripts/`, `package.json` all `0` diff. `tools/play-stage/` and `tools/maker/` unchanged.

## 3. Chaos-test Rigor

- The test imports the real modules: `combat-queue.ts` (`createQueuePlayback`, `legalWireTiles`, `previewQueue`, `DEMO_QUEUE_SKILLS`, `QUEUE_DEFAULTS`, `WIRE_ORIENTS`), `roam-afterglow.ts` (`advancePhase`, `pauseReduce`, `roamStep`, `roamTapPath`, `roamWalkPose`), and `roam-interact.ts` (`findAdjacentInteractable`, `triggerInteractable`, `passageAt`, `solidInteractableTiles`, `openFlash`, `toastText`, `LOOT_CRATE`).
- PRNG is `mulberry32`. No `Math.random()`, no `setTimeout`, `setInterval`, `requestAnimationFrame` or `Date.now()`. `performance.now()` is used only to print the elapsed time and does not feed the simulation or the replay comparison.
- Op count matches the guide: each of 3 tests runs 12 seeds x 300 ops, and `replay` runs each seed twice, so `12 x 300 x 2 x 3 = 21,600` ops. Seeds are `(i + 1) * 7919`.
- Replay asserts byte-identical JSON summaries of the same seed run twice.
- Law 12: optional values use `??` (`DEMO_QUEUE_SKILLS["wire"]?.cost ?? QUEUE_DEFAULTS.zero`, `o.reason ?? NO_TEXT`, `items[0] ?? LOOT_CRATE`, and the path-end fallbacks). Every `||` in the file is boolean logic, not a default.
- Coverage on the clean trial, counted by a temporary instrument that was then restored: combat outcomes `cancel_and_refund` `496` and `executed` `448`, and the queue grew past 4 chips; afterglow phase changes `combat -> area-clear` `24` and `area-clear -> roam` `24`; interact reached the alcove, recorded passage hops (max `14` on one seed) and consumed the crate.

Planted faults, each applied to the product module, run, then restored to trial tree `8955c76d`:

| Plant | Test | Result |
|---|---|---|
| `legalWireTiles` stops filtering occupied and queued tiles | combat-queue | FAIL, exit `1`, `seed 7919 op 0: illegal legal-wire tile 5,2` |
| `cancel_and_refund` reports `step.cost + 1` | combat-queue | FAIL, exit `1`, `seed 7919 op 6: cancel_and_refund refunded 1 for q-2` |
| `roamStep` ignores the blocked list | roam-afterglow | FAIL, exit `1`, `seed 7919 op 137: D-pad step to illegal tile 6,3` |
| `advancePhase` jumps `combat` straight to `roam` | roam-afterglow | FAIL, exit `1`, `seed 7919 op 32: phase regressed or skipped combat -> roam` |
| `toggle-auto` leaves `armed` true while auto fullscreen is off | roam-afterglow | FAIL, exit `1`, `seed 7919 op 20: pause armed while auto fullscreen is off` |
| a consumed crate can be triggered again | roam-interact | FAIL, exit `1`, `seed 7919 op 208: re-tap changed consumed crate` |
| toast never expires | roam-interact | FAIL, exit `1`, `seed 7919 op 197: toast did not expire at toastMs` |
| `solidInteractableTiles` returns `[]` (crate no longer solid) | roam-interact | **PASS, exit `0`**. The actor does stand on the alcove crate tile `5,3` (counted), but the check uses the same `solidInteractableTiles` result as its oracle |

## 4. Must-fix

**M1. The solid-crate invariant is tautological.**

Guide Test 3 says the actor "never stands on the solid crate or the combat obstacle". In `interactRun`, `blocked()` is `[...solidInteractableTiles(items, area), ...]`, and the landing check is `walkable(at, blocked())`. Both the movement the test drives and the assertion that judges the landing take their blocked tiles from `solidInteractableTiles`. If that function stops reporting the crate, the actor can walk onto the crate and the assertion still treats the tile as walkable.

The combat obstacle `{ c: 4, r: 2 }` is hardcoded in the test, so that part of the claim is independent. The crate is not.

Repro, on the applied trial tree:

1. In `tools/play-stage/roam-interact.ts`, replace the body of `solidInteractableTiles` so it returns `[]`.
2. Run `node --test --test-name-pattern="H4c roam-interact" tests/runtime/h4c-combat-chaos.test.ts`.
3. Observed: exit `0`, `1` pass, `0` fail. A temporary counter showed the actor on alcove tile `5,3`.
4. Adding an independent check `!(area === "alcove" && at.c === 5 && at.r === 3)` to the same planted tree fails with exit `1`, `seed 7919 op 131: actor stood on crate tile`.
5. Restore `tools/play-stage/roam-interact.ts` and the test file. The tree returns to `8955c76d25457f4eba346f123c48f168b8a9ab43`.

Fix in the test only: judge the crate landing against the crate's own tile and area (`LOOT_CRATE.at`, `5,3`, alcove), not against `solidInteractableTiles`. Keep the product modules untouched. Re-run the plant above and show that `roam-interact` then fails.

## 5. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1605` tests, `1605` pass, `0` fail, `check:floor OK (pass 1605, floor 1605)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- `node --test tests/runtime/h4c-combat-chaos.test.ts`, twice: both `3/3` pass. Run 1 `404.4 ms` (combat `181.0`, afterglow `31.6`, interact `37.4`). Run 2 `435.0 ms` (combat `197.0`, afterglow `36.1`, interact `37.4`). Both under `500 ms`. Inside `npm run green` the same three lines printed `245.7`, `55.4` and `84.1 ms`.
- `3x` b2s smoke, sequential, ports `6211`, `6212`, `6213`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 6. Sign-off

**Verdict: `NOT OK`.** The lock, trial tree, blobs, size, pins, gates and smokes all match, and most planted faults are caught with the seed and op named. The kit is not OK to send because the roam-interact solid-crate check cannot fail when the crate stops being solid. One test-only fix, described in M1, is required before send.
