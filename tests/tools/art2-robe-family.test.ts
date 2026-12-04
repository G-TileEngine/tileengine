import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { BIPED, CELL, joints, mannequin, SK, unitSheet, unitView, VIEWS, type Garment, type Unit, type View } from "../../tools/art-bake/body.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { CLERIC, FOLK, MERCHANT, VILLAGER } from "../../tools/art-bake/recipes/folk.ts";
import { WOLF } from "../../tools/art-bake/recipes/wolf.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";

// From the kit's ref/ref-art2-robe-family.py: each humanoid's idle sheet (front, back, side cells) in the robe family (UX §2, the CEO's 13:23 line).
const PINS: Readonly<Record<string, string>> = {
  knight: "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b",
  archer: "1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f",
  cleric: "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def",
  villager: "7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc",
  merchant: "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b",
};
const SILHOUETTES = "508a558f047424556cf20bbfd4a30539d536fdd183030fd90f59378c7b9393a3";
const SILHOUETTES6 = "35332cb833781991a8573bb2c2ae38110ad1c26245e72b08b6124647b78d3a6b";
// The base's pack PNGs this step leaves alone (sha256 of the file bytes).
const KEPT: Readonly<Record<string, string>> = {
  "wolf-32.png": "d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f",
  "house-red-32.png": "4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c",
  "ground-32.png": "1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94",
  "oak-400-32.png": "07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140",
  "oak-417-32.png": "fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d",
};
// Each humanoid's one tell (UX §2): its rows, none for the Knight.
const TELLS: Readonly<Record<string, readonly string[]>> = { knight: [], archer: ["hood", "hoodtip"], cleric: ["orb"], villager: ["brim", "hat"], merchant: ["pages", "spine", "cover"] };
const FLOATS: Readonly<Record<string, readonly string[]>> = { knight: [], archer: [], cleric: ["orb"], villager: [], merchant: ["pages", "spine", "cover"] };
const COATS = ["surcoat", "cloak", "robe", "tunic", "coat"];
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const steps = (ramp: string): string[] => at(Object.entries(PALETTE.ramps).filter(([n]) => n === ramp.split(":")[0]), 0)[1].map((h) => h.toLowerCase());
const xs = Array.from({ length: CELL.w }, (_v, x) => x);
const ys = Array.from({ length: CELL.h }, (_v, y) => y);
const without = (u: Unit, names: readonly string[], base: readonly string[] = []): Unit => ({ ...u, rows: u.rows.filter((g) => !names.includes(g.name)), rig: { joints, base: (v) => mannequin(v).filter((g) => !base.includes(g.name)) } });
const only = (u: Unit, keep: (g: Garment) => boolean, base: readonly string[]): Unit => ({ ...u, rows: u.rows.filter(keep), rig: { joints, base: (v) => mannequin(v).filter((g) => base.includes(g.name)) } });
const floats = (u: Unit): readonly string[] => at(Object.entries(FLOATS).filter(([n]) => n === u.name), 0)[1];
const coat = (u: Unit): Garment => at(u.rows.filter((g) => COATS.includes(g.name)), 0);

// A 1x cell as hex per pixel ("" when empty).
function cell(u: Unit, view: View): { readonly px: (x: number, y: number) => string; readonly on: (x: number, y: number) => boolean; readonly width: (y: number) => number } {
  const rgba = colourise(unitView(u, view));
  const px = (x: number, y: number): string => (x < 0 || y < 0 || x >= CELL.w || y >= CELL.h || rgba[(y * CELL.w + x) * 4 + 3] === 0 ? "" : hex(rgba, y * CELL.w + x));
  const on = (x: number, y: number): boolean => px(x, y) !== "";
  return { px, on, width: (y) => xs.filter((x) => on(x, y)).length };
}

// The pixels where two renders differ, and whether they form one 8-connected blob.
function diff(a: Unit, b: Unit, view: View): readonly (readonly [number, number])[] {
  const p = cell(a, view);
  const q = cell(b, view);
  return ys.flatMap((y) => xs.filter((x) => p.px(x, y) !== q.px(x, y)).map((x) => [x, y] as const));
}
function blobs(pts: readonly (readonly [number, number])[]): number {
  const left = new Set(pts.map(([x, y]) => `${x},${y}`));
  let n = 0;
  for (const p of pts) {
    if (!left.has(`${p[0]},${p[1]}`)) continue;
    n++;
    const todo = [p];
    left.delete(`${p[0]},${p[1]}`);
    while (todo.length > 0) {
      const [x, y] = at(todo, todo.length - 1);
      todo.pop();
      for (const [dx, dy] of [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]] as const) {
        const k = `${x + dx},${y + dy}`;
        if (!left.has(k)) continue;
        left.delete(k);
        todo.push([x + dx, y + dy]);
      }
    }
  }
  return n;
}

test("the stills hang on the current mannequin: body.ts, skeleton5, each unit's w, source, visor, noMirror and rig unchanged; the robe-family sheets match the ref", () => {
  const body = readFileSync(new URL("../../tools/art-bake/body.ts", import.meta.url));
  assert.equal(createHash("sha1").update(`blob ${body.length}\0`).update(body).digest("hex"), "4977e22cad7ab3a146442c6eca93aadbef3cdef6", "body.ts is the base's blob");
  assert.deepEqual(SK, { THIGH: 6.9, SHIN: 6.9, UPPER: 6.8, FORE: 6.6, HIP_W: 4.4, SH_W: 10.2, ANKLE_Y: 3.2 });
  assert.deepEqual(FOLK.map((u) => [u.name, u.w, u.from, u.skin, u.visor, u.noMirror, u.rig === BIPED]), [
    ["knight", 1, "knight5 (ART1d3)", "skin:4", true, true, true],
    ["archer", 0.9, "new (UX)", "skin:4", false, true, true],
    ["cleric", 0.88, "new (UX)", "skin:4", false, true, true],
    ["villager", 0.82, "boy (ART1d3)", "skin:4", false, false, true],
    ["merchant", 0.95, "farmer (ART1d3)", "skin:4", false, false, true],
  ]);
  for (const u of FOLK) {
    const sheet = unitSheet(u);
    assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PINS[u.name]], u.name);
  }
});

test("UX §2, every view at 1x: one covering garment to the ankles; the mannequin's thighs, shins and arms are hidden under it, and only the feet show below the hem", () => {
  for (const u of FOLK) {
    assert.equal(u.rows.filter((g) => COATS.includes(g.name)).length, 1, `${u.name}: one covering garment`);
    assert.equal(coat(u).layer, "outer", `${u.name}: the garment on the outer layer`);
    assert.ok(u.rows.every((g) => g.layer !== "held"), `${u.name}: nothing held`);
    for (const view of VIEWS) {
      const full = cell(u, view);
      assert.deepEqual(diff(u, without(u, [], ["thigh", "shin"]), view), [], `${u.name} ${view}: no thigh or shin pixel shows`);
      assert.deepEqual(diff(u, without(u, [], ["upper", "fore"]), view), [], `${u.name} ${view}: no arm pixel shows`);
      const bare = cell(without(u, ["boots"], ["foot"]), view);
      const hem = Math.max(...ys.filter((y) => xs.some((x) => bare.on(x, y))));
      assert.ok(hem >= 44 && hem <= 45, `${u.name} ${view}: the hem's last row ${hem}`);
      assert.ok(ys.some((y) => y > hem && xs.some((x) => full.on(x, y))), `${u.name} ${view}: the feet show below the hem`);
    }
  }
});

test("UX's neck rule on every humanoid, front, back and side at 1x: the garment touches the chin, at most 1 px of neck skin, no dark block, no yoke line, and (front, back) an opening no wider than the jaw with shoulders that slope up", () => {
  for (const u of FOLK) {
    const ramp = steps(coat(u).ramp);
    const skin = steps(u.skin);
    for (const view of VIEWS) {
      const bare = without(u, [...floats(u), "quiver", "pauldrons"]);
      const full = cell(bare, view);
      const head = cell(only(u, () => false, ["head"]), view);
      const chin = Math.max(...ys.filter((y) => head.on(17, y) && y < 20)) - 1;
      const jaw = xs.filter((x) => head.on(x, chin));
      assert.equal(chin, 13, `${u.name} ${view}: the chin row`);
      for (const x of jaw) assert.ok(ramp.includes(full.px(x, chin + 1)), `${u.name} ${view}: the garment touches the chin at x ${x}`);
      let neck = 0;
      for (let y = chin + 1; y <= chin + 4; y++) {
        for (let x = 13; x <= 22; x++) neck += skin.includes(full.px(x, y)) ? 1 : 0;
        for (let x = 13; x <= 22; x++) {
          const yoke = full.px(x, y) === at(ramp, 0) && ramp.includes(full.px(x - 1, y)) && ramp.includes(full.px(x + 1, y)) && ramp.slice(1).includes(full.px(x, y - 1));
          assert.equal(yoke, false, `${u.name} ${view}: a second outline inside the garment at (${x}, ${y})`);
        }
      }
      assert.ok(neck <= 1, `${u.name} ${view}: ${neck} px of neck skin under the chin`);
      if (view === "side") continue;
      assert.ok(full.width(chin + 1) <= jaw.length + 2, `${u.name} ${view}: the neckline row is ${full.width(chin + 1)} px for a ${jaw.length} px jaw`);
      for (let y = chin + 2; y <= chin + 3; y++) assert.ok(full.width(y) > full.width(y - 1), `${u.name} ${view}: row ${y} wider than row ${y - 1}`);
    }
  }
});

test("UX §2's tells, one each and not stacked: the Archer's hood, the Villager's pointed hat, the Merchant's book, the Cleric's orb, none for the Knight", () => {
  const names = (u: Unit): string[] => u.rows.map((g) => g.name);
  for (const u of FOLK) {
    const tells = at(Object.entries(TELLS).filter(([n]) => n === u.name), 0)[1];
    assert.ok(tells.every((t) => names(u).includes(t)), `${u.name}: its tell's rows`);
    const others = Object.entries(TELLS).filter(([n]) => n !== u.name).flatMap(([, t]) => t).filter((t) => t !== "brim");
    assert.deepEqual(names(u).filter((n) => others.includes(n)), [], `${u.name}: no other unit's tell`);
  }
  assert.deepEqual(FOLK.map((u) => names(u).filter((n) => ["orb", "pages", "spine", "cover"].includes(n)).length), [0, 0, 1, 0, 9], "one orb (the Cleric), one book (the Merchant)");
});

test("the Villager's magic hat at 1x: a rising point above the skull, wider than the skull at the brim, part of the head's silhouette (not the Archer's hood, not the Merchant's brim)", () => {
  for (const view of VIEWS) {
    const hat = cell(VILLAGER, view);
    const skull = cell(without(VILLAGER, ["brim", "hat"]), view);
    const top = (c: ReturnType<typeof cell>): number => Math.min(...ys.filter((y) => xs.some((x) => c.on(x, y))));
    assert.ok(top(skull) - top(hat) >= 3, `${view}: the hat rises ${top(skull) - top(hat)} rows over the skull`);
    assert.ok(hat.width(top(hat)) <= 3, `${view}: a point, ${hat.width(top(hat))} px at the tip`);
    for (let y = top(hat); y < top(skull); y++) assert.ok(hat.width(y + 1) >= hat.width(y), `${view}: the hat widens down at row ${y + 1}`);
    const brim = Math.max(...ys.filter((y) => y < 12).map((y) => hat.width(y)));
    const head = Math.max(...ys.filter((y) => y < 16).map((y) => skull.width(y)));
    assert.ok(brim > head, `${view}: the brim ${brim} px over a ${head} px skull`);
    assert.ok(brim < Math.max(...ys.filter((y) => y < 12).map((y) => cell(MERCHANT, view).width(y))), `${view}: narrower than the Merchant's brim`);
    assert.equal(blobs(ys.flatMap((y) => xs.filter((x) => hat.on(x, y) && y < 16).map((x) => [x, y] as const))), 1, `${view}: the hat joins the head`);
  }
});

test("the floating book and orb, front, back and side at 1x: one blob each, 1-2 px off the body beside the shoulder, inside the 36 x 48 cell, static rows on existing shapes with no cast and no * joint", () => {
  for (const u of FOLK) {
    const rows = u.rows.filter((g) => floats(u).includes(g.name));
    assert.ok(rows.every((g) => g.layer === "hat" && g.cast !== true && g.face === undefined && g.hole === undefined && (g.shape.k === "line" || (g.shape.k === "ell" && !g.shape.at.endsWith("*")))), `${u.name}: hat-layer rows, no cast, one side`);
    if (rows.length === 0) continue;
    for (const view of VIEWS) {
      const pts = diff(u, without(u, floats(u)), view);
      const body = cell(without(u, floats(u)), view);
      assert.equal(blobs(pts), 1, `${u.name} ${view}: one blob`);
      const bx = pts.map(([x]) => x);
      const by = pts.map(([, y]) => y);
      assert.ok(Math.min(...bx) >= 1 && Math.max(...bx) <= CELL.w - 2 && Math.min(...by) >= 1, `${u.name} ${view}: inside the cell with its outline`);
      assert.ok(Math.min(...by) >= 8 && Math.max(...by) <= 16, `${u.name} ${view}: beside the shoulder, rows ${Math.min(...by)}-${Math.max(...by)}`);
      assert.ok(Math.max(...bx) < 13 || Math.min(...bx) > 22, `${u.name} ${view}: beside the head, not over it`);
      let gap = 99;
      for (const [x, y] of pts) {
        for (const yy of ys) gap = Math.min(gap, ...xs.filter((xx) => body.on(xx, yy)).map((xx) => Math.max(Math.abs(xx - x), Math.abs(yy - y)) - 1));
      }
      assert.ok(gap >= 1 && gap <= 2, `${u.name} ${view}: ${gap} px off the body`);
    }
  }
  for (const view of VIEWS) {
    const book = cell(MERCHANT, view);
    const pts = diff(MERCHANT, without(MERCHANT, floats(MERCHANT)), view);
    const has = (ramp: string, from: number) => (x: number, y: number): boolean => pts.some(([px, py]) => px === x && py === y) && steps(ramp).slice(from).includes(book.px(x, y));
    const page = has("straw:4", 2);
    const cover = has("pants:3", 0);
    const pages = pts.filter(([x, y]) => page(x, y));
    assert.ok(pages.length >= 12 && pts.filter(([x, y]) => cover(x, y)).length >= 12, `${view}: light pages and a dark cover`);
    assert.ok(pts.some(([x, y]) => cover(x, y) && page(x - 1, y) && page(x + 1, y)), `${view}: a dark spine between two pages`);
    assert.ok(pages.every(([x, y]) => ys.some((yy) => yy > y && cover(x, yy))), `${view}: the cover under every page`);
    const top = Math.min(...pages.map(([, y]) => y));
    const tops = pages.filter(([, y]) => y === top).map(([x]) => x);
    assert.ok(Math.max(...tops) - Math.min(...tops) + 1 > tops.length, `${view}: the two pages rise apart at the top (not one rectangle)`);
  }
  for (const view of VIEWS) {
    const orb = cell(CLERIC, view);
    const pts = diff(CLERIC, without(CLERIC, ["orb"]), view);
    assert.ok(pts.length >= 17 && pts.every(([x, y]) => steps("glow").includes(orb.px(x, y))), `${view}: the orb a lit glow circle, not a plus (UX look r4 §2, B)`);
  }
});

test("palette: each humanoid at most 16 colours (the Cleric 18, for its glow:2 orb only), from palette.json's ramps; folk.ts names ramps and holds no colour literal", () => {
  const all = new Set(Object.values(PALETTE.ramps).flatMap((r) => r.map((h) => h.toLowerCase())));
  const colours = (u: Unit): Set<string> => {
    const rgba = unitSheet(u).rgba;
    return new Set(Array.from({ length: rgba.length / 4 }, (_v, i) => i).filter((i) => rgba[i * 4 + 3] !== 0).map((i) => hex(rgba, i)));
  };
  for (const u of FOLK) {
    const used = colours(u);
    // UX look r4 §2: the one exception. A lone glow circle bakes its outline, core shade and empty-neighbour step-0 halo, so the Cleric's orb adds glow steps.
    const rest = u === CLERIC ? colours(without(u, ["orb"])) : used;
    assert.ok(rest.size <= 16 && used.size <= (u === CLERIC ? 18 : 16), `${u.name}: ${used.size} colours`);
    assert.ok([...used].every((h) => rest.has(h) || steps("glow").includes(h)), `${u.name}: only the orb's glow steps over 16`);
    assert.ok([...used].every((h) => all.has(h)), `${u.name}: palette colours`);
    assert.ok(u.rows.every((g) => Object.keys(PALETTE.ramps).includes(at(g.ramp.split(":"), 0))), `${u.name}: existing ramps`);
  }
  assert.equal(/#[0-9a-fA-F]{3,8}\b/.test(readFileSync(new URL("../../tools/art-bake/recipes/folk.ts", import.meta.url), "utf8")), false);
});

test("the Wolf, the house, the ground and the two oaks keep the base's pack PNGs byte for byte", () => {
  for (const [file, want] of Object.entries(KEPT)) assert.equal(sha(readFileSync(new URL(`../../tools/art-bake/pack/${file}`, import.meta.url))), want, file);
});

test("the 5 and the 6 silhouettes match the ref and read apart: every two humanoids differ by at least 70 front pixels, the Wolf by at least 200 in every view", () => {
  const black = (units: readonly Unit[]): string => {
    const out = new Uint8Array(108 * 48 * 4 * units.length);
    units.forEach((u, n) => unitSheet(u).rgba.forEach((value, i) => {
      out[n * 108 * 48 * 4 + i] = i % 4 === 3 && value > 0 ? 255 : 0;
    }));
    return sha(out);
  };
  assert.deepEqual([black(FOLK), black([...FOLK, WOLF])], [SILHOUETTES, SILHOUETTES6]);
  const mask = (u: Unit, view: View): boolean[] => ys.flatMap((y) => xs.map((x) => cell(u, view).on(x, y)));
  for (const view of VIEWS) {
    const m = FOLK.map((u) => mask(u, view));
    const w = mask(WOLF, view);
    for (let p = 0; p < m.length; p++) {
      for (let q = p + 1; q < m.length && view === "front"; q++) assert.ok(at(m, p).filter((b, i) => b !== at(m, q)[i]).length >= 70, `${view} ${p} ${q}`);
      assert.ok(at(m, p).filter((b, i) => b !== w[i]).length >= 200, `${view} ${p} the Wolf`);
    }
  }
});
