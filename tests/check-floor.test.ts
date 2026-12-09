import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { count, FLOOR_FILE, marks, readFloor, verdict } from "../scripts/check-floor.ts";

const TAP = "# tests 12\n# suites 0\n# pass 12\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n";

test("floor: tests/FLOOR is one plain positive integer", () => {
  assert.match(readFileSync(FLOOR_FILE, "utf8"), /^[1-9]\d*\n$/);
  assert.equal(readFloor("1311\n"), 1311);
  for (const bad of ["1311", " 1311\n", "13.5\n", "0\n", "1311\n1\n"]) assert.throws(() => readFloor(bad), /must be one positive integer/, bad);
});

test("floor: pass at or over the floor with fail, cancelled, skipped and todo all 0, else each problem is named", () => {
  assert.equal(count(TAP, "pass"), 12);
  assert.deepEqual(verdict(TAP, 12), []);
  assert.deepEqual(verdict(TAP, 13), ["pass 12 is under the floor 13"]);
  assert.deepEqual(verdict(TAP.replace("# skipped 0", "# skipped 1").replace("# todo 0", "# todo 2"), 12), ["skipped 1 is not 0", "todo 2 is not 0"]);
  assert.deepEqual(verdict(TAP.replace("# fail 0", "# fail 1").replace("# cancelled 0", "# cancelled 1"), 12), ["fail 1 is not 0", "cancelled 1 is not 0"]);
  assert.deepEqual(verdict("# pass 12\n", 1), ["fail NaN is not 0", "cancelled NaN is not 0", "skipped NaN is not 0", "todo NaN is not 0"]);
});

test("floor: a test marked only, skip or todo is caught; clock.skip() is not", () => {
  const lines = ["test\u002eonly(\"a\", () => {});", "describe\u002eskip(\"b\", () => {});", "it\u002etodo(\"c\");", "t\u002eskip();", "test(\"d\", { on\u006cy: true }, () => {});", "test(\"e\", { sk\u0069p: \"later\" }, () => {});", "k.skip(5);", "const only = 1;"];
  assert.deepEqual(marks(lines.join("\n")), [1, 2, 3, 4, 5, 6]);
});
