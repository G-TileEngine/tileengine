/** Test-floor gate (BUILD_GUIDE §6): one test run, spec on stdout and TAP in a temp file; pass must be at least tests/FLOOR (a plain integer that only goes up), and fail, cancelled, skipped and todo must be 0. Also fails on a test marked only, skip or todo anywhere in tests/. Usage: node scripts/check-floor.ts */
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
export const FLOOR_FILE = "tests/FLOOR";
export const MUST_BE_ZERO = ["fail", "cancelled", "skipped", "todo"] as const;
const MARK = /\b(?:test|it|describe|suite|t)\.(?:only|skip|todo)\s*\(|\b(?:only|skip|todo)\s*:\s*(?:true|["'`])/;
export function readFloor(text: string): number {
  if (!/^[1-9]\d*\n$/.test(text)) {
    throw new Error(`check:floor: ${FLOOR_FILE} must be one positive integer and a newline`);
  }
  return Number(text);
}
/** A missing count reads as NaN, so it fails every comparison below. */
export const count = (tap: string, key: string): number => Number(new RegExp(`^# ${key} (\\d+)$`, "m").exec(tap)?.[1] ?? Number.NaN);
export function verdict(tap: string, floor: number): string[] {
  const pass = count(tap, "pass");
  const low = pass >= floor ? [] : [`pass ${pass} is under the floor ${floor}`];
  return [...low, ...MUST_BE_ZERO.filter((key) => count(tap, key) !== 0).map((key) => `${key} ${count(tap, key)} is not 0`)];
}
export const marks = (text: string): number[] => text.split("\n").flatMap((line, i) => (MARK.test(line) ? [i + 1] : []));
export const markedFiles = (root: string): string[] => readdirSync(root, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".ts")).flatMap((f) => marks(readFileSync(join(root, f), "utf8")).map((n) => `${root}/${f}:${n}`));
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = mkdtempSync(join(tmpdir(), "floor-"));
  const tapFile = join(dir, "tap.txt");
  const run = spawnSync(process.execPath, ["--test", "--test-reporter=spec", "--test-reporter-destination=stdout", "--test-reporter=tap", `--test-reporter-destination=${tapFile}`, "tests/**/*.test.ts"], { stdio: "inherit" });
  const tap = readFileSync(tapFile, "utf8");
  rmSync(dir, { recursive: true, force: true });
  const floor = readFloor(readFileSync(FLOOR_FILE, "utf8"));
  const problems = [...verdict(tap, floor), ...markedFiles("tests").map((at) => `${at} marks a test only, skip or todo`)];
  for (const p of problems) console.error(`check:floor FAIL ${p}`);
  console.log(problems.length === 0 ? `check:floor OK (pass ${count(tap, "pass")}, floor ${floor})` : `check:floor: ${problems.length} problem(s)`);
  process.exitCode = problems.length === 0 && run.status === 0 ? 0 : 1;
}
