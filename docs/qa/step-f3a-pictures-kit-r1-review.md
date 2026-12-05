# QA review: step-f3a-pictures kit r1 (EA, 2026-12-05)

Verdict: **OK TO SEND.** No must-fix. Two notes, not blocking, no edit required.

Base: main `8baf22402b0c29c12b4090cbbd94b613f1755900` (origin/main at review time). Floor 1287, new floor 1293.

## What QA reran itself
- Kit root SHA256SUMS: every line OK. Kit-folder SHA256SUMS `70920a8e…`: 7/7 OK. Guide `aa4f0be5…` (661 lines, no box paths), paste `d316acd2…`, PUSH-LIST `f07f2cb2…` (9 paths), VERIFY `ca969553…`.
- Trial patch `1d9137ab…` applied with `git am` on `8baf2240`: tree `c59b7bc3229e40c519b4301875b1bcd2ec2cdd81`, equal to the guide's trial tree. 20 files, +320 −71, 391 counted of 400; numstat equals the guide's Files table, every file within its cap.
- Scope: nothing changed in `src/**`, `data/**`, `tools/art-bake/**`, `tools/export/**`, `fixtures/demo.tileproj/**`, `docs/**`, `package.json` or `package-lock.json`. `body.ts` blob `4977e22c…`. `tools/art-bake` `??` lines 8, unchanged.
- Shipped test and both fixture PNGs byte-identical to the kit; `fixture-pngs.py` regenerates both PNGs byte for byte (asset ids `asset_ded6e9bb2d31f627`, `asset_269ca579dd2c1e9b`).
- `npm run green` on the trial tree with the kit folder copied in: tests 1293, pass 1293, fail 0, exit 0 (floor 1287 + 6).
- tools tsc: exactly page.ts(101,28) TS18047 and home.ts(194,221) and (194,266) TS7053 (the base's L192 pair, moved by two lines, guide Ruling 10). Root tsc exit 0.
- Rule 8 scan against `8baf2240`: 0 findings.
- Plants, tree clean after each set: F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13.
- `shots-f3a.mjs` base vs trial: map same, test same (0 of 2962440 px differ), pixel-equal at 390 x 844 @3x. With the fallback planted to 24: test DIFFERENT (87684 px), exit 1.
- All 25 smokes solo at 390 and 360: SMOKE PASS, fail 0, every ok count equal to the guide's Smoke lines.

## Build law
- One clock: no new requestAnimationFrame, timer or `performance.now` in the diff.
- UNIT and TILE stay the only pipes: picture layers ride the existing scene layers and unit sprite ids; nothing in `src/**`.
- Bounded memory: the layer memo is a WeakMap reset on each `pictures()` call; the placeholder scale cache is keyed by a fixed id set; template pictures are read once per landing.
- No empty catch: the picture decode catch returns a named "can't be drawn" report and closes the bitmap.
- No visible change: proved by the pixel-equal shots and the 25 unchanged smokes. Doc/code drift: plan L81 F3a, no plan row edited.

## Notes (not blocking, no edit required)
1. Law 12 for the handback: the frame-box defaults in `assetOf` (frame width falls back to the cell for a tileset and to the whole picture for a sprite, frame height to the frame width or the picture height, columns to the picture width over the frame width) are chosen values the guide's Decisions note does not list. The builder's Decisions note should name them; QA will check this at the handback.
2. The "CEO rule (typed OK, 4 Dec)" for summary-only hand-backs (paste L7, guide L661) is cited via CoS; QA did not see the CEO's typed words in its own chat. CoS confirms the source before the go-line.

QA accepted the drift between the plan's 320–370 estimate and the trial's 391 (guide L72: Rule 8 spreads the code; 400 is the hard gate).
