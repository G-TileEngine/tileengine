import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { createServer as createNetServer } from "node:net";
import { basename, dirname, extname, join, normalize, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { hunks, law12, rule8, rule8Hunk } from "../../scripts/check-diff.ts";
import { collectHits } from "./box-paths.ts";
import { type PixelConfig, readJsonObj, runMakerUi, runPixelProof } from "./pixel-proof.ts";
import { EXIT_PASS, printResult, printUsage, REASONS_TAIL } from "./report.ts";
export const CHECK = "kit-presend";
const USAGE = "--kit <dir> --paste <file> --guide <file> [--cap 400] [--file-mode 444] [--dir-mode 755] [--credit <csv>] [--smoke <script>] [--pages <json>] [--regressions <json>] [--pixels <json>] [--ui <json>] [--out <dir>]";
const FLAGS = new Set(["--kit", "--paste", "--guide", "--cap", "--file-mode", "--dir-mode", "--credit", "--smoke", "--pages", "--regressions", "--pixels", "--ui", "--out"]);
const DEF = { cap: 400, fileMode: 0o444, dirMode: 0o755, mask: 0o777, tol: 2, waitMs: 350, zero: 0, empty: "", root: "/", sel: "#board", pw: "playwright-core", mime: "application/octet-stream", vp: { width: 360, height: 800 }, credits: ["via CoS", "via Chief Of Staff", "via Chief of Staff"], noMatch: [] as readonly string[], noHits: [] as readonly { path: string; line: number; text: string }[] } as const;
const MIME: Record<string, string> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".wasm": "application/wasm" };
export type ParsedArgs = { kit: string; paste: string; guide: string; cap: number; fileMode: number; dirMode: number; credits: string[]; smoke: string | undefined; pages: string | undefined; regressions: string | undefined; pixels: string | undefined; ui: string | undefined; out: string | undefined };
type Locked = { rel: string; full: string; sha: string; lines: number };
type PwPage = { on: (e: string, cb: (a: unknown) => void) => void; goto: (u: string, o: Record<string, unknown>) => Promise<void>; waitForTimeout: (ms: number) => Promise<void>; locator: (s: string) => { count: () => Promise<number>; first: () => { boundingBox: (o?: { timeout: number }) => Promise<{ x: number; y: number; width: number; height: number } | null> } }; screenshot: (o: Record<string, unknown>) => Promise<Buffer>; evaluate: <T>(fn: (arg: { b64: string; tol: number }) => Promise<T>, arg: { b64: string; tol: number }) => Promise<T> };
const sha256 = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");
const countLines = (s: string): number => s.length === 0 ? 0 : s.split("\n").length - (s.endsWith("\n") ? 1 : 0);
const add = (out: string[], ok: boolean, msg: string): void => {
  if (!ok) return;
  out.push(msg);
};
const isDirSafe = (p: string): boolean => {
  try {
    return lstatSync(p).isDirectory();
  } catch {
    return false;
  }
};
function readSafe(p: string): Buffer | null {
  try {
    return readFileSync(p);
  } catch {
    return null;
  }
}
export function parseArgs(argv: readonly string[]): ParsedArgs | null {
  const opts = new Map<string, string>();
  for (let i = 0; i < argv.length; i += 2) {
    const [flag, val] = [argv[i], argv[i + 1]];
    if (flag === undefined || val === undefined || !FLAGS.has(flag) || val.startsWith("--")) return null;
    opts.set(flag, val);
  }
  const [kit, paste, guide] = [opts.get("--kit"), opts.get("--paste"), opts.get("--guide")];
  const cap = opts.has("--cap") ? Number.parseInt(opts.get("--cap") ?? DEF.empty, 10) : DEF.cap;
  const fileMode = opts.has("--file-mode") ? Number.parseInt(opts.get("--file-mode") ?? DEF.empty, 8) : DEF.fileMode;
  const dirMode = opts.has("--dir-mode") ? Number.parseInt(opts.get("--dir-mode") ?? DEF.empty, 8) : DEF.dirMode;
  const credits = opts.has("--credit") ? (opts.get("--credit") ?? DEF.empty).split(",").map((s) => s.trim()).filter(Boolean) : [...DEF.credits];
  if (!kit || !paste || !guide || !Number.isFinite(cap) || cap <= 0 || Number.isNaN(fileMode) || Number.isNaN(dirMode)) return null;
  return { kit, paste, guide, cap, fileMode, dirMode, credits, smoke: opts.get("--smoke"), pages: opts.get("--pages"), regressions: opts.get("--regressions"), pixels: opts.get("--pixels"), ui: opts.get("--ui"), out: opts.get("--out") };
}
function walkModes(dir: string, fileMode: number, dirMode: number, reasons: string[]): void {
  const gotDir = lstatSync(dir).mode & DEF.mask;
  add(reasons, gotDir !== dirMode, `lock: dir mode ${dir} is ${gotDir.toString(8)} want ${dirMode.toString(8)}`);
  for (const ent of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const full = join(dir, ent.name);
    if (ent.isDirectory()) {
      walkModes(full, fileMode, dirMode, reasons);
      continue;
    }
    if (!ent.isFile()) continue;
    add(reasons, (lstatSync(full).mode & DEF.mask) !== fileMode, `lock: file mode ${full} is ${(lstatSync(full).mode & DEF.mask).toString(8)} want ${fileMode.toString(8)}`);
  }
}
function checkLock(args: ParsedArgs, guideBuf: Buffer, pasteBuf: Buffer, reasons: string[]): Map<string, Locked> {
  const locked = new Map<string, Locked>();
  const sumsBuf = readSafe(join(args.kit, "SHA256SUMS"));
  const valid = new Set<string>([sha256(guideBuf), sha256(pasteBuf)]);
  add(reasons, sumsBuf === null, `lock: missing ${join(args.kit, "SHA256SUMS")}`);
  if (sumsBuf !== null) {
    valid.add(sha256(sumsBuf));
    for (const raw of sumsBuf.toString("utf8").split("\n").filter((l) => l.trim().length > 0)) {
      const m = /^([0-9a-f]{64})  (.+)$/.exec(raw);
      const buf = m?.[2] !== undefined ? readSafe(join(args.kit, m[2])) : null;
      add(reasons, m === null, `lock: bad SHA256SUMS line: ${raw}`);
      add(reasons, m !== null && buf === null, `lock: missing file ${m?.[2] ?? DEF.empty}`);
      if (m?.[1] === undefined || m[2] === undefined || buf === null) continue;
      const got = sha256(buf);
      add(reasons, got !== m[1], `lock: sha256 mismatch ${m[2]}`);
      valid.add(got);
      locked.set(m[2], { rel: m[2], full: join(args.kit, m[2]), sha: got, lines: countLines(buf.toString("utf8")) });
    }
  }
  walkModes(args.kit, args.fileMode, args.dirMode, reasons);
  const [pasteText, guideText] = [pasteBuf.toString("utf8"), guideBuf.toString("utf8")];
  for (const s of new Set(pasteText.match(/\b[0-9a-f]{64}\b/g) ?? DEF.noMatch)) add(reasons, !valid.has(s), `lock: paste sha256 unresolved ${s}`);
  for (const s of new Set(pasteText.match(/\b[0-9a-f]{40}\b/g) ?? DEF.noMatch)) add(reasons, spawnSync("git", ["cat-file", "-e", s], { stdio: "ignore" }).status !== 0, `lock: paste sha unresolved ${s}`);
  const bySha = new Map<string, number>([[sha256(guideBuf), countLines(guideText)], [sha256(pasteBuf), countLines(pasteText)], ...[...locked.values()].map((e): [string, number] => [e.sha, e.lines])]);
  for (const m of pasteText.matchAll(/(\d+)\s+lines,\s*sha256\s+([0-9a-f]{64})/g)) add(reasons, bySha.has(m[2] ?? DEF.empty) && Number.parseInt(m[1] ?? DEF.empty, 10) !== bySha.get(m[2] ?? DEF.empty), `lock: paste line count quoted ${m[1] ?? DEF.empty} actual ${String(bySha.get(m[2] ?? DEF.empty))}`);
  for (const m of pasteText.matchAll(/([\w./-]+\.(?:md|txt|ts|mjs|py|json|sh))\b[^\n]{0,60}?\((\d+)\s+lines\b/g)) {
    const actual = (m[1] ?? DEF.empty).endsWith(basename(args.guide)) ? countLines(guideText) : (locked.get(m[1] ?? DEF.empty) ?? [...locked.values()].find((e) => basename(e.rel) === basename(m[1] ?? DEF.empty)))?.lines;
    add(reasons, actual !== undefined && Number.parseInt(m[2] ?? DEF.empty, 10) !== actual, `lock: paste line count ${m[1] ?? DEF.empty} quoted ${m[2] ?? DEF.empty} actual ${String(actual)}`);
  }
  for (const m of guideText.matchAll(/```diff\n([\s\S]*?)```/g)) {
    let [diffLines, skip] = [0, false];
    for (const line of (m[1] ?? DEF.empty).split("\n")) {
      skip = line.startsWith("+++ b/") ? line.startsWith("+++ b/handback/") || line === "+++ b/package-lock.json" : skip;
      diffLines += !skip && (line.startsWith("+") || line.startsWith("-")) && !line.startsWith("+++") && !line.startsWith("---") ? 1 : 0;
    }
    add(reasons, diffLines > args.cap, `lock: guide diff ${String(diffLines)} lines exceeds cap ${String(args.cap)}`);
  }
  for (const m of `${guideText.replace(/```[\s\S]*?```/g, DEF.empty)}\n${pasteText}`.matchAll(/step-size:\s*(\d+)\b/g)) add(reasons, Number.parseInt(m[1] ?? DEF.empty, 10) > args.cap, `lock: quoted step-size ${m[1] ?? DEF.empty} exceeds cap ${String(args.cap)}`);
  return locked;
}
function checkLint(args: ParsedArgs, guideText: string, pasteText: string, locked: Map<string, Locked>, reasons: string[]): void {
  const hits = collectHits([args.guide, args.paste]);
  add(reasons, hits === null, "lint: could not read guide or paste for box-paths");
  for (const h of hits ?? DEF.noHits) reasons.push(`lint: box-path ${h.path}:${String(h.line)}: ${h.text}`);
  const ceoRe = /\bCEO(?:'s)?\s+(?:[\w-]+\s+)?(?:decision|ruling|approved|direction)\b/i;
  const credits = args.credits.map((c) => c.toLowerCase());
  const lockedList = [...locked.values()];
  for (const [label, text] of [[args.guide, guideText], [args.paste, pasteText]] as const) {
    for (const [i, line] of text.split("\n").entries()) {
      add(reasons, ceoRe.test(line) && !/\(CEO\s+ruling\s+\d/i.test(line) && !credits.some((c) => line.toLowerCase().includes(c)), `lint: missing credit ${label}:${String(i + 1)}`);
      for (const e of lockedList) {
        const name = basename(e.rel);
        if (!line.includes(name)) continue;
        const esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        for (const sm of line.matchAll(new RegExp(`${esc}[^\\n]{0,40}sha256\\s+\x60?([0-9a-f]{64})`, "g"))) add(reasons, sm[1] !== e.sha, `lint: stale sha256 ${name} at ${label}:${String(i + 1)}`);
        for (const lm of line.matchAll(new RegExp(`${esc}(?:\\s+L|:)(\\d+)\\b`, "g"))) add(reasons, Number.parseInt(lm[1] ?? DEF.empty, 10) < 1 || Number.parseInt(lm[1] ?? DEF.empty, 10) > e.lines, `lint: stale line cite ${name}:${lm[1] ?? DEF.empty} (max ${String(e.lines)}) at ${label}:${String(i + 1)}`);
      }
    }
  }
  const law13Re = /\b(?:setInterval\s*\(|while\s*\(\s*true\s*\))/;
  for (const fm of guideText.matchAll(/```(diff|ts|typescript)\n([\s\S]*?)```/g)) {
    const body = fm[2] ?? DEF.empty;
    if (fm[1] === "diff") {
      for (const h of hunks(body).filter((x) => x.file.endsWith(".ts"))) {
        for (const r of rule8Hunk(h.minus, h.plus)) reasons.push(`lint: rule8 ${h.file}: ${r}`);
        for (const n of law12(h.plus.join("\n"))) reasons.push(`lint: law12 ${h.file}:+${String(n)}`);
        add(reasons, h.plus.some((l) => law13Re.test(l)), `lint: law13 unbounded loop/timer in ${h.file}`);
      }
      continue;
    }
    for (const [i, line] of body.split("\n").entries()) add(reasons, rule8(line).length > 0, `lint: rule8 ${args.guide} block:${String(i + 1)}: ${rule8(line).join(", ")}`);
    for (const n of law12(body)) reasons.push(`lint: law12 ${args.guide} block:${String(n)}`);
    add(reasons, law13Re.test(body), `lint: law13 unbounded loop/timer in ${args.guide}`);
  }
}
const freePort = (): Promise<number> => new Promise((res, rej) => {
  const srv = createNetServer().once("error", rej).listen(DEF.zero, "127.0.0.1", () => {
    const port = (srv.address() as { port: number }).port;
    srv.close(() => res(port));
  });
});
async function checkSmoke(script: string, reasons: string[]): Promise<void> {
  const [p1, p2raw] = [await freePort(), await freePort()];
  const p2 = p2raw === p1 ? p1 + 1 : p2raw;
  const bin = script.endsWith(".sh") ? "sh" : process.execPath;
  const [r1, r2] = [p1, p2].map((p) => spawnSync(bin, [script, process.cwd(), String(p)], { encoding: "utf8" })) as [ReturnType<typeof spawnSync>, ReturnType<typeof spawnSync>];
  const [ok1, ok2] = [r1, r2].map((r) => r.status === 0 && !String(r.stdout).includes("SMOKE FAIL") && !String(r.stderr).includes("SMOKE FAIL"));
  add(reasons, ok1 !== ok2, `smoke: flake between run 1 (port ${String(p1)}) and run 2 (port ${String(p2)})`);
  add(reasons, ok1 === ok2 && !ok1, `smoke: failed both runs (exit ${String(r1.status)})`);
}
async function measureBoard(pagePath: string, query: string | undefined, selector: string): Promise<{ nonEmpty: boolean; visible: boolean; errors: string[]; missing: boolean }> {
  const st = isDirSafe(pagePath) || readSafe(pagePath) !== null ? lstatSync(pagePath) : null;
  if (st === null) return { nonEmpty: false, visible: false, errors: [], missing: true };
  const abs = resolve(st.isDirectory() ? pagePath : dirname(pagePath));
  const srv = createServer((req, res) => {
    const raw = (req.url ?? DEF.root).split("?")[0] ?? DEF.root;
    const full = resolve(abs, normalize(raw === DEF.root ? "index.html" : raw.slice(1)));
    const buf = full.startsWith(abs + sep) || full === abs ? readSafe(full) : null;
    res.writeHead(buf === null ? 404 : 200, { "content-type": MIME[extname(full)] ?? DEF.mime }).end(buf ?? DEF.empty);
  });
  await new Promise<void>((res) => srv.listen(DEF.zero, "127.0.0.1", () => res()));
  const port = (srv.address() as { port: number }).port;
  const pw = process.env.PLAYWRIGHT_CORE ?? DEF.pw;
  const { chromium } = createRequire(pw.endsWith("/") ? pw : `${pw}/`)(pw.endsWith("/") ? `${pw}index.js` : `${pw}/index.js`) as { chromium: { launch: (o: Record<string, unknown>) => Promise<{ newContext: (o: Record<string, unknown>) => Promise<{ newPage: () => Promise<PwPage>; close: () => Promise<void> }>; close: () => Promise<void> }> } };
  const chrome = process.env.CHROME ?? process.env.CHROME_PATH;
  const errors: string[] = [];
  let browser: { close: () => Promise<void> } | undefined;
  try {
    const launched = await chromium.launch(chrome ? { headless: true, executablePath: chrome } : { headless: true });
    browser = launched;
    const ctx = await launched.newContext({ viewport: DEF.vp, hasTouch: true, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => add(errors, (m as { type: () => string }).type() === "error", (m as { text: () => string }).text()));
    await page.goto(`http://127.0.0.1:${String(port)}/${st.isDirectory() ? "index.html" : basename(pagePath)}${query ? `?${query.replace(/^\?/, DEF.empty)}` : DEF.empty}`, { waitUntil: "load" });
    await page.waitForTimeout(DEF.waitMs);
    const loc = page.locator(selector);
    const box = (await loc.count()) === 0 ? null : await loc.first().boundingBox({ timeout: DEF.waitMs });
    const visible = box !== null && box.width > 0 && box.height > 0;
    const png = visible && box !== null ? await page.screenshot({ clip: box }) : null;
    const nonEmpty = png === null ? false : await page.evaluate(async ({ b64, tol }) => {
      const img = Object.assign(new Image(), { src: `data:image/png;base64,${b64}` });
      await img.decode();
      const g = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height }).getContext("2d");
      if (g === null) return false;
      g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, img.width, img.height).data;
      for (let i = 4; i < d.length; i += 4) {
        if (Math.abs(Number(d[i]) - Number(d[0])) > tol || Math.abs(Number(d[i + 1]) - Number(d[1])) > tol || Math.abs(Number(d[i + 2]) - Number(d[2])) > tol) return true;
      }
      return false;
    }, { b64: png.toString("base64"), tol: DEF.tol });
    return { nonEmpty, visible, errors, missing: false };
  } catch {
    return { nonEmpty: false, visible: false, errors, missing: false };
  } finally {
    await browser?.close();
    await new Promise<void>((res) => srv.close(() => res()));
  }
}
function loadJsonArray(path: string, tag: string, reasons: string[]): unknown[] | null {
  const buf = readSafe(path);
  if (buf === null) {
    reasons.push(`${tag}: cannot read ${path}`);
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(buf.toString("utf8"));
    if (Array.isArray(parsed)) return parsed;
  } catch {
    reasons.push(`${tag}: ${path} is not a JSON array`);
    return null;
  }
  reasons.push(`${tag}: ${path} is not a JSON array`);
  return null;
}
async function checkPages(configPath: string, reasons: string[]): Promise<void> {
  const list = loadJsonArray(configPath, "pages", reasons);
  if (list === null) return;
  const specs = list as { name: string; path: string; query?: string; kind?: string }[];
  const ok = specs.length > 0 && specs.some((p) => p.kind !== "maker" && !/\bmaker\b/i.test(String(p.name)));
  add(reasons, !ok, "pages: maker Test alone does not count; include standalone/trial/exported play pages");
  if (!ok) return;
  for (const item of specs) {
    const res = await measureBoard(String(item.path), item.query, DEF.sel);
    add(reasons, res.missing, `pages: ${String(item.name)}: missing page ${String(item.path)}`);
    add(reasons, !res.missing && !res.nonEmpty, `pages: ${String(item.name)}: #board is empty or flat colour`);
  }
}
async function checkRegressions(filePath: string, reasons: string[]): Promise<void> {
  const list = loadJsonArray(filePath, "regressions", reasons);
  if (list === null) return;
  for (const item of list as { name: string; page: string; query?: string; check: string; selector?: string }[]) {
    const known = item.check === "non-empty-board" || item.check === "selector-visible" || item.check === "no-console-errors";
    add(reasons, !known, `regressions: ${String(item.name)}: unknown check ${String(item.check)}`);
    if (!known) continue;
    const sel = item.selector ?? DEF.sel;
    const res = await measureBoard(String(item.page), item.query, sel);
    add(reasons, res.missing, `regressions: ${String(item.name)}: missing page ${String(item.page)}`);
    add(reasons, !res.missing && item.check === "non-empty-board" && !res.nonEmpty, `regressions: ${String(item.name)}: #board is empty or flat`);
    add(reasons, !res.missing && item.check === "selector-visible" && !res.visible, `regressions: ${String(item.name)}: selector ${sel} not visible`);
    add(reasons, !res.missing && item.check === "no-console-errors" && res.errors.length > 0, `regressions: ${String(item.name)}: ${res.errors[0] ?? DEF.empty}`);
  }
}
async function checkPixels(configPath: string, reasons: string[]): Promise<void> {
  const loaded = readJsonObj(configPath);
  if (!loaded.ok) {
    reasons.push(`pixels: ${loaded.err}`);
    return;
  }
  for (const r of await runPixelProof(loaded.value as PixelConfig)) reasons.push(`pixels: ${r}`);
}
export async function runCheck(argv: readonly string[]): Promise<number> {
  const args = parseArgs(argv);
  const [guideBuf, pasteBuf] = args !== null ? [readSafe(args.guide), readSafe(args.paste)] : [null, null];
  if (args === null || guideBuf === null || pasteBuf === null || readSafe(join(args.kit, "SHA256SUMS")) === null && !isDirSafe(args.kit)) return printUsage(CHECK, USAGE);
  const reasons: string[] = [];
  const locked = checkLock(args, guideBuf, pasteBuf, reasons);
  checkLint(args, guideBuf.toString("utf8"), pasteBuf.toString("utf8"), locked, reasons);
  await (args.smoke !== undefined ? checkSmoke(args.smoke, reasons) : Promise.resolve());
  await (args.pages !== undefined ? checkPages(args.pages, reasons) : Promise.resolve());
  await (args.regressions !== undefined ? checkRegressions(args.regressions, reasons) : Promise.resolve());
  await (args.pixels !== undefined ? checkPixels(args.pixels, reasons) : Promise.resolve());
  if (args.ui !== undefined) {
    for (const r of await runMakerUi(args.ui)) reasons.push(`ui: ${r}`);
  }
  const code = printResult(CHECK, reasons, REASONS_TAIL);
  if (code === EXIT_PASS) {
    for (const line of [...[...locked.values()].map((e) => `${e.sha}  ${relative(process.cwd(), e.full)}`), `${sha256(guideBuf)}  ${args.guide}`, `${sha256(pasteBuf)}  ${args.paste}`]) console.log(line);
  }
  return code;
}
if (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1]) {
  void runCheck(process.argv.slice(2)).then((code) => (process.exitCode = code));
}
