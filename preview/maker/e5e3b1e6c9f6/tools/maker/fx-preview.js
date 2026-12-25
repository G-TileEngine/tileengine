import { builtinFx } from "../../src/project/builtin-fx.js";
import { readEffect } from "../../src/project/read/index.js";
                                                                       
                                                                      
import { HOUSE_DOC, LINE_SHOT_DOC } from "../play-stage/fx.js";
import { CHIP_RAMPS } from "../play-stage/looks.js";
                                   
/** The colour chips' ramps (`CHIP_RAMPS`, tools/play-stage/looks.ts), the same table Test's `dress` passes, so the preview draws with exactly Test's ramps. */
export const PLAY_RAMPS                                              = CHIP_RAMPS;
/** Law 12, the colour chips' swatches: the shared chip ramps (CHIP_RAMPS). rock and bloom have none. */
export const SWATCHES                                              = CHIP_RAMPS;
/** Law 12 (style-spec §7 "Effect preview"): the box is 150 px (CSS), the strip is Effect Designer's 3 x 2 board, a still frame (reduced motion) is taken this far into the cast. */
export const PREVIEW = { caption: "Sample cast · loops", tile: 16, stillMs: 240, token: "--stage-bg" }         ;
/** The values Test plays for an ability's Effect answer (createPlayFx's table): a saved effect, a built-in, else the stock look (house attack, or Line Shot's own). */
export function previewValues(bag                               , answer        , behaviourId        )              {
  for (const [path, doc] of Object.entries(bag)) {
    if (!path.startsWith("effects/") || path.slice(8).includes("/") || doc["id"] !== answer) continue;
    const read = readEffect(doc);
    if (read.ok) return read.doc.values;
  }
  const hit = builtinFx(bag["catalogue/slice.json"], answer);
  return hit !== undefined ? hit.values : behaviourId === "line-shot" ? LINE_SHOT_DOC : HOUSE_DOC;
}
/** An effect document's own values, as Test reads them; an unreadable one previews the stock look. */
export function effectValues(doc         )              {
  const read = readEffect(doc);
  return read.ok ? read.doc.values : HOUSE_DOC;
}
                                                      
                                                                                           
                                           
                                                                                                                          
let live              = null, pending                     = null;
/** The preview box's HTML; the values wait until `mountPreview` finds its canvas after the paint. */
export function previewBox(values             )         {
  pending = values;
  return `<figure class="fx-preview"><canvas data-fx aria-label="Effect preview"></canvas><figcaption>${PREVIEW.caption}</figcaption></figure>`;
}
/** Law 13: at most one preview runs. Every paint, close and hide calls this first. */
export function stopPreview()       {
  live?.dispose();
  live = null;
}
export const previewLive = ()         => (live === null ? 0 : 1);
export function mountPreview(root                                              , make            )       {
  stopPreview();
  const canvas = root.querySelector("canvas[data-fx]"), page = globalThis        ;
  if (canvas === null || pending === null || page.document?.visibilityState === "hidden") return;
  live = make(canvas              , pending, page.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true);
  live.start();
}
