/** Doc cites (BUILD_GUIDE §8): in the living docs, every backticked repo path exists, every `path#symbol` names text that is in that file, and no cite is a line number (lines drift; cite path#symbol). */
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
export const DOCS = ["BUILD_GUIDE.md", "docs/host-guide.md", "docs/qa/handback-checklist.md"] as const;
const REPO = /^(?:(?:src|tests|tools|scripts|docs|handoff|data|fixtures|behaviour-library)\/|(?:BUILD_GUIDE\.md|package\.json|tsconfig\.json|eslint\.config\.mjs|\.dependency-cruiser\.cjs)(?=$|[#:]))/;
const SHAPE = /[<>*]|\.\.\./;
const LINE_CITE = /^[^\s`]+\.\w+:\d/;
const LINE_WORD = /\bL\d+\b/;
const pathOf = (cite: string): string => String(cite.split("#")[0]);
/** The symbol must stand as a whole word in the file (`#after` does not match `afterAll`). */
export const hasSymbol = (text: string, symbol: string): boolean => new RegExp(`(?<![\\w$-])${symbol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w$-])`).test(text);
/** Repo paths a doc names before they exist, each with its reason. */
export const NOT_YET: Readonly<Record<string, string>> = {
  "src/net/": "law 8: the network home, not built yet",
  "src/platform/": "law 8: the storage home, not built yet",
  "src/core/path": "MODES-v2 hook: a future path module that must not be precluded",
  "tests/runtime/host/x.test.ts": "§8: an example of a shipped test's repo path",
  "handoff/steps/tests/step-33-x/tests/runtime/host/x.test.ts": "§8: an example of a shipped test's kit path",
};
export function citeProblems(doc: string, text: string, root: string): string[] {
  const lines = text.split("\n").flatMap((line, i) => (LINE_WORD.test(line) ? [`${doc}:${i + 1}: a line-number cite (L…); cite path#symbol`] : []));
  const ticks = [...text.matchAll(/`([^`\n]+)`/g)].map((m) => String(m[1]));
  const cites = ticks.filter((t) => REPO.test(t) && !SHAPE.test(t));
  const numbered = cites.filter((t) => LINE_CITE.test(t)).map((t) => `${doc}: \`${t}\` cites a line number; cite path#symbol`);
  const paths = cites.filter((t) => !LINE_CITE.test(t) && !(pathOf(t) in NOT_YET));
  const missing = paths.filter((t) => !existsSync(join(root, pathOf(t)))).map((t) => `${doc}: \`${t}\` is not in the repo`);
  const symbols = paths.filter((t) => t.includes("#") && existsSync(join(root, pathOf(t))));
  const unfound = symbols.filter((t) => !statSync(join(root, pathOf(t))).isFile() || !hasSymbol(readFileSync(join(root, pathOf(t)), "utf8"), t.slice(t.indexOf("#") + 1))).map((t) => `${doc}: \`${t}\` names a symbol that is not in that file`);
  return [...lines, ...numbered, ...missing, ...unfound];
}
