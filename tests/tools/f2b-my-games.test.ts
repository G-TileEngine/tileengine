import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { agoOf, subline, type Row } from "../../src/editor/project/home.ts";
import { heroCard, heroOf } from "../../tools/maker/hero.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const read = (rel: string): string => readFileSync(join(root, rel), "utf8");
const maker = readdirSync(join(root, "tools/maker")).filter((name) => name.endsWith(".ts")).map((name) => read(`tools/maker/${name}`));
const NOW = Date.parse("2026-11-28T12:00:00.000Z");
const ROW: Row = { id: "project_A", name: "Demo <game>", updatedAt: "2026-11-28T11:55:00.000Z", stages: 2, readOnly: false, fixing: 0, error: null, badge: null };
const STAGES = [{ id: "stage_1", name: "Demo stage" }, { id: "stage_2", name: "Upstairs" }];

test("F2b hero: the remembered stage if the game still has it, else the first stage; no hero for a blocked game or one with no stages; the line is the stage then how long ago", () => {
  assert.deepEqual(heroOf(ROW, STAGES, "stage_2", NOW), { id: "project_A", name: "Demo <game>", line: "Upstairs · edited 5 min ago" });
  assert.equal(heroOf(ROW, STAGES, undefined, NOW)?.line, "Demo stage · edited 5 min ago");
  assert.equal(heroOf(ROW, STAGES, "stage_gone", NOW)?.line, "Demo stage · edited 5 min ago");
  assert.equal(heroOf({ ...ROW, error: "Can't open: project.json missing" }, STAGES, "stage_2", NOW), null);
  assert.equal(heroOf(ROW, [], "stage_2", NOW), null);
  assert.deepEqual(["2026-11-28T11:59:30.000Z", "2026-11-28T09:00:00.000Z", "2026-11-26T12:00:00.000Z", ""].map((at) => agoOf(at, NOW)), ["just now", "3 h ago", "2 d ago", "unknown"]);
  assert.equal(subline(ROW, NOW), "Edited 5 min ago · 2 stages");
});

test("F2b hero card: the Last edited eyebrow, the game's name as h2, one detail line, and Continue as the screen's one primary, opening that game", () => {
  const html = heroCard({ id: "project_A", name: "Demo <game>", line: "Upstairs · edited 5 min ago" });
  assert.equal(html, '<section class="hero"><p class="eyebrow">Last edited</p><h2>Demo &lt;game&gt;</h2><p class="hero-line">Upstairs · edited 5 min ago</p><button type="button" class="btn primary" data-act="open:project_A">Continue</button></section>');
  assert.equal(heroCard(null), "");
  const css = read("tools/maker/app.css");
  assert.ok(css.includes(".hero { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px; border-radius: var(--radius); background: var(--hero); color: var(--hero-ink); box-shadow: var(--shadow); }"));
  assert.ok(css.includes(".hero h2 { max-width: 100%; margin: 0; font-size: 1.35rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }"));
  assert.ok(css.includes(".hero .btn { background: var(--surface); color: var(--ink); }"));
  assert.equal(css.includes(".btn.primary"), false);
});

test("F2b My games: the hero and All games over the list, New project after it, and each game's last stage kept on every stage switch and used when it opens", () => {
  const home = read("tools/maker/home.ts");
  assert.ok(home.includes('const top = state.screen === "trash" || state.rows.length === 0 ? "" : `${heroCard(hero)}<p class="eyebrow">All games</p>`;'));
  assert.ok(home.includes('<div class="body">${banner}${top}${empty}${list}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${link}</div>'));
  assert.ok(home.includes("const lastOf = (id: string): string => `tileengine/last/${id}.txt`;"));
  assert.ok(home.includes("  const first = stage ?? stageRows(files).find((row) => row.id === kept.get(id))?.id ?? stageRows(files)[0]?.id ?? null;\n"));
  assert.ok(home.includes("    const stage = await live.read(lastOf(row.id));\n    if (stage !== null) {\n      kept.set(row.id, stage);\n    }\n"));
  assert.ok(home.includes("  const top = state.rows.find((row) => row.error === null);\n"));
  assert.ok(home.includes("  hero = top === undefined ? null : heroOf(top, stageRows(await readTree(live, prefix(top.id))), kept.get(top.id), Date.now());\n"));
  assert.ok(home.includes("  kept.set(state.current, stage);\n  gate = gate.then(() => live.write(path, stage)).catch(fail);\n"));
  assert.ok(home.includes("      bindStage(next, state.current);\n      keepStage(next);\n"));
  assert.ok(home.includes('    bindStage(state.stageId, state.current ?? "");\n    keepStage(state.stageId);\n'));
  assert.equal(home.split("keepStage(").length - 1, 3);
  assert.ok(home.includes("if (!landOn(id, text, null)) return;"));
  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 3);
  assert.ok(home.includes('${icon("more")}</button>${icon("chevron")}</article>'));
  assert.ok(read("tools/maker/app.css").includes(".list-row > .ico, .list-row > .slot, .card > .ico { width: 24px; color: var(--muted); }"));
});

test("F2b + Add ability: a plus ghost row, like + Add unit", () => {
  const add = read("tools/maker/add-ability.ts");
  assert.ok(add.includes('`<button type="button" class="btn ghost stage-row" data-act="g:open">${icon("plus")}Add ability</button>${sheet}`'));
  assert.equal(add.includes("+ Add ability"), false);
});
