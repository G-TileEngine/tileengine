import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { effectRows } from "../../src/editor/effect/list.ts";
import { SAVE } from "../../src/editor/effect/save.ts";
import { readProject } from "../../src/project/load/index.ts";
import { effectCount, effectsAct, effectsSection, effectsSheet } from "../../tools/maker/effects.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { createPlayFx } from "../../tools/play-stage/fx.ts";
import { playDocsOf } from "../../tools/play-stage/project.ts";
import { loadFixture, U } from "./demo-fixture.ts";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const SEED = "effect_01JDF5DEM00000000000000001";
const LINE = "setups/setup_01JDAT00000000000000000005.json";
const B4 = "setup_01JDAT00000000000000000004";
const B5 = "setup_01JDAT00000000000000000005";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);

function walk(rel: string): Record<string, string> {
  const out: Record<string, string> = {};
  const go = (at: string, base: string): void => {
    for (const name of readdirSync(at)) {
      const path = join(at, name);
      const next = base === "" ? name : `${base}/${name}`;
      if (statSync(path).isDirectory()) {
        go(path, next);
      } else if (!next.startsWith("assets/")) {
        out[next] = readFileSync(path, "utf8");
      }
    }
  };
  go(join(ROOT, rel), "");
  return out;
}

test("C-F5-1 demo effect seed: template and fixture carry byte-equal one-line Archer spark pointed to by Archer line shot, readProject is clean, and Test resolves it", () => {
  const fxRel = `effects/${SEED}.json`;
  const tplFx = readFileSync(join(ROOT, "data/templates/demo.tileproj", fxRel), "utf8");
  const fixFx = readFileSync(join(ROOT, "fixtures/demo.tileproj", fxRel), "utf8");
  assert.equal(tplFx, fixFx);
  assert.equal(tplFx.trimEnd().includes("\n"), false);
  assert.equal(SAVE.id.test(SEED), true);
  assert.equal(readFileSync(join(ROOT, "data/templates/demo.tileproj", LINE), "utf8"), readFileSync(join(ROOT, "fixtures/demo.tileproj", LINE), "utf8"));
  for (const rel of ["data/templates/demo.tileproj", "fixtures/demo.tileproj"]) {
    const parsed = parseProject(walk(rel));
    assert.equal(parsed.ok, true, rel);
    if (!parsed.ok) return;
    const load = readProject(parsed.files);
    assert.equal(load.ok, true, rel);
    assert.notEqual(load.project, null);
    assert.equal(load.report.some((r) => r.severity === "hard" || r.severity === "warning"), false, rel);
    assert.deepEqual(effectRows(parsed.files as Record<string, Obj>).map((r) => [r.id, r.name, r.used]), [[SEED, "Archer spark", 1]]);
    if (load.project === null) return;
    const docs = playDocsOf(load.project);
    assert.equal(docs.fxOf?.[`${U.archer}|line-shot`], SEED);
    assert.deepEqual(createPlayFx(docs.effects).values(SEED)?.values["steps"], [{ id: "s-1", kind: "stamp", seconds: 0.25 }]);
  }
});

test("F6 fresh demo effects UI: count is 1, Effects sheet lists Archer spark (1 ability uses this), and opening it shows Used by · 1 and Use it on…", async () => {
  const files: Record<string, string> = {};
  for (const [k, v] of Object.entries(loadFixture())) {
    if (isObj(v)) {
      files[k] = JSON.stringify(v);
    }
  }
  assert.equal(effectCount(files), 1);
  const list = effectsSection(files, false);
  assert.equal(list.includes("Archer spark") && list.includes("1 ability uses this") && list.includes(`data-act="e:open:${SEED}"`), true);
  const io = { store: memoryStore(), id: "project_01JDAP00000000000000000001", now: "2026-12-17T00:00:00Z", bytes: () => new Uint8Array(16).fill(1) };
  await effectsAct(`e:open:${SEED}`, { files, rev: 1, readOnly: false, dirty: false }, io);
  const sheet = effectsSheet(files, false);
  assert.deepEqual([sheet.includes("Used by · 1"), sheet.includes("Use it on…"), sheet.includes(`data-act="e:use:${B5}"`), sheet.includes(`data-act="e:use:${B4}"`), sheet.includes("canvas data-fx")], [true, true, false, true, true]);
  await effectsAct("e:close", { files, rev: 1, readOnly: false, dirty: false }, io);
});
