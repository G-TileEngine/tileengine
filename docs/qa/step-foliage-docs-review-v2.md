# QA re-review: Phase 1c.4 docs v7d (foliage)

**Verdict: OK TO SEND.** This supersedes the NEEDS REWORK verdict in `step-foliage-docs-review.md` (sha256 `2f876f053830d632a2d3c5d64169fee357fcae56f0f6bcc65ea56d962cd9ed8e`). The one must-fix is resolved.

## Inputs (folder `foliage-docs-v4/`)

| File | Lines | sha256 |
|---|---|---|
| `phase-1c4-slice-plan.md` | 108 | `447769cd4c34c7dc0a3421e18225e8d7cde2595c14381831c40cc833aef03061` |
| `phase-1c4-checklist.md` | 88 | `c42aeee2b7b23d14f72ceab3a458830db9be881cf0ad87e81df0ad4f6c416052` |
| `SHA256SUMS` | 2 | `99d8da32de697a63f46a15066c16557dba9e3444135e5624cf9a95d1e23ce16b` |

All hashes match, and both files pass `sha256sum -c`. Fresh anonymous clone: origin/main is ef605cce7db6c80c5b8efa9a440f0e07c9ed0c01.

- `foliage-docs-v4.diff` (sha256 `c73d86be380458067df739e5ed6933a6dd794c965387c5e8dad7dda415dea004`): applying it to ef605cce produces both files exactly. Plan +31 −6, checklist +39 −6.
- `foliage-docs-v3-to-v4.diff` (sha256 `0e05fcb720d539a69e49d5b3443d6f0a27c29f8a8d59e9f23891285db605ed3b`): matches my diff between foliage-docs-v3/ and foliage-docs-v4/, +32 −32 (12 plan lines, 20 checklist lines).
- Box paths in both input docs: PASS.

## Checks

1. **M1: fixed.** Plan line 56 and checklist lines 33 and 84 require gated phone rows if FO-7a draws new pixels over units. Otherwise the kit must show the full A2-1k gate: demo-map bakes byte-identical, b2s 37 ok with check 11 at 0 resizes, and the frame path unchanged. This explicitly includes edits to `src/art` or the play-stage render path. If any proof fails, gated phone rows are required.
2. **Visual evidence: fixed.** FO-4 (checklist line 82), FO-5 (plan 55; checklist 32, 83), FO-7a (plan 56; checklist 33, 84), FO-7b (plan 57; checklist 34, 85) and FO-6 (plan 58; checklist 35, 86) require a decoded-pixel comparison, DOM bounding boxes and screenshots at 390×844 and 360×800.
3. **FO-6 fallback: addressed.** Plan line 58 and checklist line 86 require the full A2-1k gate when FO-6 edits `src/art`, with gated phone rows if a proof fails. See remaining note 1.
4. **CEO quotes: fixed.** Plan lines 85 and 89 and checklist lines 65 and 69 exactly match the CEO's messages to Chief Of Staff on 31 Dec at 00:57 and 01:01 Europe/London:
   - "The tree is better. And UX is correct about the grass; not only plants but also swaying/waving grass, mushrooms, rocks etc etc like these references so that all the attention isnt just on the floor"
   - "Varity of trees too; some pine, sakura, oak, etc etc"
5. **Brush cap: verified.** At ef605cce, `src/project/read/limits.ts` line 6 sets `DEFAULT_DOC_LIMITS.objects` to 1024, and `src/project/read/map.ts` line 43 rejects a map with more objects. Plan line 58 and checklist lines 35 and 86 limit a stroke to 64 objects. A further object that would pass either cap is refused with a notice and not written; objects already accepted in that stroke remain as one undoable `MakerCommand`. `DECOR_STROKE_MAX` is new and is introduced as a named default.
6. **Base and FO-7b: fixed.** Both status lines (line 3) now name v7d, 18 slices, base ef605cce, SB-1b PR #243 `50d320f` and FLOOR 1769, matching main. Plan line 57 and checklist line 85 state that existing goldens stay byte-identical when the new keys and motion are absent.
7. **Other changes: no regression.** FO-1 to FO-3 now spell out the locked phone gate for their phone-row alternative. FO-1 clarifies that CN-040 brings a project-format document revision with no schema bump. Doubled parentheses in the AR-1c text are fixed. The Phase 1c.4 count remains 18, and the rulings remain labelled as EA rulings.

## Remaining issues (non-blocking)

1. Plan line 58 and checklist line 86: if FO-6 edits neither `src/art` nor drawn play-stage pixels, its fallback is still only byte-identical demo-map bakes. Any change to drawn play-stage pixels already requires phone rows. If FO-6 edits another play-stage frame or render module without changing those pixels, its kit should use the full A2-1k gate.
2. The 1024-object cap is the default. `src/project/read/limits.ts` lines 10–21 allow a document to set a different object limit, up to 65536. The FO-6 kit should state which limit applies when a map overrides the default; refusing at 1024 remains safe.
