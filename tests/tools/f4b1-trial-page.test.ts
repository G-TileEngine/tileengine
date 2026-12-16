import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { build, DEMO } from "../../tools/f3c-b-trial/build.ts";
test("F4b1 r2 (QA served check): the trial page opens the demo project Test opens, with the three object pictures", () => {
  const out = mkdtempSync(join(tmpdir(), "f4b1-trial-"));
  build(out, "0".repeat(40));
  const html = readFileSync(join(out, "index.html"), "utf8"), files = readFileSync(join(out, "project/files.js"), "utf8"), pics = readdirSync(join(out, "project/assets"));
  rmSync(out, { recursive: true, force: true });
  assert.deepEqual([html.includes('data-game="project/files.js"'), DEMO, ["asset_07aac8f778572536", "asset_fdf4ea322976111f", "asset_4e35d3f410735c07"].every((id) => files.includes(`"${id}"`) && pics.includes(`${id}.png`))], [true, "data/templates/demo.tileproj", true]);
});
