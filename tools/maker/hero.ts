import { agoOf, type Row } from "../../src/editor/project/home.ts";
const amp = String.fromCharCode(38);
const esc = (text: string): string => text.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
export type Hero = { readonly id: string; readonly name: string; readonly line: string };
export function heroOf(row: Row, stages: readonly { readonly id: string; readonly name: string }[], kept: string | undefined, nowMs: number): Hero | null {
  if (row.error !== null) return null;
  const stage = stages.find((item) => item.id === kept) ?? stages[0];
  if (stage === undefined) return null;
  return { id: row.id, name: row.name, line: `${stage.name} · edited ${agoOf(row.updatedAt, nowMs)}` };
}
export function heroCard(hero: Hero | null): string {
  if (hero === null) return "";
  const go = `<button type="button" class="btn primary" data-act="open:${esc(hero.id)}">Continue</button>`;
  return `<section class="hero"><p class="eyebrow">Last edited</p><h2>${esc(hero.name)}</h2><p class="hero-line">${esc(hero.line)}</p>${go}</section>`;
}
