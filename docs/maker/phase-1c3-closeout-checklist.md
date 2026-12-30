# Phase 1c.3 closeout checklist

Maps every locked item from the four Phase 1c.3 specs to BG-1a, BG-1b, or a parked note with a reason.

Specs:

- `docs/maker/ai-blindfold-gauntlet-lint-macros.md` (lint-macros)
- `docs/maker/ai-blindfold-fix-rules.md` (fix-rules)
- `docs/maker/ai-blindfold-gauntlet-bg1a-amendment-v2.md` (amendment v2)
- `docs/maker/recipe-lint-v1-envelope-rulings.md` (envelope)

Amendment v2 wins over the original spec. Envelope rulings win on the envelope.

No runtime or editor caller uses `lintRecipe` or the macro catalog yet. Both are exported from `src/art/index.ts` for later callers.

## Compatibility ruling

| Item | Source | Where | Note |
|---|---|---|---|
| No breaking change to locked art-recipe v2 | lint-macros lines 15 | BG-1a and BG-1b | Lint stays derived. No schema change. |
| No new hard errors | lint-macros lines 16 | BG-1a and BG-1b | Checks warn, fail the Roll-4 gate, or stay info. H1–H6 unchanged. |
| Fixes solved by macros plus lint | lint-macros lines 18-27 | BG-1a and BG-1b | Split across the two slices as below. |
| v2.1 addendum candidates | lint-macros lines 28-32 | Parked | Deferred until after Wave 2. Out of this phase. |

## Fifteen checks

| Item | Source | Where | Note |
|---|---|---|---|
| `edgeClip` | lint-macros line 79 | BG-1a | |
| `floatIslands` | lint-macros line 80 | BG-1a | Amendment A10. |
| `fillRatio` | lint-macros line 81 | BG-1a | |
| `footGap` | lint-macros line 82 | BG-1a | BG-1b reports sunk `limit: -1`. |
| `vfxGroundShadow` | lint-macros line 83 | BG-1a | |
| `occludedOps` | lint-macros line 84 | BG-1a | |
| `mirrorWeaponTrap` | lint-macros line 85 | BG-1a | |
| `contrastSpan` | lint-macros line 86 | BG-1a | |
| `readability1x` | lint-macros line 87 | BG-1a | |
| `outlineDoubles` | lint-macros line 88 | BG-1a | Amendment A9. |
| `bgContrast` | lint-macros line 89 | BG-1b | Only when the caller supplies backgrounds. |
| `frameJitter` | lint-macros line 90 | BG-1b | Caller frames. Tagged motion is caller context. |
| `tileSeam` | lint-macros line 91 | BG-1b | Read as A2-1g-R1. |
| `paletteLock` | lint-macros line 92 | BG-1b | Amendment A6.2 allows derived outline colours. EA ruling BG-1b-R1: no format change. |
| `sdfBoundsHint` | lint-macros line 93 | BG-1a | Info. |

## Readability reasons

| Item | Source | Where | Note |
|---|---|---|---|
| `faceTooSmall` | lint-macros line 99 | BG-1a | |
| `eyesMerged` | lint-macros line 100 | BG-1a | |
| `eyeTooSmall` | lint-macros line 101 | BG-1a | |
| `eyeContrast` | lint-macros line 102 | BG-1a | |
| `weaponMerged` | lint-macros line 103 | BG-1a | |
| `weaponTooSmall` | lint-macros line 104 | BG-1a | |
| `weaponBroken` | lint-macros line 105 | BG-1a | |
| `speckle` | lint-macros line 106 | BG-1a | |

## Macros and UX aliases

| Item | Source | Where | Note |
|---|---|---|---|
| M1 | lint-macros lines 114-118 | BG-1b | Spec JSON block. |
| M2 | lint-macros lines 120-135 | BG-1b | Two spec JSON blocks. |
| M3 | lint-macros lines 137-141 | BG-1b | Spec JSON block. |
| M4 | lint-macros lines 143-151 | BG-1b | Spec JSON block. |
| M5 | lint-macros lines 153-160 | BG-1b | Spec JSON block. |
| M6 | lint-macros lines 162-166 | BG-1b | Spec JSON block. |
| M7 | lint-macros lines 168-169 | BG-1b | No spec JSON. Minimal block that follows the rule. |
| M8 | lint-macros lines 171-173 | BG-1b | No spec JSON. Minimal block that follows the rule. |
| M9 `bust32_face` | lint-macros line 329 | BG-1b | Alias only, reserved, no recipe. |
| §6.2 aliases `eyes_v2b`, `held_item`, `tint_outline`, `contact_shadow`, `cluster_tiers`, `roof_34`, `vfx_three_band`, `bust32_face` | lint-macros lines 318-329 | BG-1b | Stored only in the alias map. |
| fix-rules proposed macros | fix-rules lines 127-138 | BG-1b | Same eight UX names, reconciled in §6.2. |

## Starters

| Item | Source | Where | Note |
|---|---|---|---|
| §4 twelve hardened starters | lint-macros lines 176-252 | BG-1a | Shipped as the 12 hardened fixtures. |
| §5 24-run suite | lint-macros lines 254-289 | BG-1a | 12 hardened score 100, 12 naive fail. BG-1b keeps that result. |

## UX aliases and advisories

| Item | Source | Where | Note |
|---|---|---|---|
| Adopted `eyeBar`, `heldItemSeparation`, `footBaselineClamp`, `floatingParts` | lint-macros lines 301-307 | BG-1a | Aliases of existing checks and reasons. |
| Info advisories `silhouetteNegativeSpace`, `outlineTint`, `orphanNoise`, `vfxHotCore`, `vfxThreeBand`, `contactShadow` | lint-macros lines 303-313 | Parked | Harness signals beside the report. They never change `checks`, `ok`, or `score`. |
| Deferred `vfxSpikeShape`, `topDown34Ratio`, `foliageTiers`, `pillowShade` | lint-macros lines 310-314 | Parked | Spec defers them as visual-style checks. |
| §6.3 threshold tweaks | lint-macros lines 331-337 | Parked | Notes back to UX for the advisory probe. Not lint checks. |
| §6.4 re-verification | lint-macros line 341 | BG-1a | Advisories do not change the 24 results. |
| fix-rules §3 proposed lint rules | fix-rules lines 106-125 | BG-1a and parked | Adopted ids landed in BG-1a. Advisories and deferred checks stay parked. |
| fix-rules author guidance and failure catalogue | fix-rules lines 7-104 and 140-149 | Parked | Author advice, not a lint implementation item. |

## Amendment v2

| Item | Source | Where | Note |
|---|---|---|---|
| A0 sampling and outline differences | amendment v2 lines 14-23 | BG-1a | Explains §5 versus the shipped bake. |
| A1 `anchorForwardRef` | amendment v2 lines 25-29 | BG-1a | |
| A2 measurements and foot baseline | amendment v2 lines 31-47 | BG-1a | |
| A3 `speckle`, `eyeContrast`, `eyesMerged` | amendment v2 lines 49-64 | BG-1a | |
| A4 `edgeClip`, `floatIslands`, `contrastSpan` | amendment v2 lines 66-74 | BG-1a | |
| A5 naive fixtures | amendment v2 lines 76-82 | BG-1a | |
| A6 / A6.1 24-run verification | amendment v2 lines 84-132 | BG-1a | Kept by BG-1b. |
| A6.2 coverage of `paletteLock`, `frameJitter`, `tileSeam`, `bgContrast` | amendment v2 lines 134-154 | BG-1b | |
| A7 roles into readability | amendment v2 line 158 | BG-1a | |
| A7 `tileSeam` uses A2-1g-R1 | amendment v2 line 159 | BG-1b | |
| A8 laws | amendment v2 lines 161-163 | BG-1a and BG-1b | |
| A9 `outlineDoubles` | amendment v2 lines 165-188 | BG-1a | |
| A10 `floatIslands` | amendment v2 lines 190-198 | BG-1a | |

## Envelope rulings

| Item | Source | Where | Note |
|---|---|---|---|
| §1 one `formatVersion` | envelope lines 10-16 | BG-1a | Always 1. |
| §2 `info` level | envelope lines 18-25 | BG-1a | |
| §3 `contrastSpan` scale | envelope lines 27-31 | BG-1a | |
| §4 `fixHint` | envelope lines 33-37 | BG-1b | Optional, only on non-pass, §2.1 shapes. |
