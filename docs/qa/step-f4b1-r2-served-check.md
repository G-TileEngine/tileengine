# F4b1 r2: QA served check of the live f4b/ page

QA & Build Guard, 16 Dec 2026, 23:10 London. Follows `step-f4b1-r2-pr161-review.md` (sha256 `04844d91…`) and replaces the r1 verdict in `step-f4b1-served-check.md` (FAIL) for the live page. Neither earlier doc is edited.

## Verdict

**PASS.** The live page draws the oaks, the house and the cast layer, and it is byte-identical to the build QA staged and checked before the publish.

## Publish

- The CEO typed "OK publish faea7c6c to gh-pages f4b/" in QA's chat at 22:46 London. It names the PR #161 branch tip `faea7c6cdde67ea9c403a92633799368157da667`.
- gh-pages `893d2570c77907a8d2f0819053acd927931c7827` (22:50 London), parent `28cb5a9e`. The commit message carries the CEO's OK text. 14 paths changed, all under `f4b/`, and no path outside `f4b/` changed.

## What QA checked on the live page

- QA fetched all 159 files from https://g-tileengine.github.io/tileengine/f4b/ with a cache-busting query. Every one returned 200. All 159 match QA's pre-publish list (sha256 `50e2fdc0562bf055959cb0edb09a35521cdfb259374866a39a01ff8f226875de`), and `build.json` names `faea7c6c…`.
- Box paths: `/tmp/`, `/home/` and `file://` have 0 hits. `/workspace` appears only as the carry-16 provenance strings.
- The kit `served.mjs` (`c8497f2b…`, kit sums OK) ran on the live copy and printed SERVED SMOKE PASS on 3 of 3 runs. 3 of 3 object assets were known, and the page was quiet at 390 and 360. Cast chunk draws were 10 at 390 and 17 at 360 on every run. CoS's 12 at 390 is the same timing-window count noted in the PR #161 review; the gate is >0.
- The served shots at 390 and 360 show both oaks, the house and the oak's cast shadow. The canopy and braziers are absent, as the r2 docs state.
- The merge guard on main `1cd043d0`: `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` is still `cb9e37b4…f42f`.

## Repro

Fetch every path in the pre-publish list from the live `f4b/` URL, check it with `sha256sum -c`, then run `node handoff/steps/tests/step-f4b1-r2/served.mjs . <port> <downloaded folder> <shots folder>` from a clean checkout of `faea7c6c`.

## Next gates

The phone rows on the live `f4b/` page (S21 Chrome gated, Red Magic Game Space WebView gated, Red Magic Chrome report-only, per the 14 Dec rulings). Then the CEO's own merge OK for PR #161, the merge with #160 closed as superseded, and the QA post-merge check. Carry row 31 (EA, the lit look with cast) stays open and gates RE.
