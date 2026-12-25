import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { encodePng } from "../../tools/art-bake/png.ts";
import { analyzeImage, checkCanvasSizing, checkLayout, checkMotion, decodePng, runMakerUi, runPixelProof, type RgbaImage } from "../../tools/checks/pixel-proof.ts";
const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const makePng = (w: number, h: number, fill: (x: number, y: number) => [number, number, number, number]): Buffer => encodePng(w, h, Uint8Array.from({ length: w * h * 4 }, (_, i) => fill(Math.floor(i / 4) % w, Math.floor(i / (4 * w)))[i % 4] as number));
const makeImg = (w: number, h: number, fill: (x: number, y: number) => [number, number, number, number]): RgbaImage => decodePng(makePng(w, h, fill)) as RgbaImage;
function withTemp(fn: (dir: string) => void | Promise<void>): Promise<void> {
  const dir = mkdtempSync(join(assert.ok(process.env.TMPDIR) === undefined ? String(process.env.TMPDIR) : "", "checks-pp-"));
  return Promise.resolve(fn(dir)).finally(() => rmSync(dir, { recursive: true, force: true }));
}
test("PNG decoder & Part 6 planted faults fail by name", () => {
  const clean = makeImg(80, 80, (x, y) => x >= 30 && x < 50 && y >= 30 && y < 50 ? [40, 220, 255, 255] : [60, 70, 80, 255]);
  assert.deepEqual(analyzeImage(clean).reasons, []);
  const underFloor = makeImg(80, 80, () => [60, 70, 80, 255]);
  assert.ok(analyzeImage(underFloor).reasons.some((r) => r.includes("units-above-floor")));
  const sideGutter = makeImg(80, 80, (x, y) => x < 10 ? [16, 20, 32, 255] : x >= 30 && x < 50 && y >= 30 && y < 50 ? [40, 220, 255, 255] : [60, 70, 80, 255]);
  assert.ok(analyzeImage(sideGutter).reasons.some((r) => r.includes("side gutter")));
  const edgeCut = makeImg(80, 80, (x, y) => x < 2 && y >= 30 && y < 50 ? [255, 60, 60, 255] : x >= 30 && x < 50 && y >= 30 && y < 50 ? [40, 220, 255, 255] : [60, 70, 80, 255]);
  assert.ok(analyzeImage(edgeCut).reasons.some((r) => r.includes("edge-cut")));
  assert.ok(checkLayout([{ id: "dmg", x: 10, y: 10, width: 60, height: 24 }, { id: "hp", x: 40, y: 15, width: 60, height: 20 }], { width: 360, height: 800 }).some((r) => r.includes("overlap")));
  assert.match(String(checkCanvasSizing(180, 400, 360, 800)), /canvas-sizing/);
  assert.equal(checkCanvasSizing(360, 800, 360, 800), null);
  const hud = [{ id: "bar", x: 10, y: 10, width: 100, height: 44 }];
  assert.ok(checkMotion(clean, clean, hud, hud).some((r) => r.includes("board changed 0 px")));
  assert.deepEqual(checkMotion(clean, underFloor, hud, hud), []);
});
test("bad inputs and --shots folder emit tagged reasons without crashing", async () => {
  await withTemp(async (dir) => {
    writeFileSync(join(dir, "good.png"), makePng(80, 80, (x, y) => x >= 30 && x < 50 && y >= 30 && y < 50 ? [40, 220, 255, 255] : [60, 70, 80, 255]));
    assert.deepEqual(await runPixelProof({ shots: dir }), []);
    assert.ok((await runPixelProof({ shots: join(dir, "missing") })).some((r) => r.includes("cannot read folder")));
    writeFileSync(join(dir, "bad.json"), "{nope");
    assert.ok((await runMakerUi(join(dir, "bad.json"))).some((r) => r.includes("malformed JSON")));
    assert.ok((await runPixelProof({})).includes("config names no page and no shots"));
    assert.ok((await runPixelProof({ page: dir, queries: "preset=combat-demo" as unknown as string[] })).includes("queries is not an array"));
    const cli = spawnSync("node", ["tools/checks/pixel-proof.ts", "--shots", dir], { cwd: ROOT, encoding: "utf8" });
    assert.equal(cli.status, 0);
    assert.match(cli.stdout, /^pixel-proof PASS/);
  });
});
test("Part 7 planted Maker UI faults fail by name in Chrome", async () => {
  if (!process.env.PLAYWRIGHT_CORE) return;
  await withTemp(async (dir) => {
    const vp = [{ width: 360, height: 800, dpr: 1 }];
    const cases: [string, string, string, boolean][] = [
      ["nested", "<section class='sheet studio'><section class='sheet studio'></section></section>", "nested section.sheet.studio", false],
      ["chip40", "<button class='chip' style='width:40px;height:40px'>X</button>", "tap-target", false],
      ["wheelclick", "<div id='t' style='width:80px;height:80px;margin:80px'></div><div id='w' style='display:none;position:fixed;left:100px;top:100px;width:90px;height:90px'></div><script>let tm;t.ontouchstart=()=>{tm=setTimeout(()=>{w.style.display='block'},200)};t.ontouchend=()=>{clearTimeout(tm);w.style.display='none'};</script>", "wheel closed after finger lift", true],
      ["unfinished", "<div id='t' style='width:80px;height:80px;margin:80px'></div><div id='w' style='display:none;position:fixed;left:100px;top:100px;width:90px;height:90px'><button id='a' style='width:48px;height:48px'>M</button></div><script>let tm;t.ontouchstart=()=>{tm=setTimeout(()=>{w.style.display='block'},200)};t.ontouchend=()=>{clearTimeout(tm)};document.addEventListener('touchstart',(e)=>{if(!t.contains(e.target)&&!w.contains(e.target))w.style.display='none'});</script>", "radial-action: did not finish", true],
    ];
    for (const [name, html, expectErr, hasRad] of cases) {
      const p = join(dir, `${name}.html`);
      writeFileSync(p, `<!doctype html><style>body{margin:0}.sheet.studio{position:fixed;left:0;top:0;width:100vw;height:100vh}</style><body>${html}</body>`);
      const cp = join(dir, `${name}.json`);
      writeFileSync(cp, JSON.stringify({ page: p, viewports: vp, ...(hasRad ? { radial: { holdSelector: "#t", holdMs: 300, wheelSelector: "#w", actionSelector: "#a", doneSelector: "#done" } } : {}) }));
      const errs = await runMakerUi(cp);
      assert.ok(errs.some((e) => e.includes(expectErr)), `${name}: ${errs.join("; ")}`);
    }
    writeFileSync(join(dir, "dock6.html"), "<!doctype html><style>body{margin:0}nav.toolbar.dock6{display:flex;position:fixed;left:0;right:0;bottom:0}nav.toolbar.dock6 button{height:48px}</style><body><nav class='toolbar dock6'><button style='width:48px'>Paint</button><button style='width:90px;margin-left:-20px'>Erase</button></nav></body>");
    writeFileSync(join(dir, "dock6.json"), JSON.stringify({ page: join(dir, "dock6.html"), viewports: vp }));
    assert.ok((await runMakerUi(join(dir, "dock6.json"))).some((e) => e.includes("dock: uneven slot widths")), "dock6 default selector");
  });
});
