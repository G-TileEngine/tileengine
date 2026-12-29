import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix } from "../../src/editor/project/home.ts";
import { unzipStore } from "../../tools/export/zip.ts";
import { build as makerBuild } from "../../tools/maker/build.ts";
import { buildGame, gameBase, playBase } from "../../tools/maker/export.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { build as playBuild } from "../../tools/play-stage/build.ts";

const root = fileURLToPath(new URL("../..", import.meta.url)), DEMO = join(root, "data/templates/demo.tileproj"), PID = "project_01JDAP00000000000000000001", SHA = "a".repeat(40);
const site = mkdtempSync(join(tmpdir(), "pause3-site-"));
after(() => {
  rmSync(site, { recursive: true, force: true });
});
makerBuild(site, SHA);
const stamp = readdirSync(join(site, "maker")).find((name) => name !== "index.html") ?? "";
const filesIn = (dir: string): string[] => readdirSync(dir, { recursive: true, withFileTypes: true }).flatMap((e) => (e.isFile() ? [relative(dir, join(e.parentPath, e.name)).replaceAll("\\", "/")] : [])).sort();
const tree = (dir: string): Record<string, string> => Object.fromEntries(filesIn(dir).map((rel) => [rel, readFileSync(join(dir, rel), "utf8")]));
const sha = (text: string): string => createHash("sha256").update(text).digest("hex");
const interpreter = (names: readonly string[]): string[] => names.filter((n) => (n.startsWith("src/art/") && n !== "src/art/clean-edge.js") || n.endsWith("recipe-objects.js") || n.endsWith("placed-frozen.js"));

test("Pause3 release tree: play-game/<stamp>/ ships no recipe interpreter (src/art/clean-edge.js, the pure pixel kernel used by fx-look c<n>, is allowed), keeps the Test tree whole, and its build.json names every file by sha256", () => {
  const testDir = join(site, "play-stage", stamp), gameDir = join(site, "play-game", stamp);
  assert.equal(statSync(join(gameDir, "build.json")).isFile(), true);
  const testFiles = filesIn(testDir), gameFiles = filesIn(gameDir);
  assert.equal(testFiles.includes("tools/play-stage/recipe-objects.js") && testFiles.some((n) => n.startsWith("src/art/")), true);
  assert.deepEqual(interpreter(gameFiles), []);
  assert.deepEqual(gameFiles, testFiles.filter((n) => !interpreter([n]).includes(n)));
  const doc = JSON.parse(readFileSync(join(gameDir, "build.json"), "utf8")) as { commit: string; files: Record<string, string> };
  assert.equal(doc.commit, SHA);
  assert.deepEqual(Object.keys(doc.files).sort(), gameFiles.filter((n) => n !== "build.json"));
  for (const [name, sum] of Object.entries(doc.files)) assert.equal(sha(readFileSync(join(gameDir, name), "utf8")), sum, name);
  const again = mkdtempSync(join(tmpdir(), "pause3-again-"));
  try {
    playBuild(again, SHA, root, false, true);
    assert.deepEqual(tree(again), tree(gameDir));
  } finally {
    rmSync(again, { recursive: true, force: true });
  }
  const differing = gameFiles.filter((n) => n !== "build.json" && readFileSync(join(gameDir, n), "utf8") !== readFileSync(join(testDir, n), "utf8"));
  assert.deepEqual(differing, ["tools/play-stage/placed-source.js"]);
  assert.match(readFileSync(join(gameDir, "tools/play-stage/placed-source.js"), "utf8"), /objectsOf/);
  assert.match(readFileSync(join(testDir, "tools/play-stage/placed-source.js"), "utf8"), /recipe-objects/);
});

test("Pause3 Build game reads the release tree, and the exported demo zip has zero recipe-interpreter src/art/*.js (src/art/clean-edge.js allowed) and zero recipe-objects.js", async () => {
  assert.equal(gameBase("http://127.0.0.1/maker/abc123def456/tools/maker/home.js"), "http://127.0.0.1/play-game/abc123def456/");
  assert.equal(playBase("http://127.0.0.1/maker/abc123def456/tools/maker/home.js"), "http://127.0.0.1/play-stage/abc123def456/");
  assert.match(readFileSync(join(root, "tools/maker/home.ts"), "utf8"), /gameBase\(import\.meta\.url\)/);
  const store = memoryStore(), text: Record<string, string> = {};
  for (const rel of filesIn(DEMO)) {
    if (rel.startsWith("assets/")) {
      await store.writeBytes(`${prefix(PID)}assets/${rel.slice(7)}`, new Uint8Array(readFileSync(join(DEMO, rel))));
      continue;
    }
    text[rel] = readFileSync(join(DEMO, rel), "utf8");
    await store.write(`${prefix(PID)}${rel}`, text[rel] ?? "");
  }
  const game = tree(join(site, "play-game", stamp));
  const built = await buildGame(store, PID, async (p) => game[p] ?? "");
  assert.equal(built.ok, true);
  if (!built.ok) return;
  const entries = unzipStore(built.bytes), names = entries.map((e) => e.name);
  assert.deepEqual(interpreter(names), []);
  assert.equal(names.includes("tools/play-stage/placed-source.js") && names.includes("tools/play-stage/objects.js"), true);
  assert.equal(names.some((n) => n.startsWith("project/assets/asset_") && n.endsWith(".png")), true);
  assert.equal(new TextDecoder().decode(entries.find((e) => e.name === "project/files.js")?.data ?? new Uint8Array()).includes("recipes/"), false);
  const meta = JSON.parse(new TextDecoder().decode(entries.find((e) => e.name === "build.json")?.data ?? new Uint8Array())) as { files: Record<string, string> };
  for (const e of entries) {
    if (e.name === "build.json") continue;
    assert.equal(createHash("sha256").update(e.data).digest("hex"), meta.files[e.name], e.name);
  }
  const live = tree(join(site, "play-stage", stamp)), liveBuilt = await buildGame(store, PID, async (p) => live[p] ?? "");
  assert.equal(liveBuilt.ok, true);
});
