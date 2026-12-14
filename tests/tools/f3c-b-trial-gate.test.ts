import assert from "node:assert/strict";
import { test } from "node:test";
import { DROP_PCT, STEP_MS, dropOk, dropText, stepOk } from "../../tools/f3c-b-trial/gate.ts";

test("F3c-b2t r7 (QA ruling 13 Dec): dropped <= 1% in whole counts, inclusive at the boundary, printed with its count", () => {
  assert.deepEqual([DROP_PCT, dropOk(6, 600), dropOk(7, 600), dropOk(0, 0), dropOk(1, 99)], [1, true, false, true, false]);
  assert.deepEqual([dropText(6, 600), dropText(7, 600), dropText(0, 0)], ["6/600 1.0%", "7/600 1.2%", "0/0 0.0%"]);
});
test("F3c-b2t r7 (QA ruling): the zoom gate is one-sided, scale steps at most 1 ms above the other graded frames as printed", () => {
  assert.deepEqual([STEP_MS, stepOk(5.0, 4.0), stepOk(5.4, 4.0), stepOk(0.3, 4.0), stepOk(4.96, 4.0)], [1, true, false, true, true]);
});
