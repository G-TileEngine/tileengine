import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { chmodSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const BOX_HIT = String.fromCharCode(47) + "work" + "space";
const sha = (s: string | Buffer): string => createHash("sha256").update(s).digest("hex");
const linesOf = (s: string): number => s.length === 0 ? 0 : s.split("\n").length - (s.endsWith("\n") ? 1 : 0);
function withTemp(fn: (dir: string) => void): void {
  const dir = mkdtempSync(join(assert.ok(process.env.TMPDIR) === undefined ? String(process.env.TMPDIR) : "", "checks-kp-"));
  try {
    fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
function run(args: readonly string[]): { code: number; out: string; err: string } {
  const r = spawnSync(process.execPath, ["tools/checks/kit-presend.ts", ...args], { cwd: ROOT, encoding: "utf8" });
  assert.notEqual(r.status, null, r.stderr);
  return { code: Number(r.status), out: r.stdout, err: r.stderr };
}
function makeKit(dir: string, guideBody: string, pasteExtra = "", mode = 0o444): { kit: string; guide: string; paste: string } {
  const kit = join(dir, "kit");
  mkdirSync(kit, { mode: 0o755 });
  const [itemPath, guide, paste, sumsPath] = ["item.txt", "guide.md", "paste.txt", "SHA256SUMS"].map((n) => join(kit, n)) as [string, string, string, string];
  const pasteBody = `Guide: guide.md (${String(linesOf(guideBody))} lines, sha256 ${sha(guideBody)})\n${pasteExtra}`;
  const entries: readonly [string, string][] = [[itemPath, "line1\nline2\n"], [guide, guideBody], [paste, pasteBody], [sumsPath, `${sha("line1\nline2\n")}  item.txt\n${sha(guideBody)}  guide.md\n${sha(pasteBody)}  paste.txt\n`]];
  for (const [p, body] of entries) writeFileSync(p, body);
  for (const [p] of entries) chmodSync(p, mode);
  chmodSync(kit, 0o755);
  return { kit, guide, paste };
}
test("F3c-b2s r7c kit on main passes lock and lint", () => {
  withTemp((dir) => {
    const guide = "docs/maker/steps/step-f3c-b2s.md";
    const text = readFileSync(join(ROOT, guide), "utf8");
    const paste = join(dir, "paste.txt");
    writeFileSync(paste, `Guide: ${guide} (${String(linesOf(text))} lines, sha256 ${sha(text)})\nBase: 61c1e8228aaeb3b7b0544762c8b164083ed0a55e\n`);
    const got = run(["--kit", "handoff/steps/tests/step-f3c-b2s", "--guide", guide, "--paste", paste, "--file-mode", "644"]);
    assert.equal(got.code, 0, got.out);
    assert.ok(got.out.startsWith("kit-presend PASS\n") && got.out.includes(sha(text)));
  });
});
test("lock fails on changed sum, 644 mode, wrong paste sha, wrong line count, and cap", () => {
  withTemp((dir) => {
    const k = makeKit(dir, "# Guide\nstep-size: 420\n", `bad ${"a".repeat(64)}\nGuide: guide.md (99 lines)\n`, 0o644);
    writeFileSync(join(k.kit, "item.txt"), "tampered\n");
    const got = run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste]);
    assert.equal(got.code, 1);
    for (const re of [/lock: sha256 mismatch item\.txt/, /lock: file mode .* is 644 want 444/, /lock: paste sha256 unresolved/, /lock: paste line count guide\.md quoted 99/, /lock: quoted step-size 420 exceeds cap 400/]) assert.match(got.out, re);
  });
});
test("lint fails on box path, CEO line missing via, stale L cite, Rule 8, Law 12, Law 13", () => {
  withTemp((dir) => {
    const guide = "Path " + BOX_HIT + "/x\nCEO decision: raise cap\nSee item.txt:99\n```ts\nconst a = 1; const b = 2;\nconst c = (undefined as number | undefined) ?? 5;\nsetInterval(() => {}, 10);\n```\n";
    const k = makeKit(dir, guide);
    const got = run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste]);
    assert.equal(got.code, 1);
    for (const re of [/lint: box-path/, /lint: missing credit/, /lint: stale line cite item\.txt:99/, /lint: rule8/, /lint: law12/, /lint: law13/]) assert.match(got.out, re);
  });
});
test("smoke passes on stable script and fails on flake", () => {
  withTemp((dir) => {
    const k = makeKit(dir, "# Clean\n");
    const [okScript, flag, flake] = [join(dir, "ok.mjs"), join(dir, "seen"), join(dir, "flake.mjs")];
    writeFileSync(okScript, "console.log(\"SMOKE PASS\");\n");
    assert.equal(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--smoke", okScript]).code, 0);
    writeFileSync(flake, `import { existsSync, writeFileSync } from "node:fs";\nif (existsSync(${JSON.stringify(flag)})) process.exit(1);\nwriteFileSync(${JSON.stringify(flag)}, "1");\n`);
    const bad = run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--smoke", flake]);
    assert.equal(bad.code, 1);
    assert.match(bad.out, /smoke: flake/);
  });
});
test("pages and regressions catch flat R4 board, maker-only config, and report by name", () => {
  withTemp((dir) => {
    const k = makeKit(dir, "# Clean\n");
    const [good, flat, cfgOk, cfgBad, cfgMaker, regFile] = ["good.html", "flat.html", "ok.json", "bad.json", "mk.json", "reg.json"].map((n) => join(dir, n)) as [string, string, string, string, string, string];
    const files: readonly [string, string][] = [[good, `<canvas id="board" width="40" height="40"></canvas><script>const g=board.getContext("2d");g.fillStyle="#111";g.fillRect(0,0,40,40);g.fillStyle="#0ff";g.fillRect(5,5,20,20);</script>`], [flat, `<canvas id="board" width="40" height="40" style="background:#222"></canvas>`], [cfgOk, JSON.stringify([{ name: "standalone", path: good }])], [cfgBad, JSON.stringify([{ name: "standalone", path: flat }])], [cfgMaker, JSON.stringify([{ name: "maker", kind: "maker", path: good }])], [regFile, JSON.stringify([{ name: "r4-blank-board", page: flat, check: "non-empty-board" }])]];
    for (const [p, b] of files) writeFileSync(p, b);
    assert.match(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--pages", cfgMaker]).out, /maker Test alone does not count/);
    if (!process.env.PLAYWRIGHT_CORE) return;
    assert.equal(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--pages", cfgOk]).code, 0);
    assert.match(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--pages", cfgBad]).out, /pages: standalone: #board is empty or flat/);
    assert.match(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--regressions", regFile]).out, /regressions: r4-blank-board/);
  });
});
test("usage error exits 2 and checked files remain read-only", () => {
  assert.equal(run([]).code, 2);
  assert.equal(run(["--nope", "1"]).code, 2);
  withTemp((dir) => {
    const k = makeKit(dir, "# Clean\n");
    const [before, mode] = [readFileSync(k.guide), lstatSync(k.guide).mode];
    assert.equal(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste]).code, 0);
    assert.deepEqual(readFileSync(k.guide), before);
    assert.equal(lstatSync(k.guide).mode, mode);
  });
});
test("bad page inputs fail with tagged reasons and keep earlier lock reasons", () => {
  withTemp((dir) => {
    const k = makeKit(dir, "# Clean\n");
    chmodSync(join(k.kit, "item.txt"), 0o644);
    const noboard = join(dir, "noboard.html");
    const good = join(dir, "good.html");
    writeFileSync(noboard, "<p>no board here</p>");
    writeFileSync(good, "<canvas id=\"board\" width=\"40\" height=\"40\"></canvas>");
    const cases: readonly [string, string, readonly RegExp[], boolean][] = [
      ["--pages", JSON.stringify([{ name: "standalone", path: join(dir, "no-such.html") }]), [/pages: standalone: missing page/], false],
      ["--pages", "{not json", [/pages: .* is not a JSON array/], false],
      ["--regressions", JSON.stringify({ name: "standalone" }), [/regressions: .* is not a JSON array/], false],
      ["--regressions", JSON.stringify([{ name: "unknown-check-entry", page: good, check: "hidden-sprites" }]), [/regressions: unknown-check-entry: unknown check hidden-sprites/], false],
      ["--pages", JSON.stringify([{ name: "standalone", path: noboard }]), [/pages: standalone: #board is empty or flat colour/], true],
      ["--regressions", JSON.stringify([{ name: "absent-selector", page: good, check: "selector-visible", selector: "#nope" }]), [/regressions: absent-selector: selector #nope not visible/], true],
    ];
    for (const [flag, body, res, chrome] of cases) {
      if (chrome && !process.env.PLAYWRIGHT_CORE) continue;
      const file = join(dir, "case.json");
      writeFileSync(file, body);
      const got = run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, flag, file]);
      assert.equal(got.code, 1, got.out + got.err);
      assert.match(got.out, /lock: file mode .* is 644 want 444/);
      for (const re of res) assert.match(got.out, re);
      assert.equal(/Timeout|ENOENT|SyntaxError|TypeError/.test(got.err), false, got.err);
    }
  });
});
