# Phase 1c.1 Wave 1 Step A1-1h r1 Kit Review: Sel-out and AO Engine

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a1-1h-r1-chatA`
- **Base:** `origin/main` `6d03acd70ffdcd1f6c089a2ffad83a49a84f0915` (`FLOOR 1659`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Slice:** the final Wave 1 slice. Internal selective outlining (sel-out) on material or role boundaries and contact AO creases, as pure pre-outline passes in `src/art/` (`applySelOut`, `applyContactAo`, `applyFinishSelOutAo`, `SEL_OUT_DEFAULTS`). Not wired into any recipe; recipe-driven v2 `finish` wiring waits for `A2-1c` (master plan 1c.1, EA architecture slice row "A1-1h Sel-out + AO engine", sections 4.4 and 8.1, DSK data contract section 1.11).

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a1-1h.md: OK`. `SHA256SUMS` sha256 `b7163997f246bd1c3b482e95107a5ac06e8bed9c607f1efff56f6e1010eef22f`.
- `step-a1-1h.md`: `369` lines, sha256 `0ecd930b277bea19aa8a7a0c601b39745e7e2debc7041e408100f969c8b0e79b`. The top-level copy `step-a1-1h.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `a99cb014aa5b845042d8a6d015ebceda4eb348b1fe12f7d76767b870418d0a93`. Lines 1-2 are the standing builder lines, identical to the A1-1g r1 paste.
- The paste names `A1-1h r1`, branch `step/a1-1h-r1-chatA`, base `6d03acd70ffdcd1f6c089a2ffad83a49a84f0915`, guide `docs/maker/steps/step-a1-1h.md` with `369` lines and sha256 `0ecd930b...`, hand-back `handback/step-a1-1h/r1/HANDBACK.md`, and `FLOOR 1664`. These match the guide.
- Box paths: `node tools/checks/box-paths.ts` on the guide and the paste gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Environment line, guide Done means and paste line 10), the same as in the A1-1g kit.
- CEO attributions: none. A grep for CEO or RaiKynn finds no hit. The guide cites the master plan, the EA architecture and the DSK data contract by name, and records the AO fade curve, the same-back-op spread, the auto-shade rule and the pre-outline input grids as design decisions, not CEO rulings.
- Done means is accurate: size `259` (`+258 -1`), both `tsc` runs exit 0, green `1664 pass / 0 fail` with `FLOOR 1664`, the listed art tests, b2s `37 ok`, goldens and pins unchanged.
- Deferral is clean: recipe-driven v2 `finish` wiring (`A2-1c`), `M1`-`M8` macros (`1c.3`) and the Sketchbook screens (`1c.4`) are listed out of scope in the guide and paste; the later `outline: "ink"` field is not added. The diff changes only the new module, one export line in `src/art/index.ts`, the new test and `tests/FLOOR`.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`, and it reprints both kit hashes.
- Fresh anonymous clone: `origin/main` is `6d03acd70ffdcd1f6c089a2ffad83a49a84f0915`, `tests/FLOOR` reads `1659`. `docs/maker/steps/step-a1-1h.md` is not on `main` yet, so the docs-only base lookup finds nothing and the base is `6d03acd7`. No remote `step/a1-1h-r1-chatA` branch, and no pull request for A1-1h (latest is PR #223, A1-1g r1).

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`284` lines) passes `git apply --check` and applies cleanly on `6d03acd7`.
- **Trial tree:** `7364f306dd88b08cce275fca43c76140c9c238bb` (exact match).
- **Step size:** `step-size: 259 changed lines (+258 -1)`, under the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 4 files in the Files table.
- **Files table, 4/4 blobs match:**

| File | Action | Trial blob | Lines |
|---|---|---| ---: |
| `src/art/sel-out.ts` | A | `01586bc7cba9ed7217c63c162905e8b63fff7692` | 137 |
| `src/art/index.ts` | M | `ddbd636f46c5a6bf5cf4ec394ace17b3b38a0e65` | 15 |
| `tests/FLOOR` | M | `eeda1003324b0b4f81e476a28ae6e5afd6b5673a` | 1 |
| `tests/art/a1-1h-sel-out.test.ts` | A | `cbcd69c18f55101c4d9786d811868805a14e71ce` | 119 |

- `tests/FLOOR` reads `1664`. `src/art/index.ts` gains one export line only.
- **Permanent pins, 7/7 unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c` `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Out-of-scope paths:** `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/sprite.ts`, `src/art/shade-modes.ts`, `src/art/debug-panels.ts`, `src/art/palette.json`, `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` and `data/` all `0` diff.

## 3. Code, Math and Edge-Case Audit

`src/art/sel-out.ts` (`137` lines), `src/art/index.ts` and `tests/art/a1-1h-sel-out.test.ts` (`119` lines, 5 tests) were read in full. Probes ran on the trial tree through the exported functions, on hand-built pre-outline grids.

- **Authored pixels:** a pixel is authored only when it is opaque, its `mat` is a known palette ramp, and its `opIndex` is not `NO_OP`. Opaque outer outline pixels (`mat` set, `opIndex` `NO_OP`) keep their exact colour and are never a neighbour, under sel-out and under AO radius `2`. Clear pixels, transparent pixels, unknown materials (as the pixel or as its neighbour) and `NO_OP` pixels are never changed and never count as a neighbour.
- **Boundary rule:** 4-connected only. A neighbour is in front when it is authored, has a higher `opIndex`, and differs in `mat` or in role. Diagonal-only contact is not a boundary for sel-out or AO. There is no row wrap: the last pixel of a row and the first pixel of the next row are not neighbours. The earlier op is the back part whichever side it is on. Same-op neighbours of different materials are not a boundary. Same-material neighbours of different ops stay untouched unless the roles differ; a missing role entry reads `"none"`, so `["body"]` against op `1` is a difference, and an empty roles list is no difference. `eye` and `emissive` are ordinary role names: they make a boundary only when the two roles differ, and they are not skipped or protected (the guide names no special role).
- **Sel-out steps:** default `1`. `steps` `-1` and `0` change nothing and count `0` sel-out pixels; `1`, `2`, `5`, `8`, `9` and `100` drop `1`, `2`, `5`, `8`, `8`, `8` (clamped to `0..8`, and to ramp step `0`); `1.5` floors to `1`; `NaN`, `Infinity` and `-Infinity` use the default `1`. A back pixel already at step `0` stays at step `0`, is still counted, and is not black. A single-stop ramp (`fl_pink`) stays on its only colour. Over `23` material and step combinations with `steps: 8`, `0` pixels became `#000000`.
- **Auto shade:** a stored step `-1` uses the ramp step of the colour the pixel shows (shown `4` drops to `3`; shown `0` stays `0`). A stored `-3` is treated the same way. An auto-shaded colour on no step of its ramp is left unchanged and keeps step `-1`, and it is still counted as selected.
- **AO distance:** seeds are back-part pixels that 4-touch a front part; the crease spreads by 4-connected breadth-first search inside the same back op, which is Manhattan distance through that op. On a `4x3` block with the front part at the top right, radius `2` gives steps `4,3,3,2 / 4,4,3,3 / 4,4,4,3`: the pixel two across and the pixel below the contact are ring `2`, and the diagonal-step pixel stays unchanged, so the metric is not Chebyshev or Euclidean. The spread does not cross into another op, a clear pixel or an outline pixel. A later op of another material beside the back part is itself a front part, as the boundary rule says.
- **AO fade:** `max(1, steps - (d - 1))` holds for steps `0`, `1`, `2` and `3`: ring `1` drops `1`, `1`, `2`, `3` and ring `2` drops `1`, `1`, `1`, `2`. With steps `5` and `8` the drop is limited by ramp step `0` (crate step `4` reaches `0`). Radius `1` darkens only the touching ring; radius `2` adds the next ring. AO at the dark end stays at step `0` with the ramp's own dark colour `[46, 28, 14]` for crate, not black.
- **AO radius:** `-1` and `0` turn AO off; `1` is one ring; `2`, `3` and `100` are two rings; `2.9` floors to `2`; `1.5` and `0.5` floor to `1` and `0`; `NaN`, `Infinity`, `-Infinity` and absent use the default `1`.
- **AO steps:** `-1`, `0`, `1`, `1.5` and `NaN` behave as `1` step at both rings; `2` and `2.5` give ring drops `2` and `1`; `5`, `8` and `9` reach step `0`. See note 1.
- **`applyFinishSelOutAo`:** `undefined`, `{}`, `{ selout: false, ao: false }` and `{ ao: null }` return the input pixels and steps unchanged, in new buffers. `{ selout: true }` equals `applySelOut`; `{ ao: true }` and `{ ao: {} }` equal `applyContactAo` at radius `1`; `{ ao: { radius: 2 } }` equals radius `2`; radius `0` is off; radius `9` clamps to `2`. With both on, the drops add from the original step: sel-out alone `4,4,4,3,2,2`, AO radius `2` alone `4,4,3,3,2,2`, both `4,4,3,2,2,2`, so neither pass clobbers the other. Repeated calls are byte-identical and return separate buffers.
- **Non-mutation:** after sel-out, AO and every finish call, the caller's `rgba`, `mat`, `step`, `opIndex` and `roles` are unchanged. The result `rgba` is a copy trimmed to the canvas; buffers longer than the canvas are accepted and trimmed.
- **Degenerate inputs:** `0x0`, `h 0`, negative, `1.5`, `NaN`, `257x1`, `256x257`, and short `rgba`, `mat`, `step` or `opIndex` buffers give an empty result (`w 0`, `h 0`, empty buffers) from all three entry points. `1x1`, `NO_OP` everywhere, an all-transparent canvas and a single-op solid rectangle return unchanged copies. `256x256` is accepted (`262144` bytes, about `30 ms`). A plain array `opIndex` works like a typed array.
- **Alpha:** a semi-transparent authored pixel keeps its alpha (`128`) when darkened.
- **`moss-crate` goldens:** tile `32`, seed `11`: `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`. Tile `48`, seed `11`: `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Inspect bakes equal plain bakes at both tiles.
- **Build law:** `sel-out.ts` imports only `./blocks.ts`, `./palette.ts`, `./recipe-inspect.ts` and `./recipe-validate.ts`, all in `src/art/`. No `Math.random`, `Date`, `performance`, `requestAnimationFrame`, timers, DOM, canvas or Node builtin. Named defaults `SEL_OUT_DEFAULTS` hold the steps, radii, clamps, dark step, auto step, role name and side cap (Law 12). Unknown materials and off-ramp colours are left alone rather than throwing (Law 10). Sides are capped at `RECIPE_MAX_DIM` (`256`), and degenerate, short or oversized inputs return an empty result (Law 13). The queue and distance grid are local to each call; no module-level mutable cache. Only `src/art/index.ts` re-exports the module; nothing is wired into recipes, save, Test or export. depcruise `212` modules, no violations. No schema bump. No `UNIT`/`TILE` use and no copied chess trees.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: `1664` tests, `1664` pass, `0` fail, `0` skipped, `0` cancelled, `0` todo, `check:floor OK (pass 1664, floor 1664)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`212` modules, `609` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`. Explicit `node scripts/check-diff.ts 6d03acd70ffdcd1f6c089a2ffad83a49a84f0915`: `findings: 0`, exit 0.
- `node --test tests/art/*.test.ts`: `64/64` pass. `node --test tests/art/a1-1h-sel-out.test.ts`: `5/5` pass. The Done-means list of eight art test files: `44/44` pass.
- `3x` b2s smoke, sequential, ports `4221`, `4222`, `4223`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 5. Non-Blocking Notes

1. **AO `steps: 0` still darkens.** Because the fade is `max(1, steps - (d - 1))`, AO steps `-1` and `0` drop `1` at both rings, the same as `1`. Only radius `0` turns AO off. The formula is the one the guide names, and `applyFinishSelOutAo` always uses the default `1` AO step, so no finish block reaches this. Sel-out `steps: 0` does change nothing.
2. **A fractional stored step can write black.** A stored step `1.5` or `2.5` is used as is, the darkened index stays fractional, `colours[next]` is missing, and the pixel is written `[0, 0, 0, 255]` with a fractional returned step (`0.5`, `1.5`), under sel-out and AO. The grid contract stores an integer locked step or `-1`, so a bake cannot produce this. Flooring the stored step, or treating a non-integer stored step as auto shade, would close it.
3. **A stored step above the ramp length is pulled to the lightest step.** Iron has `4` steps; a stored step `9` or `99` on a selected pixel becomes step `3`, the lightest iron colour, and the pixel's own colour is replaced. Stored steps from a bake are within the ramp.
4. **Odd inputs outside the type.** A `null` grid, `{}`, or a `null` `mat` throws `TypeError`. `roles: null`, a string `roles`, `null` options, `finish: null`, `ao: null` and a numeric or array `ao` do not throw: `null` roles and options read as absent, and any truthy non-object `ao` turns AO on at radius `1`. Callers pass typed grids.
5. **Op index `-2` is authored.** Only `-1` is `NO_OP`, so a negative op index other than `-1` takes part in boundaries. Op indices from attribution are `0` or more.
6. **`SEL_OUT_DEFAULTS` is not frozen.** It is `as const`, but `Object.isFrozen` is `false`, so a caller could mutate it at runtime. The module itself never writes it.
7. **Test gaps.** The 5 tests do not check diagonal-only contact, row wrap, the AO spread stopping at another op, clear or outline pixels, the additive stacking value, AO `steps: 0`, alpha, or roles other than `"body"`/`"trim"`. The probes above confirm those behaviours.
8. **Pin count wording.** The guide and paste say "6 permanent pins"; this review checked 7, adding `package-lock.json`. All are unchanged.

## 6. Verdict

`OK TO SEND`. Kit integrity, trial tree, 4/4 blobs, size, pins, gates, targeted tests, smokes, and the sel-out, AO, finish, non-mutation and degenerate-input probes pass. No blocking finding. Eight non-blocking notes (section 5).
