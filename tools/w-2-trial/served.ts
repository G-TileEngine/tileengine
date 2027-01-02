import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { analyzeImage, decodePng } from "../checks/pixel-proof.ts";

/** W-2t served check: confirms walking units draw from packed frames at 390x844 DPR 3, 360x800 DPR 3, and 360x800 DPR 1, passes full-bleed pixel-proof (never fullBleed: false), and checks the timing readout. */
const MIME: Readonly<Record<string, string>> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".png": "image/png" };
const VIEWPORTS = [{ name: "390x844-dpr3", width: 390, height: 844, dpr: 3 }, { name: "360x800-dpr3", width: 360, height: 800, dpr: 3 }, { name: "360x800-dpr1", width: 360, height: 800, dpr: 1 }] as const;
const EMPTY = "", ZERO = 0, SLASH = "/", OCTET = "application/octet-stream", DEF_PW = "playwright-core";
type TrialWin = { __w2trial?: { packedFrames: number; draws: () => number; frames: readonly { w: number; h: number }[]; table: () => string } };
const note = (list: string[], bad: boolean, msg: string): void => void (bad ? list.push(msg) : undefined);

export async function runServed(dir: string, shotOut?: string): Promise<{ ok: boolean; reasons: string[]; table: string }> {
  const root = resolve(dir), reasons: string[] = [];
  if (!existsSync(join(root, "trial.json")) || !existsSync(join(root, "index.html"))) return { ok: false, reasons: ["missing trial.json or index.html"], table: EMPTY };
  const server = createServer((req, res) => {
    const clean = (req.url ?? SLASH).split("?")[ZERO] ?? SLASH, rel = normalize(clean === SLASH ? "/index.html" : clean).replace(/^\/+/, EMPTY), full = resolve(root, rel);
    if ((!full.startsWith(`${root}${sep}`) && full !== root) || !existsSync(full)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "content-type": MIME[extname(full)] ?? OCTET }).end(readFileSync(full));
  });
  await new Promise<void>((ok) => server.listen(ZERO, "127.0.0.1", () => ok()));
  const addr = server.address(), port = typeof addr === "object" && addr !== null ? addr.port : ZERO;
  const { chromium } = createRequire(import.meta.url)(process.env["PLAYWRIGHT_CORE"] ?? DEF_PW) as { chromium: { launch: (o: Record<string, unknown>) => Promise<{ newContext: (o: Record<string, unknown>) => Promise<{ newPage: () => Promise<{ on: (e: string, cb: (x: unknown) => void) => void; goto: (u: string, o: Record<string, unknown>) => Promise<void>; waitForTimeout: (ms: number) => Promise<void>; evaluate: <T>(fn: () => T) => Promise<T>; screenshot: (o: Record<string, unknown>) => Promise<Buffer> }>; close: () => Promise<void> }>; close: () => Promise<void> }> } };
  const browser = await chromium.launch({ executablePath: process.env["CHROME"] || undefined, headless: true, args: ["--no-sandbox"] });
  let table = EMPTY;
  try {
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.dpr }), page = await ctx.newPage(), errs: string[] = [];
      page.on("pageerror", (e) => errs.push(String(e)));
      await page.goto(`http://127.0.0.1:${String(port)}/?hold=1`, { waitUntil: "load" });
      await page.waitForTimeout(450);
      const info = await page.evaluate(() => {
        const w = (globalThis as unknown as TrialWin).__w2trial;
        return { packed: w === undefined ? 0 : w.packedFrames, draws: w === undefined ? 0 : w.draws(), has36: (w === undefined ? [] : w.frames).some((f) => f.w === 36 && f.h === 28) };
      });
      note(reasons, errs.length > ZERO, `${vp.name}: pageerror ${errs.join("; ")}`);
      note(reasons, info.packed < 3 || !info.has36 || info.draws < 2, `${vp.name}: packed check failed (${JSON.stringify(info)})`);
      const png = await page.screenshot({ fullPage: false });
      if (shotOut !== undefined) {
        mkdirSync(shotOut, { recursive: true });
        writeFileSync(join(shotOut, `w2t-${vp.name}.png`), png);
      }
      const img = decodePng(png), check = img === null ? null : analyzeImage(img, { fullBleed: true });
      note(reasons, check === null, `${vp.name}: png decode failed`);
      reasons.push(...(check === null ? [] : check.reasons.map((r) => `${vp.name}: ${r}`)));
      await ctx.close();
    }
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 }), page = await ctx.newPage();
    await page.goto(`http://127.0.0.1:${String(port)}/?frames=20&minms=150`, { waitUntil: "load" });
    for (let i = ZERO; i < 40 && table.length === ZERO; i += 1) {
      await page.waitForTimeout(150);
      table = await page.evaluate(() => {
        const w = (globalThis as unknown as TrialWin).__w2trial;
        return w === undefined ? "" : w.table();
      });
    }
    note(reasons, !table.includes("frame p50") || !table.includes("probe p50") || !table.includes("dropped") || !table.includes("setup frames"), `readout missing fields: ${table}`);
    await ctx.close();
  } finally {
    await browser.close();
    server.close();
  }
  return { ok: reasons.length === ZERO, reasons, table };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2], shots = process.argv[3];
  if (dir === undefined) {
    console.error("usage: node tools/w-2-trial/served.ts <built-dir> [shots-out-dir]");
    process.exit(1);
  }
  void runServed(dir, shots).then((res) => {
    console.log(JSON.stringify(res, null, 2));
    process.exitCode = res.ok ? ZERO : 1;
  });
}
