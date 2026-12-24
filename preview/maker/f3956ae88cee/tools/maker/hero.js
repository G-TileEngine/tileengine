import { agoOf,          } from "../../src/editor/project/home.js";
import { esc } from "./html.js";
                                                                                         
export function heroOf(row     , stages                                                           , kept                    , nowMs        )              {
  if (row.error !== null) return null;
  const stage = stages.find((item) => item.id === kept) ?? stages[0];
  if (stage === undefined) return null;
  return { id: row.id, name: row.name, line: `${stage.name} · edited ${agoOf(row.updatedAt, nowMs)}` };
}
export function heroCard(hero             )         {
  if (hero === null) return "";
  const go = `<button type="button" class="btn primary" data-act="open:${esc(hero.id)}">Continue</button>`;
  return `<section class="hero"><p class="eyebrow">Last edited</p><h2>${esc(hero.name)}</h2><p class="hero-line">${esc(hero.line)}</p>${go}</section>`;
}
