/** Check A. Scans text files for the three box path prefixes. Never writes. */
import { lstatSync, readdirSync, readFileSync, statSync, type Stats } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { printResult, printUsage } from "./report.ts";

export const CHECK = "box-paths";
export const USAGE_REST = "<file-or-folder>… [--allow <path>]…";
/** Empty so a failure prints `box-paths FAIL (n)`, not `box-paths FAIL (n reasons)`. */
export const A_FAIL_TAIL = "";
export const ALLOW_FLAG = "--allow";
/** Substring match, no word boundary. A slash, then workspace, home/box, or cursor. */
export const PREFIXES = ["/workspace", "/home/box", "/cursor"] as const;
/** Lowercased path.extname. The same suffix set as the kit hand-back checker. */
export const TEXT_EXT = new Set([".md", ".txt", ".json", ".tsv", ".csv", ".log", ".html", ".mjs", ".js", ".ts", ".py", ".sh", ".yml", ".yaml"]);
/** False: lstat, and a symlink is neither read nor descended. */
export const FOLLOW_LINKS = false;
const UTF8 = "utf8";
/** Next search starts this many characters after a hit, so overlapping copies still count. */
const RESUME_AT = 1;

type Hit = { path: string; line: number; index: number; text: string };
type Parsed = { paths: string[]; allow: string[] };

function byCodeUnit(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

function prefixRank(text: string): number {
  let rank = 0;
  for (const prefix of PREFIXES) {
    if (prefix === text) return rank;
    rank += 1;
  }
  return rank;
}

function byHit(a: Hit, b: Hit): number {
  const path = byCodeUnit(a.path, b.path);
  if (path !== 0) return path;
  if (a.line !== b.line) return a.line - b.line;
  if (a.index !== b.index) return a.index - b.index;
  return prefixRank(a.text) - prefixRank(b.text);
}

function isText(file: string): boolean {
  return TEXT_EXT.has(extname(file).toLowerCase());
}

function openStat(file: string): Stats | null {
  try {
    if (FOLLOW_LINKS) return statSync(file);
    return lstatSync(file);
  } catch {
    return null;
  }
}

function lineHits(line: string): { index: number; text: string }[] {
  const found: { index: number; text: string }[] = [];
  for (const prefix of PREFIXES) {
    let from = 0;
    let index = line.indexOf(prefix, from);
    while (index >= 0) {
      found.push({ index, text: prefix });
      from = index + RESUME_AT;
      index = line.indexOf(prefix, from);
    }
  }
  found.sort((a, b) => a.index - b.index);
  return found;
}

function gather(root: string, files: string[]): boolean {
  const st = openStat(root);
  if (st === null) return false;
  if (st.isSymbolicLink() && !FOLLOW_LINKS) return true;
  if (st.isFile()) {
    if (isText(root)) {
      files.push(root);
    }
    return true;
  }
  if (!st.isDirectory()) return true;
  let names: string[];
  try {
    names = readdirSync(root);
  } catch {
    return false;
  }
  names.sort(byCodeUnit);
  for (const name of names) {
    const ok = gather(join(root, name), files);
    if (!ok) return false;
  }
  return true;
}

function readText(file: string): string | null {
  try {
    return readFileSync(file, UTF8);
  } catch {
    return null;
  }
}

export function collectHits(paths: readonly string[]): Hit[] | null {
  const files: string[] = [];
  for (const root of paths) {
    const ok = gather(root, files);
    if (!ok) return null;
  }
  const hits: Hit[] = [];
  for (const file of files) {
    const text = readText(file);
    if (text === null) return null;
    const lines = text.split("\n");
    let number = 1;
    for (const line of lines) {
      for (const hit of lineHits(line)) {
        hits.push({ path: file, line: number, index: hit.index, text: hit.text });
      }
      number += 1;
    }
  }
  hits.sort(byHit);
  return hits;
}

function formatHit(hit: Hit): string {
  return `${hit.path}:${String(hit.line)}: ${hit.text}`;
}

function isAllowed(file: string, allow: readonly string[]): boolean {
  for (const item of allow) {
    if (item === file) return true;
  }
  return false;
}

export function parseArgs(argv: readonly string[]): Parsed | null {
  const paths: string[] = [];
  const allow: string[] = [];
  let i = 0;
  while (i < argv.length) {
    const arg = argv[i];
    if (arg === undefined) return null;
    if (arg === ALLOW_FLAG) {
      const next = argv[i + 1];
      if (next === undefined || next.startsWith("-")) return null;
      allow.push(next);
      i += 2;
      continue;
    }
    if (arg.startsWith("-")) return null;
    paths.push(arg);
    i += 1;
  }
  if (paths.length === 0) return null;
  return { paths, allow };
}

export function runCheck(argv: readonly string[]): number {
  const parsed = parseArgs(argv);
  if (parsed === null) return printUsage(CHECK, USAGE_REST);
  const hits = collectHits(parsed.paths);
  if (hits === null) return printUsage(CHECK, USAGE_REST);
  const reasons: string[] = [];
  for (const hit of hits) {
    if (isAllowed(hit.path, parsed.allow)) continue;
    reasons.push(formatHit(hit));
  }
  return printResult(CHECK, reasons, A_FAIL_TAIL);
}

const entry = process.argv[1];
if (entry !== undefined && fileURLToPath(import.meta.url) === entry) {
  process.exitCode = runCheck(process.argv.slice(2));
}
