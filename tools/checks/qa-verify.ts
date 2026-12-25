/** Check C: hand-run QA verifier for publish, PR hand-back, phone trial tables and play-stage pixels. */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstatSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { collectHits } from "./box-paths.ts";
import { type PixelConfig, readJsonObj, runPixelProof } from "./pixel-proof.ts";
import { EXIT_FAIL, EXIT_PASS, EXIT_USAGE, printResult, printUsage, REASONS_TAIL } from "./report.ts";

export const CHECK = "qa-verify";
export const USAGE = "<publish|pr|phone|pixels> [flags]";
const CFG = { pagesRef: "origin/gh-pages", maxP95: 8.3, maxDropPct: 1, hzTol: 3, minSha: 7, maxBuf: 64 * 1024 * 1024, tmp: "/tmp", noreply: "noreply", floorPath: "tests/FLOOR", blockPrefix: "block-", empty: "", zero: 0 } as const;
const MANIFESTS = ["build.json", "trial.json"] as const;
const EMPTY_HITS: readonly { path: string; line: number; text: string }[] = [];
const BOOL_FLAGS = new Set(["skip-green"]);
const PIXEL_FLAGS = new Set(["served", "shots", "config", "query"]);
const HTTP_RE = /^https?:\/\//i;
const HANDBACK_RE = /^handback\/[^/]+\/r\d+\//;
type GitOut = { ok: boolean; out: string; buf: Buffer };
type ExpectSet = { name: string; browser?: string; expectedHz?: number; maxP95?: number; maxDropPct?: number; reportOnlyP95?: boolean };
const sha256 = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");
const shaMatch = (a: string, e: string): boolean => e.trim().length >= CFG.minSha && a.trim().toLowerCase().startsWith(e.trim().toLowerCase());
const need = (ok: boolean, msg: string, out: string[]): number => (ok ? out.length : out.push(msg));
const tryRead = (p: string): string | null => {
  try { return readFileSync(p, "utf8"); } catch { return null; }
};
const tryJson = (s: string): Record<string, unknown> | null => {
  try {
    const v = JSON.parse(s) as unknown;
    return v !== null && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
  } catch { return null; }
};
const isDir = (p: string): boolean => {
  try { return lstatSync(p).isDirectory(); } catch { return false; }
};
const gitRun = (args: readonly string[], cwd: string): GitOut => {
  const r = spawnSync("git", [...args], { cwd, maxBuffer: CFG.maxBuf });
  const buf = r.stdout instanceof Buffer ? r.stdout : Buffer.alloc(CFG.zero);
  return { ok: r.status === CFG.zero, out: buf.toString("utf8").trim(), buf };
};
const gitLines = (args: readonly string[], cwd: string): string[] => gitRun(args, cwd).out.split("\n").filter(Boolean);
export function parseFlags(argv: readonly string[]): Map<string, string> | null {
  const flags = new Map<string, string>();
  for (let i = CFG.zero; i < argv.length; i += 1) {
    const tok = argv[i];
    if (tok === undefined || !tok.startsWith("--")) return null;
    const key = tok.slice(2);
    if (BOOL_FLAGS.has(key)) {
      flags.set(key, "1");
      continue;
    }
    const val = argv[i + 1];
    if (val === undefined || val.startsWith("--")) return null;
    flags.set(key, val);
    i += 1;
  }
  return flags;
}
function checkManifests(hashes: ReadonlyMap<string, string>, rawMap: ReadonlyMap<string, Buffer>, commit: string, reasons: string[]): void {
  const merged = new Map<string, string>();
  for (const name of MANIFESTS) {
    const raw = rawMap.get(name);
    if (raw === undefined) continue;
    const parsed = tryJson(raw.toString("utf8"));
    if (parsed === null) {
      reasons.push(`publish: invalid JSON in ${name}`);
      continue;
    }
    const seen = typeof parsed["commit"] === "string" ? parsed["commit"] : CFG.empty;
    need(shaMatch(seen, commit), `publish: ${name} commit ${seen || "missing"} != ${commit}`, reasons);
    const files = parsed["files"];
    if (files === null || typeof files !== "object" || Array.isArray(files)) continue;
    for (const [k, v] of Object.entries(files as Record<string, unknown>)) {
      if (typeof v !== "string") continue;
      merged.set(k, v);
    }
  }
  for (const [k, v] of merged) need(hashes.get(k) === v.toLowerCase(), `publish: manifest sha256 mismatch for ${k}`, reasons);
}
async function loadServed(isHttp: boolean, served: string, rel: string, reasons: string[]): Promise<Buffer | null> {
  try {
    if (!isHttp) return readFileSync(join(served, rel));
    const res = await fetch(`${served.replace(/\/+$/, CFG.empty)}/${rel}?cb=${String(Date.now())}`);
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    reasons.push(`publish: HTTP ${res.status} for ${rel}`);
  } catch {
    reasons.push(`publish: ${isHttp ? "fetch failed" : "served file missing"}: ${rel}`);
  }
  return null;
}
export async function runPublish(flags: ReadonlyMap<string, string>): Promise<number> {
  const [commit, rawFolder, served] = [flags.get("commit"), flags.get("folder"), flags.get("served")];
  const expectedCount = flags.get("count") !== undefined ? Number(flags.get("count")) : Number.NaN;
  if (!commit || !rawFolder || !served || !Number.isInteger(expectedCount) || expectedCount < CFG.zero) return printUsage(CHECK, USAGE);
  const [folder, pagesRef, cwd] = [rawFolder.replace(/^\/+|\/+$/g, CFG.empty), flags.get("pages-ref") ?? CFG.pagesRef, flags.get("cwd") ?? process.cwd()];
  const listed = gitRun(["ls-tree", "-r", "--name-only", pagesRef, "--", folder], cwd);
  if (!listed.ok) return printResult(CHECK, [`publish: cannot list ${folder} at ${pagesRef}`], REASONS_TAIL);
  const prefix = `${folder}/`;
  const relPaths = listed.out.split("\n").filter((p) => p.startsWith(prefix)).map((p) => p.slice(prefix.length));
  const reasons: string[] = [];
  need(relPaths.length === expectedCount, `publish: file count ${relPaths.length} != expected ${expectedCount}`, reasons);
  const diffRes = gitRun(["diff", "--name-only", `${pagesRef}^`, pagesRef], cwd);
  const touched = (diffRes.ok ? diffRes.out : gitRun(["diff-tree", "--no-commit-id", "--name-only", "-r", pagesRef], cwd).out).split("\n").filter(Boolean);
  for (const p of touched) need(p.startsWith(prefix), `publish: commit touched outside ${prefix}: ${p}`, reasons);
  const isHttp = HTTP_RE.test(served);
  if (!isHttp) {
    if (!isDir(served)) return printResult(CHECK, [`publish: served folder not found: ${served}`], REASONS_TAIL);
    const relSet = new Set(relPaths);
    for (const ent of readdirSync(served, { recursive: true, withFileTypes: true })) {
      if (!ent.isFile()) continue;
      const lf = relative(served, join(ent.parentPath, ent.name)).replace(/\\/g, "/");
      need(relSet.has(lf), `publish: extra served file not in ${pagesRef}: ${lf}`, reasons);
    }
  }
  const [hashes, rawMap] = [new Map<string, string>(), new Map<string, Buffer>()];
  for (const rel of relPaths) {
    const gitBlob = gitRun(["show", `${pagesRef}:${prefix}${rel}`], cwd);
    const buf = await loadServed(isHttp, served, rel, reasons);
    if (buf === null) continue;
    const sHash = sha256(buf);
    hashes.set(rel, sHash);
    if (rel === MANIFESTS[0] || rel === MANIFESTS[1]) {
      rawMap.set(rel, buf);
    }
    need(gitBlob.ok && sHash === sha256(gitBlob.buf), `publish: sha256 mismatch for ${rel}`, reasons);
  }
  checkManifests(hashes, rawMap, commit, reasons);
  return printResult(CHECK, reasons, REASONS_TAIL);
}
function parseGuideFiles(text: string): Map<string, string> {
  const map = new Map<string, string>();
  let inFiles = false;
  for (const line of text.split(/\r?\n/)) {
    if (/^##\s+Files\b/i.test(line)) {
      inFiles = true;
      continue;
    }
    if (inFiles && /^##\s+/.test(line)) return map;
    if (!inFiles) continue;
    const m = /^\|\s*`([^`]+)`\s*\|(?:.*\|)?\s*`([0-9a-f]{7,40})`\s*\|/i.exec(line);
    if (m?.[1] === undefined || m[2] === undefined) continue;
    map.set(m[1], m[2].toLowerCase());
  }
  return map;
}
function runGreenWorktree(tmpDir: string, headSha: string, floor: number, cwd: string, reasons: string[]): void {
  const wtDir = join(tmpDir, "wt");
  if (!gitRun(["worktree", "add", "--detach", wtDir, headSha], cwd).ok) {
    reasons.push("pr: git worktree add failed");
    return;
  }
  try {
    if (spawnSync("npm", ["ci", "--silent"], { cwd: wtDir, maxBuffer: CFG.maxBuf }).status !== CFG.zero) {
      reasons.push("pr: npm ci failed");
      return;
    }
    const gr = spawnSync("npm", ["run", "green"], { cwd: wtDir, encoding: "utf8", maxBuffer: CFG.maxBuf });
    const passed = Number(/pass\s+(\d+)/i.exec(gr.stdout)?.[1] ?? CFG.zero);
    need(gr.status === CFG.zero && passed >= floor, `pr: npm run green failed (status ${String(gr.status)}, pass ${passed} < floor ${floor})`, reasons);
  } finally {
    gitRun(["worktree", "remove", "--force", wtDir], cwd);
  }
}
export function runPr(flags: ReadonlyMap<string, string>): number {
  const [branch, base, guide, outDoc] = [flags.get("branch"), flags.get("base"), flags.get("guide"), flags.get("out")];
  const floorArg = flags.get("floor") !== undefined ? Number(flags.get("floor")) : null;
  if (!branch || !base || !guide || (floorArg !== null && (!Number.isInteger(floorArg) || floorArg < CFG.zero))) return printUsage(CHECK, USAGE);
  const cwd = flags.get("cwd") ?? process.cwd();
  const guideText = tryRead(guide);
  if (guideText === null) return printResult(CHECK, [`pr: guide not found: ${guide}`], REASONS_TAIL);
  const [baseRev, headRev] = [gitRun(["rev-parse", "--verify", `${base}^{commit}`], cwd), gitRun(["rev-parse", "--verify", `${branch}^{commit}`], cwd)];
  if (!baseRev.ok || !headRev.ok) return printResult(CHECK, [`pr: cannot resolve refs ${base}..${branch}`], REASONS_TAIL);
  const [reasons, gates]: [string[], { name: string; ok: boolean }[]] = [[], []];
  const mark = (name: string, before: number): number => gates.push({ name, ok: reasons.length === before });
  const filesTable = parseGuideFiles(guideText);
  need(filesTable.size > CFG.zero, `pr: no Files table found in ${guide}`, reasons);
  const range = `${baseRev.out}..${headRev.out}`;
  let b = reasons.length;
  const merges = gitRun(["rev-list", "--merges", range], cwd);
  need(merges.ok && merges.out.length === CFG.zero, "pr: non-linear history (merge commits present)", reasons);
  mark("linear-history", b);
  b = reasons.length;
  for (const e of gitLines(["log", "--format=%ae", range], cwd)) need(e.toLowerCase().includes(CFG.noreply), `pr: non-noreply author: ${e}`, reasons);
  mark("noreply-authors", b);
  const changed = gitLines(["diff", "--name-only", range], cwd);
  const hbFiles = changed.filter((p) => HANDBACK_RE.test(p));
  b = reasons.length;
  for (const p of changed) need(HANDBACK_RE.test(p) || filesTable.has(p), `pr: changed file outside Files table: ${p}`, reasons);
  mark("changed-files", b);
  b = reasons.length;
  for (const [p, expected] of filesTable) need(shaMatch(gitRun(["rev-parse", `${headRev.out}:${p}`], cwd).out, expected), `pr: blob mismatch for ${p}`, reasons);
  mark("files-blobs", b);
  b = reasons.length;
  const hbPath = hbFiles.find((p) => p.endsWith("/HANDBACK.md"));
  if (hbPath === undefined) {
    reasons.push("pr: missing handback/<step>/r<N>/HANDBACK.md");
  } else {
    const hbText = gitRun(["show", `${headRev.out}:${hbPath}`], cwd).out;
    const [cHead, cTree] = [/(?:Head commit|Tip|Code head):?\s*`?([0-9a-f]{7,40})`?/i.exec(hbText)?.[1], /Tree:?\s*`?([0-9a-f]{7,40})`?/i.exec(hbText)?.[1]];
    const [parent, tipTree] = [gitRun(["rev-parse", "--verify", `${headRev.out}^^{commit}`], cwd), gitRun(["rev-parse", `${headRev.out}^{tree}`], cwd).out];
    const pTree = parent.ok ? gitRun(["rev-parse", `${parent.out}^{tree}`], cwd).out : CFG.empty;
    need(!cHead || shaMatch(headRev.out, cHead) || (parent.ok && shaMatch(parent.out, cHead)), `pr: HANDBACK claimed head ${cHead ?? CFG.empty} mismatches branch`, reasons);
    need(!cTree || shaMatch(tipTree, cTree) || (pTree.length > CFG.zero && shaMatch(pTree, cTree)), `pr: HANDBACK claimed tree ${cTree ?? CFG.empty} mismatches branch`, reasons);
  }
  mark("handback", b);
  const tmpDir = mkdtempSync(join(process.env["TMPDIR"] ?? CFG.tmp, "qa-verify-pr-"));
  try {
    b = reasons.length;
    for (const hf of hbFiles) writeFileSync(join(tmpDir, hf.replace(/\//g, "_")), gitRun(["show", `${headRev.out}:${hf}`], cwd).buf);
    writeFileSync(join(tmpDir, "branch.diff.txt"), gitRun(["diff", range], cwd).buf);
    const hits = collectHits([tmpDir]);
    need(hits !== null, "pr: box-paths check failed", reasons);
    for (const h of hits ?? EMPTY_HITS) reasons.push(`pr: box-paths: ${h.path}:${h.line}: ${h.text}`);
    mark("box-paths", b);
    if (!flags.has("skip-green")) {
      b = reasons.length;
      const floorRes = gitRun(["show", `${headRev.out}:${CFG.floorPath}`], cwd);
      runGreenWorktree(tmpDir, headRev.out, floorArg ?? (floorRes.ok ? Number(floorRes.out.trim()) : CFG.zero), cwd, reasons);
      mark("green", b);
    }
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
  if (outDoc !== undefined) {
    const tail = reasons.length > CFG.zero ? [CFG.empty, "## Reasons", ...reasons.map((r) => `- ${r}`)] : [];
    const lines = [`# QA PR check: ${branch}`, CFG.empty, `**Verdict: ${reasons.length === CFG.zero ? "PASS" : "FAIL"}**`, CFG.empty, "| Gate | Result |", "| --- | --- |", ...gates.map((g) => `| ${g.name} | ${g.ok ? "PASS" : "FAIL"} |`), ...tail];
    writeFileSync(outDoc, `${lines.join("\n")}\n`, "utf8");
  }
  return printResult(CHECK, reasons, REASONS_TAIL);
}
export function runPhone(flags: ReadonlyMap<string, string>): number {
  const [inPath, expectPath] = [flags.get("in"), flags.get("expect")];
  if (!inPath || !expectPath) return printUsage(CHECK, USAGE);
  const [inText, expectRaw] = [tryRead(inPath), tryRead(expectPath)];
  if (inText === null) return printResult(CHECK, [`phone: input file not found: ${inPath}`], REASONS_TAIL);
  if (expectRaw === null) return printResult(CHECK, [`phone: expect file not found: ${expectPath}`], REASONS_TAIL);
  const parsed = tryJson(expectRaw);
  if (parsed === null) return printResult(CHECK, [`phone: invalid JSON in ${expectPath}`], REASONS_TAIL);
  if (!Array.isArray(parsed["sets"]) || parsed["sets"].length === CFG.zero) return printResult(CHECK, ["phone: expect config has no sets"], REASONS_TAIL);
  const sets = parsed["sets"] as ExpectSet[];
  const blocks = inText.split(/^---+$/m).map((b) => b.trim()).filter(Boolean);
  if (blocks.length === CFG.zero) return printResult(CHECK, ["phone: no table blocks found in input"], REASONS_TAIL);
  const reasons: string[] = [];
  const matched = new Set<string>();
  for (let i = CFG.zero; i < blocks.length; i += 1) {
    const blk = blocks[i] ?? CFG.empty;
    const setName = /^Set:\s*(.+)$/im.exec(blk)?.[1]?.trim();
    const exp = setName !== undefined ? sets.find((s) => s.name.toLowerCase() === setName.toLowerCase()) : sets[i] ?? sets[CFG.zero];
    if (exp !== undefined && typeof exp.name === "string") {
      matched.add(exp.name.toLowerCase());
    }
    const fallbackLabel = `${CFG.blockPrefix}${String(i + 1)}`;
    const label = setName ?? exp?.name ?? fallbackLabel;
    if (exp === undefined) {
      reasons.push(`phone: setup: unknown set "${label}"`);
      continue;
    }
    const setupStart = reasons.length;
    const [urlLine, device, header, hzRaw] = [/^URL:\s*(.+)$/im.exec(blk)?.[1]?.trim() ?? CFG.empty, (/^(?:Phone|Device):\s*(.*)$/im.exec(blk)?.[1] ?? CFG.empty).trim(), /^F3c-b2\b.*$/im.exec(blk)?.[0] ?? CFG.empty, /panel\s+[\d.]+\s*ms\s*\((\d+)\s*Hz/i.exec(blk)?.[1]];
    const [panelHz, browser, capHeader] = [hzRaw !== undefined ? Number(hzRaw) : null, /Android WebView/i.test(header) ? "Android WebView" : /\bChrome\b/i.test(header) ? "Chrome" : CFG.empty, (/\bcap\s+(60|off)\b/i.exec(header)?.[1] ?? CFG.empty).toLowerCase()];
    need(!/[?&]hold=1\b/i.test(urlLine) && !/[?&]hold=1\b/i.test(header), `phone: setup: ${label}: table from ?hold=1 load must be discarded`, reasons);
    need(device.length > CFG.zero, `phone: setup: ${label}: missing phone/device name`, reasons);
    need(exp.browser === undefined || browser.toLowerCase().includes(exp.browser.toLowerCase()), `phone: setup: ${label}: browser "${browser || "missing"}" != expected "${exp.browser ?? CFG.empty}"`, reasons);
    need(exp.expectedHz === undefined || (panelHz !== null && Math.abs(panelHz - exp.expectedHz) <= CFG.hzTol), `phone: setup: ${label}: panel ${panelHz === null ? "missing" : String(panelHz)} Hz != expected ${String(exp.expectedHz)} Hz`, reasons);
    const urlCap60 = /[?&]cap=60\b/i.test(urlLine);
    need(!urlCap60 || capHeader === "60", `phone: setup: ${label}: URL has ?cap=60 but header says cap ${capHeader || "missing"}`, reasons);
    need(urlCap60 || capHeader !== "60", `phone: setup: ${label}: header says cap 60 without ?cap=60 in URL`, reasons);
    if (reasons.length > setupStart) continue;
    const [maxP95, maxDropPct] = [exp.maxP95 ?? CFG.maxP95, exp.maxDropPct ?? CFG.maxDropPct];
    let rowCount = CFG.zero;
    for (const line of blk.split(/\r?\n/)) {
      const m = /^(still|pan|zoom|floor)\s+(\d+)\s*\|.*?\bp95\s+([\d.]+).*?\bdropped\s+(\d+)\/(\d+)/i.exec(line.trim());
      if (m?.[1] === undefined || m[3] === undefined || m[4] === undefined || m[5] === undefined) continue;
      rowCount += 1;
      const [cond, p95, dropped, frames] = [m[1].toLowerCase(), Number(m[3]), Number(m[4]), Number(m[5])];
      need(exp.reportOnlyP95 === true || p95 <= maxP95, `phone: gate: ${label} ${cond}: frame p95 ${p95} > ${maxP95}`, reasons);
      need(frames === CFG.zero || dropped * 100 <= maxDropPct * frames, `phone: gate: ${label} ${cond}: dropped ${dropped}/${frames} > ${maxDropPct}%`, reasons);
    }
    need(rowCount > CFG.zero, `phone: ${label}: no performance rows found`, reasons);
  }
  for (const s of sets) {
    if (typeof s.name === "string" && !matched.has(s.name.toLowerCase())) {
      reasons.push(`phone: setup: missing expected set ${s.name}`);
    }
  }
  return printResult(CHECK, reasons, REASONS_TAIL);
}

function parsePixelArgs(argv: readonly string[]): { served: string | undefined; shots: string | undefined; config: string | undefined; queries: string[]; verbose: boolean } | null {
  const out = { served: undefined as string | undefined, shots: undefined as string | undefined, config: undefined as string | undefined, queries: [] as string[], verbose: false };
  for (let i = CFG.zero; i < argv.length; i += 1) {
    const tok = argv[i];
    if (tok === "--verbose") {
      out.verbose = true;
      continue;
    }
    if (tok === undefined || !tok.startsWith("--")) return null;
    const key = tok.slice(2);
    const val = argv[i + 1];
    if (!PIXEL_FLAGS.has(key) || val === undefined || val.startsWith("--")) return null;
    if (key === "query") {
      out.queries.push(val);
    } else if (key === "served") {
      out.served = val;
    } else if (key === "shots") {
      out.shots = val;
    } else {
      out.config = val;
    }
    i += 1;
  }
  return out.served === undefined && out.shots === undefined && out.config === undefined ? null : out;
}
export async function runPixels(argv: readonly string[]): Promise<number> {
  const parsed = parsePixelArgs(argv);
  if (parsed === null) return printUsage(CHECK, USAGE);
  let cfg: PixelConfig = {};
  if (parsed.config !== undefined) {
    const loaded = readJsonObj(parsed.config);
    if (!loaded.ok) return printResult(CHECK, [`pixels: ${loaded.err}`], REASONS_TAIL);
    cfg = loaded.value as PixelConfig;
  }
  const merged: PixelConfig = { ...cfg, ...(parsed.served !== undefined ? { page: parsed.served } : {}), ...(parsed.shots !== undefined ? { shots: parsed.shots } : {}), ...(parsed.queries.length > CFG.zero ? { queries: parsed.queries } : {}), ...(parsed.verbose ? { verbose: true } : {}) };
  if (merged.page === undefined && merged.shots === undefined) return printResult(CHECK, ["pixels: config names no page and no shots"], REASONS_TAIL);
  if (merged.queries !== undefined && !Array.isArray(merged.queries)) return printResult(CHECK, ["pixels: queries is not an array"], REASONS_TAIL);
  const reasons: string[] = [];
  try {
    for (const reason of await runPixelProof(merged)) reasons.push(`pixels: ${reason}`);
  } catch (err) {
    reasons.push(`pixels: ${err instanceof Error ? err.message : String(err)}`);
  }
  return printResult(CHECK, reasons, REASONS_TAIL);
}
export async function runCheck(argv: readonly string[]): Promise<number> {
  const [sub, ...rest] = argv;
  if (sub === "pixels") return runPixels(rest);
  const flags = parseFlags(rest);
  if (flags === null) return printUsage(CHECK, USAGE);
  if (sub === "publish") return runPublish(flags);
  if (sub === "pr") return runPr(flags);
  if (sub === "phone") return runPhone(flags);
  return printUsage(CHECK, USAGE);
}
if (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1]) {
  runCheck(process.argv.slice(2)).then((c) => (process.exitCode = c), () => (process.exitCode = EXIT_FAIL));
}
export { EXIT_FAIL, EXIT_PASS, EXIT_USAGE };
