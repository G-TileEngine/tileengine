// step-f6b colour chips smoke (EA kit): each of the 8 colour chips recolours the stamp in the Effects preview, the ability Effect row preview and Test;
// outlined and hit-white pieces render in the ability preview; the chip row shows 8 chips in two rows of 4; loops, page errors, small targets and overflow are checked.
// Usage: PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f6b/smoke-f6b.mjs <worktree> [port] [shot dir]
// Runs at 390x844, 360x800, and 390x844 with prefers-reduced-motion: reduce. Prints ok/FAIL lines and SMOKE PASS or SMOKE FAIL.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core";
const req = createRequire(PW.endsWith("/") ? PW : PW + "/"), { chromium } = req(PW.endsWith("/") ? PW + "index.js" : PW + "/index.js");
const [, , WT, PORT = "18995", SHOTS = ""] = process.argv;
if (!WT) { console.error("usage: node smoke-f6b.mjs <worktree> [port] [shot dir]"); process.exit(2); }
const root = resolve(WT), { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f6b-smoke-")); build(www, "0".repeat(40), root, true);
if (SHOTS !== "") mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8" };
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
const addr = srv.address(), origin = "http://127.0.0.1:" + (typeof addr === "object" && addr !== null ? addr.port : PORT);
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log((ok ? "ok   " : "FAIL ") + name + ": " + detail); };
const browser = await chromium.launch({ executablePath: process.env.CHROME, headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const tap = async (page, act) => { const node = page.locator('[data-act="' + act + '"]').first(); await node.waitFor({ timeout: 15000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) throw new Error("no " + act); await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); };
const press = async (page, name) => { const btn = page.getByRole("button", { name }).first(); await btn.waitFor({ timeout: 15000 }); await btn.scrollIntoViewIfNeeded(); const box = await btn.boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); };
const CHIPS = ["grass", "dirt", "stone", "water", "fire", "frost", "holy", "venom"];
/** Law 12: each chip's middle stop, index (length - 1) >> 1, the colour a tinted stamp takes. */
const MIDDLE = { grass: "72,102,36", dirt: "144,99,56", stone: "86,86,92", water: "42,93,138", fire: "232,118,42", frost: "34,112,178", holy: "200,138,44", venom: "60,132,36" };
const YELLOW = "246,192,74", SPARK = "effect_01JDF5DEM00000000000000001", ARCHER = "unit_01JDAN00000000000000000002", LINE = "setup_01JDAT00000000000000000005";
const BOARD = new Set(["26,34,51", "60,122,58", "208,208,208", "36,74,34", "200,224,200"]);
const loops = (page) => page.evaluate(async () => { const a = window.__raf; await new Promise((ok) => setTimeout(ok, 600)); return window.__raf - a; });
/** Preview canvas colour counts over about 3 s (two loops of the 1.6 s sample cast). */
const previewColours = (page) => page.evaluate(async () => {
  const c = document.querySelector("canvas[data-fx]");
  if (!c) return null;
  await c.scrollIntoView({ block: "center" });
  const g = c.getContext("2d"), counts = {};
  for (let k = 0; k < 60; k++) {
    const d = g.getImageData(0, 0, c.width, c.height).data;
    for (let i = 0; i < d.length; i += 4) { const key = d[i] + "," + d[i + 1] + "," + d[i + 2]; counts[key] = (counts[key] ?? 0) + 1; }
    await new Promise((ok) => setTimeout(ok, 50));
  }
  return counts;
});
const stampOf = (counts) => { if (counts === null) return "no canvas"; const rest = Object.entries(counts).filter(([k]) => !BOARD.has(k)).sort((a, b) => b[1] - a[1]); return rest.length === 0 ? "none" : rest[0][0]; };
const layout = (page) => page.evaluate(() => {
  const chips = [...document.querySelectorAll('.chip-row [data-act^="k:pick:tint_ramp:"]')];
  const all = [...document.querySelectorAll('[data-act^="k:pick:tint_ramp:"]')].map((b) => b.getAttribute("data-act").split(":").pop());
  const rows = new Set(chips.map((b) => Math.round(b.getBoundingClientRect().top))).size;
  const small = chips.filter((b) => { const r = b.getBoundingClientRect(); return r.height < 44 || r.width < 44; }).length;
  const cut = chips.filter((b) => b.scrollWidth > b.clientWidth).length;
  const wide = document.documentElement.scrollWidth > window.innerWidth;
  const tiny = [...document.querySelectorAll("button, [role=button]")].filter((b) => { const r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44); }).map((b) => (b.getAttribute("data-act") ?? b.textContent.trim()).slice(0, 30));
  return { all, rows, small, cut, wide, tiny };
});
const closeSheets = async (page) => { for (const a of ["e:close", "a:shut", "a:close", "u:back", "m:close"]) if (await page.locator('[data-act="' + a + '"]').count()) await tap(page, a); };
const startDemo = async (page) => { await page.goto(origin + "/maker/", { waitUntil: "load" }); await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); await page.waitForFunction(() => document.querySelectorAll(".cell").length > 0, null, { timeout: 15000 }); };
const newPage = async (width, height, reduce) => {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, colorScheme: "light", reducedMotion: reduce ? "reduce" : "no-preference" });
  await ctx.addInitScript(() => { window.__raf = 0; const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (cb) => { window.__raf += 1; return raf(cb); }; });
  const page = await ctx.newPage(); const errs = []; page.on("pageerror", (e) => errs.push(String(e)));
  return { ctx, page, errs };
};
const CHANGED = async (shots) => {
  const load = async (b64) => { const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode(); const c = new OffscreenCanvas(img.width, img.height), g = c.getContext("2d"); g.drawImage(img, 0, 0); return g.getImageData(0, 0, img.width, img.height).data; };
  const frames = []; for (const s of shots) frames.push(await load(s));
  const ref = frames[frames.length - 1], counts = {};
  for (const f of frames.slice(0, -1)) for (let i = 0; i < f.length; i += 4) if (f[i] !== ref[i] || f[i + 1] !== ref[i + 1] || f[i + 2] !== ref[i + 2]) { const key = f[i] + "," + f[i + 1] + "," + f[i + 2]; counts[key] = (counts[key] ?? 0) + 1; }
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
};
/** Cast the Archer's spell in Test and return the colours that changed on screen while the stamp showed, plus the stamp looks the scene drew. */
const castColours = async (page) => {
  await press(page, "Test");
  await page.waitForFunction(() => window.__play !== undefined && window.__link !== undefined, null, { timeout: 15000 });
  await page.waitForTimeout(1500);
  await page.evaluate((archer) => {
    const m = window.__play, all = m.world.units.all(), me = all.find((u) => u.unitId === archer), foe = all.find((u) => u.side !== me.side && u.alive);
    m.world.units.moveTo(me.id, { c: foe.at.c, r: foe.at.r + 2 }, "move");
    m.intend({ type: "SelectUnit", unitId: me.id }); m.choose("spell");
    window.__at = m.aims[0] ?? foe.at;
  }, ARCHER);
  await page.waitForTimeout(800);
  const shots = [];
  await page.evaluate(() => { const m = window.__play; m.intend({ type: "TargetCell", at: window.__at }); m.intend({ type: "TargetCell", at: window.__at }); m.sync(); });
  const looks = new Set();
  for (let k = 0; k < 16; k++) {
    shots.push((await page.screenshot()).toString("base64"));
    for (const l of await page.evaluate(() => { const m = window.__play, link = window.__link, rs = link.scene(m.scene(), { tMs: m.world.clock.now(), stepMs: m.world.clock.stepMs }); return [...rs.overlays, ...rs.standing].filter((o) => String(o.sheet?.id ?? "").startsWith("play:fx")).map((o) => o.look ?? "-"); })) looks.add(l);
    await page.waitForTimeout(40);
  }
  return { changed: await page.evaluate(CHANGED, shots), looks: [...looks] };
};
const rgb = (k) => k.split(",").map(Number);
const blueOf = (ch) => ch.filter(([k]) => { const [r, g, b] = rgb(k); return b > r + 40 && b > g + 20; }).reduce((a, [, n]) => a + n, 0);
const yellowOf = (ch) => ch.filter(([k]) => { const [r, g, b] = rgb(k); return r > 200 && g > 170 && b < 130; }).reduce((a, [, n]) => a + n, 0);
try {
  const run = async (width, height, reduce) => {
    const tag = width + (reduce ? " reduce" : "");
    const A = await newPage(width, height, reduce), page = A.page;
    const shot = async (name) => { if (SHOTS !== "") await page.screenshot({ path: join(SHOTS, "f6b-" + name + "-" + tag.replace(" ", "-") + ".png") }); };
    const step = async (name, fn) => { try { const d = await fn(); check(name + " @" + tag, A.errs.length === 0, A.errs.length === 0 ? (d ?? "ok") : A.errs.join(" | ")); } catch (e) { check(name + " @" + tag, false, String(e && e.message ? e.message : e).replace(/\s+/g, " ").slice(0, 400) + (A.errs.length ? " | page errors: " + A.errs.join(" | ") : "")); } };
    await startDemo(page);
    const seen = {};
    await step("1 Effects chip row: the 8 chips with a ramp, no rock or bloom, two rows of 4, each at least 44 px, no cut label, no overflow", async () => {
      await tap(page, "m:menu"); await tap(page, "m:effects"); await tap(page, "e:open:" + SPARK);
      await page.waitForSelector('[data-sheet="effect"] canvas[data-fx]', { timeout: 15000 });
      const l = await layout(page);
      await shot("chips");
      if (JSON.stringify([...l.all].sort()) !== JSON.stringify([...CHIPS].sort()) || l.rows !== 2 || l.small !== 0 || l.cut !== 0 || l.wide) throw new Error(JSON.stringify(l));
      return JSON.stringify(l);
    });
    await step("2 Effects preview: Archer spark with no chip keeps the plain yellow stamp", async () => {
      const s = stampOf(await previewColours(page));
      if (s !== YELLOW) throw new Error("stamp " + s);
      return "stamp " + s;
    });
    await step("3 Effects preview: each of the 8 chips recolours the stamp to its middle stop; all 8 differ from each other and from yellow", async () => {
      for (const k of CHIPS) {
        await tap(page, "k:pick:tint_ramp:" + k);
        await page.waitForFunction((k) => document.querySelector('[data-act="k:pick:tint_ramp:' + k + '"]')?.getAttribute("aria-pressed") === "true", k, { timeout: 15000 });
        await page.waitForTimeout(300);
        seen[k] = stampOf(await previewColours(page));
        if (k === "frost") await shot("frost");
      }
      await tap(page, "k:pick:tint_ramp:frost");
      await page.waitForTimeout(300);
      const vals = CHIPS.map((k) => seen[k]), wrong = CHIPS.filter((k) => seen[k] !== MIDDLE[k]);
      if (wrong.length > 0 || new Set(vals).size !== 8 || vals.includes(YELLOW)) throw new Error(JSON.stringify(seen));
      return JSON.stringify(seen);
    });
    await step("4 ability Effect row preview: Line Shot with Archer spark set to Frost shows the frost middle stop", async () => {
      await closeSheets(page);
      await tap(page, "m:menu"); await tap(page, "m:units"); await tap(page, "u:open:" + ARCHER); await tap(page, "a:open:" + LINE);
      await page.waitForSelector("canvas[data-fx]", { timeout: 15000 });
      const picked = await page.evaluate((id) => document.querySelector('[data-act="a:fx:' + id + '"]')?.getAttribute("aria-pressed"), SPARK);
      const s = stampOf(await previewColours(page));
      await shot("ability-frost");
      if (picked !== "true" || s !== MIDDLE.frost) throw new Error(JSON.stringify({ picked, stamp: s }));
      return "Archer spark picked, stamp " + s;
    });
    await step("5 ability Effect row preview: None plays Line Shot's own look, with hit-white and outlined pieces drawn", async () => {
      await tap(page, "a:fx:none"); await page.waitForTimeout(300);
      const counts = await previewColours(page);
      const white = counts === null ? 0 : (counts["255,255,255"] ?? 0);
      const dark = counts === null ? 0 : (counts["184,64,28"] ?? 0);
      await shot("ability-none");
      await tap(page, "a:fx:" + SPARK); await page.waitForTimeout(300);
      if (!(white > 0) || (!reduce && !(dark > 0))) throw new Error(JSON.stringify({ white, dark }));
      return "hit-white px " + white + ", outline px (#b8401c) " + dark;
    });
    await step("6 back to the map: 0 preview loops, 0 preview canvases", async () => {
      await closeSheets(page);
      const n = await loops(page), c = await page.evaluate(() => document.querySelectorAll("canvas[data-fx]").length);
      if (n !== 0 || c !== 0) throw new Error("rAF " + n + " canvases " + c);
      return "rAF 0, canvases 0";
    });
    await step("7 Test: the Archer's Line Shot with Archer spark set to Frost draws the frost stamp, not yellow", async () => {
      const r = await castColours(page);
      await shot("test-frost");
      const blue = blueOf(r.changed), yel = yellowOf(r.changed);
      if (!r.looks.includes("tn#2270b2") || !(blue > 0) || yel > 0) throw new Error(JSON.stringify({ ...r, blue, yel }));
      return JSON.stringify({ looks: r.looks, blue, yel, top: r.changed.slice(0, 3) });
    });
    check("page errors @" + tag, A.errs.length === 0, String(A.errs.length));
    await A.ctx.close();
    const B = await newPage(width, height, reduce);
    await startDemo(B.page);
    try {
      const r = await castColours(B.page);
      if (SHOTS !== "") await B.page.screenshot({ path: join(SHOTS, "f6b-test-neutral-" + tag.replace(" ", "-") + ".png") });
      const yel = yellowOf(r.changed), tinted = r.looks.some((l) => l.startsWith("tn#"));
      check("8 Test: a fresh demo (Archer spark with no chip) keeps the plain yellow stamp @" + tag, B.errs.length === 0 && !tinted && yel > 0, JSON.stringify({ looks: r.looks, yel, top: r.changed.slice(0, 3), errs: B.errs }));
    } catch (e) { check("8 Test: a fresh demo (Archer spark with no chip) keeps the plain yellow stamp @" + tag, false, String(e && e.message ? e.message : e).slice(0, 300)); }
    await B.ctx.close();
  };
  await run(390, 844, false); await run(360, 800, false); await run(390, 844, true);
  if (bad === 0) console.log("SMOKE PASS"); else { console.log("SMOKE FAIL"); process.exitCode = 1; }
} finally { await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true }); }
