import assert from "node:assert/strict";
import { test } from "node:test";
import { hunks, LAW12_DIRS, law12, PAIR_RATIO, ratio, RULE8_DIRS, rule8, rule8Hunk, stmts } from "../scripts/check-diff.ts";

test("check:diff rule 8: one statement per line, as the F3a python scan reads it", () => {
  assert.deepEqual(rule8("for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {"), ["chained header"]);
  assert.deepEqual(rule8("  if (a === undefined) throw new Error(\"no\");"), ["braceless if that is not continue/return"]);
  assert.deepEqual(rule8("if (a) { go(); }"), ["braced body on the header's line"]);
  assert.deepEqual(rule8("const a = 1; const b = 2;"), ["more than one statement"]);
  assert.deepEqual(rule8("const f = (x: number): number => { return x; };"), ["braced arrow body on one line"]);
  for (const ok of ["for (let i = 0; i < n; i++) total += i;", "if (a) return b;", "if (a) continue;", "while (k < 3) k += 1;", 'const s = "a; b; c";', "const r = /;x;/g;", "// one; two;", "type T = { a: string; b: number };", 'import { a } from "./a.ts";', "if (a) {", "const f = (): void => {"]) assert.deepEqual(rule8(ok), [], ok);
  assert.equal(stmts("const a = 1; const b = 2; c();"), 2);
});

test("check:diff rule 8: an edited line pairs with the base line it replaces (difflib ratio over 0.6) and may not gain a statement", () => {
  assert.equal(PAIR_RATIO, 0.6);
  assert.equal(ratio("abcde", "abxde"), 0.8);
  assert.equal(ratio("const x = 1;", "const y = 2; z();"), 0.6896551724137931);
  assert.equal(ratio("a".repeat(250) + "b", "a".repeat(240) + "c".repeat(20)), 0.9393346379647749);
  assert.equal(ratio("x".repeat(3) + "y".repeat(300), "y".repeat(300) + "x".repeat(3)), 0.009900990099009901);
  assert.deepEqual(rule8Hunk(["  let a = 1; let b = 2;"], ["  let a = 1; let b = 3;"]), []);
  assert.deepEqual(rule8Hunk(["  const a = load(x);"], ["  const a = load(x); keep(a);"]), ["GAINED: const a = load(x); keep(a);"]);
  assert.deepEqual(rule8Hunk([], ["go(); stop();"]), ["NEW: more than one statement: go(); stop();"]);
});

test("check:diff law 12: a bare literal right of ?? is flagged by line; null, undefined and named values are not", () => {
  const src = ["const a = x ?? 0;", 'const b = x ?? "";', "const c = x ?? [];", "const d = x ?? {};", "const e = x ?? `t${y}`;", "const f = x ?? -1;", "const g = (arr[i] ?? 0) + 1;", "const h = x ?? null;", "const i = x ?? undefined;", "const j = x ?? DEFAULT_J;", "const k = x ?? make();", "const l = x ??", "  (2);"].join("\n");
  assert.deepEqual(law12(src), [1, 2, 3, 4, 5, 6, 7, 13]);
});

test("check:diff: added-line numbers come from the -U0 hunks, and the folders each rule covers", () => {
  const diff = ["diff --git a/src/a.ts b/src/a.ts", "--- a/src/a.ts", "+++ b/src/a.ts", "@@ -3,0 +4,2 @@ ctx", "+one();", "+two();", "@@ -9 +11 @@", "-old();", "+new();"].join("\n");
  assert.deepEqual(hunks(diff), [{ file: "src/a.ts", minus: [], plus: ["one();", "two();"], added: [4, 5] }, { file: "src/a.ts", minus: ["old();"], plus: ["new();"], added: [11] }]);
  assert.deepEqual(["src/a.ts", "tools/b.ts", "scripts/c.ts", "tests/d.test.ts", "tests/fixtures/e.ts", "docs/f.ts"].map((f) => RULE8_DIRS.test(f)), [true, true, true, true, false, false]);
  assert.deepEqual(["src/a.ts", "tools/b.ts", "scripts/c.ts", "tests/d.test.ts"].map((f) => LAW12_DIRS.test(f)), [true, true, true, false]);
});
