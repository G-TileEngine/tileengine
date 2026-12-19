# TileEngine

TileEngine is a mobile-first, offline-first engine for top-down grid turn-based games.

It is in development. The engine is built step by step by Grok Build from [handoff/steps/](handoff/steps/). Where it stands now is [docs/maker/roadmap.md](docs/maker/roadmap.md), the shipped feature list is [docs/maker/features.md](docs/maker/features.md), the rebuild record is [docs/rebuild/README.md](docs/rebuild/README.md), and the maker overhaul plan is [docs/maker/ux/maker-overhaul-plan.md](docs/maker/ux/maker-overhaul-plan.md).

## Where it stands

As of `main` `fd533047` (1441 tests, `tests/FLOOR` 1441; [docs/rebuild/README.md](docs/rebuild/README.md) row 81):

- **Merged:** the Phase 1 play steps (P1-1 through P1-9), the maker foundation and art/overhaul steps through F6b (PR #168, merge `d7ab66b3`), Checks A–C r1 (PR #170), and **RE Milestone 1 complete**:
  - **RE1a** bake core (PR #169)
  - **RE1b** recipe interpreter and bounded LRU cache (PR #171)
  - **RE1c1 / RE1c2** `art-recipe` v1 reader, validation, and project recipe loading (PR #172, PR #173)
  - **RE1d** editor recipe draws and Objects picker swatches (PR #174)
  - **RE1e** Test/runtime recipe draws, Editor↔Test parity, stage-scoped Test gate, and `moss-crate@1` fixture (PR #175)
  - **RE1f** frozen PNG export baking and `moss-crate@1` in `data/templates/demo.tileproj` (PR #176, merge `7f0aef56`)
- **Current:** Post-RE Pause & Audit gate (docs sync, feature inventory, and a 1-step code tidy).
- **Next:** Maker UX & Camera Pass, followed by Effect Designer v4 and post-M1 recipe authoring.

See [docs/maker/features.md](docs/maker/features.md) for the concise feature inventory and [docs/foundation/STATUS.md](docs/foundation/STATUS.md) for the Phase 1 play-step completion record.

## Run it

Tested on Node 24.22.1 (`.nvmrc` is `24`; `package.json` `engines` is `>=22.18.0`).

```sh
npm ci
npm run green
npm run sim
node tools/serve.ts        # then open http://localhost:8734/tools/play-stage/
```

`npm run green` runs the tests, typecheck, lint, dependency check, and the state and build-law checks. `npm run sim` runs the 50-seed match report. `tools/serve.ts` serves the source tree (optional port argument, default 8734) so the play stage and maker run in a browser.

## Build it

- **Static play page (Render / gh-pages):** `node tools/play-stage/build.ts <empty folder> [commit]` writes a play-only static build with a `build.json` that names the commit. The checkout must be clean.
- **APK:** the P1-9 play-only wrapper is on `main` (PR #75, merge `78f82be`). The official engine does not export an APK; Step 11b is a game-only debug APK sideloaded onto test phones (`docs/maker/steps/step-11b-debug-apk.md`). Build the wrapper with `node tools/apk/build.ts --web tools/apk/www` then `node tools/apk/build.ts --apk`, or an exported game with `node tools/apk/build.ts --game [<zip>]`. Both need the Capacitor Android project and SDK on the machine (an ops step, not a builder step).

## Docs

- [docs/maker/features.md](docs/maker/features.md) — concise shipped feature inventory
- [docs/maker/roadmap.md](docs/maker/roadmap.md) — current maker status and the build order
- [docs/rebuild/README.md](docs/rebuild/README.md) — how each shipped step was built
- [docs/maker/ux/maker-overhaul-plan.md](docs/maker/ux/maker-overhaul-plan.md) — the maker overhaul and art track
- [docs/foundation/STATUS.md](docs/foundation/STATUS.md) — the Phase 1 play-step completion record
- [BUILD_GUIDE.md](BUILD_GUIDE.md) — how a step is built
- [handoff/README.md](handoff/README.md) — the Grok Build kit
- [docs/core-spine-slices.md](docs/core-spine-slices.md) — the slice plan
