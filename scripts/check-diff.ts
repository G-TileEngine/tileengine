/** Changed-lines gate (BUILD_GUIDE §2 law 12 and §7 Rule 8). Only lines this branch adds count, against its merge-base with origin/main (else main); legacy lines are not retrofitted.
 * Rule 8 (.ts in src/, tools/, scripts/ and tests/ outside tests/fixtures/): one statement per line, ported from handoff/steps/tests/step-f3a-pictures/rule8-scan.py.
 * Law 12 (.ts in src/, tools/ and scripts/): no bare literal (number, string, template, array or object) right of `??`; null and undefined are allowed.
 * Usage: node scripts/check-diff.ts [base [head]] (no head: the working tree, untracked .ts files included). */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ts from "typescript";
export const RULE8_DIRS = /^(?:src|tools|scripts|tests)\/(?!fixtures\/)/;
export const LAW12_DIRS = /^(?:src|tools|scripts)\//;
/** The python scan's similarity bar for pairing an edited line with the base line it replaces. */
export const PAIR_RATIO = 0.6;
const HEADER = /^(if|for|while) \(/;
export function strip(line: string): string {
  const s = line.replace(/`(?:[^`\\]|\\.)*`/g, "``").replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/'(?:[^'\\]|\\.)*'/g, "''");
  return s.replace(/\/(?:[^/\\\n*]|\\.)(?:[^/\\\n]|\\.)*\/[gimsuy]*(?=[,;)\].])/g, "//");
}
export const stmts = (line: string): number => strip(line).replace(/\bfor \([^;()]*(?:\([^()]*\)[^;()]*)*;[^;]*;/g, "for (").split(/;(?!\s*(?:$|\}|readonly\b|\w+\??:))/).length - 1;
function close(s: string, i: number): number {
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    depth += s[j] === "(" ? 1 : s[j] === ")" ? -1 : 0;
    if (depth === 0) return j + 1;
  }
  return s.length;
}
export function rule8(line: string): string[] {
  const s = strip(line).trim();
  const skip = /^(?:\/\/|\/\*|\*)/.test(s) || /^(?:export )?type \w+/.test(s) || s.startsWith("import ");
  const head = HEADER.exec(s);
  const rest = head === null ? "" : s.slice(close(s, s.indexOf("("))).trim();
  const header = head === null ? [] : HEADER.test(rest) ? ["chained header"] : head[1] === "if" && !rest.startsWith("{") && !/^(?:return\b|continue;)/.test(rest) ? ["braceless if that is not continue/return"] : rest.startsWith("{") && rest.trimEnd() !== "{" ? ["braced body on the header's line"] : [];
  const many = stmts(line) > 0 ? ["more than one statement"] : [];
  const arrow = /=> \{\s*\S/.test(s) && !s.endsWith("=> {") ? ["braced arrow body on one line"] : [];
  return skip ? [] : [...header, ...many, ...arrow];
}
const NO_INDEX: readonly number[] = [];
const NO_RUN = 0;
/** difflib.SequenceMatcher(None, a, b).ratio(), as the python scan pairs lines: autojunk on, so in a b of 200 or more characters one seen over len/100 + 1 times is not indexed. */
export function ratio(sa: string, sb: string): number {
  const a = Array.from(sa);
  const b = Array.from(sb);
  const b2j = new Map<string, readonly number[]>();
  for (const [j, ch] of b.entries()) b2j.set(ch, [...(b2j.get(ch) ?? NO_INDEX), j]);
  const popular = b.length >= 200 ? [...b2j].filter(([, js]) => js.length > Math.floor(b.length / 100) + 1) : [];
  for (const [ch] of popular) b2j.delete(ch);
  const longest = (alo: number, ahi: number, blo: number, bhi: number): [number, number, number] => {
    let best: [number, number, number] = [alo, blo, 0];
    let lens = new Map<number, number>();
    for (let i = alo; i < ahi; i++) {
      const next = new Map<number, number>();
      for (const j of b2j.get(String(a[i])) ?? NO_INDEX) {
        const k = (lens.get(j - 1) ?? NO_RUN) + 1;
        if (j < blo || j >= bhi) continue;
        next.set(j, k);
        best = k > best[2] ? [i - k + 1, j - k + 1, k] : best;
      }
      lens = next;
    }
    let [i, j, k] = best;
    while (i > alo && j > blo && a[i - 1] === b[j - 1]) {
      i -= 1;
      j -= 1;
      k += 1;
    }
    while (i + k < ahi && j + k < bhi && a[i + k] === b[j + k]) k += 1;
    return [i, j, k];
  };
  let matched = 0;
  const queue: [number, number, number, number][] = [[0, a.length, 0, b.length]];
  for (let q = queue.pop(); q !== undefined; q = queue.pop()) {
    const [alo, ahi, blo, bhi] = q;
    const [i, j, k] = longest(alo, ahi, blo, bhi);
    matched += k;
    queue.push(...(k > 0 && alo < i && blo < j ? [[alo, i, blo, j] as [number, number, number, number]] : []));
    queue.push(...(k > 0 && i + k < ahi && j + k < bhi ? [[i + k, ahi, j + k, bhi] as [number, number, number, number]] : []));
  }
  return a.length + b.length === 0 ? 1 : (2 * matched) / (a.length + b.length);
}
export function rule8Hunk(minus: readonly string[], plus: readonly string[]): string[] {
  return plus.flatMap((line) => {
    const best = minus.reduce((top: { r: number; l: string } | null, m) => (ratio(m, line) > (top?.r ?? PAIR_RATIO) ? { r: ratio(m, line), l: m } : top), null);
    if (best !== null) return stmts(line) > stmts(best.l) ? [`GAINED: ${line.trim().slice(0, 150)}`] : [];
    const why = rule8(line);
    return why.length > 0 ? [`NEW: ${why.join(", ")}: ${line.trim().slice(0, 150)}`] : [];
  });
}
const BARE = new Set([ts.SyntaxKind.NumericLiteral, ts.SyntaxKind.BigIntLiteral, ts.SyntaxKind.StringLiteral, ts.SyntaxKind.NoSubstitutionTemplateLiteral, ts.SyntaxKind.TemplateExpression, ts.SyntaxKind.ArrayLiteralExpression, ts.SyntaxKind.ObjectLiteralExpression]);
function bare(node: ts.Expression): boolean {
  const e = ts.isParenthesizedExpression(node) ? node.expression : node;
  return BARE.has(e.kind) || (ts.isPrefixUnaryExpression(e) && ts.isNumericLiteral(e.operand));
}
/** 1-based lines whose `??` has a bare literal on its right. */
export function law12(source: string): number[] {
  const file = ts.createSourceFile("x.ts", source, ts.ScriptTarget.Latest, true);
  const hits: number[] = [];
  const visit = (node: ts.Node): void => {
    const hit = ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken && bare(node.right);
    hits.push(...(hit ? [file.getLineAndCharacterOfPosition(node.getChildAt(2, file).getStart(file)).line + 1] : []));
    ts.forEachChild(node, visit);
  };
  visit(file);
  return hits;
}
type Hunk = { file: string; minus: string[]; plus: string[]; added: number[] };
const fresh = (file: string): Hunk => ({ file, minus: [], plus: [], added: [] });
export function hunks(diff: string): Hunk[] {
  const out: Hunk[] = [];
  let file = "";
  let line = 0;
  for (const l of diff.split("\n")) {
    const at = /^@@ -\d+(?:,\d+)? \+(\d+)/.exec(l);
    file = l.startsWith("+++ ") ? l.slice(6) : file;
    line = at === null ? line : Number(at[1]);
    out.push(...(at === null ? [] : [fresh(file)]));
    const h = out.at(-1);
    if (h === undefined || at !== null || l.startsWith("+++ ") || l.startsWith("--- ")) continue;
    h.minus.push(...(l.startsWith("-") ? [l.slice(1)] : []));
    h.plus.push(...(l.startsWith("+") ? [l.slice(1)] : []));
    h.added.push(...(l.startsWith("+") ? [line] : []));
    line += l.startsWith("+") ? 1 : 0;
  }
  return out;
}
const git = (...args: string[]): string => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
function baseOf(): string | null {
  for (const ref of ["origin/main", "main"]) {
    try {
      return git("merge-base", ref, "HEAD").trim();
    } catch {
      continue;
    }
  }
  return null;
}
export function check(base: string, head: string | undefined): string[] {
  const range = head === undefined ? [base] : [base, head];
  const untracked = head === undefined ? git("ls-files", "--others", "--exclude-standard", "--", "*.ts").split("\n").filter((f) => f !== "") : [];
  const whole = untracked.map((f): Hunk => ({ ...fresh(f), plus: readFileSync(f, "utf8").split("\n"), added: readFileSync(f, "utf8").split("\n").map((_, i) => i + 1) }));
  const all = [...hunks(git("diff", "-U0", "--no-color", "--no-ext-diff", ...range, "--", "*.ts")), ...whole];
  const r8 = all.filter((h) => RULE8_DIRS.test(h.file)).flatMap((h) => rule8Hunk(h.minus, h.plus).map((m) => `rule-8 ${h.file}: ${m}`));
  const files = [...new Set(all.filter((h) => LAW12_DIRS.test(h.file) && h.plus.length > 0).map((h) => h.file))];
  const l12 = files.flatMap((f) => {
    const added = new Set(all.filter((h) => h.file === f).flatMap((h) => h.added));
    const text = head === undefined ? readFileSync(f, "utf8") : git("show", `${head}:${f}`);
    return law12(text).filter((n) => added.has(n)).map((n) => `law-12 ${f}:${n}: bare literal right of ?? (name it: a const, with its reason in Decisions)`);
  });
  return [...r8, ...l12];
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const base = process.argv[2] ?? baseOf();
  const tip = git("rev-parse", "HEAD").trim();
  const note = base === null ? "no origin/main or main to diff against; nothing checked" : base === tip && process.argv[3] === undefined ? `HEAD ${base.slice(0, 8)} is the base itself (main): only uncommitted lines are checked` : git("rev-parse", base).trim().startsWith(base) ? `base ${base.slice(0, 8)}` : `base ${base} ${git("rev-parse", "--short=8", base).trim()}`;
  const found = base === null ? [] : check(base, process.argv[3]);
  for (const f of found) console.log(f);
  console.log(`check:diff findings: ${found.length} (${note})`);
  process.exitCode = found.length === 0 ? 0 : 1;
}
