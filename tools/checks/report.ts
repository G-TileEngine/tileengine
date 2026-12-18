/** Shared PASS, FAIL and usage output for the hand-run checks under tools/checks. */
export const EXIT_PASS = 0;
export const EXIT_FAIL = 1;
export const EXIT_USAGE = 2;
/** Later checks append this after the count. Check A passes an empty tail instead. */
export const REASONS_TAIL = " reasons";

export function usageLine(name: string, rest: string): string {
  return `usage: node tools/checks/${name}.ts ${rest}`;
}

export function printUsage(name: string, rest: string): number {
  console.log(usageLine(name, rest));
  return EXIT_USAGE;
}

export function printResult(name: string, reasons: readonly string[], tail: string): number {
  if (reasons.length === 0) {
    console.log(`${name} PASS`);
    return EXIT_PASS;
  }
  console.log(`${name} FAIL (${String(reasons.length)}${tail})`);
  for (const reason of reasons) {
    console.log(reason);
  }
  return EXIT_FAIL;
}
