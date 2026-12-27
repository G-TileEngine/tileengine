# Phase 1c.2 Step DSK-v2a r1 Kit Review: Shared art-recipe v2 Grammar Module (slice 1 of 2)

**Verdict: `NEEDS REWORK`** (not `OK TO SEND`). The kit files, trial apply, size, pins and every gate pass, but the reference module rejects every `place` op, so a valid v2 recipe that uses `place` (for example the shipped `moss-crate@1` lifted to `formatVersion: 2`) fails with `recipeInvalid`. A second grammar drift lets a declared param named `socket:<name>` make `<name>` a valid anchor target.

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/dsk-v2a-r1-chatA`
- **Base:** `origin/main` `8c4d83fadb08f3f07eb66c090937d878e99a5583` (`FLOOR 1664`), confirmed live at the start and the end of the review. `docs/maker/steps/step-dsk-v2a.md` is not on `main` yet, so the docs-only base lookup finds nothing and the base is `8c4d83fa`. No remote `step/dsk-v2a*` branch.
- **Slice:** one new pure module `src/types/art-recipe-v2-grammar.ts` (`checkRecipeV2`, `RECIPE_V2_RAMPS`, `RECIPE_V2_BODY_BASES`) that both readers will call in `DSK-v2b`. No reader change, no test file, `tests/FLOOR` stays `1664`.

## 1. Locked Kit Integrity

- Canonical kit directory mode `755`; all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-dsk-v2a.md: OK`. `SHA256SUMS` sha256 `4ba81054ab4ae93c09582165c42fc65ab88d5c7c8c4ae53cbd6df39afa600d83`, 2 lines.
- `step-dsk-v2a.md`: `392` lines, sha256 `cee8fdcc623d031e2305ae4f5510e15978403e17dc7da074410bccc5a284d4af`. The earlier staged copy in the format-push folder has the same sha256 and is byte-identical (`cmp`), so the branch-name reconciliation was already in both copies when this review read them. The earlier reported hash `a7518495...` is the pre-update version and is superseded.
- `paste-chatA.txt`: `10` lines, sha256 `c133c660f3677d5f790b1b1b9ca8ecf77e1ca4d7bf6cee0854fb0938b01694c2`.
- Branch name is consistent: guide lines 4 and 49 and paste lines 6 and 7 all say `step/dsk-v2a-r1-chatA`; no `step/dsk-v2a-chatA` remains. The paste is present. Neither item is open.
- The paste names `DSK-v2a r1`, base `8c4d83fa...`, guide `docs/maker/steps/step-dsk-v2a.md` with `392` lines and sha256 `cee8fdcc...`, hand-back `handback/step-dsk-v2a/r1/HANDBACK.md`, and `FLOOR 1664`. These match the guide.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`, exit 0, and it reprints both kit hashes. (Before `npm ci` it exits 1 with `ERR_MODULE_NOT_FOUND` for `typescript`, which is a missing install, not a kit fault.)
- Box paths: `node tools/checks/box-paths.ts` gives `box-paths PASS` on the guide and on the paste. A raw grep for box paths finds only the standard builder temp-dir assignment (guide Environment line 8, guide Done means line 47, paste line 10) plus one false hit on guide line 82, where the code text `allowed instanceof Set` contains the substring of one pattern. No real box path.
- CEO attributions: none. A grep for CEO or RaiKynn finds no hit.
- Done means is accurate on size (`331`, `+331 -0`), both `tsc` runs, green `1664 pass / 0 fail`, `FLOOR 1664` and the gates. It lists "6/6 permanent pins"; this review checked 7, adding `package-lock.json`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`338` lines) passes `git apply --check` and applies cleanly on `8c4d83fa`. The module has no trailing newline, as the diff marks.
- **Trial tree:** `3c21815146f33defac8eb214579166d712e4f65a`.
- **Step size:** `step-size: 331 changed lines (+331 -0)`, under the `350` target and the `400` hard cap.
- **Changed paths:** exactly 1 file, `A src/types/art-recipe-v2-grammar.ts`.
- **Files table:** blob `4874aaf84603666119fd725a5d52ab5612677b47` matches; `331` lines (`wc -l` shows 330 because the last line has no newline).
- **Pins 7/7 unchanged after the trial:** `tools/art-bake/body.ts` `4977e22c`, `src/types/core-types.ts` blob `04c152c4` / sha256 `897d51db...`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` blob `879c838a` / sha256 `cb9e37b4...` (`sha256sum -c` 4/4 OK), `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `scripts/check-law.sh` `31fad1cf`, `package-lock.json` `85b42f99`.
- Format docs on `main` match the staged copies: `handoff/change-notices/CN-037-art-recipe-v2.md` `39d41c47...`, `handoff/change-notices/CN-038-art-wave12-aux-formats.md` `2feb8188...`, `docs/maker/data/project-format.md` (r48) `4b5a9f01...`.

## 3. Gates on the Trial Tree

- `npm ci`: ok.
- `npm run green`: exit 0. `tests 1664`, `pass 1664`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1664, floor 1664)`.
- `typecheck` and `typecheck:tools`: exit 0. `eslint --max-warnings 0`: exit 0.
- `depcruise`: `no dependency violations found (213 modules, 609 dependencies cruised)`. The module imports nothing, so `types-is-leaf` holds and `src/project/` and `src/art/` can both import it later.
- `check:state OK (src)`, `check:law OK (src)`.
- `check:diff`: `findings: 0` inside green and explicitly against `8c4d83fadb08f3f07eb66c090937d878e99a5583`.
- Direct `node --test tests/art/*.test.ts tests/project/*.test.ts tests/project/load/*.test.ts`: `129` tests, `129` pass, `0` fail. The slice adds no test file, so no test exercises `checkRecipeV2`; the parity fixtures come in `DSK-v2b`.
- b2s smoke, 3 sequential runs on ports `4251`, `4252`, `4253`: each `37 ok / 0 fail`, `SMOKE PASS`, exit 0.

## 4. Doc Drift and Adversarial Probes

A scratch script imported the trial module and ran about 210 cases against CN-037, CN-038 and project-format r48 section 6.10.1.

**Blocking**

1. **Every `place` op is rejected.** Reference diff line `const mo = matOf(raw["mat"], c, i);` (module line 159) runs for every op except `base` and `carve`, including `place`. `place` has no `mat` key (its materials live in `legend` and `keep`), so `matOf(undefined)` returns `op[i] bad material`. Adding `mat` to a `place` op fails instead with `op[i] unknown key`, because `place` keys do not include `mat`. So no `place` op can ever pass.
   - Repro: `checkRecipeV2` on `data/recipes/moss-crate@1.json` with `formatVersion` set to `2` returns `recipeInvalid: op[1] bad material`. A lone `{ op: "place", x: 0, y: 0, rows: ["a"], legend: { a: { mat: "leaf", step: 1 } } }` returns `recipeInvalid: op[0] bad material`; the same op with `mat: "leaf"` returns `op[0] unknown key`.
   - Drift: CN-037 section 4 and r48 section 6.10.1 say the v1 ops, `place` included, keep their v1 keys and may add the common v2 keys. The guide's own section 1 says "v1 op rules with anchored positions optional".
   - Fix direction (for DSK): skip the op-level `mat` check for `place`; `place` materials are already checked per legend entry and per `keep` entry.
2. **A param named `socket:<name>` becomes an anchor target.** Sockets are recorded in the params map as `socket:<k>` (module line 287), and `targetOf` accepts a target when `c.params.has("socket:" + name)` (module line 101). Param names have no character rule in v1 or v2, so a declared param `socket:ghost` makes `at: "ghost"` valid.
   - Repro: a doc with `params: { "socket:ghost": { type: "bool", default: true } }` and an op with `at: "ghost"` returns `null` (valid), in both the string and the object `at` form. Without that param it returns `unknown anchor target "ghost"`.
   - Drift: CN-037 section 3 target order is `"canvas"`, earlier op `id`, recipe `sockets`, `bodyBase` socket, `bodyBase` region; anything else is `unknown anchor target`.
   - Fix direction (for DSK): keep recipe sockets in their own set.

**Passing probes**

- Material slots: 1 char and 24 chars valid; 25 chars, `hairM`, leading digit, leading underscore, empty, hyphen and trailing newline rejected; `hair_m` and `a1_b` valid. 16 slots valid, 17 `recipeOverBudget: materials exceeds 16`. Unknown ramp, `"$custom:x"`, non-string, `"constructor"` and `"toString"` ramp values rejected. `$slot` declared valid, undeclared `unknown material`.
- `anchorForwardRef`: self id (string and object `at`), later op id, a two-op cycle, and self or forward refs that share a name with a recipe socket or a `bodyBase` target all return `anchorForwardRef`. Earlier op id, `canvas`, recipe socket, `bodyBase` socket and region valid; `bodyBase` target without `bodyBase` unknown. Duplicate ids rejected; uppercase id rejected. `at` `null`, number, array, missing `of`, `of: null` and non-string `of` give `bad at`. Sibling `dx`/`dy` rules, offsets `+-256` valid and `+-257` or float rejected, unknown anchor rejected. `mirrorX` self and later axis give `anchorForwardRef`; a socket name as axis is unknown; `flip: true` with `mirrorX` conflicts; `carve` refuses `mirrorX` and `mat` as unknown keys.
- Limits: id 48/49, name 40/41, size 256 valid and 257 over budget, size 0, float, NaN, Infinity rejected; layers 16/17, sockets 32/33, ops 256/257, params 17; layer id 32/33, duplicates, `layers[].ops`; socket edges `w-1`/`h-1`, outside, negative, float, uppercase; finish radius 3; tile variants 0 and 5; vary shift 5, out-of-range, `lo > hi`, undeclared and bool param; poly 2/3/32/33; union 1/2/8/9; SDF nodes 16 valid, 17 `sdf nodes exceeded 16`; depth 4 valid, 5 `sdf depth exceeded 4`; file over 64 KiB `file exceeds 64 KiB`.
- Header, metrics, shadow (`"auto"`, bad string, `rx` 0), `when`, `layer`, `role`, `part`, `tone`, `base` only at `ops[0]`, `part` as an op, tone conflicts, shape light conflicts, texture with noise: all as documented.
- `RECIPE_V2_RAMPS` has 38 entries and equals `src/art/palette.json` ramp lengths exactly. `RECIPE_V2_BODY_BASES` lists the four CN-038 ids. `BASE_TARGETS` matches the CN-038 `arbiter-v2b@1` sockets and regions.
- Prototype keys: `"__proto__"` slot rejected by the slot rule; op names `"constructor"`, `"__proto__"`, `"toString"`, SDF kind and shade kind `"constructor"` rejected; legend key `constructor` rejected. No prototype pollution after a `"__proto__"` param.
- Immutability: a deep-frozen valid doc returns `null` and is unchanged. Law 10: the module only reads and returns a result; it never rewrites the input.
- Law 12: limits and regexes are named constants. Law 13: caps match CN-037 section 5; the maps and sets are per-call locals, no module cache.

**Non-blocking notes**

1. `$slot` materials use ramp length 9, so steps `0..8` pass whatever ramp the slot maps to (a slot mapped to `hair`, 4 steps, accepts step 8). The slot's ramp is only known per placement, so this can be a bake-time or `DSK-v2b` check; worth stating.
2. `mirrorX: false` together with `flip: true` returns `mirrorX conflicts with flip`. CN-037 names `stamp.flip: true` with `mirrorX`; treating `false` as present is stricter than needed.
3. `checkRecipeV2(null)` and `checkRecipeV2(undefined)` throw `TypeError`. The signature takes an object and the callers check that first.
4. An SDF tree nested about 4,500 levels throws `RangeError: Maximum call stack size exceeded` instead of returning a failure. Such a tree is far over 64 KiB, and the file cap is checked after the ops, but the input is a parsed object. Depths up to 4,000 return `sdf nodes exceeded 16`.
5. The guide and paste say "6 permanent pins"; 7 were checked, all unchanged.
6. No test covers this module in this slice, which is why the gates pass with both blocking bugs present.

## 5. Done Means, Line by Line

- step-size `331` (`+331 -0`): met.
- both `tsc` runs exit 0: met.
- `npm run green` exit 0, `1664 pass / 0 fail`, `FLOOR 1664`, `check:diff 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`: met.
- pins unchanged: met, 7/7.
- branch `step/dsk-v2a-r1-chatA`: consistent in guide and paste.
- Section 1 rules (strict lowercase slots, strict `anchorForwardRef`, v1 op rules, caps, reasons): slots and `anchorForwardRef` met; v1 op rules **not met** for `place` (blocking 1); anchor target order **not met** for `socket:` param names (blocking 2).

## 6. Verdict

`NEEDS REWORK`. Kit integrity, branch reconciliation, trial tree, blob, size, 7/7 pins, gates, targeted tests and 3/3 smokes pass. Two blocking grammar drifts from CN-037: every `place` op is rejected, and a param named `socket:<name>` makes `<name>` an anchor target. DSK should revise the reference module (and the blob and tree in the guide), then the kit comes back for one re-review. Four non-blocking notes on edge behaviour and two wording/coverage notes (section 4).
