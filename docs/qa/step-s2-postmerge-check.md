# Step S2 r1 post-merge check and Phase 0 Gate re-audit

PR #198 (`step/s2-r1-chatA`) merged to `main` at `64d7bcedd7930445c9800a1a929ac86c9c4adf0f`.
Independent QA, fresh anonymous clone. Merge time 2026-12-23 16:35 London.

## Verdict

- **Post-merge: PASS**
- **Phase 0 Gate: PASS**

No must-fix. gh-pages was not touched and was not published.

## 1. Remote and merge

- `git ls-remote`: `refs/heads/main` = `64d7bcedd7930445c9800a1a929ac86c9c4adf0f`; `refs/heads/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (unchanged); `refs/heads/step/s2-r1-chatA` = `a89857100a78736198935697b081af803bb95128`.
- Clone HEAD = `64d7bcedd7930445c9800a1a929ac86c9c4adf0f`, "Merge PR #198: feat(maker): Step S2 r1 — Phase 0 sweep (labels, cleanup, Blocks toggle & Units undo toast)".
- Parents: `1efc4eb474cc51ea9a1c084fad1447e1da033fdc` (Master Plan r3.4) + `a89857100a78736198935697b081af803bb95128` (QA-approved S2 tip).
- Tree: `bcc6d8bca55b04e83f87f3ed21ea3167326d7525`.
- `git diff a8985710..64d7bced --name-only` = only `docs/maker/master-plan-2026-12-23.md`. Zero code or test drift against the approved tip.

### Permanent pins on merged main

| Pin | Value | Result |
| --- | --- | --- |
| `tools/art-bake/body.ts` blob | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | match |
| `src/types/core-types.ts` sha256 | `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f` | match |
| b2s `SHA256SUMS` sha256 | `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` | match, `sha256sum -c` 4/4 OK |
| `.dependency-cruiser.cjs` blob | `6fa4688e86cd71b71224138fc0c0657755b19780` | match |
| `package.json` blob | `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e` | match |
| `scripts/check-law.sh` blob | `31fad1cf8014b953a13f0a8896565da58693d912` | match |

### Do-not-touch trees

Unchanged against the approved tip `a8985710` and against S1 `9cedd51e`:

- `tools/f3c-trial` `9ca3f329a192b0685aec0a1214264b109a3880ab`
- `tools/f3c-b-trial` `2f26cb95709925a55e80054b9dda0c5634fbf2ed`
- `src/core` `711040ec71641b2a523a08e962a0a97bdc46e48e`
- `src/sim` `c1c58bfce069defc2d263c5254e4edd2f871b1cf`
- `tools/export` `16029b94ec5b4aa462c52148486ff6cc35c30132`
- `src/runtime` `e5ee2ed5b0797f12d04a1e9ba1f83412df8cda33`

## 2. Gates on merged main

- `npm ci`: exit 0, added 135 packages.
- `npm run green`: exit 0. **1549 pass, 0 fail**. `check:floor OK (pass 1549, floor 1549)`. `typecheck` 0, `typecheck:tools` 0, `eslint --max-warnings 0` clean, depcruise clean (202 modules, 572 dependencies), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`. Fresh `TMPDIR` empty afterwards (0 leaks).
- `npm run typecheck`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- Targeted: `checks-box-paths` 7/7 and `s2-sweep-labels-cleanup` 8/8, **15/15**.
- b2s smoke: port 4311 **37/37 SMOKE PASS**, port 4312 **37/37 SMOKE PASS**, port 4313 **37/37 SMOKE PASS**.

## 3. Live headless Chrome touch (390x844 and 360x800, DPR 3, touch)

0 console errors and 0 page errors.

The combined live script reported 36/38. The two failures were both "S1 collapsed tray strip clears toast", and only because placing Moss Crate while the tray is minimised does not raise a toast (`toast: null`). That is a harness gap, not a product miss. Re-run: minimise the Objects tray, then place the Blank NPC. The toast appears and clears the strip, matching the S1 post-merge numbers:

- 390: toast 16,614 358x76, bottom 690, strip top 700, overlap **0**, gap **10** px. Undo hit test returns Undo.
- 360: toast 16,570 328x76, bottom 646, strip top 656, overlap **0**, gap **10** px. Undo hit test returns Undo.

All other live checks passed at both sizes:

- Demo cells 48x48, Blank cells 44x44, no horizontal overflow.
- Play icon transform `matrix(1, 0, 0, 1, 1.5, 0)`. Stage-row margin-top `10px`.
- P1-5 Objects drawer `["Oak 400","House Red","Oak 417","Moss Crate"]` on Demo and Blank; collapsed pill `House Red`.
- P1-6 `Lighting / Day` then `Lighting / Night`.
- P1-4 radial hub "House Red" on white pill `rgb(255, 255, 255)`, text `rgb(18, 20, 26)`, radius 999px.
- P2-8 radial tap opens (1), catch closes (0), long-press opens (1).
- CEO bug 1: Demo house-1 Blocks On, Off then On works. Unit collision closes the radial and Details shows `Can't block here — a unit is standing on this spot.`
- CEO bug 2: slider same node, `Changed · Undo` toast, Undo restores 9 to 10 to 9.
- S1 P1-3 Effects toast clears studio controls, hits 0.
- S1 P1-2 Dismiss right 321 vs rail left 346 at 390, and 291 vs 316 at 360, gap 25 px. Hit tests return Dismiss.
- P2-9 Demo Test `glReads=0`; image reads stay 9 while draws advance (16 to 26 at 390, 17 to 26 at 360).
- Demo Test: scene has 7 units at (0,8), (1,8), (2,0), (3,0), (3,4), (4,4), (5,4). Screenshots at both sizes show **7/7** units and the whole 6x9 map framed.
- P1-7 Demo: at 390 the opening camera is `x -1.5, y -22, s 2` and a pan does not move it, because the whole map already fits and the camera is clamped. At 360 the opening camera is `x 0, y -11, s 2`; a pan moved `x` to 12; Recentre restored `x 0, y -11, s 2`. Recentre screenshots match the opening frame.
- Blank Test floor grid: lines every 144 device px (48 CSS px).
- Blank Test units, S1 setup (NPC at 2,7, Enemy at 5,9, team start at 3,11, unit on the team): scene lists all 3, and screenshots at 390 and 360 show **3/3** placeholder squares (tan, red, blue) on the grid.
- A single new NPC at (2,7) with no team unit is in the scene and is drawn, but on open it sits off the left edge because Recentre centres the map when there is no player-side unit. A pan brings the tan square into view. This matches the camera rule unchanged since S1 (`tools/play-stage` is unchanged since S1). It is not a missing-unit regression.

## 4. Phase 0 Gate re-audit

Checklist from the pre-sweep Blank/Demo audit. `docs/qa/pre-sweep-blank-demo-audit.md` is not in the repo; the locked audit copy was used.

| Item | Where fixed | Re-audit on 64d7bced | Result |
| --- | --- | --- | --- |
| P0-1 Test draws no units | M1-1o | Demo Test 7/7 units at both sizes. Blank Test 3/3 placed units on the S1 setup at both sizes. | PASS |
| P1-1 Blank cells under 44 px | S1 | Blank cells 44x44, Demo 48x48, no overflow. | PASS |
| P1-2 Dismiss covered by rail toggle | S1 | Gap 25 px at both sizes; hit tests return Dismiss. | PASS |
| P1-3 Effects toast covers Reset | S1 | Effects toast hits 0. Collapsed tray gap 10 px, overlap 0. | PASS |
| P1-4 Radial hub "House Red" hard to read | M1-1o | White pill backing, dark text, both sizes. | PASS |
| P1-5 Objects drawer raw slugs | S2 | Friendly names on Demo and Blank; collapsed pill `House Red`. | PASS |
| P1-6 Lighting rail always "Night" | S2 | Label tracks `Lighting / Day` and `Lighting / Night`. | PASS |
| P1-7 Test opens zoomed in; Recentre does not fit | M1-1o | Demo opens with the whole 6x9 framed. Recentre restores that frame (360 pan x 0 to 12 and back to 0; 390 already clamped to the fit). | PASS |
| P2-1 Dead CSS `.test-wrap` | S2 | Only the S2 test asserts it is absent. | PASS |
| P2-2 Dead selector `.btn.soon` | S2 | Only the S2 test asserts it is absent. | PASS |
| P2-3 Unused `drawerState` | S2 | Only the S2 test asserts it is absent. | PASS |
| P2-4 Unused `curveTotal` and `LINK_TYPES` | S2 | Only the S2 test asserts they are absent. | PASS |
| P2-5 Unused core-types exports | deferred | `src/types/core-types.ts` is permanently pinned and unchanged. Intentionally not done. | DEFERRED |
| P2-6 Unused parameters | S2 | `apply(pick)` has no `book` parameter. `toolHtml` `host` is read (`host.files`), so it is live. | PASS |
| P2-7 19 private `esc` copies | S2 | None of the 19 listed Maker modules still define `esc`. Shared `tools/maker/html.ts` is imported by 19 Maker modules. | PASS |
| P2-8 Repeated pointer listeners | S2 | One `POINTER_EVENTS` loop in `home.ts`. Radial tap, catch and long-press still work. | PASS |
| P2-9 part 1 box path in `core-types.ts:5` | deferred | `box-paths` still reports 1 hit at line 5. Pinned file, intentionally skipped. | DEFERRED |
| P2-9 part 2 GL ReadPixels warning | S2 | `willReadFrequently` CPU read; live `glReads=0`. | PASS |
| CEO bug 1 Blocks on wall / house-1 / Details message | S2 | house-1 blocks by default and toggles; collision message exact. | PASS |
| CEO bug 2 Units slider Undo toast | S2 | Same slider node, toast, Undo restores the value. | PASS |
| CEO polish stage-row gap and Play icon | S2 | 10 px gap; Play icon nudged 1.5 px. | PASS |

**Phase 0 Gate: PASS.** Every P0, P1 and P2 item is either fixed and re-checked on merged main, or intentionally deferred because `src/types/core-types.ts` is pinned (P2-5 and P2-9 part 1).

## 5. Notes

- Non-blocking: `tools/maker/unit-diagram.ts` and `tools/maker/art.ts` still have their own `esc`. They were not in the audit's list of 19 copies.
- Non-blocking observation, not a gate fail: Blank Test with only an NPC and no player-side unit opens centred on the map, so an NPC near the left edge can start off-screen. The unit is drawn; a pan shows it. The S1 setup with a team unit keeps all 3 in view.
- Nothing was pushed or published.
