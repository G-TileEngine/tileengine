import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { citeProblems, DOCS, hasSymbol, NOT_YET } from "../scripts/doc-cites.ts";

test("doc cites: every repo path in BUILD_GUIDE.md, the host guide and the QA checklist exists, each path#symbol is in its file, and no cite is a line number", () => {
  assert.deepEqual(DOCS, ["BUILD_GUIDE.md", "docs/host-guide.md", "docs/qa/handback-checklist.md"]);
  assert.deepEqual(DOCS.flatMap((doc) => citeProblems(doc, readFileSync(doc, "utf8"), ".")), []);
});

test("doc cites: a missing path, a missing symbol, a file:line cite and an L-number are each named; shapes, outside names and NOT_YET pass", () => {
  const root = mkdtempSync(join(tmpdir(), "cites-"));
  try {
    mkdirSync(join(root, "src"));
    writeFileSync(join(root, "src/a.ts"), "export const alpha = 1;\n");
    const text = ["`src/a.ts#alpha` `src/a.ts` `src/<layer>/` `src/**` `world-scene.ts:12` `chess/x.ts` `src/net/`", "`src/b.ts` `src/a.ts#beta` `src/a.ts:3` `src/` (`needsDraw` L3–10)"].join("\n");
    assert.deepEqual(citeProblems("d.md", text, root), ["d.md:2: a line-number cite (L…); cite path#symbol", "d.md: `src/a.ts:3` cites a line number; cite path#symbol", "d.md: `src/b.ts` is not in the repo", "d.md: `src/a.ts#beta` names a symbol that is not in that file"]);
    assert.deepEqual([hasSymbol("after(ms)", "after"), hasSymbol("afterAll()", "after"), hasSymbol("x-after", "after"), hasSymbol("a.b(", "a.b")], [true, false, false, true]);
    assert.deepEqual(Object.keys(NOT_YET), ["src/net/", "src/platform/", "src/core/path", "tests/runtime/host/x.test.ts", "handoff/steps/tests/step-33-x/tests/runtime/host/x.test.ts"]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
