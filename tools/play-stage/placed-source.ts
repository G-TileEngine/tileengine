/** Test / play-stage seam: live recipe objects are baked in the browser. The release (exported game) build swaps this module for placed-frozen.ts, because RE1f export bakes every used recipe into a frozen PNG. */
export { objectsWithRecipes } from "./recipe-objects.ts";
