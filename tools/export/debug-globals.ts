/** Export audit (BUILD_GUIDE §7): a debug global is any `__name` on window, globalThis or self, or any Object.assign/defineProperty onto one of them. `__proto__` is not one. A line ending in the dev-only tag is the dev build's and release() cuts it. */
export const DEV_ONLY = "// dev-only";
const NAMED = /\b(?:window|globalThis|self)\s*(?:\??\.\s*|(?:\?\.)?\[\s*["'`])__(?!proto__)[A-Za-z]/;
const ONTO = /\bObject\.(?:assign|defineProperty|defineProperties)\(\s*(?:window|globalThis|self)\b/;
/** Release lines a named release page may keep, by repo path: the one exact statement (whitespace-normalised) and its reason (Law 12: named, never silent). Any other debug-global line in that file still throws. */
export const RELEASE_HOOKS: Readonly<Record<string, { readonly statement: string; readonly reason: string }>> = {
  "tools/f3c-trial/page.ts": { statement: 'Object.assign(window, { trial: () => ({ cam, done, table: done ? read.textContent : "" }), crop4 });', reason: "the trial smoke reads window.trial and window.crop4 on the published phone page (no __ name)" },
};
const oneSpace = (text: string): string => text.trim().replace(/\s+/g, " ");
export function releaseHook(rel: string, line: string): boolean {
  const hook = RELEASE_HOOKS[rel];
  return hook !== undefined && oneSpace(line) === oneSpace(hook.statement);
}
export const debugGlobal = (line: string): boolean => !line.trimEnd().endsWith(DEV_ONLY) && (NAMED.test(line) || ONTO.test(line));
export const debugLines = (text: string): number[] => text.split("\n").flatMap((line, i) => (debugGlobal(line) ? [i + 1] : []));
