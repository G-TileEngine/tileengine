# step-art1b2: the r6 barrel and contact-shadow shapes

The rebuild record for ART1b2 (step-art1b2-barrel-shadows). Part 2 of 2 of the maker overhaul plan's ART1b (`docs/maker/ux/maker-overhaul-plan.md` L76, order L87, recipe port L152–L156, as on `d8527913` and unchanged since `8420f4f8`, sha256 `45ec3bbec5c97553b4e271acfd426c741e4f5e210e277eee1cc11b71df2430ef`). Under `docs/maker/art-style.md` r3 and the ART1a and ART1b1 guides' rulings.

This step ports the r6 barrel (`barrel_grid`, `barrel6`) pixel-exact with the B r6b Python at 32 and 48 px, makes every recipe (crate, barrel, rock, lantern) return its scale `k` and contact-shadow shapes, writes both into each manifest row, and pins the manifest hash. No app, maker, play, format or `map.tile` change.

Guide: `docs/maker/steps/step-art1b2-barrel-shadows.md` r1 (sha256 `68cd1472cbf4eeb92e6100f6a4ecf43b1cc8fab4223e960aee622b91eea5f947`, 159 lines, blob `d665ff0837b77a6ed4d8ae43faf714cbebd6b2b6`), already on the go-line base.

Kit: `handoff/steps/tests/step-art1b2-barrel-shadows/` (`SHA256SUMS` sha256 `a078258a2ff39ce09b00faafd60e68110e2437ce3c428f684a3aba5d9bcca15c`, 15 lines, blob `9817732ee0b6890c39c0056399b08502fb55ee77`; 15 files plus `SHA256SUMS`). The kit was not edited and stays frozen.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `d8527913adbf789ebc154f14d5b59a4a22d2efe1` (28 Nov 15:08:36, tree `789b8977d101541ddbe0a2497eaf90cdab630c12`). The ART1b2 go-line and paste base: ChatA's accepted ART1b1 r1/r2 rewrite, plus QA's ART1b1 r2 review doc only on the ART1b1 merge `241db875`. Product (`tests/`, `tools/`, `src/`) matches that merge |
| Re-trial | EA re-trialled the step on `d8527913`. Trial commit `ba0ff979134e63abd824b16b5c717e3c58a716c8`, tree `338f27bcafccdca846e8427a16a614dfafc12dac` (the commit is not in this repo; the tree is present). Counted 164/170, green 1212/0, plants 18/18 and 38/38, pins held. QA retrial review: `docs/qa/step-art1b2-retrial-review.md`, sha256 `77c91d3b69814314928a9702201894c0ab95dd5958a135e3441b3dbcc8209983`, 8 lines, blob `4bf868d0271e7c7ff6b5fcfd98361c9758f3a7fa`, OK TO SEND, pushed as `7731d8c2` |
| Paste | `c8f69f8cd93f16af7195421ec55a3df01176c12eb6f2855434cb4e437dddd25a`, 36 lines, sent to the CEO at 15:25. Base `d8527913` remained valid (main had moved by docs only). The later `5eca06d9` copy, which only added a CoS note that main had moved, was not sent |
| Guide | `docs/maker/steps/step-art1b2-barrel-shadows.md` r1, sha256 `68cd1472…`, 159 lines, already on the base |
| Kit | `handoff/steps/tests/step-art1b2-barrel-shadows/`, `SHA256SUMS` sha256 `a078258a…`, already on the base. `plants-art1b2.py` sha256 `f7eb6f0763af96b353303f2425c1ac95da6e58d1a74eb0ca59a20d2ce6c50746`, 37 lines, 18 plants |
| Branch r1 | `step/step-art1b2-barrel-shadows-r1-chatA` from `d8527913`. Code head `47ec3c7976903a0c47594c0f167aa6fb5fde4139` (15:41:35, tree `f68c6caf60b5f984f4b2dd8916c9dc69510d73d9`), tip `e0c1224ac6252fade802999313ce5eba466131cb` (15:43:13, tree `6e12a2bef82f721073ca1678f2c0a042a420217e`, hand-back only). Counted **164** lines (same as the trial, under the 170 limit). One builder round, no rework. PR **#121**. ChatA's layout differs from the re-trial tree `338f27bc` in four product files (16+/16−, layout only). QA accepted the rewrite under guide L99 (`lidStep` is private; its body is yours inside the caps if the pins and plants hold), because the pins and plants hold. Review: `docs/qa/step-art1b2-build.md`, sha256 `f5596d6fb9af5db7fe12fdd472d365133a8fadbbeaa1d6c23ec47d72dd9fdfda`, 11 lines, blob `a6e950f840fbea8c61c880cd4a4532fcc1abd925` |
| Merge first parent | `7731d8c2b516f692ae9d95dc1063e6cc3b6cf2c0` (15:26:33, tree `4d62a9707ae57631d5028b6d8f5431b6b605f511`). The ART1b1 rebuild record and README row 40 (`b462ae26`, 15:24:05) plus QA's retrial review, docs only on `d8527913`. Product (`tests/`, `tools/`, `src/`) is identical to the go-line base |
| Merge | PR #121, merge commit `baf0a90a480cb73295c5ec0dfdeb455ce2b27671`, 28 Nov 16:14:26. Tree `f70d71e59f0019cd7ef72646faceedd0755b013f` (the tree CoS and QA expected). First parent `7731d8c2`, second parent `e0c1224a`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #121: Step ART1b2 r1: barrel and contact shadows`. `merge-pr.sh --expect-tree f70d71e5`: npm test on the merge **1212 pass / 0 fail** |
| After the merge | `0a69e1ec15cabce991a0a4dde670f89cac2747a4` (16:15:08, tree `915e24e79edd53607e31ce662927e950193c344e`) adds only `docs/qa/step-art1b2-build.md`. Product trees of `tests/`, `tools/` and `src/` are identical to `baf0a90a` |
| Postmerge | QA postmerge PASS on `baf0a90a` at floor 1212; tree matched `f70d71e5`, parent 2 is `e0c1224a`, noreply author and committer, pins 5/5 unchanged, green 1212/0, smoke 0 failed; the one warning was main moving by `0a69e1ec` (docs only) |
| Tests | 1209 + N=3 (the shipped test `tests/tools/art1b2-barrel-shadows.test.ts`, 3 tests, sha256 `457c023621dddb3aa1ed9b8427d38961c76e8627fb3a9356e0bda1c02b1c3ed7`, 48 lines, verbatim from the kit) = **1212 pass / 0 fail**. The floor after this merge is **1212**. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L156 twice, TS7053). `plants-art1b2.py`: 18/18. `plants-art1b1.py`: 38/38 |

## (b) Files

From `git diff --name-status d8527913..baf0a90a -- . ':!handback/**' ':!docs/**'`, which is the same product set as against the merge's first parent `7731d8c2`. Line counts are `git diff --numstat` against first parent `7731d8c2` (and against the go-line base `d8527913`; both give 146 / 18). Caps are the guide's Files table (L60–L70). The trial was 164 (+146/−18); the landed rewrite is the same count. The limit is 170.

| File | Status | ins / del | cap | Counted? |
|---|---|---|---|---|
| `tools/art-bake/recipes/barrel.ts` | A | 68 / 0 | 72 | yes. **68**, under cap |
| `tools/art-bake/recipes/crate.ts` | M | 10 / 1 | 12 | yes. **11**, under cap |
| `tools/art-bake/recipes/rock.ts` | M | 3 / 3 | 6 | yes. **6**, on cap |
| `tools/art-bake/recipes/lantern.ts` | M | 3 / 3 | 6 | yes. **6**, on cap |
| `tools/art-bake/sprite.ts` | M | 2 / 0 | 2 | yes. **2**, on cap |
| `tools/art-bake/bake.ts` | M | 10 / 9 | 20 | yes. **19**, under cap |
| `tests/tools/art1b1-shade-core.test.ts` | M | 2 / 2 | 4 | yes. **4**, on cap |
| `tests/tools/art1b2-barrel-shadows.test.ts` | A | 48 / 0 | 48 | yes. **48**, on cap (sha256 `457c023621dddb3aa1ed9b8427d38961c76e8627fb3a9356e0bda1c02b1c3ed7`, verbatim) |
| **Total** | 8 files | 146 / 18 | 170 | **164** |

## (c) Key code and git commands

Product at `baf0a90a` versus first parent `7731d8c2` (same versus `d8527913`):

```
git diff --stat 7731d8c2 baf0a90a -- . ':!handback/**' ':!docs/**'
git diff 7731d8c2 baf0a90a -- <path>
```

Four of the eight files follow ChatA's layout, not the EA re-trial text (`338f27bc`). Guide L99 allows that for `lidStep` if the pins and plants hold; they did (bake hashes match the shipped pins and the frozen Python; plants 18/18 and 38/38). QA accepted the rewrite under L99.

- `tools/art-bake/recipes/barrel.ts` (new, 68 lines, under cap 72). `barrelGrid` and `barrel6`. `SCALE` is 1.3. `SIZES` carries the 32 and 48 table, including the hoop fractions. Private helper `lidStep` (`tile` first). `barrel6` returns `{ sprite: gridSprite(g), k, shadow }` with the Python's ellipse and polygon. `k` is `(tile / 32) * SCALE`.
- `tools/art-bake/recipes/crate.ts` (60 lines, **11 / 12**). `crate()` is byte-identical to the base. `crate6` wraps `gridSprite(crate(tile))` and returns `k` and the crate shadow.
- `tools/art-bake/recipes/rock.ts` (17 lines, **6 / 6**, on cap) and `recipes/lantern.ts` (14 lines, **6 / 6**, on cap): return type is now `Made`; the rock local stays `shade`. Both are byte-identical to the re-trial tree.
- `tools/art-bake/sprite.ts` (147 lines, **2 / 2**, on cap). Adds exactly the two types the guide quotes, immediately after `Sprite` (the trial placed them after `Shade`): `Shadow` and `Made`.
- `tools/art-bake/bake.ts` (51 lines, **19 / 20**). Import order is lantern, rock, crate, then `barrel6`. `RECIPES` is `{ crate: crate6, barrel: barrel6, rock, lantern }`. `Baked` and `ManifestRow` gain `k` and `shadow`. L44 `process.argv[2] ?? fileURLToPath(...)` is the pre-existing out-of-scope line (was L43 on ART1b1; one line down after the barrel import).
- `tests/tools/art1b1-shade-core.test.ts` (93 lines, **4 / 4**, on cap): only L28–L29 change, adding `.sprite` on `colourise(rock(32, 3, true))` and `colourise(rock(48, 3, true))`. Byte-identical to the re-trial tree.
- `tests/tools/art1b2-barrel-shadows.test.ts` (new, 48 lines, **48 / 48**, on cap): kit file, verbatim, sha256 `457c0236…`. Byte-identical to the re-trial tree.

`node tools/art-bake/bake.ts /tmp/b 32 48` prints the eight pinned lines: crate-32 `99ef690d…`, crate-48 `97047142…`, barrel-32 `3cece1b7…`, barrel-48 `9be6b109…`, rock-32 `dbeb8b41…`, rock-48 `fa49fcaa…`, lantern-32 `bb33ae60…`, lantern-48 `643c5c02…`. Manifest hash `[32, 48]` `ef216fc42063bf0f373386a8b1a12fb7787dea964a6abdc7879acd3e067f1d21`; default `[32]` `d12bc6625b1b089be5d2cf4a3608910966a0d9967ca50c8ab2cb21172470f2c6`.

The four layout diffs versus re-trial tree `338f27bc` (16+/16−):
- `bake.ts` (1+/1−): `barrel6` is imported after `crate6` (the trial had it before). `RECIPES` is unchanged.
- `sprite.ts` (2+/2−): `Shadow` and `Made` sit immediately after `Sprite`, which is what the guide quotes.
- `crate.ts` (1+/1−): in `crate6`, `const g = crate(tile)` is declared before `const k`. The return is the same.
- `barrel.ts` (12+/12−): no file-header comment; `SIZES` carries the hoop fractions instead of a ternary next to `as const`; `lidStep`'s `tile` parameter is first, not last; `** 2` instead of a multiply for the ellipse tests; `barrel6` binds `const g = barrelGrid(tile)` and then `gridSprite(g)`.

Hand-back at the merge: `handback/step-art1b2-barrel-shadows/r1/HANDBACK.md` (85 lines, sha256 `e195e29dd12c42b576455a4685bfb21e1ccdf21b13e023861612e58b581f70da`, blob `ce84f329d8c6b6b507f06cacbd3873c98dab8b46`).

## (d) What went wrong, in order, and the fix

1. **The ART1b1 rewrite moved the ART1b2 trial's base.** The first ART1b2 trial sat on the ART1b1 trial tree `50f10b56` (result tree `9fcc5c95`). After ART1b1 merged as ChatA's rewrite, that patch no longer applied cleanly. The EA re-trialled on `d8527913` (`ba0ff979` / tree `338f27bc`). QA reviewed the re-trial (`77c91d3b`, pushed as `7731d8c2`) and cleared paste `c8f69f8c` as OK TO SEND. That paste was sent to the CEO at 15:25.
2. **r1 layout rewrite, accepted.** ChatA did not land the re-trial text byte for byte in four files, as listed in (c). QA accepted the rewrite under guide L99, because the pins and the plants held. No product change was required. One builder round, no rework.
3. **HANDBACK Size prose nit (QA: no fix).** The Size table is right (barrel 68/72, crate 11/12, bake 19/20 are under cap; the other five are on cap). The prose said every file is on its trial cap. Left as written.

Bloom is **CLOSED** per DSK addendum `handoff/dsk-rulings/2026-11-28-art1-palette-addendum.md` (sha256 `e976ce9124810f8550567bea58a2348a0cf161a62c5a760308944186fcdf3259`, 15 lines, already on main since `5a371ec7`). A3: `petal_pink` → `bloom` (3 steps, luma 91, 136, 193). The ART1b2 guide still says OPEN at L151 and L159 (and the ART1b1 guide at L50 and L224). Those lines are stale. The kits and guides stay frozen (this record does not edit them).

## (e) Do it right first time

- Guide L99: an equivalent `lidStep` body (and, as QA accepted here, an equivalent layout of the same pins) is fine if the pins and plants hold. Record that it is a rewrite, not a silent drift from the trial tree.
- When the previous step lands as a rewrite rather than the trial text, re-trial the next step on the real main before the go-line. The first ART1b2 trial on `50f10b56` could not be applied cleanly onto ChatA's ART1b1.
- A later DSK addendum can close a guide OPEN item. Leave the frozen guide and kit as they were, and record the close in the rebuild file.
- HANDBACK Size prose should match its own table (on cap versus under cap).

## (f) Rebuild check

From a worktree at `baf0a90a` (or at `0a69e1ec`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1212 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L156 ×2
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py   # 18/18
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py       # 38/38
cd handoff/steps/tests/step-art1b2-barrel-shadows && sha256sum -c SHA256SUMS
node tools/art-bake/bake.ts /tmp/b 32 48
# eight pinned lines; hashes match the shipped test and the frozen Python
git diff --numstat 7731d8c2 baf0a90a -- . ':!handback/**' ':!docs/**'
# 146 / 18 = 164, 8 files, each within its cap
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match its sha256.

## QA non-blockers carried forward

Carried over from `docs/rebuild/step-art1b1.md`, still present at this merge:

- **4 smoke trailing spaces:** `handoff/steps/tests/s4b-stage-place/smoke.mjs` L27, `s5b-abilities/smoke.mjs` L27, `s5c-add-ability/smoke.mjs` L28, `s6a-win-rules/smoke.mjs` L28. ACCEPTED earlier; strip on the next touch of each file. The guide generator should trim.
- **`tools/maker/game-menu.ts` L30** still has `String(host.effects)` as the Effects meta (UX open point 9). Unchanged; this step touched no maker file.
- **`state.problems` has no reader.**
- Show **'–'**, not 0, if the menu opens on an unparsed project.
- The **`sectionSheet` type** nit.
- **Out of scope `??`:** `tools/art-bake/bake.ts` L44 (was L43 before this step's barrel import), and `tests/tools/art1a-bake.test.ts` L63, L65, L67 and L68. Not this step's to change.
- **Bloom CLOSED** as in (d), with the guides still saying OPEN at art1b2 L151 and L159 (and art1b1 L50 and L224). Kit stays frozen.
- **Plan L76** still describes ART1b as one unsplit row; the work ran as ART1b1 then ART1b2. L87 already has ART1b in the order.
- **HANDBACK Size prose nit (QA: no fix)**, as in (d) item 3.

**Closed here:** the r6 barrel, pixel-exact at 32 and 48; every recipe returns `k` and its contact-shadow shapes; both are written into the manifest rows; the `[32, 48]` and default `[32]` manifest hashes are pinned; ART1b1's To ART1b2 carry.

**To ART1c:** stamps, trees, bushes, fence (`step-art1c`, on this step's merge; product at `baf0a90a`; current main `0a69e1ec` is that merge plus the r1 QA doc only), when that guide is written.

## Blob check

Each file must have exactly this git blob id at `baf0a90a`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/recipes/barrel.ts` | `58568ec203e892c9e8e5a89b1526fc3bf08e1534` | 68 |
| `tools/art-bake/recipes/crate.ts` | `407bd0a76295150acc070eba9a29a124a53881c4` | 60 |
| `tools/art-bake/recipes/rock.ts` | `1686ecc8feb6c871461f33b23a8f0d3ffa70dcb5` | 17 |
| `tools/art-bake/recipes/lantern.ts` | `544322ac5a370e3d10372edcbb4de2e8a7e48a46` | 14 |
| `tools/art-bake/sprite.ts` | `e081a5da0b292ebf0685230f3a4e2bdfe1ed1eec` | 147 |
| `tools/art-bake/bake.ts` | `1b31cdd82d2ff053131b89683c4f0da9ac832759` | 51 |
| `tests/tools/art1b1-shade-core.test.ts` | `3567899bbcdbd70e66aa2443e54c922567b134b0` | 93 |
| `tests/tools/art1b2-barrel-shadows.test.ts` | `7ae5370822558530d0761a29264cb448d802c935` | 48 |

## Appendix: full code as merged (step ART1b2, PR #121)

New files are `git show baf0a90a480cb73295c5ec0dfdeb455ce2b27671:<path>` in full. Edited files are `git diff 7731d8c2b516f692ae9d95dc1063e6cc3b6cf2c0 baf0a90a480cb73295c5ec0dfdeb455ce2b27671 -- <path>`, which is the same product diff as against the go-line base `d8527913`.

### `tools/art-bake/recipes/barrel.ts` (new)

```ts
import { clamp, roundEven } from "../blocks.ts";
import { gridSprite, newGrid, put, type Grid, type Made, type Tile } from "../sprite.ts";

const SCALE = 1.3;
const SIZES = {
  32: { w: 15, h: 20, rxt: 6.1, ryt: 3.1, ryb: 2.4, hoopw: 1, hoops: [0.16, 0.78] },
  48: { w: 21, h: 29, rxt: 8.6, ryt: 4.4, ryb: 3.4, hoopw: 2, hoops: [0.14, 0.5, 0.82] },
};

function lidStep(tile: Tile, px: number, py: number, et: number, cx: number, yt: number, rxt: number, ryt: number): number {
  if (Math.sqrt(et) > (tile === 48 ? 0.66 : 0.6)) return py > yt && px < cx + rxt * 0.5 ? 5 : px < cx + rxt * 0.45 ? 4 : 3;
  const st = py - yt < -ryt * 0.28 || px - cx < -rxt * 0.4 ? 2 : 3;
  const plank = tile === 48 && Math.abs(px - cx) % 4.0 < 0.9 && Math.abs(px - cx) > 0.5;
  return plank ? st - 1 : st;
}

export function barrelGrid(tile: Tile): Grid {
  const d = SIZES[tile];
  const bulge = d.w / 2 - 1 - d.rxt;
  const cx = d.w / 2;
  const yt = d.ryt + 0.1;
  const yb = d.h - d.ryb - 0.1;
  const seams = [-60, -30, 0, 30, 60].map((deg) => Math.sin(deg * (Math.PI / 180)));
  const hoops = d.hoops.map((t) => yt + (yb - yt) * t);
  const g = newGrid(d.w, d.h, null);
  for (let y = 0; y < d.h; y++) {
    for (let x = 0; x < d.w; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const et = ((px - cx) / d.rxt) ** 2 + ((py - yt) / d.ryt) ** 2;
      if (et <= 1.0) {
        put(g, x, y, "barrel", lidStep(tile, px, py, et, cx, yt, d.rxt, d.ryt));
        continue;
      }
      const ww = d.rxt + bulge * Math.sin(Math.PI * clamp((py - yt) / (yb - yt), 0, 1));
      const ryh = (d.ryt * ww) / d.rxt;
      const bx = (px - cx) / ww;
      const inBody = (py > yt && py <= yb && Math.abs(bx) <= 1.0) || (py > yb && bx * bx + ((py - yb) / d.ryb) ** 2 <= 1.0);
      let onHoop: boolean | null = null;
      for (const hy of hoops) {
        const nn = clamp((px - cx) / (ww + 0.6), -1, 1);
        const yc = hy + ryh * Math.sqrt(1 - nn * nn);
        const hit = yc - d.hoopw / 2 <= py && py < yc + d.hoopw / 2 && Math.abs(px - cx) <= ww + 0.6;
        onHoop = hit ? py - (yc - d.hoopw / 2) < 1.0 : onHoop;
      }
      if (!inBody && onHoop === null) continue;
      const nx = clamp(bx, -1, 1);
      const s = 0.5 + 0.5 * (-0.6 * nx + 0.8 * Math.sqrt(1 - nx * nx));
      if (onHoop !== null) {
        put(g, x, y, "steel8", clamp(roundEven(0.4 + s * 3.2), 1, 4) + (onHoop ? 1 : 0));
        continue;
      }
      const ytop = yt + d.ryt * Math.sqrt(Math.max(0, 1 - ((px - cx) / d.rxt) ** 2));
      const seam = Math.min(...seams.map((m) => Math.abs(nx - m))) < 0.55 / ww;
      const base = py > yb + d.ryb * Math.sqrt(Math.max(0, 1 - nx * nx)) - 1.6;
      const st = clamp(roundEven(s * 4.6 - 0.4), 1, 5) - (seam ? 1 : 0) - (py - ytop < 1.0 ? 1 : 0) - (base ? 1 : 0);
      put(g, x, y, "barrel", st);
    }
  }
  return g;
}

export function barrel6(tile: Tile): Made {
  const g = barrelGrid(tile);
  const k = (tile / 32) * SCALE;
  const w = SIZES[tile].w / k / 2;
  return { sprite: gridSprite(g), k, shadow: [["e", 1.4, -0.5, w + 1.2, 2.2], ["p", [[w - 0.8, 0.2], [w + 2.0, -0.6], [w + 1.6, -5.0], [w - 1.2, -6.0]]]] };
}
```

### `tools/art-bake/recipes/crate.ts` (edited)

```diff
diff --git a/tools/art-bake/recipes/crate.ts b/tools/art-bake/recipes/crate.ts
index c075f7b..407bd0a 100644
--- a/tools/art-bake/recipes/crate.ts
+++ b/tools/art-bake/recipes/crate.ts
@@ -1,4 +1,6 @@
-import { newGrid, put, type Grid, type Tile } from "../sprite.ts";
+import { gridSprite, newGrid, put, type Grid, type Made, type Tile } from "../sprite.ts";
+
+const SCALE = 1.3;
 
 function lidStep(tile: Tile, w: number, ht: number, b: number, x: number, y: number): number {
   const frame = y < b || x < b || x >= w - b || y >= ht - b;
@@ -49,3 +51,10 @@ export function crate(tile: Tile): Grid {
   }
   return g;
 }
+
+export function crate6(tile: Tile): Made {
+  const g = crate(tile);
+  const k = (tile / 32) * SCALE;
+  const w = g.w / k / 2;
+  return { sprite: gridSprite(g), k, shadow: [["e", 1.6, -0.3, w + 1.6, 2.4], ["p", [[w - 0.4, 0.4], [w + 2.6, -0.2], [w + 2.6, -5.0], [w - 0.4, -6.4]]]] };
+}
```

### `tools/art-bake/recipes/rock.ts` (edited)

```diff
diff --git a/tools/art-bake/recipes/rock.ts b/tools/art-bake/recipes/rock.ts
index 4db86f7..1686ecc 100644
--- a/tools/art-bake/recipes/rock.ts
+++ b/tools/art-bake/recipes/rock.ts
@@ -1,9 +1,9 @@
 import { hash2, sphere } from "../blocks.ts";
-import { canvasSprite, ellipse, newCanvas, type Sprite, type Tile } from "../sprite.ts";
+import { canvasSprite, ellipse, newCanvas, type Made, type Tile } from "../sprite.ts";
 
 const SCALE = 1.3;
 
-export function rock(tile: Tile, seed = 1, big = false): Sprite {
+export function rock(tile: Tile, seed = 1, big = false): Made {
   const k = (tile / 32) * SCALE;
   const c = newCanvas(22, 16, 10, 13, k);
   const g = big ? 1.35 : 1.0;
@@ -13,5 +13,5 @@ export function rock(tile: Tile, seed = 1, big = false): Sprite {
   };
   ellipse(c, 10, 13 - 3.5 * g, 5.2 * g, 3.8 * g, "stone", shade);
   ellipse(c, 10 + 4.6 * g, 13 - 1.8 * g, 3.0 * g, 2.2 * g, "stone", shade);
-  return canvasSprite(c);
+  return { sprite: canvasSprite(c), k, shadow: [["e", 3 * g, -0.8, 7 * g, 2.6 * g]] };
 }
```

### `tools/art-bake/recipes/lantern.ts` (edited)

```diff
diff --git a/tools/art-bake/recipes/lantern.ts b/tools/art-bake/recipes/lantern.ts
index 7ca8d20..544322a 100644
--- a/tools/art-bake/recipes/lantern.ts
+++ b/tools/art-bake/recipes/lantern.ts
@@ -1,8 +1,8 @@
-import { canvasSprite, newCanvas, rect, type Sprite, type Tile } from "../sprite.ts";
+import { canvasSprite, newCanvas, rect, type Made, type Tile } from "../sprite.ts";
 
 const SCALE = 1.25;
 
-export function lantern(tile: Tile): Sprite {
+export function lantern(tile: Tile): Made {
   const k = (tile / 32) * SCALE;
   const c = newCanvas(10, 26, 5, 24, k);
   rect(c, 4, 7, 6, 24, "iron", (_x, _y, nx) => 0.7 - 0.5 * nx);
@@ -10,5 +10,5 @@ export function lantern(tile: Tile): Sprite {
   rect(c, 2.2, 2.5, 7.8, 8.5, "iron", 0.35);
   rect(c, 3, 3.5, 7, 8, "glow", (_x, _y, _nx, ny) => 1 - 0.5 * ny, true);
   rect(c, 1.8, 1.2, 8.2, 2.8, "iron", 0.6);
-  return canvasSprite(c);
+  return { sprite: canvasSprite(c), k, shadow: [["e", 3, -0.5, 4, 1.5]] };
 }
```

### `tools/art-bake/sprite.ts` (edited)

```diff
diff --git a/tools/art-bake/sprite.ts b/tools/art-bake/sprite.ts
index a51c4cb..e081a5d 100644
--- a/tools/art-bake/sprite.ts
+++ b/tools/art-bake/sprite.ts
@@ -4,6 +4,8 @@ import { PALETTE, ramp, rgb, stepOf, type Rgb } from "./palette.ts";
 export type Tile = 32 | 48;
 export type Grid = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[] };
 export type Sprite = { readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly sh: readonly number[]; readonly nolin: readonly boolean[] };
+export type Shadow = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
+export type Made = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[] };
 export type Canvas = { readonly w: number; readonly h: number; readonly k: number; readonly ax: number; readonly ay: number; readonly mat: (string | null)[]; readonly sh: number[]; readonly nolin: boolean[] };
 export type Shade = number | ((x: number, y: number, nx: number, ny: number) => number);
 
```

### `tools/art-bake/bake.ts` (edited)

```diff
diff --git a/tools/art-bake/bake.ts b/tools/art-bake/bake.ts
index a8f149c..1b31cdd 100644
--- a/tools/art-bake/bake.ts
+++ b/tools/art-bake/bake.ts
@@ -5,21 +5,22 @@ import { fileURLToPath } from "node:url";
 import { encodePng } from "./png.ts";
 import { lantern } from "./recipes/lantern.ts";
 import { rock } from "./recipes/rock.ts";
-import { crate } from "./recipes/crate.ts";
-import { colourise, gridSprite, type Sprite, type Tile } from "./sprite.ts";
+import { crate6 } from "./recipes/crate.ts";
+import { barrel6 } from "./recipes/barrel.ts";
+import { colourise, type Made, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 
-export const RECIPES: Readonly<Record<string, (tile: Tile) => Sprite>> = { crate: (tile) => gridSprite(crate(tile)), rock, lantern };
+export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { crate: crate6, barrel: barrel6, rock, lantern };
 export const DEFAULT_TILES: readonly Tile[] = [32];
-export type Baked = { readonly sprite: Sprite; readonly rgba: Uint8Array; readonly sha256: string };
-export type ManifestRow = { readonly name: string; readonly tile: Tile; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly sha256: string };
+export type Baked = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[]; readonly rgba: Uint8Array; readonly sha256: string };
+export type ManifestRow = { readonly name: string; readonly tile: Tile; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly sha256: string };
 
 export function bakeOne(name: string, tile: Tile): Baked {
   const make = RECIPES[name];
   if (make === undefined) throw new Error(`art-bake: no recipe "${name}"`);
-  const sprite = make(tile);
+  const { sprite, k, shadow } = make(tile);
   const rgba = colourise(sprite);
   const sha256 = createHash("sha256").update(rgba).digest("hex");
-  return { sprite, rgba, sha256 };
+  return { sprite, k, shadow, rgba, sha256 };
 }
 
 export function bakeAll(outDir: string, tiles: readonly Tile[] = DEFAULT_TILES): ManifestRow[] {
@@ -28,11 +29,11 @@ export function bakeAll(outDir: string, tiles: readonly Tile[] = DEFAULT_TILES):
   const hash = createHash("sha256");
   for (const name of Object.keys(RECIPES)) {
     for (const tile of tiles) {
-      const { sprite, rgba, sha256 } = bakeOne(name, tile);
+      const { sprite, k, shadow, rgba, sha256 } = bakeOne(name, tile);
       const file = `${name}-${tile}.png`;
       writeFileSync(join(outDir, file), encodePng(sprite.w, sprite.h, rgba));
       hash.update(rgba);
-      rows.push({ name, tile, file, w: sprite.w, h: sprite.h, foot: sprite.foot, sha256 });
+      rows.push({ name, tile, file, w: sprite.w, h: sprite.h, foot: sprite.foot, k, shadow, sha256 });
     }
   }
   writeFileSync(join(outDir, "manifest.json"), `${JSON.stringify({ style: "B r6b", hash: hash.digest("hex"), sprites: rows }, null, 1)}\n`);
```

### `tests/tools/art1b1-shade-core.test.ts` (edited)

```diff
diff --git a/tests/tools/art1b1-shade-core.test.ts b/tests/tools/art1b1-shade-core.test.ts
index 7b8bc25..3567899 100644
--- a/tests/tools/art1b1-shade-core.test.ts
+++ b/tests/tools/art1b1-shade-core.test.ts
@@ -25,8 +25,8 @@ test("ART1b1 port check: the rock and lantern bake pixel for pixel the same as t
     assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
     assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
   }
-  assert.equal(sha(colourise(rock(32, 3, true))), "04306148e0152c8cb10955adea9d9188e677eb5d95d6e350bec928b761ba4ec4");
-  assert.equal(sha(colourise(rock(48, 3, true))), "2a91ed0aa64c61cb7dbcda855ed823039686584689f9d6b86eaef94ba86e3f4e");
+  assert.equal(sha(colourise(rock(32, 3, true).sprite)), "04306148e0152c8cb10955adea9d9188e677eb5d95d6e350bec928b761ba4ec4");
+  assert.equal(sha(colourise(rock(48, 3, true).sprite)), "2a91ed0aa64c61cb7dbcda855ed823039686584689f9d6b86eaef94ba86e3f4e");
 });
 
 test("ART1b1 shared blocks: hash2, vnoise, fbm and sphere equal common.py to the last bit, and rounding is half to even", () => {
```

### `tests/tools/art1b2-barrel-shadows.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { bakeAll, bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { rock } from "../../tools/art-bake/recipes/rock.ts";

// From the kit's ref/ref-art1b2.py: the frozen B r6b Python (b-r6/style_b6.py barrel6, crate6; recipes.py rock and lantern).
const PINS = [
  { name: "barrel", tile: 32, w: 17, h: 22, foot: [9, 21], sha: "3cece1b77e15fd21d8f8fcb576729950496d462c590d447b90045e39bec180d2" },
  { name: "barrel", tile: 48, w: 23, h: 31, foot: [12, 30], sha: "9be6b10957cab1559e9c920ec7726fe90e41272bfef56c370dbdc6cde1dcf60c" },
] as const;

test("ART1b2 port check: the r6 barrel bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the crate in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern"]);
  for (const pin of PINS) {
    const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
  }
});

test("ART1b2 contact shadows: each recipe's shapes in base px from the foot, scaled by k at placement, as the Python returns them", () => {
  assert.deepEqual(["crate", "barrel", "rock", "lantern"].map((name) => [bakeOne(name, 32).k, bakeOne(name, 48).k]), [[1.3, 1.9500000000000002], [1.3, 1.9500000000000002], [1.3, 1.9500000000000002], [1.25, 1.875]]);
  assert.deepEqual(bakeOne("crate", 32).shadow, [["e", 1.6, -0.3, 8.138461538461538, 2.4], ["p", [[6.138461538461538, 0.4], [9.138461538461538, -0.2], [9.138461538461538, -5], [6.138461538461538, -6.4]]]]);
  assert.deepEqual(bakeOne("crate", 48).shadow, [["e", 1.6, -0.3, 8.01025641025641, 2.4], ["p", [[6.010256410256409, 0.4], [9.01025641025641, -0.2], [9.01025641025641, -5], [6.010256410256409, -6.4]]]]);
  assert.deepEqual(bakeOne("barrel", 32).shadow, [["e", 1.4, -0.5, 6.969230769230769, 2.2], ["p", [[4.969230769230769, 0.2], [7.769230769230769, -0.6], [7.36923076923077, -5], [4.569230769230769, -6]]]]);
  assert.deepEqual(bakeOne("barrel", 48).shadow, [["e", 1.4, -0.5, 6.584615384615384, 2.2], ["p", [[4.584615384615384, 0.2], [7.384615384615384, -0.6], [6.984615384615385, -5], [4.184615384615384, -6]]]]);
  assert.deepEqual([bakeOne("rock", 48).shadow, rock(32, 3, true).shadow], [[["e", 3, -0.8, 7, 2.6]], [["e", 4.050000000000001, -0.8, 9.450000000000001, 3.5100000000000002]]]);
  assert.deepEqual(bakeOne("lantern", 32).shadow, [["e", 3, -0.5, 4, 1.5]]);
});

test("ART1b2 manifest: rows carry k and shadow, and the hash pins every sprite's RGBA bytes in RECIPES order then tile order", () => {
  const dir = mkdtempSync(join(tmpdir(), "art1b2-"));
  try {
    const rows = bakeAll(dir, [32, 48]);
    const man = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string; sprites: unknown[] };
    assert.deepEqual(man.sprites, JSON.parse(JSON.stringify(rows)));
    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48"]);
    assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
    assert.equal(man.hash, "ef216fc42063bf0f373386a8b1a12fb7787dea964a6abdc7879acd3e067f1d21");
    bakeAll(dir);
    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "d12bc6625b1b089be5d2cf4a3608910966a0d9967ca50c8ab2cb21172470f2c6");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
```
