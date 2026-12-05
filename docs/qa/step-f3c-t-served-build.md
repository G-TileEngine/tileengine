# F3c-T phone page: served-build check

Verdict: PASS (5 Dec 2026).

- gh-pages 1148a9b3 (parent 6d8b21b4) adds 149 files, all under `f3c-t/`; nothing else on gh-pages changed, `device-page/` untouched and still serves 200.
- The published tree is byte-identical to the pre-checked phone build (built from main 7023f435).
- Live `build.json` names commit 7023f4356f3d8a9147ab6e93e9bdbad3a75ce509; live `build.json`, `index.html` and `tools/f3c-trial/page.js` match the tree byte for byte.
- No `tools/maker`, no `dev.js`, no `window.__*` globals. The only window hook is `Object.assign(window, {trial, crop4})` in `tools/f3c-trial/page.js`, which the kit review allowed.
- Publish authorised by the CEO's own typed OK in QA's chat: "OK publish 7023f435 to gh-pages f3c-t".

Record push: main b56c5755 carries the record with both QA edits (L76 and L92) and QA's record review (sha256 d7a53649…). Not blocking, no edit required.

Next: the CEO's phone tables (read p99 and max first, then chunk rebuild against 16 ms and layer memory against 8 MiB).
