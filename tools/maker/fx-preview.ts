import { builtinFx } from "../../src/project/builtin-fx.ts";
import { readEffect } from "../../src/project/read/index.ts";
import type { HostCanvas } from "../../src/runtime/host/raf-driver.ts";
import type { FxDocValues } from "../../src/runtime/render/fx-doc.ts";
import { HOUSE_DOC, LINE_SHOT_DOC } from "../play-stage/fx.ts";
import { CHIP_RAMPS } from "../play-stage/looks.ts";
type Obj = Record<string, unknown>;
/** The colour chips' ramps (`CHIP_RAMPS`, tools/play-stage/looks.ts), the same table Test's `dress` passes, so the preview draws with exactly Test's ramps. */
export const PLAY_RAMPS: Readonly<Record<string, readonly string[]>> = CHIP_RAMPS;
/** Law 12, the colour chips' swatches: the shared chip ramps (CHIP_RAMPS). rock and bloom have none. */
export const SWATCHES: Readonly<Record<string, readonly string[]>> = CHIP_RAMPS;
/** Law 12 (style-spec §7 "Effect preview"): the box is 150 px (CSS), the strip is Effect Designer's 3 x 2 board, a still frame (reduced motion) is taken this far into the cast. */
export const PREVIEW = { caption: "Sample cast · loops", tile: 16, stillMs: 240, token: "--stage-bg" } as const;
/** The values Test plays for an ability's Effect answer (createPlayFx's table): a saved effect, a built-in, else the stock look (house attack, or Line Shot's own). */
export function previewValues(bag: Readonly<Record<string, Obj>>, answer: string, behaviourId: string): FxDocValues {
  for (const [path, doc] of Object.entries(bag)) {
    if (!path.startsWith("effects/") || path.slice(8).includes("/") || doc["id"] !== answer) continue;
    const read = readEffect(doc);
    if (read.ok) return read.doc.values;
  }
  const hit = builtinFx(bag["catalogue/slice.json"], answer);
  return hit !== undefined ? hit.values : behaviourId === "line-shot" ? LINE_SHOT_DOC : HOUSE_DOC;
}
/** An effect document's own values, as Test reads them; an unreadable one previews the stock look. */
export function effectValues(doc: unknown): FxDocValues {
  const read = readEffect(doc);
  return read.ok ? read.doc.values : HOUSE_DOC;
}
export type Live = { start(): void; dispose(): void };
export type MakeDriver = (canvas: HostCanvas, values: FxDocValues, still: boolean) => Live;
type Media = { readonly matches: boolean };
type Page = { readonly document?: { readonly visibilityState?: string }; readonly matchMedia?: (query: string) => Media };
let live: Live | null = null, pending: FxDocValues | null = null;
/** The preview box's HTML; the values wait until `mountPreview` finds its canvas after the paint. */
export function previewBox(values: FxDocValues): string {
  pending = values;
  return `<figure class="fx-preview"><canvas data-fx aria-label="Effect preview"></canvas><figcaption>${PREVIEW.caption}</figcaption></figure>`;
}
/** Law 13: at most one preview runs. Every paint, close and hide calls this first. */
export function stopPreview(): void {
  live?.dispose();
  live = null;
}
export const previewLive = (): number => (live === null ? 0 : 1);
export function mountPreview(root: { querySelector(selector: string): unknown }, make: MakeDriver): void {
  stopPreview();
  const canvas = root.querySelector("canvas[data-fx]"), page = globalThis as Page;
  if (canvas === null || pending === null || page.document?.visibilityState === "hidden") return;
  live = make(canvas as HostCanvas, pending, page.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true);
  live.start();
}
