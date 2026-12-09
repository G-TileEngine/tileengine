import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { ESLint } from "eslint";

function run(script: string, root?: string): number {
  const args = root ? [script, root] : [script];
  const r = spawnSync("sh", args, { encoding: "utf8" });
  return r.status ?? -1;
}

test("gates: check:state passes on src and on a clean fixture", () => {
  assert.equal(run("scripts/check-state.sh"), 0);
  assert.equal(run("scripts/check-state.sh", "tests/fixtures/state-good"), 0);
});

test("gates: check:state fails on direct phase writes and a second transition function", () => {
  assert.equal(run("scripts/check-state.sh", "tests/fixtures/state-bad"), 1);
});

test("gates: check:law passes on src and fails on a law-breaking core fixture", () => {
  assert.equal(run("scripts/check-law.sh"), 0);
  assert.equal(run("scripts/check-law.sh", "tests/fixtures/law-bad"), 1);
  assert.equal(run("scripts/check-law.sh", "tests/fixtures/law-good"), 0);
});

test("gates: eslint allows the frame loop only in src/runtime/host/raf-driver.ts", async () => {
  const eslint = new ESLint();
  const code = "export const go = (f: (t: number) => void): number => requestAnimationFrame(f);\nexport const t = setTimeout;";
  const rules = async (filePath: string): Promise<string[]> => {
    const [res] = await eslint.lintText(code, { filePath });
    return (res?.messages ?? []).map((m) => `${m.ruleId ?? "?"}:${m.line}`);
  };
  assert.deepEqual(await rules("src/runtime/host/raf-driver.ts"), ["no-restricted-globals:2"]);
  assert.deepEqual(await rules("src/runtime/host/other.ts"), ["no-restricted-globals:1", "no-restricted-globals:2"]);
});

test("gates: eslint rejects wall time, Math.random, rule words and upward imports in src/core", async () => {
  const eslint = new ESLint();
  const code = [
    'import { xGo } from "../state/xgo.ts";',
    "export const hp = Date.now() + Math.random();",
    "export const t = setTimeout;",
    "export { xGo };",
  ].join("\n");
  const [res] = await eslint.lintText(code, { filePath: "src/core/probe.ts" });
  const ids = new Set((res?.messages ?? []).map((m) => m.ruleId));
  for (const rule of ["no-restricted-imports", "no-restricted-properties", "no-restricted-globals", "id-denylist"]) {
    assert.ok(ids.has(rule), `expected ${rule}, got ${[...ids].join(", ")}`);
  }
});

const LAW_CASES: readonly (readonly [gate: string, file: string, line: string])[] = [
  ["one-clock", "a.ts", "setTimeout(go, 1);"],
  ["one-frame-loop", "a.ts", "requestAnimationFrame(go);"],
  ["seeded-rng", "a.ts", "export const r = Math.random();"],
  ["no-network", "a.ts", "fetch(url);"],
  ["no-storage", "a.ts", "localStorage.clear();"],
  ["no-eslint-disable", "a.ts", "// eslint-disable-next-line"],
  ["no-btf-path", "a.ts", 'export const p = "towerchess";'],
  ["no-card-types", "a.ts", "export type HandCard = string;"],
  ["core-no-rules-no-phase", "core/a.ts", "export const hp = 1;"],
  ["core-imports-nothing-above", "core/a.ts", 'import { x } from "../state/x.ts";'],
  ["paint-integer-only", "paint/a.ts", "export const s = Math.sin(1);"],
];

test("gates: each check:law gate fails on its own one-line fixture and names only itself", () => {
  for (const [gate, file, line] of LAW_CASES) {
    const root = mkdtempSync(join(tmpdir(), "law-"));
    try {
      mkdirSync(dirname(join(root, file)), { recursive: true });
      writeFileSync(join(root, file), `${line}\n`);
      const r = spawnSync("sh", ["scripts/check-law.sh", root], { encoding: "utf8" });
      assert.equal(r.status, 1, gate);
      assert.deepEqual([...r.stdout.matchAll(/check:law FAIL \[([\w-]+)\]/g)].map((m) => m[1]), [gate]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }
});

test("gates: check:law exits 2 on an rg error (a missing root), never OK", () => {
  const r = spawnSync("sh", ["scripts/check-law.sh", join(tmpdir(), "no-such-law-root")], { encoding: "utf8" });
  assert.equal(r.status, 2);
  assert.ok(!r.stdout.includes("check:law OK"));
});

test("gates: deps rejects a src import of tools/ (no-tools-in-src)", () => {
  const root = mkdtempSync(join(tmpdir(), "deps-"));
  try {
    mkdirSync(join(root, "src"));
    mkdirSync(join(root, "tools"));
    writeFileSync(join(root, "src/a.ts"), 'import { x } from "../tools/b.ts";\nexport const y = x;\n');
    writeFileSync(join(root, "tools/b.ts"), "export const x = 1;\n");
    writeFileSync(join(root, "tsconfig.json"), "{}\n");
    const r = spawnSync(join(process.cwd(), "node_modules/.bin/depcruise"), ["src", "--config", join(process.cwd(), ".dependency-cruiser.cjs")], { cwd: root, encoding: "utf8" });
    assert.equal(r.status, 1);
    assert.match(r.stdout, /error no-tools-in-src: src\/a\.ts → tools\/b\.ts/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
