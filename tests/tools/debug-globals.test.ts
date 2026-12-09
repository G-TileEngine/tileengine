import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { debugGlobal, debugLines, DEV_ONLY, RELEASE_HOOKS, releaseHook } from "../../tools/export/debug-globals.ts";
import { release } from "../../tools/play-stage/build.ts";

test("debug globals: any __name on window, globalThis or self, and any Object.assign/defineProperty onto them, is a debug global", () => {
  for (const line of ["window.__x = 1;", "globalThis.__docs = d;", 'window["__y"] = 1;', "self?.__z();", "globalThis?.['__b'] = 2;", "Object.assign(window, { a });", "Object.assign(globalThis, { __hud: h });", "Object.defineProperty(self, 'q', {});"]) assert.ok(debugGlobal(line), line);
  for (const line of ["x.__proto__ = y;", "window.__proto__;", "self__x = 1;", "window.innerWidth;", "Object.assign(view, { a });", `if (DEV) Object.assign(window, { __play: m }); ${DEV_ONLY}`]) assert.ok(!debugGlobal(line), line);
  assert.deepEqual(debugLines("a();\nwindow.__x = 1;\nb();\nObject.assign(self, {});"), [2, 4]);
});

test("debug globals: release() fails on an untagged one with file:line, cuts a tagged one, and passes only the one exact statement named for a release hook, in that one file", () => {
  assert.throws(() => release("a();\nwindow.__x = 1;", "tools/x/page.ts"), /release: tools\/x\/page\.ts:2 untagged debug global/);
  assert.throws(() => release("Object.assign(window, { __hud: h });", "p.ts"), /p\.ts:1 untagged debug global/);
  assert.equal(release(`a();\nif (DEV) Object.assign(window, { __docs: d }); ${DEV_ONLY}\nb();`, "p.ts"), "a();\nb();");
  assert.deepEqual(Object.keys(RELEASE_HOOKS), ["tools/f3c-trial/page.ts"]);
  const file = "tools/f3c-trial/page.ts", hook = String(RELEASE_HOOKS[file]?.statement);
  assert.equal(release(readFileSync(file, "utf8"), file), readFileSync(file, "utf8"));
  assert.ok(releaseHook(file, "  " + hook.replace(/ /g, "  ") + "  "));
  assert.throws(() => release("window.__x = 1;\n", file), /release: tools\/f3c-trial\/page\.ts:1 untagged debug global/);
  assert.throws(() => release(hook + "\nObject.assign(window, { foo });\n", file), /release: tools\/f3c-trial\/page\.ts:2 untagged debug global/);
});
