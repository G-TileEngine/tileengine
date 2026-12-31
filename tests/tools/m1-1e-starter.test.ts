import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { setStarter, starterBytes, starterEmpty, starterFiles, starterGround, starterObjects, starterPlace, starterRecipeDoc, starterRecipes } from "../../tools/maker/starter.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const load = (name: string): { text: Record<string, string>; pics: Record<string, Uint8Array> } => {
  const base = join(root, "data/templates", name + ".tileproj"), text: Record<string, string> = {}, pics: Record<string, Uint8Array> = {};
  const walk = (dir: string, pre: string): void => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name), rel = pre + e.name;
      if (e.isDirectory()) {
        walk(p, rel + "/");
      } else if (e.name.endsWith(".png")) {
        pics[rel] = new Uint8Array(readFileSync(p));
      } else {
        text[rel] = readFileSync(p, "utf8");
      }
    }
  };
  walk(base, "");
  return { text, pics };
};
const demo = load("demo"), empty = load("empty");
setStarter(demo.text, demo.pics);
const obj = (v: unknown): Record<string, unknown> => (typeof v === "object" && v !== null ? v as Record<string, unknown> : {});
const assets = (files: Record<string, string>): string[] => Object.keys(obj(obj(JSON.parse(files["project.json"] ?? "{}"))["project"])["assets"] ?? {}).sort();

test("M1-1e starter pack: Empty is detected, Demo is not; starter baked objects and recipes are listed only for Empty", () => {
  assert.equal(starterEmpty(empty.text), true);
  assert.equal(starterEmpty(demo.text), false);
  const objs = starterObjects(empty.text).map((o) => o.id).sort();
  assert.deepEqual(objs, ["asset_07aac8f778572536", "asset_4e35d3f410735c07", "asset_fdf4ea322976111f"]);
  assert.deepEqual(starterObjects(demo.text), []);
  assert.deepEqual(Object.keys(starterRecipes(empty.text)).sort(), ["recipes/moss-crate@1.json", "recipes/stone-lantern-kasuga@1.json", "recipes/stone-lantern@2.json"]);
  assert.deepEqual(Object.keys(starterFiles(demo.text)).sort(), Object.keys(demo.text).sort());
  assert.equal(starterRecipeDoc(demo.text, "recipes/none@1.json"), undefined);
});

test("M1-1e lazy copy: first paint copies only the tileset meta and adds the ground layer; placing copies only that object or recipe", () => {
  const map = obj(JSON.parse(empty.text["maps/map_01JDEM00000000000000000002.json"] ?? "{}"));
  assert.deepEqual(assets(empty.text), []);
  const g = starterGround(empty.text, map);
  assert.deepEqual(assets(g.files), ["asset_1acb525986a436a3"]);
  assert.equal((g.map["layers"] as unknown[]).length, 1);
  assert.deepEqual(starterGround(g.files, g.map).files, g.files);
  const oak = starterPlace(g.files, "asset_07aac8f778572536", null);
  assert.deepEqual(assets(oak), ["asset_07aac8f778572536", "asset_1acb525986a436a3"]);
  assert.equal(Object.hasOwn(oak, "recipes/moss-crate@1.json"), false);
  const rec = starterPlace(oak, "recipe:moss-crate@1", "moss-crate@1");
  assert.equal(rec["recipes/moss-crate@1.json"], demo.text["recipes/moss-crate@1.json"]);
  assert.deepEqual(assets(rec), assets(oak));
  assert.deepEqual(starterGround(demo.text, map).files, demo.text);
  assert.equal(starterPlace(demo.text, "asset_07aac8f778572536", null), demo.text);
});

test("M1-1e starter bytes: only listed starter pictures the store lacks are written", async () => {
  const g = starterGround(empty.text, obj(JSON.parse(empty.text["maps/map_01JDEM00000000000000000002.json"] ?? "{}")));
  const have = new Set<string>();
  const store = { readBlob: async (p: string) => (have.has(p) ? new Uint8Array(1) : null) } as unknown as Parameters<typeof starterBytes>[0];
  const miss = await starterBytes(store, "p/", g.files);
  assert.deepEqual(miss.map((m) => m.path), ["assets/asset_1acb525986a436a3.png"]);
  assert.equal(miss[0]?.bytes.length, demo.pics["assets/asset_1acb525986a436a3.png"]?.length);
  have.add("p/assets/asset_1acb525986a436a3.png");
  assert.deepEqual(await starterBytes(store, "p/", g.files), []);
  assert.deepEqual(await starterBytes(store, "p/", demo.text), []);
});

test("M1-1e wiring: templates feed the starter pack; saves write starter bytes; no banned glyphs or kind checks", () => {
  assert.equal(readFileSync(join(root, "tools/maker/home.ts"), "utf8").includes("setStarter(demo, pics.demo)"), true);
  assert.equal(readFileSync(join(root, "tools/maker/stage.ts"), "utf8").split("await starterSave(").length - 1, 2);
  for (const f of readdirSync(join(root, "tools/maker")).filter((n) => n.endsWith(".ts"))) {
    const src = readFileSync(join(root, "tools/maker", f), "utf8");
    assert.equal(/\u22ef|\u25b6/.test(src), false, f);
    assert.equal(src.includes("kind === "), false, f);
  }
});
