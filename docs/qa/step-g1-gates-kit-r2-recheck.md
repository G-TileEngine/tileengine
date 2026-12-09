# Step G1 (gate hardening) kit r2 recheck, and the G2 re-base

## G1 r2: OK TO SEND
Base main d71290de (F3c-T2 merged). Guide 4625b624, r1→r2 diff b53cc846, paste 602b1e3c, PUSH-LIST bfa5d4a3, VERIFY ca6ae30e, root sums 8407a51c (all OK), patch 8f030847.

- **M1 fixed.** `RELEASE_HOOKS` now holds one exact statement, whitespace-normalised, for `tools/f3c-trial/page.ts`. QA's probes on `release()`: `window.__x = 1;`, a second `Object.assign(window, { foo })` and `globalThis["__y"] = 2` in the hooked file all throw. `self.__z = 3` in `tools/play-stage/page.ts` throws. The real f3c-trial page passes. The new plants H9 (whole-file exemption) and H10 (whitespace not normalised) are both caught.
- `git am` on d71290de gives tree 373be396, as stated. Counted 399 lines, under 400.
- `npm run green`: exit 0, tests 1326/1326, check:floor OK (1326/1326), check:state, check:law and check:diff (0 findings, base d71290de) all OK.
- Plants G1: 38/38 caught. 25 maker smokes: 25 SMOKE PASS. Tools tsc: the 3 base errors.
- The older F3c-T trial smoke fails on plain d71290de with or without G1. That is the known superseded smoke, not one of the 25.

## G2 re-base: OK stands
Guide 5b9e6196, paste bbc875de, PUSH-LIST d01ee303, VERIFY 5910b52d, root sums 6f410061 (all OK), patch 399da0d0.
- The re-based patch's change lines are identical to the r1 patch (7a90e624) that QA OK'd. `git am` on d71290de gives tree ad842688. Counted 170.
- `npm run green`: exit 0, tests 1317/1317. Plants G2: 21/21 caught.

## The pair
G1 then G2 on d71290de gives tree 8fddda4e, and check:diff finds 0 over both. If G1 merges first, G2's floor on rebase is main pass + 3 (1329).
