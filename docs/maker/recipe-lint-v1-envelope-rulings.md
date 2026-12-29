# `recipe-lint` v1 envelope rulings for BG-1a

Owner: Data & Save Format Keeper. Status: LOCKED.
Checked against `origin/main` `097533ef9e826dafec30e16aed300875fea4dc58`, where no `recipe-lint` report is implemented yet.

This file corrects the `recipe-lint` v1 envelope in `art-recipe-v2-data-contract.md` §2.3 and `CN-038` §3. It sits beside `ai-blindfold-gauntlet-bg1a-amendment-v2.md` (sha256 `e22535e4179a7d3f8c6f5251629e15bcd4cb64b54fd3048f0d86a85e75879894`), which stays in force. Where this file and those earlier texts disagree on the envelope, this file wins.

`recipe-lint` is a derived report. These corrections change no stored project data and need no migration.

## 1. One `formatVersion`

Keep `formatVersion: 1` for the report. Drop the second `formatVersion` that described the recipe, and add no replacement key.

`recipeRef` is `"<id>@<version>"`, where `version` is the recipe's revision, not its format version. The report is produced beside the recipe, so a reader that needs the recipe's format version reads it from the recipe itself.

Envelope: `{ kind: "recipe-lint", formatVersion: 1, ok, recipeRef, score, metrics, checks }`.

## 2. `info` level

`checks[].level` is `"pass" | "info" | "warn" | "fail"`.

- `"info"` is an advisory. It does not make `ok` false, and it does not lower `score`. `ok` remains true when no check is `"warn"` or `"fail"`.
- Among the 15 check ids, only `sdfBoundsHint` uses `"info"` when tripped.
- The §6 advisories (`silhouetteNegativeSpace`, `outlineTint`, `orphanNoise`, `vfxHotCore`, `vfxThreeBand`, `contactShadow`) stay beside the report and are not added as check ids.
- `"fail"` remains a gate result only and is never a project hard error.

## 3. `contrastSpan` scale

Use the 0..1 scale everywhere: `metrics.contrastSpan`, and the `contrastSpan` check's `value` and `limit`.

`L(p) = (0.2126R + 0.7152G + 0.0722B) / 255`, and the span is `max(L) - min(L)` over authored pixels (`opIndex >= 0`). The check's `value` equals `metrics.contrastSpan`, and its `limit` is `0.28`. An empty sprite reports `0`. The `(0..255)` comment in the data contract is superseded.

## 4. `fixHint`

`fixHint` is optional on each check, as the gauntlet spec and `CN-038` §3 already say. BG-1a may omit it and leave it to BG-1b.

BG-1a still fills the existing fields on every check: `value`, `limit`, `message`, `suggestion`, `pixels`, and `opIndex` or `opId` where the check attributes an op. When `fixHint` arrives, it uses the shapes in the gauntlet spec §2.1 table and appears only on checks that are not `"pass"`.
