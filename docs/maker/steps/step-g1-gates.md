# step-g1-gates: gate hardening (check-law exit codes, no tools in src, derived debug-global audit, changed-lines Rule 8 and Law 12, test floor)

Step id: step-g1-gates          Revision: r2 (EA kit, 2026-12-09; r1 kept as `step-g1-gates-r1.md`, changes in `guide-r1-r2.diff`)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`d71290de66c56fd6a1111bb8a6b520df73f21237`** (tree `2a2cb334ed150843eb7016e2286dbe79a87a26fa`), plus CoS's docs-and-handoff-only kit push of this guide and the kit folder. `git diff d71290de <kit-push> -- src tests tools scripts data fixtures package.json BUILD_GUIDE.md .dependency-cruiser.cjs` is empty. Green on the base is **1314 pass, 0 fail**.
Branch: step/step-g1-gates-r1-chatA, from the kit-push commit. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-g1-gates-r1-chatA` only.
Hand-back location: in the repo, on that branch: handback/step-g1-gates/r1/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).
**Base (F3c-T2 merged):** F3c-T2 is on main, so this r2 starts from main `d71290de` (1314 pass). `tests/FLOOR` is new in this step and is **1326** = 1314 + 12. If main moves again with docs-only commits before you start, nothing changes; if it moves with code, set `tests/FLOOR` = (main's `ℹ pass` count) + 12.
Re-base note (for CoS): if main moves before the go-line with docs-only commits, only the base sha above and the doc hash in Depends on change; the code, the trial's blobs and every number here stay.
Depends on (cited by sha, read only; builders never edit `docs/**`):
- The gardener scan of main 7673847 (five gaps, each confirmed by QA & Build Guard), and the CEO's approval of all five fixes, via Chief Of Staff, 6 Dec 2026. EA rulings 1–5 below.
- BUILD_GUIDE.md on the base (sha256 `07e3254e967883823ad517af29438e415668b4c561f5d59a8ec891e39350196f`): §2 law 12, §6 (green), §7. This step edits it by EA ruling (the CEO-approved fix; it is the Change Notice for these lines): law 12 gains the `??` sentence, §6 gains `check:floor` and `check:diff`, §7 gains **Rule 8**, so the kits' "BUILD_GUIDE Rule 8" citation is true from this step on.
- The F3a Rule 8 scan, `handoff/steps/tests/step-f3a-pictures/rule8-scan.py`: `scripts/check-diff.ts` ports its logic line for line (difflib's ratio included).
Read first: `scripts/check-law.sh`, `scripts/check-state.sh` (L11–12, the exit-code pattern), `.dependency-cruiser.cjs`, `tools/play-stage/build.ts` (`release`), `tools/apk/build.ts` (`DEBUG_GLOBALS`, `debugGlobals`), `tests/gates.test.ts`, `tests/tools/play-stage-p19.test.ts`, the F3a scan, then this guide in full.
Kit: `handoff/steps/tests/step-g1-gates/` (7 files plus `SHA256SUMS`, sha256 `52bf610386d3734e544ae94848c9508c005f8f034a452eda4970aea20ec5809e`). Run `sha256sum -c SHA256SUMS` inside it first. Copy its five `tests/**` files verbatim to the same paths in the repo (three new, two edited); the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
Close five holes in the gate so a broken check can never pass quietly: (1) `check:law` stops reading an `rg` error as "clean", and every law gate has a failing fixture; (2) dependency-cruiser rejects a `src/` import of `tools/`; (3) the export audit finds debug globals by pattern instead of a hand list, and `release()` fails on an untagged one; (4) a changed-lines check enforces Rule 8 and law 12's `??` rule in `npm run green`; (5) a bump-only test floor file plus a check for skipped, todo and `.only` tests. One small change per item, each with plants proving its check trips. No game rule, no `src/` change, nothing stored, no format change.

## Rulings
1. **check-law exit codes.** One helper, `scan name dir args…`, runs `rg` once and reads its exit status like `check-state.sh` L11–12: 0 = hits (print `check:law FAIL [name]:` and the hits, fail 1 as before), 1 = clean, anything else = print `check:law: rg error in [name] on <dir>` to stderr and **exit 2 at once**. `gate` calls it on the root with the `*.ts`/`*.tsx` globs; the core and paint blocks call it on `$ROOT/core` and `$ROOT/paint` with their own patterns, unchanged. `2>/dev/null` is gone, so `rg`'s own error line shows. `tests/gates.test.ts` gains one data-driven test: one one-line fixture per law gate, all eleven (one-clock, one-frame-loop, seeded-rng, no-network, no-storage, no-eslint-disable, no-btf-path, no-card-types, core-no-rules-no-phase, core-imports-nothing-above, paint-integer-only), each written to a temp root; each must exit 1 and name exactly its own gate. A second test: a missing root exits 2 and never prints OK.
2. **no-tools-in-src.** `.dependency-cruiser.cjs` gains `{ name: "no-tools-in-src", severity: "error", from: { path: "^src" }, to: { path: "^tools" } }`. The test runs the repo's depcruise with the repo config in a temp root holding `src/a.ts` importing `../tools/b.ts`: exit 1 and `error no-tools-in-src: src/a.ts → tools/b.ts`. A tools-layer allowlist is out of scope.
3. **Debug globals, derived.** New `tools/export/debug-globals.ts` owns the dev-only tag (`DEV_ONLY`, moved here; `tools/play-stage/build.ts` re-exports it, so every import of it still works) and `debugGlobal(line)`: true for any `__name` reached on `window`, `globalThis` or `self` (by `.`, `?.` or a quoted `[`; any reference, not only an assignment; `__proto__` excluded) and for any `Object.assign`, `Object.defineProperty` or `Object.defineProperties` onto one of them; false on a line that ends with the dev-only tag. `debugLines(text)` gives the 1-based lines. `release()` throws `release: <rel>:<line> untagged debug global (…)` on a hit unless that line is the one exact statement named for that file in `RELEASE_HOOKS`. **r2 (QA kit review must-fix M1):** `RELEASE_HOOKS` maps a repo path to `{ statement, reason }`; `releaseHook(rel, line)` is true only when the file is named and the line equals the named statement after whitespace normalisation (trim, runs of whitespace to one space). One entry: `tools/f3c-trial/page.ts` → `Object.assign(window, { trial: () => ({ cam, done, table: done ? read.textContent : "" }), crop4 });`. Every other `__name` reference or `Object.assign`/`defineProperty` onto `window`, `globalThis` or `self` in a hooked file still throws with its line (QA's repro `release("window.__x = 1;\n", "tools/f3c-trial/page.ts")` throws). The shipped test checks that the real f3c-trial page passes `release()`. `tools/apk/build.ts` drops the hand list `DEBUG_GLOBALS`: its audit is the two residue marks `DEV_MARKS` (`DEV` and the tag, substring as before) plus `debugLines`. `play-stage-p19.test.ts` stops re-typing the six names: it imports `debugGlobal` and checks that the dev page keeps its tagged hook line. **Existing hits:** `tools/play-stage/page.ts` L105 (`__docs` among them) and `tools/maker/home.ts` L379 (`__read`, `__write`) are already tagged dev-only: no edit. One release page needs a hook: `tools/f3c-trial/page.ts` L119 (the exact statement above, no `__` name; the trial smoke reads it on the built page), named in `RELEASE_HOOKS` with that reason. No runtime behaviour changes.
4. **check:diff (changed lines only).** New `scripts/check-diff.ts`, run in green as `npm run check:diff`. Base: `git merge-base origin/main HEAD`, else `main`; with neither it prints why and checks nothing; when HEAD is the base itself (on main) only uncommitted lines are checked, and it says so. The findings line names the base: a ref as given plus its short sha (`base origin/main <sha8>`), a sha once (`base 76738471`) (r2, QA note). With no head argument it diffs the working tree (`git diff -U0 <base> -- '*.ts'`) plus untracked `.ts` files (every line added); `node scripts/check-diff.ts <base> <head>` diffs two commits. **Rule 8** on added lines of `.ts` files in `src/`, `tools/`, `scripts/` and `tests/` (not `tests/fixtures/`): the F3a scan's logic exactly (strings and regexes blanked; a second statement; a chained header; a braceless `if` that is not `return`/`continue`; a braced body on a header's line; a one-line braced arrow body; an edited line, paired with the most similar removed line of its hunk at difflib ratio over 0.6, may not gain a statement). **Law 12** on added lines of `.ts` files in `src/`, `tools/` and `scripts/` (tests excluded: a test fallback is not a shipped default): the TypeScript compiler API finds every `??` whose right side (parentheses unwrapped) is a number, negative number, bigint, string, template, array or object literal, and reports the right side's line; `null`, `undefined`, names and calls pass. **An element access on the left is flagged too** (`arr[i] ?? 0`): name the constant (`arr[i] ?? NO_STEP`). Proof on real history (in the EA trial): ART1a r1 `9bd9b5a` gives exactly 13 Rule 8 lines (the 13 fixed in `5dcfc16`), ART1b1 r1 `e35dbab` exactly 4 law-12 lines (palette.ts L42, sprite.ts L73, L86, L90). Legacy lines are never retrofitted. `BUILD_GUIDE.md` gains Rule 8 (§7), the law 12 sentence and the §6 rows.
5. **Test floor.** `tests/FLOOR` holds one positive integer and a newline; it only goes up (each step raises it to its own pass count; never lower it). New `scripts/check-floor.ts` runs the suite **once** (`node --test` with the spec reporter on stdout, as before, and a TAP reporter into a temp file) and fails unless TAP `pass` ≥ the floor and `fail`, `cancelled`, `skipped` and `todo` are all 0 (a missing count reads NaN and fails), or if any `.ts` under `tests/` marks a test `test/it/describe/suite/t.only|skip|todo(` or `only|skip|todo: true` (or a string). `npm run green` runs `check:floor` in place of `npm test` (so the suite runs once); `npm test` stays for quick use. The floor on this base is **1326**.

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)
Make exactly the edits below; every counted file's blob must equal the table's (the trial's).
| File | + | − | trial / cap | blob |
|---|---|---|---|---|
| `.dependency-cruiser.cjs` | 1 | 0 | 1 / 1 | `64d740b43f26` |
| `BUILD_GUIDE.md` | 7 | 4 | 11 / 11 | `765c27df810f` |
| `package.json` | 3 | 1 | 4 / 4 | `c911d3b67e75` |
| `scripts/check-diff.ts` | 158 | 0 | 158 / 158 | `ea5b91fa932e` |
| `scripts/check-floor.ts` | 36 | 0 | 36 / 36 | `104d49c3f030` |
| `scripts/check-law.sh` | 9 | 8 | 17 / 17 | `31fad1cf8014` |
| `tests/FLOOR` | 1 | 0 | 1 / 1 | `2d14433bf8c6` |
| `tests/check-diff.test.ts` | 36 | 0 | 36 / 36 | `b9909bd06753` |
| `tests/check-floor.test.ts` | 26 | 0 | 26 / 26 | `f1b88799cabc` |
| `tests/gates.test.ts` | 54 | 0 | 54 / 54 | `b5fdf7248f80` |
| `tests/tools/debug-globals.test.ts` | 23 | 0 | 23 / 23 | `7b49b9a7d5a8` |
| `tests/tools/play-stage-p19.test.ts` | 2 | 1 | 3 / 3 | `c2b596940693` |
| `tools/apk/build.ts` | 4 | 2 | 6 / 6 | `7b948f17943f` |
| `tools/export/debug-globals.ts` | 15 | 0 | 15 / 15 | `b60732c07daa` |
| `tools/play-stage/build.ts` | 6 | 2 | 8 / 8 | `d0b5ca4453d7` |
| **total** | 381 | 18 | **399 / 399** (G1's limit is the caps' sum, 399; size rule: 150–400 normal) | |

### The edits (`git diff -U1`, base → trial; the five shipped tests are in the kit)
```diff
diff --git a/.dependency-cruiser.cjs b/.dependency-cruiser.cjs
index 6d7d1b2..64d740b 100644
--- a/.dependency-cruiser.cjs
+++ b/.dependency-cruiser.cjs
@@ -17,2 +17,3 @@ module.exports = {
     { name: "no-tests-in-src", severity: "error", from: { path: "^src" }, to: { path: "^tests" } },
+    { name: "no-tools-in-src", severity: "error", from: { path: "^src" }, to: { path: "^tools" } },
   ],
diff --git a/BUILD_GUIDE.md b/BUILD_GUIDE.md
index 77a8bd4..765c27d 100644
--- a/BUILD_GUIDE.md
+++ b/BUILD_GUIDE.md
@@ -27,3 +27,3 @@ Priority order (CEO, 2026-11-09), never reordered: **1. grid tactics** (Fire Emb
 11. **Own entry and pack.** Engine code lives in this repo with its own entry (`src/index.ts`). No imports from game, editor or BTF code.
-12. **No silent defaults.** Every constant, timeout, size or ordering you choose that the step didn't give is named in the Decisions note with its value and reason.
+12. **No silent defaults.** Every constant, timeout, size or ordering you choose that the step didn't give is named in the Decisions note with its value and reason. On changed lines, `npm run check:diff` also rejects a bare literal (number, string, template, array or object) right of `??`: name it as a constant (`null` and `undefined` are allowed).
 13. **Bounded runtime memory.** In `src/runtime/**` every cache or memo has a bound the step states (one slot, or an entry or byte cap), and nothing retained grows with frames or edits. Anything you replace or dispose is released: canvases shrunk to 0×0, buffers dropped, listeners removed. State the bound in the Decisions note. (Unbounded growth was a QA finding in s30 F-1, s31 F-2 and build A, and s32 F-1.)
@@ -106,6 +106,8 @@ export function xGo(from: Phase, event: Event): Phase
 | `npm run check:state` | `sh scripts/check-state.sh` — QA's xGo grep, verbatim |
-| `npm run check:law` | `sh scripts/check-law.sh` — one clock, seeded RNG, offline, no storage, no eslint-disable, no BTF paths, core has no rules or phase words |
-| `npm run green` | all six above, in that order |
+| `npm run check:law` | `sh scripts/check-law.sh` — one clock, seeded RNG, offline, no storage, no eslint-disable, no BTF paths, core has no rules or phase words; an `rg` error exits 2 |
+| `npm run check:floor` | `node scripts/check-floor.ts` — the one test run: pass ≥ `tests/FLOOR`, and fail, cancelled, skipped and todo all 0; no test marked only, skip or todo in `tests/` |
+| `npm run check:diff` | `node scripts/check-diff.ts` — Rule 8 (§7) and law 12's `??` check on the lines this branch adds against its merge-base with `origin/main` |
+| `npm run green` | `check:floor` (in place of `npm test`), typecheck, lint, deps, check:state, check:law and check:diff, in that order |
 
-**Green = every command above exits 0, `npm test` reports 0 failed, 0 skipped and 0 todo, and no test was added with `.only`/`.skip`/`.todo`.** Run `npm ci` first in a fresh checkout. `rg` (ripgrep) must be installed for the two check scripts.
+**Green = every command above exits 0, `npm test` reports 0 failed, 0 skipped and 0 todo, and no test was added with `.only`/`.skip`/`.todo`.** `tests/FLOOR` (one integer) only goes up: each step raises it to its own pass count. Run `npm ci` first in a fresh checkout. `rg` (ripgrep) must be installed for the two check scripts.
 
@@ -122,2 +124,3 @@ Allowed dev dependencies (exact versions; anything else needs a Change Notice):
 - Never add a dependency, a network call, storage, a timer, a second clock, `Math.random`, or a game rule word in core.
+- **Rule 8: one statement per line.** No second statement, chained `for`/`if` header, braced body on a header's line or one-line braced arrow body; only an innermost `for (…) one;` or a braceless `if (…) return …;` / `if (…) continue;` may share a line. An edited line may not gain a statement. `npm run check:diff` checks the lines a step adds (`src/`, `tools/`, `scripts/`, `tests/`); legacy lines are not retrofitted.
 - **Size and caps (the one rule).** A step is 150–400 changed lines (insertions plus deletions; `handback/` and the lockfile excluded; the shipped tests you copy in count). Up to 400 is normal; 400–500 needs a written reason (in Decisions); over 500 is rejected. Each file's cap is the proto's line count plus 4, written in the step's Files list. A re-based cap gives its reason in the step file. Never trim a test to fit.
diff --git a/package.json b/package.json
index b955de5..c911d3b 100644
--- a/package.json
+++ b/package.json
@@ -16,4 +16,6 @@
     "check:law": "sh scripts/check-law.sh",
+    "check:floor": "node scripts/check-floor.ts",
+    "check:diff": "node scripts/check-diff.ts",
     "sim": "node scripts/sim.ts",
-    "green": "npm test && npm run typecheck && npm run lint && npm run deps && npm run check:state && npm run check:law"
+    "green": "npm run check:floor && npm run typecheck && npm run lint && npm run deps && npm run check:state && npm run check:law && npm run check:diff"
   },
diff --git a/scripts/check-diff.ts b/scripts/check-diff.ts
new file mode 100644
index 0000000..ea5b91f
--- /dev/null
+++ b/scripts/check-diff.ts
@@ -0,0 +1,158 @@
+/** Changed-lines gate (BUILD_GUIDE §2 law 12 and §7 Rule 8). Only lines this branch adds count, against its merge-base with origin/main (else main); legacy lines are not retrofitted.
+ * Rule 8 (.ts in src/, tools/, scripts/ and tests/ outside tests/fixtures/): one statement per line, ported from handoff/steps/tests/step-f3a-pictures/rule8-scan.py.
+ * Law 12 (.ts in src/, tools/ and scripts/): no bare literal (number, string, template, array or object) right of `??`; null and undefined are allowed.
+ * Usage: node scripts/check-diff.ts [base [head]] (no head: the working tree, untracked .ts files included). */
+import { execFileSync } from "node:child_process";
+import { readFileSync } from "node:fs";
+import { fileURLToPath } from "node:url";
+import ts from "typescript";
+export const RULE8_DIRS = /^(?:src|tools|scripts|tests)\/(?!fixtures\/)/;
+export const LAW12_DIRS = /^(?:src|tools|scripts)\//;
+/** The python scan's similarity bar for pairing an edited line with the base line it replaces. */
+export const PAIR_RATIO = 0.6;
+const HEADER = /^(if|for|while) \(/;
+export function strip(line: string): string {
+  const s = line.replace(/`(?:[^`\\]|\\.)*`/g, "``").replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/'(?:[^'\\]|\\.)*'/g, "''");
+  return s.replace(/\/(?:[^/\\\n*]|\\.)(?:[^/\\\n]|\\.)*\/[gimsuy]*(?=[,;)\].])/g, "//");
+}
+export const stmts = (line: string): number => strip(line).replace(/\bfor \([^;()]*(?:\([^()]*\)[^;()]*)*;[^;]*;/g, "for (").split(/;(?!\s*(?:$|\}|readonly\b|\w+\??:))/).length - 1;
+function close(s: string, i: number): number {
+  let depth = 0;
+  for (let j = i; j < s.length; j++) {
+    depth += s[j] === "(" ? 1 : s[j] === ")" ? -1 : 0;
+    if (depth === 0) return j + 1;
+  }
+  return s.length;
+}
+export function rule8(line: string): string[] {
+  const s = strip(line).trim();
+  const skip = /^(?:\/\/|\/\*|\*)/.test(s) || /^(?:export )?type \w+/.test(s) || s.startsWith("import ");
+  const head = HEADER.exec(s);
+  const rest = head === null ? "" : s.slice(close(s, s.indexOf("("))).trim();
+  const header = head === null ? [] : HEADER.test(rest) ? ["chained header"] : head[1] === "if" && !rest.startsWith("{") && !/^(?:return\b|continue;)/.test(rest) ? ["braceless if that is not continue/return"] : rest.startsWith("{") && rest.trimEnd() !== "{" ? ["braced body on the header's line"] : [];
+  const many = stmts(line) > 0 ? ["more than one statement"] : [];
+  const arrow = /=> \{\s*\S/.test(s) && !s.endsWith("=> {") ? ["braced arrow body on one line"] : [];
+  return skip ? [] : [...header, ...many, ...arrow];
+}
+const NO_INDEX: readonly number[] = [];
+const NO_RUN = 0;
+/** difflib.SequenceMatcher(None, a, b).ratio(), as the python scan pairs lines: autojunk on, so in a b of 200 or more characters one seen over len/100 + 1 times is not indexed. */
+export function ratio(sa: string, sb: string): number {
+  const a = Array.from(sa);
+  const b = Array.from(sb);
+  const b2j = new Map<string, readonly number[]>();
+  for (const [j, ch] of b.entries()) b2j.set(ch, [...(b2j.get(ch) ?? NO_INDEX), j]);
+  const popular = b.length >= 200 ? [...b2j].filter(([, js]) => js.length > Math.floor(b.length / 100) + 1) : [];
+  for (const [ch] of popular) b2j.delete(ch);
+  const longest = (alo: number, ahi: number, blo: number, bhi: number): [number, number, number] => {
+    let best: [number, number, number] = [alo, blo, 0];
+    let lens = new Map<number, number>();
+    for (let i = alo; i < ahi; i++) {
+      const next = new Map<number, number>();
+      for (const j of b2j.get(String(a[i])) ?? NO_INDEX) {
+        const k = (lens.get(j - 1) ?? NO_RUN) + 1;
+        if (j < blo || j >= bhi) continue;
+        next.set(j, k);
+        best = k > best[2] ? [i - k + 1, j - k + 1, k] : best;
+      }
+      lens = next;
+    }
+    let [i, j, k] = best;
+    while (i > alo && j > blo && a[i - 1] === b[j - 1]) {
+      i -= 1;
+      j -= 1;
+      k += 1;
+    }
+    while (i + k < ahi && j + k < bhi && a[i + k] === b[j + k]) k += 1;
+    return [i, j, k];
+  };
+  let matched = 0;
+  const queue: [number, number, number, number][] = [[0, a.length, 0, b.length]];
+  for (let q = queue.pop(); q !== undefined; q = queue.pop()) {
+    const [alo, ahi, blo, bhi] = q;
+    const [i, j, k] = longest(alo, ahi, blo, bhi);
+    matched += k;
+    queue.push(...(k > 0 && alo < i && blo < j ? [[alo, i, blo, j] as [number, number, number, number]] : []));
+    queue.push(...(k > 0 && i + k < ahi && j + k < bhi ? [[i + k, ahi, j + k, bhi] as [number, number, number, number]] : []));
+  }
+  return a.length + b.length === 0 ? 1 : (2 * matched) / (a.length + b.length);
+}
+export function rule8Hunk(minus: readonly string[], plus: readonly string[]): string[] {
+  return plus.flatMap((line) => {
+    const best = minus.reduce((top: { r: number; l: string } | null, m) => (ratio(m, line) > (top?.r ?? PAIR_RATIO) ? { r: ratio(m, line), l: m } : top), null);
+    if (best !== null) return stmts(line) > stmts(best.l) ? [`GAINED: ${line.trim().slice(0, 150)}`] : [];
+    const why = rule8(line);
+    return why.length > 0 ? [`NEW: ${why.join(", ")}: ${line.trim().slice(0, 150)}`] : [];
+  });
+}
+const BARE = new Set([ts.SyntaxKind.NumericLiteral, ts.SyntaxKind.BigIntLiteral, ts.SyntaxKind.StringLiteral, ts.SyntaxKind.NoSubstitutionTemplateLiteral, ts.SyntaxKind.TemplateExpression, ts.SyntaxKind.ArrayLiteralExpression, ts.SyntaxKind.ObjectLiteralExpression]);
+function bare(node: ts.Expression): boolean {
+  const e = ts.isParenthesizedExpression(node) ? node.expression : node;
+  return BARE.has(e.kind) || (ts.isPrefixUnaryExpression(e) && ts.isNumericLiteral(e.operand));
+}
+/** 1-based lines whose `??` has a bare literal on its right. */
+export function law12(source: string): number[] {
+  const file = ts.createSourceFile("x.ts", source, ts.ScriptTarget.Latest, true);
+  const hits: number[] = [];
+  const visit = (node: ts.Node): void => {
+    const hit = ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken && bare(node.right);
+    hits.push(...(hit ? [file.getLineAndCharacterOfPosition(node.getChildAt(2, file).getStart(file)).line + 1] : []));
+    ts.forEachChild(node, visit);
+  };
+  visit(file);
+  return hits;
+}
+type Hunk = { file: string; minus: string[]; plus: string[]; added: number[] };
+const fresh = (file: string): Hunk => ({ file, minus: [], plus: [], added: [] });
+export function hunks(diff: string): Hunk[] {
+  const out: Hunk[] = [];
+  let file = "";
+  let line = 0;
+  for (const l of diff.split("\n")) {
+    const at = /^@@ -\d+(?:,\d+)? \+(\d+)/.exec(l);
+    file = l.startsWith("+++ ") ? l.slice(6) : file;
+    line = at === null ? line : Number(at[1]);
+    out.push(...(at === null ? [] : [fresh(file)]));
+    const h = out.at(-1);
+    if (h === undefined || at !== null || l.startsWith("+++ ") || l.startsWith("--- ")) continue;
+    h.minus.push(...(l.startsWith("-") ? [l.slice(1)] : []));
+    h.plus.push(...(l.startsWith("+") ? [l.slice(1)] : []));
+    h.added.push(...(l.startsWith("+") ? [line] : []));
+    line += l.startsWith("+") ? 1 : 0;
+  }
+  return out;
+}
+const git = (...args: string[]): string => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
+function baseOf(): string | null {
+  for (const ref of ["origin/main", "main"]) {
+    try {
+      return git("merge-base", ref, "HEAD").trim();
+    } catch {
+      continue;
+    }
+  }
+  return null;
+}
+export function check(base: string, head: string | undefined): string[] {
+  const range = head === undefined ? [base] : [base, head];
+  const untracked = head === undefined ? git("ls-files", "--others", "--exclude-standard", "--", "*.ts").split("\n").filter((f) => f !== "") : [];
+  const whole = untracked.map((f): Hunk => ({ ...fresh(f), plus: readFileSync(f, "utf8").split("\n"), added: readFileSync(f, "utf8").split("\n").map((_, i) => i + 1) }));
+  const all = [...hunks(git("diff", "-U0", "--no-color", "--no-ext-diff", ...range, "--", "*.ts")), ...whole];
+  const r8 = all.filter((h) => RULE8_DIRS.test(h.file)).flatMap((h) => rule8Hunk(h.minus, h.plus).map((m) => `rule-8 ${h.file}: ${m}`));
+  const files = [...new Set(all.filter((h) => LAW12_DIRS.test(h.file) && h.plus.length > 0).map((h) => h.file))];
+  const l12 = files.flatMap((f) => {
+    const added = new Set(all.filter((h) => h.file === f).flatMap((h) => h.added));
+    const text = head === undefined ? readFileSync(f, "utf8") : git("show", `${head}:${f}`);
+    return law12(text).filter((n) => added.has(n)).map((n) => `law-12 ${f}:${n}: bare literal right of ?? (name it: a const, with its reason in Decisions)`);
+  });
+  return [...r8, ...l12];
+}
+if (process.argv[1] === fileURLToPath(import.meta.url)) {
+  const base = process.argv[2] ?? baseOf();
+  const tip = git("rev-parse", "HEAD").trim();
+  const note = base === null ? "no origin/main or main to diff against; nothing checked" : base === tip && process.argv[3] === undefined ? `HEAD ${base.slice(0, 8)} is the base itself (main): only uncommitted lines are checked` : git("rev-parse", base).trim().startsWith(base) ? `base ${base.slice(0, 8)}` : `base ${base} ${git("rev-parse", "--short=8", base).trim()}`;
+  const found = base === null ? [] : check(base, process.argv[3]);
+  for (const f of found) console.log(f);
+  console.log(`check:diff findings: ${found.length} (${note})`);
+  process.exitCode = found.length === 0 ? 0 : 1;
+}
diff --git a/scripts/check-floor.ts b/scripts/check-floor.ts
new file mode 100644
index 0000000..104d49c
--- /dev/null
+++ b/scripts/check-floor.ts
@@ -0,0 +1,36 @@
+/** Test-floor gate (BUILD_GUIDE §6): one test run, spec on stdout and TAP in a temp file; pass must be at least tests/FLOOR (a plain integer that only goes up), and fail, cancelled, skipped and todo must be 0. Also fails on a test marked only, skip or todo anywhere in tests/. Usage: node scripts/check-floor.ts */
+import { spawnSync } from "node:child_process";
+import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
+import { fileURLToPath } from "node:url";
+export const FLOOR_FILE = "tests/FLOOR";
+export const MUST_BE_ZERO = ["fail", "cancelled", "skipped", "todo"] as const;
+const MARK = /\b(?:test|it|describe|suite|t)\.(?:only|skip|todo)\s*\(|\b(?:only|skip|todo)\s*:\s*(?:true|["'`])/;
+export function readFloor(text: string): number {
+  if (!/^[1-9]\d*\n$/.test(text)) {
+    throw new Error(`check:floor: ${FLOOR_FILE} must be one positive integer and a newline`);
+  }
+  return Number(text);
+}
+/** A missing count reads as NaN, so it fails every comparison below. */
+export const count = (tap: string, key: string): number => Number(new RegExp(`^# ${key} (\\d+)$`, "m").exec(tap)?.[1] ?? Number.NaN);
+export function verdict(tap: string, floor: number): string[] {
+  const pass = count(tap, "pass");
+  const low = pass >= floor ? [] : [`pass ${pass} is under the floor ${floor}`];
+  return [...low, ...MUST_BE_ZERO.filter((key) => count(tap, key) !== 0).map((key) => `${key} ${count(tap, key)} is not 0`)];
+}
+export const marks = (text: string): number[] => text.split("\n").flatMap((line, i) => (MARK.test(line) ? [i + 1] : []));
+export const markedFiles = (root: string): string[] => readdirSync(root, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".ts")).flatMap((f) => marks(readFileSync(join(root, f), "utf8")).map((n) => `${root}/${f}:${n}`));
+if (process.argv[1] === fileURLToPath(import.meta.url)) {
+  const dir = mkdtempSync(join(tmpdir(), "floor-"));
+  const tapFile = join(dir, "tap.txt");
+  const run = spawnSync(process.execPath, ["--test", "--test-reporter=spec", "--test-reporter-destination=stdout", "--test-reporter=tap", `--test-reporter-destination=${tapFile}`, "tests/**/*.test.ts"], { stdio: "inherit" });
+  const tap = readFileSync(tapFile, "utf8");
+  rmSync(dir, { recursive: true, force: true });
+  const floor = readFloor(readFileSync(FLOOR_FILE, "utf8"));
+  const problems = [...verdict(tap, floor), ...markedFiles("tests").map((at) => `${at} marks a test only, skip or todo`)];
+  for (const p of problems) console.error(`check:floor FAIL ${p}`);
+  console.log(problems.length === 0 ? `check:floor OK (pass ${count(tap, "pass")}, floor ${floor})` : `check:floor: ${problems.length} problem(s)`);
+  process.exitCode = problems.length === 0 && run.status === 0 ? 0 : 1;
+}
diff --git a/scripts/check-law.sh b/scripts/check-law.sh
index cf182df..31fad1c 100644
--- a/scripts/check-law.sh
+++ b/scripts/check-law.sh
@@ -6,6 +6,10 @@ command -v rg >/dev/null 2>&1 || { echo "check:law: ripgrep (rg) is required" >&
 fail=0
+scan() { # name, dir, rg args... (rg exit: 0 = hits, 1 = clean, anything else = an rg error, never read as clean)
+  name="$1"; dir="$2"; shift 2
+  out=$(rg -n "$@" "$dir")
+  case $? in 0) echo "check:law FAIL [$name]:"; echo "$out"; fail=1;; 1) ;; *) echo "check:law: rg error in [$name] on $dir" >&2; exit 2;; esac
+}
 gate() { # name, rg args...
   name="$1"; shift
-  out=$(rg -n -g '*.ts' -g '*.tsx' "$@" "$ROOT" 2>/dev/null)
-  if [ -n "$out" ]; then echo "check:law FAIL [$name]:"; echo "$out"; fail=1; fi
+  scan "$name" "$ROOT" -g '*.ts' -g '*.tsx' "$@"
 }
@@ -29,6 +33,4 @@ gate no-card-types -g '!**/types/core-types.ts' -e '\b\w*(Card|Deck)(s|[A-Z]\w*)
 if [ -d "$ROOT/core" ]; then
-  out=$(rg -n -i -g '*.ts' -e '\b(hp|maxhp|mana|cost|deck|damage|cards?|phase\w*)\b' "$ROOT/core")
-  if [ -n "$out" ]; then echo "check:law FAIL [core-no-rules-no-phase]:"; echo "$out"; fail=1; fi
-  out=$(rg -n -g '*.ts' -e 'from\s+["\x27][^"\x27]*/(state|rules|project|runtime|btf-adapters)/' "$ROOT/core")
-  if [ -n "$out" ]; then echo "check:law FAIL [core-imports-nothing-above]:"; echo "$out"; fail=1; fi
+  scan core-no-rules-no-phase "$ROOT/core" -i -g '*.ts' -e '\b(hp|maxhp|mana|cost|deck|damage|cards?|phase\w*)\b'
+  scan core-imports-nothing-above "$ROOT/core" -g '*.ts' -e 'from\s+["\x27][^"\x27]*/(state|rules|project|runtime|btf-adapters)/'
 fi
@@ -36,4 +38,3 @@ fi
 if [ -d "$ROOT/paint" ]; then
-  out=$(rg -n -g '*.ts' -e '[\w)\]]\s*\*\*' -e '\bMath\.(pow|sin|cos|tan|asin|acos|atan|atan2|sinh|cosh|tanh|asinh|acosh|atanh|exp|expm1|log|log2|log10|log1p|hypot)\b' -e '\b(Date|Intl|performance)\b' -e '\b(hp|maxhp|mana|cost|damage)\b' "$ROOT/paint")
-  if [ -n "$out" ]; then echo "check:law FAIL [paint-integer-only]:"; echo "$out"; fail=1; fi
+  scan paint-integer-only "$ROOT/paint" -g '*.ts' -e '[\w)\]]\s*\*\*' -e '\bMath\.(pow|sin|cos|tan|asin|acos|atan|atan2|sinh|cosh|tanh|asinh|acosh|atanh|exp|expm1|log|log2|log10|log1p|hypot)\b' -e '\b(Date|Intl|performance)\b' -e '\b(hp|maxhp|mana|cost|damage)\b'
 fi
diff --git a/tests/FLOOR b/tests/FLOOR
new file mode 100644
index 0000000..2d14433
--- /dev/null
+++ b/tests/FLOOR
@@ -0,0 +1 @@
+1326
diff --git a/tools/apk/build.ts b/tools/apk/build.ts
index bd97e99..7b948f1 100644
--- a/tools/apk/build.ts
+++ b/tools/apk/build.ts
@@ -8,2 +8,3 @@ import { gameZip } from "../export/game.ts";
 import { unzipStore } from "../export/zip.ts";
+import { debugLines, DEV_ONLY } from "../export/debug-globals.ts";
 import { build, refuse, ROOT } from "../play-stage/build.ts";
@@ -12,3 +13,4 @@ export const APP_ID = "com.tileengine.play", APP_NAME = "TileEngine", MIN_SDK =
 export const CAP = { core: "6.2.0", app: "6.0.3", android: "6.2.0", cli: "6.2.0" } as const;
-export const DEBUG_GLOBALS = ["__play", "__driver", "__cam", "__hud", "__fx", "__link", "DEV", "// dev-only"] as const;
+/** What a release www may never hold besides a debug global (debug-globals.ts): the DEV flag or a dev-only tag left behind. */
+export const DEV_MARKS = ["DEV", DEV_ONLY] as const;
 const FORBIDDEN = ["editor", "effect-designer", "painter-proto", "ui-shell"];
@@ -60,3 +62,3 @@ export function writeMeta(file: string, commit: string, wwwSha256: string): void
 }
-export const debugGlobals = (dir: string): string[] => listFiles(dir).filter((name) => { const text = readFileSync(join(dir, name), "utf8"); return DEBUG_GLOBALS.some((g) => text.includes(g)); });
+export const debugGlobals = (dir: string): string[] => listFiles(dir).filter((name) => { const text = readFileSync(join(dir, name), "utf8"); return DEV_MARKS.some((g) => text.includes(g)) || debugLines(text).length > 0; });
 export function buildWeb(out: string, commit: string, root: string = ROOT, dev = false): string { return build(out, commit, root, dev); }
diff --git a/tools/export/debug-globals.ts b/tools/export/debug-globals.ts
new file mode 100644
index 0000000..b60732c
--- /dev/null
+++ b/tools/export/debug-globals.ts
@@ -0,0 +1,15 @@
+/** Export audit (BUILD_GUIDE §7): a debug global is any `__name` on window, globalThis or self, or any Object.assign/defineProperty onto one of them. `__proto__` is not one. A line ending in the dev-only tag is the dev build's and release() cuts it. */
+export const DEV_ONLY = "// dev-only";
+const NAMED = /\b(?:window|globalThis|self)\s*(?:\??\.\s*|(?:\?\.)?\[\s*["'`])__(?!proto__)[A-Za-z]/;
+const ONTO = /\bObject\.(?:assign|defineProperty|defineProperties)\(\s*(?:window|globalThis|self)\b/;
+/** Release lines a named release page may keep, by repo path: the one exact statement (whitespace-normalised) and its reason (Law 12: named, never silent). Any other debug-global line in that file still throws. */
+export const RELEASE_HOOKS: Readonly<Record<string, { readonly statement: string; readonly reason: string }>> = {
+  "tools/f3c-trial/page.ts": { statement: 'Object.assign(window, { trial: () => ({ cam, done, table: done ? read.textContent : "" }), crop4 });', reason: "the trial smoke reads window.trial and window.crop4 on the published phone page (no __ name)" },
+};
+const oneSpace = (text: string): string => text.trim().replace(/\s+/g, " ");
+export function releaseHook(rel: string, line: string): boolean {
+  const hook = RELEASE_HOOKS[rel];
+  return hook !== undefined && oneSpace(line) === oneSpace(hook.statement);
+}
+export const debugGlobal = (line: string): boolean => !line.trimEnd().endsWith(DEV_ONLY) && (NAMED.test(line) || ONTO.test(line));
+export const debugLines = (text: string): number[] => text.split("\n").flatMap((line, i) => (debugGlobal(line) ? [i + 1] : []));
diff --git a/tools/play-stage/build.ts b/tools/play-stage/build.ts
index 767668f..d0b5ca4 100644
--- a/tools/play-stage/build.ts
+++ b/tools/play-stage/build.ts
@@ -7,2 +7,3 @@ import { posix } from "node:path";
 import { fileURLToPath } from "node:url";
+import { debugGlobal, DEV_ONLY, releaseHook } from "../export/debug-globals.ts";
 export const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
@@ -20,5 +21,8 @@ export function toJs(rel: string, src: string, dep: (rel: string) => void): stri
 export const refuse = (head: string, asked: string | undefined, dirty: string): string | null => dirty !== "" ? "build: the checkout has uncommitted changes; build.json must name a real commit" : asked !== undefined && asked !== head ? `build: ${asked} is not the checked-out commit ${head}; check it out first` : null;
-export const DEV_ONLY = "// dev-only";
+export { DEV_ONLY };
 export function release(src: string, rel = ""): string {
-  return src.split("\n").filter((line) => {
+  return src.split("\n").filter((line, i) => {
+    if (debugGlobal(line) && !releaseHook(rel, line)) {
+      throw new Error(`release: ${rel}:${i + 1} untagged debug global (tag the line ${DEV_ONLY} or name that exact line in RELEASE_HOOKS)`);
+    }
     const cut = line.trimEnd(), code = cut.endsWith(DEV_ONLY) ? cut.slice(0, -DEV_ONLY.length).trimEnd() : null;
```

### The shipped tests
- `tests/gates.test.ts` (edited, 105 lines, sha256 `2d33137c08232669fed49f774803db98ade349c54db3ea4e977cb005c63e9855`)
- `tests/check-diff.test.ts` (new, 36 lines, sha256 `7fdf7c168547dfa03debff62ea43cb45ec5dcfd98cfd6e969b3ce39985a6935a`)
- `tests/check-floor.test.ts` (new, 26 lines, sha256 `4b351ea60f18df23066e487e6404f11a9d41fc8a409b0e338201eb4d26cbce06`)
- `tests/tools/debug-globals.test.ts` (new, 23 lines, sha256 `b65409ce5a4c6d427411325199e93204d5579201a14db16cc3d6c182eb5ffd0b`)
- `tests/tools/play-stage-p19.test.ts` (edited, 59 lines, sha256 `e489392780220b2e904935272b04b27bd4b01c103c1212d9d1bf511b61d63d2a`)

## Smoke lines
No new smoke (no page changes). All 25 smokes solo, each at 390 and 360, with these ok counts (unchanged): s0-play-input 14; s10b-effect-data 8; s10c-effect-editor 8; s10d-builtin-effects 8; s11a-export-mvp 6; s11a2-ready-sheet 6; s11b-debug-apk 6; s11c1-budgets 6; s3-test 18; s4a-stage-paint 16; s4b-stage-place 16; s4c-stages-maps 18; s5a-units 16; s5b-abilities 16; s5c-add-ability 16; s6a-win-rules 18; s6b-levels 16; s6c-checkpoint 18; s6d-baseline 14; s7-stage-links 20; s8-autosave-links 16; s8c-baseline-walk 8; s9-art-backgrounds 12; s9b-art-upload 14; s9c-link-markers 6.

## Tests that prove it is done
The five shipped test files (12 new tests: gates 3, check-diff 4, check-floor 3, debug-globals 2) plus every existing test; green at **1314 + 12 = 1326**, and `tests/FLOOR` is 1326.

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-g1-gates/plants-g1.py` from the repo root on your clean tree: 38 single text edits (L check-law and deps, H debug globals, F floor, D check-diff), each must fail the shipped tests; it prints `38/38 caught`. The earlier sets still catch everything: F3c-T 18, F3b 32, F4a 26, F3a 24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13.
Gate demos (run them once and paste the result lines in § Gate demos): `sh scripts/check-law.sh <missing folder>` exits 2; a temp `src/zz-probe.ts` importing `../tools/serve.ts` makes `npm run deps` exit 1 naming `no-tools-in-src`; `release("a();\nwindow.__x = 1;", "tools/play-stage/page.ts")` throws naming `:2`; in the hooked file, `release("window.__x = 1;\n", "tools/f3c-trial/page.ts")` and `release("Object.assign(window, { foo });\n", "tools/f3c-trial/page.ts")` throw naming `:1`, and `release()` on the real f3c-trial page returns it unchanged (then `node tools/f3c-trial/build.ts <empty folder>` exits 0); `node scripts/check-diff.ts 9bd9b5a^ 9bd9b5a` prints 13 `rule-8` lines and `node scripts/check-diff.ts e35dbab^ e35dbab` the four `law-12` lines above; `node scripts/check-diff.ts origin/main` ends `(base origin/main <sha8>)`; an uncommitted `export const zz = 1; export const yy = 2;` makes `npm run check:diff` exit 1; the floor raised by two plus a temp test marked only (it adds one pass) makes `npm run check:floor` exit 1 with both problems named. Restore the tree after each.

## Plant anchors (quoted exactly; ⏎ is a newline)
- `scripts/check-law.sh`: L1 ``*) echo "check:law: rg error in [$name] on $dir" >&2; exit 2;;`` · L2 ``echo "check:law FAIL [$name]:"`` · L3 ``-e '\b(requestAnimationFrame|cancelAnimationFrame)\b'`` · L4 ``'\b(fetch|WebSocket|`` · L5 ``'\b(localStorage|sessionStorage|indexedDB)\b'`` · L6 ``gate no-eslint-disable -e 'eslint-disable'`` · L7 ``-e 'towerchess'`` · L8 ``\bMath\.(pow|sin|cos|``
- `.dependency-cruiser.cjs`: L9 ``to: { path: "^tools" }``
- `tools/export/debug-globals.ts`: H1 ``__(?!proto__)[A-Za-z]`` · H2 ``Object\.(?:assign|defineProperty|defineProperties)`` · H3 `` !line.trimEnd().endsWith(DEV_ONLY) &&  `` · H4 ``(?:\??\.\s*|(?:\?\.)?\[\s*["'`])__`` · H5 ``"tools/f3c-trial/page.ts":`` · H9 ``   return hook !== undefined && oneSpace(line) === oneSpace(hook.statement); `` · H10 ``text.trim().replace(/\s+/g, " ")``
- `tools/play-stage/build.ts`: H6 ``if (debugGlobal(line) && !releaseHook(rel, line)) {`` · H7 ``${rel}:${i + 1} untagged``
- `tools/apk/build.ts`: H8 ``  || debugLines(text).length > 0 ``
- `scripts/check-floor.ts`: F1 ``MUST_BE_ZERO = ["fail", "cancelled", "skipped", "todo"]`` · F2 ``pass >= floor ?`` · F3 ``if (!/^[1-9]\d*\n$/.test(text)) {`` · F4 ``\b(?:test|it|describe|suite|t)\.`` · F5 ``\s*:\s*(?:true|["'`])/;``
- `tests/FLOOR`: F6 ``⏎``
- `scripts/check-diff.ts`: D1 ``HEADER.test(rest) ? ["chained header"]`` · D2 ``!/^(?:return\b|continue;)/.test(rest)`` · D3 ``;(?!\s*(?:$|\}|readonly`` · D4 ``const arrow = /=> \{\s*\S/.test(s) && !s.endsWith("=> {") ?`` · D5 ``(top?.r ?? PAIR_RATIO)`` · D6 ``b.length >= 200 ?`` · D7 `` ts.SyntaxKind.ArrayLiteralExpression,  `` · D8 ``ts.isParenthesizedExpression(node) ? node.expression : node`` · D9 ``  || (ts.isPrefixUnaryExpression(e) && ts.isNumericLiteral(e.operand)) `` · D10 ``line += l.startsWith("+") ? 1 : 0;`` · D11 ``\/(?!fixtures\/)/;`` · D12 ``LAW12_DIRS = /^(?:src|tools|scripts)\//;`` · D13 ``node.getChildAt(2, file).getStart(file)``

## Decisions note: what to name (Law 12)
The HANDBACK Decisions note names **every** default value the build keeps, including the ones copied from this guide unchanged. One line each: value · where (file:line) · source (guide ruling or builder). At least these, all kept from this guide:
- check-law: rg status 0 = fail 1, 1 = clean, other = exit 2 at once; the stderr text `check:law: rg error in [name] on <dir>`; the eleven fixture lines in `LAW_CASES`.
- deps: rule `no-tools-in-src`, severity `error`, `^src` → `^tools`; no tools-layer allowlist.
- Debug globals: the `NAMED` and `ONTO` patterns (window, globalThis, self; `.`, `?.`, quoted `[`; any reference; `__proto__` excluded; assign, defineProperty, defineProperties); `DEV_ONLY` `"// dev-only"` (moved, re-exported); `RELEASE_HOOKS` with its one entry (`statement` = the exact f3c-trial line, and its reason); `releaseHook` (same file and whitespace-normalised equality); `DEV_MARKS` `["DEV", DEV_ONLY]` (substring match, as the old list); the release error text.
- Floor: `FLOOR_FILE` `tests/FLOOR`, value 1326; `MUST_BE_ZERO` fail, cancelled, skipped, todo; the `MARK` pattern; a missing count is NaN (`?? Number.NaN`); spec to stdout plus TAP to a temp file, one run; `npm test` kept, green runs `check:floor` instead.
- check:diff: base merge-base `origin/main`, then `main`, else nothing checked; HEAD = base checks uncommitted lines only; untracked `.ts` counted with no head; `RULE8_DIRS` (src, tools, scripts, tests but not tests/fixtures); `LAW12_DIRS` (src, tools, scripts); `PAIR_RATIO` 0.6; difflib autojunk (200, len/100 + 1); ties pair with the first removed line; finding text cut at 150; the bare kinds (number, negative number, bigint, string, template, array, object; booleans and `??=` not checked; element-access left flagged); the reported line is the right side's; `NO_INDEX` `[]` and `NO_RUN` 0.
- The three edited BUILD_GUIDE passages and the green order (check:floor, typecheck, lint, deps, check:state, check:law, check:diff).

## Acceptance
- `npm ci && npm run green` exits 0 at **1326** or more, 0 failing, `check:floor OK (pass 1326, floor 1326)` and `check:diff findings: 0`; all five shipped tests are byte-identical to the kit's.
- Every counted file's blob equals the Files table; nothing outside it changed (besides `handback/`).
- `tsc -p tools/tsconfig.json`: only `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L194 twice (TS7053), as on the base; `tsc -p tsconfig.json`: none; eslint `--max-warnings 0`: clean; `check:law` OK.
- `plants-g1.py`: 38/38; F3c-T 18/18, F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12 and F0c 13/13 still caught; tree clean after each.
- The gate demos above, with the results quoted.
- All 25 smokes solo at 390 and 360 with the counts above.
- Rule 8 scan: `python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py <your base>` prints `rule-8 findings: 0` (and `check:diff` agrees).
- Size: every file at or under its cap; total at or under 399 (size rule: 400–500 needs a written reason, over 500 is rejected; over a cap or the limit, stop and report, never wrap, split or join lines to fit).
- Hand-back paths: `python3 handoff/steps/tests/step-g1-gates/handback-paths.py handback/step-g1-gates` prints `handback paths: 0 hits`.
- `src/**`, `data/**`, `fixtures/**`, `docs/**`, `tools/maker/**`, `tools/f3c-trial/**`, `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `package-lock.json` and every kit folder unchanged.

## Must NOT
No edits outside the Files list. Nothing in `src/**`, and no game rule anywhere. Not `tools/maker/**`, `tools/f3c-trial/**`, `tools/art-bake/**`, `data/**`, `fixtures/**`, `docs/**`, `scripts/check-state.sh`, any kit folder, any other existing test or smoke, or `package-lock.json`. No dependency (the TypeScript compiler API is the existing devDependency). No Python in green. No retrofit of legacy lines; no new lint rule; no `at()` helper; no tools-layer allowlist. Never lower `tests/FLOOR`. Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Not in this step (carries)
- **G2** (doc drift: path#symbol cites, missing targets, §8 kit layout, the 400-line wording, a cite test, `scripts/step-size.sh`), a separate kit; G1 and G2 merge in either order.
- **G3** (shared `isObj`/`esc`/`clamp`/`sha256`/toast helpers and their lint rule), designed after G1 merges.
- A tools-layer dependency allowlist; ESLint `noInlineConfig` beyond `src/`; tools tsc in green.
- `docs/rebuild/baseline.md` L710 still names `DEBUG_GLOBALS` (a record; G2 or a docs push may note it).

## Open points for QA (EA)
This step touches check-law, depcruise, `release()` and `tools/apk/build.ts`, as QA asked to review. Points to look at: `debugGlobal` matches any `__name` reference on a global, not only an assignment (stricter than the scan's wording); `RELEASE_HOOKS` names one exact statement in one file (f3c-trial) whose hook is a plain `trial`, not a `__` global; the match is line-based after whitespace normalisation, so a copy of that exact statement on another line of that file would also pass; law 12's check flags an element-access left (`arr[i] ?? 0`), because all four ART1b1 r1 hits are that shape and QA made three of them must-fixes; `check:diff` on main (HEAD = base) checks only uncommitted lines; green now runs the suite through `check:floor` (one run, two reporters). F3c-T2 is already on main (`d71290de`), so its `??` defaults are below the merge-base and `check:diff` does not see them (0 findings on the trial).

## Changes in r2 (QA kit review of r1, must-fix M1)
- **M1.** r1's `RELEASE_HOOKS` named a file, so it exempted every line of `tools/f3c-trial/page.ts`. Now the entry is keyed to that file's one exact statement (whitespace-normalised); any other debug global in the hooked file throws with its line. Two new plants (H9 the hook exempts the whole file; H10 whitespace not normalised), and the shipped debug-globals test gains the QA repro, a second `Object.assign(window, { foo })`, and a check that the real f3c-trial page passes `release()`.
- **QA note.** `check:diff`'s findings line names a ref base in full plus its short sha (`base origin/main <sha8>`); a sha base is printed once.
- **Base.** `76738471` → `d71290de` (F3c-T2 merged); `tests/FLOOR` 1323 → 1326 (1314 + 12); the "F3c-T2 first" rebase text is replaced by the merged-base note.

## EA trial record
EA trialled this guide locally with `git am` on `d71290de` (not on GitHub): trial commit `c7bfda2726c5a736351060395e933842ef483ced`, tree `373be396c5dd91789a2d23a1f740421f87f790c5`; 399 counted lines of 399 (within the 150–400 normal band). Green 1326/1326 (`check:floor OK`, `check:diff findings: 0`); plants G1 38/38, F3c-T 18/18, F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; 25 smokes PASS at 390 and 360; tsc as Acceptance; Rule 8 scan 0. The `check:diff` Rule 8 port gave the same count as the F3a python scan on each of the last 261 non-merge commits touching `.ts` (src, tools, scripts and tests outside fixtures). Gate demos: check-law on a missing root prints the rg error line and exits 2; deps names `no-tools-in-src` for a src file importing tools/ (exit 1); `release()` throws `…page.ts:2 untagged debug global…`; in the hooked file `tools/f3c-trial/page.ts`, `window.__x = 1` and a second `Object.assign(window, { foo })` each throw naming `:1`, the real f3c-trial page passes `release()`, and the f3c-trial build exits 0; `check:diff` finds 13 Rule 8 lines on ART1a r1 (9bd9b5a) and law-12 hits at palette.ts:42 and sprite.ts:73, :86, :90 on ART1b1 r1 (e35dbab), 0 on this trial, names a ref base in full (`base origin/main d71290de`), and exits 1 on an uncommitted two-statement line; `check:floor` with the floor two over and a temp `test.only` exits 1 naming the floor and the marked test. Base `d71290de` already holds F3c-T2. The F3c trial smokes: step-f3c-t ok=7 fail=8 exit=1 SMOKE FAIL; step-f3c-t2 ok=18 fail=0 exit=0 SMOKE PASS.

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines, the `check:floor` and `check:diff` lines and the exit codes of typecheck, lint, deps, check:state and check:law, plus the message of every failing test if any), Plants (each set's count line), Gate demos (each demo's result line), Smoke (the 25 smokes with their ok counts at 390 and 360), tsc (the three error lines), Rule 8 scan, Size (numstat against the caps), Blobs (each counted file's blob against the Files table), Decisions (Law 12, every default as listed above), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec, via Chief Of Staff):** the hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-g1-gates/` name no box, temp or absolute local path at all (nothing that starts at the filesystem root, a home folder, a drive letter or a `file:` link), and that includes the Helpers & self-review pointers. Use repo-relative paths, or describe the helper in words ("a local Playwright script"). Gate before you commit the hand-back: `python3 handoff/steps/tests/step-g1-gates/handback-paths.py handback/step-g1-gates` prints `handback paths: 0 hits`.
