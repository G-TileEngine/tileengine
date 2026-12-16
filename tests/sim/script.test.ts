import assert from "node:assert/strict";
import { test } from "node:test";
import { report } from "../../scripts/sim.ts";

test("the sim script's report is the 50-seed batch, byte for byte", () => {
  assert.deepEqual(report(50, 60000), [
    "stage-fixed seeds 1-50: win 48 lose 2 draw 0 timeout 0 history afc89d56f89737ea6b86d1a8c66bed31a2f3005aaa4d0ce37484830b880bee75",
    "stage-weighted seeds 1-50: win 22 lose 28 draw 0 timeout 0 history 6a38aa3b1d4dfd0abbbd08bf038e2a481d04b90f36c77e22f1d87b533e3ba65f",
  ]);
  assert.throws(() => report(0, 60000), RangeError);
});
