import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { LIGHTING_FALLBACK, lightingOf, readProject, type ProjectLoad } from "../../src/project/load/index.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../fixtures/demo.tileproj");
const STAGE = "stages/stage_01JDAS00000000000000000001.json";
type Obj = Record<string, unknown>;
function walk(dir: string, base = ""): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const rel = base === "" ? ent.name : `${base}/${ent.name}`;
    if (ent.isDirectory()) {
      Object.assign(out, walk(join(dir, ent.name), rel));
    }
    else out[rel] = JSON.parse(readFileSync(join(dir, ent.name), "utf8")) as unknown;
  }
  return out;
}
const obj = (v: unknown): Obj => (typeof v === "object" && v !== null && !Array.isArray(v) ? v as Obj : {});
/** The demo with project.settings.lighting and the stage's lighting set (undefined leaves the key out). */
function files(project: unknown, stage: unknown): Record<string, unknown> {
  const f = walk(root), manifest = obj(f["project.json"]), p = obj(manifest["project"]), st = obj(f[STAGE]);
  if (project !== undefined) {
    p["settings"] = { ...obj(p["settings"]), lighting: project };
  }
  if (stage !== undefined) {
    st["lighting"] = stage;
  }
  return f;
}
function kept(f: Record<string, unknown>): ProjectLoad {
  const before = structuredClone(f), got = readProject(f);
  assert.deepEqual(f, before, "Law 10: the reader never rewrites stored data");
  return got;
}
const warns = (got: ProjectLoad): string[] => got.report.filter((r) => r.code === "lightingInvalid").map((r) => `${r.severity} ${r.path}`);
const FOUR = ["day", "morning", "evening", "night"] as const;

test("M1-2b reader: absent lighting is day, and each of the four values reads as itself from the project or the stage", () => {
  assert.equal(LIGHTING_FALLBACK, "day");
  const plain = files(undefined, undefined);
  assert.deepEqual(warns(kept(plain)), []);
  assert.equal(lightingOf(plain["project.json"], plain[STAGE]), "day");
  for (const v of FOUR) {
    const a = files(v, undefined), b = files(undefined, v);
    assert.deepEqual([warns(kept(a)), warns(kept(b))], [[], []]);
    assert.deepEqual([lightingOf(a["project.json"], a[STAGE]), lightingOf(b["project.json"], b[STAGE])], [v, v]);
  }
});

test("M1-2b reader: precedence stage.lighting, then project.settings.lighting, then day (r47 omission-only inherit)", () => {
  for (const s of FOUR) {
    for (const p of FOUR) {
      const f = files(p, s);
      assert.equal(lightingOf(f["project.json"], f[STAGE]), s);
    }
  }
  const over = files("night", "morning");
  assert.equal(lightingOf(over["project.json"], over[STAGE]), "morning");
  const inherit = files("evening", undefined);
  assert.equal(lightingOf(inherit["project.json"], inherit[STAGE]), "evening");
});

test("M1-2b reader: an invalid value (null, unknown string, wrong type) warns lightingInvalid, skips that level, and is kept as stored", () => {
  for (const bad of [null, "dusk", "Night", 3, true, {}, []]) {
    const s = files("evening", bad), got = kept(s);
    assert.deepEqual(warns(got), [`warning ${STAGE}#/lighting`], JSON.stringify(bad));
    assert.equal(got.ok, true, "a warning never blocks");
    assert.equal(lightingOf(s["project.json"], s[STAGE]), "evening", "stage skipped: the project level is used");
    assert.equal(obj(s[STAGE])["lighting"], bad);
    const p = files(bad, undefined), gotP = kept(p);
    assert.deepEqual(warns(gotP), ["warning project.json#/project/settings/lighting"], JSON.stringify(bad));
    assert.equal(lightingOf(p["project.json"], p[STAGE]), "day", "project skipped: day");
    const both = files(bad, bad);
    assert.equal(warns(kept(both)).length, 2);
    assert.equal(lightingOf(both["project.json"], both[STAGE]), "day");
    const stageWins = files(bad, "night");
    assert.equal(lightingOf(stageWins["project.json"], stageWins[STAGE]), "night");
  }
});
