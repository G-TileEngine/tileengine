import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const USAGE = "usage: node tools/checks/box-paths.ts <file-or-folder>… [--allow <path>]…\n";
const PASS = "box-paths PASS\n";
const SLASH = String.fromCharCode(47);
const WORK = SLASH + "work" + "space";
const HOME = SLASH + "home" + SLASH + "box";
const CURSOR = SLASH + "cur" + "sor";
const QUOTED = "handoff/steps/tests/step-f3c-b2s/handback-paths.py";

function tempParent(): string {
  const named = process.env.TMPDIR;
  if (named === undefined || named.length === 0) {
    throw new Error("TMPDIR must be set; this test does not use the system temp folder");
  }
  return named;
}

function withTemp(fn: (dir: string) => void): void {
  const dir = mkdtempSync(join(tempParent(), "checks-box-"));
  try {
    fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function run(args: readonly string[]): { code: number; out: string } {
  const result = spawnSync(process.execPath, ["tools/checks/box-paths.ts", ...args], { cwd: ROOT, encoding: "utf8" });
  if (result.status === null) {
    throw new Error(result.stderr);
  }
  return { code: result.status, out: result.stdout };
}

function hitLine(file: string, line: number, text: string): string {
  return `${file}:${String(line)}: ${text}`;
}

test("a clean doc passes", () => {
  withTemp((dir) => {
    const file = join(dir, "clean.md");
    writeFileSync(file, "Hello.\nNo planted path here.\n");
    const got = run([file]);
    assert.equal(got.code, 0);
    assert.equal(got.out, PASS);
  });
});

test("one planted path of each kind fails with that path and line", () => {
  withTemp((dir) => {
    const file = join(dir, "planted.txt");
    writeFileSync(file, `clean\n${WORK}\n${HOME} more\nsee ${CURSOR} then ${WORK}\n`);
    const got = run([file]);
    assert.equal(got.code, 1);
    assert.equal(got.out, ["box-paths FAIL (4)", hitLine(file, 2, WORK), hitLine(file, 3, HOME), hitLine(file, 4, CURSOR), hitLine(file, 4, WORK), ""].join("\n"));
  });
});

test("a folder scans text files in subfolders and skips a non-text file", () => {
  withTemp((dir) => {
    const sub = join(dir, "sub");
    mkdirSync(sub);
    const top = join(dir, "a.txt");
    const csv = join(dir, "note.csv");
    const nested = join(sub, "b.md");
    const bin = join(sub, "c.bin");
    writeFileSync(top, `${WORK}\n`);
    writeFileSync(csv, `${CURSOR}\n`);
    writeFileSync(nested, `${HOME}\n`);
    writeFileSync(bin, `${WORK}\n${HOME}\n${CURSOR}\n`);
    const got = run([dir]);
    assert.equal(got.code, 1);
    assert.equal(got.out, ["box-paths FAIL (3)", hitLine(top, 1, WORK), hitLine(csv, 1, CURSOR), hitLine(nested, 1, HOME), ""].join("\n"));
  });
});

test("no argument, an unknown flag, or a bare allow flag prints usage and exits 2", () => {
  const none = run([]);
  const flag = run(["--nope"]);
  const bare = run(["--allow"]);
  assert.equal(none.code, 2);
  assert.equal(none.out, USAGE);
  assert.equal(flag.code, 2);
  assert.equal(flag.out, USAGE);
  assert.equal(bare.code, 2);
  assert.equal(bare.out, USAGE);
});

test("the checked file's bytes and mode are unchanged", () => {
  withTemp((dir) => {
    const file = join(dir, "kept.txt");
    const body = Buffer.from(`note ${WORK}\n`, "utf8");
    writeFileSync(file, body);
    chmodSync(file, 0o640);
    const before = readFileSync(file);
    const mode = lstatSync(file).mode;
    const got = run([file]);
    assert.equal(got.code, 1);
    assert.deepEqual(readFileSync(file), before);
    assert.equal(lstatSync(file).mode, mode);
  });
});

test("a checker that quotes a pattern is a hit unless that path is allowed", () => {
  const hit = run([QUOTED]);
  assert.equal(hit.code, 1);
  const lines = hit.out.split("\n");
  assert.equal(lines[0], "box-paths FAIL (2)");
  assert.ok(lines.some((line) => line.startsWith(`${QUOTED}:`) && line.endsWith(`: ${WORK}`)));
  assert.ok(lines.some((line) => line.startsWith(`${QUOTED}:`) && line.endsWith(`: ${CURSOR}`)));
  assert.equal(lines.some((line) => line.endsWith(`: ${HOME}`)), false);
  const ok = run([QUOTED, "--allow", QUOTED]);
  assert.equal(ok.code, 0);
  assert.equal(ok.out, PASS);
});

test("a missing path exits 2 and a symlink is not followed", () => {
  const missing = run([join(tempParent(), "checks-box-absent")]);
  assert.equal(missing.code, 2);
  assert.equal(missing.out, USAGE);
  withTemp((dir) => {
    const real = join(dir, "real.txt");
    const link = join(dir, "link.txt");
    writeFileSync(real, `${WORK}\n`);
    symlinkSync(real, link);
    const only = run([link]);
    assert.equal(only.code, 0);
    assert.equal(only.out, PASS);
    const both = run([dir]);
    assert.equal(both.code, 1);
    assert.equal(both.out, ["box-paths FAIL (1)", hitLine(real, 1, WORK), ""].join("\n"));
  });
});
