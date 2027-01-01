# People Port Plan v14b Docs Re-review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Previous review:** step-people-plan-v14-docs-review.md (sha256 b82e4de45e32239798d130e84af955219cf7f33c065c2f10b8912d52158aca3b), unchanged.
- **Patch:** people-plan-docs-v14b/people-plan-v14b.patch
- **Patch sha256:** 27d9982981b6430bbb60b426576a8bfd694458c0b5ab034cb1647d0ef0c7e530
- **SHA256SUMS sha256:** 4a05ccff3109e2112590b42fdd21a4c515dfd9c871a53249c931d536354500dc
- **Base:** aa84cb02d52a3e18bd4924ed1da931522d92ba2b. origin/main is this commit.
- **Method:** fresh anonymous clone; v14 and v14b applied to the same base and compared. Docs-only review; no build run. This is the one rework round.

## Verdict

- **Docs: OK TO SEND**

Both must-fixes are fixed, and the non-blocking items EA listed are addressed. No must-fix remains.

- The patch and SHA256SUMS match the given hashes, both listed files verify, and the patch applies cleanly.
- Plan: 400 lines, sha256 e3d5098f6aeb800f00c27838275f74e0daf67e9c7dc552044a3d0bec2917245f.
- Checklist: 160 lines, sha256 acae58f989396f1c28820badb9570d219ee8e36ce4c7a142cb12ede865b4391d.
- Annex: 140 lines, sha256 b9226faeddd05bfb9b6fe34fae9f23f3c3f37ddf7ff2f23cd3fde80ce996d183.

## Previous must-fixes

### M1 — fixed

Annex line 21 contains the CEO's 02:35 second paragraph byte for byte. Both are 281 bytes and identical, including "doesnt", "Same for applies;", "QTR" and "perry/marks". There are no cuts, no inserted words and no changed spelling. Joining the two consecutive parts quoted in line 33 of the v14 review reconstructs that same paragraph. Annex line 9 still contains the opening sentence, "Yes still every 4 hits and 2 hits." Notes 86 and 89 still contain the exact 02:30 quote.

### M2 — fixed

Annex line 27 and plan line 372 (note 90) both label the player's bar name "CTR" as a CoS decision of 1 Jan 2027, based on `share/people-refs/ceo-combat-hud-ctr-2027-01-01.gif`. Both explicitly say it is not a CEO ruling.

## Non-blocking items

- **Normal enemies:** annex lines 15 and 101 and checklist line 160 mark normal enemies' CTR fill OPEN, to be asked of the CEO through CoS.
- **UNIT pipe:** annex line 16 sends the counter, parry, mark and CTR block through the UNIT pipe, and says UNIT and TILE are the only two targeting pipes and no new pipe is added.
- **Law 10:** annex line 140 says the reader never rewrites stored data and preserves unknown or invalid values as stored. DSK still owns storage if any new field is saved.
- **UX proposals:** section 7, from annex line 66, is marked as a UX proposal. Line 68 says the UX spec is not locked. The glyph and profile-label items moved there, to lines 71–72, each marked as a UX proposal. The cited UX spec's sha256 still matches.
- **Tap targets:** annex line 63 requires every tap target to be at least 44×44 px, with at least 8 px between neighbouring targets. Lines 128–129 name both defaults. These match the touch-target rule in `docs/maker/accessibility-novelist-suite-ux.md` line 21.
- **Colours:** annex lines 125–127 replace the hex values with `ctr_palette.player_amber`, `ctr_palette.mark_gold` and `ctr_palette.mark_gold_highlight`. No hex colour remains in the annex. Line 138 says DSK adds any missing named palette entries to `src/art/palette.json`, keeping the colours shown in the CEO's HUD reference. The cited editor token file does not contain those colours.
- **Fill counts:** plan lines 361, 368, 371 and 382 and checklist line 94 now say enemy CTR fill counts are LOCKED at elite 4 and boss 2 basic attacks. Ranged counters remain pending with the CEO.
- **Dice quote:** annex line 49 now cites CoS relay ask-gzfftf, at 02:35 on 1 Jan, together with the dice GIF. The quoted words are unchanged and still match the UX spec.

## Difference from v14

- Plan: lines 361, 368, 371, 372 and 382.
- Checklist: lines 94 and 160.
- Annex: only the fixes and non-blocking items above, plus line 3, where the version label changes from v14 to v14b.

No other changes were found. No build row was added. The checklist still has only the same three CTR entries, marked locked, parked and proposed. Modes' rules remain proposed and not locked. No invented ruling was found. None of the three files contains a literal box path.

## Notes, not blocking

- Annex line 21 now introduces the quote as "exact typed words" and no longer says "relayed by CoS". The quote is exact, and line 9 still says the first sentence of the same message was relayed by CoS.
- Annex line 27 and plan note 90 add the time 02:35 GMT to CoS's naming decision. The review brief confirms the decision and the date 1 Jan; that specific time was not independently confirmed here.
- The relay identifier ask-gzfftf does not appear in another local document, so that identifier could not be checked against another source.
- The three `ctr_palette` entries do not exist yet; annex line 138 assigns their addition to DSK.
