# Hand-back step-f3c-b2 r2

Step file: docs/maker/steps/step-f3c-b2.md
Base commit: 35337adf5c15dd03037979229f5e57bf8206b25a
Head commit: ffd6b9acd8bb534a7b5ff9c912f569619a5a085e
Tree: 5512914f5f89d7adb8adab04b2b55fce76c669bb
Branch: step/step-f3c-b2-r2-chatA
PR: opened by Chief Of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

## Changed files
M	src/runtime/host/raf-driver.ts
M	src/runtime/render/index.ts
M	src/runtime/render/sun.ts
M	tests/FLOOR
A	tests/runtime/render/sun-driver.test.ts
M	tools/play-stage/page.ts

## Green
Code head ffd6b9acd8bb534a7b5ff9c912f569619a5a085e, tree 5512914f5f89d7adb8adab04b2b55fce76c669bb.
npm ci: exit 0. npm run green: exit 0.
ℹ tests 1356
ℹ suites 0
ℹ pass 1356
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
typecheck: exit 0
lint: exit 0
deps: exit 0 (no dependency violations found, 184 modules, 519 dependencies cruised)
check:floor: exit 0 (pass 1356, floor 1356)
check:diff: exit 0 (findings: 0, base 35337adf)
check:state: exit 0 (check:state OK)
check:law: exit 0 (check:law OK)
No failing tests.

## Gate
sky band off for gate run
U4 gate: 0 px off by more than 2, worst 2

## Plants
Each set left the tree clean (only the six counted files dirty).
plants-f3c-b2.py: 20/20 caught
plants-f3c-b1.py: 35/35 caught
plants-f3c-a.py: 38/38 caught
plants-f3c-t3.py: 21/21 caught
plants-f3c-t2.py: 18/18 caught
plants-f3c.py: 18/18 caught
plants-f3b.py: 32/32 caught
plants-g1.py: 38/38 caught
plants-f4a.py: 26/26 caught
plants-art2b4-walks.py: 30/30 (r1, cited)
plants-art2b3.py: 35/35 (r1, cited)
plants-art2-terrain-look.py: 27/27 (r1, cited)
plants-art1e.py: 40/40 (r1, cited)
plants-f3a.py: 24/24 caught
plants-f2b.py: 25/25 caught
plants-art1d3.py: 32/32 (r1, cited)
plants-art1d2.py: 30/30 (r1, cited)
plants-art1d1.py: 31/31 (r1, cited)
plants-art1c1.py: 34/34 (r1, cited)
plants-art1b2.py: 18/18 (r1, cited)
plants-art1b1.py: 38/38 (r1, cited)
plants-f2a2b.py: 27/27 caught
plants-f2a2a.py: 16/16 caught
plants-f2a1.py: 12/12 caught
plants-f0c.py: 13/13 caught
The eight stale sets are not gates (they fail the same way on the base and the trial; carried to F4b).

## Smoke
Each of the 25 smokes run solo, s8c with the kit-push replacement. ok counts are @390 then @360. All 25 passed in full. The known base flakes (s8c shop hero, s6b-levels timeouts) did not fire, so there is no solo rerun.
s0-play-input: 7, 7
s10b-effect-data: 4, 4
s10c-effect-editor: 4, 4
s10d-builtin-effects: 4, 4
s11a-export-mvp: 3, 3
s11a2-ready-sheet: 3, 3
s11b-debug-apk: 3, 3
s11c1-budgets: 3, 3
s3-test: 9, 9
s4a-stage-paint: 8, 8
s4b-stage-place: 8, 8
s4c-stages-maps: 9, 9
s5a-units: 8, 8
s5b-abilities: 8, 8
s5c-add-ability: 8, 8
s6a-win-rules: 9, 9
s6b-levels: 8, 8
s6c-checkpoint: 9, 9
s6d-baseline: 7, 7
s7-stage-links: 10, 10
s8-autosave-links: 8, 8
s8c-baseline-walk: 4, 4
s9-art-backgrounds: 6, 6
s9b-art-upload: 7, 7
s9c-link-markers: 3, 3
Kit smoke (SMOKE PASS, exit 0):
ok   1 look on, no rebuild while the view holds @390: look tables built 2 (one per fit: boot, resize, the smoke's zoom to s 2; 2 before a 1 s hold), art view written 26 times in 34 drawn frames, held frames reusing the graded image (QA must-fix 3) 0 -> 0 over the hold (nothing drawn), then 4 after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board 390x664
ok   2 F3c-a shadows still draw @390: 150 multiply draws on the art view
ok   3 placement causes no rebuild @390: placement: unit walked 0,8 -> 0,7 over 31 drawn frames, through the first shaft band (view tiles 1-5 x 0-4; crop taken mid-walk), look tables built 2 -> 2
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ with the look on vs off; on the board 2330640 px differ (the look was on), shot 1170x2532
PROXY @390 (headless desktop, proxy only, panning): 246 frames in 4 s, frame (rAF callback) p95 5.90 ms, look pass (read + mask + chain + write) p95 4.00 ms over 240 passes, gap p95 16.80 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 196x333, look memory 1.11 MiB at most (the driver's count: packed tables 8 B per art px for each kept fit, plus art canvas 4 B + read-back 4 B + mask 1 B per art px of the view)
FIT BUILD SLICES @390 (headless desktop, proxy only): 2 look-table builds over 10 slices of at most FIT_BUILD_SLICE_MS (4 ms) plus one row, worst slice 5.7 ms, each [4.1, 5.7, 1.9, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 2.8] ms
ok   6 no build slice over Ruling 10's 8 ms @390: worst of 10 slices 5.7 ms
ok   5 quiet @390: ok
ok   1 look on, no rebuild while the view holds @360: look tables built 2 (one per fit: boot, resize, the smoke's zoom to s 2; 2 before a 1 s hold), art view written 27 times in 34 drawn frames, held frames reusing the graded image (QA must-fix 3) 0 -> 0 over the hold (nothing drawn), then 4 after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board 360x620
ok   2 F3c-a shadows still draw @360: 150 multiply draws on the art view
ok   3 placement causes no rebuild @360: placement: unit walked 0,8 -> 0,7 over 31 drawn frames, through the first shaft band (view tiles 1-5 x 0-4; crop taken mid-walk), look tables built 2 -> 2
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ with the look on vs off; on the board 2008800 px differ (the look was on), shot 1080x2400
PROXY @360 (headless desktop, proxy only, panning): 248 frames in 4 s, frame (rAF callback) p95 5.00 ms, look pass (read + mask + chain + write) p95 3.60 ms over 240 passes, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 181x311, look memory 0.98 MiB at most (the driver's count: packed tables 8 B per art px for each kept fit, plus art canvas 4 B + read-back 4 B + mask 1 B per art px of the view)
FIT BUILD SLICES @360 (headless desktop, proxy only): 2 look-table builds over 9 slices of at most FIT_BUILD_SLICE_MS (4 ms) plus one row, worst slice 6.2 ms, each [6.2, 4.2, 2.7, 4.0, 4.0, 4.0, 4.0, 4.0, 0.6] ms
ok   6 no build slice over Ruling 10's 8 ms @360: worst of 9 slices 6.2 ms
ok   5 quiet @360: ok
SMOKE PASS
exit 0
F3c-a's kit smoke, recorded only (Ruling 14; superseded, not a gate):
FAIL 1 stamps drawn @390: 0 multiply draws, all small stamps, cam s 2
FAIL 2 one per pack unit @390: 6 pack units, 0 distinct stamp places
FAIL 3 stamped pixels darkened by the shade ink @390: 0 stamps checked, 0 art pixels, wrong 0
ok   4 nothing else changed @390: bleed 0
ok   5 quiet @390: ok
FAIL 1 stamps drawn @360: 0 multiply draws, all small stamps, cam s 2
FAIL 2 one per pack unit @360: 6 pack units, 0 distinct stamp places
FAIL 3 stamped pixels darkened by the shade ink @360: 0 stamps checked, 0 art pixels, wrong 0
ok   4 nothing else changed @360: bleed 0
ok   5 quiet @360: ok
SMOKE FAIL
exit 1

## Shots
handback/step-f3c-b2/r2/shots/390-test.png
handback/step-f3c-b2/r2/shots/390-sky-glow-crop-4x.png
handback/step-f3c-b2/r2/shots/390-vignette-corner-crop-4x.png
handback/step-f3c-b2/r2/shots/390-walk-crop-4x.png
handback/step-f3c-b2/r2/shots/390-test-look-on.png
handback/step-f3c-b2/r2/shots/390-test-look-off.png
handback/step-f3c-b2/r2/shots/360-test.png
handback/step-f3c-b2/r2/shots/360-sky-glow-crop-4x.png
handback/step-f3c-b2/r2/shots/360-vignette-corner-crop-4x.png
handback/step-f3c-b2/r2/shots/360-walk-crop-4x.png
handback/step-f3c-b2/r2/shots/360-test-look-on.png
handback/step-f3c-b2/r2/shots/360-test-look-off.png
The HUD pair is 390-test-look-on.png with 390-test-look-off.png, and the same pair at 360. Outside the board, 0 px differ (kit smoke check 4).

## tsc
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tsc -p tsconfig.json: none (exit 0). eslint --max-warnings 0: clean.

## Rule 8 scan
rule-8 findings: 0

## Size
numstat against the kit-push base, handback excluded: 371 insertions + 28 deletions = 399 counted lines. Limit 400. Normal band is 150-400. No file over its cap: raf-driver.ts 119 of 125, index.ts 2 of 4, sun.ts 84 of 90, FLOOR 2 of 4, sun-driver.test.ts 188 of 194, page.ts 4 of 6.

## Blobs
src/runtime/host/raf-driver.ts 3950318fbcfb1a167506b8c7726f46cb08feab73
src/runtime/render/index.ts cfeb3397ed4fca345890c957acc9b7615692f9fd
src/runtime/render/sun.ts 6c7584a8b7c705a58142a3e7797b1e0392a3ba11
tests/FLOOR ca6c07701dd95869d2f4fa3252a202729347b461
tests/runtime/render/sun-driver.test.ts 432bda86c348321809a6a8417278b710c68197f3
tools/play-stage/page.ts ec71ba265ed0afb2a7bbaa9a428ee3b820563304
Each matches the Files table. tools/art-bake/body.ts stays 4977e22cad7ab3a146442c6eca93aadbef3cdef6. The trial page was not published.

## Shipped tests (sha256, unchanged)
a4629d750cc5b7e7a168e0d4979a44041d84213d001c1f444d2faec2eb943138  tests/runtime/render/sun-driver.test.ts
Byte-identical to the kit copy. Kit SHA256SUMS checked clean.

## Decisions
No deviation from the guide's diff. No new dependency, no stored field, no switch, no clock in src. Counted lines 399 (under 400). The look-table cache is bounded by LOOK_BYTES_MAX (Law 13): least recently used fits leave first, never the current fit, and a build in progress is counted in the extra bytes. The trial page is step-f3c-b2t and was not published; the merge waits on the CEO's phone tables and his answer to the Open CEO question.
SUN_DEFAULT false · src/runtime/host/raf-driver.ts:31 · Ruling 1
SUN_READ { willReadFrequently: true } · src/runtime/host/raf-driver.ts:33 · Ruling 3
HUD_BAND "ui" · src/runtime/host/raf-driver.ts:35 · Ruling 4
LOOK_BYTES_MAX 8 * 2^20 (8,388,608 B) · src/runtime/host/raf-driver.ts:37 · Ruling 5
VIEW_B 9 (art canvas 4, read-back 4, mask 1 per art px) · src/runtime/host/raf-driver.ts:39 · Ruling 5
FIT_BUILD_SLICE_MS 4 · src/runtime/host/raf-driver.ts:41 · Ruling 6
AGAIN negative infinity (a pending build is due again at once) · src/runtime/host/raf-driver.ts:42 · Ruling 6
sun option falls back to SUN_DEFAULT · src/runtime/host/raf-driver.ts:69 · Ruling 1
a missing art context is null (no look pass) · src/runtime/host/raf-driver.ts:69 · Ruling 3
drawn backend is the art canvas when sun is on, else the board · src/runtime/host/raf-driver.ts:70 · Ruling 3
HostEnv.now missing uses a timer that returns 0, so a slice never ends and the build finishes in one frame · src/runtime/host/raf-driver.ts:73 · Ruling 6
least recently used key out, never the current fit (old.shift falls back to keep) · src/runtime/host/raf-driver.ts:77 · Ruling 5
one standing Set per driver, cleared and refilled each frame · src/runtime/host/raf-driver.ts:82 · Ruling 9
art view is one px larger each way (artW + 1, artH + 1) · src/runtime/host/raf-driver.ts:99 · Ruling 3
fit key is width x height @ tileW x tileH · src/runtime/host/raf-driver.ts:99 · Ruling 5
skip signature is the fit key, the art-px pan, the loaded image count, the lights (missing lights written as null), and the draw-list cmds; stats.rev is left out because touch and scene bumps would defeat the skip · src/runtime/host/raf-driver.ts:122 · Ruling 7
no skip while the art backend is busy · src/runtime/host/raf-driver.ts:124 · Ruling 7
sun true in Test and exported games · tools/play-stage/page.ts:53 · Ruling 1
page passes the browser ms timer as HostEnv.now · tools/play-stage/page.ts:36 · Ruling 10
SUN_PACK_B 8 · src/runtime/render/sun.ts:71 · Ruling 5
FIELD 2^17 · src/runtime/render/sun.ts:73 · Ruling 5
word layout: glow and the vignette's low 15 bits in word 0; the vignette's top 2 bits, wash and the two flags in word 1 (LOW_BITS 15, UP 2) · src/runtime/render/sun.ts:74 and src/runtime/render/sun.ts:80 · Ruling 5
NO_STAND empty list, for a draw list with no standing cmds · src/runtime/render/sun.ts:92 · Ruling 9
sunTop's stand argument defaults to a fresh Set when the caller passes none · src/runtime/render/sun.ts:95 · Ruling 9
the passed set is cleared before it is refilled · src/runtime/render/sun.ts:101 · Ruling 9
NONE 0 and SAME 1, kept from F3c-b1 (a missing typed-array read adds nothing; a missing scale keeps the pixel) · src/runtime/render/sun.ts:24 · Law 12
tests/FLOOR 1356 = the base's 1346 + 10 · tests/FLOOR:1 · Ruling 15 (G2 is already on the base; no re-sum)

## Helpers & self-review
- Review agent: read-only check of the six blobs, the porcelain file list, look callers, no clock in sun.ts or raf-driver.ts, every new ??, the named exports, and Rule 8. All seven checks passed. sun: true is only in tools/play-stage/page.ts. The shipped test keeps the kit's own bare ?? literals; check:diff does not flag them.
- Plant runner: F3c-b2, F3c-b1, F3c-a, F3c-T3, F3c-T2, F3c-T, F3b, G1, F4a, F3a, F2b, F2a2b, F2a2a, F2a1 and F0c, stopping if any file outside the six was left dirty. Each printed its caught line and restored. The sets the guide marks r1-cited were not re-run.
- Smoke runner: the 25 smokes, each solo, then the kit smoke (shots saved under this hand-back) and F3c-a's kit smoke recorded only. Untracked shot files the older smokes wrote under other hand-back folders were removed and are not in the commit.
- Self-review: Acceptance blobs and 399 lines done; green 1356/0 done; gate lines done; tools tsc is the three base errors only and root tsc is none done; plants as the guide lists done; 25 smokes and the kit smoke done; F3c-a kit smoke recorded done; nothing in src/core or src/sim done; no clock in src done; body.ts blob unchanged done. QA checklist: G1 plants caught and the shipped test verbatim done; G2 typecheck exit 0 done; G3 no new phase write done; G4 no interface beyond the guide's diff done; G5 do-not-touch paths absent done; G6 only the Files list done; G7 399 lines, each file under its cap done; G8 check:law and check:state OK done; G9 every kept default named done; G10 each acceptance line above done.
