# Hand-back step-g1-gates r1
Step file: docs/maker/steps/step-g1-gates.md (r2, sha256 4625b6247c9fd09928c033734058bb2809249f1193c964ba30857298c049368f, 475 lines)
Base commit: 90a64514f885c3bfce19dd7071dd9bb60a75f9d9 (kit push; code-equal to d71290de66c56fd6a1111bb8a6b520df73f21237)     Head commit: fbf08fa5bb168068f294d88ddf9109da77d912df     Tree: dada4bf44ccf911c679fb0a2fd938364a3778a7a     Branch: step/step-g1-gates-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9

## Changed files
See changed-files.txt (15 paths, the Files list). No other path changed.

## Green
Code head: fbf08fa5bb168068f294d88ddf9109da77d912df
Code tree: dada4bf44ccf911c679fb0a2fd938364a3778a7a
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change package-lock.json. `npm run green` exited 0. Green ran on this source before the code commit, while HEAD was still the kit-push, so check:diff checked only the uncommitted lines.
ℹ tests 1326
ℹ suites 0
ℹ pass 1326
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1326, floor 1326)
check:diff findings: 0 (HEAD 90a64514 is the base itself (main): only uncommitted lines are checked)
typecheck: exit 0    lint: exit 0    deps: exit 0 (181 modules, 512 dependencies)    check:state: exit 0 (check:state OK (src))    check:law: exit 0 (check:law OK (src))
No failing tests. Floor is 1326 (1314 + 12). The five shipped tests are byte-identical to the kit. After the code commit, `npm run check:diff` printed `check:diff findings: 0 (base 90a64514)`.

## Plants
handoff/steps/tests/step-g1-gates/plants-g1.py: 38/38 caught. Every file it touched was restored.
handoff/steps/tests/step-f3c-t/plants-f3c.py: 18/18 caught. Every file it touched was restored.
handoff/steps/tests/step-f3b-pack/plants-f3b.py: 32/32 caught. Every file it touched was restored.
handoff/steps/tests/step-f4a-tools/plants-f4a.py: 26/26 caught. Every file it touched was restored.
handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught. Every file it touched was restored.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught. Every file it touched was restored.
handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught. Every file it touched was restored.
The kit files were not edited. The git status and the diff against the kit-push matched the snapshot after each set.

## Gate demos
A missing folder named `no-such-law-root` (exit 2). `rg` printed its own error, then the gate line. stdout had no OK:
```
rg: no-such-law-root: IO error for operation on no-such-law-root: No such file or directory (os error 2)
check:law: rg error in [one-clock] on no-such-law-root
```
A temporary src file that imported `serve` from tools made `npm run deps` exit 1. The probe was deleted. The tree was clean after.
```
error no-tools-in-src: src/zz-probe.ts → tools/serve.ts
x 1 dependency violations (1 errors, 0 warnings). 189 modules, 519 dependencies cruised.
```
`release("a();\nwindow.__x = 1;", "tools/play-stage/page.ts")` threw:
`release: tools/play-stage/page.ts:2 untagged debug global (tag the line // dev-only or name that exact line in RELEASE_HOOKS)`
In the hooked file, both of these threw naming `:1`:
`release: tools/f3c-trial/page.ts:1 untagged debug global (tag the line // dev-only or name that exact line in RELEASE_HOOKS)`
The two inputs were `window.__x = 1;` and `Object.assign(window, { foo });`. `release()` on the real f3c-trial page returned it unchanged. Then `node tools/f3c-trial/build.ts` on an empty folder exited 0 and wrote a build.json naming a commit. The folder was removed. The tree stayed clean.
`node scripts/check-diff.ts 9bd9b5a^ 9bd9b5a` printed these 13 rule-8 lines, and also these 10 law-12 lines (findings 23):
```
rule-8 tools/art-bake/bake.ts: NEW: braceless if that is not continue/return: if (make === undefined) throw new Error(`art-bake: no recipe "${name}"`);
rule-8 tools/art-bake/bake.ts: NEW: chained header: for (const name of Object.keys(RECIPES)) for (const tile of tiles) {
rule-8 tools/art-bake/bake.ts: NEW: braceless if that is not continue/return: if (arg !== "32" && arg !== "48") throw new Error(`art-bake: tile must be 32 or 48 ("${arg}")`);
rule-8 tools/art-bake/palette.ts: NEW: braceless if that is not continue/return: if (hexes === undefined) throw new Error(`art-bake: no ramp "${name}" in palette.json`);
rule-8 tools/art-bake/recipes/crate.ts: NEW: braceless if that is not continue/return: if (y === b || x === b) st = 2;
rule-8 tools/art-bake/recipes/crate.ts: NEW: braceless if that is not continue/return: if ((fy - b) % (tile === 48 ? 5 : 4) === 0) st = 0;
rule-8 tools/art-bake/recipes/crate.ts: NEW: braceless if that is not continue/return: if (Math.abs(d) < band * 0.75) st = 3;
rule-8 tools/art-bake/recipes/crate.ts: NEW: braceless if that is not continue/return: if (x >= w - 3 * b - (tile === 48 ? 1 : 0) && !(x >= w - b)) st -= 1;
rule-8 tools/art-bake/recipes/crate.ts: NEW: chained header: for (let y = 0; y < ht; y++) for (let x = 0; x < w; x++) put(g, x, y, "crate", lidStep(tile, w, ht, b, x, y));
rule-8 tools/art-bake/recipes/crate.ts: NEW: chained header: for (let y = ht; y < ht + hf; y++) for (let x = 0; x < w; x++) put(g, x, y, "crate", frontStep(tile, w, hf, b, x, y - ht));
rule-8 tools/art-bake/recipes/crate.ts: NEW: chained header: if (tile === 48) for (const [y, x] of [[ht + 2, 1], [ht + 2, w - 2], [ht + hf - 2, 1], [ht + hf - 2, w - 2], [1, 1], [1, w - 2]] as const) put(g, x, y
rule-8 tools/art-bake/sprite.ts: NEW: chained header: for (let y = 0; y < grid.h; y++) for (let x = 0; x < grid.w; x++) {
rule-8 tools/art-bake/sprite.ts: NEW: chained header: for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
law-12 tools/art-bake/bake.ts:39: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:29: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:55: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:58: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:59: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:71: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:71: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:72: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:72: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:72: bare literal right of ?? (name it: a const, with its reason in Decisions)
check:diff findings: 23 (base 9bd9b5a^ 4912a973)
```
`node scripts/check-diff.ts e35dbab^ e35dbab` printed four law-12 lines and no rule-8 lines:
```
law-12 tools/art-bake/palette.ts:42: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:73: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:86: bare literal right of ?? (name it: a const, with its reason in Decisions)
law-12 tools/art-bake/sprite.ts:90: bare literal right of ?? (name it: a const, with its reason in Decisions)
check:diff findings: 4 (base e35dbab^ 5a371ec7)
```
`node scripts/check-diff.ts origin/main` printed `check:diff findings: 0 (base origin/main 90a64514)` and exited 0.
An uncommitted two-statement line in a temporary scripts file made `npm run check:diff` exit 1. The file was deleted. The tree was clean after.
```
rule-8 scripts/zz-two.ts: NEW: more than one statement: export const zz = 1; export const yy = 2;
check:diff findings: 1 (base 90a64514)
```
The floor file raised by two (1328) plus a temporary test marked only (it added one pass, so pass was 1327) made `npm run check:floor` exit 1. Both problems were named. The floor file was restored to `1326` and a newline, and the temporary test was deleted. The tree was clean after.
```
check:floor FAIL pass 1327 is under the floor 1328
check:floor FAIL tests/zz-floor-only.test.ts:2 marks a test only, skip or todo
check:floor: 2 problem(s)
```

## Smoke
All 25 ran solo, one script at a time, at 390 and at 360. No new smoke. Each script prints both widths and then `SMOKE PASS` or `TOUCH SMOKE PASS`. The ok count below is per width; the two widths add up to the guide's number.
s0-play-input: 7 ok @390, 7 ok @360 (14), TOUCH SMOKE PASS.
s10b-effect-data: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s10c-effect-editor: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s10d-builtin-effects: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s11a-export-mvp: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11a2-ready-sheet: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11b-debug-apk: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11c1-budgets: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s3-test: 9 ok @390, 9 ok @360 (18), TOUCH SMOKE PASS.
s4a-stage-paint: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s4b-stage-place: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s4c-stages-maps: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s5a-units: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s5b-abilities: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s5c-add-ability: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s6a-win-rules: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s6b-levels: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s6c-checkpoint: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s6d-baseline: 7 ok @390, 7 ok @360 (14), SMOKE PASS. Ran after the checkpoint fixture was restored (s6c's smoke rewrites `handback/step-06c-checkpoint/r1/checkpoint.tileproj` and does not put it back).
s7-stage-links: 10 ok @390, 10 ok @360 (20), SMOKE PASS.
s8-autosave-links: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s8c-baseline-walk: 4 ok @390, 4 ok @360 (8), SMOKE PASS. Ran after the same restore.
s9-art-backgrounds: 6 ok @390, 6 ok @360 (12), SMOKE PASS.
s9b-art-upload: 7 ok @390, 7 ok @360 (14), SMOKE PASS.
s9c-link-markers: 3 ok @390, 3 ok @360 (6), SMOKE PASS. Ran after the same restore.
Screenshots and stray files the smokes wrote under other `handback/` folders were restored or removed. The F3c-T and F3c-T2 kit smokes were not run.

## tsc
`tsc -p tools/tsconfig.json` (exit 2 from tsc, only these three lines):
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tsc also printed the two base notes that `behaviourId` does not exist on `Record<"id", unknown>`, under those TS7053 lines. `tsc -p tsconfig.json`: none, exit 0.

## Rule 8 scan
`python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py 90a64514f885c3bfce19dd7071dd9bb60a75f9d9`: rule-8 findings: 0.
`check:diff` agrees (findings 0 on the uncommitted lines during green, and findings 0 against base 90a64514 after the code commit). `tools/art-bake/body.ts` blob is `4977e22cad7ab3a146442c6eca93aadbef3cdef6`.

## Size
`git diff --numstat` from the kit-push, excluding `handback/**` and `package-lock.json`: 381 additions and 18 deletions. Counted 399. The limit is 399. Every file is at its cap. The trial was 399. Within the 150–400 normal band. stat.txt is that diff's `--stat`.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| .dependency-cruiser.cjs | 1 | 0 | 1 | 1 |
| BUILD_GUIDE.md | 7 | 4 | 11 | 11 |
| package.json | 3 | 1 | 4 | 4 |
| scripts/check-diff.ts | 158 | 0 | 158 | 158 |
| scripts/check-floor.ts | 36 | 0 | 36 | 36 |
| scripts/check-law.sh | 9 | 8 | 17 | 17 |
| tests/FLOOR | 1 | 0 | 1 | 1 |
| tests/check-diff.test.ts | 36 | 0 | 36 | 36 |
| tests/check-floor.test.ts | 26 | 0 | 26 | 26 |
| tests/gates.test.ts | 54 | 0 | 54 | 54 |
| tests/tools/debug-globals.test.ts | 23 | 0 | 23 | 23 |
| tests/tools/play-stage-p19.test.ts | 2 | 1 | 3 | 3 |
| tools/apk/build.ts | 4 | 2 | 6 | 6 |
| tools/export/debug-globals.ts | 15 | 0 | 15 | 15 |
| tools/play-stage/build.ts | 6 | 2 | 8 | 8 |
| total | 381 | 18 | 399 | 399 |

## Blobs
| File | Blob | Files-table prefix |
|---|---|---|
| .dependency-cruiser.cjs | 64d740b43f2674098a117d184961a0dd054985c2 | 64d740b43f26 |
| BUILD_GUIDE.md | 765c27df810fbc29123d9b7f823e56cd8501c140 | 765c27df810f |
| package.json | c911d3b67e75bd4eaff1bf2c692cecf989c73fb1 | c911d3b67e75 |
| scripts/check-diff.ts | ea5b91fa932eadff1eb69f2216c39fe37ff20060 | ea5b91fa932e |
| scripts/check-floor.ts | 104d49c3f0305699193b7d8a6161fa6f248997fd | 104d49c3f030 |
| scripts/check-law.sh | 31fad1cf8014b953a13f0a8896565da58693d912 | 31fad1cf8014 |
| tests/FLOOR | 2d14433bf8c69035d27ea034b624b18654e0d396 | 2d14433bf8c6 |
| tests/check-diff.test.ts | b9909bd067533927748fda8e53e253b285dcc6a0 | b9909bd06753 |
| tests/check-floor.test.ts | f1b88799cabc88ebc51fe29be3c74ce0db6edd40 | f1b88799cabc |
| tests/gates.test.ts | b5fdf7248f807fdc500e433bc2178cfb46fc260c | b5fdf7248f80 |
| tests/tools/debug-globals.test.ts | 7b49b9a7d5a8707ca841b4c4fa3919472a905cb1 | 7b49b9a7d5a8 |
| tests/tools/play-stage-p19.test.ts | c2b596940693b1b01b7e432dff1103278b99cda0 | c2b596940693 |
| tools/apk/build.ts | 7b948f17943fc5905abd39aa3b3aeedcdad41786 | 7b948f17943f |
| tools/export/debug-globals.ts | b60732c07daa74273ceddb305685b82c4c924c2e | b60732c07daa |
| tools/play-stage/build.ts | d0b5ca4453d75e4d0af150642be9517998a3424f | d0b5ca4453d7 |

## Decisions
Law 12. Every default below is kept from the guide (copied unchanged). One line each: value, where, source.
- rg status 0 means hits (fail 1), 1 means clean, anything else prints the stderr line and exits 2 at once · scripts/check-law.sh L10 · Ruling 1.
- stderr text `check:law: rg error in [name] on $dir` · scripts/check-law.sh L10 · Ruling 1.
- `2>/dev/null` is gone, so rg's own error line shows · scripts/check-law.sh L9 · Ruling 1.
- Eleven `LAW_CASES` fixtures, each one line, each must exit 1 and name only itself · tests/gates.test.ts L56–L68 · Ruling 1.
- one-clock fixture `setTimeout(go, 1);` · tests/gates.test.ts L57 · Ruling 1.
- one-frame-loop fixture `requestAnimationFrame(go);` · tests/gates.test.ts L58 · Ruling 1.
- seeded-rng fixture `export const r = Math.random();` · tests/gates.test.ts L59 · Ruling 1.
- no-network fixture `fetch(url);` · tests/gates.test.ts L60 · Ruling 1.
- no-storage fixture `localStorage.clear();` · tests/gates.test.ts L61 · Ruling 1.
- no-eslint-disable fixture `// eslint-disable-next-line` · tests/gates.test.ts L62 · Ruling 1.
- no-btf-path fixture `export const p = "towerchess";` · tests/gates.test.ts L63 · Ruling 1.
- no-card-types fixture `export type HandCard = string;` · tests/gates.test.ts L64 · Ruling 1.
- core-no-rules-no-phase fixture `export const hp = 1;` · tests/gates.test.ts L65 · Ruling 1.
- core-imports-nothing-above fixture `import { x } from "../state/x.ts";` · tests/gates.test.ts L66 · Ruling 1.
- paint-integer-only fixture `export const s = Math.sin(1);` · tests/gates.test.ts L67 · Ruling 1.
- rule `no-tools-in-src`, severity `error`, from `^src` to `^tools` · .dependency-cruiser.cjs L18 · Ruling 2.
- no tools-layer allowlist · Ruling 2.
- `NAMED`: `window`, `globalThis` or `self`, then `.`, `?.`, or a quoted `[`, then `__` and a letter; `__proto__` excluded; any reference, not only an assignment · tools/export/debug-globals.ts L3 · Ruling 3.
- `ONTO`: `Object.assign`, `Object.defineProperty` or `Object.defineProperties` onto `window`, `globalThis` or `self` · tools/export/debug-globals.ts L4 · Ruling 3.
- `DEV_ONLY` is `"// dev-only"` (moved here, re-exported) · tools/export/debug-globals.ts L2 and tools/play-stage/build.ts L22 · Ruling 3.
- `RELEASE_HOOKS` has one entry, `tools/f3c-trial/page.ts`, statement `Object.assign(window, { trial: () => ({ cam, done, table: done ? read.textContent : "" }), crop4 });`, reason the trial smoke reads `window.trial` and `window.crop4` on the published phone page (no `__` name) · tools/export/debug-globals.ts L6–L8 · Ruling 3, r2 must-fix M1.
- `releaseHook` is true only when the file is named and the line equals that statement after trim and collapsing whitespace to one space · tools/export/debug-globals.ts L9–L12 · Ruling 3, r2 M1.
- `DEV_MARKS` is `["DEV", DEV_ONLY]` (substring match, as the old list), plus `debugLines` · tools/apk/build.ts L15 and L63 · Ruling 3.
- release error text `release: <rel>:<line> untagged debug global (tag the line // dev-only or name that exact line in RELEASE_HOOKS)` · tools/play-stage/build.ts L26 · Ruling 3.
- `FLOOR_FILE` is `tests/FLOOR`, value 1326 · scripts/check-floor.ts L7 and tests/FLOOR · Ruling 5.
- `MUST_BE_ZERO` is fail, cancelled, skipped, todo · scripts/check-floor.ts L8 · Ruling 5.
- `MARK` catches `test`/`it`/`describe`/`suite`/`t` `.only`/`.skip`/`.todo(`, and `only`/`skip`/`todo` `:` `true` or a string · scripts/check-floor.ts L9 · Ruling 5.
- a missing TAP count is `?? Number.NaN`, so it fails the comparisons · scripts/check-floor.ts L17 · Ruling 5.
- one suite run: spec reporter on stdout, TAP reporter into a temp file · scripts/check-floor.ts L25–L28 · Ruling 5.
- `npm test` stays `node --test "tests/**/*.test.ts"` · package.json L11 · Ruling 5.
- green runs `check:floor` instead of `npm test`, then typecheck, lint, deps, check:state, check:law, check:diff · package.json L17, L18 and L20 · Ruling 4 and Ruling 5.
- base is `git merge-base origin/main HEAD`, else `main`; with neither, nothing is checked · scripts/check-diff.ts L126–L134 · Ruling 4.
- when HEAD is that base, only uncommitted lines are checked, and the findings line says so · scripts/check-diff.ts L153 · Ruling 4.
- with no head argument, untracked `.ts` files count, every line added · scripts/check-diff.ts L138–L139 · Ruling 4.
- CLI base is `process.argv[2] ?? baseOf()` · scripts/check-diff.ts L151 · Ruling 4.
- a ref base is printed as given plus its short sha; a sha base is printed once · scripts/check-diff.ts L153 · Ruling 4, r2 QA note.
- `RULE8_DIRS` is src, tools, scripts and tests, not tests/fixtures · scripts/check-diff.ts L9 · Ruling 4.
- `LAW12_DIRS` is src, tools and scripts (tests excluded) · scripts/check-diff.ts L10 · Ruling 4.
- `PAIR_RATIO` is 0.6 · scripts/check-diff.ts L12 · Ruling 4.
- difflib autojunk: a `b` of 200 or more characters drops a character seen more than `floor(len/100) + 1` times · scripts/check-diff.ts L45 · Ruling 4.
- an equal ratio does not replace, so a tie stays with the earlier removed line (`>` against `top?.r ?? PAIR_RATIO`) · scripts/check-diff.ts L82 · Ruling 4.
- finding text is cut at 150 characters · scripts/check-diff.ts L83 and L85 · Ruling 4.
- bare kinds are number, bigint, string, template, array and object; a parenthesised value is unwrapped; a negative number is a prefix minus on a numeric literal; booleans and `??=` are not checked · scripts/check-diff.ts L88–L91 and L98 · Ruling 4.
- an element-access left is flagged too, because the check is the `??` node, not the shape of the left · scripts/check-diff.ts L98 · Ruling 4.
- the reported line is the right side's (`getChildAt(2)`) · scripts/check-diff.ts L99 · Ruling 4.
- `NO_INDEX` is `[]`, used as `b2j.get(ch) ?? NO_INDEX` · scripts/check-diff.ts L37, L44 and L52 · Ruling 4.
- `NO_RUN` is 0, used as `lens.get(j - 1) ?? NO_RUN` · scripts/check-diff.ts L38 and L53 · Ruling 4.
- law 12's `??` sentence (name a bare literal right of `??`; `null` and `undefined` are allowed) · BUILD_GUIDE.md L28 · EA ruling, the Change Notice for this line.
- §6 rows for `check:floor` and `check:diff`, and the green order (check:floor, typecheck, lint, deps, check:state, check:law, check:diff) · BUILD_GUIDE.md L108–L110 · EA ruling.
- §7 Rule 8 paragraph (one statement per line; check:diff on added lines; legacy lines are not retrofitted) · BUILD_GUIDE.md L125 · EA ruling.
- The pre-edit BUILD_GUIDE blob was sha256 `07e3254e967883823ad517af29438e415668b4c561f5d59a8ec891e39350196f`. This step edits it by that ruling. No other docs file was edited.

## Helpers & self-review
- Read-only helper 0bf54ec1-3bec-4509-8e55-9da61c62e3cc: asked to check blobs, kit sums, counted 399, body.ts, scope, the floor bytes, every `??` in the new scripts, and that `RELEASE_HOOKS` has one entry. Its result did not load. It did not edit.
- Read-only helper 00b0f8c7-35e6-467c-8b95-a250fe31753e: the same list. PASS on all ten checks. The six `??` right-hand sides are `NO_INDEX`, `NO_INDEX`, `NO_RUN`, `PAIR_RATIO`, `baseOf()` and `Number.NaN`. No bare literal. It did not edit.
- handoff/steps/tests/step-g1-gates/plants-g1.py and the nine earlier plant scripts (F3c-T, F3b, F4a, F3a, F2b, F2a2b, F2a2a, F2a1, F0c): each set caught and restored.
- handoff/steps/tests/step-f3a-pictures/rule8-scan.py: rule-8 findings 0.
- `sha256sum -c` of handoff/steps/tests/step-g1-gates/SHA256SUMS: all seven kit files OK. The SHA256SUMS file itself is sha256 52bf610386d3734e544ae94848c9508c005f8f034a452eda4970aea20ec5809e.
- An inline Python extractor took the guide's diff fence; `git apply --check` then `git apply`. The five kit tests were copied verbatim.
- An inline Python ran the ten plant scripts and compared the git status and the diff snapshot after each.
- An inline Python ran the gate demos and restored the tree after each dirty one.
- A local Playwright runner (sandbox headless Chromium, sandbox Playwright) drove the 25 smokes one script at a time.
- `npm ci` and `npm run green`. The green stdout was a file and was not committed.
- Self-review: Acceptance done. Blobs match the Files table. Nothing outside the Files list plus this hand-back. `npm ci` exit 0 and `npm run green` 1326/0, `check:floor OK (pass 1326, floor 1326)`, `check:diff findings: 0`. The five shipped tests match the kit. Tools tsc is the three lines above; root tsc none. eslint, check:state and check:law exit 0. Plants 38/38, 18/18, 32/32, 26/26, 24/24, 25/25, 27/27, 16/16, 12/12 and 13/13, each leaving the tree as it was. Gate demos quoted above, tree restored after each. All 25 smokes pass at 390 and 360 with the counts above. Rule 8 scan 0. Size 399, each file on its cap, on the 399 limit, inside 150–400. Diff of the code head names only the 15 Files-list paths. `src/**`, `data/**`, `fixtures/**`, `docs/**`, `tools/maker/**`, `tools/f3c-trial/**`, `tools/art-bake/**`, `scripts/check-state.sh`, package-lock.json and the kit folders were not edited. `body.ts` blob unchanged. No dependency. No Python in green. `tests/FLOOR` was not lowered. No test-output log is committed. No value was chosen beyond the guide.
