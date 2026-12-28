# Phase 1c.2 Wave 2 Step A2-1d r1 Kit Review: bodyBase + Sockets/Anchors

**Verdict: `OK TO SEND`**. Kit integrity, trial tree, blobs, size, 7/7 pins, gates, 3x b2s smokes, and the adversarial socket/anchor probes all pass. No must-fix. Non-blocking notes are in section 6.

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a2-1d-r1-chatA` (no remote `step/a2-1d*` branch yet)
- **Base:** `origin/main` `11003131328efe0af94008737f14f88c947deb4a` (tree `74e37b84272df7109ded504daca0ee92cd4cfbf9`, `FLOOR 1680`), confirmed live at the start and at the end. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged.

## 1. Locked Kit Integrity

- Kit directory mode `755`; all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a2-1d.md: OK`. `SHA256SUMS` sha256 `e131c9f6095f338e79b6465d78ccaf249811137a86db5bc827733ced20895db0`.
- `step-a2-1d.md`: `494` lines, sha256 `f4d077edbb4ecf225baca2ea4e8ca17c9a4aaa7cb09196269929c0af6e01c70c`. The mirror copy beside the kit folder is byte-identical (mode `444`).
- `paste-chatA.txt`: `10` lines, sha256 `b33da6b64d6881086e46f17941802e520ff9dd0db4b881efdfbeedcff12da7ad`. Lines 1 and 2 are byte-identical to the standing L1/L2 of the A2-1c paste. Line 5 quotes `494` lines and sha256 `f4d077ed...`, matching the guide. Line 8 lists all 7 permanent pins by path.
- Branch name is consistent: guide lines 4 and 82 and paste lines 6 and 7 say `step/a2-1d-r1-chatA`.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide> --file-mode 444 --dir-mode 755`: `kit-presend PASS`, exit 0.
- `node tools/checks/box-paths.ts` on the kit files and the mirror: `box-paths PASS`. The raw grep for the box prefixes finds only the standard builder temp-dir assignment (guide lines 7 and 78, paste line 10). No real box path.
- The locked kit was not edited. It was re-checked unchanged after the trial.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`407` lines) passes `git apply --check` and applies cleanly on `11003131`, in the review clone and again in a second fresh clone.
- **Trial tree:** `f0182b9933142ca0f38330bea8e7124c7d8f3cc9` (exact match in both clones).
- **Step size:** `step-size: 314 changed lines (+307 -7)`, under the `350` target and the `400` hard cap.
- **Changed paths:** exactly 8, matching the Files table. No change under `src/core/`, `src/sim/`, `tools/`, `scripts/`, `data/`, `src/project/`, `src/types/`, `package.json`, `package-lock.json`, or to `src/art/recipe-validate.ts`, `src/art/bases.ts`, `src/art/recipe-inspect.ts`.

| Path | Blob | Lines |
| --- | --- | ---: |
| `src/art/sockets.ts` | `f6bf86b9f0b3566a49bd699d81879355ac5a4a0c` | 195 |
| `src/art/recipe-bake.ts` | `ec95258e65aaeacf9fc41ecf368c0204a260eb03` | 192 |
| `src/art/recipe-v2-ops.ts` | `9bcde6903e505f6d8b28e0c43bb9bdfae3a979de` | 164 |
| `src/art/index.ts` | `22715726805b4d85d425db3519da95095eddf5ff` | 18 |
| `tests/art/a2-1d-sockets.test.ts` | `3cd3bd34c50012ae37b33d1f37eba1e401e42aaa` | 83 |
| `tests/art/a2-1b-bool-carve.test.ts` | `0f6789dc4b5dc81213e49b92071627d0fe0dc48d` | 92 |
| `tests/recipe-parity.test.ts` | `e5fadfe5496ae8c0210492dd46f4510444743be5` | 49 |
| `tests/FLOOR` | `e41cd7af590171037af34321d044d3e5954ed300` | 1 (`1685`) |

- Every blob and line count matches the Files table. Each changed file ends with a newline.
- **Pins 7/7 unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/sockets.ts` imports only `src/types/art-recipe-v2-grammar.ts` and a type from `src/art/recipe-validate.ts`. No Node, I/O, DOM or network import was added.

## 3. Gates on the Trial Tree

- `npm ci`: ok.
- `npx tsc --noEmit -p tsconfig.json` exit 0; `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `npm run green`: exit 0. `tests 1685`, `pass 1685`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1685, floor 1685)`. `eslint --max-warnings 0` clean. `depcruise`: `no dependency violations found (217 modules, 627 dependencies cruised)`. `check:state OK (src)`, `check:law OK (src)`. `check:diff findings: 0`.
- Targeted `node --test tests/art/a2-1d-sockets.test.ts tests/art/a2-1b-bool-carve.test.ts tests/art/a2-1c-finish.test.ts tests/recipe-parity.test.ts`: `18` tests, `18` pass, `0` fail.
- All `tests/art/*.test.ts` (16 files): `83` tests, `83` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `8951`, `8952`, `8953`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 4. Socket and Anchor Probes

Scratch Node probes ran against the trial tree. Expected points were computed independently from CN-037 section 3, CN-038 section 1, the DSK v2 data contract (anchor table, origin mapping, target order) and the `24x28` V2-B master-base anchor sheet, and by comparing each anchored bake with a hand-placed absolute bake.

- **Rig registry:** `registerAnchors` returns 8 regions and 14 sockets for each of the 4 rigs. B1 `arbiter-v2b@1` matches the CN-038 table exactly. B2 `v2b-broad@1`, B3 `v2b-agile@1` and B4 `v2b-sidewalk@1` match an independent derivation from the anchor sheet: `head`/`belt` from `headBox`/`beltBox`, `face` = `f`+`e`, `legs` = `g`+`d`, arms from `l`/`r`, hands from `leftArmSocket`/`rightArmSocket`, shoulders at the hand x on `shoulderY 9`, belt socket at the belt-box centre. B4 has no `r` zone; `arm_R` `[13, 12, 3, 3]` is the 3x3 box around `[14, 13]`, and B4 `eyes` is `[13, 7]`, as the guide states. Regions are stored as inclusive boxes.
- **Every anchor on every rig:** all 10 anchor names on all 8 regions and all 14 sockets of all 4 rigs, in string and object form, land on the independently computed point (`0` mismatches). `head`, `torso` and `belt` are both socket and region names; they resolve to the socket point for every anchor name, as CN-038 says a socket name wins.
- **bodyBase paints nothing:** with the only drawing op gated off, the bake is fully transparent for all 4 rigs; adding `bodyBase` leaves a plain v2 bake byte-identical; inspect reports one row per op and none for `bodyBase`.
- **Recipe sockets:** a recipe socket overrides a body-base socket and a body-base region of the same name, adds new names (`sword_tip`), and works without `bodyBase`. Without `bodyBase`, `hand_R` and `face` are `unknown anchor target`. An earlier op id beats a socket of the same name. Unknown `bodyBase` is refused.
- **Canvas anchors:** all 10 names on `24x28`, `16x16`, `31x9`, `9x31`, `1x1` and `256x256`, with default and explicit `foot`; `foot` uses the resolved recipe foot. With a v1 `base` at `ops[0]` that grows the grid to `19x27`, the canvas box is the baked grid.
- **Every op kind with `at`:** `rect` (default and offset origin, sphere shade), `ellipse` (default and offset centre), `stamp` (plain, flip, shift), `place`, `put`, `shape` with `circle`, `box`, `roundBox`, `capsule`, `poly`, `triangle`, `arc`, `roofGable`, `union`, `intersect`, `smin`, `subtract`, a nested tree, explicit `bounds`, and sphere shade `cx`/`cy`, each under 4 placements (socket string, string with sibling `dx`/`dy`, region object with offsets, canvas object with offsets) at tiles 32 and 48: every anchored bake equals the hand-placed absolute bake. `carve` with rect, ellipse and shape masks at `chest`, and with a `target` layer, equals the absolute carve.
- **Chaining and earlier-op boxes:** A to B to C chaining matches absolute placement. The box is the pixels the op itself wrote, even after a later op covers it, and is the post-clip box when partly off canvas. A carve registers the pixels it cleared (including a `target` carve), and a later op can anchor to it. A fully off-canvas op, a `put` with only off-canvas points, and a carve that clears nothing give `anchorEmpty "<id>"`. An op erased by a later full-canvas carve still has its own written box, as the contract says the box is taken right after the op.
- **Empty, hidden, skipped, forward:** hidden layer and `when`-skipped earlier ids give `anchorEmpty "<id>"`. A hidden or `when`-skipped op that itself carries `at` is skipped without resolving, so no error. Same-op and later-op ids give `anchorForwardRef`, including a later id `canvas` and a later id that is also a socket name. A layer id is not a target (`unknown anchor target`). The reader-valid fixture `v2 hidden layer valid` fails the bake with `anchorEmpty "head"`, and bakes once layer `body` is visible; the other `15` reader-valid v2 parity fixtures bake. `validateArtRecipe` and `readRecipeDoc` agree on `unknown anchor target` and `anchorForwardRef`.
- **Offsets, clipping, sizes, tiles:** negative `dx`/`dy`, a point far outside the canvas (clipped to nothing) and a partly clipped anchored rect match the absolute equivalents. A fractional ellipse centre keeps its fraction. On `48x56`, `16x16`, `32x20` and `24x28`, at tiles 32 and 48, body-base sockets stay in `24x28` template pixels (CN-038: "Coordinates are the 24x28 template pixels"), so an anchored op equals the absolute op at the template point.
- **Prototype names:** `constructor`, `toString`, `hasOwnProperty`, `valueOf` and `__proto__` as `at` targets are refused with `unknown anchor target "<name>"` by validation and bake. A socket literally named `constructor` resolves to its own point; `sockets` with `__proto__` is `bad socket "__proto__"`; `bodyBase: "constructor"` is `unknown bodyBase`. No prototype value leaks.
- **Finish and inspect parity:** `bodyBase` + chained `at` + socket `at` + `carve` + `finish` all on (`selout`, `ao` radius 1, `dither: "bayer4"`, `outline: "ink"`) gives `bakeRecipeInspect` rgba byte-identical to `bakeRecipe` at tiles 32 and 48, with `70` ink pixels `#2a1630`. In a plate + anchored hand + anchored carve + chained `put` scene, the anchored hand owns its pixels (`opIndex 1`), the carved hole is transparent with `opIndex -1`, the chained `put` owns its pixel, and with finish all on every ink and transparent pixel is `opIndex -1` (`0` bad).
- **v1 goldens and v2 lift:** `moss-crate@1` tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. The v2-lifted `moss-crate` parity fixture is byte-identical to v1 at tiles 32 and 48.
- **Deferred fields:** `mirrorX: true` on an op placed by `at: "hand_L"` paints only its own unmirrored pixels at `hand_L`; `mirrorX: { axis: "canvas" }` bakes without error; `shadow: "auto"` returns no shadow; inspect parity holds.
- **Input document:** unchanged after `bakeRecipe` and `bakeRecipeInspect`.
- **Build law:** no `requestAnimationFrame`, timer, `Math.random` or clock in the added lines. The two new `Map`s (op ids, written boxes) are per-bake and bounded by `ops.length <= 256`; no cache. `256` chained anchored ops bake in about `2 ms`; `64` full-canvas anchored carves in about `2 ms`. One statement per line holds in the added lines.

## 5. Done Means

All Done-means lines hold: size `314`, both `tsc` exit 0, `npm run green` `1685 pass / 0 fail` with `FLOOR 1685`, targeted `18/18`, b2s `37 ok` `SMOKE PASS` three times, v1 goldens unchanged, 7/7 pins unchanged, protected paths untouched.

## 6. Non-Blocking Notes

- **DSK contract example slot name.** The complete v2 example in the DSK data contract section 1.10 uses material slot `hairM`, which the shipped grammar refuses (`bad material slot "hairM"`, slot keys are lowercase). This is a pre-existing doc/grammar mismatch; `recipe-validate.ts` is unchanged by this slice. With that slot renamed, the example's anchor chain is the one the probes cover.
- **Derived rigs.** B2, B3 and B4 coordinates are derived, not filed, as the guide says. They match the anchor sheet under the B1 rule, including the B4 `arm_R` inference.
- Interim items stay deferred as the guide says: `mirrorX` and `shadow: "auto"` to A2-1e.
