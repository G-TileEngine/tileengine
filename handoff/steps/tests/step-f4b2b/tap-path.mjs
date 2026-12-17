// F4b2b Objects tap-path smoke (EA kit): UX Option A, the six details of 17 Dec.
// Usage: PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f4b2b/tap-path.mjs <worktree> [port] [shot dir]
// Runs at 390x844 and 360x800 on a fresh demo project (the ART2 pack: two oaks and the red house).
// Prints "ok"/"FAIL" lines and SMOKE PASS or SMOKE FAIL; with a shot dir it saves the card's shots as <width>-<name>.png.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core";
const req = createRequire(PW.endsWith("/") ? PW : `${PW}/`);
const { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8873", SHOTS = ""] = process.argv;
if (!WT) {
  console.error("usage: node tap-path.mjs <worktree> [port] [shot dir]");
  process.exit(2);
}
const root = resolve(WT);
const { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f4b2b-tap-"));
build(www, "0".repeat(40), root, true);
if (SHOTS !== "") mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8" };
const srv = createServer((rq, rs) => {
  let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0]));
  if (path === "/") path = "/index.html";
  if (path.endsWith("/")) path += "index.html";
  const file = resolve(www, "." + path);
  if (!file.startsWith(www + sep)) {
    rs.writeHead(403);
    rs.end("no");
    return;
  }
  try {
    const body = readFileSync(file);
    rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    rs.end(body);
  } catch {
    rs.writeHead(404);
    rs.end("missing");
  }
});
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
let bad = 0;
const check = (name, ok, detail) => {
  if (!ok) bad += 1;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`);
};
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const tap = async (page, act) => {
  const node = page.locator(`[data-act="${act}"]`).first();
  await node.waitFor({ timeout: 15000 });
  await node.scrollIntoViewIfNeeded({ timeout: 5000 });
  const box = await node.boundingBox();
  if (box === null) throw new Error(`no ${act}`);
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(150);
};
const press = async (page, name) => {
  const btn = page.getByRole("button", { name }).first();
  await btn.waitFor({ timeout: 15000 });
  await btn.click();
  await page.waitForTimeout(100);
};
const HOUSE = "asset_4e35d3f410735c07";
const look = (page) => page.evaluate(() => {
  const ghost = [...document.querySelectorAll(".cell[data-ghost]")].map((c) => `${(c.getAttribute("data-act") ?? "").slice(7)}:${c.getAttribute("data-ghost")}`).sort();
  const dock = document.querySelector(".dock");
  const put = document.querySelector('[data-act="s:put"]');
  const cancel = document.querySelector('.dock [data-act="s:ghost-cancel"]');
  return {
    ghost,
    placed: document.querySelectorAll(".cell[data-obj]").length,
    objCells: [...document.querySelectorAll(".cell[data-obj]")].map((c) => (c.getAttribute("data-act") ?? "").slice(7)).sort().join(" "),
    moving: (document.querySelector(".dock")?.textContent ?? "").includes("Moving object"),
    put: put !== null,
    putH: put === null ? 0 : Math.round(put.getBoundingClientRect().height),
    cancel: cancel !== null,
    cant: dock !== null && (dock.textContent ?? "").includes("Can't stand here"),
    dock: dock === null ? "" : (dock.textContent ?? "").trim(),
    tool: document.querySelector('.toolbar [data-act="s:tool:objects"]')?.getAttribute("aria-pressed") ?? "",
    sheet: document.querySelector('.tool-sheet[data-sheet="objects"] h2')?.textContent ?? "",
  };
});
const fail = (why, got) => {
  throw new Error(`${why} ${JSON.stringify(got)}`);
};
try {
  for (const [width, height] of [[390, 844], [360, 800]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: "light" });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    const shot = async (name) => {
      if (SHOTS !== "") await page.screenshot({ path: join(SHOTS, `${width}-${name}.png`) });
    };
    const row = async (name, fn) => {
      try {
        const detail = await fn();
        check(`${name} @${width}`, errs.length === 0, `${detail}${errs.length === 0 ? "" : ` · ${errs.join(" | ")}`}`);
      } catch (e) {
        check(`${name} @${width}`, false, String(e && e.message ? e.message : e));
      }
    };
    const cell = (c, r) => `s:cell:${c},${r}`;
    await page.goto(`http://127.0.0.1:${PORT}/maker/`, { waitUntil: "load" });
    await press(page, "New project");
    await press(page, "Continue");
    await press(page, "Create");
    await page.waitForSelector(".toolbar");
    const base = await page.locator(".cell[data-obj]").count();
    await row("1 pick house, red tap off the map's edge", async () => {
      await tap(page, "s:tool:objects");
      await tap(page, `s:art:${HOUSE}`);
      await tap(page, cell(5, 1));
      const got = await look(page);
      await shot("01-red");
      if (got.ghost.join() !== "5,1:bad" || !got.cant || got.put || got.placed !== base) fail("want red ghost, Can't stand here, no Place here", got);
      return `ghost ${got.ghost.join()}, "${got.dock}"`;
    });
    await row("2 green tap shows the ghost, nothing placed", async () => {
      await tap(page, cell(1, 1));
      const got = await look(page);
      await shot("02-green");
      if (got.ghost.join() !== "1,1:ok,2,1:ok" || !got.put || got.cant || got.placed !== base) fail("want 2x1 green ghost and Place here", got);
      return `ghost ${got.ghost.join()}, Place here ${got.putH} px tall`;
    });
    await row("3 Place here is at least 44 css px tall", async () => {
      const got = await look(page);
      if (got.putH < 44) fail("Place here too short", got);
      return `${got.putH} px`;
    });
    await row("4 same-tile tap does nothing", async () => {
      await tap(page, cell(1, 1));
      await tap(page, cell(1, 1));
      const got = await look(page);
      if (got.ghost.join() !== "1,1:ok,2,1:ok" || !got.put || got.placed !== base) fail("same tile changed the ghost or placed", got);
      return "ghost unchanged, nothing placed";
    });
    await row("5 different-tile tap moves the ghost", async () => {
      await tap(page, cell(1, 7));
      const got = await look(page);
      if (got.ghost.join() !== "1,7:ok,2,7:ok" || got.placed !== base) fail("ghost did not move", got);
      return `ghost ${got.ghost.join()}`;
    });
    await row("6 Cancel clears the ghost", async () => {
      await tap(page, "s:ghost-cancel");
      const got = await look(page);
      if (got.ghost.length !== 0 || got.put || got.cancel || got.placed !== base) fail("Cancel did not clear", got);
      return "no ghost, no bar";
    });
    await row("7 Place here places, and the ghost clears", async () => {
      await tap(page, cell(1, 1));
      await tap(page, "s:put");
      const got = await look(page);
      await shot("03-placed");
      if (got.placed !== base + 2 || got.ghost.length !== 0 || got.put) fail("place failed or ghost stayed", got);
      return `placed cells ${got.placed}, ghost cleared`;
    });
    await row("8 switching tools clears the ghost", async () => {
      await tap(page, cell(1, 7));
      let got = await look(page);
      if (got.ghost.length === 0) fail("no ghost before switching", got);
      await tap(page, "s:tool:paint");
      await tap(page, "s:tool:objects");
      got = await look(page);
      if (got.ghost.length !== 0 || got.put) fail("tool switch kept the ghost", got);
      return "ghost cleared";
    });
    await row("9 close button clears the ghost", async () => {
      await tap(page, `s:art:${HOUSE}`);
      await tap(page, cell(1, 7));
      let got = await look(page);
      if (got.ghost.length === 0) fail("no ghost before close", got);
      await tap(page, "s:tool:objects");
      got = await look(page);
      if (got.ghost.length !== 0 || got.tool !== "false") fail("close kept the ghost", got);
      return "Objects closed, ghost cleared";
    });
    const slide = async (c, r) => {
      const box = await page.locator(`[data-act="${cell(c, r)}"]`).boundingBox({ timeout: 5000 });
      if (box === null) throw new Error("no cell");
      const x = box.x + box.width / 2, y = box.y + box.height / 2, cdp = await ctx.newCDPSession(page);
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y, id: 1 }] });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x - 12, y, id: 1 }] });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y, id: 1 }] });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await page.waitForTimeout(200);
      await cdp.detach();
    };
    const slowSlide = async (c, r) => {
      const box = await page.locator(`[data-act="${cell(c, r)}"]`).boundingBox({ timeout: 5000 });
      if (box === null) throw new Error("no cell");
      const x = box.x + box.width / 2, y = box.y + box.height / 2, cdp = await ctx.newCDPSession(page);
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y, id: 1 }] });
      await page.waitForTimeout(300);
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y - 14, id: 1 }] });
      await page.waitForTimeout(300);
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y, id: 1 }] });
      await page.waitForTimeout(300);
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await page.waitForTimeout(250);
      await cdp.detach();
    };
    const wiggle = async (c, r) => {
      const box = await page.locator(`[data-act="${cell(c, r)}"]`).boundingBox({ timeout: 5000 });
      if (box === null) throw new Error("no cell");
      const x = box.x + box.width / 2, y = box.y + box.height / 2, cdp = await ctx.newCDPSession(page);
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y, id: 1 }] });
      for (const dy of [-20, -40, -20, 0]) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y + dy, id: 1 }] });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await page.waitForTimeout(200);
      await cdp.detach();
    };
    const drag = async (c, r, dx, dy, second) => {
      const box = await page.locator(`[data-act="${cell(c, r)}"]`).boundingBox({ timeout: 5000 });
      if (box === null) throw new Error("no cell");
      const x = box.x + box.width / 2, y = box.y + box.height / 2;
      const cdp = await ctx.newCDPSession(page);
      const pts = (ox, oy) => (second ? [{ x: x + ox, y: y + oy, id: 1 }, { x: x + ox + 40, y: y + oy, id: 2 }] : [{ x: x + ox, y: y + oy, id: 1 }]);
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: second ? [{ x, y, id: 1 }, { x: x + 40, y, id: 2 }] : [{ x, y, id: 1 }] });
      for (let i = 1; i <= 6; i += 1) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pts((dx * i) / 6, (dy * i) / 6) });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await page.waitForTimeout(200);
      await cdp.detach();
    };
    const clearGhost = async () => {
      if ((await page.locator('[data-act="s:ghost-cancel"]').count()) > 0) await tap(page, "s:ghost-cancel");
    };
    await row("10 pan and pinch do not show or move the ghost", async () => {
      await tap(page, "s:tool:objects");
      await tap(page, `s:art:${HOUSE}`);
      await clearGhost();
      await drag(2, 1, 0, 60, false);
      let got = await look(page);
      if (got.ghost.length !== 0) fail("a pan showed the ghost", got);
      await tap(page, cell(1, 1));
      got = await look(page);
      const before = got.ghost.join();
      if (before === "") fail("clean tap showed no ghost", got);
      await drag(3, 1, 0, 60, false);
      await drag(2, 1, 0, 0, true);
      got = await look(page);
      await shot("04-pan-pinch");
      if (got.ghost.join() !== before || got.placed !== base + 2) fail("pan or pinch moved the ghost", { before, got });
      return `ghost stayed ${before}`;
    });
    await row("10b a there-and-back pan and a 12 px slide out and back that still clicks do not show or move the ghost", async () => {
      await clearGhost();
      await wiggle(2, 1);
      await slide(3, 1);
      let got = await look(page);
      if (got.ghost.length !== 0) fail("a pan or slide showed the ghost", got);
      await tap(page, cell(1, 1));
      const before = (await look(page)).ghost.join();
      await wiggle(3, 1);
      await slide(3, 1);
      got = await look(page);
      if (before === "" || got.ghost.join() !== before) fail("a pan or slide moved the ghost", { before, got });
      await clearGhost();
      return `ghost stayed ${before}`;
    });
    await row("10c a slow 14 px slide out and back over about 900 ms does not show or move the ghost, and does not move an object in Move mode", async () => {
      await clearGhost();
      await slowSlide(3, 1);
      let got = await look(page);
      if (got.ghost.length !== 0 || got.put) fail("a slow slide showed the ghost", got);
      await tap(page, cell(1, 1));
      const before = (await look(page)).ghost.join();
      await slowSlide(4, 1);
      got = await look(page);
      if (before === "" || got.ghost.join() !== before) fail("a slow slide moved the ghost", { before, got });
      await clearGhost();
      await tap(page, "s:tool:objects");
      await tap(page, "s:tool:objects");
      await tap(page, cell(1, 1));
      await tap(page, "s:obj-move");
      const objsBefore = (await look(page)).objCells;
      await slowSlide(4, 1);
      got = await look(page);
      if (got.objCells !== objsBefore || !got.moving) fail("a slow slide moved the object in Move mode", { objsBefore, got });
      await tap(page, "s:move-cancel");
      if ((await look(page)).tool !== "true") await tap(page, "s:tool:objects");
      await tap(page, `s:art:${HOUSE}`);
      return `ghost stayed ${before}; Move kept the object on ${objsBefore}`;
    });
    await row("11 object sheet: nudge pad, Move, Delete, Undo", async () => {
      await clearGhost();
      await tap(page, "s:tool:objects");
      await tap(page, "s:tool:objects");
      await tap(page, cell(1, 1));
      let got = await look(page);
      if (!got.sheet.includes("house")) fail("object sheet did not open", got);
      await tap(page, "s:nudge:r");
      const nudge = await page.locator('.tool-sheet[data-sheet="objects"] .sub').first().textContent();
      await shot("05-sheet");
      if (!String(nudge).includes("Nudge 1, 0")) fail("nudge", nudge);
      await tap(page, "s:obj-move");
      await tap(page, cell(1, 7));
      got = await look(page);
      if (got.placed !== base + 2) fail("move lost an object", got);
      await tap(page, "s:tool:objects");
      await tap(page, "s:tool:objects");
      await tap(page, cell(1, 7));
      await tap(page, "s:obj-delete");
      got = await look(page);
      if (got.placed !== base) fail("delete", got);
      await tap(page, "s:tool:objects");
      await tap(page, "s:undo");
      got = await look(page);
      if (got.placed !== base + 2) fail("undo did not bring the object back", got);
      return `placed-cell marks in the demo: ${base}; nudge "${String(nudge).trim()}", moved, deleted (back to ${base}), undo restored ${got.placed}`;
    });
    await ctx.close();
  }
} finally {
  await browser.close();
  srv.close();
  rmSync(www, { recursive: true, force: true });
}
console.log(bad === 0 ? "SMOKE PASS" : `SMOKE FAIL (${bad})`);
process.exit(bad === 0 ? 0 : 1);
