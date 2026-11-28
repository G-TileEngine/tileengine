# TileEngine

TileEngine is a mobile-first, offline-first engine for top-down grid turn-based games.

It is in development. The engine is built step by step by Grok Build from [handoff/steps/](handoff/steps/). Where it stands now is [docs/maker/roadmap.md](docs/maker/roadmap.md). The rebuild record is [docs/rebuild/README.md](docs/rebuild/README.md), and the current builder order is [docs/maker/ux/maker-overhaul-plan.md](docs/maker/ux/maker-overhaul-plan.md).

## Where it stands

As of main `9b9c8ce4` (the F2b kit, on the ART1b2 merge `baf0a90a`, 1212 tests; [docs/rebuild/README.md](docs/rebuild/README.md) row 41):

- **Merged:** the Phase 1 play steps through P1-9 (P1-8 PR #74, merge `2af5c52`; P1-9 PR #75, merge `78f82be`), then the maker steps through ART1b2 (PR #121, merge `baf0a90a`, 1212 tests). The full list is in [docs/maker/roadmap.md](docs/maker/roadmap.md).
- **Current:** F2b (My games: hero card, Continue, reopen the last stage). The kit is on main in `9b9c8ce4`; the guide is `docs/maker/steps/step-f2b-my-games.md`, floor 1216. Not yet merged.
- **Then:** ART1c, ART1d, ART1e, ART2, F3a, F3b, F4, F5, F6. ART1c–e run right after F2b and before ART2 (ruled 28 Nov 17:32 London, via CoS; [docs/maker/ux/maker-overhaul-plan.md](docs/maker/ux/maker-overhaul-plan.md) L87, L89).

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
