# ART1d2 kit re-trial (house top) — QA review

**Verdict: OK TO SEND.** This is the EA's re-trial of the ART1d2 kit on main `b1251b4a` (ART1d1's merge `5397d94a` plus the QA review doc). It adds to the first ART1d kit review (`docs/qa/step-art1d-kit-review.md`) and does not replace it.

## Checked

- Guide `docs/maker/steps/step-art1d2-house-top.md` (sha256 `9e82fe54…bf02`, 143 lines) and paste (`f3ef61a9…98c2`, 11 lines) both name Base `b1251b4a`. The token line is the placeholder only.
- Kit `handoff/steps/tests/step-art1d2-house-top/`: all 17 files pass `sha256sum -c` against `SHA256SUMS` `e07518cf…9a93`. The shipped test (`6d9222e9…f125`) is byte-identical to the trial's copy.
- The trial patch (`de70c03e…`) applies with `git am` on `b1251b4a` and gives tree `7f07e73fe021c29100a00c0f8fb50591f524e8f9`, as stated.
- On that tree:
  - `npm ci && npm run green` passes: tests 1227, pass 1227, fail 0.
  - `tsc -p tools/tsconfig.json` shows only the 3 base errors.
- Counted `git diff --numstat b1251b4a -- . ':!handback/**' ':!package-lock.json'` gives 189 + / 7 − = **196 / 200**. That is exactly the guide's Files table; each file is on or under its cap.
- Plants, all caught, and the tree is clean afterwards:
  - this step's set: 30/30;
  - older sets: ART1d1 31/31, ART1c2 24/24, ART1c1 34/34, ART1b1 38/38, ART1b2 18/18, F2b 25/25.
- Every plant anchor in the guide appears exactly once in its file. Lines anchored as "the whole line" were matched as whole lines. `plants-art1d2.py` reads none of ART1d1's three drifted files.
- `??` in `tools/art-bake`: 8 lines, the allowed set.
- Bake at 32 and 48:
  - It prints the six house lines and hashes in the guide's Example, after the fence.
  - The manifest hash is `6e881216…3599`.
  - `ref/ref-art1d2.py` reproduces `ref/expected/ref-art1d2.json` byte for byte.
- Real-pixel check: all six baked houses, and the Python's seed-9 PNGs, match the kit's expected PNGs pixel for pixel. The PNG file bytes differ because they are encoded differently. I viewed `house-red-48`: about 51 colours, with the ART1d1 cottage, a stone chimney on the right with its roof shadow, ridge finials and upturned eave corners, as described.

## Notes (non-blocking)

- Main has moved past the Base, docs only (the ART1d1 rebuild record). The kit push moves it again, also docs only. The builder still branches from `b1251b4a`, as the paste says.
- The anchor `x < x0 + w + 1; x++) {` is a substring of the anchor `for (let x = x0 - 1; x < x0 + w + 1; x++) {`. Both still appear exactly once. Keep it that way if the guide is touched again.
