# TileEngine

TileEngine is a mobile-first, offline-first engine for top-down grid turn-based games.

It is in development. The engine is built step by step by Grok Build from [handoff/steps/](handoff/steps/). Where it stands now is [docs/maker/roadmap.md](docs/maker/roadmap.md). The rebuild record is [docs/rebuild/README.md](docs/rebuild/README.md), and the current builder order is [docs/maker/ux/maker-overhaul-plan.md](docs/maker/ux/maker-overhaul-plan.md).

## Where it stands

As of main `b402fbee` (roadmap r16 and plan r9, on the ART1c2 merge `694ace93`, 1223 tests; [docs/rebuild/README.md](docs/rebuild/README.md) row 44):

- **Merged:** the Phase 1 play steps through P1-9 (P1-8 PR #74, merge `2af5c52`; P1-9 PR #75, merge `78f82be`), then the maker steps through ART1c2 (PR #124, merge `694ace93`, 1223 tests): F2b (PR #122, merge `4e93f231`, 1216 tests), ART1c1 (PR #123, merge `a47dcb18`, 1220 tests, the bush stamps), ART1c2 (PR #124, merge `694ace93`, 1223 tests, the oak and the fence). The full list is in [docs/maker/roadmap.md](docs/maker/roadmap.md).
- **Current:** ART1d (houses and units) runs in three parts. The ART1d1 house-body kit is on main in `0a778b79`; the guide is `docs/maker/steps/step-art1d1-house-body.md`, floor 1225. Not yet merged. The boy, the farmer and the knight come from the ART1d recipe.
- **Then:** ART1e, ART2, F3a (while the CEO judges ART2), F3b (after his pass), F3c (an open method decision), F4, F5, F6. ART1c–e run right after F2b and before ART2 (ruled 28 Nov 17:32 London, via CoS; [docs/maker/ux/maker-overhaul-plan.md](docs/maker/ux/maker-overhaul-plan.md) L88, L90).

[docs/foundation/STATUS.md](docs/foundation/STATUS.md) is the completion record for the Phase 1 play steps.

## Run it

Tested on Node 24.22.1 (`.nvmrc` is `24`; `package.json` `engines` is `>=22.18.0`).

```sh
npm ci
npm run green
npm run sim
node tools/serve.ts        # then open http://localhost:8734/tools/play-stage/
```

`npm run green` runs the tests, typecheck, lint, dependency check, and the state and build-law checks. `npm run sim` runs the 50-seed match report. `tools/serve.ts` serves the source tree (optional port argument, default 8734) so the play stage runs in a browser.

## Build it

- **Static play page (Render / gh-pages):** `node tools/play-stage/build.ts <empty folder> [commit]` writes a play-only static build with a `build.json` that names the commit. The checkout must be clean.
- **APK:** the P1-9 play-only wrapper is on main (PR #75, merge `78f82be`). The official engine does not export an APK (CEO 2026-11-27 09:40 and 13:57 London, via CoS). Step 11b is a debug APK of an exported game, to sideload on the CEO's phones (`docs/maker/steps/step-11b-debug-apk.md` L1); the roadmap calls it game-only and sideloaded (`docs/maker/roadmap.md` L252). The wrapper is built with `node tools/apk/build.ts --web tools/apk/www`, then `node tools/apk/build.ts --apk`. The 11b path is `node tools/apk/build.ts --game [<zip>]` (`tools/apk/build.ts` on `9b9c8ce4`). Both still need the Capacitor Android project and SDK on the machine (an ops step, not a builder step).

## Docs

- [docs/maker/roadmap.md](docs/maker/roadmap.md) — current maker status and the build order
- [docs/rebuild/README.md](docs/rebuild/README.md) — how each shipped step was built
- [docs/maker/ux/maker-overhaul-plan.md](docs/maker/ux/maker-overhaul-plan.md) — the maker overhaul and art track
- [docs/foundation/STATUS.md](docs/foundation/STATUS.md) — the Phase 1 play-step completion record
- [BUILD_GUIDE.md](BUILD_GUIDE.md) — how a step is built
- [handoff/README.md](handoff/README.md) — the Grok Build kit
- [docs/core-spine-slices.md](docs/core-spine-slices.md) — the slice plan
