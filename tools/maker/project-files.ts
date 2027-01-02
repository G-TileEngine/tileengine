import type { ProjectFiles } from "../../src/project/load/types.ts";
import { checkRecipeInput, RECIPE_OVER_BUDGET_FAIL, RECIPE_OVER_BUDGET_SENTINEL } from "../../src/project/read/recipe.ts";
export type Unreadable = { readonly ok: false; readonly error: "unreadable"; readonly path: string; readonly message: string };
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
export function parseProject(files: Readonly<Record<string, string>>): { readonly ok: true; readonly files: ProjectFiles } | Unreadable {
  const out: Record<string, unknown> = {};
  for (const [path, text] of Object.entries(files)) {
    if (!path.endsWith(".json")) { out[path] = text; continue; }
    if (path.startsWith("recipes/")) {
      if (text === RECIPE_OVER_BUDGET_SENTINEL) {
        out[path] = RECIPE_OVER_BUDGET_FAIL;
        continue;
      }
      const pre = checkRecipeInput(text);
      if (pre !== null) {
        out[path] = pre;
        continue;
      }
    }
    try { const doc = JSON.parse(text) as unknown; if (!isObj(doc)) return { ok: false, error: "unreadable", path, message: `Can't open: ${path} is not a JSON object` }; out[path] = doc; }
    catch (e) { return { ok: false, error: "unreadable", path, message: `Can't open: ${path} ${e instanceof SyntaxError ? e.message : "invalid JSON"}` }; }
  }
  return { ok: true, files: out };
}

type Parsed = ReturnType<typeof parseProject>;
let heldFiles: Readonly<Record<string, string>> | null = null, heldParsed: Parsed | null = null;
/** M1-1a parsed-project cache: a repaint reuses the parse while the files object is the same one. Every write hands the maker a new files object, which re-parses. Callers must not mutate a files object in place. */
export function cachedProject(files: Readonly<Record<string, string>>): Parsed {
  if (heldParsed !== null && heldFiles === files) {
    return heldParsed;
  }
  heldFiles = files;
  heldParsed = parseProject(files);
  return heldParsed;
}
